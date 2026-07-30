const cacheService = require("./cache.service");
const wahaService = require("./waha.service");
const env = require("../config/env.config");

class SessionService {

    constructor() {

        this.interval = 3000;
        this.timeout = 120000;

    }

    /* ==========================================================
       INITIALIZE
    ========================================================== */

    async initialize() {

        console.log("====================================");
        console.log("Initializing WhatsApp Session...");
        console.log("====================================");

        let session;

        try {

            session = await wahaService.getSession();

            console.log(`Session Found : ${session.name}`);
            console.log(`Status        : ${session.status}`);

        } catch (err) {

            if (err.response?.status === 404) {

                console.log("Session not found");
                console.log("Creating session...");

                await wahaService.createSession();

                session = await wahaService.getSession();

                console.log("Session created");

            } else {

                throw err;

            }

        }

        cacheService.setSession(session);

        console.log("Configuring webhook...");

        await this.configureWebhook();

        if (session.status === "STOPPED") {

            console.log("Starting session...");

            await wahaService.startSession();

        }

        return await this.waitUntilReady();

    }

    /* ==========================================================
       WEBHOOK
    ========================================================== */

    async configureWebhook() {

        const session = await wahaService.getSession();

        session.config ??= {};
        session.config.webhooks = [
            {
                url: env.webhook.url,
                events: [
                    "message",
                    "session.status"
                ]
            }
        ];

        await wahaService.configureWebhook(
            env.webhook.url
        );

        console.log("Webhook configured");

    }

    /* ==========================================================
       WAIT
    ========================================================== */

    async waitUntilReady() {

        const start = Date.now();

        while (true) {

            const session = await wahaService.getSession();

            cacheService.setSession(session);

            console.log(`Waiting Session : ${session.status}`);

            switch (session.status) {

                case "WORKING":

                    cacheService.setReady(true);

                    console.log("WhatsApp Connected");

                    return session;

                case "SCAN_QR_CODE":

                    cacheService.setReady(false);

                    console.log("QR Code Ready");

                    return session;

                case "FAILED":

                    throw new Error("WhatsApp Session Failed");

                case "STOPPED":

                    console.log("Restarting Session...");

                    await wahaService.startSession();

                    break;

            }

            if (Date.now() - start > this.timeout) {

                throw new Error("Waiting session timeout");

            }

            await this.sleep(this.interval);

        }

    }

    /* ==========================================================
       SESSION
    ========================================================== */

    async refresh() {

        const session = await wahaService.getSession();

        cacheService.setSession(session);

        return session;

    }

    async start() {

        await wahaService.startSession();

        return await this.refresh();

    }

    async stop() {

        await wahaService.stopSession();

        return await this.refresh();

    }

    async restart() {

        await wahaService.restartSession();

        return await this.refresh();

    }

    async logout() {

        await wahaService.logoutSession();

        return await this.refresh();

    }

    async delete() {

        cacheService.reset();

        return await wahaService.deleteSession();

    }

    /* ==========================================================
       QR
    ========================================================== */

    async getQR() {

        return await wahaService.getQR();

    }

    /* ==========================================================
       CACHE
    ========================================================== */

    getSession() {

        return cacheService.getSession();

    }

    getStatus() {

        return cacheService.getSession()?.status ?? null;

    }

    isReady() {

        return cacheService.isReady();

    }

    /* ==========================================================
       UTIL
    ========================================================== */

    sleep(ms) {

        return new Promise(resolve => setTimeout(resolve, ms));

    }

}

module.exports = new SessionService();
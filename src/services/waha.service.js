const axios = require("axios");
const env = require("../config/env.config");

class WahaService {

    constructor() {

        this.client = axios.create({

            baseURL: `${env.waha.url}/api`,

            timeout: 30000,

            headers: {

                "Content-Type": "application/json",

                "X-Api-Key": env.waha.apiKey

            }

        });

    }

    /* ==========================================================
       SESSION
    ========================================================== */

    async getSessions() {

        const { data } = await this.client.get("/sessions");

        return data;

    }

    async getSession() {
        for (let i = 0; i < 20; i++) {
            try {
                const { data } = await this.client.get(`/sessions/${env.waha.session}`);
                return data;
            } catch (err) {
                if (err.code !== "ECONNREFUSED") {
                    throw err;
                }

                console.log("Waiting WAHA...");
                await new Promise(r => setTimeout(r, 2000));
            }
        }

        throw new Error("WAHA is not ready");
    }

    async createSession(session = env.waha.session) {

        const { data } = await this.client.post("/sessions", {

            name: session,

            start: false

        });

        return data;

    }

    async startSession(session = env.waha.session) {

        const { data } = await this.client.post(
            `/sessions/${session}/start`
        );

        return data;

    }

    async stopSession(session = env.waha.session) {

        const { data } = await this.client.post(
            `/sessions/${session}/stop`
        );

        return data;

    }

    async restartSession(session = env.waha.session) {

        const { data } = await this.client.post(
            `/sessions/${session}/restart`
        );

        return data;

    }

    async logoutSession(session = env.waha.session) {

        const { data } = await this.client.post(
            `/sessions/${session}/logout`
        );

        return data;

    }

    async deleteSession(session = env.waha.session) {

        const { data } = await this.client.delete(
            `/sessions/${session}`
        );

        return data;

    }

    /* ==========================================================
       AUTH
    ========================================================== */

    async getQR(session = env.waha.session) {

        const { data } = await this.client.get(
            `/${session}/auth/qr`
        );

        return data;

    }

    async requestCode(phoneNumber, session = env.waha.session) {

        const { data } = await this.client.post(
            `/${session}/auth/request-code`,
            {
                phoneNumber
            }
        );

        return data;

    }

    /* ==========================================================
       LABEL
    ========================================================== */

    async getAllLabels(session = env.waha.session) {

        const { data } = await this.client.get(
            `/${session}/labels`
        );

        console.log("========== GET LABELS ==========");
        console.dir(data, { depth: null });
        console.log("===============================");

        return data;
    }

    async createLabel(name, color = 0, session = env.waha.session) {

        const { data } = await this.client.post(
            `/${session}/labels`,
            {
                name,
                color
            }
        );

        return data;
    }

    async updateLabel(labelId, payload, session = env.waha.session) {

        const { data } = await this.client.put(
            `/${session}/labels/${labelId}`,
            payload
        );

        return data;

    }

    async deleteLabel(labelId, session = env.waha.session) {

        const { data } = await this.client.delete(
            `/${session}/labels/${labelId}`
        );

        return data;

    }

    async getChatLabels(chatId, session = env.waha.session) {

        const { data } = await this.client.get(
            `/${session}/labels/chats/${encodeURIComponent(chatId)}`
        );

        return data;

    }

    async replaceChatLabel(chatId, labelIds, session = env.waha.session) {

        try {
            const { data } = await this.client.put(
                `/${session}/labels/chats/${encodeURIComponent(chatId)}`,
                {
                    labels: labelIds.map(id => ({
                        id: String(id)
                    }))
                }
            );

            return data;
        } catch (err) {

            console.error(
                "WAHA ERROR:",
                err.response?.data?.exception?.message || err.message
            );

            throw err;
        }

    }

    async getChatsByLabel(labelId, session = env.waha.session) {

        const { data } = await this.client.get(
            `/${session}/labels/${labelId}/chats`
        );

        return data;

    }

    /* ==========================================================
       HEALTH
    ========================================================== */

    async getServerStatus() {

        const { data } = await this.client.get(
            "/server/status"
        );

        return data;

    }

    async getVersion() {

        const { data } = await this.client.get(
            "/version"
        );

        return data;

    }

    async ping() {

        try {

            await this.getServerStatus();

            return true;

        } catch {

            return false;

        }

    }

    /* ==========================================================
       GENERIC REQUEST
    ========================================================== */

    async get(url, config = {}) {

        const { data } = await this.client.get(url, config);

        return data;

    }

    async post(url, body = {}, config = {}) {

        const { data } = await this.client.post(
            url,
            body,
            config
        );

        return data;

    }

    async put(url, body = {}, config = {}) {

        const { data } = await this.client.put(
            url,
            body,
            config
        );

        return data;

    }

    async delete(url, config = {}) {

        const { data } = await this.client.delete(
            url,
            config
        );

        return data;

    }

    async updateSession(payload, session = env.waha.session) {

        console.log("PUT /sessions/" + session);
        console.dir(payload, { depth: null });

        const { data } = await this.client.put(
            `/sessions/${session}`,
            payload
        );

        return data;
    }

    async configureWebhook(
        webhookUrl,
        events = ["message", "session.status"],
        session = env.waha.session
    ) {

        return await this.updateSession(
            {
                name: session,
                config: {
                    webhooks: [
                        {
                            url: webhookUrl,
                            events
                        }
                    ]
                }
            },
            session
        );

    }

}

module.exports = new WahaService();
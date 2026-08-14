const keywordService = require("./keyword.service");
const labelService = require("./label.service");
const messageCache = require("./message-cache.service");

class MessageService {

    async process(data) {

        try {

            if (!data.event || !data.event.startsWith("message")) {

                return;

            }

            const msg = data.payload;

            if (!msg) {

                return;

            }

            const messageId = msg.id;

            if (!messageId) {

                return;

            }

            // ==================================================
            // DUPLICATE MESSAGE
            // ==================================================

            if (messageCache.has(messageId)) {

                return this.log({

                    status: "SKIPPED",

                    reason: "Duplicate Event",

                    messageId

                });

            }

            messageCache.add(messageId);

            // ==================================================
            // HANYA PESAN ADMIN
            // ==================================================

            if (!msg.fromMe) {

                return this.log({

                    status: "SKIPPED",

                    reason: "Incoming Message",

                    messageId

                });

            }

            const chatId = msg.to;

            // ==================================================
            // ABAIKAN GROUP
            // ==================================================

            if (!this.isPersonalChat(chatId)) {

                return this.log({

                    status: "SKIPPED",

                    reason: "Group Chat",

                    messageId,

                    chatId

                });

            }

            const body = (msg.body || "").trim();

            if (!body) {

                return this.log({

                    status: "SKIPPED",

                    reason: "Empty Message",

                    messageId,

                    chatId

                });

            }

            // ==================================================
            // CEK SEMUA KEYWORD
            // ==================================================

            const result = keywordService.match(body);

            if (!result.matched) {

                return this.log({

                    status: "SKIPPED",

                    reason: "No Keyword",

                    messageId,

                    chatId,

                    body

                });

            }

            // ==================================================
            // PROSES SEMUA MATCH
            // ==================================================

            const actions = [];

            for (const match of result.matches) {

                try {

                    let actionResult;

                    // ==========================================
                    // START
                    // ==========================================

                    if (match.action === "START") {

                        actionResult =
                            await labelService.addChatLabel(
                                chatId,
                                match.label,
                                match.colorHex
                            );

                    }

                    // ==========================================
                    // END
                    // ==========================================

                    else if (match.action === "END") {

                        actionResult =
                            await labelService.removeChatLabel(
                                chatId,
                                match.label
                            );

                    }

                    if (actionResult) {

                        actions.push({

                            action: match.action,

                            label: match.label,

                            keyword: match.keyword,

                            changed: actionResult.changed,

                            reason: actionResult.reason || null

                        });

                    }

                } catch (err) {

                    actions.push({

                        action: match.action,

                        label: match.label,

                        keyword: match.keyword,

                        changed: false,

                        error: err.message

                    });

                    console.error(
                        `Label action error [${match.label}]`,
                        err
                    );

                }

            }

            // ==================================================
            // LOG
            // ==================================================

            this.log({

                status: "SUCCESS",

                messageId,

                chatId,

                body,

                actions: JSON.stringify(actions)

            });

        } catch (err) {

            this.log({

                status: "ERROR",

                reason: err.message

            });

            console.error(err);

        }

    }

    isPersonalChat(chatId) {

        if (!chatId) {

            return false;

        }

        return !chatId.endsWith("@g.us");

    }

    log(data) {

        console.log("");

        console.log(
            "══════════════════════════════════════"
        );

        console.log(
            "🤖 WA AUTO LABELLING"
        );

        console.log(
            "══════════════════════════════════════"
        );

        for (const [key, value] of Object.entries(data)) {

            if (
                value === undefined ||
                value === null ||
                value === ""
            ) {

                continue;

            }

            console.log(
                `${key.padEnd(10)} : ${value}`
            );

        }

        console.log(
            "══════════════════════════════════════"
        );

        console.log("");

    }

}

module.exports = new MessageService();
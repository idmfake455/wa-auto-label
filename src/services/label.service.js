const cacheService = require("./cache.service");
const wahaService = require("./waha.service");

class LabelService {

    /* ==========================================================
       INITIALIZE
    ========================================================== */

    async initialize() {

        console.log("====================================");
        console.log("Loading Labels...");
        console.log("====================================");

        return await this.refresh();

    }

    /* ==========================================================
       CACHE
    ========================================================== */

    async refresh() {

        const labels = await wahaService.getAllLabels();

        cacheService.setLabels(labels);

        console.log(`${labels.length} label(s) loaded`);

        return labels;

    }

    getAll() {

        return cacheService.getLabels();

    }

    find(name) {

        return cacheService.findLabel(name);

    }

    /* ==========================================================
       CREATE
    ========================================================== */

    async create(name, color = 0) {

        const label = await wahaService.createLabel(name, color);

        await this.refresh();

        return label;

    }

    async ensure(name, color = 0) {

        let label = this.find(name);

        console.log("Find Label :", name);
        console.log("Result :", label);

        if (label) {
            return label;
        }

        console.log(`Creating Label : ${name}`);

        await this.create(name, color);

        label = this.find(name);

        if (!label) {
            throw new Error(`Unable to create label "${name}"`);
        }

        return label;

    }

    /* ==========================================================
       UPDATE
    ========================================================== */

    async update(labelId, payload) {

        const result = await wahaService.updateLabel(
            labelId,
            payload
        );

        await this.refresh();

        return result;

    }

    /* ==========================================================
       DELETE
    ========================================================== */

    async remove(labelId) {

        const result = await wahaService.deleteLabel(labelId);

        await this.refresh();

        return result;

    }

    /* ==========================================================
       CHAT LABEL
    ========================================================== */

    async getChatLabels(chatId) {

        return await wahaService.getChatLabels(chatId);

    }

    async replaceChatLabel(chatId, labelName) {

        const label = await this.ensure(labelName);

        return await wahaService.replaceChatLabel(
            chatId,
            [label.id]
        );

    }

    async replaceChatLabels(chatId, labelNames = []) {

        const ids = [];

        for (const name of labelNames) {

            const label = await this.ensure(name);

            ids.push(label.id);

        }

        return await wahaService.replaceChatLabel(
            chatId,
            ids
        );

    }

    async clearChatLabels(chatId) {

        return await wahaService.replaceChatLabel(
            chatId,
            []
        );

    }

    /* ==========================================================
       QUERY
    ========================================================== */

    async getChats(labelName) {

        const label = await this.ensure(labelName);

        return await wahaService.getChatsByLabel(
            label.id
        );

    }

}

module.exports = new LabelService();
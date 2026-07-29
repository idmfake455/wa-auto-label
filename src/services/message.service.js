class MessageService {

    /**
     * Parse payload webhook menjadi format standar
     * @param {Object} body
     * @returns {Object|null}
     */
    parse(body = {}) {

        // Untuk sementara kita gunakan payload sederhana
        return {
            message: body.message || "",
            from: body.from || "",
            fromMe: body.fromMe || false,
            chatId: body.chatId || "",
            messageId: body.messageId || ""
        };

    }

}

module.exports = new MessageService();
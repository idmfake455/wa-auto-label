require("dotenv").config();

module.exports = {

    app: {

        name: process.env.APP_NAME || "WA AUTO LABEL",

        env: process.env.NODE_ENV || "development",

        port: Number(process.env.PORT) || 5001

    },

    waha: {

        url: process.env.WAHA_URL,

        apiKey: process.env.WAHA_API_KEY,

        session: process.env.SESSION,

        engine: process.env.WHATSAPP_DEFAULT_ENGINE

    },

    dashboard: {

        username: process.env.WAHA_DASHBOARD_USERNAME,

        password: process.env.WAHA_DASHBOARD_PASSWORD

    },

    webhook: {
        url: process.env.WHATSAPP_HOOK_URL,
        events: process.env.WHATSAPP_HOOK_EVENTS
    },

    swagger: {

        username: process.env.WHATSAPP_SWAGGER_USERNAME,

        password: process.env.WHATSAPP_SWAGGER_PASSWORD

    }

};
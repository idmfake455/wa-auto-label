const constants = require("../config/constant.config");

module.exports = [

    {
        id: "mockup",

        label: "MOCKUP",

        colorHex: constants.LABEL_COLORS.MOCKUP,

        enabled: true,

        keywords: [

            "mockup",
            "mock up",
            "desain",
            "sample"

        ]

    },

    {
        id: "quotation",

        label: "QUOTATION",

        colorHex: constants.LABEL_COLORS.QUOTATION,

        enabled: true,

        keywords: [

            "quotation",
            "penawaran",
            "harga",
            "quote"

        ]

    },

    {
        id: "payment",

        label: "PAYMENT",

        colorHex: constants.LABEL_COLORS.PAYMENT,

        enabled: true,

        keywords: [

            "transfer",
            "pelunasan",
            "lunas",
            "payment"

        ]

    },

    {
        id: "production",

        label: "PRODUCTION",

        colorHex: constants.LABEL_COLORS.PRODUCTION,

        enabled: true,

        keywords: [

            "produksi",
            "cetak",
            "printing"

        ]

    },

    {
        id: "shipping",

        label: "SHIPPING",

        colorHex: constants.LABEL_COLORS.SHIPPING,

        enabled: true,

        keywords: [

            "pengiriman",
            "dikirim",
            "resi"

        ]

    }

];
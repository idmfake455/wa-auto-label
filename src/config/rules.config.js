const constants = require("../config/constant.config");

module.exports = [

    {
        id: "mockup",

        label: "MOCKUP",

        color: constants.LABEL_COLORS.MOCKUP,

        enabled: true,

        startKeywords: [

            "mockup yang bagaimana",
            "mock up yang bagaimana",
            "mau minta mockup",
            "minta mockup",
            "buatkan mockup",
            "buat mockup",
            "kirim mockup",
            "minta desain",
            "buat desain"

        ],

        endKeywords: [

            "mockupnya sudah sesuai",
            "mockup sudah sesuai",
            "mock upnya sudah sesuai",
            "mock up sudah sesuai",
            "mockupnya sudah oke",
            "mockup sudah oke",
            "mock upnya sudah oke",
            "mock up sudah oke",
            "mockupnya sudah cocok",
            "mockup sudah cocok",
            "mockupnya disetujui",
            "mockup sudah disetujui"

        ]

    },

    {
        id: "quotation",

        label: "QUOTATION",

        color: constants.LABEL_COLORS.QUOTATION,

        enabled: true,

        startKeywords: [

            "minta quotation",
            "minta quote",
            "minta penawaran",
            "minta harga",
            "quotationnya bagaimana",
            "quotation bagaimana",
            "penawarannya bagaimana",
            "harganya berapa"

        ],

        endKeywords: [

            "quotationnya sudah sesuai",
            "quotation sudah sesuai",
            "quotationnya sudah oke",
            "quotation sudah oke",
            "quotation disetujui",
            "quotation sudah disetujui",
            "penawaran sudah sesuai",
            "penawaran sudah disetujui"

        ]

    },

    {
        id: "payment",

        label: "PAYMENT",

        color: constants.LABEL_COLORS.PAYMENT,

        enabled: true,

        startKeywords: [

            "untuk pembayarannya",
            "mau melakukan pembayaran",
            "akan melakukan pembayaran",
            "bisa transfer",
            "untuk transfer",
            "pembayarannya bagaimana"

        ],

        endKeywords: [

            "sudah transfer",
            "sudah melakukan pembayaran",
            "pembayaran sudah dilakukan",
            "sudah lunas",
            "sudah melakukan pelunasan",
            "payment sudah"

        ]

    },

    {
        id: "production",

        label: "PRODUCTION",

        color: constants.LABEL_COLORS.PRODUCTION,

        enabled: true,

        startKeywords: [

            "masuk produksi",
            "mulai produksi",
            "untuk produksinya",
            "produksi sudah bisa",
            "bisa mulai produksi",
            "lanjut produksi",
            "masuk cetak",
            "mulai cetak",
            "printing"

        ],

        endKeywords: [

            "produksi sudah selesai",
            "produksi sudah selesai ya",
            "sudah selesai produksi",
            "cetak sudah selesai",
            "sudah selesai cetak",
            "printing sudah selesai"

        ]

    },

    {
        id: "shipping",

        label: "SHIPPING",

        color: constants.LABEL_COLORS.SHIPPING,

        enabled: true,

        startKeywords: [

            "untuk pengirimannya",
            "siap dikirim",
            "bisa dikirim",
            "mulai pengiriman",
            "proses pengiriman",
            "akan dikirim",
            "minta dikirim",
            "pengirimannya bagaimana"

        ],

        endKeywords: [

            "sudah dikirim",
            "barang sudah dikirim",
            "pengiriman sudah selesai",
            "sudah diterima",
            "barang sudah diterima",
            "sudah sampai"

        ]

    }

];
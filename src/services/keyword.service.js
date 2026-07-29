class KeywordService {

    constructor() {

        this.rules = [

            {
                label: "Logistik",
                keywords: [
                    "barang sampai mana",
                    "barang sudah sampai",
                    "status pengiriman",
                    "tracking",
                    "resi",
                    "nomor resi",
                    "pengiriman",
                    "delivery",
                    "kirim",
                    "paket",
                    "expedisi",
                    "cargo",
                    "estimasi tiba",
                    "eta"
                ]
            },

            {
                label: "Sales",
                keywords: [
                    "harga",
                    "price",
                    "quotation",
                    "quote",
                    "penawaran",
                    "promo",
                    "diskon",
                    "catalog",
                    "katalog",
                    "brosur"
                ]
            },

            {
                label: "Payment",
                keywords: [
                    "invoice",
                    "tagihan",
                    "pembayaran",
                    "transfer",
                    "lunas",
                    "pelunasan",
                    "rekening",
                    "payment"
                ]
            },

            {
                label: "Complaint",
                keywords: [
                    "komplain",
                    "complaint",
                    "rusak",
                    "pecah",
                    "retur",
                    "refund",
                    "kecewa",
                    "salah kirim"
                ]
            }

        ];

    }

    /* ==========================================================
       RULE
    ========================================================== */

    getRules() {

        return this.rules;

    }

    addRule(rule) {

        this.rules.push(rule);

    }

    /* ==========================================================
       NORMALIZE
    ========================================================== */

    normalize(text = "") {

        return text
            .toLowerCase()
            .replace(/\s+/g, " ")
            .trim();

    }

    /* ==========================================================
       MATCH
    ========================================================== */

    match(message = "") {

        const text = this.normalize(message);

        for (const rule of this.rules) {

            for (const keyword of rule.keywords) {

                if (text.includes(this.normalize(keyword))) {

                    return {

                        matched: true,

                        label: rule.label,

                        keyword

                    };

                }

            }

        }

        return {

            matched: false,

            label: null,

            keyword: null

        };

    }

    /* ==========================================================
       CHECK
    ========================================================== */

    hasKeyword(message) {

        return this.match(message).matched;

    }

}

module.exports = new KeywordService();
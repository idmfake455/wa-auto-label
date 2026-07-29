class CacheService {

    constructor() {

        this.reset();

    }

    reset() {

        this.cache = {

            ready: false,

            session: null,

            labels: [],

            keywords: [],

            lastSync: null

        };

    }

    /* ==========================================================
       READY
    ========================================================== */

    isReady() {

        return this.cache.ready;

    }

    setReady(status) {

        this.cache.ready = status;

    }

    /* ==========================================================
       SESSION
    ========================================================== */

    getSession() {

        return this.cache.session;

    }

    setSession(session) {

        this.cache.session = session;

    }

    /* ==========================================================
       LABEL
    ========================================================== */

    getLabels() {

        return this.cache.labels;

    }

    setLabels(labels) {

        this.cache.labels = labels;
        this.cache.lastSync = new Date();

    }

    clearLabels() {

        this.cache.labels = [];

    }

    findLabel(name) {

        return this.cache.labels.find(label =>
            label.name.toLowerCase() === name.toLowerCase()
        );

    }

    /* ==========================================================
       KEYWORD
    ========================================================== */

    getKeywords() {

        return this.cache.keywords;

    }

    setKeywords(keywords) {

        this.cache.keywords = keywords;

    }

    /* ==========================================================
       INFO
    ========================================================== */

    info() {

        return this.cache;

    }

}

module.exports = new CacheService();
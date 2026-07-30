class CacheService {

    constructor() {

        this.instanceId = Math.random().toString(36).substring(2, 10);

        console.log("====================================");
        console.log("CACHE SERVICE CREATED");
        console.log("Instance :", this.instanceId);
        console.log("====================================");

        this.reset();
    }

    reset() {

        console.log("====================================");
        console.log("CACHE RESET");
        console.log("Instance :", this.instanceId);
        console.log("====================================");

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

        console.log("====================================");
        console.log("GET LABELS FROM CACHE");
        console.log("Instance :", this.instanceId);
        console.log("Total :", this.cache.labels.length);
        console.log("====================================");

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

        const label = this.cache.labels.find(label =>
            label.name.toLowerCase() === name.toLowerCase()
        );

        console.log("Result :", label);
        console.log("====================================");

        return label;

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

        return {
            instanceId: this.instanceId,
            ...this.cache
        };

    }

}

module.exports = new CacheService();
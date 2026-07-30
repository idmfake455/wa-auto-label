class MessageCacheService {

    constructor() {

        this.cache = new Map();

        // Bersihkan cache setiap 1 menit
        setInterval(() => {

            const now = Date.now();

            for (const [id, expired] of this.cache.entries()) {

                if (expired <= now) {

                    this.cache.delete(id);

                }

            }

        }, 60000);

    }

    has(id) {

        return this.cache.has(id);

    }

    add(id, ttl = 60000) {

        this.cache.set(
            id,
            Date.now() + ttl
        );

    }

}

module.exports = new MessageCacheService();
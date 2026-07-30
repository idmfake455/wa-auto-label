const rules = require("../config/rules.config");

class RuleService {

    normalize(text = "") {

        return text
            .toLowerCase()
            .replace(/\s+/g, " ")
            .trim();

    }

    match(message = "") {

        const body = this.normalize(message);

        for (const rule of rules) {

            for (const keyword of rule.keywords) {

                if (body.includes(this.normalize(keyword))) {

                    return {

                        matched: true,

                        label: rule.label,

                        colorHex: rule.colorHex,

                        keyword

                    };

                }

            }

        }

        return {

            matched: false

        };

    }

    getRules() {

        return rules;

    }

}

module.exports = new RuleService();
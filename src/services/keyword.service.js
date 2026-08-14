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

        const matches = [];

        for (const rule of rules) {

            if (!rule.enabled) {
                continue;
            }

            // ==================================================
            // START
            // ==================================================

            for (const keyword of rule.startKeywords || []) {

                const normalizedKeyword = this.normalize(keyword);

                if (!normalizedKeyword) {
                    continue;
                }

                if (body.includes(normalizedKeyword)) {

                    matches.push({

                        action: "START",

                        matched: true,

                        ruleId: rule.id,

                        label: rule.label,

                        colorHex: rule.colorHex,

                        keyword

                    });

                    break;

                }

            }

            // ==================================================
            // END
            // ==================================================

            for (const keyword of rule.endKeywords || []) {

                const normalizedKeyword = this.normalize(keyword);

                if (!normalizedKeyword) {
                    continue;
                }

                if (body.includes(normalizedKeyword)) {

                    matches.push({

                        action: "END",

                        matched: true,

                        ruleId: rule.id,

                        label: rule.label,

                        colorHex: rule.colorHex,

                        keyword

                    });

                    break;

                }

            }

        }

        return {

            matched: matches.length > 0,

            matches

        };

    }

    getRules() {

        return rules;

    }

}

module.exports = new RuleService();
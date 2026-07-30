const app = require("./app");
const env = require("./config/env.config");

const sessionService = require("./services/session.service");
const labelService = require("./services/label.service");

(async () => {

    try {

        await sessionService.initialize();

        await labelService.initialize();

    } catch (err) {

        console.log("========== ERROR ==========");
        // console.log("Name :", err.name);
        // console.log("Message :", err.message);
        // console.log("Stack :");
        // console.log(err.stack);
        // console.log("Keys :", Object.keys(err));
        // console.dir(err, { depth: null });
        // console.log("===========================");

    }

    app.listen(env.app.port, () => {

        console.log("================================");
        console.log("WA AUTO LABEL");
        console.log("================================");
        console.log(`Port : ${env.app.port}`);
        console.log("================================");

    });

})();
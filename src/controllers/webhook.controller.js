const sessionService = require("../services/session.service");
const labelService = require("../services/label.service");
const keywordService = require("../services/keyword.service");

/* ==========================================================
   HEALTH
========================================================== */

exports.health = async (req, res) => {

    res.status(200).json({

        success: true,

        message: "WA AUTO LABEL API",

        timestamp: new Date()

    });

};

/* ==========================================================
   WEBHOOK
========================================================== */

exports.webhook = async (req, res) => {

    try {

        console.log("====================================");
        console.log("WEBHOOK RECEIVED");
        console.log("====================================");

        console.dir(req.body, {
            depth: null
        });

        // Message processing akan dibuat pada message.service.js
        // await messageService.process(req.body);

        res.sendStatus(200);

    } catch (err) {

        console.error(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

/* ==========================================================
   SESSION
========================================================== */

exports.session = async (req, res) => {

    try {

        const session = await sessionService.refresh();

        res.json(session);

    } catch (err) {

        console.error(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

/* ==========================================================
   WAHA STATUS
========================================================== */

exports.waha = async (req, res) => {

    try {

        const status = {

            ready: sessionService.isReady(),

            session: sessionService.getSession(),

            status: sessionService.getStatus()

        };

        res.json(status);

    } catch (err) {

        console.error(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

/* ==========================================================
   TEST LABEL LIST
========================================================== */

exports.testLabels = async (req, res) => {

    try {

        const labels = await labelService.refresh();

        res.json({

            success: true,

            total: labels.length,

            data: labels

        });

    } catch (err) {

        console.error(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

/* ==========================================================
   TEST CREATE LABEL
========================================================== */

exports.testCreate = async (req, res) => {

    try {

        const label = await labelService.ensure("Logistik");

        res.json({

            success: true,

            data: label

        });

    } catch (err) {

        console.error(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

/* ==========================================================
   TEST KEYWORD
========================================================== */

exports.testKeyword = async (req, res) => {

    try {

        const {

            message

        } = req.body;

        const result = keywordService.match(message);

        res.json({

            success: true,

            input: message,

            result

        });

    } catch (err) {

        console.error(err);

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};
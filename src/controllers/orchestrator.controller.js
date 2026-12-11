const { execute } = require("../services/orchestrator.service");

function health(req, res) {
    res.json({
        status: "ok",
        service: "orchestrator-service"
    });
}

async function createExecution(req, res) {
    try {
        res.status(200).json(await execute());
    } catch (error) {
        console.error(error);
        const status = error.status || 500;
        res.status(status).json({
            error: status === 500 ? "Error interno del orquestador" : error.message
        });
    }
}

module.exports = { health, createExecution };

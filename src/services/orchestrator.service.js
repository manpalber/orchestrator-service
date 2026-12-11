const { randomUUID } = require("node:crypto");

const acquisitionUrl = process.env.ACQUISITION_URL || "http://127.0.0.1:3001/samples";
const predictionUrl = process.env.PREDICTION_URL || "http://127.0.0.1:3002/predictions";

async function postJson(url, body, signal) {
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
            signal
        });

        if (!response.ok) {
            throw new Error(`El servicio respondió con HTTP ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        const timeout = signal.aborted;
        const serviceError = new Error(
            timeout ? "La ejecución superó el tiempo límite" : "Falló un servicio del flujo",
            { cause: error }
        );
        serviceError.status = timeout ? 504 : 502;
        throw serviceError;
    }
}

async function execute() {
    const signal = AbortSignal.timeout(15000);
    const correlationId = randomUUID();
    const sample = await postJson(acquisitionUrl, {}, signal);

    const result = await postJson(predictionUrl, {
        features: sample.features,
        meta: {
            dataId: sample.dataId,
            source: "orchestrator",
            correlationId
        }
    }, signal);

    return {
        dataId: sample.dataId,
        predictionId: result.predictionId,
        prediction: result.prediction,
        timestamp: result.timestamp
    };
}

module.exports = { execute };

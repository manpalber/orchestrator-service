require("dotenv").config({ quiet: true });

const app = require("./src/app");
const PORT = Number(process.env.PORT || 8080);

app.listen(PORT, () => {
    console.log(`Orquestador en http://localhost:${PORT}`);
});

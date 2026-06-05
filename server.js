require("dotenv").config({ debug: true });
const app = require("./src/app");
const { initDb } = require("./src/config/database");

const PORT = process.env.PORT || 3000;

// Initialize DB (runs migrations) before starting the HTTP server
initDb();

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
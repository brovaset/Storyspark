// Run locally with: npm run dev
import app from "./app.js";
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`StorySpark running at http://localhost:${PORT}`));

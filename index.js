import { PORT, NODE_ENV } from "./config/config.js";
import { createApp } from "./app.js";

const app = createApp();

app.listen(PORT, () => {
  console.log(`drones-api escuchando en http://localhost:${PORT} (${NODE_ENV})`);
});

import { createApp } from "../../app.js";

// Arma la app completa para tests HTTP, sin logs en consola.
export const buildTestApp = (options = {}) => createApp({ log: false, ...options });

export default buildTestApp;

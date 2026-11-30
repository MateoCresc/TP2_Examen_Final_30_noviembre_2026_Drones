import { createApp } from "../../app.js";

export const buildTestApp = (options = {}) => createApp({ log: false, ...options });

export default buildTestApp;

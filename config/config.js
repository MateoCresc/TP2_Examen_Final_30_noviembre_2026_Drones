const toInt = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isNaN(parsed) ? fallback : parsed;
};

export const PORT = toInt(process.env.PORT, 3000);
export const NODE_ENV = process.env.NODE_ENV ?? "development";

export default { PORT, NODE_ENV };

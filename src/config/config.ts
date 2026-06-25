import "dotenv/config";
const requiredEnvVars = ["MONGODB_URI"] as const;

requiredEnvVars.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
});

interface Config {
  port: number;
  nodeEnv: string;
  mongodbUri: string;
}

const config: Config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  mongodbUri: process.env.MONGODB_URI!,
};

export default config;

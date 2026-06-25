import { createLogger, format, transports } from "winston";
import config from "../config/config";

const { combine, timestamp, colorize, printf, json } = format;

const devFormat = combine(
  colorize(),
  timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
  printf(({ level, message, timestamp, ...meta }) => {
    const metaStr = Object.keys(meta).length
      ? JSON.stringify(meta, null, 2)
      : "";
    return `[${timestamp}] ${level}: ${message} ${metaStr}`;
  }),
);

// Format for production
const prodFormat = combine(timestamp(), json());

const logger = createLogger({
  level: config.nodeEnv === "production" ? "warn" : "debug",
  format: config.nodeEnv === "production" ? prodFormat : devFormat,
  transports: [
    new transports.Console(),
    new transports.File({ filename: "logs/error.log", level: "error" }),
    new transports.File({ filename: "logs/combined.log" }),
  ],
});

export default logger;

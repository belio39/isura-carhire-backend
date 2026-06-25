import "dotenv/config";
import app from "./app";
import config from "./config/config";
import logger from "./utils/logger";
import connectDB from "./config/db";

const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(process.env.PORT || 8000, () => {
      logger.info(
        `Server running on http://localhost:${config.port} in ${config.nodeEnv} mode`,
      );
    });
    server.on("error", (error) => {
      logger.error("Server error:", error);
      process.exit(1);
    });
  } catch (error) {
    logger.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();

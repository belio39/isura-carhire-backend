import mongoose from "mongoose";
import logger from "../utils/logger";

const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(process.env.MONGODB_URI!);
    logger.info(
      `Connect to MongoDB!! Host: ${connectionInstance.connection.host}`,
    );
  } catch (error) {
    logger.error("MongoDB connection error", error);
    process.exit(1);
  }
};

export default connectDB;

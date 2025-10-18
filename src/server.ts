import app from "./app";
import { Config } from "./config";
import logger from "./config/logger";

const startServer = () => {
  const PORT = Config.PORT;
  try {
    app.listen(PORT, () => {
      logger.info(`[ready] Server is running on port ${PORT}`, { port: PORT });
      logger.error("Testing.....");
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

startServer();

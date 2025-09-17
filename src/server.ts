/**
 * @copyright 2025 detorresrc
 * @license Apache-2.0
*/

/**
 * Node modules
*/
import express from "express";
import cors, { CorsOptions } from "cors";
import cookieParser from "cookie-parser";
import compression from "compression";
import helmet from "helmet";

/**
 * Custom modules
*/
import config from "@/config";
import limiter from "@/lib/express-rate-limit";
import v1Router from "@/routes/v1";
import { connectToDatabase, disconnectFromDatabase } from '@/lib/mongoose'
import { logger } from "@/lib/winston";
import { log } from "console";

const app = express();

const corsOptions: CorsOptions = {
  origin: (origin, callback) => {
    if (config.NODE_ENV === 'development' || !origin || config.WHITELIST_ORIGINS.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`CORS Error: ${origin} is not allowed by CORS`), false);
    }
  }
};

app.use(cors(corsOptions));
// Enable JSON request body parsing
app.use(express.json());
// Enable URL-encoded request body parsing with extended mode
// extended: true allow rich object and arrays via queryString library
app.use(express.urlencoded({
  extended: true
}));
app.use(cookieParser());
// Enable response compression to reduce payload size and improve performance
app.use(compression({
  threshold: 1024 // Only compress reponses larger that 1KB
}));
// Use helmet to enhace security by setting various HTTP headers
app.use(helmet());
// Apply rate limiting middleware to prevent excessive requests and enhance security
app.use(limiter);

(async () => {
  try {
    await connectToDatabase();

    app.use('/api/v1', v1Router);

    app.listen(config.PORT, () => {
      logger.info(`Server running : http://localhost:${config.PORT}`);
    });
  } catch (error) {
    logger.error('Failed to start the server.', error);
    if (config.NODE_ENV === 'production')
      process.exit(1);
  }
})();

const handleServerShutdown = async () => {
  try {
    await disconnectFromDatabase();

    logger.info("Server SHUTDOWN");
    process.exit(0);
  } catch (error) {
    logger.error('Error during server shutdown', error);
  }
}

process.on('SIGTERM', handleServerShutdown);
process.on('SIGINT', handleServerShutdown);
import mongoose from 'mongoose';
import { config } from './index.js';

export const connectDB = async (): Promise<void> => {
  try {
    let uri = config.mongoUri;
    if (uri.endsWith('/')) {
      uri = `${uri}craftcv?retryWrites=true&w=majority`;
    }

    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
      autoIndex: true,
    });
    console.log(`[Database] ✅ MongoDB Atlas Connected: ${conn.connection.host}`);
  } catch (error: any) {
    console.error(`[Database Error] Could not connect to MongoDB at ${config.mongoUri}: ${error.message}`);
    console.warn(`[Database Notice] Please verify your MongoDB Atlas IP access list (whitelist 0.0.0.0/0 or current IP) and credentials.`);
  }
};

mongoose.connection.on('disconnected', () => {
  console.log('[Database] MongoDB connection disconnected');
});

mongoose.connection.on('reconnected', () => {
  console.log('[Database] MongoDB connection re-established');
});

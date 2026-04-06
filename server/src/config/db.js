const mongoose = require('mongoose');

const getMongoUri = () => process.env.MONGODB_URI || process.env.MONGO_URI;

const connectDB = async () => {
  const mongoUri = getMongoUri();

  if (!mongoUri) {
    throw new Error(
      'Mongo connection string is missing. Set MONGO_URI or MONGODB_URI to your MongoDB Atlas URI.'
    );
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      dbName: process.env.MONGO_DB_NAME || undefined,
      autoIndex: process.env.NODE_ENV !== 'production',
      serverSelectionTimeoutMS: 10000
    });

    console.log(`MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    if (mongoUri.startsWith('mongodb+srv://')) {
      error.message = `${error.message}. If you are using MongoDB Atlas, verify the URI, database user password, and Network Access IP allowlist.`;
    }

    throw error;
  }
};

module.exports = connectDB;

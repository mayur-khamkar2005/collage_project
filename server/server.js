const dotenv = require('dotenv');

// Load environment variables before importing the app so configuration is available everywhere.
dotenv.config();

const connectDB = require('./src/config/db');
const app = require('./src/app');

const PORT = process.env.PORT || 5000;
let server;

const startServer = async () => {
  try {
    await connectDB();

    server = app.listen(PORT, () => {
      console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
    });
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

startServer();

process.on('unhandledRejection', (err) => {
  console.error(`Error: ${err.message}`);

  if (server) {
    server.close(() => process.exit(1));
    return;
  }

  process.exit(1);
});

module.exports = app;

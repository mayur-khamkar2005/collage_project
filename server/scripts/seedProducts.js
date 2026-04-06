const dotenv = require('dotenv');
dotenv.config();

const mongoose = require('mongoose');
const connectDB = require('../src/config/db');
const Product = require('../src/models/Product');
const sampleProducts = require('../src/data/sampleProducts');

const shouldReset = process.argv.includes('--reset');

const seedProducts = async () => {
  try {
    await connectDB();

    if (shouldReset) {
      await Product.deleteMany({});
      console.log('Existing products cleared.');
    }

    const operations = sampleProducts.map((product) => ({
      updateOne: {
        filter: { name: product.name, category: product.category },
        update: { $set: product },
        upsert: true
      }
    }));

    const result = await Product.bulkWrite(operations);
    const totalProducts = await Product.countDocuments();

    console.log(
      `Seed complete. Upserts: ${result.upsertedCount}, modified: ${result.modifiedCount}, total products: ${totalProducts}.`
    );
  } catch (error) {
    console.error(`Seed failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedProducts();

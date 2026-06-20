const { MongoClient } = require('mongodb');
const config = require('./config');

const client = new MongoClient(config.mongoUri);

let db;

const connectDB = async () => {
  if (db) {
    return db;
  }
  await client.connect();
  db = client.db(config.mongoDbName);
  
  // Ensure collections exist
  await initializeCollections();
  
  return db;
};

const initializeCollections = async () => {
  const collectionNames = ['users', 'products', 'orders'];
  
  for (const collectionName of collectionNames) {
    try {
      const collections = await db.listCollections({ name: collectionName }).toArray();
      if (collections.length === 0) {
        await db.createCollection(collectionName);
        console.log(`Collection '${collectionName}' created.`);
      } else {
        console.log(`Collection '${collectionName}' already exists.`);
      }
    } catch (error) {
      console.error(`Error initializing collection '${collectionName}':`, error);
    }
  }
};

const getCollection = (name) => {
  if (!db) {
    throw new Error('Database is not connected. Call connectDB first.');
  }
  return db.collection(name);
};

module.exports = {
  connectDB,
  getCollection,
};

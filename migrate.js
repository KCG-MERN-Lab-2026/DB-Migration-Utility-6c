require('dotenv').config();
const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error('MONGODB_URI is not defined in .env file');
  process.exit(1);
}

const client = new MongoClient(uri);

async function runMigration() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');

    const database = client.db(); // gets the default database from the URI

    // Define source and target collection names
    const sourceCollectionName = 'sourceCollection';
    const targetCollectionName = 'targetCollection';

    const sourceCollection = database.collection(sourceCollectionName);
    const targetCollection = database.collection(targetCollectionName);

    // Check if source collection exists, if not create and insert sample data
    const sourceExists = await database.listCollections({ name: sourceCollectionName }).hasNext();
    if (!sourceExists) {
      console.log(`Source collection '${sourceCollectionName}' does not exist. Creating and inserting sample data.`);
      await sourceCollection.insertMany([
        { name: 'John Doe', age: 30 },
        { name: 'Jane Smith', age: 25 },
      ]);
    }

    // Drop target collection to start fresh (optional, remove if you want to append)
    await targetCollection.drop().catch(() => {}); // ignore error if not exists

    // Migration: copy all documents from source to target
    const cursor = sourceCollection.find();
    const documents = await cursor.toArray();

    if (documents.length > 0) {
      await targetCollection.insertMany(documents);
      console.log(`Migrated ${documents.length} documents from '${sourceCollectionName}' to '${targetCollectionName}'.`);
    } else {
      console.log('No documents found in source collection.');
    }

  } catch (err) {
    console.error('Migration failed:', err);
  } finally {
    await client.close();
  }
}

runMigration().catch(console.error);
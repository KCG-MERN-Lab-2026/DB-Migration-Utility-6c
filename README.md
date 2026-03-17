# MERN DB Migration Tool

A simple Node.js script for migrating data between MongoDB collections, built as part of a MERN stack project.

## Features

- Connects to MongoDB using connection string from environment variables
- Migrates documents from a source collection to a target collection
- Automatically creates sample data if source collection doesn't exist
- Safe migration process with error handling
- Configurable via environment variables

## Prerequisites

- Node.js (v14 or higher recommended)
- MongoDB Atlas or local MongoDB instance
- Environment variable `MONGODB_URI` set in `.env` file

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd mern-db-migration
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory with your MongoDB connection string:
   ```
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/<dbname>?retryWrites=true&w=majority
   ```

## Usage

To run the migration script:

```bash
npm run migrate
```

This will:
1. Connect to your MongoDB database
2. Create a source collection with sample data if it doesn't exist
3. Migrate all documents from the source collection to the target collection
4. Display the number of documents migrated

## Configuration

Modify the `migrate.js` file to change:
- Source collection name (currently `sourceCollection`)
- Target collection name (currently `targetCollection`)
- Sample data structure
- Migration logic as needed

## Environment Variables

- `MONGODB_URI`: MongoDB connection string (required)

## Script Details

The migration script (`migrate.js`) performs the following steps:
1. Loads environment variables
2. Establishes connection to MongoDB
3. Ensures source collection exists (creates with sample data if not)
4. Drops target collection (to start fresh)
5. Copies all documents from source to target collection
6. Reports migration results
7. Closes database connection

## License

ISC

## Author

Your Name

## Acknowledgments

- MongoDB Node.js Driver
- dotenv package
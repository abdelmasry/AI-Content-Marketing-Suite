const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');
const path = require('path');

// Define the storage file path
const adapter = new FileSync('db.json', { filePath: path.join(__dirname, '..', 'db.json') });
const db = low(adapter);

// Set defaults for the database
db.defaults({
  generations: [],
  settings: {
    brandVoice: {}
  }
}).write();

module.exports = db;

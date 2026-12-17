const mongoose = require('mongoose');
const mongoAtlasUri =
  "mongodb://localhost:27017/app";

mongoose.connect(
mongoAtlasUri,
    {
        useNewUrlParser: true,
        useUnifiedTopology: true
    }
);

const db = mongoose.connection;

db.on('error', console.error.bind(console, 'Error connection on mongodb'));

db.once('open', function () {
    console.log('Connected to database :: MongoDB');
});

module.exports = db;
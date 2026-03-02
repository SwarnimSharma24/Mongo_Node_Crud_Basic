const mongoose = require("mongoose");

//connection for mongoose
// mongoose
//   .connect("mongodb://127.0.0.1:27017/node_learning_seriesOne")
//   .then(() => console.log("Mongoose get Connected"))
//   .catch((err) => console.log("Mongoose connection failed", err));

async function connectMongoDb(url) {
  return mongoose.connect(url);
}

module.exports = {
  connectMongoDb,
};

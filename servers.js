const express = require("express");
const { connectMongoDb } = require("./connection");

const userRouter = require("./routes/users");
const { logReqRes } = require("./middlewares/index");

const app = express();
const PORT = 8000;

//connection
connectMongoDb("mongodb://127.0.0.1:27017/node_learning_seriesOne");

app.use(express.urlencoded({ extended: false }));
app.use(logReqRes("log.txt"));

// Routes
app.use("/user", userRouter);

app.listen(PORT, () => {
  console.log(`Your Serer is Listening on port ${PORT}`);
});

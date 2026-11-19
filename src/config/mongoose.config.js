const { default: mongoose } = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

// mongoose.set("strictQuery", true);
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Server Connected to DB"))
  .catch((err) => {
    console.log(err?.message ?? "Failed DB connection");
  });

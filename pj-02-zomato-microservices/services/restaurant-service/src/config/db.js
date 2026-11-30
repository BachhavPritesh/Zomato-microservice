const dns =
  require("dns");

const mongoose =
  require("mongoose");

const connectDB =
  async () => {
    try {
      // Node's c-ares resolver can fail SRV lookups on Windows when the local DNS refuses SRV queries.
      if (process.env.MONGO_URI && process.env.MONGO_URI.startsWith("mongodb+srv://")) {
        dns.setServers(["8.8.8.8", "1.1.1.1"]);
      }

      await mongoose.connect(
        process.env.MONGO_URI
      );

      console.log(
        "MongoDB connected"
      );

    } catch (error) {
      console.error(
        "MongoDB connection failed:",
        error.message
      );

      process.exit(1);
    }
  };

module.exports =
  connectDB;
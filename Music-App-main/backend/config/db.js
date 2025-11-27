import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const client = new MongoClient(process.env.MONGO_URI);

try {
  await client.connect();
  console.log("MongoDB database connection established successfully");
} catch (error) {
  console.error("MongoDB connection error:", error);
}

export default client;

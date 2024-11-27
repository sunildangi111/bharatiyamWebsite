import mongoose from "mongoose";

const connectDB = async () => {
  try {

    //checking the MONGODB_URI
    console.log("Mongo URI:", process.env.MONGO_URI);


    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`Database Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;

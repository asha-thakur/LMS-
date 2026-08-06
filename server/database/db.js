import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully");
        console.log("Connected Database:", mongoose.connection.name);
        console.log("Connected Host:", mongoose.connection.host);

    } catch (error) {
        console.log("error occured", error);
    }
};

export default connectDB;
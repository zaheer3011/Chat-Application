import mongoose from "mongoose";

// Function to connect to the mangodb database
export const connectDB = async () => {
    try {
        mongoose.connection.on("connected", () => console.log('Database connected'));
        await mongoose.connect(`${process.env.MONGO_URI}/chat_app`)
    } catch (error) {
     console.log(error);
        
    }
}
import mongoose from "mongoose";

export async function connect() {
    try {
        await mongoose.connect(process.env.mongo_url!);
        // mongoose.set('strictPopulate', true);
        mongoose.connection.on('connected', () => {
            console.log('Connected to MongoDB database');
        });

        mongoose.connection.on('error', (err) => {
            console.error('MongoDB connection error: ', err);
            process.exit(1);
        });

        mongoose.connection.on('disconnected', () => {
            console.log('MongoDB connection disconnected');
        });
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}

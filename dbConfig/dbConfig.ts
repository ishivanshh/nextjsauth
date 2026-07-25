import mongoose from "mongoose";

export async function connect(){
    try{
        mongoose.connect(process.env.MONGO_URL!);
        const connection = mongoose.connection;

        connection.on('connected', () => {
            console.log("MongoDB connected successfully");
        });

        connection.on('error', (err) => {
            console.log("Error connecting to MongoDB:", err);
            process.exit(1);
        });
    }
    catch(error){
        console.log("Error connecting to MongoDB:", error);
        console.log(error);
    }
};
import mongoose from "mongoose";
import dns from "dns";

//force node.js to use google dns
dns.setServers(["8.8.8.8", "8.8.4.4"]);

export const connectDB = async() =>{
    try{
        const uri = process.env.MONGO_URI;

        //no uri
        if(!uri){
            throw new Error("MONGO_URI is not defined");
        }

        //uri found and connected to MongoDB
        const conn = await mongoose.connect(uri) ;
        console.log(`MongoDB connected : ${conn.connection.host}`);
    }
    catch(err){
        //connection failed
        console.error("MongoDB connection error : ", err.message);
        process.exit(1);
    }
};
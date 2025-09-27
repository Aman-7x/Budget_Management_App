import mongoose  from "mongoose";
import dotenv from "dotenv";

dotenv.config();


export const dbConnect = async()=>{
    try {
        const connect = mongoose.connect(process.env.DB_URI);
        if(connect){
            console.log("Database Connection Successfully");
        }
    } catch (error) {
        console.log(error);
    }
}

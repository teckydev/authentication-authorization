import mongoose from "mongoose";
const connectDb = async ()=>{
    try{
await mongoose.connect(process.env.MONGO_URL,{
    dbName:"MERNAuthentication"
})
    }
    catch(error){
        console.log("Error in DB connection", error);
    }
}
export default connectDb;
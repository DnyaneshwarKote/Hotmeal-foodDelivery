import mongoose from "mongoose";

export const connectDB = async () =>{
    await mongoose.connect('mongodb://localhost:27017/Food-delivery').then(()=>{
       console.log('DB connected') ;
    })
}
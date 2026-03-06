import mongoose from "mongoose";

const multerschema = new mongoose.Schema({
    name:String,
    image:String
},{timestamps:true})

const imageuploadmodel = mongoose.model('imagedata',multerschema)

export default imageuploadmodel
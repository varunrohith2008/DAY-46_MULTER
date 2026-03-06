import express from 'express';
import {imageAdding,getdatas}from '../controller/multercontroller.js'


const route = express.Router()

route.post("/uploaddata",uploads.single("image"),imageAdding)
route.get("/getdataforimage",getdatas)
export default route;
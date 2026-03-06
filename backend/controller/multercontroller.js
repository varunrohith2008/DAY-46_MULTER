export const imageAdding = async(req,res)=>{
    try {
        console.log(req.body);
        console.log(req.file);

        const addingdata = await multermodel.create({
            name:req.body.name,
            image:req.file.path
        })
        res.status(201).json({msg:"File added Successfully"})
        
        
    } 
    catch (error) {
      console.log(error,"error");
      res.status(500).json({msg:"Something Went Wrong"})
        
    }
}

export const getdatas = async(req,res)=>{
    const getdata = await multermodel.find()
    res.status(200).json({getdata}) 
}
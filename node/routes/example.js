const express=require("express");
const exampleRouter=express.Router();
const multer=require("multer")
const path=require("path")
const food= [{name:"Apple",image:"apple.jpg"}]
// Configure disk storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'assets/example'); // Make sure this folder exists
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    // Append the original extension using path.extname
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

exampleRouter.get("/food",(req,res)=>{

    try {
        res.render("food",{food:food})
    } catch (error) {
        console.log(error);
        res.send("Yo error")
    }
   
})

exampleRouter.post("/add",upload.single("image"),(req,res)=>{
 try {
    console.log(req.file);
    console.log(req.body);

    food.push({
        name:req.body.name,
        image:req.file.filename
    })

    res.redirect("/example/food")
    } catch (error) {
        console.log(error);
        
        res.send("Yo error")
    }

})

exampleRouter.delete("/food/:id",(req,res)=>{
    try {
        const {id}=req.params;
        if(id>=0 && id<food.length){
            food.splice(id,1)
        }
        res.redirect("/example/food")
    } catch (error) {
        console.log(error);
    }
})

module.exports=exampleRouter
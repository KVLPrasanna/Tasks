const express= require("express");
const path = require("path");
const methodOverride = require("method-override");
const exampleRouter = require("./routes/example");
const app=express()

////////// view engine
app.set("view engine","ejs");

/////////  ejs-views setup

app.set("views",path.join(__dirname,"views"))

/// static files
app.use(express.static(path.join(__dirname,"assets")))
app.use(methodOverride("_method"))
app.use(express.json());
app.use(express.urlencoded())
app.get("/",(req,res)=>{
    res.send("Hello")
})

app.use("/example",exampleRouter)

app.listen(8000,()=>{
    console.log("Server is running");
})
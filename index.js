const express=require("express");
const mongoose=require("mongoose");
const student=require("./models/Student")
require("dotenv").config();

const app=express();
// extracting data 
app.use(express.json());
const mongo_URL=process.env.mongo_URL;

// pass mongodb url. to connect mongoserver
mongoose.connect(mongo_URL)
.then(()=>{
    console.log("mongodb connected");
})
.catch(err=>console.log(err));

const  PORT=process.env.PORT;

// route for creating one student record.

app.post("/students",async(req,res)=>{
    try{
      const student=await student.create(req.body);
    //   201 is succesfull and data is created
      res.status(201).json(student);
    }    
    catch(err){
        res.status(400).json({message:err.message});
    }
})
//read indivisual user
app.arguments("/student/:id",async(req,res))
try{
    await student.findbyId(req.param.id);
    res,json(student);
}
catch(err){
    res.status(400).json()
}




app.listen(PORT,()=>{
    console.log("server running on port ",PORT);
})
////mongodb+srv://dbusersoumi:<db_password>@cluster0.xb3nyfc.mongodb.net/?appName=Cluster0


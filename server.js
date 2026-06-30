const express=require("express");

const mongoose=require("mongoose");

const cors=require("cors");

require("dotenv").config();


const userRoutes =
require("./routes/userRoutes");


const app=express();


app.use(cors());

app.use(express.json());



mongoose.connect(
process.env.MONGO_URL
)
.then(()=>{

console.log("MongoDB Connected");

});



app.use(
"/api/users",
userRoutes
);



app.listen(
5000,
()=>{

console.log(
"Server running on 5000"
);

});
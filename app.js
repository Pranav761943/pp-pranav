// const express=require("express")
// //s1-import the package
// const mongoose=require('mongoose');
// const { type } = require("os");
// const app=express();
// const port=3000
// //api

const { default: mongoose } = require("mongoose");



// app.use(express.json()) //middleware
// app.get('/movies',function(req,res){
//     res.json({
//         name:"bahubali",
//         director:"rajumouli",
//         actor:"prabhas",
//         rating:5
//     })
// })

// app.post('/upload',function(req,res){
//     res.json({
//         message:"photo is uploaded succesfully"
//     })
// })

// app.post('/users',function(req,res){
//     res.json({
//         message:"registartion succesful"
//     })
// })

// app.get('/fact',function(req,res){
//  res.send("cat is an animal")
// })

// //s2-establish a connection
// async function connection(){
//    await mongoose.connect('mongodb://localhost:27017/db')
// }


// //s3-create aschema      table-users-->username,password,email

// let userschema=new mongoose.Schema({
// username:{type:String,required:true,unique:true},
// password:{type:String,required:true},
// email:{type:String,required:true}
// })

// //s4  create a model
// let usermodel=mongoose.model('users',userschema);



// app.listen(port,function(){
//     console.log(`the server is running on ${port}`)
//     connection();
//     console.log('DB CONNECTED')

//     usermodel.create({
//         username:'Ravichandra',
//         password:'123456789',
//         email:"ravi@gmail.com"
//     },{
//         username:'Prabhas',
//         password:'spirit',
//         email:"prabhas@gmail.com"
//     },{
//         username:'Pawan kalyan',
//         password:'1234567899',
//         email:"pawankalyan@gmail.com"
//     })
    
// })
// let users = await usermodel.find({username:"Pranav"})
// console.log(users);
// let movies=[{name:"bahubali",
//     director:"rajumouli"
// },{name:"kgf",
// director:"prasanth neel"
// },{name:"kantara",
// director:"risabh shetty"
// }
// ]
// console.log(movies);

// let numbers=[1,2,3,4,5,6];
// let res=numbers.filter(function(n){
//     return n%2==0
// })
// console.log(res);
// //[2,4,6]

//arrow functions
function sum(a,b){
    return a+b;
}
let a=sum(a,b)=>{
    return a+b;
}
function(){
    console.log(hello);
}
()=>{
    mongoose.connect("hnfjfvu");
}
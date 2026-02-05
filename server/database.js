const  mongoose = require("mongoose");

const databaseConnection= async () => {

    await  mongoose.connect("mongodb://localhost:27017/bookstore").then (()=>{
        console.log("DataBase connected successfully!!");
        
    }).catch((err)=>{
        console.log("DataBase connection failed",err);
        
    });

};

module.exports =  databaseConnection;
const express = require("express");
const databaseConnection = require("./database");
const bookRouter = require("./routes/book.route")
const cors = require("cors");

//database connections
databaseConnection();

const app = express();


app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res)=>{
    res.send("hello world")
})

app.use('/book', bookRouter) 

app.listen(8000, () => {
    console.log("port is running at 8000");
    
})
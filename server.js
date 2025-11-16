const express = require('express')
const app = express()
const mongoose = require("mongoose");
const db = require("./db.js");
require('dotenv').config();
//require('./jwt.js');





const bodyParser = require("body-parser");
app.use(bodyParser.json());
const PORT = process.env.PORT || 3000;



const userRoutes = require('./routes/userRoutes.js');
const candidateRoutes = require('./routes/candidateRoutes.js');


app.use("/user", userRoutes);
app.use("/candidate", candidateRoutes);



app.listen(3000, ()=> {
  console.log("server running on post 3000");
});

const express = require('express')
const router = express.Router();
const User = require("../models/user");
const  {jwtAuthMiddleware, generateToken} = require('./../jwt');



router.post("/signup", async (req, res) =>{
try{
  const data = req.body
  const newUser = new User(data);

  const response = await newUser.save();
  console.log("data saved");

const payload = {
  id: response.id,
}
console.log(JSON.stringify(payload));
const token = generateToken(payload);
console.log("Token is :", token)

  res.status(200).json({response: response, token: token});
}
catch(err){
  console.log(err);
  res.status(500).json({error: "Internal Server Error"});
}
})

router.post("/login", async(req,res) =>{
  try{
  // extract aadharcardnumber and password from request body
  const {aadharCardNumber, password} = req.body

  // find the user by aadhaecardnumber
  const user = await User.findOne({aadharCardNumber: aadharCardNumber});

  if( !user || !(await user.comparePassword(password))){
    return res.status(404).json({error: 'Invaid username and password'});
  }

  const payload = {
    id: user.id,
  }
const token = generateToken(payload);

  res.json(token);
}
 catch(err){
    console.log(err);
  res.status(500).json({error: "Internal Server Error"});
}
})


router.get("/profile", async(req,res) =>{
  try{
   const userData = req.user;
   const userId = userData.id;
   const user = await Person.findById(userId);
  res.status(200).json(data);
}
 catch(err){
    console.log(err);
  res.status(500).json({error: "Internal Server Error"});
}
})



router.put("/profile/password", async (req,res)=>{
  console.log("put hit");
  try{
     const userId = req.user; 
     const {currentPassword, newPassword} = req.body
     
     const user = await User.findById(userId);

     if (!(await user.comparePassword(currentPassword))){
      return res.status(401).json({error:'Invalid password'});
     }

user.password = newPassword;
await user.save();

     console.log("password updated");
     res.status(200).json({message: "Password update"});
  }
  catch{err}

  console.log("err");
     res.status(500).json({error: "internal server error"});
})

module.exports = router;
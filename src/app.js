require("dotenv").config();

const express = require("express");

const connectDB = require("./config/database");
const app = express();
const { adminAuth } = require("../middlewares/auth");
const User = require("./models/user");

app.use(express.json());

app.post('/signup', async (req, res, next) =>{


    console.log(req.body);
   

    const user = new User(req.body);

   try{ await user.save();

    res.send("User added successfully");
   }catch (err){
    res.status(400).send("Error saving the user: " + err.message);
   }
});

// app.get("/users", async (req, res) =>{
// const userEmail = req.body.emailId;
// try{

//    const users =  await User.find({ emaild: userEmail});

//    if(users.length === 0){
//     res.status(404).send("User not found");
//    }
//    res.send(users);


// } catch(err){
//     res.status(400).send("something went wrong");
// }
// })

app.get('/feed', async (req, res) =>{
     try{
       const users = await User.find({});
     res.send(users);
     }
     catch(err){
        res.status(400).send("something went wrong");
     }
})

connectDB();

app.use("/admin/allData", adminAuth, (req, res) => {
    console.log("Admin is authorized now and has access to all data");
    res.send("Authorized admin access for all data");
});

app.use("/admin/DeleteUser", (req, res) => {
    console.log("Admin can delete any user");
    res.send("Authorized admin deleted the user");
});

app.listen(3000, () => {
    console.log("Server running successfully...");
});
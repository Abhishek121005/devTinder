require("dotenv").config();

const express = require("express");

const connectDB = require("./config/database");
const app = express();
const { adminAuth } = require("../middlewares/auth");
const User = require("./models/user");

app.use(express.json());


app.post("/signup", async (req, res) => {
    console.log("🔥 SIGNUP ROUTE HIT");
    console.log("Body:", req.body);

    try {
        const user = new User(req.body);

        await user.save();

        console.log("✅ USER SAVED");

        res.send("User added successfully");
    } catch (err) {
        console.error("❌ ERROR:", err);
        res.status(400).send(err.message);
    }
});

app.get("/users", async (req, res) =>{
const userEmail = req.body.emailId;
try{

   const users =  await User.find({ emaild: userEmail});

   if(users.length === 0){
    res.status(404).send("User not found");
   }
   res.send(users);


} catch(err){
    res.status(400).send("something went wrong");
}
})

app.patch("/users/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const { emailId } = req.body;
  
      const updatedUser = await User.findByIdAndUpdate(
        userId,
        { emailId: emailId },
        { new: true, runValidators: true }
      );
  
      if (!updatedUser) {
        return res.status(404).send("User not found");
      }
  
      res.send({
        message: "User updated successfully",
        user: updatedUser
      });
  
    } catch (err) {
      console.error(err);
      res.status(400).send(err.message);
    }
  });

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
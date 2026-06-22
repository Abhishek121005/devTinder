const express = require('express');

const app = express();

app.use("/user", (req, res, next) => {
  //Route Handler
  // res.send("Route Handler 1");
  console.log("Handle the route user");
  next();
  res.send("RESPONSE!!")
}, (req, res) => {
  // Route handler 2
  console.log("Handling the 2 route");
  res.send("Res2");
});   
 

 





  app.listen(3000, () => {
    console.log("Server running successfull....")
  });
      
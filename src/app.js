const express = require('express');

const app = express();

app.use("/user", (req, res, next) => {
  //Route Handler
  // res.send("Route Handler 1");
  console.log("Handle the route user");
  next();
  res.send("RESPONSE!!")
}, (req, res, next) => {
  // Route handler 2
  console.log("Handling the 2 route");
  next();
  // res.send("Res2");
  
}
, (req, res, next) => {
  // Route handler 3
  console.log("Handling the 3 route");
  // res.send("Res3");
  next();

}
, (req, res, next) => {
  // Route handler 4
  console.log("Handling the 4 route");
  // res.send("Res4");
  next();
  
}
, (req, res, next) => {
  // Route handler 5
  console.log("Handling the 5 route");
  // next();  ///////////////////////////////
  // res.send("Res5");
  
});   
 
  app.listen(3000, () => {
    console.log("Server running successfull....")
  });
      
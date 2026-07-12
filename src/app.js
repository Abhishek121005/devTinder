const express = require('express');

const app = express();

// app.use("/", (req, res, next) => {
//   // res.send("Handling / route");             ///MIDDLEWARES
//   next(); 
// })

app.get("/admin/getAllData", (req, res) =>{
res.send("GET THE ALL DATA");
});
  
app.get("/admin/DeleteData", (req, res) =>{
  res.send("DELETING THE  DATA");
  });
    

  app.listen(3000, () => {
    console.log("Server running successfull....")
  });
      
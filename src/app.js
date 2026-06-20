const express = require('express');

const app = express();
 

app.get("/user/:userId/:name/:pasword", (req, res) => {
  console.log(req.params);
  res.send({firstName: "abhi", lastName: "parmar"})
});


  app.listen(3000, () => {
    console.log("Server running successfull....")
  });
      
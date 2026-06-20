const express = require('express');

const app = express();

app.use("/test", (req, res) => {
    res.send("Hello from server!")
});
app.use("/login", (req, res) => {
    res.send("Hello from server login page!")
});

  app.listen(3000, () => {
    console.log("Server running successfull....")
  });
    
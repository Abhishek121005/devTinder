const express = require('express');

const app = express();

// this works only for the get req on /test
app.get("/user", (req, res) => {
  res.send({firstName: "abhi", lastName: "parmar"})
});


app.post("/user", (req, res) => {
  res.send("data successfully saved to DB.")
});




// this works for all the HTTP methods API calls to /test
app.use("/test", (req, res) => {
    res.send("Hello from server!")
});



// app.use("/login", (req, res) => {
//     res.send("Hello from server login page!")
// });

  app.listen(3000, () => {
    console.log("Server running successfull....")
  });
      
// const express = require("express");
// const app = express()

// app.get("/" , (req, res) =>{
//     res.send("Successfully your request accpted ")
// });
// app.post("/" , (req, res) =>{
//     res.send("Successfully POST your request accpted ")
// });
// app.put("/" , (req, res) =>{
//     res.send("Successfully PUT your  request accpted ")
// });
// app.delete("/" , (req, res) =>{
//     res.send("Successfully DELETE your request accpted ")
// });

// module.exports = app


const express = require("express");
const app = express();



app.get("/", (req ,res) =>{
    res.send("Good morning Bangladesh");
    res.end();
});
app.get("/register", (req ,res) =>{
    res.send("Good Afternoon Bangladesh");
    res.end();
});
app.get("/login", (req ,res) =>{
    res.send("Good Evaning Bangladesh");
    res.end();
});
app.get("/about", (req ,res) =>{
    res.send("Good afternoon Bangladesh");
    res.end();
});

module.exports = app
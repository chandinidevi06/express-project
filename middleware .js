var express = require("express");
var app = express();

app.use(express.json());


var myMiddleware = (req, res, next) => {
    // if (req.method === "POST" && (!req.body.name || req.body.name.trim() === "")) {
        return res.status(400).json({ error: "Name cannot be empty" });
    
    next();
};

app.use(myMiddleware);


var myData = [
   {
    id:1,
    name:"data 1"
   },
   {
    id:2,
    name:"data 2"
   },
   {
    id:3,
    name:"data 3"
   },
   {
    id:4,
    name:"data 4"
   }
];

app.get("/", (req, res) => {
    res.send("I am the main URL");
});


app.get("/users", (req, res) => {
    res.json(myData);
});

app.get("/users/:id", (req, res) => {
    var myId = parseInt(req.params.id);
    var result = myData.find(item => item.id === myId);

    if (result) {
        res.json(result);
    } else {
        res.status(404).json({ message: "Invalid ID" });
    }
});

app.post("/users", (req, res) => {
    var newData = {
        id: myData.length + 1,
        name: req.body.name 
    };
    myData.push(newData);
    res.status(201).json(newData);
    console.log(myData);
});

var port = 5010;
app.listen(port, () => {
    console.log("The server is running on port");
});






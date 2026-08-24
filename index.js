const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();

app.use(express.json());

const USERS = [];
const ORGANIZATIONS = [];
const BOARDS = [];
const ISSUES = [];

const USER_ID = 1;
const ORGANIZATION_ID = 1;
const BOARD_ID = 1;
const ISSUE_ID = 1;

app.post("/signup", (req,res) => {
    const username = req.body.username;
    const password = req.body.password;

    const userExists = USERS.find(user => user.username == username);

    if(userExists){
        return res.status(403).json({message : "User already exists!"});
    }

    USERS.push({
        id : USER_ID++,
        username,
        password
    });

    res.json({
        message : "signed up succesfully!"
    })
})

app.post("/signin", (req,res) => {
    const username = req.body.username;
    const password = req.body.password;

    const userExists = USERS.find(user => user.username == username && user.password == password);

    if(!userExists){
        return res.status(403).json({message : "User does not exist!"});
    }

    const token = jwt.sign(username,"super-secret-key");
    
    res.json({
        token
    })
})

app.listen(3000);
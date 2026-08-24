const express = require("express");
const jwt = require("jsonwebtoken");
const {authMiddleware} = require("./middlewares/authMiddleware")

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

    const token = jwt.sign({
        userId : userExists.id
    },"super-secret-key");
    
    res.json({
        token
    })
})

app.post("/organization", authMiddleware, (req,res) => {
    const userId = req.body.userId;
    ORGANIZATIONS.push({
        id: ORGANIZATION_ID++,
        title: req.body.title,
        description: req.body.description,
        admin : userId,
        members : []
    })

    res.json({
        message : "Org created",
        id : ORGANIZATION_ID-1
    })
})

app.post("/add-member-to-organization", (req,res) => {
    const userId = req.body.userId;
    const organizationId = req.body.organizationId;
    const memberUser = req.body.memberUser;

    const organization = ORGANIZATIONS.find(org => org.id == organizationId);

    if(!organization){
        res.status(411).json({
            message : "No such organisation"
        })
    }
    if(userId != organization.admin){
        res.status(411).json({
            message : "You are not authorised to do that"
        })
    }

    const member = USERS.find(user => user.username == memberUser);

    if(member){
        res.status(411).json({
            message : "No such member exists"
        })
    }

    organization.members.push(member.id);

    res.json({
        message : "New Member Added!"
    })
})

app.post("/board", (req,res) => {
    
})

app.post("/issue", (req,res) => {
    
})

app.get("/boards", (req,res) => {

})

app.get("/issues", (req,res) => {
    
})

app.delete("/members", (req,res) => {
    const userId = req.body.userId;
    const organizationId = req.body.organizationId;
    const memberUser = req.body.memberUser;

    const organization = ORGANIZATIONS.find(org => org.id == organizationId);

    if(!organization){
        res.status(411).json({
            message : "No such organisation"
        })
    }
    if(userId != organization.admin){
        res.status(411).json({
            message : "You are not authorised to do that"
        })
    }

    const member = USERS.find(user => user.username == memberUser);

    if(member){
        res.status(411).json({
            message : "No such member exists"
        })
    }

    organization.members = organization.members.filter(memberId => memberId != member.id);

    res.json({
        message : "Member Deleted!"
    })
})
app.listen(3000);
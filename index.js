const express = require("express");
const jwt = require("jsonwebtoken");
const {authMiddleware} = require("./middlewares/authMiddleware");
const {userModel, organizationModel, boardModel, issueModel} = require("./models");

const app = express();

app.use(express.json());


//CREATE
app.post("/signup", async (req,res) => {
    const username = req.body.username;
    const password = req.body.password;

    const userExists = await userModel.findOne({
        username : username
    });

    if(userExists){
        return res.status(403).json({message : "User already exists!"});
    }

    const newUser = await userModel.create({
        username : username,
        password : password
    })

    res.json({
        id : newUser._id,
        message : "signed up succesfully!"
    })
})

app.post("/signin", async (req,res) => {
    const username = req.body.username;
    const password = req.body.password;

    const userExists = await userModel.findOne({
        username : username,
        password : password
    });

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

app.post("/organization", authMiddleware, async (req,res) => {
    const userId = req.userId;
    const title = req.body.title;
    const description = req.body.description;
    
    const newOrg = await organizationModel.create({
        title : title,
        description: description,
        admin : userId,
        members : []
    });

    res.json({
        id : newOrg._id,
        message : "Org created"
    })
})

app.post("/add-member-to-organization",authMiddleware , async (req,res) => {
    const userId = req.userId;
    const organizationId = req.body.organizationId;
    const memberUser = req.body.memberUser;

    const organization = await organizationModel.findOne({
        _id : organizationId
    })

    if(!organization){
        return res.status(411).json({
            message : "No such organization"
        })
    }
    // console.log(organization);
    if(userId != organization.admin.toString()){
        return res.status(411).json({
            message : "You are not authorised to do that"
        })
    }

    const member = await userModel.findOne({
        username : memberUser
    })

    if(!member){
        return res.status(411).json({
            message : "No such member exists"
        })
    }

    // organization.members.push(member._id);
    // await organization.save();

    await organizationModel.updateOne({
        _id : organizationId
    },{
        $addToSet : {members : member._id}
    })

    res.json({
        message : "New Member Added!"
    })
})

app.post("/board", authMiddleware, async (req,res) => {
    const userId = req.userId;
    const title = req.body.title;
    const description = req.body.description;
    const organizationId = req.body.organizationId;

    const organization = await organizationModel.findOne({
        _id : organizationId
    })

    if(!organization){
        return res.status(404).json({
            message : "There's no such organization"
        })
    }

    const isAdmin = userId == organization.admin.toString();
    const isMember = organization.members.find(member => member == userId);
    if(!isAdmin && ! isMember){
        return res.status(404).json({
            message : "You are not authorised to do this"
        })
    }

    const newBoard  = await boardModel.create({
        title : title,
        description : description,
        organizationId : organizationId
    })

    res.json({
        id : newBoard._id,
        message : "New Board created"
    })
})

app.post("/issue", authMiddleware, async (req,res) => {
    const userId = req.userId;
    const title = req.body.title;
    const description = req.body.description;
    const boardId = req.body.boardId;

    const board = await boardModel.findOne({
        _id : boardId
    })

    if(!board){
        return res.status(404).json({
            message : "No such board exists"
        })
    }

    const organization = await organizationModel.findOne({
        _id : board.organizationId.toString()
    })

    if(!organization){
        return res.status(404).json({
            message : "There's no such organization"
        })
    }

    const isAdmin = userId == organization.admin.toString();
    const isMember = organization.members.find(member => member == userId);

    if(!isAdmin && !isMember){
        return res.status(404).json({
            message : "You are not authorised to do this"
        })
    }

    const newIssue = await issueModel.create({
        title : title,
        description : description,
        boardId : boardId
    })

    res.json({
        id : newIssue._id,
        message : "New issue created"
    })
})

//READ
app.get("/boards", (req,res) => {

})

app.get("/issues", (req,res) => {
    
})

app.get("/members", (req, res) => {

})

//UPDATE
app.put("/issues", (req, res) => {

})

//DELETE
app.delete("/members", authMiddleware, async (req,res) => {
    const userId = req.userId;
    const organizationId = req.body.organizationId;
    const memberUser = req.body.memberUser;

    const organization = await organizationModel.findOne({
        _id : organizationId
    });

    if(!organization){
        return res.status(411).json({
            message : "No such organization"
        })
    }
    if(userId != organization.admin.toString()){        
        return res.status(411).json({
            message : "You are not authorised to do that"
        })
    }

    const member = await userModel.findOne({
        username : memberUser
    });

    if(!member){
        return res.status(411).json({
            message : "No such member exists"
        })
    }

    await organizationModel.updateOne({
        _id : organizationId
    },{
        $pull : {members : member._id}
    })

    res.json({
        message : "Member Deleted!"
    })
})
app.listen(3000);
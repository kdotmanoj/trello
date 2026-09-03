const mongoose = require("mongoose");
mongoose.connect("")

const userSchema = mongoose.Schema({
    username: String,
    password: String
})

const organizationSchema = mongoose.Schema({
    title: String,
    description: String,
    admin : mongoose.Types.ObjectId,
    members : [mongoose.Types.ObjectId]
})

const boardSchema = mongoose.Schema({
    title : String,
    description : String,
    organizationId : mongoose.Types.ObjectId
})

const issueSchema = mongoose.Schema({
    title : String,
    description : String,
    boardId : mongoose.Types.ObjectId
})

const userModel = mongoose.model("users",userSchema);
const organizationModel = mongoose.model("organizations",organizationSchema);
const boardModel = mongoose.model("boards",boardSchema);
const issueModel = mongoose.model("issues",issueSchema);

module.exports = {
    userModel,
    organizationModel,
    boardModel,
    issueModel
}
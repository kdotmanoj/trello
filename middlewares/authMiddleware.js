const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next){
    const token = req.headers.token;

    if(!token){
        return res.status(404).json({message : "You are not logged in!"});
    }

    const decoded = jwt.verify(token,"super-secret-key");
    const userId = decoded.userId;

    if(!userId){
        return res.status(404).json({message : "Malformed token!"});
    }

    req.userId = userId;

    next();
}

module.exports = {authMiddleware}
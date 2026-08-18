 const mongoose = require('mongoose')

 const blackListSchema = new mongoose.Schema({
     token: {
         type: String,
         required: [true, " token is required to be true"]
     }
 }, {
     timestamps: true,
 })
 const blacklistModel = mongoose.model("blackListToken", blackListSchema);
 module.exports = blacklistModel;
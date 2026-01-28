let mongoose=require("mongoose")
let sch=new mongoose.Schema({
    "_id":String,
    "name":String,
    "dob":Date,
    "gen":String,
    "phno":String,
    "email":String,
    "photo":String,
    "te":Number,
    "hn":Number,
    "en":Number,
    "m":Number,
    "s":Number,
    "sc":Number
})
let um=mongoose.model("result",sch)
module.exports=um
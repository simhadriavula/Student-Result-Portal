let bcrypt=require("bcrypt")
let jwt=require("jsonwebtoken")
const ad = require("../model/admodel")
let reg=async(req,res)=>{
    try{
        let hash=await bcrypt.hash(req.body.pwd,10)
        let data=new ad({...req.body,"pwd":hash})
        await data.save()
        res.json({"msg":"reg done"})

    }
    catch(err)
    {
        res.json({"err":"error in admin reg"})
    }
}
let login=async(req,res)=>{
    try{
        let obj=await ad.findById(req.body._id)
        if(obj)
        {
            let f=await bcrypt.compare(req.body.pwd,obj.pwd)
            if(f)
            {
               res.json({"token":jwt.sign({"_id":obj._id},"abcd"),"name":obj.name})
            }
            else{
                res.json({"msg":"check password"})
            }

        }
        else{
            res.json({"msg":"check email"})
        }

    }
    catch(err)
    {
        res.json({"err":"error in  login"}) 
    }
}
let islogin=async(req,res,next)=>{
    try{
       jwt.verify(req.headers.authorization,"abcd")
       next()
    }
    catch(err)
    {
        res.json({"err":"please log in"})
    }
}

module.exports={reg,login,islogin}
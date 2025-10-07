const express=require("express")
const router=express.Router()
const zod=require("zod")
const jwt=require("jsonwebtoken")
const JWT_SECRET="myjwtsecret"
const bcrypt=require("bcrypt")
const { User }=require("../db")
const authMiddle = require("../Middleware")

const RegisterSchema=zod.object({
    username:zod.string(),
    password:zod.string().min(8),
    firstName:zod.string(),
    lastName:zod.string().optional()
})
router.post("/register",async(req,res)=>{
    const { success }=RegisterSchema.safeParse(req.body)
    if(!success){
        return res.status(403).json({
            "msg":"Invalid Inputs"
        })
    }
    try{
        const userExist=await User.findOne({
        username:req.body.username
    })
    if (userExist){
        return res.status(403).json({
            "msg":"User Already Exist"
        })
    }
    const hashedPassword=await bcrypt.hash(req.body.password,10)
    const newUser=await User.create({
        username:req.body.username,
        password:hashedPassword,
        firstName:req.body.firstName,
        lastName:req.body.lastName
    })
    if (newUser){
        const token=jwt.sign(req.body.username,JWT_SECRET)
        return res.status(200).json({
        token:token,
        user:newUser
    })
    }
    
    }
    catch(e){
        console.log(e)
        return res.status(409).json({
            msg:"Catch Block"
        })
    }
})
const LoginSchema=zod.object({
    username:zod.string(),
    password:zod.string()
})
router.post("/signin",async(req,res)=>{
    const { success }=LoginSchema.safeParse(req.body)
    const username=req.body.username
    const password=req.body.password
    if (!success){
        return res.status(411).json({
            msg:"Invalid Credentials"
        })
    }
    try{
    if (username=="admin" && password=="admin"){
        const token=jwt.sign({username,role:"admin"},JWT_SECRET)
        return res.status(200).json({
            token:token,
            role:"admin"
        })
    }
    const VerifyUser=await User.findOne({
        username
    })
    if(!VerifyUser){
        res.status(411).json({
            msg:"User doesnot exist"
        })
    }
    const ValidPassword=await bcrypt.compare(password,VerifyUser.password)
    if(!ValidPassword){
        return res.status(411).json({
            msg:"Invalid password"
        })
    }
    const token=jwt.sign({username,role:"user"},JWT_SECRET)
    return res.status(200).json({
        token:token,
        role:"user",
        userId:VerifyUser._id
    })
}
catch(e){
    console.log(e)
    res.status(402).json({
        msg:"Catch Block"
    })
}
})
const updateSchema=zod.object({
    username:zod.string().optional(),
    firstName:zod.string().optional(),
    lastName:zod.string().optional()
})
router.put("/update",authMiddle("user"),async(req,res)=>{
    const { success }=updateSchema.safeParse(req.body)
    if(!success){
        return res.json({
            msg:"Invalid zod"
        })
    }
    try{
        const UserExist=await User.findOne({
        username:req.body.username
    })
    if(UserExist){
        return res.json({
            msg:"This username is already Taken"
        })
    }
    const updatedUser=await User.updateOne({
        username:req.body.username,
        firstName:req.body.firstName,
        lastName:req.body.lastName,
    })
    return res.json({
        msg:"Update Success"
    })}
    catch(e){
        console.log(e)
        return res.json({
            msg:"Catch block"
        })
    }
})

router.get("/view",authMiddle("admin"),async(req,res)=>{
   try{
    const FindUser=await User.find({})
    if(!FindUser){
        return res.json({
            msg:"No user found"
        })
    }
    return res.json({
        FindUser
    })
}
    catch(e){
        console.log(e)
        return res.json({
            msg:"Catch block"
        })
    }
})

router.get("/view/profile",authMiddle("user"),async(req,res)=>{
   try{
    const FindUser=await User.findOne({
        username:req.user.username
    })
    if(!FindUser){
        return res.json({
            msg:"No user found"
        })
    }
    return res.json({
        _id:FindUser._id,
        username:FindUser.username,
        firstName:FindUser.firstName,
        lastName:FindUser.lastName
    })
}
    catch(e){
        console.log(e)
        return res.json({
            msg:"Catch block"
        })
    }
})
router.delete("/delete/:id",authMiddle("admin"),async(req,res)=>{
    try{
    const deleteUser=await User.deleteOne({
        _id:req.params.id
    })
    return res.json({
            msg:"User Deleted Successfully"
        })
    }
    catch(e){
        return res.json({
            msg:"Catch Block"
        })
    }
})
module.exports=router
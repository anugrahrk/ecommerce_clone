const jwt=require("jsonwebtoken")
const JWT_SECRET="myjwtsecret"
function authMiddle(reqRole=null){
    return  (req,res,next)=>{
    const authHeader=req.headers.authorization
    if (!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(411).json({
            "msg":"No Authentication Header"
        })
    }
    const token=authHeader.split(" ")[1]
    try{
        const UserRole= jwt.verify(token,JWT_SECRET)
        console.log(UserRole)
        req.user=UserRole
        if(reqRole && UserRole.role!== reqRole){
            return res.status(411).json({
                msg:"Forbidden"
            })
        }
        next()
    }  
    catch(e){
        console.log(e)
        return res.status(403).json({
            "msg":"Unable to Verify the user"
        })
    }

}}

module.exports=authMiddle
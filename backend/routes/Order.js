const express=require("express")
const router=express.Router()
const authMiddle=require("../Middleware")
const { Order }=require("../db")

router.get("/view",authMiddle("admin"),async(req,res)=>{
    try{
        const OrderDetails=await Order.find({})
    if(!OrderDetails){
        return res.json({
            msg:"N orders found"
        })
    }
    return res.json({
        OrderDetails
    })}
    catch(e){
        console.log(e)
        return res.json({
            msg:"catch"
        })
    }
})
router.get("/view/:id",authMiddle("user"),async(req,res)=>{
    const userId=req.params.id
    try{
        const orderDetails=await Order.find({userId})
        return res.json({
            orderDetails
        })
    }
    catch(e){
        console.log(e)
        return res.json({
            msg:"catch"
        })
    }
})
router.put("/update/:id",authMiddle("admin"),async(req,res)=>{
    const orderId=req.params.id
    try{
        const Update=await Order.findByIdAndUpdate(orderId,{
            status:req.body.status
        })
        return res.json({
            msg:"Status Updated"
        })
    }
    catch(e){
        console.log(e)
        return res.json({
            msg:"Catch"
        })
    }
    
})
router.delete("/delete/:id",authMiddle("user"),async(req,res)=>{
 try{
    await Order.deleteOne({
        _id:req.params.id
    })
    return res.json({
        msg:"Order Deleted"
    })
 }
 catch(e){
    console.log(e)
    return res.json({
        msg:"Catch"
    })
 }
})
router.post("/create",authMiddle("user"),async(req,res)=>{
    const { userId }=req.query
    if (!userId ){
        return res.json({
            msg:"add userId"
        })
    }
    const date= new Date()
    const today= date.toISOString()
    const sevendaysafter=new Date(date.getTime()+7*24*60*60*1000)
    const formatted=sevendaysafter.toISOString()

    try{
        const OrderCreate=await Order.create({
        orderDate:today,
        status:"processing",
        ExpectedDate:formatted,
        userId:userId,
    })
    return res.json({
        msg:"Order created successfully"
    })
}
catch(e){
    console.log(e)
    return res.json({
        msg:"Catch"
    })
}
})
module.exports=router
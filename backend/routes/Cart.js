const express=require("express")
const router=express.Router()
const { Cart }=require("../db")
const authMiddle = require("../Middleware")
const zod=require("zod")

router.get("/view/:id",authMiddle("user"),async(req,res)=>{
    try{
        const cartRes=await Cart.find({
            userId:{
                _id:req.params.id
            }
        })
        if(!cartRes){
            return res.json({
                msg:"No products addded to cart"
            })
        }
        return res.json({
            cartRes
        })
    }
    catch(e){
        console.log(e)
        return res.json({
            msg:"Catch"
        })
    }
})
router.post("/add/:id",authMiddle("user"),async(req,res)=>{
    try{
        const productExist=await Cart.findOne({
            productId:req.body.productId
        })
        if(productExist){
            return res.json({
                err:"Item already in the cart"
            })
        }
        await Cart.create({
            quantity:"1",
            userId:req.params.id,
            productId:req.body.productId
        })
        return res.json({
            msg:"Item added to cart"
        })
    }
    catch(e){
        console.log(e)
        return res.json({
            mg:"catch"
        })
    }
})
const editCart=zod.object({
    quantity:zod.number().optional()
})
router.put("/edit/:id",authMiddle("user"),async(req,res)=>{
        const { success }=editCart.safeParse(req.body)
        if(!success){
            return res.json({
                msg:"zod Error"
            })
        }
        try{
            const UpdateCart=await Cart.findByIdAndUpdate(req.params.id,{
            quantity:req.body.quantity
        })
    return res.json({
        msg:"Updated quantity"
    })
    }
        catch(e){
                console.log(e)
                return res.json({
                    msg:"Catch error"
                })
        }
})

router.delete("/delete/:id",authMiddle("user"),async(req,res)=>{
    try{
        await Cart.deleteMany({
            userId:req.params.id
        })
        return res.json({
            msg:"All Deleted"
        })
    }
    catch(e){
        console.log(e)
        return res.json({
            msg:"Catch"
        })
    }
})

router.delete("/delete/product/:id",authMiddle("user"),async(req,res)=>{
    try{
        await Cart.deleteOne({
            productId:req.params.id
        })
        return res.json({
            msg:"One Product Deleted"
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

const express=require("express")
const router=express.Router()
const { Product }=require("../db")
const authMiddle = require("../Middleware")
const zod=require("zod")

const productSchema=zod.object({
    name:zod.string(),
    description:zod.string(),
    quantity:zod.number(),
    price:zod.number()
})

router.post("/create",authMiddle("admin"),async(req,res)=>{
    const prodData=productSchema.safeParse(req.body)
    if(!prodData){
        return res.json({
            msg:"Invalid Values, Please reenter"
        })
    }
    try{
        const prodAdd=await Product.create({
        ProductName:req.body.name,
        description:req.body.description,
        quantity:req.body.quantity,
        price:req.body.price
    })
    return res.json({
        msg:"Product added successfully"
    })
}
catch(e){
    console.log(e)
    return res.json({
        msg:"Catch Block"
    })
}

})
router.get("/view/:id",async(req,res)=>{
    const productDetails=await Product.findOne({
        _id:req.params.id
    })
    if(!productDetails){
        return res.json({
            msg:"No Product Found"
        })
    }
    return res.json({
        product:productDetails
    })
})
router.get("/view",async(req,res)=>{
    const productDetails=await Product.find({})
    if(!productDetails){
        return res.json({
            msg:"No Product Found"
        })
    }
    return res.json({
        product:productDetails
    })
})
router.delete("/delete/:id",authMiddle("admin"),async(req,res)=>{
    const prodId=req.params.id
    if(!prodId){
        return res.json({
            msg:"No product of the given id found"
        })
    }
    try{
        await Product.deleteOne({
        _id:prodId
        })
        return res.json({
         msg:"Product Successfully deleted"
        })
    }
    catch(e){
        return res.json({
            msg:"Catch block"
        })
    }

})
const UpdateproductSchema=zod.object({
    name:zod.string().optional(),
    description:zod.string().optional(),
    quantity:zod.number().optional(),
    price:zod.string().optional()
})
router.put("/edit/:id",authMiddle(),async(req,res)=>{
    const { success }=UpdateproductSchema.safeParse(req.body)
    if(!success){
        return res.json({
            msg:"Invalid inputs"
        })
    }
    const prod=req.params.id
    if(!prod){
        return res.json({
            msg:"No Product Id"
        })
    }
    try{
        await Product.findByIdAndUpdate(
            prod,
            {
            ProductName:req.body.name,
            description:req.body.description,
            quantity:req.body.quantity,
            price:req.body.price
        })
        return res.json({
            msg:"Product updated Successfully"
        })
    }
    catch(e){
        console.log(e)
        return res.json({
            msg:"Catch block"
        })

    }
})
module.exports=router
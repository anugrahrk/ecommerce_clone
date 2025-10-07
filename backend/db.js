const mongoose=require("mongoose")
const { v4: uuidv4 } = require("uuid");
const { string } = require("zod");
const mongooseURI="mongodb://localhost:27017/ecommerce"
mongoose.connect(mongooseURI)

const UserSchema=mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true,
    },
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
    }

})

const ProductSchema=mongoose.Schema({
    ProductName:{
        type:String,
        required:true
    },
    description:{
        type:String,
    },
    quantity:{
        type:Number,
        default:1
    }
    ,
    price:{
        type:Number
    }
    
})
const CartSchema=mongoose.Schema({
    quantity:{
        type:Number,
        default:1
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    productId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product",
        required:true
    },
    status:{
            type:String,
            default:0,

        }
    

})
const OrderSchema=mongoose.Schema({
    orderId:{
        type:String,
        default:uuidv4,
        unique:true,
        required:true
    },
    orderDate:{
        type:Date,
        required:true,
    },
    status:{
        type:String,
        required:true
    },
    ExpectedDate:{
        type:Date,
        required:true
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }

})

const User=mongoose.model("User",UserSchema)
const Product=mongoose.model("Product",ProductSchema)
const Cart=mongoose.model("Cart",CartSchema)
const Order=mongoose.model("Order",OrderSchema)

module.exports={
    User,
    Product,
    Cart,
    Order
}

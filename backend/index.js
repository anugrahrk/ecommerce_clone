const express=require("express")
const app=express()
const cors=require("cors")
const mainRoute=require("./routes/index")

app.use(express.json())
app.use(cors())
app.use("/",mainRoute)
app.listen(3000,()=>{
    console.log("Server is live on http://localhost:3000")
})

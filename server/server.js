import express from "express";
import cors from "cors";
import 'dotenv/config';
import cookieParser from "cookie-parser";
import connectDB from "./config/mongodb.js";
import authRouter from "./routes/authRoute.js";

const app = express();
const port = process.env.PORT || 4000;
connectDB();

app.use(express.json());
app.use(cookieParser());
//cookie in res from express
app.use(cors({credentials:true}))
//first api endpoints
app.get('/',(req,res)=>{
  res.send("api working fine")
})

app.use('/api/auth',authRouter)



app.listen(port,()=>{
  console.log(`server started on port  http://localhost:${port}`)
});

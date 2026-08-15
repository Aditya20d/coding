import dotenv from "dotenv"
import express from "express"
import connectionDB from "./config/db.js"
import authRoutes from "./routes/authRoutes.js"
const app = express();
dotenv.config();

connectionDB();

app.use(express.json());


app.use("/api/auth" , authRoutes)



app.listen(process.env.PORT, ()=>{
  console.log("app is running")
})
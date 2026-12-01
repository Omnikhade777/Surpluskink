import express from "express";
import helmet from "helmet";
import cors from "cors";
import authrouter from "./modules/auth/routes/auth.route.js";
import cookieParser from "cookie-parser";
const app=express();

app.use(express.json());
app.use(helmet());
app.use(cookieParser());

app.use(cors({
    origin:"http://localhost:3000",
    credentials:true
}));

app.use("/api/v1",authrouter);


export default app;
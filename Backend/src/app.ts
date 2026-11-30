import express from "express";
import helmet from "helmet";
import cors from "cors";
import authrouter from "./modules/auth/routes/auth.route.js";
const app=express();

app.use(express.json());
app.use(helmet());
app.use(cors());

app.use("/api/v1",authrouter);


export default app;
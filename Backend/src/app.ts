import express from "express";
import helmet from "helmet";
import cors from "cors";
import authrouter from "./modules/auth/routes/auth.route.js";
import cookieParser from "cookie-parser";
import ErrorMiddleware from "./modules/middlewares/error.middlewares.js";
import donorrouter from "./modules/donar/routes/donar.route.js";
import { AuthenticateUser } from "./modules/middlewares/authentication_middleware.js";

const app=express();

app.use(express.json());
app.use(helmet());
app.use(cookieParser());

app.use(cors({
    origin:"http://localhost:3000",
    credentials:true
}));

app.use("/api/v1",authrouter);
app.use("/api/v1",AuthenticateUser,donorrouter);
app.use(ErrorMiddleware);

export default app;
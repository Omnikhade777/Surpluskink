import express from "express";
import helmet from "helmet";
import cors from "cors";
import authrouter from "./modules/auth/routes/auth.route.js";
import cookieParser from "cookie-parser";
import ErrorMiddleware from "./modules/middlewares/error.middlewares.js";
import donorrouter from "./modules/donar/routes/donar.route.js";
import { AuthenticateUser } from "./modules/middlewares/authentication_middleware.js";
import donationrouter from "./modules/donation/routes/donation.route.js"
import ngorouter from "./modules/ngo/routes/ngo.routes.js"
import Documentrouter from "./modules/Documents/routes/document.route.js"
import Volunentersrouter from "./modules/Volunenters/routes/Volunenters.route.js"

const app=express();

app.use(express.json());
app.use(helmet());
app.use(cookieParser());

app.use(cors({
    origin:"http://localhost:3000",
    credentials:true
}));


app.use("/api/v1",authrouter);
// app.use(AuthenticateUser)
app.use("/api/v1/donor",donorrouter);
app.use("/api/v1/donation",donationrouter);
app.use("/api/v1/ngo",ngorouter);
app.use("/api/v1/documents",Documentrouter)
app.use("/api/v1/Volunenters",Volunentersrouter)
app.use(ErrorMiddleware);

export default app;
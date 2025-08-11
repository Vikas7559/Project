import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import { config } from "dotenv";
import bodyParser from "body-parser";
import session from "express-session";
import cookieParser from "cookie-parser";
import globalErrorHandler from "./controllers/utils/globalErrorController";

config();
const app = express();
const port = process.env.PORT || 5050;

app.use(cors({
    origin: [
        process.env.FRONTEND_URL as string, process.env.FRONTEND_ALTERNATE_URL as string, "http://localhost:3020", "http://localhost:3000", 'http://localhost:5173', 'http://localhost:5174'],
    credentials: true,
}));

app.use(cookieParser());
app.use(session({
    secret: process.env.JWT_SECRET as string,
    saveUninitialized: true,
    resave: true
}));

app.use(bodyParser.json({ limit: "10mb" }));
app.use(bodyParser.urlencoded({ limit: "10mb", extended: true }));


app.use(
    globalErrorHandler as unknown as (
        err: Error,
        req: Request,
        res: Response,
        next: NextFunction
    ) => void
);

process.on("uncaughtException", (err: Error) => {
    console.error("UNCAUGHT EXCEPTION! 💥 Shutting down...");
    console.error(err.name, err.message);
    process.exit(1);
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (err: Error) => {
    console.error("Unhandled Rejection! 💥 Shutting down...");
    console.error(err.name, err.message);
    process.exit(1);
});

// const server = createServer(app);

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db.js");
const authRouter = require("./routes/auth.routes.js");
const cookieParser = require("cookie-parser")
const cors = require("cors");
const userRouter = require("./routes/user.routes.js");
// const { default: websiteRouter } = require("./routes/website.routes.js");
const websiteRouter = require("./routes/website.routes.js");

dotenv.config()

const app = express();

const port = process.env.PORT || 5000;

app.use(express.json());

app.use(cookieParser());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
    },
));
// console.log("Auth Router:", typeof authRouter);
// console.log("User Router:", typeof userRouter);
// console.log("Website Router:", typeof websiteRouter);

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/website", websiteRouter);

app.listen(port, ()=>{
    console.log(`Server Has started at ${port}`)
    connectDB()
})

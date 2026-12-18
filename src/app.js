const express = require("express");
const mongoose = require("mongoose");
const connectDB = require("./config/database");
const cookieParser = require("cookie-parser");
const sanitize = require("./middlewares/sanitize");
const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const { connectionRequestRouter } = require("./routes/connection");
const { userRouter } = require("./routes/user");
require("dotenv").config();
mongoose.set("sanitizeFilter", true);
//makes Mongoose sanitize query operators
// So explictly trust the query made by server
const app = express();
app.use(express.json({ limit: "20kb" }));
app.use(cookieParser());
app.use(sanitize); // Sanitize user input to prevent MongoDB Operator Injection

const PORT = process.env.PORT || 3000;

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", connectionRequestRouter);
app.use("/", userRouter);

app.use("/", (err, req, res, next) => {
	console.error("2 error handler:", err.stack || err.message);
	res.status(err.code || 500).send(err.message || "Something broke!");
});
// if path is not provided path in error middleware defaults to '/'

connectDB()
	.then(() => {
		app.listen(PORT, () => {
			// biome-ignore lint/suspicious/noConsole: Can be ignored
			console.log(`Server is running on port http://localhost:${PORT}`);
		});
	})
	.catch((error) => {
		console.error("Failed to connect to the database:", error);
	});

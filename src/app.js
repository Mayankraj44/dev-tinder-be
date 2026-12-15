const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const { userAuth } = require("./middlewares/auth");
const {
	validationSignUpData,
	validationLoginData,
} = require("./utils/validation");
const connectDB = require("./config/database");
const { UserModel } = require("./models/user");
const cookieParser = require("cookie-parser");
const sanitize = require("./middlewares/sanitize");
const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
require("dotenv").config();
mongoose.set("sanitizeFilter", true);
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(sanitize); // Sanitize user input to prevent MongoDB Operator Injection

const PORT = process.env.PORT || 3000;

app.use("/", authRouter);
app.use("/", profileRouter);

authRouter.get("/profile", userAuth, async (req, res) => {
	try {
		const user = req.user;
		res.send(user);
	} catch (err) {
		console.error("Error fetching profile:", err);
		res.status(401).send({ message: err.message });
	}
});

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

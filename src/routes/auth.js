const express = require("express");
const bcrypt = require("bcrypt");
const { UserModel } = require("../models/user");
const { userAuth } = require("../middlewares/auth");
const { JWT_KEY } = require("../constants/constants");

const {
	validationSignUpData,
	validationLoginData,
} = require("../validation/validator/authValidator");
const authRouter = express.Router();

authRouter.post("/signup", async (req, res) => {
	// Handle signup logic here
	try {
		if (!validationSignUpData(req, res)) {
			return;
		}
		const { firstName, lastName, emailId, password, age, gender } = req.body;

		const hashPassword = await bcrypt.hash(password, 10); // Hash the password before saving

		const user = new UserModel({
			firstName,
			lastName,
			emailId,
			password: hashPassword,
			age,
			gender,
		});
		await user.save();
		res.send({ message: "Signup successful" });
	} catch (err) {
		console.error("Error during signup:", err);
		res.status(400).send({ message: err.message });
	}
});

authRouter.post("/login", async (req, res) => {
	// Handle login logic here

	try {
		if (!validationLoginData(req, res)) {
			return;
		}
		const { password, emailId } = req.body;

		//if not throw an generic error saying invalid credentials instead of saying email id not found to avoid user enumeration attacks
		const user = await UserModel.findOne({ emailId });
		if (!user) {
			throw new Error("Invalid credentials");
		}
		// check if password is correct or not
		const isPasswordCorrect = await bcrypt.compare(password, user.password);
		if (!isPasswordCorrect) {
			throw new Error("Invalid credentials");
		}
		await user.createJWTAndCookie(res);
		res.send({ message: "Login successful" });
	} catch (err) {
		console.error("Error during login:", err);
		res.status(400).send({ message: err.message });
	}
});

authRouter.post("/logout", userAuth, async (req, res) => {
	try {
		res.clearCookie(JWT_KEY, {
			httpOnly: true,
			sameSite: "strict",
			secure: process.env.NODE_ENV === "production",
		});
		res.json({ message: "User logged out successfully" });
	} catch (err) {
		console.error("Error logging out:", err);
		res.status(401).send({ message: err.message });
	}
});

module.exports = authRouter;

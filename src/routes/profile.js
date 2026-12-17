const express = require("express");
const { userAuth } = require("../middlewares/auth");
const {
	validationProfileUpdate,
	validateUpdatePassword,
} = require("../validation/validator/profileValidator");
const profileRouter = express.Router();
const bcrypt = require("bcrypt");

profileRouter.get("/profile", userAuth, async (req, res) => {
	try {
		const user = req.user;
		res.send(user);
	} catch (err) {
		console.error("Error fetching profile:", err);
		res.status(500).send({ message: err.message || "Internal Server Error" });
	}
});

profileRouter.patch("/profile/update", userAuth, async (req, res) => {
	try {
		if (!validationProfileUpdate(req, res)) {
			return;
		}
		const loggedInUser = req.user;
		const newData = req.body;
		Object.keys(newData).forEach((keyName) => {
			loggedInUser[keyName] = newData[keyName];
		});
		await loggedInUser.save();
		res.json({ message: "User details updated successfully" });
	} catch (err) {
		console.error("Error fetching profile:", err);
		res.status(500).send({ message: err.message || "Internal Server Error" });
	}
});

profileRouter.patch("/profile/update-password", userAuth, async (req, res) => {
	try {
		if (!validateUpdatePassword(req, res)) {
			return;
		}
		const loggedInUser = req.user;
		const oldPassword = req.body.oldPassword;
		const currentPassword = req.user.password;
		const isOldPasswordCorrect = await bcrypt.compare(
			oldPassword,
			currentPassword,
		);
		if (!isOldPasswordCorrect) {
			return res
				.status(400)
				.json({ message: "Old password not matching current password" });
		}
		const newPassword = req.body.newPassword;
		const newPasswordHash = await bcrypt.hash(newPassword, 10);
		loggedInUser.password = newPasswordHash;
		await loggedInUser.save();
		res.json({ message: "Password updated successfully" });
	} catch (err) {
		console.error("Error updating password:", err);
		res.status(500).send({ message: err.message || "Internal Server Error" });
	}
});

module.exports = profileRouter;

const express = require("express");
const { userAuth } = require("../middlewares/auth");
const profileRouter = express.Router();

profileRouter.get("/profile", userAuth, async (req, res) => {
	try {
		const user = req.user;
		res.send(user);
	} catch (err) {
		console.error("Error fetching profile:", err);
		res.status(401).send({ message: err.message });
	}
});

module.exports = profileRouter;

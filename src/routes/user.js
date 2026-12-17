const express = require("express");
const { userAuth } = require("../middlewares/auth");
const { ConnectionRequestModel } = require("../models/connectRequest");
const { CONNECTION_REQUEST_STATUS } = require("../constants/enums");
const { CONENCTION_SAFE_VALUES } = require("../constants/constants");
const userRouter = express.Router();

userRouter.get("/user/requests/received", userAuth, async (req, res) => {
	try {
		const userId = req.user._id;
		const connections = await ConnectionRequestModel.find({
			toUserId: userId,
			status: CONNECTION_REQUEST_STATUS.INTERESTED,
		}).populate("fromUserId", CONENCTION_SAFE_VALUES);
		res.status(200).json({ data: connections });
	} catch (err) {
		console.error("Error updating password:", err);
		res.status(500).send({ message: err.message || "Internal Server Error" });
	}
});

userRouter.get("/user/connections", userAuth, async (req, res) => {
	try {
		const userId = req.user._id;
		const connections = await ConnectionRequestModel.find({
			$or: [
				{ fromUserId: userId, status: CONNECTION_REQUEST_STATUS.ACCEPTED },
				{ toUserId: userId, status: CONNECTION_REQUEST_STATUS.ACCEPTED },
			],
		})
			.populate("fromUserId", CONENCTION_SAFE_VALUES)
			.populate("toUserId", CONENCTION_SAFE_VALUES);

		const data = connections.map((connection) => {
			if (connection.toUserId.equals(userId)) {
				return connection.fromUserId;
			}
			return connection.toUserId;
		});
		res.status(200).json({ data });
	} catch (err) {
		console.error("Error updating password:", err);
		res.status(500).send({ message: err.message || "Internal Server Error" });
	}
});

module.exports = { userRouter };

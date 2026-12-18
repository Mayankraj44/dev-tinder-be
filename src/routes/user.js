const express = require("express");
const { userAuth } = require("../middlewares/auth");
const { ConnectionRequestModel } = require("../models/connectRequest");
const { CONNECTION_REQUEST_STATUS } = require("../constants/enums");
const { CONNECTION_SAFE_VALUES } = require("../constants/constants");
const { UserModel } = require("../models/user");
const { trusted } = require("../utils/query");
const userRouter = express.Router();

userRouter.get("/user/requests/received", userAuth, async (req, res) => {
	try {
		const userId = req.user._id;
		const connections = await ConnectionRequestModel.find({
			toUserId: userId,
			status: CONNECTION_REQUEST_STATUS.INTERESTED,
		}).populate("fromUserId", CONNECTION_SAFE_VALUES);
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
			.populate("fromUserId", CONNECTION_SAFE_VALUES)
			.populate("toUserId", CONNECTION_SAFE_VALUES);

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

userRouter.get("/user/feed", userAuth, async (req, res) => {
	// User should have all other user data except
	// 1 who have interested , ignore, accepted and pending status with user and user have with them
	// 2 its own id
	try {
		const userId = req.user._id;
		const pageNumber = parseInt(req.query.page, 10) || 1;
		let limit = parseInt(req.query.limit, 10) || 20;
		limit = Math.min(limit, 20);
		const skip = (pageNumber - 1) * limit;
		const connectionRequest = await ConnectionRequestModel.find({
			$or: [{ fromUserId: userId }, { toUserId: userId }],
		});
		const blockerUsers = connectionRequest.map((request) => {
			return request.fromUserId.toString() === userId.toString()
				? request.toUserId
				: request.fromUserId;
		});
		blockerUsers.push(userId);
		const feeduser = await UserModel.find({
			_id: trusted({ $nin: [...blockerUsers] }),
		})
			.select(CONNECTION_SAFE_VALUES)
			.sort({ _id: 1 })
			.skip(skip)
			.limit(limit);
		res.json({ message: "Success", data: feeduser });
	} catch (err) {
		console.error("Error updating password:", err);
		res.status(500).send({ message: err.message || "Internal Server Error" });
	}
});

module.exports = { userRouter };

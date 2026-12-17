const express = require("express");
const { userAuth } = require("../middlewares/auth");
const connectionRequestRouter = express.Router();
const {
	validationConnectRequest,
	validationConnectReviewRequest,
} = require("../validation/validator/connectionValidator");
const { UserModel } = require("../models/user");
const { ConnectionRequestModel } = require("../models/connectRequest");
const { CONNECTION_STATUS_TYPES } = require("../constants/enums");

connectionRequestRouter.post(
	"/connection-request/:status/:toUserId",
	userAuth,
	async (req, res) => {
		// user can only send status intereseted or ignore
		try {
			if (!validationConnectRequest(req, res)) {
				return;
			}
			const fromUserId = req.user._id;
			const toUserId = req.params.toUserId;
			const status = req.params.status;
			const toUser = await UserModel.findOne({ _id: toUserId });
			if (!toUser) {
				throw new Error("User not found");
			}
			const existingConnectionRequest = await ConnectionRequestModel.findOne({
				$or: [
					{
						fromUserId,
						toUserId,
					},
					{
						fromUserId: toUserId,
						toUserId: fromUserId,
					},
				],
			});
			if (existingConnectionRequest) {
				throw new Error("A Connection Requestion is already present");
			}

			const connection = new ConnectionRequestModel({
				fromUserId,
				toUserId,
				status,
			});
			await connection.save();

			res.json({ message: "Connection Request successfull" });
		} catch (err) {
			console.error("Error fetching profile:", err);
			res.status(500).send({ message: err.message || "Internal Server Error" });
		}
	},
);

connectionRequestRouter.post(
	"/connection-request-review/:status/:requestId",
	userAuth,
	async (req, res) => {
		try {
			if (!validationConnectReviewRequest(req, res)) {
				return;
			}
			const toUserId = req.user._id;
			const requestId = req.params.requestId;
			const status = req.params.status;
			const connectionRequest = await ConnectionRequestModel.findOne({
				_id: requestId,
				toUserId: toUserId,
				status: CONNECTION_STATUS_TYPES.INTERESTED,
			});
			if (!connectionRequest) {
				return res.status(404).json({ messgae: "Request not found" });
			}
			connectionRequest.status = status;
			await connectionRequest.save();
			res.json({ message: `Connection Request ${status} successfully` });
		} catch (err) {
			console.error("Error fetching profile:", err);
			res.status(500).send({ message: err.message || "Internal Server Error" });
		}
	},
);

module.exports = { connectionRequestRouter };

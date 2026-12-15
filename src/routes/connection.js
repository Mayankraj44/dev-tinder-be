const express = require("express");
const { userAuth } = require("../middlewares/auth");
const connectionRequestRouter = express.Router();
const {
	validationConnectRequest,
} = require("../validation/validator/connectionValidator");
const { UserModel } = require("../models/user");
const { RequestConnectionModel } = require("../models/connectRequest");

connectionRequestRouter.post(
	"/connection-request/:status/:toUserId",
	userAuth,
	async (req, res) => {
		// user can only send status intereseted or ignore
		try {
			validationConnectRequest(req, res);
			const fromUserId = req.user._id;
			const toUserId = req.params.toUserId;
			const status = req.params.status;
			const toUser = await UserModel.findOne({ _id: toUserId });
			if (!toUser) {
				throw new Error("User not found");
			}
			const existingConnectionRequest = await RequestConnectionModel.findOne({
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

			const connection = new RequestConnectionModel({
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

module.exports = { connectionRequestRouter };

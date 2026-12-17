const mongoose = require("mongoose");
const { CONNECTION_REQUEST_VALUES } = require("../constants/enums");
const { USER_MODAL_NAME } = require("./user");
const { Schema } = mongoose;
const connectionRequestSchema = new Schema(
	{
		fromUserId: {
			type: mongoose.SchemaTypes.ObjectId,
			ref: USER_MODAL_NAME,
			required: true,
		},
		toUserId: {
			type: mongoose.SchemaTypes.ObjectId,
			ref: USER_MODAL_NAME,
			required: true,
		},
		status: {
			type: String,
			enum: {
				values: CONNECTION_REQUEST_VALUES,
				message: "{VALUE} is not supported",
			},
			trim: true,
			lowercase: true,
			required: [true, "status should be present"],
		},
	},
	{
		timestamps: true,
	},
);

connectionRequestSchema.index({ fromUserId: 1, toUserId: 1 });

connectionRequestSchema.pre("save", function () {
	const connectionRequest = this;
	if (connectionRequest.fromUserId.equals(connectionRequest.toUserId)) {
		throw new Error("Cant send connection request to yourself");
	}
});

const CONNECTION_REQUEST_MODAL_NAME = "connectionRequest";

const ConnectionRequestModel = mongoose.model(
	CONNECTION_REQUEST_MODAL_NAME,
	connectionRequestSchema,
);

module.exports = { ConnectionRequestModel, CONNECTION_REQUEST_MODAL_NAME };

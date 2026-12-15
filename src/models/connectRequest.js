const mongoose = require("mongoose");
const { CONNECTION_REQUEST_VALUES } = require("../constants/enums");
const { Schema } = mongoose;
const connectionRequestSchema = new Schema(
	{
		fromUserId: {
			type: mongoose.SchemaTypes.ObjectId,
			required: true,
		},
		toUserId: {
			type: mongoose.SchemaTypes.ObjectId,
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

const RequestConnectionModel = mongoose.model(
	"connectionRequest",
	connectionRequestSchema,
);

module.exports = { RequestConnectionModel };

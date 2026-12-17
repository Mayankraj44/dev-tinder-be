const {
	validateConnectionSchema,
	validateConnectionReviewSchema,
} = require("../validation-schema/connectionSchema");

const validationConnectRequest = (req, res) => {
	const fromUserId = req.user._id;
	const toUserId = req.params.toUserId;
	const status = req.params.status;
	if (fromUserId.equals(toUserId)) {
		res
			.status(400)
			.json({ message: "Cant send connection request to yourself" });
		return false;
	}
	const result = validateConnectionSchema.safeParse({
		fromUserId,
		toUserId,
		status,
	});
	if (!result.success) {
		throwValidationError(result, res);
		return false;
	}
	return true;
};

const validationConnectReviewRequest = (req, res) => {
	const toUserId = req.user._id;
	const requestId = req.params.requestId;
	const status = req.params.status;
	const result = validateConnectionReviewSchema.safeParse({
		toUserId,
		status,
		requestId,
	});
	if (!result.success) {
		throwValidationError(result, res);
		return false;
	}
	return true;
};

const throwValidationError = (result, res) => {
	return res.status(400).json({
		message: "Validation failed",
		issues: result.error.issues.map((issue) => ({
			field: issue.path.join("."),
			message: issue.message,
			code: issue.code,
		})),
	});
};

module.exports = { validationConnectRequest, validationConnectReviewRequest };

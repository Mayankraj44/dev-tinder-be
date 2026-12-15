const {
	validateConnectionSchema,
} = require("../validation-schema/connectionSchema");

const validationConnectRequest = (req, res) => {
	const fromUserId = req.user._id;
	const toUserId = req.params.toUserId;
	const status = req.params.status;
	const result = validateConnectionSchema.safeParse({
		fromUserId,
		toUserId,
		status,
	});
	if (!result.success) {
		return throwValidationError(result, res);
	}
	if (fromUserId.equals()) {
		res.send(400).json({ message: "Cant send connection request to yourself" });
	}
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

module.exports = { validationConnectRequest };

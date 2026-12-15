const {
	profileUpdateSchema,
	passwordUpdateSchema,
} = require("../validation-schema/profileValidationSchema");

const validationProfileUpdate = (req, res) => {
	const result = profileUpdateSchema.safeParse(req.body);
	if (!result.success) {
		return throwValidationError(result, res);
	}
	req.body = result.data; // Update req.body with the validated data
};

const validateUpdatePassword = (req, res) => {
	const result = passwordUpdateSchema.safeParse(req.body);
	if (!result.success) {
		return throwValidationError(result, res);
	}
	req.body = result.data;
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

module.exports = {
	validationProfileUpdate,
	validateUpdatePassword,
};

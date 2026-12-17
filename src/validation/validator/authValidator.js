const {
	createUserInputSchema,
	emailSchema,
} = require("../validation-schema/authValidationSchema");
const validationSignUpData = (req, res) => {
	const result = createUserInputSchema.safeParse(req.body);
	if (!result.success) {
		throwValidationError(result, res);
		return false;
	}
	req.body = result.data; // Update req.body with the validated data
	return true;
};

const validationLoginData = (req, res) => {
	const result = emailSchema.safeParse(req.body);
	if (!result.success) {
		throwValidationError(result, res);
		return false;
	}
	req.body = result.data; // Update req.body with the validated data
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

module.exports = {
	validationSignUpData,
	validationLoginData,
};

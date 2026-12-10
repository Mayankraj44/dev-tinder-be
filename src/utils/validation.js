const validator = require("validator");

const { createUserInputSchema, emailSchema } = require("./validatorSchema");
const validationSignUpData = (req, res) => {
	const result = createUserInputSchema.safeParse(req.body);
	if (!result.success) {
		return res.status(400).json({
			message: "Validation failed",
			issues: result.error.issues.map((issue) => ({
				field: issue.path.join("."),
				message: issue.message,
				code: issue.code,
			})),
		});
	}
	req.body = result.data; // Update req.body with the validated data
};

const validationLoginData = (req) => {
	const result = emailSchema.safeParse(req.body);
	if (!result.success) {
		return res.status(400).json({
			message: "Validation failed",
			issues: result.error.issues.map((issue) => ({
				field: issue.path.join("."),
				message: issue.message,
				code: issue.code,
			})),
		});
	}
	req.body = result.data; // Update req.body with the validated data
};

module.exports = { validationSignUpData, validationLoginData };

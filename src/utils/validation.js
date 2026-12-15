const {
	createUserInputSchema,
	emailSchema,
	profileUpdateSchema,
	passwordUpdateSchema,
} = require("./validatorSchema");
const validationSignUpData = (req, res) => {
	const result = createUserInputSchema.safeParse(req.body);
	if (!result.success) {
		return throwValidationError(result, res);
	}
	req.body = result.data; // Update req.body with the validated data
};

const validationLoginData = (req, res) => {
	const result = emailSchema.safeParse(req.body);
	if (!result.success) {
		return throwValidationError(result, res);
	}
	req.body = result.data; // Update req.body with the validated data
};

const validationProfileUpdate = (req, res) => {
	const allowedFields = ["firstName", "lastName", "age", "gender"];
	const isUpdateAllowed = Object.keys(req.body).every((keyName) =>
		allowedFields.includes(keyName),
	);
	if (!isUpdateAllowed) {
		return res.status(400).json({ message: "Invalid Edit Request" });
	}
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
	validationSignUpData,
	validationLoginData,
	validationProfileUpdate,
	validateUpdatePassword,
};

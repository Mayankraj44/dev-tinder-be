const validator = require("validator");
const validationSignUpData = (req) => {
	const { firstName, lastName, emailId, password, age, gender } = req.body;
	if (!firstName || !lastName || !emailId || !password || !age || !gender) {
		throw new Error("All fields are required");
	}
	if (!validator.isEmail(emailId)) {
		throw new Error("Invalid email");
	}
	if (!validator.isStrongPassword(password)) {
		throw new Error("Not a strong password");
	}
	if (Number(age) < 18) {
		throw new Error("Age should be greater than 18");
	}
};

const validationLoginData = (req) => {
	const { emailId, password } = req.body;
	if (!emailId || !password) {
		throw new Error("Email and password are required");
	}
	if (typeof emailId !== "string" || typeof password !== "string") {
		throw new Error("Email and password should be strings");
	}
	if (!validator.isEmail(emailId)) {
		throw new Error("Invalid email");
	}
};

module.exports = { validationSignUpData, validationLoginData };

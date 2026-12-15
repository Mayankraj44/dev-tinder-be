const { z } = require("zod");
const validator = require("validator");
const { GENDER_VALUES } = require("../constants/gender");
const createUserInputSchema = z
	.object({
		firstName: z
			.string({ required_error: "First name is required" })
			.trim()
			.min(1, "First name is required"),

		lastName: z
			.string({ required_error: "Last name is required" })
			.trim()
			.min(1, "Last name is required"),

		emailId: z
			.string({ required_error: "Email is required" })
			.trim()
			.toLowerCase()
			.refine((val) => validator.isEmail(val), {
				message: "Invalid email format",
			}),

		password: z
			.string({ required_error: "Password is required" })
			.min(6, "Password must be at least 6 characters long")
			.refine((val) => validator.isStrongPassword(val), {
				message: "Password is not strong enough",
			}),

		age: z
			.number({
				required_error: "Age is required",
				invalid_type_error: "Age must be a number",
			})
			.min(18, "Age must be at least 18"),

		gender: z
			.string({ required_error: "Gender should be present" })
			.trim()
			.toLowerCase()
			.refine((val) => GENDER_VALUES.includes(val), {
				message: "Unsupported gender value",
			}),
	})
	.strict();

const emailSchema = z
	.object({
		emailId: z
			.string({ error: "Email is required" })
			.trim()
			.pipe(z.email({ error: "Please enter a valid email address" }))
			.transform((val) => val.toLowerCase()),
		password: z
			.string({ error: "Password is required" })
			.min(1, "Password is required"),
	})
	.strict();

const profileUpdateSchema = z
	.object({
		firstName: z
			.string({ required_error: "First name is required" })
			.trim()
			.min(1, "First name is required")
			.optional(),

		lastName: z
			.string({ required_error: "Last name is required" })
			.trim()
			.min(1, "Last name is required")
			.optional(),

		age: z
			.number({
				required_error: "Age is required",
				invalid_type_error: "Age must be a number",
			})
			.min(18, "Age must be at least 18")
			.optional(),

		gender: z
			.string({ required_error: "Gender should be present" })
			.trim()
			.toLowerCase()
			.refine((val) => GENDER_VALUES.includes(val), {
				message: "Unsupported gender value",
			})
			.optional(),
	})
	.strict();

const passwordUpdateSchema = z
	.object({
		oldPassword: z.string({ required_error: "Password is required" }),
		newPassword: z
			.string({ required_error: "Password is required" })
			.min(6, "Password must be at least 6 characters long")
			.refine((val) => validator.isStrongPassword(val), {
				message: "Password is not strong enough",
			}),
	})
	.strict();

module.exports = {
	createUserInputSchema,
	emailSchema,
	profileUpdateSchema,
	passwordUpdateSchema,
};

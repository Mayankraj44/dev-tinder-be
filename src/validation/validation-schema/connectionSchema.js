const { z } = require("zod");
const { ObjectId } = require("mongodb");
const { CONNECTION_STATUS_TYPES_VALUES } = require("../../constants/enums");

const validateConnectionSchema = z
	.object({
		fromUserId: z.refine((val) => ObjectId.isValid(val), {
			message: "fromUserId is not strong enough",
		}),
		toUserId: z.refine((val) => ObjectId.isValid(val), {
			message: "toUserId is not valid",
		}),
		status: z
			.string({ required_error: "Status should be present" })
			.trim()
			.toLowerCase()
			.refine((val) => CONNECTION_STATUS_TYPES_VALUES.includes(val), {
				message:
					"Unsupported connection request value only interested and ignore is allowed",
			}),
	})
	.strict();

module.exports = { validateConnectionSchema };

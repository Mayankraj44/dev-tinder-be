const GENDER = Object.freeze({
	MALE: "male",
	FEMALE: "female",
	NON_BINARY: "non_binary",
	PREFER_NOT_TO_SAY: "prefer_not_to_say",
});
const GENDER_VALUES = Object.freeze(Object.values(GENDER));

const CONNECTION_REQUEST_STATUS = Object.freeze({
	ACCEPTED: "accepted",
	INGORE: "ignore",
	INTERESTED: "interested",
	REJECTED: "rejected",
	BLOCKED: "blocked",
});

const CONNECTION_REQUEST_VALUES = Object.freeze(
	Object.values(CONNECTION_REQUEST_STATUS),
);

module.exports = { GENDER_VALUES, CONNECTION_REQUEST_VALUES };

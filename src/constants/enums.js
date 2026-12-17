const GENDER = Object.freeze({
	MALE: "male",
	FEMALE: "female",
	NON_BINARY: "non_binary",
	PREFER_NOT_TO_SAY: "prefer_not_to_say",
});
const GENDER_VALUES = Object.freeze(Object.values(GENDER));

const CONNECTION_REQUEST_STATUS = Object.freeze({
	ACCEPTED: "accepted",
	IGNORE: "ignore",
	INTERESTED: "interested",
	REJECTED: "rejected",
});

const CONNECTION_REQUEST_VALUES = Object.freeze(
	Object.values(CONNECTION_REQUEST_STATUS),
);

const CONNECTION_STATUS_TYPES = Object.freeze({
	IGNORE: "ignore",
	INTERESTED: "interested",
});

const CONNECTION_STATUS_TYPES_VALUES = Object.freeze(
	Object.values(CONNECTION_STATUS_TYPES),
);

const CONNECTION_REVIEW_TYPES = Object.freeze({
	ACCEPTED: "accepted",
	REJECTED: "rejected",
});

const CONNECTION_REVIEW_TYPES_VALUES = Object.freeze(
	Object.values(CONNECTION_REVIEW_TYPES),
);

module.exports = {
	GENDER_VALUES,
	CONNECTION_REQUEST_VALUES,
	CONNECTION_STATUS_TYPES,
	CONNECTION_STATUS_TYPES_VALUES,
	CONNECTION_REVIEW_TYPES,
	CONNECTION_REVIEW_TYPES_VALUES,
};

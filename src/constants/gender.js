const GENDER = Object.freeze({
	MALE: "male",
	FEMALE: "female",
	NON_BINARY: "non_binary",
	PREFER_NOT_TO_SAY: "prefer_not_to_say",
});

const GENDER_VALUES = Object.freeze(Object.values(GENDER));

module.exports = { GENDER_VALUES };

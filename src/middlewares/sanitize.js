const mongoSanitize = require("express-mongo-sanitize");
const sanitize = (req, res, next) => {
	if (req.body && typeof req.body === "object") {
		mongoSanitize.sanitize(req.body);
	}
	if (req.params && typeof req.params === "object") {
		mongoSanitize.sanitize(req.params);
	}
	if (req.query && typeof req.query === "object") {
		mongoSanitize.sanitize(req.query);
	}
	next();
};
module.exports = sanitize;

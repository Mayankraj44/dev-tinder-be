const mongoose = require("mongoose");

const trusted = (filter) => mongoose.trusted(filter);

module.exports = { trusted };

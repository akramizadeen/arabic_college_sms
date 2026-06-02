const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const academicYearSchema = new Schema({
    year: {
        type: String,
        required: true,
        unique: true,
    },
    startDate: {
        type: String,
        required: true,
    },
    endDate: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        required: true,
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model('AcademicYear', academicYearSchema);

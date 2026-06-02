const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const studentEnrollmentSchema = new Schema({
    studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    academicYear: { type: Schema.Types.ObjectId, ref: 'AcademicYear', required: true },
    grade: { type: Schema.Types.ObjectId, ref: 'Grade', required: true },
    section: { type: Schema.Types.ObjectId, ref: 'Section', required: true },
    status: { type: String, default: 'enrolled' },
}, {
    timestamps: true,
});

module.exports = mongoose.model('StudentEnrollment', studentEnrollmentSchema);

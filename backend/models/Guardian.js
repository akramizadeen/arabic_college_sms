const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const guardianSchema = new Schema({
    studentId: {
        type: Schema.Types.ObjectId,
        ref: 'Student',
        required: true,
    },
    fullName: {
        type: String,
        required: true,
    },
    arabicName: {
        type: String,
        required: true,
    },
    relationshipToStudent: {
        type: String,
        required: true,
    },
    mobileNumber: {
        type: String,
        required: true,
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Guardian', guardianSchema);

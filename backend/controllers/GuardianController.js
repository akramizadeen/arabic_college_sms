const Guardian = require('../models/Guardian');

// get all guardians
const getAllGuardians = async (req, res) => {
    try {
        const guardians = await Guardian.find();
        res.status(200).json(guardians);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching guardians', error });
    }
};

// get guardian by id
const getGuardianById = async (req, res) => {
    try {
        const guardian = await Guardian.findById(req.params.id);
        if (!guardian) {
            return res.status(404).json({ message: 'Guardian not found' });
        }
        res.status(200).json(guardian);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching guardian', error });
    }
};

// get guardians by student id
const getGuardiansByStudentId = async (req, res) => {
    try {
        const guardians = await Guardian.find({ studentId: req.body.studentId });
        res.status(200).json(guardians);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching guardians', error });
    }
};

// create new guardian
const createGuardian = async (req, res) => {
    try {
        const { studentId, fullName, arabicName, relationshipToStudent, mobileNumber } = req.body;
        const newGuardian = new Guardian({
            studentId,
            fullName,
            arabicName,
            relationshipToStudent,
            mobileNumber
        });
        const savedGuardian = await newGuardian.save();
        res.status(201).json(savedGuardian);
    } catch (error) {
        res.status(500).json({ message: 'Error creating guardian', error });
    }
};

// update guardian
const updateGuardian = async (req, res) => {
    try {
        const updatedGuardian = await Guardian.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedGuardian) {
            return res.status(404).json({ message: 'Guardian not found' });
        }
        res.status(200).json(updatedGuardian);
    } catch (error) {
        res.status(500).json({ message: 'Error updating guardian', error });
    }
};

module.exports = {
    getAllGuardians,
    getGuardianById,
    getGuardiansByStudentId,
    createGuardian,
    updateGuardian
};

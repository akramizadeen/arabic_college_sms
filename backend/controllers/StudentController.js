const Student = require('../models/Student');

// get all students
const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching students', error });
    }
};

// get student by id
const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching student', error });
    }
};

// get student by student number
const getStudentByStudentNumber = async (req, res) => {
    try {
        const student = await Student.findOne({ studentNumber: req.body.studentNumber });
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching student', error });
    }
};

// create new student
const createStudent = async (req, res) => {
    try {
        const {
            studentNumber,
            fullName,
            arabicName,
            dateOfBirth,
            address,
            mobileNumber,
            dateOfAdmission,
            status
        } = req.body;

        const newStudent = new Student({
            studentNumber,
            fullName,
            arabicName,
            dateOfBirth,
            address,
            mobileNumber,
            dateOfAdmission,
            status
        });

        const savedStudent = await newStudent.save();

        res.status(201).json(savedStudent);
    } catch (error) {
        res.status(500).json({ message: 'Error creating student', error });
    }
};

// update student
const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ message: 'Error updating student', error });
    }
};

module.exports = {
    getAllStudents,
    getStudentById,
    getStudentByStudentNumber,
    createStudent,
    updateStudent,
};

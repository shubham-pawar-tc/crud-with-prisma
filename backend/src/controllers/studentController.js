const prisma = require('../services/prisma');

// CREATE
const createStudent = async (req, res) => {
    try {
        const student = await prisma.student.create({
            data: req.body
        });

        res.status(201).json(student);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET ALL
const getStudents = async (req, res) => {
    try {
        const students = await prisma.student.findMany();

        res.status(200).json(students);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET BY ID
const getStudentById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const student = await prisma.student.findUnique({
            where: {
                id
            }
        });

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json(student);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE
const updateStudent = async (req, res) => {
    try {
        const id = Number(req.params.id);

        const student = await prisma.student.update({
            where: {
                id
            },
            data: req.body
        });

        res.status(200).json(student);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// DELETE
const deleteStudent = async (req, res) => {
    try {
        const id = Number(req.params.id);

        await prisma.student.delete({
            where: {
                id
            }
        });

        res.status(200).json({
            message: 'Student deleted successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};
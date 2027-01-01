const db = require('../utils/db-connection');
const { QueryTypes } = require('sequelize');

//add students
const addEntries = async (req, res) => {
    try {
        const { name, email } = req.body;

        await db.query(
            'INSERT INTO Students (name, email) VALUES (?, ?)',
            {
                replacements: [name, email],
                type: QueryTypes.INSERT
            }
        );

        res.status(201).json({
            message: 'Student added successfully'
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};
// GET ALL STUDENTS
const getEntries = async (req, res) => {
    try {
        const students = await db.query(
            'SELECT * FROM Students',
            {
                type: QueryTypes.SELECT
            }
        );

        res.status(200).json(students);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};






// UPDATE STUDENT

const updateEntry = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email } = req.body;

        await db.query(
            'UPDATE Students SET name = ?, email = ? WHERE id = ?',
            {
                replacements: [name, email, id],
                type: QueryTypes.UPDATE
            }
        );

        res.status(200).json({
            message: 'Student updated successfully'
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// DELETE STUDENT
const deleteEntry = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await db.query(
            'DELETE FROM Students WHERE id = ?',
            {
                replacements: [id],
                type: QueryTypes.DELETE
            }
        );

        res.status(200).json({
            message: 'Student deleted successfully',
            result
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


module.exports = {
    getEntries,
    addEntries,
    updateEntry,
    deleteEntry
};
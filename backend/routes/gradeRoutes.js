const express = require('express');
const router = express.Router();
const {
    getGrades,
    getGradesByStudent,
    createGrade,
    updateGrade,
    deleteGrade,
} = require('../controllers/gradeController');

router.get('/', getGrades);
router.get('/student/:studentId', getGradesByStudent);
router.post('/', createGrade);
router.put('/:id', updateGrade);
router.delete('/:id', deleteGrade);

module.exports = router;
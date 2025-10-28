const Student = require('../models/Student');

//ngambil semua data siswa
exports.getStudents = async (req, res) => {
    try {
        const data = await Student.find();
        res.json(data);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

//menambahkan siswa baru
exports.createStudent = async (req, res) => {
    try {
        const newStudent = new Student(req.body);
        await newStudent.save();
        res.status(201).json({message: "Data siswa berhasil ditambahkan"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

//update siswa
exports.updateStudent = async (req, res) => {
    try {
        await Student.findByIdAndUpdate(req.params.id, req.body);
        res.json({message: "Data siswa berhasil diupdate"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

//menghapus siswa
exports.deleteStudent = async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({message: "Data siswa dihapus"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};
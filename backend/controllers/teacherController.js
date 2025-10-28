const Teacher = require('../models/Teacher');

//ngambil semua data guru
exports.getTeachers = async (req, res) => {
    try {
        const data = await Teacher.find().populate('mataPelajaran', 'nama');
        res.json(data);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

//menambahkan guru baru
exports.createTeacher = async (req, res) => {
    try {
        const newTeacher = new Teacher(req.body);
        await newTeacher.save();
        res.status(201).json({message: "Data guru berhasil ditambahkan"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

//update guru
exports.updateTeacher = async (req, res) => {
    try {
        await Teacher.findByIdAndUpdate(req.params.id, req.body);
        res.json({message: "Data guru berhasil diupdate"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

//menghapus guru
exports.deleteTeacher = async (req, res) => {
    try {
        await Teacher.findByIdAndDelete(req.params.id);
        res.json({message: "Data guru dihapus"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};
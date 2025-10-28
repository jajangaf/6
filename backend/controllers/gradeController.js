const Grade = require('../models/Grade');

//ngambil semua data nilai
exports.getGrades = async (req, res) => {
    try {
        const data = await Grade.find()
            .populate('siswa', 'nama nis')
            .populate('mataPelajaran', 'nama kode')
            .populate('guru', 'nama nip');
        res.json(data);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

//ngambil nilai berdasarkan siswa
exports.getGradesByStudent = async (req, res) => {
    try {
        const data = await Grade.find({siswa: req.params.studentId})
            .populate('mataPelajaran', 'nama kode')
            .populate('guru', 'nama nip');
        res.json(data);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

//menambahkan nilai baru
exports.createGrade = async (req, res) => {
    try {
        const newGrade = new Grade(req.body);
        await newGrade.save();
        res.status(201).json({message: "Data nilai berhasil ditambahkan"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

//update nilai
exports.updateGrade = async (req, res) => {
    try {
        await Grade.findByIdAndUpdate(req.params.id, req.body);
        res.json({message: "Data nilai berhasil diupdate"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

//menghapus nilai
exports.deleteGrade = async (req, res) => {
    try {
        await Grade.findByIdAndDelete(req.params.id);
        res.json({message: "Data nilai dihapus"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};
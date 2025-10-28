const Subject = require('../models/Subject');

//ngambil semua data mata pelajaran
exports.getSubjects = async (req, res) => {
    try {
        const data = await Subject.find().populate('guruPengajar', 'nama nip');
        res.json(data);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

//menambahkan mata pelajaran baru
exports.createSubject = async (req, res) => {
    try {
        const newSubject = new Subject(req.body);
        await newSubject.save();
        res.status(201).json({message: "Data mata pelajaran berhasil ditambahkan"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

//update mata pelajaran
exports.updateSubject = async (req, res) => {
    try {
        await Subject.findByIdAndUpdate(req.params.id, req.body);
        res.json({message: "Data mata pelajaran berhasil diupdate"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

//menghapus mata pelajaran
exports.deleteSubject = async (req, res) => {
    try {
        await Subject.findByIdAndDelete(req.params.id);
        res.json({message: "Data mata pelajaran dihapus"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};
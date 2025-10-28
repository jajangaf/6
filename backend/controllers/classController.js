const Class = require('../models/Class');

//ngambil semua data kelas
exports.getClasses = async (req, res) => {
    try {
        const data = await Class.find().populate('waliKelas', 'nama nip');
        res.json(data);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

//menambahkan kelas baru
exports.createClass = async (req, res) => {
    try {
        const newClass = new Class(req.body);
        await newClass.save();
        res.status(201).json({message: "Data kelas berhasil ditambahkan"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

//update kelas
exports.updateClass = async (req, res) => {
    try {
        await Class.findByIdAndUpdate(req.params.id, req.body);
        res.json({message: "Data kelas berhasil diupdate"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

//menghapus kelas
exports.deleteClass = async (req, res) => {
    try {
        await Class.findByIdAndDelete(req.params.id);
        res.json({message: "Data kelas dihapus"});
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};
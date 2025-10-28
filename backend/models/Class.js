const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
    nama: {type: String, required: true, unique: true},
    tingkat: {type: String, required: true, enum: ['X', 'XI', 'XII']},
    jurusan: {type: String, required: true},
    kapasitas: {type: Number, default: 36},
    waliKelas: {type: mongoose.Schema.Types.ObjectId, ref: 'Teacher'},
    ruangan: {type: String},
    deskripsi: {type: String}
}, {timestamps: true});

module.exports = mongoose.model('Class', classSchema);
const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
    kode: {type: String, required: true, unique: true},
    nama: {type: String, required: true},
    deskripsi: {type: String},
    jurusan: {type: String},
    tingkat: {type: String, enum: ['X', 'XI', 'XII', 'Semua']},
    jamPerMinggu: {type: Number, default: 2},
    guruPengajar: {type: mongoose.Schema.Types.ObjectId, ref: 'Teacher'}
}, {timestamps: true});

module.exports = mongoose.model('Subject', subjectSchema);
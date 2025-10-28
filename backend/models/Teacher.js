const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
    nama: {type: String, required: true},
    nip: {type: String, required: true, unique: true},
    mataPelajaran: [{type: mongoose.Schema.Types.ObjectId, ref: 'Subject'}],
    email: {type: String},
    noTelepon: {type: String},
    alamat: {type: String},
    tanggalLahir: {type: Date},
    jenisKelamin: {type: String, enum: ['Laki-laki', 'Perempuan']},
    pendidikan: {type: String},
    jabatan: {type: String}
}, {timestamps: true});

module.exports = mongoose.model('Teacher', teacherSchema);
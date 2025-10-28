const mongoose = require('mongoose');

const studentSchema =new mongoose.Schema({
    nama: {type: String, required: true},
    nis: {type: String, required: true, unique: true},
    kelas: {type: mongoose.Schema.Types.ObjectId, ref: 'Class'},
    jurusan: {type: String},
    alamat: {type: String},
    tanggalLahir: {type:Date},
    jenisKelamin: {type: String, enum: ['Laki-laki', 'Perempuan']},
    agama: {type: String},
    noTelepon: {type: String},
    email: {type: String}
}, {timestamps: true});

module.exports = mongoose.model('Student', studentSchema);
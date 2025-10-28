const mongoose = require('mongoose');

const gradeSchema = new mongoose.Schema({
    siswa: {type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true},
    mataPelajaran: {type: mongoose.Schema.Types.ObjectId, ref: 'Subject', required: true},
    guru: {type: mongoose.Schema.Types.ObjectId, ref: 'Teacher', required: true},
    semester: {type: String, required: true, enum: ['Ganjil', 'Genap']},
    tahunAjaran: {type: String, required: true},
    tugas: {type: Number, min: 0, max: 100},
    uts: {type: Number, min: 0, max: 100},
    uas: {type: Number, min: 0, max: 100},
    nilaiAkhir: {type: Number, min: 0, max: 100},
    grade: {type: String, enum: ['A', 'B', 'C', 'D', 'E']},
    keterangan: {type: String}
}, {timestamps: true});

// Pre-save middleware to calculate final grade
gradeSchema.pre('save', function(next) {
    if (this.tugas !== undefined && this.uts !== undefined && this.uas !== undefined) {
        this.nilaiAkhir = Math.round((this.tugas * 0.3) + (this.uts * 0.35) + (this.uas * 0.35));
        
        if (this.nilaiAkhir >= 90) this.grade = 'A';
        else if (this.nilaiAkhir >= 80) this.grade = 'B';
        else if (this.nilaiAkhir >= 70) this.grade = 'C';
        else if (this.nilaiAkhir >= 60) this.grade = 'D';
        else this.grade = 'E';
    }
    next();
});

module.exports = mongoose.model('Grade', gradeSchema);
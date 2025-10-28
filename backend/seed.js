const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const Student = require('./models/Student');
const Teacher = require('./models/Teacher');
const Subject = require('./models/Subject');
const Class = require('./models/Class');
const Grade = require('./models/Grade');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB terhubung untuk seeding"))
    .catch((err) => console.log(err));

// Clear existing data
const clearData = async () => {
    await Student.deleteMany({});
    await Teacher.deleteMany({});
    await Subject.deleteMany({});
    await Class.deleteMany({});
    await Grade.deleteMany({});
    console.log("Data lama dihapus");
};

// Seed data
const seedData = async () => {
    try {
        await clearData();

        // Create Subjects
        const subjects = await Subject.insertMany([
            { kode: 'M001', nama: 'Matematika', deskripsi: 'Pelajaran matematika dasar', jurusan: 'Semua', tingkat: 'Semua', jamPerMinggu: 4 },
            { kode: 'B001', nama: 'Bahasa Indonesia', deskripsi: 'Pelajaran bahasa Indonesia', jurusan: 'Semua', tingkat: 'Semua', jamPerMinggu: 3 },
            { kode: 'B002', nama: 'Bahasa Inggris', deskripsi: 'Pelajaran bahasa Inggris', jurusan: 'Semua', tingkat: 'Semua', jamPerMinggu: 3 },
            { kode: 'F001', nama: 'Fisika', deskripsi: 'Pelajaran fisika', jurusan: 'IPA', tingkat: 'Semua', jamPerMinggu: 3 },
            { kode: 'K001', nama: 'Kimia', deskripsi: 'Pelajaran kimia', jurusan: 'IPA', tingkat: 'Semua', jamPerMinggu: 3 },
            { kode: 'E001', nama: 'Ekonomi', deskripsi: 'Pelajaran ekonomi', jurusan: 'IPS', tingkat: 'Semua', jamPerMinggu: 3 },
            { kode: 'S001', nama: 'Sejarah', deskripsi: 'Pelajaran sejarah', jurusan: 'Semua', tingkat: 'Semua', jamPerMinggu: 2 },
            { kode: 'P001', nama: 'Pendidikan Agama', deskripsi: 'Pelajaran pendidikan agama', jurusan: 'Semua', tingkat: 'Semua', jamPerMinggu: 2 },
            { kode: 'O001', nama: 'Olahraga', deskripsi: 'Pelajaran olahraga', jurusan: 'Semua', tingkat: 'Semua', jamPerMinggu: 2 },
            { kode: 'T001', nama: 'Teknologi Informasi', deskripsi: 'Pelajaran TIK', jurusan: 'Semua', tingkat: 'Semua', jamPerMinggu: 2 }
        ]);
        console.log("Data mata pelajaran dibuat");

        // Create Teachers
        const teachers = await Teacher.insertMany([
            { 
                nama: 'Ahmad Wijaya', 
                nip: '198001012022031001', 
                mataPelajaran: [subjects[0]._id], 
                email: 'ahmad@email.com', 
                noTelepon: '08123456789', 
                jenisKelamin: 'Laki-laki', 
                pendidikan: 'S2 Matematika',
                jabatan: 'Guru Tetap'
            },
            { 
                nama: 'Siti Nurhaliza', 
                nip: '198502152022032002', 
                mataPelajaran: [subjects[1]._id], 
                email: 'siti@email.com', 
                noTelepon: '08234567890', 
                jenisKelamin: 'Perempuan', 
                pendidikan: 'S2 Bahasa Indonesia',
                jabatan: 'Guru Tetap'
            },
            { 
                nama: 'Budi Santoso', 
                nip: '198703202022033003', 
                mataPelajaran: [subjects[2]._id], 
                email: 'budi@email.com', 
                noTelepon: '08345678901', 
                jenisKelamin: 'Laki-laki', 
                pendidikan: 'S2 Bahasa Inggris',
                jabatan: 'Guru Tetap'
            },
            { 
                nama: 'Dewi Lestari', 
                nip: '198904252022034004', 
                mataPelajaran: [subjects[3]._id, subjects[4]._id], 
                email: 'dewi@email.com', 
                noTelepon: '08456789012', 
                jenisKelamin: 'Perempuan', 
                pendidikan: 'S2 Fisika',
                jabatan: 'Guru Tetap'
            },
            { 
                nama: 'Eko Prasetyo', 
                nip: '199105152022035005', 
                mataPelajaran: [subjects[5]._id], 
                email: 'eko@email.com', 
                noTelepon: '08567890123', 
                jenisKelamin: 'Laki-laki', 
                pendidikan: 'S2 Ekonomi',
                jabatan: 'Guru Tetap'
            }
        ]);
        console.log("Data guru dibuat");

        // Update subjects with teachers
        await Subject.findByIdAndUpdate(subjects[0]._id, { guruPengajar: teachers[0]._id });
        await Subject.findByIdAndUpdate(subjects[1]._id, { guruPengajar: teachers[1]._id });
        await Subject.findByIdAndUpdate(subjects[2]._id, { guruPengajar: teachers[2]._id });
        await Subject.findByIdAndUpdate(subjects[3]._id, { guruPengajar: teachers[3]._id });
        await Subject.findByIdAndUpdate(subjects[4]._id, { guruPengajar: teachers[3]._id });
        await Subject.findByIdAndUpdate(subjects[5]._id, { guruPengajar: teachers[4]._id });
        await Subject.findByIdAndUpdate(subjects[6]._id, { guruPengajar: teachers[1]._id });
        await Subject.findByIdAndUpdate(subjects[7]._id, { guruPengajar: teachers[0]._id });
        await Subject.findByIdAndUpdate(subjects[8]._id, { guruPengajar: teachers[2]._id });
        await Subject.findByIdAndUpdate(subjects[9]._id, { guruPengajar: teachers[3]._id });

        // Refresh subjects to get updated teacher references
        const updatedSubjects = await Subject.find();

        // Create Classes
        const classes = await Class.insertMany([
            { 
                nama: 'X IPA 1', 
                tingkat: 'X', 
                jurusan: 'IPA', 
                kapasitas: 36, 
                waliKelas: teachers[1]._id, 
                ruangan: 'Lab IPA 1',
                deskripsi: 'Kelas X IPA 1'
            },
            { 
                nama: 'X IPA 2', 
                tingkat: 'X', 
                jurusan: 'IPA', 
                kapasitas: 36, 
                waliKelas: teachers[2]._id, 
                ruangan: 'Lab IPA 2',
                deskripsi: 'Kelas X IPA 2'
            },
            { 
                nama: 'X IPS 1', 
                tingkat: 'X', 
                jurusan: 'IPS', 
                kapasitas: 36, 
                waliKelas: teachers[4]._id, 
                ruangan: 'Ruang 301',
                deskripsi: 'Kelas X IPS 1'
            },
            { 
                nama: 'XI IPA 1', 
                tingkat: 'XI', 
                jurusan: 'IPA', 
                kapasitas: 36, 
                waliKelas: teachers[0]._id, 
                ruangan: 'Lab IPA 1',
                deskripsi: 'Kelas XI IPA 1'
            },
            { 
                nama: 'XI IPS 1', 
                tingkat: 'XI', 
                jurusan: 'IPS', 
                kapasitas: 36, 
                waliKelas: teachers[3]._id, 
                ruangan: 'Ruang 401',
                deskripsi: 'Kelas XI IPS 1'
            },
            { 
                nama: 'XII IPA 1', 
                tingkat: 'XII', 
                jurusan: 'IPA', 
                kapasitas: 36, 
                waliKelas: teachers[1]._id, 
                ruangan: 'Lab IPA 2',
                deskripsi: 'Kelas XII IPA 1'
            }
        ]);
        console.log("Data kelas dibuat");

        // Create Students
        const students = await Student.insertMany([
            { 
                nama: 'Andi Pratama', 
                nis: '2024001', 
                kelas: classes[0]._id, 
                jurusan: 'IPA', 
                alamat: 'Jl. Merdeka No. 1', 
                tanggalLahir: new Date('2006-01-15'), 
                jenisKelamin: 'Laki-laki', 
                agama: 'Islam', 
                noTelepon: '081234567890', 
                email: 'andi@email.com'
            },
            { 
                nama: 'Siti Aminah', 
                nis: '2024002', 
                kelas: classes[0]._id, 
                jurusan: 'IPA', 
                alamat: 'Jl. Sudirman No. 2', 
                tanggalLahir: new Date('2006-03-20'), 
                jenisKelamin: 'Perempuan', 
                agama: 'Islam', 
                noTelepon: '082345678901', 
                email: 'siti@email.com'
            },
            { 
                nama: 'Budi Cahyono', 
                nis: '2024003', 
                kelas: classes[1]._id, 
                jurusan: 'IPA', 
                alamat: 'Jl. Gatotkaca No. 3', 
                tanggalLahir: new Date('2006-05-10'), 
                jenisKelamin: 'Laki-laki', 
                agama: 'Islam', 
                noTelepon: '083456789012', 
                email: 'budi@email.com'
            },
            { 
                nama: 'Dewi Ratnasari', 
                nis: '2024004', 
                kelas: classes[2]._id, 
                jurusan: 'IPS', 
                alamat: 'Jl. Pahlawan No. 4', 
                tanggalLahir: new Date('2006-07-25'), 
                jenisKelamin: 'Perempuan', 
                agama: 'Islam', 
                noTelepon: '084567890123', 
                email: 'dewi@email.com'
            },
            { 
                nama: 'Eko Susilo', 
                nis: '2024005', 
                kelas: classes[2]._id, 
                jurusan: 'IPS', 
                alamat: 'Jl. Kartini No. 5', 
                tanggalLahir: new Date('2006-09-15'), 
                jenisKelamin: 'Laki-laki', 
                agama: 'Islam', 
                noTelepon: '085678901234', 
                email: 'eko@email.com'
            },
            { 
                nama: 'Fitri Handayani', 
                nis: '2023001', 
                kelas: classes[3]._id, 
                jurusan: 'IPA', 
                alamat: 'Jl. Diponegoro No. 6', 
                tanggalLahir: new Date('2005-11-30'), 
                jenisKelamin: 'Perempuan', 
                agama: 'Islam', 
                noTelepon: '086789012345', 
                email: 'fitri@email.com'
            },
            { 
                nama: 'Gunawan Setiawan', 
                nis: '2023002', 
                kelas: classes[3]._id, 
                jurusan: 'IPA', 
                alamat: 'Jl. Ahmad Yani No. 7', 
                tanggalLahir: new Date('2005-02-14'), 
                jenisKelamin: 'Laki-laki', 
                agama: 'Islam', 
                noTelepon: '087890123456', 
                email: 'gunawan@email.com'
            },
            { 
                nama: 'Hana Permata', 
                nis: '2023003', 
                kelas: classes[4]._id, 
                jurusan: 'IPS', 
                alamat: 'Jl. Sudirman No. 8', 
                tanggalLahir: new Date('2005-04-18'), 
                jenisKelamin: 'Perempuan', 
                agama: 'Islam', 
                noTelepon: '088901234567', 
                email: 'hana@email.com'
            },
            { 
                nama: 'Irfan Hakim', 
                nis: '2022001', 
                kelas: classes[5]._id, 
                jurusan: 'IPA', 
                alamat: 'Jl. Merdeka No. 9', 
                tanggalLahir: new Date('2004-06-22'), 
                jenisKelamin: 'Laki-laki', 
                agama: 'Islam', 
                noTelepon: '089012345678', 
                email: 'irfan@email.com'
            },
            { 
                nama: 'Julia Rahmawati', 
                nis: '2022002', 
                kelas: classes[5]._id, 
                jurusan: 'IPA', 
                alamat: 'Jl. Pahlawan No. 10', 
                tanggalLahir: new Date('2004-08-10'), 
                jenisKelamin: 'Perempuan', 
                agama: 'Islam', 
                noTelepon: '089123456789', 
                email: 'julia@email.com'
            }
        ]);
        console.log("Data siswa dibuat");

        // Create Grades
        const grades = [];
        const semesters = ['Ganjil', 'Genap'];
        const tahunAjaran = '2024/2025';

        // Generate grades for each student
        for (let i = 0; i < students.length; i++) {
            for (let j = 0; j < updatedSubjects.length; j++) {
                // Skip if subject doesn't match student's major
                if (updatedSubjects[j].jurusan !== 'Semua' && updatedSubjects[j].jurusan !== students[i].jurusan) {
                    continue;
                }

                for (let k = 0; k < semesters.length; k++) {
                    const tugas = Math.floor(Math.random() * 30) + 70; // 70-100
                    const uts = Math.floor(Math.random() * 30) + 70; // 70-100
                    const uas = Math.floor(Math.random() * 30) + 70; // 70-100

                    grades.push({
                        siswa: students[i]._id,
                        mataPelajaran: updatedSubjects[j]._id,
                        guru: updatedSubjects[j].guruPengajar,
                        semester: semesters[k],
                        tahunAjaran: tahunAjaran,
                        tugas: tugas,
                        uts: uts,
                        uas: uas,
                        keterangan: 'Nilai ' + updatedSubjects[j].nama + ' Semester ' + semesters[k]
                    });
                }
            }
        }

        await Grade.insertMany(grades);
        console.log("Data nilai dibuat");

        console.log("Seeding data selesai!");
        process.exit();
    } catch (error) {
        console.error("Error seeding data:", error);
        process.exit(1);
    }
};

seedData();
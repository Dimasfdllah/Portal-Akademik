const mongoose = require("mongoose");

const nilaiSchema = new mongoose.Schema(
  {
    siswa_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Siswa",
      required: true,
    },

    mapel_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MataPelajaran",
      required: true,
    },

    guru_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Guru",
      default: null,
    },

    tugas: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    uts: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    uas: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    nilai_akhir: {
      type: Number,
      default: 0,
    },

    semester: {
      type: String,
      enum: ["ganjil", "genap"],
      required: true,
    },

    tahun_ajaran: {
      type: String,
      required: true,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

// mencegah data nilai ganda
nilaiSchema.index(
  {
    siswa_id: 1,
    mapel_id: 1,
    semester: 1,
    tahun_ajaran: 1,
  },
  {
    unique: true,
  },
);

const Nilai = mongoose.model("Nilai", nilaiSchema);

module.exports = Nilai;

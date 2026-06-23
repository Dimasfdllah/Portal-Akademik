const mongoose = require("mongoose");

const kelasSchema = new mongoose.Schema(
  {
    nama_kelas: {
      type: String,
      required: true,
    },

    jumlah_siswa: {
      type: String,
      required: true,
    },

    guru_wali: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Guru",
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

const Kelas = mongoose.model("Kelas", kelasSchema);

module.exports = Kelas;

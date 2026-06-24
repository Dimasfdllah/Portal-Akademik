const mongoose = require("mongoose");

const absensiSchema = new mongoose.Schema(
  {
    siswa_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Siswa",
      required: true,
    },

    kelas_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Kelas",
      required: true,
    },

    guru_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Guru",
      default: null,
    },

    tanggal: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["Hadir", "Izin", "Sakit", "Alpha"],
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

const Absensi = mongoose.model("Absensi", absensiSchema);

module.exports = Absensi;

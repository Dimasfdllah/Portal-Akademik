const mongoose = require("mongoose");

const guruSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    nip: {
      type: String,
      required: true,
      unique: true,
    },

    nama: {
      type: String,
      required: true,
    },

    jenis_kelamin: {
      type: String,
      enum: ["Laki-laki", "Perempuan"],
      required: true,
    },

    agama: {
      type: String,
      required: true,
    },

    tanggal_lahir: {
      type: Date,
      required: true,
    },

    kelas: {
      type: String,
    },

    no_telepon: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    status: {
      type: String,
      enum: ["Honorer", "Tetap"],
      required: true,
    },

    jabatan: {
      type: String,
      default: "Guru",
    },

    tanggal_mulai_bekerja: {
      type: Date,
    },

    alamat: {
      type: String,
    },

    bidang_studi: {
      type: String,
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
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

const Guru = mongoose.model("Guru", guruSchema);

module.exports = Guru;

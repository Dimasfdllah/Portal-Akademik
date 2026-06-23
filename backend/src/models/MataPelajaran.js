const mongoose = require("mongoose");

const mataPelajaranSchema = new mongoose.Schema(
  {
    kode_mapel: {
      type: String,
      required: true,
      unique: true,
    },

    nama_mapel: {
      type: String,
      required: true,
    },

    guru_pengampu: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Guru",
      required: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamp: true,
  },
);

const MataPelajaran = mongoose.model("MataPelajaran", mataPelajaranSchema);

module.exports = MataPelajaran;

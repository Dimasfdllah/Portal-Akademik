const mongoose = require("mongoose");

const creditPointSchema = new mongoose.Schema(
  {
    siswa_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Siswa",
      required: true,
    },

    guru_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Guru",
      default: null,
    },

    pelanggaran_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Pelanggaran",
      required: true,
    },

    tanggal: {
      type: Date,
      default: Date.now,
    },

    catatan: {
      type: String,
      default: "",
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "CreditPoint",
  creditPointSchema
);
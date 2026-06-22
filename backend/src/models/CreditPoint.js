const mongoose = require("mongoose");

const creditPointSchema = new mongoose.Schema(
  {
    siswa_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Siswa",
      required: true,
    },

    jenis_pelanggaran: {
      type: String,
      required: true,
    },

    deskripsi: {
      type: String,
      required: true,
    },

    poin: {
      type: Number,
      required: true,
    },

    tanggal: {
      type: Date,
      default: Date.now,
    },

    input_oleh: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  },
);

const CreditPoint = mongoose.model("CreditPoint", creditPointSchema);

module.exports = CreditPoint;

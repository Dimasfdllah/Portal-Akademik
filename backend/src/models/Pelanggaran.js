const mongoose = require("mongoose");

const pelanggaranSchema = new mongoose.Schema(
  {
    nama_pelanggaran: {
      type: String,
      required: true,
      unique: true,
    },

    poin: {
      type: Number,
      required: true,
      min: 1,
    },

    keterangan: {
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
  "Pelanggaran",
  pelanggaranSchema
);
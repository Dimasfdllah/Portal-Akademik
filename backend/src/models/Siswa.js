const mongoose = require("mongoose");

const siswaSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    nis: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    nama: {
      type: String,
      required: true,
      trim: true,
    },

    images: {
      type: String,
      default: null,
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

    tempat_lahir: {
      type: String,
      required: true,
    },

    tanggal_lahir: {
      type: Date,
      required: true,
    },

    email: {
      type: String,
      unique: true,
      sparse: true,
    },

    kelas_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Kelas",
      required: true,
    },

    no_telepon: {
      type: String,
    },

    status_dalam_keluarga: {
      type: String,
      required: true,
    },

    sekolah_asal: {
      type: String,
      required: true,
    },

    anak_ke: {
      type: Number,
      required: true,
    },

    alamat: {
      type: String,
      required: true,
      trim: true,
    },

    nama_ayah: {
      type: String,
      required: true,
      trim: true,
    },
    nama_ibu: {
      type: String,
      required: true,
      trim: true,
    },
    nama_wali: {
      type: String,
      trim: true,
    },
    pekerjaan_ayah: {
      type: String,
      required: true,
      trim: true,
    },
    pekerjaan_ibu: {
      type: String,
      required: true,
      trim: true,
    },
    pekerjaan_wali: {
      type: String,
      trim: true,
    },
    no_telepon_orang_tua: {
      type: String,
      required: true,
      trim: true,
    },
    no_telepon_wali: {
      type: String,
      trim: true,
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

const Siswa = mongoose.model("Siswa", siswaSchema);

module.exports = Siswa;

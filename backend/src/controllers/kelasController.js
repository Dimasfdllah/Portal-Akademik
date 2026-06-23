const Guru = require("../models/Guru");
const Kelas = require("../models/Kelas");

const kelasController = {};

kelasController.createKelas = async (req, res) => {
  try {
    const { nama_kelas, jumlah_siswa, guru_wali } = req.body;

    if (!nama_kelas || !jumlah_siswa || !guru_wali) {
      return res.status(400).json({
        success: false,
        message: "Semua field wajib diisi",
      });
    }

    const guru = await Guru.findById(guru_wali);

    if (!guru) {
      return res.status(404).json({
        success: false,
        message: "Guru tidak ditemukan",
      });
    }

    if (guru.jenis_guru !== "wali_kelas") {
      return res.status(400).json({
        success: false,
        message: "Guru yang dipilih bukan wali kelas",
      });
    }

    const kelas = await Kelas.create({
      nama_kelas,
      jumlah_siswa,
      guru_wali,
    });

    return res.status(201).json({
      success: true,
      message: "Kelas berhasil ditambahkan",
      data: kelas,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

kelasController.getAllKelas = async (req, res) => {
  try {
    const kelas = await Kelas.find({
      isDeleted: false,
    })
      .populate("guru_wali", "nama nip jenis_guru")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: kelas.length,
      data: kelas,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

kelasController.getKelasById = async (req, res) => {
  try {
    const kelas = await Kelas.findById(req.params.id).populate(
      "guru_wali",
      "nama nip jenis_guru",
    );

    if (!kelas) {
      return res.status(404).json({
        success: false,
        message: "Kelas tidak ditemukan",
      });
    }

    return res.status(200).json({
      success: true,
      data: kelas,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

kelasController.updateKelas = async (req, res) => {
  try {
    const kelas = await Kelas.findById(req.params.id);

    if (!kelas) {
      return res.status(404).json({
        success: false,
        message: "Kelas tidak ditemukan",
      });
    }

    const updateData = {
      nama_kelas: req.body.nama_kelas,
      jumlah_siswa: req.body.jumlah_siswa,
      guru_wali: req.body.guru_wali,
    };

    if (req.file) {
      updateData.image = req.file.path;
    }

    const updatedGuru = await Kelas.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      },
    );

    return res.status(200).json({
      success: true,
      message: "Data kelas berhasil diperbarui",
      data: updatedGuru,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

kelasController.deleteKelas = async (req, res) => {
  try {
    const kelas = await Kelas.findById(req.params.id);

    if (!kelas) {
      return res.status(404).json({
        success: false,
        message: "Kelas tidak ditemukan",
      });
    }

    kelas.isDeleted = true;
    await kelas.save();

    return res.status(200).json({
      success: true,
      message: "Kelas berhasil dihapus",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = kelasController;

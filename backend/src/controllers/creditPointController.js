const CreditPoint = require("../models/CreditPoint");
const Siswa = require("../models/Siswa");
const Guru = require("../models/Guru");
const Pelanggaran = require("../models/Pelanggaran");

const creditPointController = {};

creditPointController.createCreditPoint = async (req, res) => {
  try {
    const { siswa_id, pelanggaran_id, tanggal, catatan } = req.body;

    const siswa = await Siswa.findById(siswa_id);

    if (!siswa) {
      return res.status(404).json({
        success: false,
        message: "Siswa tidak ditemukan",
      });
    }

    const pelanggaran = await Pelanggaran.findById(pelanggaran_id);

    if (!pelanggaran) {
      return res.status(404).json({
        success: false,
        message: "Pelanggaran tidak ditemukan",
      });
    }

    let guruId = null;

    if (req.user.role === "guru") {
      const guru = await Guru.findOne({
        user: req.user.id,
      });

      guruId = guru?._id;
    }

    const creditPoint = await CreditPoint.create({
      siswa_id,
      pelanggaran_id,
      guru_id: guruId,
      tanggal,
      catatan,
    });

    return res.status(201).json({
      success: true,
      message: "Credit point berhasil ditambahkan",
      data: creditPoint,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

creditPointController.getAllCreditPoint = async (req, res) => {
  try {
    const data = await CreditPoint.find({
      isDeleted: false,
    })
      .populate("siswa_id", "nis nama")
      .populate("pelanggaran_id", "nama_pelanggaran poin")
      .populate("guru_id", "nama")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

creditPointController.getCreditPointById = async (req, res) => {
  try {
    const data = await CreditPoint.findById(req.params.id)
      .populate("siswa_id", "nis nama")
      .populate("pelanggaran_id", "nama_pelanggaran poin")
      .populate("guru_id", "nama");

    if (!data || data.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Data tidak ditemukan",
      });
    }

    return res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

creditPointController.getCreditPointSaya = async (req, res) => {
  try {
    const siswa = await Siswa.findOne({
      user: req.user.id,
    });

    if (!siswa) {
      return res.status(404).json({
        success: false,
        message: "Siswa tidak ditemukan",
      });
    }

    const data = await CreditPoint.find({
      siswa_id: siswa._id,
      isDeleted: false,
    })
      .populate("pelanggaran_id", "nama_pelanggaran poin")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

creditPointController.getTotalPointSiswa = async (req, res) => {
  try {
    const records = await CreditPoint.find({
      siswa_id: req.params.siswaId,
      isDeleted: false,
    }).populate("pelanggaran_id", "poin");

    const totalPoint = records.reduce(
      (sum, item) => sum + (item.pelanggaran_id?.poin || 0),
      0,
    );

    return res.status(200).json({
      success: true,
      total_point: totalPoint,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

creditPointController.updateCreditPoint = async (req, res) => {
  try {
    const data = await CreditPoint.findById(req.params.id);

    if (!data || data.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Data tidak ditemukan",
      });
    }

    const updated = await CreditPoint.findByIdAndUpdate(
      req.params.id,
      {
        pelanggaran_id: req.body.pelanggaran_id,
        tanggal: req.body.tanggal,
        catatan: req.body.catatan,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    return res.status(200).json({
      success: true,
      message: "Credit point berhasil diperbarui",
      data: updated,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

creditPointController.deleteCreditPoint = async (req, res) => {
  try {
    const data = await CreditPoint.findById(req.params.id);

    if (!data || data.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Data tidak ditemukan",
      });
    }

    data.isDeleted = true;

    await data.save();

    return res.status(200).json({
      success: true,
      message: "Credit point berhasil dihapus",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = creditPointController;

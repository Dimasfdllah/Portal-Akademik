const Pelanggaran = require("../models/Pelanggaran");

const pelanggaranController = {};

pelanggaranController.createPelanggaran = async (req, res) => {
  try {
    const { nama_pelanggaran, poin, keterangan } = req.body;

    if (!nama_pelanggaran || !poin) {
      return res.status(400).json({
        success: false,
        message: "Nama pelanggaran dan poin wajib diisi",
      });
    }

    const existingPelanggaran = await Pelanggaran.findOne({
      nama_pelanggaran,
      isDeleted: false,
    });

    if (existingPelanggaran) {
      return res.status(400).json({
        success: false,
        message: "Pelanggaran sudah ada",
      });
    }

    const pelanggaran = await Pelanggaran.create({
      nama_pelanggaran,
      poin,
      keterangan,
    });

    return res.status(201).json({
      success: true,
      message: "Pelanggaran berhasil ditambahkan",
      data: pelanggaran,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

pelanggaranController.getAllPelanggaran = async (req, res) => {
  try {
    const pelanggaran = await Pelanggaran.find({
      isDeleted: false,
    }).sort({ poin: 1 });

    return res.status(200).json({
      success: true,
      count: pelanggaran.length,
      data: pelanggaran,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

pelanggaranController.getPelanggaranById = async (req, res) => {
  try {
    const pelanggaran = await Pelanggaran.findById(req.params.id);

    if (!pelanggaran || pelanggaran.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Pelanggaran tidak ditemukan",
      });
    }

    return res.status(200).json({
      success: true,
      data: pelanggaran,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

pelanggaranController.updatePelanggaran = async (req, res) => {
  try {
    const pelanggaran = await Pelanggaran.findById(req.params.id);

    if (!pelanggaran || pelanggaran.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Pelanggaran tidak ditemukan",
      });
    }

    const updatedPelanggaran =
      await Pelanggaran.findByIdAndUpdate(
        req.params.id,
        {
          nama_pelanggaran: req.body.nama_pelanggaran,
          poin: req.body.poin,
          keterangan: req.body.keterangan,
        },
        {
          new: true,
          runValidators: true,
        }
      );

    return res.status(200).json({
      success: true,
      message: "Pelanggaran berhasil diperbarui",
      data: updatedPelanggaran,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

pelanggaranController.deletePelanggaran = async (req, res) => {
  try {
    const pelanggaran = await Pelanggaran.findById(req.params.id);

    if (!pelanggaran || pelanggaran.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Pelanggaran tidak ditemukan",
      });
    }

    pelanggaran.isDeleted = true;

    await pelanggaran.save();

    return res.status(200).json({
      success: true,
      message: "Pelanggaran berhasil dihapus",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = pelanggaranController
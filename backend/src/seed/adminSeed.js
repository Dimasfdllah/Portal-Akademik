const User = require("../models/User");

const createDefaultAdmin = async () => {
  try {
    const adminExists = await User.findOne({
      role: "admin",
    });

    if (adminExists) return;

    await User.create({
      username: "admin",
      password: "admin123",
      role: "admin",
    });

    console.log("Admin default berhasil dibuat");
  } catch (error) {
    console.log(error);
  }
};

module.exports = createDefaultAdmin;

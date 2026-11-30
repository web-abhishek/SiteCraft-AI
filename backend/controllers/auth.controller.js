const userModel = require( "../models/user.model.js")
const jwt = require("jsonwebtoken");

const googleAuth = async (req, res) => {
  try {
    const { name, email, avatar } = req.body;
    if (!email) {
      return res.status(400).json({
        message: "Email is required",
      });
    }
    let user = await userModel.findOne({ email });

    if (!user) {
      user = await userModel.create({ name, email, avatar });
    }

    const token = await jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "7d",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    console.log("Generated JWT:", token);
console.log("Cookie set successfully");
console.log("Request body:", req.body);

    res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({
      message: `Google auth error ${error}`,
    });
  }
};

const logout = async (req, res) => {
  try {
     res.clearCookie("token", {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
    });

    return res.status(200).json({
      message: "Logged out successfully",
    });

  } catch (error) {
    return res.status(500).json({
      message: `Logout error ${error}`,
    });
  }
};

module.exports = {
  googleAuth,
  logout
}
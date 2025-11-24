import newMod from "../Model/authModel.js";
import bcrypt from "bcrypt";

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await newMod.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        msg: "Email Not Found",
      });
    }

    const correctPassword = await bcrypt.compare(password, user.password);
    if (!correctPassword) {
      return res.status(400).json({
        success: false,
        msg: "Incorrect Password",
      });
    }

    // Return user details
    res.status(200).json({
      success: true,
      msg: "Login successful!",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      }
    });

  } catch (error) {
    res.status(500).json({ msg: "Error occurred in Login!" });
  }
};

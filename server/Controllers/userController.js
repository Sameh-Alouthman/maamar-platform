import bcrypt from "bcryptjs";
import User from "../Models/userSchema.js";
import jwt from "jsonwebtoken";
import { sendEmail } from "../utils/sendEmail.js";
import ProviderService from "../Models/providerServiceSchema.js"

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role,
    });
    const { password: _, ...userData } = user.toObject();
    res.status(201).json(userData);
    // res.status(201).json(user);
  } catch (err) {
    console.error(err);

    res.status(400).json({ error: err.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ msg: "The login data is incorrect." });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    const { password: _, ...userData } = user.toObject();

    res.status(200).json({ token, user: userData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ************ اذا نسيت كلمة السر*****************//

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ msg: "Email not registered" });

    const resetCode = Math.floor(200000 + Math.random() * 900000).toString();
    console.log("🔐   User stored code::", resetCode);

    user.resetCode = resetCode;
    user.resetCodeExpiry = Date.now() + 10 * 60 * 1000;
    await user.save();

    await sendEmail(
      email,
      " Password recovery code",
      ` Your recovery code is:: ${resetCode}`
    );

    res.status(200).json({ msg: "The code has been sent to your email." });
  } catch (err) {
    res.status(500).json({ msg: "Failed to send code", error: err.message });
  }
};

// ********************** لتعديل كلمة ا لسر **************************//

export const resetPassword = async (req, res) => {
  try {
    const { email, resetCode, newPassword } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ msg: "User not found" });
    // console.log("📨 Code from user:", resetCode);
    // console.log("💾 Code in database:", user.resetCode);
    // console.log("⏰ Now:", Date.now());
    // console.log("⏳ End time:", user.resetCodeExpiry);
    // console.log(
    //   "✅ Comparison result:",
    //   String(user.resetCode) === String(resetCode),
    //   user.resetCodeExpiry > Date.now()
    // );

    const isCodeValid =
      String(user.resetCode) === String(resetCode) &&
      user.resetCodeExpiry > Date.now();

    if (!isCodeValid)
      return res
        .status(400)
        .json({ msg: "The recovery code is invalid or expired." });

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;

    user.resetCode = null;
    user.resetCodeExpiry = null;

    await user.save();

    res
      .status(200)
      .json({ msg: " Your password has been changed successfully " });
  } catch (err) {
    res
      .status(500)
      .json({ msg: "Failed to change password", error: err.message });
  }
};

export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

     if (!user) {
       return res.status(404).json({ msg: "المستخدم غير موجود." });
     }
    // إذا كان مقدم خدمة، اجلب نوع الخدمة
    if (user.role === "serviceProvider") {
      const providerService = await ProviderService.findOne({
        providerId: user._id,
      }).populate("serviceId", "serviceType description");

      if (providerService) {
        // أضف نوع الخدمة إلى المستخدم ديناميكيًا في الاستجابة
        user._doc.serviceType = providerService.serviceId.serviceType;
        user._doc.serviceDescription = providerService.serviceId.description;
      }
    }

    res.json(user);
  } catch (err) {
    res.status(404).json({ error: "User not found" });
  }
};


export const getAllUsers = async (req, res) => {
try {
    const users = await User.find({}, "-password");
    res.status(200).json(users);
} catch (error) {
    console.error("خطأ أثناء جلب المستخدمين:", error);
    res.status(500).json({ message: "حدث خطأ أثناء جلب المستخدمين" });
}
};


// كل الزبائن
export const getAllClients = async (req, res) => {
  try {
    const clients = await User.find({ role: "client" }).select("-password");
    res.json(clients);
  } catch (err) {
    res.status(500).json({ msg: "فشل في جلب الزبائن", error: err.message });
  }
};

// كل البائعين
export const getAllSellers = async (req, res) => {
  try {
    const sellers = await User.find({ role: "seller" }).select("-password");
    res.json(sellers);
  } catch (err) {
    res.status(500).json({ msg: "فشل في جلب البائعين", error: err.message });
  }
};

// كل مقدمي الخدمات
export const getAllServiceProviders = async (req, res) => {
  try {
    const providers = await User.find({ role: "serviceProvider" }).select("-password");
    res.json(providers);
  } catch (err) {
    res.status(500).json({ msg: "فشل في جلب مقدمي الخدمات", error: err.message });
  }
};

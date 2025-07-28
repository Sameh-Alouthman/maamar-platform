// middleware/adminMiddleware.js

export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next(); // عنده صلاحية
  } else {
    res.status(403).json({ message: "صلاحية غير كافية. فقط للمسؤول." });
  }
};

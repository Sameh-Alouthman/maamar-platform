// Middleware/providerMiddleware.js
export const providerOnly = (req, res, next) => {
  if (req.user?.role !== "serviceProvider") {
    return res.status(403).json({ message: "الدخول مخصص فقط لمزودي الخدمة." });
  }
  next();
};

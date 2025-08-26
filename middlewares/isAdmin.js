const isAdmin = (req, res, next) => {
  if (!req.user) {
    return res
      .status(401)
      .json({ message: "Access denied. No token provided." });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message:
        "Access denied. You do not have permission to perform this action.",
    });
  }
  try {
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token." });
  }
}

module.exports = isAdmin;

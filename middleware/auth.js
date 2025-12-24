module.exports = (req, res, next) => {
  const auth = req.headers.authorization;

  if (auth === "admin:1234") {
    next(); // aage jane do
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
};

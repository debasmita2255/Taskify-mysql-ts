const jwt = require("jsonwebtoken");
const pool = require("../connection/conn");

const authMiddleware = async (req, res, next) => {
  const token = req.cookies.taskifyUserToken;

  try {
    if (!token) {
      return res.status(401).json({ error: "new-user" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const [rows] = await pool.execute(
      "SELECT id, username, email FROM users WHERE id = ? LIMIT 1",
      [decoded.id],
    );
    const user = rows[0];

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.log(`Error: ${error}`);
    return res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = authMiddleware;

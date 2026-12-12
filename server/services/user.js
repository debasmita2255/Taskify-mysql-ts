const pool = require("../connection/conn");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ error: "All fields are required!" });
    }
    if (username.length < 5) {
      return res
        .status(400)
        .json({ error: "Username should be at least 5 characters!" });
    }
    if (password.length <= 3) {
      return res
        .status(400)
        .json({ error: "Password should be at least 4 characters!" });
    }

    const [existingUsers] = await pool.execute(
      "SELECT id FROM users WHERE email = ? OR username = ? LIMIT 1",
      [email, username],
    );

    if (existingUsers.length > 0) {
      return res
        .status(400)
        .json({ error: "Username or email already exists!" });
    }

    const hashPass = await bcrypt.hash(password, 10);
    await pool.execute(
      "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
      [username, email, hashPass],
    );

    return res.status(200).json({ success: "Registration successful!" });
  } catch (error) {
    console.log("Registration Error:", error);
    return res.status(500).json({ error: "Internal server error!" });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "All fields are required!" });
    }

    const [users] = await pool.execute(
      "SELECT id, email, password FROM users WHERE email = ? LIMIT 1",
      [email],
    );
    const checkUser = users[0];

    if (!checkUser) {
      return res.status(400).json({ error: "Invalid Credentials!" });
    }

    const isMatch = await bcrypt.compare(password, checkUser.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid Credentials!" });
    }

    const token = jwt.sign(
      { id: checkUser.id, email: checkUser.email },
      process.env.JWT_SECRET,
      { expiresIn: "30d" },
    );

    const isProduction = process.env.NODE_ENV === "production";

    res.cookie("taskifyUserToken", token, {
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60 * 1000,
      secure: isProduction,
      sameSite: isProduction ? "None" : "Lax",
    });

    return res.status(200).json({ success: "Logged in successfully!" });
  } catch (error) {
    console.log("Login Error:", error);
    return res.status(500).json({ error: "Internal server error!" });
  }
};

const logout = async (req, res) => {
  try {
    const isProduction = process.env.NODE_ENV === "production";

    // Clear the exact cookie name you set during login
    res.clearCookie("taskifyUserToken", {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "None" : "Lax",
    });

    return res.status(200).json({ success: "Logged out successfully!" });
  } catch (error) {
    console.log(`Error in services/user: ${error}`);
    return res
      .status(500)
      .json({ error: "Internal server error during logout!" });
  }
};

const getUserDetails = async (req, res) => {
  try {
    const { user } = req;
    const [allTasks] = await pool.execute(
      "SELECT id, user_id, title, description, priority, status, created_at, updated_at FROM tasks WHERE user_id = ? ORDER BY created_at DESC",
      [user.id],
    );

    const yetToStart = [];
    const inProgress = [];
    const completed = [];

    allTasks.forEach((item) => {
      if (item.status === "yetToStart") yetToStart.push(item);
      else if (item.status === "inProgress") inProgress.push(item);
      else completed.push(item);
    });

    return res.status(200).json({
      success: "success",
      tasks: { yetToStart, inProgress, completed },
    });
  } catch (error) {
    console.log(`Error in services/user: ${error}`);
    return res.status(500).json({ error: "Internal server error!" });
  }
};

module.exports = { register, login, logout, getUserDetails };

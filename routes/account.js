const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

const users = require("../data/users");
const { authenticateJWT, SECRET } = require("../middleware/auth");
const authorizeRole = require("../middleware/role");

//
//  LOGIN
//
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find((u) => u.username === username);
  if (!user) return res.status(404).json({ message: "User not found" });

  const bcrypt = require("bcrypt");
  const isMatch = bcrypt.compareSync(password, user.password);

  if (!isMatch) return res.status(400).json({ message: "Wrong password" });

  const token = jwt.sign(
    { id: user.id, role: user.role },
    SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
});

//
//  UPDATE EMAIL
//
router.put("/update-email", authenticateJWT, (req, res) => {
  const { email } = req.body;

  const user = users.find((u) => u.id === req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.email = email;

  res.json({ message: "Email updated", user });
});

//
//  DELETE ACCOUNT
//
router.delete("/delete-account", authenticateJWT, (req, res) => {
  const userId = req.user.id;

  const index = users.findIndex((u) => u.id === userId);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users.splice(index, 1);

  res.json({ message: "Account deleted" });
});

//
//  UPDATE ROLE (ADMIN ONLY)
//
router.put(
  "/update-role",
  authenticateJWT,
  authorizeRole("admin"),
  (req, res) => {
    const { userId, role } = req.body;

    const user = users.find((u) => u.id === userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.role = role;

    res.json({ message: "Role updated", user });
  }
);

//
//  REFRESH TOKEN
//
router.post("/refresh-token", authenticateJWT, (req, res) => {
  const user = users.find((u) => u.id === req.user.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const newToken = jwt.sign(
    { id: user.id, role: user.role },
    SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token: newToken });
});

module.exports = router;
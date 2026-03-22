const bcrypt = require("bcrypt");

let users = [
  {
    id: 1,
    username: "admin",
    email: "admin@mail.com",
    password: bcrypt.hashSync("123456", 10),
    role: "admin",
  },
  {
    id: 2,
    username: "user",
    email: "user@mail.com",
    password: bcrypt.hashSync("123456", 10),
    role: "user",
  },
  {
    id: 3,
    username: "user",
    email: "client@mail.com",
    password: bcrypt.hashSync("123456", 10),
    role: "client",
  },
];

module.exports = users;
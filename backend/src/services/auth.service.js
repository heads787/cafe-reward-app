// src/services/auth.service.js
const bcrypt = require('bcrypt');
const { generateToken } = require('../utils/jwt');

let users = []; // 임시 DB

exports.signup = async ({ name, email, password }) => {
  const hashed = await bcrypt.hash(password, 10);

  const user = {
    id: users.length + 1,
    name,
    email,
    password: hashed,
    stamp_balance: 0
  };

  users.push(user);

  return {
    token: generateToken(user),
    user
  };
};

exports.login = async ({ email, password }) => {
  const user = users.find(u => u.email === email);
  if (!user) throw new Error('User not found');

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error('Invalid password');

  return {
    token: generateToken(user),
    user
  };
};
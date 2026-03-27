// src/controllers/auth.controller.js
const authService = require('../services/auth.service');

exports.signup = async (req, res, next) => {
  try {
    const result = await authService.signup(req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const result = await authService.login(req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
};
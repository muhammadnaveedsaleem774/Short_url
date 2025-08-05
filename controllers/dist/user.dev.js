"use strict";

var User = require('../models/user');

var _require = require('uuid'),
    uuidv4 = _require.v4;

var _require2 = require("../service/auth"),
    setUser = _require2.setUser;

function handleUserSignup(req, res) {
  var _req$body, name, email, password;

  return regeneratorRuntime.async(function handleUserSignup$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _req$body = req.body, name = _req$body.name, email = _req$body.email, password = _req$body.password;
          _context.next = 3;
          return regeneratorRuntime.awrap(User.create({
            name: name,
            email: email,
            password: password
          }));

        case 3:
          return _context.abrupt("return", res.redirect('/'));

        case 4:
        case "end":
          return _context.stop();
      }
    }
  });
}

function handleUserLogin(req, res) {
  var _req$body2, email, password, user, sessionId;

  return regeneratorRuntime.async(function handleUserLogin$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          _req$body2 = req.body, email = _req$body2.email, password = _req$body2.password;
          _context2.next = 3;
          return regeneratorRuntime.awrap(User.findOne({
            email: email,
            password: password
          }));

        case 3:
          user = _context2.sent;

          if (user) {
            _context2.next = 6;
            break;
          }

          return _context2.abrupt("return", res.render("login", {
            error: "Invalid username or Password"
          }));

        case 6:
          sessionId = uuidv4();
          setUser(sessionId, user);
          res.cookie("uid", sessionId);
          return _context2.abrupt("return", res.redirect('/'));

        case 10:
        case "end":
          return _context2.stop();
      }
    }
  });
}

module.exports = {
  handleUserSignup: handleUserSignup,
  handleUserLogin: handleUserLogin
};
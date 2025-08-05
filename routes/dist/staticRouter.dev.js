"use strict";

var express = require('express');

var URL = require('../models/url');

var router = express.Router();
router.get('/', function _callee(req, res) {
  var allURLS;
  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          if (req.user) {
            _context.next = 2;
            break;
          }

          return _context.abrupt("return", res.redirect("/login"));

        case 2:
          _context.next = 4;
          return regeneratorRuntime.awrap(URL.find({
            createdBy: req.user._id
          }));

        case 4:
          allURLS = _context.sent;
          return _context.abrupt("return", res.render('home', {
            urls: allURLS
          }));

        case 6:
        case "end":
          return _context.stop();
      }
    }
  });
});
router.get("/signup", function (req, res) {
  return res.render("signup");
});
router.get("/login", function (req, res) {
  return res.render("login");
});
module.exports = router;
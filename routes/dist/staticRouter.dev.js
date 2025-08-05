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
          _context.next = 2;
          return regeneratorRuntime.awrap(URL.find({}));

        case 2:
          allURLS = _context.sent;
          return _context.abrupt("return", res.render('home', {
            urls: allURLS
          }));

        case 4:
        case "end":
          return _context.stop();
      }
    }
  });
});
module.exports = router;
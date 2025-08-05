"use strict";

var _require = require('nanoid'),
    nanoid = _require.nanoid;

var URL = require('../models/url');

function handleGenerateShortUrl(req, res) {
  var body, shortID;
  return regeneratorRuntime.async(function handleGenerateShortUrl$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          body = req.body;

          if (body.url) {
            _context.next = 3;
            break;
          }

          return _context.abrupt("return", res.status(400).json({
            error: "url required"
          }));

        case 3:
          shortID = nanoid(8);
          _context.next = 6;
          return regeneratorRuntime.awrap(URL.create({
            shortId: shortID,
            redirectId: body.url,
            visitHistory: [],
            createdBy: req.user._id
          }));

        case 6:
          return _context.abrupt("return", res.render("home", {
            id: shortID
          }));

        case 7:
        case "end":
          return _context.stop();
      }
    }
  });
}

module.exports = {
  handleGenerateShortUrl: handleGenerateShortUrl
};
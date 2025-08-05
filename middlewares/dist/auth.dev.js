"use strict";

var _require = require("../service/auth"),
    getUser = _require.getUser;

function restrictToLoggedInUserOnly(req, res, next) {
  var userUid, user;
  return regeneratorRuntime.async(function restrictToLoggedInUserOnly$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          userUid = req.cookies.uid;

          if (userUid) {
            _context.next = 3;
            break;
          }

          return _context.abrupt("return", res.redirect("/login"));

        case 3:
          user = getUser(userUid);

          if (user) {
            _context.next = 6;
            break;
          }

          return _context.abrupt("return", res.redirect("/login"));

        case 6:
          req.user = user;
          next();

        case 8:
        case "end":
          return _context.stop();
      }
    }
  });
}

module.exports = {
  restrictToLoggedInUserOnly: restrictToLoggedInUserOnly
};
"use strict";

var express = require('express');

var path = require("path");

var _require = require('./middlewares/auth'),
    restrictToLoggedInUserOnly = _require.restrictToLoggedInUserOnly,
    checkAuth = _require.checkAuth;

var cookieParser = require("cookie-parser");

var staticRoute = require('./routes/staticRouter');

var urlRoute = require('./routes/url');

var userRoute = require("./routes/user");

var _require2 = require('./connect'),
    connectToMongoDb = _require2.connectToMongoDb;

var URL = require('./models/url');

var app = express();
var PORT = 8001;
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));
app.get('/test', function _callee(req, res) {
  var allUrls;
  return regeneratorRuntime.async(function _callee$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.next = 2;
          return regeneratorRuntime.awrap(URL.find({}));

        case 2:
          allUrls = _context.sent;
          return _context.abrupt("return", res.render('home', {
            urls: allUrls
          }));

        case 4:
        case "end":
          return _context.stop();
      }
    }
  });
});
connectToMongoDb('mongodb://localhost:27017/short-url').then(function () {
  return console.log("Mongodb connected");
});
app.use('/', checkAuth, staticRoute);
app.use(express.json());
app.use(express.urlencoded({
  extended: false
}));
app.use(cookieParser());
app.use("/url", restrictToLoggedInUserOnly, urlRoute);
app.use("/user", userRoute);
app.get("/:shortId", function _callee2(req, res) {
  var shortId, enrtry;
  return regeneratorRuntime.async(function _callee2$(_context2) {
    while (1) {
      switch (_context2.prev = _context2.next) {
        case 0:
          shortId = req.params.shortId;
          _context2.next = 3;
          return regeneratorRuntime.awrap(URL.findOneAndUpdate({
            shortId: shortId
          }, {
            $push: {
              visitHistory: {
                timestamps: Date.now()
              }
            }
          }));

        case 3:
          enrtry = _context2.sent;

          if (enrtry) {
            _context2.next = 6;
            break;
          }

          return _context2.abrupt("return", res.status(404).send("Short URL not found"));

        case 6:
          res.redirect(enrtry.redirectId);

        case 7:
        case "end":
          return _context2.stop();
      }
    }
  });
});
app.listen(PORT, function () {
  return console.log("The server run on http://localhost:".concat(PORT));
});
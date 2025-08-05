"use strict";

var mongoose = require('mongoose');

var urlSchema = new mongoose.Schema({
  shortId: {
    type: String,
    required: true,
    unique: true
  },
  redirectId: {
    type: String,
    required: true
  },
  visitHistory: [{
    timestamps: {
      type: Number
    }
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'users'
  }
}, {
  timestamps: true
});
var URL = mongoose.model('url', urlSchema);
module.exports = URL;
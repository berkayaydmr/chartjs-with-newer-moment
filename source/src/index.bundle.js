'use strict';

// Bundle-only locale registration; keep the upstream English default.
var moment = require('moment');
require('moment/locale/tr');
moment.locale('en');
module.exports = require('./index');

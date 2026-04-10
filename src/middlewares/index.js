"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MiddleWares = void 0;
const access_1 = require("./access");
const appRole_1 = require("./appRole");
const cros_1 = require("./cros");
const logger_1 = require("./logger");
const validate_1 = require("./validate");
exports.MiddleWares = {
    useAuthorization: access_1.useAuthorization,
    allowAppRoles: appRole_1.allowAppRoles,
    loggerMidleWare: logger_1.loggerMidleWare,
    corsOrigin: cros_1.corsOrigin,
    validate: validate_1.validate
};

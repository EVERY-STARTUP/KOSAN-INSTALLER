"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppLogController = void 0;
const createAppLog_1 = require("./createAppLog");
const findAllAppLogs_1 = require("./findAllAppLogs");
exports.AppLogController = {
    create: createAppLog_1.createAppLog,
    findAll: findAllAppLogs_1.findAllAppLogs
};

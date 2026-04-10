"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeaseController = void 0;
const create_1 = require("./create");
const findAll_1 = require("./findAll");
const findDetail_1 = require("./findDetail");
const remove_1 = require("./remove");
const update_1 = require("./update");
exports.LeaseController = {
    findAll: findAll_1.findAllLease,
    findDetail: findDetail_1.findDetailLease,
    create: create_1.createLease,
    update: update_1.updateLease,
    remove: remove_1.removeLease
};

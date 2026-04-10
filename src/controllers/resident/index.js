"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResidentController = void 0;
const create_1 = require("./create");
const findAll_1 = require("./findAll");
const findDetail_1 = require("./findDetail");
const remove_1 = require("./remove");
const update_1 = require("./update");
exports.ResidentController = {
    findAll: findAll_1.findAllResident,
    findDetail: findDetail_1.findDetailResident,
    create: create_1.createResident,
    update: update_1.updateResident,
    remove: remove_1.removeResident
};

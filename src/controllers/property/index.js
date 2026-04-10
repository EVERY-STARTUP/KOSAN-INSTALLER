"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PropertyController = void 0;
const create_1 = require("./create");
const findAll_1 = require("./findAll");
const findDetail_1 = require("./findDetail");
const remove_1 = require("./remove");
const update_1 = require("./update");
exports.PropertyController = {
    findAll: findAll_1.findAllProperty,
    findDetail: findDetail_1.findDetailProperty,
    create: create_1.createProperty,
    update: update_1.updateProperty,
    remove: remove_1.removeProperty
};

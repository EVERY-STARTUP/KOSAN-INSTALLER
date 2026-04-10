"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoomController = void 0;
const create_1 = require("./create");
const findAll_1 = require("./findAll");
const findDetail_1 = require("./findDetail");
const remove_1 = require("./remove");
const update_1 = require("./update");
exports.RoomController = {
    findAll: findAll_1.findAllRoom,
    findDetail: findDetail_1.findDetailRoom,
    create: create_1.createRoom,
    update: update_1.updateRoom,
    remove: remove_1.removeRoom
};

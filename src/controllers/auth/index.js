"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const updatePassword_1 = require("./updatePassword");
const userLogin_1 = require("./userLogin");
const userRegister_1 = require("./userRegister");
exports.authController = {
    updatePassword: updatePassword_1.updatePassword,
    userLogin: userLogin_1.userLogin,
    userRegister: userRegister_1.userRegister
};

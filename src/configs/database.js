"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sequelizeInit = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const sequelize_1 = require("sequelize");
const appConfig_1 = require("./appConfig");
dotenv_1.default.config();
const dataBaseConfig = appConfig_1.appConfigs.dataBase.development;
exports.sequelizeInit = new sequelize_1.Sequelize(dataBaseConfig);

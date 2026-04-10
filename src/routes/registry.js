"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const AuthRouter_1 = __importDefault(require("./AuthRouter"));
const HelthRouter_1 = __importDefault(require("./HelthRouter"));
const MyProfileRouter_1 = __importDefault(require("./MyProfileRouter"));
const OtpRouter_1 = __importDefault(require("./OtpRouter"));
const AppLogRouter_1 = __importDefault(require("./AppLogRouter"));
const StatsRouter_1 = __importDefault(require("./StatsRouter"));
const LeaseRouter_1 = __importDefault(require("./LeaseRouter"));
const PropertyRouter_1 = __importDefault(require("./PropertyRouter"));
const ResidentRouter_1 = __importDefault(require("./ResidentRouter"));
const RoomRouter_1 = __importDefault(require("./RoomRouter"));
const RoutesRegistry = {
    AppLogRoute: AppLogRouter_1.default,
    AuthRoute: AuthRouter_1.default,
    HealthRoute: HelthRouter_1.default,
    MyProfileRoute: MyProfileRouter_1.default,
    OtpRoute: OtpRouter_1.default,
    StatsRoute: StatsRouter_1.default,
    LeaseRoute: LeaseRouter_1.default,
    PropertyRoute: PropertyRouter_1.default,
    ResidentRoute: ResidentRouter_1.default,
    RoomRoute: RoomRouter_1.default
};
exports.default = RoutesRegistry;

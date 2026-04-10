"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const path_1 = __importDefault(require("path"));
const express_1 = require("express");
const express_2 = __importDefault(require("express"));
const http_status_codes_1 = require("http-status-codes");
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const registry_1 = __importDefault(require("./registry"));
const logger_1 = __importDefault(require("../utilities/logger"));
const response_1 = require("../utilities/response");
const swagger_1 = __importDefault(require("../configs/swagger"));
const routers = (0, express_1.Router)();
const swaggerUiPluginDir = path_1.default.join(process.cwd(), 'resources', 'swagger-ui');
routers.use('/api/v1/docs-static', express_2.default.static(swaggerUiPluginDir));
routers.use('/api/v1/', registry_1.default.HealthRoute);
routers.use('/api/v1/logs', registry_1.default.AppLogRoute);
routers.use('/api/v1/leases', registry_1.default.LeaseRoute);
routers.use('/api/v1/properties', registry_1.default.PropertyRoute);
routers.use('/api/v1/residents', registry_1.default.ResidentRoute);
routers.use('/api/v1/rooms', registry_1.default.RoomRoute);
routers.use('/api/v1/auth', registry_1.default.AuthRoute);
routers.use('/api/v1/my-profiles', registry_1.default.MyProfileRoute);
routers.use('/api/v1/otp', registry_1.default.OtpRoute);
routers.use('/api/v1/stats', registry_1.default.StatsRoute);
routers.use('/api/v1/docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.default, {
    customJs: '/api/v1/docs-static/swagger-qr-preview.js'
}));
routers.use((req, res) => {
    const message = `Route not found!`;
    logger_1.default.warn(message);
    const response = response_1.ResponseData.error({ message });
    return res.status(http_status_codes_1.StatusCodes.NOT_FOUND).json(response);
});
exports.default = routers;

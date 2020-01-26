"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const server_app_1 = require("./server-app");
const server_api_1 = require("./server-api");
const server_web_socket_1 = require("./server-web-socket");
const status_service_1 = require("../api/status/status.service");
const user_service_1 = require("../api/user/user.service");
const system_tray_service_1 = require("../api/system-tray/system-tray.service");
const logger_1 = require("../common/logger");
class Server {
    constructor() {
        this.serverAPP = new server_app_1.ServerAPP();
        this.serverAPI = new server_api_1.ServerAPI();
        this.serverWebSocket = new server_web_socket_1.ServerWebSocket();
    }
    bootstrap() {
        return __awaiter(this, void 0, void 0, function* () {
            system_tray_service_1.SystemTrayService.instance.createTrayIcon();
            this.createLoggedUsersRoutine();
            this.createStatusRoutine();
            yield this.serverAPP.bootstrap();
            logger_1.logger.info("Server APP is listening on ", this.serverAPP.application.address());
            yield this.serverAPI.bootstrap();
            logger_1.logger.info("Server API is listening on ", this.serverAPI.application.address());
            yield this.serverWebSocket.bootstrap();
            logger_1.logger.info("Server WEB-Socket is listening on ", this.serverWebSocket.application.address());
        });
    }
    createStatusRoutine() {
        logger_1.logger.info("Creating routine to notify status of service.");
        this.intervalStatus = setInterval(() => {
            status_service_1.StatusService.insance.notifyStatus();
        }, 200);
    }
    createLoggedUsersRoutine() {
        logger_1.logger.info("Creating routine to verify logged users.");
        this.intervalUser = setInterval(() => {
            user_service_1.UserService.instance.verifyLoggedUsers();
        }, 60000);
    }
    clearRoutines() {
        logger_1.logger.info("Cleanning Routines.");
        clearInterval(this.intervalStatus);
        clearInterval(this.intervalUser);
    }
    shutDown() {
        return this.serverAPI.shutDown().then(() => {
            logger_1.logger.info("Server API is offline");
            return this.serverAPP.shutDown().then(() => {
                logger_1.logger.info("Server APP is offline");
                return this.serverWebSocket.shutDown().then(() => {
                    this.clearRoutines();
                    logger_1.logger.info("Server WebSocket is offline");
                });
            });
        });
    }
}
exports.Server = Server;
//# sourceMappingURL=server.js.map
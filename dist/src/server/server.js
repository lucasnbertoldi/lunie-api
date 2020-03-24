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
const serial_service_1 = require("../api/serial/serial.service");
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
            this.createSerialRoutine();
            yield this.serverAPP.bootstrap();
            logger_1.logger.info("Server APP is listening on ", this.serverAPP.application.address());
            yield this.serverAPI.bootstrap();
            logger_1.logger.info("Server API is listening on ", this.serverAPI.application.address());
            yield this.serverWebSocket.bootstrap();
            logger_1.logger.info("Server WEB-Socket is listening on ", this.serverWebSocket.application.address());
        });
    }
    createSerialRoutine() {
        logger_1.logger.info("Creating routine to verify the serial port.");
        this.intervalSerial = setInterval(() => {
            if (serial_service_1.SerialService.instance.getStatus().status == serial_service_1.SerialService.STATUS_NOT_CONNECTED) {
                logger_1.logger.warn("Serial port is not connected. Trying to connect.");
                serial_service_1.SerialService.instance.connect().subscribe((port) => {
                    logger_1.logger.info("Serial connected on port ", port.path);
                }, error => {
                    logger_1.logger.error(error);
                });
            }
        }, 5000);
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
        clearInterval(this.intervalSerial);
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
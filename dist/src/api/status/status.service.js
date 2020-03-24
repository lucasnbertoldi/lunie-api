"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const status_model_1 = require("./status.model");
const server_web_socket_service_1 = require("../../server/server-web-socket.service");
const sound_service_1 = require("../sound/sound.service");
const logger_1 = require("../../common/logger");
const serial_service_1 = require("../serial/serial.service");
const tv_control_service_1 = require("../tv-control/tv-control.service");
class StatusService {
    constructor() {
        this.status = new status_model_1.Status();
        this.searching = false;
        this.EVENT_NAME = "status";
    }
    getStatus() {
        return this.status;
    }
    updateStatus() {
        if (!this.searching) {
            this.searching = true;
            sound_service_1.SoundService.instance.getVolume().then(data => {
                this.searching = false;
                this.status.volumeLevel = data;
                this.status.serialStatus = serial_service_1.SerialService.instance.getStatus();
                this.status.serialStatus.lastControlCommand = tv_control_service_1.TVControlService.instance.lastControlCommand;
                sound_service_1.SoundService.instance.getMute().then(data1 => {
                    this.status.muted = data1;
                }).catch(error => {
                    logger_1.logger.error(error);
                });
            }).catch(error => {
                this.searching = false;
                logger_1.logger.error(error);
            });
        }
    }
    notifyStatus() {
        this.updateStatus();
        server_web_socket_service_1.ServerWebSocketService.insance.sendMessage(this.getStatus(), this.EVENT_NAME);
    }
}
StatusService.insance = new StatusService();
exports.StatusService = StatusService;
//# sourceMappingURL=status.service.js.map
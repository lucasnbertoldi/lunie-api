"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const status_model_1 = require("./status.model");
const server_web_socket_service_1 = require("../../server/server-web-socket.service");
const sound_service_1 = require("../sound/sound.service");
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
                sound_service_1.SoundService.instance.getMute().then(data1 => {
                    this.status.muted = data1;
                }).catch(error => {
                    console.log(error);
                });
            }).catch(error => {
                this.searching = false;
                console.log(error);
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
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const router_1 = require("../../common/router");
const sound_service_1 = require("./sound.service");
const status_service_1 = require("../status/status.service");
const authz_handler_1 = require("../../security/authz.handler");
class SoundRouter extends router_1.WebSocketRouter {
    constructor() {
        super('sound');
    }
    appyEvents(socket) {
        socket.on(`${this.baseEventName}-volume`, (data) => authz_handler_1.authorizeWebSocket(data).then(res => {
            if (res) {
                sound_service_1.SoundService.instance.setVolume(res.volume).then(() => {
                    if (status_service_1.StatusService.insance.getStatus().muted) {
                        sound_service_1.SoundService.instance.setMute(false);
                    }
                });
            }
        }));
        socket.on(`${this.baseEventName}-mute`, (data) => authz_handler_1.authorizeWebSocket(data).then(res => {
            if (res) {
                sound_service_1.SoundService.instance.setMute(res.mute);
            }
        }));
    }
}
SoundRouter.instance = new SoundRouter();
exports.SoundRouter = SoundRouter;
//# sourceMappingURL=sound.router.js.map
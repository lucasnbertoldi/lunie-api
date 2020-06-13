"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const router_1 = require("../../common/router");
const control_service_1 = require("./control.service");
const authz_handler_1 = require("../../security/authz.handler");
class ControlRouter extends router_1.WebSocketRouter {
    constructor() {
        super('control');
    }
    appyEvents(socket) {
        socket.on(`${this.baseEventName}-command`, (data) => authz_handler_1.authorizeWebSocket(data).then(res => {
            if (res) {
                control_service_1.ControlService.instance.executeCommand(res);
            }
        }));
    }
}
ControlRouter.instance = new ControlRouter();
exports.ControlRouter = ControlRouter;
//# sourceMappingURL=control-web-socket.router.js.map
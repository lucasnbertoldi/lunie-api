"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const router_1 = require("../../common/router");
const authz_handler_1 = require("../../security/authz.handler");
const mouse_service_1 = require("./mouse.service");
class MouseRouter extends router_1.WebSocketRouter {
    constructor() {
        super('mouse');
    }
    appyEvents(socket) {
        socket.on(`${this.baseEventName}-move`, (data) => authz_handler_1.authorizeWebSocket(data).then(res => {
            if (res) {
                mouse_service_1.MouseService.instance.moveMouse(res.x, res.y);
            }
        }));
        socket.on(`${this.baseEventName}-left-click`, (data) => authz_handler_1.authorizeWebSocket(data).then(res => {
            if (res) {
                mouse_service_1.MouseService.instance.leftCkick();
            }
        }));
        socket.on(`${this.baseEventName}-right-click`, (data) => authz_handler_1.authorizeWebSocket(data).then(res => {
            if (res) {
                mouse_service_1.MouseService.instance.rightCkick();
            }
        }));
        socket.on(`${this.baseEventName}-scroll-x`, (data) => authz_handler_1.authorizeWebSocket(data).then(res => {
            if (res) {
                mouse_service_1.MouseService.instance.scrollX(res);
            }
        }));
        socket.on(`${this.baseEventName}-scroll-y`, (data) => authz_handler_1.authorizeWebSocket(data).then(res => {
            if (res) {
                mouse_service_1.MouseService.instance.scrollY(res);
            }
        }));
    }
}
MouseRouter.instance = new MouseRouter();
exports.MouseRouter = MouseRouter;
//# sourceMappingURL=mouse.router.js.map
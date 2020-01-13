"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const router_1 = require("../../common/router");
const authz_handler_1 = require("../../security/authz.handler");
const keyboard_service_1 = require("./keyboard.service");
class KeyboardRouter extends router_1.WebSocketRouter {
    constructor() {
        super('keyboard');
    }
    appyEvents(socket) {
        socket.on(`${this.baseEventName}-key`, (data) => authz_handler_1.authorizeWebSocket(data).then(res => {
            if (res) {
                keyboard_service_1.KeyboardService.instance.keyTap(res.key);
            }
        }));
        socket.on(`${this.baseEventName}-text`, (data) => authz_handler_1.authorizeWebSocket(data).then(res => {
            if (res) {
                keyboard_service_1.KeyboardService.instance.typeText(res.text);
            }
        }));
        socket.on(`${this.baseEventName}-select-all`, (data) => authz_handler_1.authorizeWebSocket(data).then(res => {
            if (res) {
                keyboard_service_1.KeyboardService.instance.selectAll();
            }
        }));
        socket.on(`${this.baseEventName}-change-window`, (data) => authz_handler_1.authorizeWebSocket(data).then(res => {
            if (res) {
                keyboard_service_1.KeyboardService.instance.changeWindow();
            }
        }));
    }
}
KeyboardRouter.instance = new KeyboardRouter();
exports.KeyboardRouter = KeyboardRouter;
//# sourceMappingURL=keyboard.router.js.map
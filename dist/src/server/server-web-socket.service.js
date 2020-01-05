"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const main_1 = require("../../main");
const user_service_1 = require("../api/user/user.service");
class ServerWebSocketService {
    constructor() {
    }
    sendMessage(object, event) {
        for (let socket of main_1.SERVER.serverWebSocket.conectionList) {
            if (user_service_1.UserService.instance.isLogged(socket)) {
                socket.emit(event, object);
            }
        }
    }
}
ServerWebSocketService.insance = new ServerWebSocketService();
exports.ServerWebSocketService = ServerWebSocketService;
//# sourceMappingURL=server-web-socket.service.js.map
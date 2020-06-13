"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const router_1 = require("../../common/router");
const authz_handler_1 = require("../../security/authz.handler");
const user_service_1 = require("./user.service");
class UserWebSocket extends router_1.WebSocketRouter {
    constructor() {
        super("user");
    }
    appyEvents(socket) {
        socket.on(`${this.baseEventName}-update-token`, (data) => authz_handler_1.authorizeWebSocket(data).then(res => {
            if (res) {
                let user = user_service_1.UserService.instance.getLoggedUserByToken(res.token);
                user_service_1.UserService.instance.setSocketOnLoggedUser(user.user.login, socket);
            }
        }));
    }
}
UserWebSocket.instance = new UserWebSocket();
exports.UserWebSocket = UserWebSocket;
//# sourceMappingURL=user-web-socket.router.js.map
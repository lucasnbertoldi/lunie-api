"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const router_1 = require("../../common/router");
const authz_handler_1 = require("../../security/authz.handler");
const automation_service_1 = require("./automation.service");
class AutomationRouter extends router_1.WebSocketRouter {
    constructor() {
        super('automation');
    }
    appyEvents(socket) {
        socket.on(`${this.baseEventName}-change-light`, (data) => authz_handler_1.authorizeWebSocket(data).then(res => {
            if (res) {
                automation_service_1.AutomationService.instance.changeLight();
            }
        }));
    }
}
AutomationRouter.instance = new AutomationRouter();
exports.AutomationRouter = AutomationRouter;
//# sourceMappingURL=automation.router.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const router_1 = require("../../common/router");
const status_service_1 = require("./status.service");
class StatusRouter extends router_1.WebSocketRouter {
    constructor() {
        super(status_service_1.StatusService.insance.EVENT_NAME);
    }
    appyEvents(socket) {
    }
}
StatusRouter.instance = new StatusRouter();
exports.StatusRouter = StatusRouter;
//# sourceMappingURL=status.router.js.map
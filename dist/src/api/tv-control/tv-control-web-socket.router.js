"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const router_1 = require("../../common/router");
class TVControlRouter extends router_1.WebSocketRouter {
    constructor() {
        super('tv-control');
    }
    appyEvents(socket) {
    }
}
TVControlRouter.instance = new TVControlRouter();
exports.TVControlRouter = TVControlRouter;
//# sourceMappingURL=tv-control-web-socket.router.js.map
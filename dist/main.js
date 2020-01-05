"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const server_1 = require("./src/server/server");
const status_service_1 = require("./src/api/status/status.service");
const user_service_1 = require("./src/api/user/user.service");
exports.SERVER = new server_1.Server();
exports.SERVER.bootstrap().catch(error => {
    console.error(error);
    process.exit(1);
});
const intervalStatus = setInterval(() => {
    status_service_1.StatusService.insance.notifyStatus();
}, 200);
const intervalUser = setInterval(() => {
    user_service_1.UserService.instance.verifyLoggedUsers();
}, 60000);
//# sourceMappingURL=main.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const server_1 = require("./src/server/server");
exports.SERVER = new server_1.Server();
exports.SERVER.bootstrap().catch(error => {
    console.error(error);
    process.exit(1);
});
//# sourceMappingURL=main.js.map
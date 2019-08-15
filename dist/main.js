"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const server_1 = require("./src/server/server");
const server = new server_1.Server();
server.bootstrap().catch(error => {
    console.error(error);
    process.exit(1);
});
//# sourceMappingURL=main.js.map
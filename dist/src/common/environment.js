"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.environment = {
    address: "http://localhost:",
    path: process.env.LUNIE_PATH || '/home/lucas/Lunie/lunie-api/',
    serverApi: { port: process.env.SERVER_API_PORT || 3000 },
    publicApp: process.env.PUBLIC_APP || 'public',
    serverWebSocket: { port: process.env.SERVER_WEB_SOCKET_PORT || 3001 },
    serverApp: { port: process.env.SERVER_APP_PORT || 3002 },
    fileConfig: process.env.CONFIG_FILE || 'config/config.json',
    security: {
        saltRounds: process.env.SALT_ROUNDS || 10,
        masterUserLogin: process.env.MASTER_USER_LOGIN || 'lunie',
        apiSecret: process.env.API_SECRET || "sO&rH2tRwj5L"
    },
    log: {
        level: process.env.LOG_LEVEL || "debug",
        name: "lunie-api"
    }
};
//# sourceMappingURL=environment.js.map
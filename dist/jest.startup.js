"use strict";
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
    result["default"] = mod;
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
require("jest");
const jestCli = __importStar(require("jest-cli"));
const server_1 = require("./src/server/server");
const environment_1 = require("./src/common/environment");
let server;
let serverAPPPort = global.serverAPPPort;
let serverAPIPort = global.serverAPIPort;
let address = global.address;
const beforeAllTests = () => {
    environment_1.environment.serverApi.port = 3001;
    environment_1.environment.serverApp.port = 3002;
    server = new server_1.Server();
    return server.bootstrap();
};
const afterAllTests = () => {
    server.shutDown();
};
beforeAllTests()
    .then(() => jestCli.run())
    .then(() => afterAllTests())
    .catch(error => {
    console.error(error);
    process.exit(1);
});
//# sourceMappingURL=jest.startup.js.map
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
const environment_1 = require("./src/common/environment");
const global_1 = require("./src/test/global");
const fs = __importStar(require("fs"));
const server_1 = require("./src/server/server");
let server;
const beforeAllTests = () => {
    environment_1.environment.serverApi.port = global_1.getGlobalVariable("serverAPIPort");
    environment_1.environment.serverApp.port = global_1.getGlobalVariable("serverAPPPort");
    environment_1.environment.fileConfig = global_1.getGlobalVariable("fileConfig");
    try {
        fs.unlinkSync(environment_1.environment.fileConfig);
    }
    catch (err) {
    }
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
import "jest"
import * as jestCli from "jest-cli";
import { Server } from "./src/server/server";
import { environment } from "./src/common/environment";
import { getGlobalVariable } from "./src/test/global";

let server: Server;

const beforeAllTests = () => {
    environment.serverApi.port = getGlobalVariable("serverAPIPort");
    environment.serverApp.port = getGlobalVariable("serverAPPPort");
    server = new Server();
    return server.bootstrap();
}

const afterAllTests = () => {
    server.shutDown();
}

beforeAllTests()
    .then(() => jestCli.run())
    .then(() => afterAllTests())
    .catch(error => {
        console.error(error);
        process.exit(1);
    });



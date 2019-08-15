import "jest"
import * as jestCli from "jest-cli";
import { Server } from "./src/server/server";
import { environment } from "./src/common/environment";

let server: Server;
let serverAPPPort: number = (<any>global).serverAPPPort;
let serverAPIPort: number = (<any>global).serverAPIPort;
let address: number = (<any>global).address;
const beforeAllTests = () => {
    environment.serverApi.port = 3001;
    environment.serverApp.port = 3002;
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
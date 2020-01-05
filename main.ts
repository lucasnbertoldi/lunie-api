import { Server } from "./src/server/server";
import { StatusService } from "./src/api/status/status.service";
import { UserService } from "./src/api/user/user.service";

export const SERVER: Server = new Server();

SERVER.bootstrap().catch(error => {
    console.error(error);
    process.exit(1);
});

const intervalStatus: NodeJS.Timeout = setInterval(() => {
    StatusService.insance.notifyStatus();
}, 200);

const intervalUser: NodeJS.Timeout = setInterval(() => {
    UserService.instance.verifyLoggedUsers();
}, 60000);
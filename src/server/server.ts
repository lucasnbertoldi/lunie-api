import { ServerAPP } from "./server-app";
import { ServerAPI } from "./server-api";
import { ServerWebSocket } from "./server-web-socket";
import { StatusService } from "../api/status/status.service";
import { UserService } from "../api/user/user.service";
import { SystemTrayService } from "../api/system-tray/system-tray.service";
import { ConfigService } from "../api/config/config.service";
import { logger } from "../common/logger";

export class Server {

    constructor() {

    }

    serverAPP: ServerAPP = new ServerAPP();
    serverAPI: ServerAPI = new ServerAPI();
    serverWebSocket: ServerWebSocket = new ServerWebSocket();

    intervalStatus: NodeJS.Timeout;
    intervalUser: NodeJS.Timeout;

    async bootstrap(): Promise<void> {
        SystemTrayService.instance.createTrayIcon();
        this.createLoggedUsersRoutine();
        this.createStatusRoutine();
        await this.serverAPP.bootstrap();
        logger.info("Server APP is listening on ", this.serverAPP.application.address());
        await this.serverAPI.bootstrap();
        logger.info("Server API is listening on ", this.serverAPI.application.address());
        await this.serverWebSocket.bootstrap();
        logger.info("Server WEB-Socket is listening on ", this.serverWebSocket.application.address());
    }

    createStatusRoutine(): void {
        logger.info("Creating routine to notify status of service.");
        this.intervalStatus = setInterval(() => {
            StatusService.insance.notifyStatus();
        }, 200);
    }

    createLoggedUsersRoutine(): void {
        logger.info("Creating routine to verify logged users.");
        this.intervalUser = setInterval(() => {
            UserService.instance.verifyLoggedUsers();
        }, 60000);
    }

    clearRoutines(): void {
        logger.info("Cleanning Routines."); 
        clearInterval(this.intervalStatus);
        clearInterval(this.intervalUser);
    }

    shutDown(): Promise<void> {
        return this.serverAPI.shutDown().then(() => {
            logger.info("Server API is offline");
            return this.serverAPP.shutDown().then(() => {
                logger.info("Server APP is offline");
                return this.serverWebSocket.shutDown().then(() => {
                    this.clearRoutines();
                    logger.info("Server WebSocket is offline");
                });
            });
        });
    }
}






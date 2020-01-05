import { ServerAPP } from "./server-app";
import { ServerAPI } from "./server-api";
import { ServerWebSocket } from "./server-web-socket";

export class Server {

    constructor() {

    }

    serverAPP: ServerAPP = new ServerAPP();
    serverAPI: ServerAPI = new ServerAPI();
    serverWebSocket: ServerWebSocket = new ServerWebSocket();

    async bootstrap(): Promise<void> {
        await this.serverAPP.bootstrap();
        console.log("Server APP is listening on ", this.serverAPP.application.address());
        await this.serverAPI.bootstrap();
        console.log("Server API is listening on ", this.serverAPI.application.address());
        await this.serverWebSocket.bootstrap();
        console.log("Server WEB-Socket is listening on ", this.serverWebSocket.application.address());
    }

    shutDown(): Promise<void> {
        return this.serverAPI.shutDown().then(() => {
            console.log("Server API is offline");
            return this.serverAPP.shutDown().then(() => {
                console.log("Server APP is offline");
                return this.serverWebSocket.shutDown().then(() => {
                    console.log("Server WebSocket is offline");
                });
            });
        });
    }
}






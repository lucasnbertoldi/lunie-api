import { ServerAPP } from "./server-app";
import { ServerAPI } from "./server-api";

export class Server {
    serverAPP: ServerAPP = new ServerAPP();
    serverAPI: ServerAPI = new ServerAPI();

    async bootstrap(): Promise<void> {
        await this.serverAPP.bootstrap();
        console.log("Server APP is listening on ", this.serverAPP.application.address());
        await this.serverAPI.bootstrap();
        console.log("Server API is listening on ", this.serverAPI.application.address());
    }

    shutDown(): Promise<void> {
        return this.serverAPI.shutDown().then(() => {
            console.log("Server API is offline");
            return this.serverAPP.shutDown().then(() => {
                console.log("Server APP is offline");
            });
        });
    }
}






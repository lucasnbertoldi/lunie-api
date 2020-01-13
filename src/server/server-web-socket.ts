import { Server, createServer } from "restify";
import { environment } from "../common/environment";
import SocketIO from "socket.io";
import { SoundService } from "../api/sound/sound.service";
import { Status } from "../api/status/status.model";
import { StatusService } from "../api/status/status.service";
import { SoundRouter } from "../api/sound/sound.router";
import { UserService } from "../api/user/user.service";
import { MouseRouter } from "../api/mouse/mouse.router";
import { KeyboardRouter } from "../api/keyboard/keyboard.router";

export class ServerWebSocket {

    application: Server;
    webSocket: SocketIO.Server;

    conectionList: SocketIO.Socket[] = [];

    private initServer(): Promise<void> { 
        return new Promise((resolve, reject) => {
            try {
                this.application = createServer();
                this.webSocket = SocketIO.listen(this.application.server);
                this.webSocket.sockets.on('connection', (socket) => {
                    this.conectionList.push(socket);
                    SoundRouter.instance.appyEvents(socket);
                    MouseRouter.instance.appyEvents(socket);
                    KeyboardRouter.instance.appyEvents(socket);
                    socket.on('login', (data) => {
                        UserService.instance.setSocketOnLoggedUser(data.login, socket);
                    });
                    socket.on('disconnect', () => {
                        this.conectionList.splice(this.conectionList.indexOf(socket), 1);
                    });
                });
                this.application.listen(environment.serverWebSocket.port, () => {
                    resolve();
                });
            } catch (error) {
                reject(error);
            }
        });
    }

    bootstrap(): Promise<void> {
        return this.initServer();
    }

    shutDown(): Promise<void> {
        return new Promise((resolve, reject) => {
            if (this.application) {
                try {
                    this.application.close(() => {
                        resolve();
                    });
                } catch (error) {
                    reject(error);
                }
            } else {
                resolve();
            }
        });
    }
}
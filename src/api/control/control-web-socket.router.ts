import { WebSocketRouter } from "../../common/router";
import { ControlService } from "./control.service";
import { authorizeWebSocket } from "../../security/authz.handler";

export class ControlRouter extends WebSocketRouter {

    public static instance: ControlRouter = new ControlRouter();

    private constructor() {
        super('control');
    }

    appyEvents(socket: SocketIO.Socket) {
        socket.on(`${this.baseEventName}-command`, (data) => authorizeWebSocket(data).then(res => {
            if (res) {
                ControlService.instance.executeCommand(res);
            }
        }));
    }
}
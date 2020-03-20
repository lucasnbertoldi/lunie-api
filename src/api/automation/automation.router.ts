import { WebSocketRouter } from "../../common/router";
import { authorizeWebSocket } from "../../security/authz.handler";
import { AutomationService } from "./automation.service";

export class AutomationRouter extends WebSocketRouter{
public static instance: AutomationRouter = new AutomationRouter();

    private constructor() {
        super('automation');
    }

    appyEvents(socket: SocketIO.Socket) {
        socket.on(`${this.baseEventName}-change-light`, (data) => authorizeWebSocket(data).then(res => {
            if (res) {
                AutomationService.instance.changeLight();
            }
        }));
    }
}
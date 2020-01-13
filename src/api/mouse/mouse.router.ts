import { WebSocketRouter } from "../../common/router";
import { authorizeWebSocket } from "../../security/authz.handler";
import { MouseService } from "./mouse.service";

export class MouseRouter extends WebSocketRouter {

    public static readonly instance: MouseRouter = new MouseRouter();

    private constructor() {
        super('mouse');
    }

    appyEvents(socket: SocketIO.Socket) {
        socket.on(`${this.baseEventName}-move`, (data) => authorizeWebSocket(data).then(res => {
            if (res) {
                MouseService.instance.moveMouse(res.x, res.y);
            }
        }));
        socket.on(`${this.baseEventName}-left-click`, (data) => authorizeWebSocket(data).then(res => {
            if (res) {
                MouseService.instance.leftCkick();
            }
        }));
        socket.on(`${this.baseEventName}-right-click`, (data) => authorizeWebSocket(data).then(res => {
            if (res) {
                MouseService.instance.rightCkick();
            }
        }));
        socket.on(`${this.baseEventName}-scroll-x`, (data) => authorizeWebSocket(data).then(res => {
            if (res) {
                MouseService.instance.scrollX(res);
            }
        }));
        socket.on(`${this.baseEventName}-scroll-y`, (data) => authorizeWebSocket(data).then(res => {
            if (res) {
                MouseService.instance.scrollY(res);
            }
        }));
    }

}
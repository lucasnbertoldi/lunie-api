import { WebSocketRouter } from "../../common/router";
import { authorizeWebSocket } from "../../security/authz.handler";
import { KeyboardService } from "./keyboard.service";



export class KeyboardRouter extends WebSocketRouter {

    public static readonly instance: KeyboardRouter = new KeyboardRouter();

    private constructor() {
        super('keyboard')
    }

    appyEvents(socket: SocketIO.Socket) {
        socket.on(`${this.baseEventName}-key`, (data) => authorizeWebSocket(data).then(res => {
            if (res) {
                KeyboardService.instance.keyTap(res.key);
            }
        }));
        socket.on(`${this.baseEventName}-text`, (data) => authorizeWebSocket(data).then(res => {
            if (res) {
                KeyboardService.instance.typeText(res.text);
            }
        }));
        socket.on(`${this.baseEventName}-select-all`, (data) => authorizeWebSocket(data).then(res => {
            if (res) {
                KeyboardService.instance.selectAll();
            }
        }));
        socket.on(`${this.baseEventName}-change-window`, (data) => authorizeWebSocket(data).then(res => {
            if (res) {
                KeyboardService.instance.changeWindow();
            }
        }));
    }
}
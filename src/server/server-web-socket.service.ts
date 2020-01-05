import { SERVER } from "../../main";
import { UserService } from "../api/user/user.service";

export class ServerWebSocketService {

    public static readonly insance: ServerWebSocketService = new ServerWebSocketService();

    private constructor() {

    }

    sendMessage<T>(object: T, event: string): void {
        for (let socket of SERVER.serverWebSocket.conectionList) {
            if (UserService.instance.isLogged(socket)) {
                socket.emit(event, object);
            }
        }
    }

}
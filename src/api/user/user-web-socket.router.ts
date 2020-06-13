import { WebSocketRouter } from "../../common/router";
import { authorizeWebSocket } from "../../security/authz.handler";
import { UserService } from "./user.service";
import { User, LoggedUser } from "./user.model";

export class UserWebSocket extends WebSocketRouter {

    public static readonly instance: UserWebSocket = new UserWebSocket();

    private constructor() {
        super("user");
    }

    appyEvents(socket: SocketIO.Socket) {
        socket.on(`${this.baseEventName}-update-token`, (data) => authorizeWebSocket(data).then(res => {
            if (res) {
                let user: LoggedUser = UserService.instance.getLoggedUserByToken(res.token);
                UserService.instance.setSocketOnLoggedUser(user.user.login, socket);
            }
        }));
    }
}
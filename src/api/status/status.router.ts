import { WebSocketRouter } from "../../common/router"
import { StatusService } from "./status.service";

export class StatusRouter extends WebSocketRouter {

    public static readonly instance: StatusRouter = new StatusRouter();

    private constructor() {
        super(StatusService.insance.EVENT_NAME);
    }

    appyEvents(socket: SocketIO.Socket) {
    }

}
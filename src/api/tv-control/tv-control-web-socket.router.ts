import { WebSocketRouter } from "../../common/router";
import { TVControlService } from "./tv-control.service"

export class TVControlRouter extends WebSocketRouter {
    public static instance: TVControlRouter = new TVControlRouter();

    private constructor() {
        super('tv-control');
    }

    appyEvents(socket: SocketIO.Socket) { 

    }
}
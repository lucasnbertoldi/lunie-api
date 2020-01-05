import * as restify from "restify"
import SocketIO from "socket.io";

export abstract class Router {
    basePath: string;

    constructor(basePath: string) {
        this.basePath = basePath;
    }

    abstract applyRoutes(application: restify.Server);
}

export abstract class WebSocketRouter {
    baseEventName: string;

    constructor(baseEventName: string) {
        this.baseEventName = baseEventName;
    }

    abstract appyEvents(socket: SocketIO.Socket);
}
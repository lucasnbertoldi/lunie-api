"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const restify_1 = require("restify");
const environment_1 = require("../common/environment");
const socket_io_1 = __importDefault(require("socket.io"));
const sound_router_1 = require("../api/sound/sound.router");
const user_service_1 = require("../api/user/user.service");
const mouse_router_1 = require("../api/mouse/mouse.router");
const keyboard_router_1 = require("../api/keyboard/keyboard.router");
const automation_router_1 = require("../api/automation/automation.router");
const tv_control_web_socket_router_1 = require("../api/tv-control/tv-control-web-socket.router");
const control_web_socket_router_1 = require("../api/control/control-web-socket.router");
const user_web_socket_router_1 = require("../api/user/user-web-socket.router");
class ServerWebSocket {
    constructor() {
        this.conectionList = [];
    }
    initServer() {
        return new Promise((resolve, reject) => {
            try {
                this.application = restify_1.createServer();
                this.webSocket = socket_io_1.default.listen(this.application.server);
                this.webSocket.sockets.on('connection', (socket) => {
                    this.conectionList.push(socket);
                    sound_router_1.SoundRouter.instance.appyEvents(socket);
                    mouse_router_1.MouseRouter.instance.appyEvents(socket);
                    keyboard_router_1.KeyboardRouter.instance.appyEvents(socket);
                    automation_router_1.AutomationRouter.instance.appyEvents(socket);
                    tv_control_web_socket_router_1.TVControlRouter.instance.appyEvents(socket);
                    control_web_socket_router_1.ControlRouter.instance.appyEvents(socket);
                    user_web_socket_router_1.UserWebSocket.instance.appyEvents(socket);
                    socket.on('login', (data) => {
                        user_service_1.UserService.instance.setSocketOnLoggedUser(data.login, socket);
                    });
                    socket.on('disconnect', () => {
                        this.conectionList.splice(this.conectionList.indexOf(socket), 1);
                    });
                });
                this.application.listen(environment_1.environment.serverWebSocket.port, () => {
                    resolve();
                });
            }
            catch (error) {
                reject(error);
            }
        });
    }
    bootstrap() {
        return this.initServer();
    }
    shutDown() {
        return new Promise((resolve, reject) => {
            if (this.application) {
                try {
                    this.application.close(() => {
                        resolve();
                    });
                }
                catch (error) {
                    reject(error);
                }
            }
            else {
                resolve();
            }
        });
    }
}
exports.ServerWebSocket = ServerWebSocket;
//# sourceMappingURL=server-web-socket.js.map
"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : new P(function (resolve) { resolve(result.value); }).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const server_app_1 = require("./server-app");
const server_api_1 = require("./server-api");
const server_web_socket_1 = require("./server-web-socket");
class Server {
    constructor() {
        this.serverAPP = new server_app_1.ServerAPP();
        this.serverAPI = new server_api_1.ServerAPI();
        this.serverWebSocket = new server_web_socket_1.ServerWebSocket();
    }
    bootstrap() {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.serverAPP.bootstrap();
            console.log("Server APP is listening on ", this.serverAPP.application.address());
            yield this.serverAPI.bootstrap();
            console.log("Server API is listening on ", this.serverAPI.application.address());
            yield this.serverWebSocket.bootstrap();
            console.log("Server WEB-Socket is listening on ", this.serverWebSocket.application.address());
        });
    }
    shutDown() {
        return this.serverAPI.shutDown().then(() => {
            console.log("Server API is offline");
            return this.serverAPP.shutDown().then(() => {
                console.log("Server APP is offline");
                return this.serverWebSocket.shutDown().then(() => {
                    console.log("Server WebSocket is offline");
                });
            });
        });
    }
}
exports.Server = Server;
//# sourceMappingURL=server.js.map
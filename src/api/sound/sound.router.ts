import { WebSocketRouter } from "../../common/router"
import { SoundService } from "./sound.service";
import { StatusService } from "../status/status.service";
import { authorizeWebSocket } from "../../security/authz.handler";

export class SoundRouter extends WebSocketRouter {

    public static readonly instance: SoundRouter = new SoundRouter();

    private constructor() {
        super('sound');
    }

    appyEvents(socket: SocketIO.Socket) {
        socket.on(`${this.baseEventName}-volume`, (data) => authorizeWebSocket(data).then(res => {
            if (res) {
                SoundService.instance.setVolume(res.volume).then(() => {
                    if (StatusService.insance.getStatus().muted) {
                        SoundService.instance.setMute(false);
                    }
                });
            }
        }));
        socket.on(`${this.baseEventName}-mute`, (data) => authorizeWebSocket(data).then(res => {
            if (res) {
                SoundService.instance.setMute(res.mute);
            }
        }));
    }

}
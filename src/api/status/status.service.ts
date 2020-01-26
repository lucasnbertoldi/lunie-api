import { Status } from "./status.model";

import { ServerWebSocketService } from "../../server/server-web-socket.service";
import { SoundService } from "../sound/sound.service";
import { logger } from "../../common/logger";

export class StatusService {

    public static readonly insance: StatusService = new StatusService();
    private status: Status = new Status();
    private searching: boolean = false;
    public readonly EVENT_NAME: string = "status";

    private constructor() {

    }

    getStatus(): Status {
        return this.status;
    }

    updateStatus(): void {
        if (!this.searching) {
            this.searching = true;
            SoundService.instance.getVolume().then(data => {
                this.searching = false;
                this.status.volumeLevel = data;
                SoundService.instance.getMute().then(data1 => {
                    this.status.muted = data1;
                }).catch(error => {
                    logger.error(error);
                });
            }).catch(error => {
                this.searching = false;
                logger.error(error);
            });
        }
    }

    notifyStatus(): void {
        this.updateStatus();
        ServerWebSocketService.insance.sendMessage(this.getStatus(), this.EVENT_NAME);
    }
}
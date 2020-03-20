import { SerialService } from "../serial/serial.service";


export class AutomationService {

    public static readonly instance: AutomationService = new AutomationService();

    private constructor() { }

    changeLight(): void {
        SerialService.instance.sendCommand("light");
    }
}
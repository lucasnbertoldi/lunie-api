import { Subscription, Subject } from "rxjs";
import { SerialService } from "../serial/serial.service";
import { ControlRemoteCommand, ControlMode, CHANGE_MODE, COMMAND_DISABLE_CONTROL, DISABLE_MODE, COMMAND_CHANGE_MODE } from "../control/control";
import { Config } from "../config/config.model";
import { ConfigService } from "../config/config.service";
import { SystemTrayService } from "../system-tray/system-tray.service";
import { ControlService } from "../control/control.service";

export class TVControlService {
    public static instance: TVControlService = new TVControlService();

    private subscription: Subscription;

    private readonly CONTROL_MESSAGE_INDICATOR: string = "_";

    lastControlCommand: string;

    mode: ControlMode;
    disabled: boolean = false;



    private constructor() {
        this.subscription = SerialService.instance.observableDataSerial.subscribe(data => {
            if (data) {
                if (data.length > 1)
                    if (data[0] == this.CONTROL_MESSAGE_INDICATOR && data[data.length - 1] == this.CONTROL_MESSAGE_INDICATOR) {
                        let code: string = data.substring(1, data.lastIndexOf(this.CONTROL_MESSAGE_INDICATOR));
                        this.executeCommand(code);
                        this.lastControlCommand = code;
                    }
            }
        });

    }

    executeCommand(code: string): void {

        if (!this.mode)
            this.changeMode()
        if (this.mode) {
            let command: ControlRemoteCommand;
            let config: Config = ConfigService.instance.getConfig();
            let listConfig: ControlRemoteCommand[] = config.commandRemoteControlList;
            for (let c of listConfig) {
                if (c.mode) {
                    if (c.code == code && (this.mode.value == c.mode.value || c.mode.value == CHANGE_MODE.value || c.mode.value == DISABLE_MODE.value)) {
                        command = c;
                        break;
                    }
                }
            }
            if (command) {
                if (!this.disabled) {
                    let executed: boolean = ControlService.instance.executeCommand(command.commandList);
                    if (!executed)
                        if (command.commandList) {
                            if (command.commandList.length == 1) {
                                let c = command.commandList[0];
                                if (c.type == "mode") {
                                    if (c.command == COMMAND_CHANGE_MODE.command) {
                                        this.changeMode();
                                    } else {
                                        this.disabled = true;
                                        SystemTrayService.instance.notify("O controle foi desabilitado :(");
                                    }
                                }
                            }
                        }
                } else {
                    for (let c of command.commandList) {
                        if (c.command == COMMAND_DISABLE_CONTROL.command) {
                            this.disabled = false;
                            SystemTrayService.instance.notify("O controle foi habilitado :)");
                        }
                    }
                    if (this.disabled)
                        SystemTrayService.instance.notify("O controle tá desabilitado :(");
                }
            }

        }


    }

    private changeMode(): void {
        let config: Config = ConfigService.instance.getConfig();
        let nextMode: ControlMode;
        let firstMode: ControlMode;
        let found: boolean = false;
        for (let mode of config.modeControlList) {
            if (mode.active && !firstMode)
                firstMode = mode;
            if (found && mode.active) {
                nextMode = mode;
                break;
            }
            if (this.mode) {
                if (mode.value == this.mode.value)
                    found = true;
            } else {
                if (mode.active) {
                    nextMode = mode;
                    break;
                }
            }
        }
        if (!nextMode) {
            this.mode = firstMode;
        } else {
            this.mode = nextMode;
        }
        if (this.mode) {
            SystemTrayService.instance.notify("Modo do controle remoto alterado para " + this.mode.name);
        }
    }

}
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const serial_service_1 = require("../serial/serial.service");
const control_1 = require("../control/control");
const config_service_1 = require("../config/config.service");
const system_tray_service_1 = require("../system-tray/system-tray.service");
const control_service_1 = require("../control/control.service");
class TVControlService {
    constructor() {
        this.CONTROL_MESSAGE_INDICATOR = "_";
        this.disabled = false;
        this.subscription = serial_service_1.SerialService.instance.observableDataSerial.subscribe(data => {
            if (data) {
                if (data.length > 1)
                    if (data[0] == this.CONTROL_MESSAGE_INDICATOR && data[data.length - 1] == this.CONTROL_MESSAGE_INDICATOR) {
                        let code = data.substring(1, data.lastIndexOf(this.CONTROL_MESSAGE_INDICATOR));
                        this.executeCommand(code);
                        this.lastControlCommand = code;
                    }
            }
        });
    }
    executeCommand(code) {
        if (!this.mode)
            this.changeMode();
        if (this.mode) {
            let command;
            let config = config_service_1.ConfigService.instance.getConfig();
            let listConfig = config.commandRemoteControlList;
            for (let c of listConfig) {
                if (c.mode) {
                    if (c.code == code && (this.mode.value == c.mode.value || c.mode.value == control_1.CHANGE_MODE.value || c.mode.value == control_1.DISABLE_MODE.value)) {
                        command = c;
                        break;
                    }
                }
            }
            if (command) {
                if (!this.disabled) {
                    let executed = control_service_1.ControlService.instance.executeCommand(command.commandList);
                    if (!executed)
                        if (command.commandList) {
                            if (command.commandList.length == 1) {
                                let c = command.commandList[0];
                                if (c.type == "mode") {
                                    if (c.command == control_1.COMMAND_CHANGE_MODE.command) {
                                        this.changeMode();
                                    }
                                    else {
                                        this.disabled = true;
                                        system_tray_service_1.SystemTrayService.instance.notify("O controle foi desabilitado :(");
                                    }
                                }
                            }
                        }
                }
                else {
                    for (let c of command.commandList) {
                        if (c.command == control_1.COMMAND_DISABLE_CONTROL.command) {
                            this.disabled = false;
                            system_tray_service_1.SystemTrayService.instance.notify("O controle foi habilitado :)");
                        }
                    }
                    if (this.disabled)
                        system_tray_service_1.SystemTrayService.instance.notify("O controle tá desabilitado :(");
                }
            }
        }
    }
    changeMode() {
        let config = config_service_1.ConfigService.instance.getConfig();
        let nextMode;
        let firstMode;
        let found = false;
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
            }
            else {
                if (mode.active) {
                    nextMode = mode;
                    break;
                }
            }
        }
        if (!nextMode) {
            this.mode = firstMode;
        }
        else {
            this.mode = nextMode;
        }
        if (this.mode) {
            system_tray_service_1.SystemTrayService.instance.notify("Modo do controle remoto alterado para " + this.mode.name);
        }
    }
}
TVControlService.instance = new TVControlService();
exports.TVControlService = TVControlService;
//# sourceMappingURL=tv-control.service.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const rxjs_1 = require("rxjs");
const serial_service_1 = require("../serial/serial.service");
const tv_control_1 = require("./tv-control");
const config_service_1 = require("../config/config.service");
const automation_service_1 = require("../automation/automation.service");
const mouse_service_1 = require("../mouse/mouse.service");
const operators_1 = require("rxjs/operators");
const system_tray_service_1 = require("../system-tray/system-tray.service");
const keyboard_service_1 = require("../keyboard/keyboard.service");
class TVControlService {
    constructor() {
        this.CONTROL_MESSAGE_INDICATOR = "_";
        this.INITIAL_RANGE_MOUSE = 2;
        this.rangeMouse = this.INITIAL_RANGE_MOUSE;
        this.DEBOUNCE_MOUSE = 500;
        this.subjectMouse = new rxjs_1.Subject();
        this.INITIAL_RANGE_SCROLL_MOUSE = 1;
        this.rangeScrollMouse = this.INITIAL_RANGE_SCROLL_MOUSE;
        this.DEBOUNCE_SCROLL_MOUSE = 500;
        this.subjectScrollMouse = new rxjs_1.Subject();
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
        this.subjectMouse.pipe(operators_1.map(data => {
            this.rangeMouse = this.rangeMouse * 2;
        }), operators_1.debounceTime(this.DEBOUNCE_MOUSE)).subscribe(data => {
            this.rangeMouse = this.INITIAL_RANGE_MOUSE;
        });
        this.subjectScrollMouse.pipe(operators_1.map(data => {
            this.rangeScrollMouse = this.rangeScrollMouse * 2;
        }), operators_1.debounceTime(this.DEBOUNCE_SCROLL_MOUSE)).subscribe(data => {
            this.rangeScrollMouse = this.INITIAL_RANGE_SCROLL_MOUSE;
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
                    if (c.code == code && (this.mode.value == c.mode.value || c.mode.value == tv_control_1.CHANGE_MODE.value)) {
                        command = c;
                        break;
                    }
                }
            }
            if (command) {
                for (let c of command.commandList) {
                    switch (c.type) {
                        case "mouse": {
                            switch (c.command) {
                                case "mouse-up": {
                                    mouse_service_1.MouseService.instance.moveMouse(0, -this.rangeMouse);
                                    this.subjectMouse.next();
                                    break;
                                }
                                case "mouse-down": {
                                    mouse_service_1.MouseService.instance.moveMouse(0, this.rangeMouse);
                                    this.subjectMouse.next();
                                    break;
                                }
                                case "mouse-left": {
                                    mouse_service_1.MouseService.instance.moveMouse(-this.rangeMouse, 0);
                                    this.subjectMouse.next();
                                    break;
                                }
                                case "mouse-right": {
                                    mouse_service_1.MouseService.instance.moveMouse(this.rangeMouse, 0);
                                    this.subjectMouse.next();
                                    break;
                                }
                                case "scroll-up": {
                                    mouse_service_1.MouseService.instance.scrollY(this.rangeScrollMouse);
                                    break;
                                }
                                case "scroll-down": {
                                    mouse_service_1.MouseService.instance.scrollY(-this.rangeScrollMouse);
                                    break;
                                }
                                case "left-click": {
                                    mouse_service_1.MouseService.instance.leftCkick();
                                    break;
                                }
                                case "right-click": {
                                    mouse_service_1.MouseService.instance.rightCkick();
                                    break;
                                }
                                case "middle-click": {
                                    break;
                                }
                                case "scroll-left": {
                                    mouse_service_1.MouseService.instance.scrollX(-this.rangeScrollMouse);
                                    break;
                                }
                                case "scroll-right": {
                                    mouse_service_1.MouseService.instance.scrollX(this.rangeScrollMouse);
                                    break;
                                }
                            }
                            break;
                        }
                        case 'mode': {
                            this.changeMode();
                        }
                        case "automation": {
                            if (c.command == "light") {
                                automation_service_1.AutomationService.instance.changeLight();
                            }
                            break;
                        }
                        case "keyboard": {
                            keyboard_service_1.KeyboardService.instance.keyTap(c.command);
                            break;
                        }
                    }
                }
            }
        }
    }
    changeMode() {
        let config = config_service_1.ConfigService.instance.getConfig();
        let nextMode;
        let firstMode;
        let found = false;
        for (let mode of config.modeList) {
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
import { Subscription, Subject } from "rxjs";
import { SerialService } from "../serial/serial.service";
import { ControlRemoteCommand, ControlMode, MODE_1, CHANGE_MODE, COMMAND_CHANGE_MODE, COMMAND_DISABLE_CONTROL, DISABLE_MODE } from "./tv-control";
import { Config } from "../config/config.model";
import { ConfigService } from "../config/config.service";
import { AutomationService } from "../automation/automation.service";
import { MouseService } from "../mouse/mouse.service";
import { debounceTime, map } from "rxjs/operators";
import { SystemTrayService } from "../system-tray/system-tray.service";
import { KeyboardService } from "../keyboard/keyboard.service";

export class TVControlService {
    public static instance: TVControlService = new TVControlService();

    private subscription: Subscription;

    private readonly CONTROL_MESSAGE_INDICATOR: string = "_";

    lastControlCommand: string;

    mode: ControlMode;
    disabled: boolean = false;

    private readonly INITIAL_RANGE_MOUSE: number = 2;
    private rangeMouse: number = this.INITIAL_RANGE_MOUSE;
    private readonly DEBOUNCE_MOUSE: number = 500;
    private subjectMouse: Subject<string> = new Subject<string>();

    private readonly INITIAL_RANGE_SCROLL_MOUSE: number = 1;
    private rangeScrollMouse: number = this.INITIAL_RANGE_SCROLL_MOUSE;
    private readonly DEBOUNCE_SCROLL_MOUSE: number = 500;
    private subjectScrollMouse: Subject<string> = new Subject<string>();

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
        this.subjectMouse.pipe(map(data => {
            let max: number;
            if (data == "x") {
                max = Math.floor(MouseService.instance.screenWidth / 4);
            } else {
                max = Math.floor(MouseService.instance.screenHeight / 4);
            }
            let prox: number = this.rangeMouse * 2;
            if (prox * 2 > max) {
                this.rangeMouse = max;
            } else {
                this.rangeMouse = prox;
            }
        }), debounceTime(this.DEBOUNCE_MOUSE)).subscribe(data => {
            this.rangeMouse = this.INITIAL_RANGE_MOUSE;
        });
        this.subjectScrollMouse.pipe(map(data => {
            let max: number;
            if (data == "x") {
                max = Math.floor(MouseService.instance.screenWidth / 2);
            } else {
                max = Math.floor(MouseService.instance.screenHeight / 2);
            }
            let prox: number = this.rangeScrollMouse * 2;
            if (prox * 2 > max) {
                this.rangeScrollMouse = max;
            } else {
                this.rangeScrollMouse = prox;
            }
        }), debounceTime(this.DEBOUNCE_SCROLL_MOUSE)).subscribe(data => {
            this.rangeScrollMouse = this.INITIAL_RANGE_SCROLL_MOUSE;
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
                    for (let c of command.commandList) {
                        switch (c.type) {
                            case "mouse": {
                                switch (c.command) {
                                    case "mouse-up": {
                                        MouseService.instance.moveMouse(0, -this.rangeMouse);
                                        this.subjectMouse.next("y");
                                        break;
                                    }
                                    case "mouse-down": {
                                        MouseService.instance.moveMouse(0, this.rangeMouse);
                                        this.subjectMouse.next("y");
                                        break;
                                    }
                                    case "mouse-left": {
                                        MouseService.instance.moveMouse(-this.rangeMouse, 0);
                                        this.subjectMouse.next("x");
                                        break;
                                    }
                                    case "mouse-right": {
                                        MouseService.instance.moveMouse(this.rangeMouse, 0);
                                        this.subjectMouse.next("x");
                                        break;
                                    }
                                    case "scroll-up": {
                                        MouseService.instance.scrollY(this.rangeScrollMouse);
                                        this.subjectScrollMouse.next("y");
                                        break;
                                    }
                                    case "scroll-down": {
                                        MouseService.instance.scrollY(-this.rangeScrollMouse);
                                        this.subjectScrollMouse.next("y");
                                        break;
                                    }
                                    case "left-click": {
                                        MouseService.instance.leftCkick();
                                        break;
                                    }
                                    case "right-click": {
                                        MouseService.instance.rightCkick();
                                        break;
                                    }
                                    case "middle-click": {
                                        break;
                                    }
                                    case "scroll-left": {
                                        MouseService.instance.scrollX(-this.rangeScrollMouse);
                                        this.subjectScrollMouse.next("x");
                                        break;
                                    }
                                    case "scroll-right": {
                                        MouseService.instance.scrollX(this.rangeScrollMouse);
                                        this.subjectScrollMouse.next("x");
                                        break;
                                    }
                                    case "center-pointer": {
                                        MouseService.instance.centerPointer();
                                        break;
                                    }
                                }
                                break;
                            }
                            case 'mode': {
                                if (c.command == COMMAND_CHANGE_MODE.command) {
                                    this.changeMode();
                                } else {                                    
                                    this.disabled = true;
                                    SystemTrayService.instance.notify("O controle foi desabilitado :(");
                                }

                            }
                            case "automation": {
                                if (c.command == "light") {
                                    AutomationService.instance.changeLight();
                                }
                                break;
                            }
                            case "keyboard": {
                                KeyboardService.instance.keyTap(c.command);
                                break;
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
import { MouseService } from "../mouse/mouse.service";
import { AutomationService } from "../automation/automation.service";
import { KeyboardService } from "../keyboard/keyboard.service";
import { Subject } from "rxjs";
import { ControlAction, Command } from "./control";
import { map, debounceTime, bufferCount } from "rxjs/operators";

export class ControlService {

    public static instance: ControlService = new ControlService();

    private readonly INITIAL_RANGE_MOUSE: number = 2;
    private rangeMouse: number = this.INITIAL_RANGE_MOUSE;
    private readonly DEBOUNCE_MOUSE: number = 500;
    private subjectMouse: Subject<string> = new Subject<string>();

    private readonly INITIAL_RANGE_SCROLL_MOUSE: number = 1;
    private rangeScrollMouse: number = this.INITIAL_RANGE_SCROLL_MOUSE;
    private readonly DEBOUNCE_SCROLL_MOUSE: number = 500;
    private subjectScrollMouse: Subject<string> = new Subject<string>();


    private constructor() {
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

    executeCommand(commandList: Command[]): boolean {
        let executed: boolean = false;
        let combineKeys: boolean = false;
        let subjectKeyboard: Subject<Command> = new Subject<Command>();
        subjectKeyboard.pipe(bufferCount(commandList.length)).subscribe((data: Command[]) => {
            for (let c of data) {
                KeyboardService.instance.keyToggleUp(c.command);
            }
        });
        for (let c of commandList) {
            switch (c.type) {
                case "mouse": {
                    switch (c.command) {
                        case "mouse-up": {
                            MouseService.instance.moveMouse(0, -this.rangeMouse);
                            this.subjectMouse.next("y");
                            executed = true;
                            break;
                        }
                        case "mouse-down": {
                            MouseService.instance.moveMouse(0, this.rangeMouse);
                            this.subjectMouse.next("y");
                            executed = true;
                            break;
                        }
                        case "mouse-left": {
                            MouseService.instance.moveMouse(-this.rangeMouse, 0);
                            this.subjectMouse.next("x");
                            executed = true;
                            break;
                        }
                        case "mouse-right": {
                            MouseService.instance.moveMouse(this.rangeMouse, 0);
                            this.subjectMouse.next("x");
                            executed = true;
                            break;
                        }
                        case "scroll-up": {
                            MouseService.instance.scrollY(this.rangeScrollMouse);
                            this.subjectScrollMouse.next("y");
                            executed = true;
                            break;
                        }
                        case "scroll-down": {
                            MouseService.instance.scrollY(-this.rangeScrollMouse);
                            this.subjectScrollMouse.next("y");
                            executed = true;
                            break;
                        }
                        case "left-click": {
                            MouseService.instance.leftCkick();
                            executed = true;
                            break;
                        }
                        case "right-click": {
                            MouseService.instance.rightCkick();
                            executed = true;
                            break;
                        }
                        case "middle-click": {
                            break;
                        }
                        case "scroll-left": {
                            MouseService.instance.scrollX(-this.rangeScrollMouse);
                            this.subjectScrollMouse.next("x");
                            executed = true;
                            break;
                        }
                        case "scroll-right": {
                            MouseService.instance.scrollX(this.rangeScrollMouse);
                            this.subjectScrollMouse.next("x");
                            executed = true;
                            break;
                        }
                        case "center-pointer": {
                            MouseService.instance.centerPointer();
                            executed = true;
                            break;
                        }
                    }
                    break;
                }
                case "automation": {
                    if (c.command == "light") {
                        executed = true;
                        AutomationService.instance.changeLight();
                    }
                    break;
                }
                case "keyboard": {
                    if (c.command == 'change_window') {
                        KeyboardService.instance.changeWindow(); 
                    } else {
                        if (c.command == "control" || c.command == "alt" || c.command == "shift" || c.command == "right_shift") {
                            combineKeys = true;
                        }
                        if (combineKeys) {
                            KeyboardService.instance.keyToggleDown(c.command);
                            subjectKeyboard.next(c);
                        } else {
                            KeyboardService.instance.keyTap(c.command);
                        }
                    }
                    executed = true;
                    break;
                }
            }
        }
        return executed;
    }
}
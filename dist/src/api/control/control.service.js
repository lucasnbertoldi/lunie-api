"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const mouse_service_1 = require("../mouse/mouse.service");
const automation_service_1 = require("../automation/automation.service");
const keyboard_service_1 = require("../keyboard/keyboard.service");
const rxjs_1 = require("rxjs");
const operators_1 = require("rxjs/operators");
class ControlService {
    constructor() {
        this.INITIAL_RANGE_MOUSE = 2;
        this.rangeMouse = this.INITIAL_RANGE_MOUSE;
        this.DEBOUNCE_MOUSE = 500;
        this.subjectMouse = new rxjs_1.Subject();
        this.INITIAL_RANGE_SCROLL_MOUSE = 1;
        this.rangeScrollMouse = this.INITIAL_RANGE_SCROLL_MOUSE;
        this.DEBOUNCE_SCROLL_MOUSE = 500;
        this.subjectScrollMouse = new rxjs_1.Subject();
        this.subjectMouse.pipe(operators_1.map(data => {
            let max;
            if (data == "x") {
                max = Math.floor(mouse_service_1.MouseService.instance.screenWidth / 4);
            }
            else {
                max = Math.floor(mouse_service_1.MouseService.instance.screenHeight / 4);
            }
            let prox = this.rangeMouse * 2;
            if (prox * 2 > max) {
                this.rangeMouse = max;
            }
            else {
                this.rangeMouse = prox;
            }
        }), operators_1.debounceTime(this.DEBOUNCE_MOUSE)).subscribe(data => {
            this.rangeMouse = this.INITIAL_RANGE_MOUSE;
        });
        this.subjectScrollMouse.pipe(operators_1.map(data => {
            let max;
            if (data == "x") {
                max = Math.floor(mouse_service_1.MouseService.instance.screenWidth / 2);
            }
            else {
                max = Math.floor(mouse_service_1.MouseService.instance.screenHeight / 2);
            }
            let prox = this.rangeScrollMouse * 2;
            if (prox * 2 > max) {
                this.rangeScrollMouse = max;
            }
            else {
                this.rangeScrollMouse = prox;
            }
        }), operators_1.debounceTime(this.DEBOUNCE_SCROLL_MOUSE)).subscribe(data => {
            this.rangeScrollMouse = this.INITIAL_RANGE_SCROLL_MOUSE;
        });
    }
    executeCommand(commandList) {
        let executed = false;
        let combineKeys = false;
        let subjectKeyboard = new rxjs_1.Subject();
        subjectKeyboard.pipe(operators_1.bufferCount(commandList.length)).subscribe((data) => {
            for (let c of data) {
                keyboard_service_1.KeyboardService.instance.keyToggleUp(c.command);
            }
        });
        for (let c of commandList) {
            switch (c.type) {
                case "mouse": {
                    switch (c.command) {
                        case "mouse-up": {
                            mouse_service_1.MouseService.instance.moveMouse(0, -this.rangeMouse);
                            this.subjectMouse.next("y");
                            executed = true;
                            break;
                        }
                        case "mouse-down": {
                            mouse_service_1.MouseService.instance.moveMouse(0, this.rangeMouse);
                            this.subjectMouse.next("y");
                            executed = true;
                            break;
                        }
                        case "mouse-left": {
                            mouse_service_1.MouseService.instance.moveMouse(-this.rangeMouse, 0);
                            this.subjectMouse.next("x");
                            executed = true;
                            break;
                        }
                        case "mouse-right": {
                            mouse_service_1.MouseService.instance.moveMouse(this.rangeMouse, 0);
                            this.subjectMouse.next("x");
                            executed = true;
                            break;
                        }
                        case "scroll-up": {
                            mouse_service_1.MouseService.instance.scrollY(this.rangeScrollMouse);
                            this.subjectScrollMouse.next("y");
                            executed = true;
                            break;
                        }
                        case "scroll-down": {
                            mouse_service_1.MouseService.instance.scrollY(-this.rangeScrollMouse);
                            this.subjectScrollMouse.next("y");
                            executed = true;
                            break;
                        }
                        case "left-click": {
                            mouse_service_1.MouseService.instance.leftCkick();
                            executed = true;
                            break;
                        }
                        case "right-click": {
                            mouse_service_1.MouseService.instance.rightCkick();
                            executed = true;
                            break;
                        }
                        case "middle-click": {
                            break;
                        }
                        case "scroll-left": {
                            mouse_service_1.MouseService.instance.scrollX(-this.rangeScrollMouse);
                            this.subjectScrollMouse.next("x");
                            executed = true;
                            break;
                        }
                        case "scroll-right": {
                            mouse_service_1.MouseService.instance.scrollX(this.rangeScrollMouse);
                            this.subjectScrollMouse.next("x");
                            executed = true;
                            break;
                        }
                        case "center-pointer": {
                            mouse_service_1.MouseService.instance.centerPointer();
                            executed = true;
                            break;
                        }
                    }
                    break;
                }
                case "automation": {
                    if (c.command == "light") {
                        executed = true;
                        automation_service_1.AutomationService.instance.changeLight();
                    }
                    break;
                }
                case "keyboard": {
                    if (c.command == 'change_window') {
                        keyboard_service_1.KeyboardService.instance.changeWindow();
                    }
                    else {
                        if (c.command == "control" || c.command == "alt" || c.command == "shift" || c.command == "right_shift") {
                            combineKeys = true;
                        }
                        if (combineKeys) {
                            keyboard_service_1.KeyboardService.instance.keyToggleDown(c.command);
                            subjectKeyboard.next(c);
                        }
                        else {
                            keyboard_service_1.KeyboardService.instance.keyTap(c.command);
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
ControlService.instance = new ControlService();
exports.ControlService = ControlService;
//# sourceMappingURL=control.service.js.map
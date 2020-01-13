"use strict";
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
    result["default"] = mod;
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const robot = __importStar(require("robotjs"));
const rxjs_1 = require("rxjs");
const operators_1 = require("rxjs/operators");
class KeyboardService {
    constructor() {
        this.subjectWindow = new rxjs_1.Subject();
        this.CHANGE_WINDOW_TIME = 1000;
        this.subjectWindow.pipe(operators_1.debounceTime(this.CHANGE_WINDOW_TIME)).subscribe(() => {
            robot.keyToggle("alt", "up");
        });
    }
    keyTap(key) {
        robot.keyTap(key);
    }
    typeText(text) {
        robot.typeString(text);
    }
    selectAll() {
        robot.keyToggle("control", "down");
        setTimeout(() => {
            robot.typeString("a");
            robot.keyToggle("control", "up");
        }, 200);
    }
    changeWindow() {
        robot.keyToggle("alt", "down");
        robot.keyTap("tab");
        this.subjectWindow.next();
    }
}
KeyboardService.instance = new KeyboardService();
exports.KeyboardService = KeyboardService;
//# sourceMappingURL=keyboard.service.js.map
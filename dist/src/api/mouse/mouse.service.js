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
class MouseService {
    constructor() {
    }
    moveMouse(x, y) {
        let mouse = robot.getMousePos();
        robot.moveMouse(mouse.x + x, mouse.y + y);
    }
    rightCkick() {
        robot.mouseClick("right");
    }
    leftCkick() {
        robot.mouseClick("left");
    }
    scrollX(x) {
        robot.scrollMouse(x, 0);
    }
    scrollY(y) {
        robot.scrollMouse(0, y);
    }
}
MouseService.instance = new MouseService();
exports.MouseService = MouseService;
//# sourceMappingURL=mouse.service.js.map
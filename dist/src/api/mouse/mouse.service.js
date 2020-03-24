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
        let screen = robot.getScreenSize();
        this.screenHeight = screen.height;
        this.screenWidth = screen.width;
    }
    moveMouse(x, y, smooth) {
        let mouse = robot.getMousePos();
        let newX = mouse.x + x;
        let newY = mouse.y + y;
        if (newX < 0)
            newX = 0;
        if (newX > this.screenWidth)
            newX = this.screenWidth;
        if (newY < 0)
            newY = 0;
        if (newY > this.screenHeight)
            newY = this.screenHeight;
        if (smooth) {
            robot.moveMouseSmooth(newX, newY);
        }
        else {
            robot.moveMouse(newX, newY);
        }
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
    centerPointer() {
        robot.moveMouse(Math.floor(this.screenWidth / 2), Math.floor(this.screenHeight / 2));
    }
}
MouseService.instance = new MouseService();
exports.MouseService = MouseService;
//# sourceMappingURL=mouse.service.js.map
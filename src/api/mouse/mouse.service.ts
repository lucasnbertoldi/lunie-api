import * as robot from "robotjs";

export class MouseService {
    public static readonly instance: MouseService = new MouseService();

    private constructor() {

    }

    moveMouse(x: number, y: number): void {
        let mouse = robot.getMousePos();
        robot.moveMouse(mouse.x + x, mouse.y + y);
    }

    rightCkick(): void {
        robot.mouseClick("right");
    }

    leftCkick(): void {
        robot.mouseClick("left");
    }

    scrollX(x: number): void {
        robot.scrollMouse(x, 0);
    }

    scrollY(y: number): void {
        robot.scrollMouse(0, y);
    }

}
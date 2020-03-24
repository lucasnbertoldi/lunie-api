import * as robot from "robotjs";

export class MouseService {

    public static readonly instance: MouseService = new MouseService();

    public screenWidth: number;
    public screenHeight: number;

    private constructor() {
        let screen = robot.getScreenSize();
        this.screenHeight = screen.height;
        this.screenWidth = screen.width;
    }

    moveMouse(x: number, y: number, smooth?: boolean): void {
        let mouse = robot.getMousePos();
        let newX: number = mouse.x + x;
        let newY: number = mouse.y + y;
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
        } else {
            robot.moveMouse(newX, newY);
        }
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

    centerPointer(): void{
        robot.moveMouse(Math.floor(this.screenWidth/2), Math.floor(this.screenHeight/2));
    }

}
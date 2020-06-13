import * as robot from "robotjs";
import { Subject } from "rxjs";
import { debounceTime } from 'rxjs/operators';

export class KeyboardService {

    public static readonly instance: KeyboardService = new KeyboardService();

    subjectWindow: Subject<void> = new Subject<void>();

    readonly CHANGE_WINDOW_TIME: number = 1000;

    private constructor() {
        this.subjectWindow.pipe(debounceTime(this.CHANGE_WINDOW_TIME)).subscribe(() => {
            robot.keyToggle("alt", "up");
        });
    }

    keyTap(key: string): void {
        robot.keyTap(key);
    }


    typeText(text: string): void {
        robot.typeString(text);
    }

    keyToggleDown(key: string): void {
        robot.keyToggle(key, "down");
    }

    keyToggleUp(key: string): void {
        robot.keyToggle(key, "up");
    }

    changeWindow(): void {
        robot.keyToggle("alt", "down");
        robot.keyTap("tab");
        this.subjectWindow.next();
    }
}
export class Command {
    command: string;
    name: string;
    description?: string;
    type: "mouse" | "keyboard" | "automation" | 'mode' = "mouse";
    beforeDelayMs?: number = 0;
}
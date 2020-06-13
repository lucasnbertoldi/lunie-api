export class Command {
    command: string;
    name: string;
    description?: string;
    type: "mouse" | "keyboard" | "automation" | 'mode' = "mouse";
    beforeDelayMs?: number = 0;
}

export class ControlAction{
    commandList: Command[];
    mode: ControlMode;

    constructor() {
        this.commandList = [];
    }
}

export class ControlRemoteCommand implements ControlAction {
    commandList: Command[];
    code: string;
    mode: ControlMode;

    constructor() {
        this.commandList = [];
    }
}

export class ControlMode {
    value: string;
    name: string;
    active?: boolean;
    icon?: Icon;
    color?: string;
    buttonRowList?:ButtonRow[] = [];
}

export class Button {
    icon?: Icon;
    text?: string;
    color?: 'primary' | 'warn' | 'accent';
    drag?: boolean;
    type: 'button' | 'space' | 'component';
    info?: string;
    value?: string;

    constructor(){
        this.type = "button";
        this.color = "primary";
        this.icon = new Icon();
    }
}

export class ButtonRow {
    size: number;
    buttonList: Button[] = [];
}

export class Icon {
    name: string;
    value: string;
}

export const COMPONENTS: Button[] = [
    { type: "component", info: 'Movimentar Mouse', value: "mouse-move" },
    { type: "component", info: 'Enviar Texto', value: "input-text" },
    { type: "component", info: 'Barra de Volume', value: "volume-bar" },
    { type: "component", info: 'Separador', value: "separator" },
];

export const COMMAND_CHANGE_MODE: Command = { command: "change-mode", name: "Alternar Modo", type: "mode" };
export const COMMAND_DISABLE_CONTROL: Command = { command: "disable-mode", name: "Desabilitar Controle", type: "mode" };

export const MODE_COMMAND_LIST: Command[] = [COMMAND_CHANGE_MODE, COMMAND_DISABLE_CONTROL]

export const MODE_1: ControlMode = { name: "Modo 1", value: "mode-1" };
export const MODE_2: ControlMode = { name: "Modo 2", value: "mode-2" };
export const MODE_3: ControlMode = { name: "Modo 3", value: "mode-3" };
export const MODE_4: ControlMode = { name: "Modo 4", value: "mode-4" };
export const MODE_5: ControlMode = { name: "Modo 5", value: "mode-5" };
export const KODI: ControlMode = { name: "Modo Kodi", value: "kodi-mode" };

export const CHANGE_MODE: ControlMode = { name: "Alternar Modo", value: "change-mode" };
export const DISABLE_MODE: ControlMode = { name: "Desabilitar Controle", value: "disable-mode" };

export const MODE_LIST: ControlMode[] = [
    MODE_1, MODE_2, MODE_3, MODE_4, MODE_5, KODI
]
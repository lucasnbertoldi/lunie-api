"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Command {
    constructor() {
        this.type = "mouse";
        this.beforeDelayMs = 0;
    }
}
exports.Command = Command;
class ControlAction {
    constructor() {
        this.commandList = [];
    }
}
exports.ControlAction = ControlAction;
class ControlRemoteCommand {
    constructor() {
        this.commandList = [];
    }
}
exports.ControlRemoteCommand = ControlRemoteCommand;
class ControlMode {
    constructor() {
        this.buttonRowList = [];
    }
}
exports.ControlMode = ControlMode;
class Button {
    constructor() {
        this.type = "button";
        this.color = "primary";
        this.icon = new Icon();
    }
}
exports.Button = Button;
class ButtonRow {
    constructor() {
        this.buttonList = [];
    }
}
exports.ButtonRow = ButtonRow;
class Icon {
}
exports.Icon = Icon;
exports.COMPONENTS = [
    { type: "component", info: 'Movimentar Mouse', value: "mouse-move" },
    { type: "component", info: 'Enviar Texto', value: "input-text" },
    { type: "component", info: 'Barra de Volume', value: "volume-bar" },
    { type: "component", info: 'Separador', value: "separator" },
];
exports.COMMAND_CHANGE_MODE = { command: "change-mode", name: "Alternar Modo", type: "mode" };
exports.COMMAND_DISABLE_CONTROL = { command: "disable-mode", name: "Desabilitar Controle", type: "mode" };
exports.MODE_COMMAND_LIST = [exports.COMMAND_CHANGE_MODE, exports.COMMAND_DISABLE_CONTROL];
exports.MODE_1 = { name: "Modo 1", value: "mode-1" };
exports.MODE_2 = { name: "Modo 2", value: "mode-2" };
exports.MODE_3 = { name: "Modo 3", value: "mode-3" };
exports.MODE_4 = { name: "Modo 4", value: "mode-4" };
exports.MODE_5 = { name: "Modo 5", value: "mode-5" };
exports.KODI = { name: "Modo Kodi", value: "kodi-mode" };
exports.CHANGE_MODE = { name: "Alternar Modo", value: "change-mode" };
exports.DISABLE_MODE = { name: "Desabilitar Controle", value: "disable-mode" };
exports.MODE_LIST = [
    exports.MODE_1, exports.MODE_2, exports.MODE_3, exports.MODE_4, exports.MODE_5, exports.KODI
];
//# sourceMappingURL=control.js.map
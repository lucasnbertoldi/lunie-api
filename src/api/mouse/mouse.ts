import { Command } from "../automation/command";

export const MOUSE_COMMAND_LIST: Command[] = [
    { command: 'mouse-up', name: 'Movimentar para Cima', type: 'mouse'},
    { command: 'mouse-down', name: 'Movimentar para Baixo', type: 'mouse'},
    { command: 'mouse-left', name: 'Movimentar para Esquerda', type: 'mouse'},
    { command: 'mouse-right', name: 'Movimentar para Direita', type: 'mouse'},
    { command: 'left-click', name: 'Botão Esquerdo', type: 'mouse'},
    { command: 'right-click', name: 'Botão Direito', type: 'mouse'},
    { command: 'middle-click', name: 'Botão do Meio', type: 'mouse'},
    { command: 'scroll-up', name: 'Rolar para Cima', type: 'mouse'},
    { command: 'scroll-down', name: 'Rolar para Baixo', type: 'mouse'},
    { command: 'scroll-left', name: 'Rolar para Esquerda', type: 'mouse'},
    { command: 'scroll-right', name: 'Rolar para Direita', type: 'mouse'},
    { command: 'center-pointer', name: 'Centralizar Ponteiro', type: 'mouse'},
]
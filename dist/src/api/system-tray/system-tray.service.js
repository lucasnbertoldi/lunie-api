"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
    result["default"] = mod;
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const systray_1 = __importDefault(require("systray"));
const fs = __importStar(require("fs"));
const node_notifier_1 = __importDefault(require("node-notifier"));
const logger_1 = require("../../common/logger");
const environment_1 = require("../../common/environment");
class SystemTrayService {
    constructor() {
    }
    createTrayIcon() {
        logger_1.logger.info("Creating system tray icon.");
        let icon = fs.readFileSync(`${environment_1.environment.path}img/icon.${process.platform === 'win32' ? 'ico' : 'png'}`);
        this.systray = new systray_1.default({
            menu: {
                icon: icon.toString('base64'),
                title: "Lunie",
                tooltip: "Lunie",
                items: [{
                        title: "Fechar? :(",
                        tooltip: "Tem certeza que quer me fechar? :(",
                        checked: false,
                        enabled: true
                    }]
            },
            debug: false,
            copyDir: true,
        });
        this.systray.onClick(action => {
            if (action.seq_id === 0) {
                this.systray.kill();
                process.exit(1);
            }
        });
        this.notify("Tô online pessoal!");
    }
    notify(message) {
        node_notifier_1.default.notify({
            title: 'Lunie',
            icon: 'img/icon.png',
            message: message
        });
    }
}
SystemTrayService.instance = new SystemTrayService();
exports.SystemTrayService = SystemTrayService;
//# sourceMappingURL=system-tray.service.js.map
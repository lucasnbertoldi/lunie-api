"use strict";
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
    result["default"] = mod;
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs = __importStar(require("fs"));
const config_model_1 = require("./config.model");
const environment_1 = require("../../common/environment");
const logger_1 = require("../../common/logger");
const control_1 = require("../control/control");
class ConfigService {
    constructor() {
        this.config = new config_model_1.Config();
    }
    getConfig(users = false) {
        if (!this.config.setUp) {
            try {
                let fileString = fs.readFileSync(environment_1.environment.path + environment_1.environment.fileConfig, 'utf8');
                this.config = JSON.parse(fileString);
            }
            catch (err) {
                if (err.errno == -4058) {
                    logger_1.logger.info("The configuration file is not found.");
                }
                this.config = new config_model_1.Config();
            }
        }
        let config = JSON.parse(JSON.stringify(this.config));
        if (!config.modeControlList) {
            config.modeControlList = control_1.MODE_LIST;
        }
        if (config.modeControlList.length == 0) {
            config.modeControlList = control_1.MODE_LIST;
        }
        if (!config.modeInterfaceList) {
            config.modeInterfaceList = control_1.MODE_LIST;
        }
        if (config.modeInterfaceList.length == 0) {
            config.modeInterfaceList = control_1.MODE_LIST;
        }
        if (!config.commandRemoteControlList) {
            config.commandRemoteControlList = [];
        }
        if (!users) {
            config.userList = [];
        }
        return config;
    }
    saveConfig(config) {
        fs.writeFileSync(environment_1.environment.fileConfig, JSON.stringify(config));
        this.config = config;
    }
}
ConfigService.instance = new ConfigService();
exports.ConfigService = ConfigService;
//# sourceMappingURL=config.service.js.map
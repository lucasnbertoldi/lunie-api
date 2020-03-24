"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const router_1 = require("../../common/router");
const config_service_1 = require("./config.service");
const user_service_1 = require("../user/user.service");
const mouse_1 = require("../mouse/mouse");
const keyboad_1 = require("../keyboard/keyboad");
const automation_1 = require("../automation/automation");
const tv_control_1 = require("../tv-control/tv-control");
class ConfigRouter extends router_1.Router {
    constructor() {
        super("/config/");
    }
    applyRoutes(application) {
        application.get(this.basePath, (req, resp, next) => {
            resp.json(config_service_1.ConfigService.instance.getConfig());
            next(false);
        });
        application.post(this.basePath + "first-access/master-user", (req, resp, next) => {
            try {
                user_service_1.UserService.instance.saveMasterUser(req.body.password);
                resp.json(config_service_1.ConfigService.instance.getConfig());
                next(false);
            }
            catch (err) {
                next(err);
            }
        });
        application.post(this.basePath + "master-user", (req, resp, next) => {
            try {
                user_service_1.UserService.instance.updateMasterUser(req.body.oldPassword, req.body.newPassword);
                resp.json(config_service_1.ConfigService.instance.getConfig());
                next(false);
            }
            catch (err) {
                next(err);
            }
        });
        application.get(this.basePath + "info", (req, resp, next) => {
            try {
                let config = config_service_1.ConfigService.instance.getConfig(true);
                if (!config.modeList) {
                    config.modeList = tv_control_1.MODE_LIST;
                    config_service_1.ConfigService.instance.saveConfig(config);
                }
                if (config.modeList.length == 0) {
                    config.modeList = tv_control_1.MODE_LIST;
                    config_service_1.ConfigService.instance.saveConfig(config);
                }
                resp.json({
                    mouseCommands: mouse_1.MOUSE_COMMAND_LIST,
                    keyboardCommands: keyboad_1.KEYBOARD_COMMAND_LIST,
                    automationCommands: automation_1.AUTOMATION_COMMAND_LIST,
                    modeCommands: tv_control_1.MODE_COMMAND_LIST,
                    commandRemoteControlList: config.commandRemoteControlList,
                    modeList: config.modeList
                });
                next();
            }
            catch (err) {
                next(err);
            }
        });
        application.post(this.basePath + "control-commands", (req, resp, next) => {
            try {
                let config = config_service_1.ConfigService.instance.getConfig(true);
                if (!config.commandRemoteControlList) {
                    config.commandRemoteControlList = [];
                }
                let commandAdd = req.body;
                if (commandAdd.commandList[0].type == "mode") {
                    if (commandAdd.commandList[0].command == tv_control_1.COMMAND_CHANGE_MODE.command) {
                        commandAdd.commandList[0] = tv_control_1.COMMAND_CHANGE_MODE;
                        commandAdd.mode = tv_control_1.CHANGE_MODE;
                    }
                    else {
                        commandAdd.commandList[0] = tv_control_1.COMMAND_DISABLE_CONTROL;
                        commandAdd.mode = tv_control_1.DISABLE_MODE;
                    }
                }
                config.commandRemoteControlList.push(commandAdd);
                config_service_1.ConfigService.instance.saveConfig(config);
                resp.json(config.commandRemoteControlList);
                next();
            }
            catch (err) {
                next(err);
            }
        });
        application.post(this.basePath + "change-mode", (req, resp, next) => {
            try {
                let config = config_service_1.ConfigService.instance.getConfig(true);
                if (!config.modeList) {
                    config.modeList = tv_control_1.MODE_LIST;
                }
                if (config.modeList.length == 0) {
                    config.modeList = tv_control_1.MODE_LIST;
                }
                let modeChange = req.body;
                for (let mode of config.modeList) {
                    if (mode.value == modeChange.value) {
                        mode.active = modeChange.active;
                    }
                }
                config_service_1.ConfigService.instance.saveConfig(config);
                resp.json(config.modeList);
                next();
            }
            catch (err) {
                next(err);
            }
        });
        application.del(this.basePath + "delete-command/:code", (req, resp, next) => {
            try {
                let config = config_service_1.ConfigService.instance.getConfig(true);
                let index = 0;
                for (let co of config.commandRemoteControlList) {
                    if (co.code == req.params.code)
                        break;
                    index++;
                }
                config.commandRemoteControlList.splice(index, 1);
                config_service_1.ConfigService.instance.saveConfig(config);
                resp.json(config.commandRemoteControlList);
                next();
            }
            catch (err) {
                next(err);
            }
        });
    }
}
ConfigRouter.instance = new ConfigRouter();
exports.ConfigRouter = ConfigRouter;
//# sourceMappingURL=config.router.js.map
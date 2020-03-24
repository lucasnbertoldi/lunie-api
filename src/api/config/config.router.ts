import * as restify from "restify";
import { Router } from "../../common/router";
import { ConfigService } from "./config.service";
import { UserService } from "../user/user.service";
import { MOUSE_COMMAND_LIST } from "../mouse/mouse";
import { KEYBOARD_COMMAND_LIST } from "../keyboard/keyboad";
import { AUTOMATION_COMMAND_LIST } from "../automation/automation";
import { ControlRemoteCommand, MODE_LIST, COMMAND_CHANGE_MODE, CHANGE_MODE, ControlMode, MODE_COMMAND_LIST, COMMAND_DISABLE_CONTROL, DISABLE_MODE } from "../tv-control/tv-control";
import { Config } from "./config.model";

export class ConfigRouter extends Router {
    public static readonly instance: ConfigRouter = new ConfigRouter();

    private constructor() {
        super("/config/");
    }

    applyRoutes(application: restify.Server) {
        application.get(this.basePath, (req, resp, next) => {
            resp.json(ConfigService.instance.getConfig());
            next(false);
        });
        application.post(this.basePath + "first-access/master-user", (req, resp, next) => {
            try {
                UserService.instance.saveMasterUser(req.body.password);
                resp.json(ConfigService.instance.getConfig());
                next(false);
            } catch (err) {
                next(err);
            }

        });
        application.post(this.basePath + "master-user", (req, resp, next) => {
            try {
                UserService.instance.updateMasterUser(req.body.oldPassword, req.body.newPassword);
                resp.json(ConfigService.instance.getConfig());
                next(false);
            } catch (err) {
                next(err);
            }
        });
        application.get(this.basePath + "info", (req, resp, next) => {
            try {
                let config: Config = ConfigService.instance.getConfig(true);
                if (!config.modeList) {
                    config.modeList = MODE_LIST;
                    ConfigService.instance.saveConfig(config);
                }
                if (config.modeList.length == 0) {
                    config.modeList = MODE_LIST;
                    ConfigService.instance.saveConfig(config);
                }
                resp.json({
                    mouseCommands: MOUSE_COMMAND_LIST,
                    keyboardCommands: KEYBOARD_COMMAND_LIST,
                    automationCommands: AUTOMATION_COMMAND_LIST,
                    modeCommands: MODE_COMMAND_LIST,
                    commandRemoteControlList: config.commandRemoteControlList,
                    modeList: config.modeList
                });
                next();
            } catch (err) {
                next(err);
            }
        });
        application.post(this.basePath + "control-commands", (req, resp, next) => {
            try {
                let config: Config = ConfigService.instance.getConfig(true);
                if (!config.commandRemoteControlList) {
                    config.commandRemoteControlList = [];
                }
                let commandAdd: ControlRemoteCommand = req.body;
                if (commandAdd.commandList[0].type == "mode") {
                    if (commandAdd.commandList[0].command == COMMAND_CHANGE_MODE.command) {
                        commandAdd.commandList[0] = COMMAND_CHANGE_MODE;
                        commandAdd.mode = CHANGE_MODE;
                    } else {
                        commandAdd.commandList[0] = COMMAND_DISABLE_CONTROL;
                        commandAdd.mode = DISABLE_MODE;
                    }
                }
                config.commandRemoteControlList.push(commandAdd);
                ConfigService.instance.saveConfig(config);
                resp.json(config.commandRemoteControlList);
                next();
            } catch (err) {
                next(err);
            }
        });
        application.post(this.basePath + "change-mode", (req, resp, next) => {
            try {
                let config: Config = ConfigService.instance.getConfig(true);
                if (!config.modeList) {
                    config.modeList = MODE_LIST;
                }
                if (config.modeList.length == 0) {
                    config.modeList = MODE_LIST;
                }
                let modeChange: ControlMode = req.body;
                for (let mode of config.modeList) {
                    if (mode.value == modeChange.value) {
                        mode.active = modeChange.active;
                    }
                }
                ConfigService.instance.saveConfig(config);
                resp.json(config.modeList);
                next();
            } catch (err) {
                next(err);
            }
        });
        application.del(this.basePath + "delete-command/:code", (req, resp, next) => {
            try {
                let config: Config = ConfigService.instance.getConfig(true);
                let index: number = 0;
                for (let co of config.commandRemoteControlList) {
                    if (co.code == req.params.code)
                        break;
                    index++;
                }
                config.commandRemoteControlList.splice(index, 1);
                ConfigService.instance.saveConfig(config);
                resp.json(config.commandRemoteControlList);
                next();
            } catch (err) {
                next(err);
            }
        });
    }
}
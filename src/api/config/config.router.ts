import * as restify from "restify";
import { Router } from "../../common/router";
import { ConfigService } from "./config.service";
import { UserService } from "../user/user.service";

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
    }
}
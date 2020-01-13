"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const router_1 = require("../../common/router");
const config_service_1 = require("./config.service");
const user_service_1 = require("../user/user.service");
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
    }
}
ConfigRouter.instance = new ConfigRouter();
exports.ConfigRouter = ConfigRouter;
//# sourceMappingURL=config.router.js.map
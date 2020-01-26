"use strict";
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
    result["default"] = mod;
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const router_1 = require("../../common/router");
const user_model_1 = require("./user.model");
const user_service_1 = require("./user.service");
const environment_1 = require("../../common/environment");
const restify_errors_1 = require("restify-errors");
const jwt = __importStar(require("jsonwebtoken"));
const authz_handler_1 = require("../../security/authz.handler");
const system_tray_service_1 = require("../system-tray/system-tray.service");
class UserRouter extends router_1.Router {
    constructor() {
        super("/user/");
    }
    applyRoutes(application) {
        application.post(`${this.basePath}login`, (req, resp, next) => {
            let login = req.body.login;
            let password = req.body.password;
            let user = user_service_1.UserService.instance.getUserByLogin(login);
            if (user) {
                if (user_service_1.UserService.instance.isAuthorized(login, password)) {
                    let token = jwt.sign({ iss: 'lunie-api', sub: login }, environment_1.environment.security.apiSecret);
                    token = "Bearer " + token;
                    resp.json({ login, accessToken: token });
                    user_service_1.UserService.instance.logginUser(user, token);
                    system_tray_service_1.SystemTrayService.instance.notify("Tem um novo usuário aqui: " + user.login);
                    next();
                }
                else {
                    return next(new restify_errors_1.NotAuthorizedError("A senha de " + login + " não é essa!"));
                }
            }
            else {
                return next(new restify_errors_1.NotAuthorizedError("O usuário " + login + " não existe!"));
            }
        });
        application.post(`${this.basePath}update-token`, [authz_handler_1.authorize(user_model_1.User.MASTER_PROFILE), (req, resp, next) => {
                let login = req.body.login;
                let token = req.body.token;
                let user = user_service_1.UserService.instance.getUserByLogin(login);
                if (user) {
                    user_service_1.UserService.instance.logginUser(user, token);
                    resp.json({ ok: "ok" });
                    next();
                }
                else {
                    return next(new restify_errors_1.NotAuthorizedError("O usuário " + login + " não existe!"));
                }
            }]);
    }
}
UserRouter.instance = new UserRouter();
exports.UserRouter = UserRouter;
//# sourceMappingURL=user.router.js.map
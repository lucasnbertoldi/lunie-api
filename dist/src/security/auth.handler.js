"use strict";
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
    result["default"] = mod;
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const restify_errors_1 = require("restify-errors");
const environment_1 = require("../common/environment");
const user_service_1 = require("../api/user/user.service");
const jwt = __importStar(require("jsonwebtoken"));
exports.authenticate = (req, resp, next) => {
    let login = req.body.login;
    let password = req.body.password;
    let user = user_service_1.UserService.instance.getUserByLogin(login);
    if (user) {
        if (user_service_1.UserService.instance.isAuthorized(login, password)) {
            const token = jwt.sign({ iss: 'lunie-api', sub: login }, environment_1.environment.security.apiSecret);
            resp.json({ login, accessToken: token });
            next();
        }
        else {
            return next(new restify_errors_1.NotAuthorizedError("A senha de " + login + " não é essa!"));
        }
    }
    else {
        return next(new restify_errors_1.NotAuthorizedError("O usuário " + login + " não existe!"));
    }
};
//# sourceMappingURL=auth.handler.js.map
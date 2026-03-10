"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const restify_errors_1 = require("restify-errors");
const user_service_1 = require("../api/user/user.service");
exports.authorize = (...profiles) => {
    return (req, resp, next) => {
        const authenticatedReq = req;
        if (authenticatedReq.authenticated !== undefined && user_service_1.UserService.instance.hasAnyProfile(authenticatedReq.authenticated, profiles)) {
            next();
        }
        else {
            next(new restify_errors_1.ForbiddenError("Você não tem permissão para acessar isso daqui."));
        }
    };
};
exports.authorizeWebSocket = (data) => new Promise((resolve, reject) => {
    if (data)
        if (data.Authorization)
            if (data.Authorization.token)
                if (user_service_1.UserService.instance.getLoggedUserByToken(data.Authorization.token)) {
                    resolve(data.message);
                }
    resolve();
});
//# sourceMappingURL=authz.handler.js.map
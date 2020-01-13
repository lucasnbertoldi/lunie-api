import * as restify from "restify";
import { Router } from "../../common/router";
import { User } from "./user.model";
import { UserService } from "./user.service";
import { environment } from "../../common/environment";
import { NotAuthorizedError } from "restify-errors";
import * as jwt from "jsonwebtoken"
import { authorize } from "../../security/authz.handler";

export class UserRouter extends Router {

    public static readonly instance: UserRouter = new UserRouter();

    private constructor() {
        super("/user/");
    }

    applyRoutes(application: restify.Server) {
        application.post(`${this.basePath}login`, (req, resp, next) => {
            let login: string = req.body.login;
            let password: string = req.body.password;
            let user: User = UserService.instance.getUserByLogin(login);
            if (user) {
                if (UserService.instance.isAuthorized(login, password)) {
                    let token = jwt.sign(<any>{ iss: 'lunie-api', sub: login }, environment.security.apiSecret);
                    token = "Bearer " + token;
                    resp.json({ login, accessToken: token });
                    UserService.instance.logginUser(user, token);
                    next();
                } else {
                    return next(new NotAuthorizedError("A senha de " + login + " não é essa!"));
                }
            } else {
                return next(new NotAuthorizedError("O usuário " + login + " não existe!"));
            }
        });
        application.post(`${this.basePath}update-token`, [authorize('master'), (req, resp, next) => { 
            let login: string = req.body.login;
            let token: string = req.body.token;
            let user: User = UserService.instance.getUserByLogin(login);
            if (user) {
                UserService.instance.logginUser(user, token);
                resp.json({ ok: "ok" });
                next();
            } else {
                return next(new NotAuthorizedError("O usuário " + login + " não existe!"));
            }
        }]);
    }
}
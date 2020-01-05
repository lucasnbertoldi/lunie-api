import * as restify from "restify";
import { ForbiddenError } from "restify-errors";
import { UserService } from "../api/user/user.service";
import { extractToken } from "./token.parser";
import * as jwt from "jsonwebtoken"
import { environment } from "../common/environment";

export const authorize: (...profiles: string[]) => restify.RequestHandler = (...profiles) => {
    return (req, resp, next) => {
        if (req.authenticated !== undefined && UserService.instance.hasAnyProfile(req.authenticated, profiles)) {
            next();
        } else {
            next(new ForbiddenError("Você não tem permissão para acessar isso daqui."));
        }
    }
}

export const authorizeWebSocket: (data: any) => Promise<any> = (data: any) => new Promise((resolve, reject) => { 
    if (data)
        if (data.Authorization)
            if (data.Authorization.token)
                if (UserService.instance.getLoggedUserByToken(data.Authorization.token)){
                    resolve(data.message);
                }
                    
    resolve();
});
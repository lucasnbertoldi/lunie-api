import * as restify from "restify";
import * as jwt from "jsonwebtoken"
import { environment } from "../common/environment";
import { UserService } from "../api/user/user.service";
import { User } from "../api/user/user.model";

type AuthenticatedRequest = restify.Request & {
    authenticated?: User;
};

export const tokenParser: restify.RequestHandler = (req, resp, next) => {
    const token = extractTokenByRequest(req);
    if (token) {
        jwt.verify(token, environment.security.apiSecret, applyBearer(req, next));
    } else {
        next();
    }
}

function extractTokenByRequest(req: restify.Request): string {
    const authorization = req.header("Authorization");
    return extractToken(authorization);
}

export const extractToken: (authorization: string) => string = (authorization: string) => {
    let token: string = undefined;
    if (authorization) {
        const parts: string[] = authorization.split(" ");
        if (parts.length === 2 && parts[0] === "Bearer") {
            return parts[1];
        }
    }
    return token;
}

function applyBearer(req: restify.Request, next: restify.Next): (error: any, decoded: any) => void {
    return (error, decoder) => {
        if (decoder) {
            let user: User = UserService.instance.getUserByLogin(decoder.sub);
            if (user) {
                const authenticatedReq: AuthenticatedRequest = req as AuthenticatedRequest;
                authenticatedReq.authenticated = user;
            }
            next();
        } else {
            next();
        }
    }
}
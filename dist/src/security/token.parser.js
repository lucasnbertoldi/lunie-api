"use strict";
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
    result["default"] = mod;
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const jwt = __importStar(require("jsonwebtoken"));
const environment_1 = require("../common/environment");
const user_service_1 = require("../api/user/user.service");
exports.tokenParser = (req, resp, next) => {
    const token = extractTokenByRequest(req);
    if (token) {
        jwt.verify(token, environment_1.environment.security.apiSecret, applyBearer(req, next));
    }
    else {
        next();
    }
};
function extractTokenByRequest(req) {
    const authorization = req.header("Authorization");
    return exports.extractToken(authorization);
}
exports.extractToken = (authorization) => {
    let token = undefined;
    if (authorization) {
        const parts = authorization.split(" ");
        if (parts.length === 2 && parts[0] === "Bearer") {
            return parts[1];
        }
    }
    return token;
};
function applyBearer(req, next) {
    return (error, decoder) => {
        if (decoder) {
            let user = user_service_1.UserService.instance.getUserByLogin(decoder.sub);
            if (user) {
                const authenticatedReq = req;
                authenticatedReq.authenticated = user;
            }
            next();
        }
        else {
            next();
        }
    };
}
//# sourceMappingURL=token.parser.js.map
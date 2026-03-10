"use strict";
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
    result["default"] = mod;
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const environment_1 = require("../../common/environment");
const bcrypt = __importStar(require("bcryptjs"));
const config_service_1 = require("../config/config.service");
const restify_errors_1 = require("restify-errors");
const user_model_1 = require("./user.model");
const jwt = __importStar(require("jsonwebtoken"));
const main_1 = require("../../../main");
const token_parser_1 = require("../../security/token.parser");
const logger_1 = require("../../common/logger");
class UserService {
    constructor() {
        this.logedUserList = [];
    }
    updateMasterUser(oldPassword, newPassword) {
        if (UserService.instance.isAuthorized('lunie', oldPassword)) {
            let user = new user_model_1.User();
            user.login = "lunie";
            user.password = newPassword;
            user.profile = user_model_1.User.MASTER_PROFILE;
            this.saveUser(user);
        }
        else {
            throw new restify_errors_1.BadRequestError("A minha senha mestre não tá correta. Tenta digitar de novo.");
        }
    }
    saveMasterUser(password) {
        let user = new user_model_1.User();
        user.login = environment_1.environment.security.masterUserLogin;
        user.profile = user_model_1.User.MASTER_PROFILE;
        user.password = password;
        if (this.getUserByLogin(environment_1.environment.security.masterUserLogin)) {
            throw new restify_errors_1.BadRequestError("Já existe um usuário master.");
        }
        this.saveUser(user);
    }
    saveUser(newUser) {
        let updatePassword = false;
        if (newUser.password) {
            newUser.password = this.hashPassword(newUser.password);
            updatePassword = true;
        }
        let config = config_service_1.ConfigService.instance.getConfig(true);
        let found = false;
        for (let user of config.userList) {
            if (user.login == newUser.login) {
                if (newUser.password) {
                    user.login = newUser.login;
                    user.profile = newUser.profile;
                    if (updatePassword) {
                        user.password = newUser.password;
                    }
                }
                found = true;
            }
        }
        if (!found) {
            if (!updatePassword) {
                throw new Error("Para criar um Usuário é necessário uma senha.");
            }
            config.userList.push(newUser);
        }
        config.setUp = true;
        config_service_1.ConfigService.instance.saveConfig(config);
    }
    getUserByLogin(login) {
        let config = config_service_1.ConfigService.instance.getConfig(true);
        for (let user of config.userList) {
            if (user.login == login)
                return user;
        }
        return null;
    }
    isAuthorized(login, password) {
        let user = this.getUserByLogin(login);
        if (user) {
            return bcrypt.compareSync(password, user.password);
        }
        return false;
    }
    hashPassword(password) {
        return bcrypt.hashSync(password, environment_1.environment.security.saltRounds);
    }
    hasAnyProfile(user, profiles) {
        for (let profile of profiles) {
            if (profile == user.profile) {
                return true;
            }
        }
        return false;
    }
    isLogged(socket) {
        for (let userLoged of this.logedUserList) {
            if (userLoged.socket == socket) {
                return true;
            }
        }
        return false;
    }
    logginUser(user, token) {
        let userLogged = user;
        for (let u of this.logedUserList) {
            if (u.user.login == user.login) {
                u.token = token;
                return;
            }
        }
        this.logedUserList.push({ user: userLogged, token: token, socket: null });
    }
    setSocketOnLoggedUser(login, socket) {
        for (let u of this.logedUserList) {
            if (u.user.login == login) {
                u.socket = socket;
                return;
            }
        }
    }
    getLoggedUserByToken(token) {
        for (let u of this.logedUserList) {
            if (u.token == token) {
                return u;
            }
        }
        return null;
    }
    verifyLoggedUsers() {
        let validSocketList = [];
        for (let u of this.logedUserList) {
            try {
                let code = jwt.verify(token_parser_1.extractToken(u.token), environment_1.environment.security.apiSecret);
                validSocketList.push(u.socket);
            }
            catch (err) {
                this.loggoutUser(u);
                logger_1.logger.error(err);
            }
        }
        for (let socket of main_1.SERVER.serverWebSocket.conectionList) {
            let index = validSocketList.indexOf(socket);
            if (index == -1) {
                socket.emit('authenticate-error', { logged: false });
            }
        }
    }
    loggoutUser(user) {
        let index = this.logedUserList.indexOf(user);
        if (index >= 0)
            this.logedUserList.splice(this.logedUserList.indexOf(user), 1);
    }
}
UserService.instance = new UserService();
exports.UserService = UserService;
//# sourceMappingURL=user.service.js.map
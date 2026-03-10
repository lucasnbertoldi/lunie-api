import { environment } from "../../common/environment";
import * as bcrypt from "bcryptjs";
import { ConfigService } from "../config/config.service";
import { Config } from "../config/config.model";
import { BadRequestError } from "restify-errors";
import { User, LoggedUser } from "./user.model";
import * as jwt from "jsonwebtoken"
import { SERVER } from "../../../main";
import { extractToken } from "../../security/token.parser";
import { SystemTrayService } from "../system-tray/system-tray.service";
import { logger } from "../../common/logger";

export class UserService {

    public static readonly instance: UserService = new UserService();

    private logedUserList: LoggedUser[] = [];

    private constructor() {

    }

    public updateMasterUser(oldPassword: string, newPassword: string): void {
        if (UserService.instance.isAuthorized('lunie', oldPassword)) {
            let user: User = new User();
            user.login = "lunie";
            user.password = newPassword;
            user.profile = User.MASTER_PROFILE;
            this.saveUser(user);
        } else {
            throw new BadRequestError("A minha senha mestre não tá correta. Tenta digitar de novo.");
        }
    }

    public saveMasterUser(password: string): void {
        let user: User = new User();
        user.login = environment.security.masterUserLogin;
        user.profile = User.MASTER_PROFILE;
        user.password = password;
        if (this.getUserByLogin(environment.security.masterUserLogin)) {
            throw new BadRequestError("Já existe um usuário master.");
        }
        this.saveUser(user);
    }

    public saveUser(newUser: User): void {
        let updatePassword: boolean = false;
        if (newUser.password) {
            newUser.password = this.hashPassword(newUser.password);
            updatePassword = true;
        }
        let config: Config = ConfigService.instance.getConfig(true);
        let found: boolean = false;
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
        ConfigService.instance.saveConfig(config);
    }

    public getUserByLogin(login: string): User {
        let config: Config = ConfigService.instance.getConfig(true);
        for (let user of config.userList) {
            if (user.login == login)
                return user;
        }
        return null;
    }

    public isAuthorized(login: string, password: string): boolean {
        let user: User = this.getUserByLogin(login);
        if (user) {
            return bcrypt.compareSync(password, user.password);
        }
        return false;
    }



    private hashPassword(password: string): string {
        return bcrypt.hashSync(password, environment.security.saltRounds);
    }


    public hasAnyProfile(user: User, profiles: string[]): boolean {
        for (let profile of profiles) {
            if (profile == user.profile) {
                return true;
            }
        }
        return false;
    }

    public isLogged(socket: SocketIO.Socket): boolean {
        for (let userLoged of this.logedUserList) {
            if (userLoged.socket == socket) {
                return true;
            }
        }
        return false;
    }

    public logginUser(user: User, token: string): void {
        let userLogged: User = user;
        for (let u of this.logedUserList) {
            if (u.user.login == user.login) {
                u.token = token;
                return;
            }
        }
        this.logedUserList.push({ user: userLogged, token: token, socket: null });        
    }

    public setSocketOnLoggedUser(login: string, socket: SocketIO.Socket): void {
        for (let u of this.logedUserList) {
            if (u.user.login == login) {
                u.socket = socket;
                return;
            }
        }
    }

    public getLoggedUserByToken(token: string): LoggedUser {
        for (let u of this.logedUserList) {
            if (u.token == token) {
                return u;
            }
        }
        return null;
    }

    public verifyLoggedUsers(): void { 
        let validSocketList: SocketIO.Socket[] = [];
        for (let u of this.logedUserList) {
            try {
                let code = jwt.verify(extractToken(u.token), environment.security.apiSecret);
                validSocketList.push(u.socket);
            } catch (err) {
                this.loggoutUser(u);
                logger.error(err);
            }
        }
        for (let socket of SERVER.serverWebSocket.conectionList) {
            let index: number = validSocketList.indexOf(socket);
            if (index == -1) {
                socket.emit('authenticate-error', { logged: false });
            }
        }
    }

    public loggoutUser(user: LoggedUser): void {
        let index: number = this.logedUserList.indexOf(user);
        if (index >= 0)
            this.logedUserList.splice(this.logedUserList.indexOf(user), 1);
    }

}
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
}
User.ADM_PROFILE = "adm";
User.MASTER_PROFILE = "master";
exports.User = User;
class LoggedUser {
    constructor(user, token) {
        this.user = user;
        this.token = token;
    }
}
exports.LoggedUser = LoggedUser;
//# sourceMappingURL=user.model.js.map
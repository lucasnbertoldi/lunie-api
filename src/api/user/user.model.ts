export class User {

    public static ADM_PROFILE: string = "adm";
    public static MASTER_PROFILE: string = "master";

    login: string;
    password: string;
    lastLogin: string;
    profile: string;
}


export class LoggedUser {
    user: User;
    socket: SocketIO.Socket;
    token: string;

    constructor(user: User, token: string) {
        this.user = user;
        this.token = token;
    }
}
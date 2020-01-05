import { User } from "../user/user.model";

export class Config {
    
    userList: User[];
    setUp: boolean;

    constructor(){
        this.userList = [];
        this.setUp = false;
    }
}
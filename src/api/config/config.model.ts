import { User } from "../user/user.model";
import { ControlRemoteCommand, ControlMode } from "../tv-control/tv-control";

export class Config {

    userList: User[];
    setUp: boolean;
    commandRemoteControlList: ControlRemoteCommand[];
    modeControlList: ControlMode[];
    modeInterfaceList: ControlMode[];

    constructor() {
        this.userList = [];
        this.setUp = false;
        this.commandRemoteControlList = [];
        this.modeControlList = [];
        this.modeInterfaceList = [];
    }
}
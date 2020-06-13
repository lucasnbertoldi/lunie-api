import * as fs from 'fs';
import { Config } from './config.model';
import { environment } from '../../common/environment';
import * as os from "os";
import { logger } from '../../common/logger';
import { MODE_LIST } from '../control/control';

export class ConfigService {

    public static readonly instance: ConfigService = new ConfigService();

    private config: Config = new Config();

    private constructor() {

    }
    
    getConfig(users: boolean = false): Config {
        if (!this.config.setUp) {
            try {
                let fileString = fs.readFileSync(environment.path + environment.fileConfig, 'utf8');
                this.config = JSON.parse(fileString);
            } catch (err) {
                if (err.errno == -4058) {
                    logger.info("The configuration file is not found.");
                }
                this.config = new Config();
            }
        }
        let config: Config = JSON.parse(JSON.stringify(this.config));
        if (!config.modeControlList) {
            config.modeControlList = MODE_LIST;
        }
        if (config.modeControlList.length == 0) {
            config.modeControlList = MODE_LIST;
        }
        if (!config.modeInterfaceList) {
            config.modeInterfaceList = MODE_LIST;
        }
        if (config.modeInterfaceList.length == 0) {
            config.modeInterfaceList = MODE_LIST;
        }
        if (!config.commandRemoteControlList) {
            config.commandRemoteControlList = [];
        }
        if (!users) {
            config.userList = [];
        }
        return config;
    }

    saveConfig(config: Config): void {
        fs.writeFileSync(environment.fileConfig, JSON.stringify(config));
        this.config = config;
    }
}
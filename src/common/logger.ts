import * as bunyan from "bunyan";
import * as fs from "fs";
import { environment } from "./environment";

const logPath = environment.path + 'logs/logs.json';
fs.mkdirSync(environment.path + 'logs', { recursive: true });

export const logger = bunyan.createLogger({
    // nome do log
    name: environment.log.name,
    streams: [
        {
            level: (<any>bunyan).resolveLevel(environment.log.level),
            stream: process.stdout      // log INFO and above to stdout
        },
        {
            level: (<any>bunyan).resolveLevel(environment.log.level),
            path: logPath,  // log ERROR and above to a file
            period: '1d',   // daily rotation
            count: 3        // keep 3 back copies
        }
    ]
},
);

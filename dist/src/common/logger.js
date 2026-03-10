"use strict";
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
    result["default"] = mod;
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const bunyan = __importStar(require("bunyan"));
const fs = __importStar(require("fs"));
const environment_1 = require("./environment");
const logPath = environment_1.environment.path + 'logs/logs.json';
fs.mkdirSync(environment_1.environment.path + 'logs', { recursive: true });
exports.logger = bunyan.createLogger({
    // nome do log
    name: environment_1.environment.log.name,
    streams: [
        {
            level: bunyan.resolveLevel(environment_1.environment.log.level),
            stream: process.stdout // log INFO and above to stdout
        },
        {
            level: bunyan.resolveLevel(environment_1.environment.log.level),
            path: logPath,
            period: '1d',
            count: 3 // keep 3 back copies
        }
    ]
});
//# sourceMappingURL=logger.js.map
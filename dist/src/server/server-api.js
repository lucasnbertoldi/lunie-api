"use strict";
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
    result["default"] = mod;
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const restify = __importStar(require("restify"));
const environment_1 = require("../common/environment");
class ServerAPI {
    initRoutes() {
        return new Promise((resolve, reject) => {
            try {
                this.application = restify.createServer();
                this.application.listen(environment_1.environment.serverApi.port, () => {
                    resolve(this.application);
                });
            }
            catch (error) {
                reject(error);
            }
        });
    }
    bootstrap() {
        return this.initRoutes();
    }
    shutDown() {
        return new Promise((resolve, reject) => {
            if (this.application) {
                try {
                    this.application.close(() => {
                        resolve();
                    });
                }
                catch (error) {
                    reject(error);
                }
            }
            else {
                resolve();
            }
        });
    }
}
exports.ServerAPI = ServerAPI;
//# sourceMappingURL=server-api.js.map
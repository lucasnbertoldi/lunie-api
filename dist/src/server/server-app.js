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
class ServerAPP {
    initServer() {
        return new Promise((resolve, reject) => {
            try {
                this.application = restify.createServer();
                this.application.get('*', restify.plugins.serveStatic({
                    directory: environment_1.environment.path + environment_1.environment.publicApp,
                    default: 'index.html'
                }));
                this.application.listen(environment_1.environment.serverApp.port, () => {
                    resolve();
                });
            }
            catch (error) {
                reject(error);
            }
        });
    }
    bootstrap() {
        return this.initServer();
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
exports.ServerAPP = ServerAPP;
//# sourceMappingURL=server-app.js.map
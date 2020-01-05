"use strict";
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
    result["default"] = mod;
    return result;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const restify = __importStar(require("restify"));
const environment_1 = require("../common/environment");
const restify_cors_middleware_1 = __importDefault(require("restify-cors-middleware"));
const token_parser_1 = require("../security/token.parser");
const user_router_1 = require("../api/user/user.router");
const config_router_1 = require("../api/config/config.router");
class ServerAPI {
    initRoutes() {
        return new Promise((resolve, reject) => {
            try {
                this.application = restify.createServer();
                // Opções do cors
                const corsOptions = {
                    // tempo para o cliente fazer a renovação
                    preflightMaxAge: 10,
                    // origens permitidas
                    origins: ["*"],
                    // headers permitidos
                    allowHeaders: ["Authorization"],
                    // headers expostos para os scripts usarem
                    exposeHeaders: ["x-custom-header"]
                };
                const cors = restify_cors_middleware_1.default(corsOptions);
                this.application.pre(cors.preflight);
                this.application.use(cors.actual);
                this.application.use(restify.plugins.bodyParser());
                user_router_1.UserRouter.instance.applyRoutes(this.application);
                config_router_1.ConfigRouter.instance.applyRoutes(this.application);
                this.application.use(token_parser_1.tokenParser);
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
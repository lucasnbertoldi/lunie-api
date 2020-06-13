import * as restify from "restify"
import { environment } from "../common/environment";
import corsMiddleware from "restify-cors-middleware";
import { CorsMiddleware, Options } from "restify-cors-middleware";
import { tokenParser } from "../security/token.parser";
import { UserRouter } from "../api/user/user.router";
import { ConfigRouter } from "../api/config/config.router";

export class ServerAPI {
    application: restify.Server;

    private initRoutes(): Promise<restify.Server> {
        return new Promise((resolve, reject) => {
            try {
                this.application = restify.createServer();
                // Opções do cors
                const corsOptions: Options = {
                    // tempo para o cliente fazer a renovação
                    preflightMaxAge: 10,
                    // origens permitidas
                    origins: ["*"],
                    // headers permitidos
                    allowHeaders: ["Authorization"],
                    // headers expostos para os scripts usarem
                    exposeHeaders: ["x-custom-header"]
                };

                const cors: CorsMiddleware = corsMiddleware(corsOptions);
                this.application.pre(cors.preflight);
                this.application.use(cors.actual);
                this.application.use(restify.plugins.bodyParser());
                UserRouter.instance.applyRoutes(this.application);
                ConfigRouter.instance.applyRoutes(this.application);                
                this.application.use(tokenParser);
                this.application.listen(environment.serverApi.port, () => {
                    resolve(this.application);
                });

            } catch (error) {
                reject(error);
            }
        });
    }

    bootstrap(): Promise<restify.Server> {
        return this.initRoutes();
    }

    shutDown(): Promise<void> {
        return new Promise((resolve, reject) => {
            if (this.application) {
                try {
                    this.application.close(() => {
                        resolve();
                    });
                } catch (error) {
                    reject(error);
                }
            } else {
                resolve();
            }
        });
    }
}
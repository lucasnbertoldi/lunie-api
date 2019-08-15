import * as restify from "restify"
import { environment } from "../common/environment";

export class ServerAPI {
    application: restify.Server;

    private initRoutes(): Promise<restify.Server> {
        return new Promise((resolve, reject) => {
            try {
                this.application = restify.createServer();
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
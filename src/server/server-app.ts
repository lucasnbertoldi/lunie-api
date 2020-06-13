
import * as restify from "restify"
import { environment } from "../common/environment";

export class ServerAPP {
    application: restify.Server;

    private initServer(): Promise<void> {
        return new Promise((resolve, reject) => {
            try {
                this.application = restify.createServer();
                this.application.get('*', restify.plugins.serveStatic({
                    directory: environment.path + environment.publicApp,
                    default: 'index.html'
                }));
                this.application.listen(environment.serverApp.port, () => {
                    resolve();
                });
            } catch (error) {
                reject(error);
            }
        });
    }

    bootstrap(): Promise<void> {
        return this.initServer();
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
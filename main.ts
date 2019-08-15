import { Server } from "./src/server/server";

const server: Server = new Server();

server.bootstrap().catch(error => {
    console.error(error);
    process.exit(1);
});

export const environment = {
    address: "http://localhost:",
    serverApi: { port: process.env.SERVER_API_PORT || 3000 },
    serverApp: { port: process.env.SERVER_APP_PORT || 80 }
}
import "jest"
import request from "supertest";
import { environment } from "../common/environment"

test("Server APP Front-End Test", () => {
    return request(environment.address + environment.serverApp.port).get("/").then(response => {
        expect(response.status).toBe(200);
        expect(response.get("Content-Type")).toBe("text/html");
    });
})
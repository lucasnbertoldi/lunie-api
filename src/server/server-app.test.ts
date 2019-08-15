import "jest"
import request from "supertest";
import { getGlobalVariable } from "../test/global";

test("Server APP Front-End Test", () => {
    return request(getGlobalVariable("address") + getGlobalVariable("serverAPPPort")).get("/").then(response => {
        expect(response.status).toBe(200);
        expect(response.get("Content-Type")).toBe("text/html");
    });
})
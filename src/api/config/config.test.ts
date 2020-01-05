import "jest"
import request from "supertest";
import { getGlobalVariable } from "../../test/global";

test("First config verification Test", () => {
    return request(getGlobalVariable("address") + getGlobalVariable("serverAPIPort")).get("/config/").then(response => {
        expect(response.status).toBe(200);
        expect(response.body).toBeDefined();
        expect(response.body).toHaveProperty('userList');
        expect(response.body.userList).toHaveLength(0);
        expect(response.body).toHaveProperty('setUp');
        expect(response.body.setUp).toBe(false);
    });
});

test("First Access Test", () => {
    return request(getGlobalVariable("address") + getGlobalVariable("serverAPIPort")).post("/config/first-access/master-user").send({ password: '123' })
        .then(response => {
            expect(response.status).toBe(200);
            expect(response.body).toBeDefined();
            expect(response.body).toHaveProperty('userList');
            expect(response.body.userList).toHaveLength(0);
            expect(response.body).toHaveProperty('setUp');
            expect(response.body.setUp).toBe(true);
        });
});

test("First Access 2", () => {
    return request(getGlobalVariable("address") + getGlobalVariable("serverAPIPort")).post("/config/first-access/master-user").send({ password: '123' })
        .then(response => {
            expect(response.status).toBe(400);
        });
});
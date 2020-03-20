"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const serial_service_1 = require("../serial/serial.service");
class AutomationService {
    constructor() { }
    changeLight() {
        serial_service_1.SerialService.instance.sendCommand("light");
    }
}
AutomationService.instance = new AutomationService();
exports.AutomationService = AutomationService;
//# sourceMappingURL=automation.service.js.map
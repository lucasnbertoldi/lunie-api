"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const serialport_1 = __importDefault(require("serialport"));
const rxjs_1 = require("rxjs");
const logger_1 = require("../../common/logger");
const serial_1 = require("./serial");
class SerialService {
    constructor() {
        this.subjectDataSerial = new rxjs_1.Subject();
        this.observableDataSerial = this.subjectDataSerial.asObservable();
        this.subjectDisconnected = new rxjs_1.Subject();
        this.serialStatus = new serial_1.SerialStatus();
        this.serialStatus.status = SerialService.STATUS_NOT_CONNECTED;
        this.subjectDisconnected.subscribe((data) => {
            logger_1.logger.warn("Serial disconnected on port ", data.path);
        });
    }
    getPortList() {
        return new rxjs_1.Observable(sub => {
            serialport_1.default.list().then((data) => {
                sub.next(data);
                sub.complete();
            }).catch(error => {
                sub.error(error);
            });
        });
    }
    connect() {
        this.connecting = true;
        if (this.port) {
            this.port.close();
        }
        return new rxjs_1.Observable(sub => {
            this.getPortList().subscribe((data) => {
                if (data.length > 0) {
                    let portInfo = data[0];
                    this.port = new serialport_1.default(portInfo.path, {
                        baudRate: 9600
                    });
                    this.port.on('error', (err) => {
                        this.connecting = false;
                        this.serialStatus.port = null;
                        sub.error(err);
                    });
                    this.port.on('open', () => {
                        this.connecting = false;
                        this.serialStatus.port = portInfo.path;
                        sub.next(portInfo);
                        sub.complete();
                    });
                    this.port.on('data', (data) => {
                        this.subjectDataSerial.next(data.toString('utf8'));
                    });
                    this.port.on('close', (err) => {
                        this.connecting = false;
                        this.serialStatus.port = null;
                        this.subjectDisconnected.next(portInfo);
                        sub.error(err);
                    });
                }
                else {
                    this.connecting = false;
                    sub.error("No serial port found.");
                }
            }, error => {
                this.connecting = false;
                this.serialStatus.port = null;
                sub.error(error);
            });
        });
    }
    sendCommand(command) {
        if (this.getStatus().status == SerialService.STATUS_CONNECTED)
            this.port.write("_" + command + "-");
    }
    getStatus() {
        let status;
        if (this.connecting) {
            status = SerialService.STATUS_CONNECTING;
        }
        else {
            if (this.port) {
                status = this.port.isOpen ? SerialService.STATUS_CONNECTED : SerialService.STATUS_NOT_CONNECTED;
            }
            else {
                status = SerialService.STATUS_NOT_CONNECTED;
            }
        }
        this.serialStatus.status = status;
        return this.serialStatus;
    }
}
SerialService.instance = new SerialService();
SerialService.STATUS_CONNECTING = 'connecting';
SerialService.STATUS_CONNECTED = 'connected';
SerialService.STATUS_NOT_CONNECTED = 'not-connected';
exports.SerialService = SerialService;
//# sourceMappingURL=serial.service.js.map
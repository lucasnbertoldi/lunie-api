import SerialPort from "serialport";
import { Observable, Subject } from "rxjs";
import { logger } from "../../common/logger";
import { SerialStatus } from "./serial";



export class SerialService {
    public static readonly instance: SerialService = new SerialService();

    private subjectDataSerial: Subject<string> = new Subject<string>();
    public observableDataSerial: Observable<string> = this.subjectDataSerial.asObservable();

    private subjectDisconnected: Subject<SerialPort.PortInfo> = new Subject<SerialPort.PortInfo>();

    private port: SerialPort;
    private connecting: boolean;
    private serialStatus: SerialStatus = new SerialStatus();

    public static readonly STATUS_CONNECTING: string = 'connecting';
    public static readonly STATUS_CONNECTED: string = 'connected';
    public static readonly STATUS_NOT_CONNECTED: string = 'not-connected';


    private constructor() {
        this.serialStatus.status = SerialService.STATUS_NOT_CONNECTED;
        this.subjectDisconnected.subscribe((data: SerialPort.PortInfo) => {
            logger.warn("Serial disconnected on port ", data.path);
        })
    }

    getPortList(): Observable<SerialPort.PortInfo[]> {
        return new Observable<SerialPort.PortInfo[]>(sub => {
            SerialPort.list().then((data: SerialPort.PortInfo[]) => {
                sub.next(data);
                sub.complete();
            }).catch(error => {
                sub.error(error);
            });
        });
    }

    connect(): Observable<SerialPort.PortInfo> {
        this.connecting = true;
        if (this.port) {
            this.port.close();
        }
        return new Observable<SerialPort.PortInfo>(sub => {
            this.getPortList().subscribe((data: SerialPort.PortInfo[]) => {
                if (data.length > 0) {
                    let portInfo: SerialPort.PortInfo = data[0];
                    this.port = new SerialPort(portInfo.path, {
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
                    })
                    this.port.on('data', (data: Buffer) => {
                        this.subjectDataSerial.next(data.toString('utf8'));
                    });
                    this.port.on('close', (err) => {
                        this.connecting = false;
                        this.serialStatus.port = null;
                        this.subjectDisconnected.next(portInfo);
                        sub.error(err);
                    });
                } else {
                    this.connecting = false;
                    sub.error("No serial port found.");
                }
            },
                error => {
                    this.connecting = false;
                    this.serialStatus.port = null;
                    sub.error(error);
                });
        });

    }

    sendCommand(command: string): void {
        if (this.getStatus().status == SerialService.STATUS_CONNECTED)
            this.port.write("_" + command + "-");
    }

    getStatus(): SerialStatus {
        let status: string;
        if (this.connecting) {
            status = SerialService.STATUS_CONNECTING;
        } else {
            if (this.port) {
                status = this.port.isOpen ? SerialService.STATUS_CONNECTED : SerialService.STATUS_NOT_CONNECTED;
            } else {
                status = SerialService.STATUS_NOT_CONNECTED;
            }
        }
        this.serialStatus.status = status;
        return this.serialStatus;
    }


}
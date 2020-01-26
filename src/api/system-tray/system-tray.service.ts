import { environment } from '../../common/environment';
import SysTray from 'systray'
import * as fs from 'fs';
import notifier from "node-notifier"
import * as path from "path";
import { logger } from '../../common/logger';

export class SystemTrayService {

    public static readonly instance: SystemTrayService = new SystemTrayService();

    private systray: SysTray;

    private constructor() {

    }

    createTrayIcon(): void {
        logger.info("Creating system tray icon.");
        let icon = fs.readFileSync(`img/icon.${process.platform === 'win32' ? 'ico' : 'png'}`);
        this.systray = new SysTray({
            menu: {
                icon: icon.toString('base64'),
                title: "Lunie",
                tooltip: "Lunie",
                items: [{
                    title: "Fechar? :(",
                    tooltip: "Tem certeza que quer me fechar? :(",
                    checked: false,
                    enabled: true
                }]
            },
            debug: false,
            copyDir: true,
        });
        this.systray.onClick(action => {
            if (action.seq_id === 0) {
                this.systray.kill();
                process.exit(1);
            }
        })
        this.notify("Tô online pessoal!");
    }

    notify(message: string): void {
        notifier.notify({
            title: 'Lunie',
            icon: 'img/icon.png',
            message: message
        });
    }
}
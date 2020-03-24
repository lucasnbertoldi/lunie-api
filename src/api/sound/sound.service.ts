import * as loudness from "loudness";
import * as robot from "robotjs";

export class SoundService {

    public static readonly instance: SoundService = new SoundService();

    private constructor() {

    }

    getVolume(): Promise<number> {
        return loudness.getVolume();
    }

    setVolume(volume: number): Promise<void> {
        if (volume > 100) {
            volume = 100;
        }
        if (volume < 1) {
            volume = 1;
        }
        return loudness.setVolume(volume);
    }

    tapMute() {
        robot.keyTap("audio_mute");
    }

    getMute(): Promise<boolean> {
        return loudness.getMuted();
    }
}
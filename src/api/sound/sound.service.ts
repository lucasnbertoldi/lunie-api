import * as loudness from "loudness";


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

    setMute(mute: boolean): Promise<void> {
        return loudness.setMuted(mute);
    }

    getMute(): Promise<boolean> {
        return loudness.getMuted();
    }
}
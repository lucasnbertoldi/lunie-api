"use strict";
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
    result["default"] = mod;
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
const loudness = __importStar(require("loudness"));
const robot = __importStar(require("robotjs"));
class SoundService {
    constructor() {
    }
    getVolume() {
        return loudness.getVolume();
    }
    setVolume(volume) {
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
    getMute() {
        return loudness.getMuted();
    }
}
SoundService.instance = new SoundService();
exports.SoundService = SoundService;
//# sourceMappingURL=sound.service.js.map
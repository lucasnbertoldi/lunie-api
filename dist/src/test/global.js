"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let globalObj = global;
exports.getGlobalVariable = (key) => {
    if (globalObj["process"])
        if (globalObj["process"]["env"])
            if (globalObj["process"]["env"]["npm_package_jest_globals_" + key])
                return globalObj["process"]["env"]["npm_package_jest_globals_" + key];
    return null;
};
//# sourceMappingURL=global.js.map
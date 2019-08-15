let globalObj = (<any>global);
export const getGlobalVariable: (key: string) => string = (key: string) => {
    if (globalObj["process"])
        if (globalObj["process"]["env"])
            if (globalObj["process"]["env"]["npm_package_jest_globals_" + key])
                return globalObj["process"]["env"]["npm_package_jest_globals_" + key];
    return null;
}
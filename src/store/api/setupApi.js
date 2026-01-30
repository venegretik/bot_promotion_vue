import http from "./http";

const config = {
    version: [],
    language: "en_US",
    async getVersionsLol(params) {
        config.version = await http.get("/api/versions.json", params);
        config.version = config.version.data[0]
    },
    setLanguage(params) {
        config.language = params;
        return config.language
    },
    async getChampionInfo(params){
        return await http.get(`/cdn/${config.version}/data/${config.language}/champion/${params}.json`)
    },
    async getChampionsList(){
        return await http.get(`/cdn/${config.version}/data/${config.language}/champion.json`)
    },
    async getItems(){
        return await http.get(`/cdn/${config.version}/data/${config.language}/item.json`)
    }
};

export default config

const WB_BASE = 'https://api.worldbank.org/v2';

export const API = {
    async getMetric(indicatorCode, locationCode = 'SSF') {
        const url = `${WB_BASE}/country/${locationCode}/indicator/${indicatorCode}?date=2014:2024&format=json&per_page=20`;
        try {
            const res = await fetch(url);
            const data = await res.json();
            if (data && data[1]) {
                const latestValid = data[1].find(item => item.value !== null);
                if (latestValid) return latestValid.value.toFixed(1);
            }
            return "N/A";
        } catch (err) {
            return "Error";
        }
    },

    async getHistoricalMetric(indicatorCode, locationCode = 'SSF') {
        const url = `${WB_BASE}/country/${locationCode}/indicator/${indicatorCode}?date=2014:2024&format=json&per_page=100`;
        try {
            const res = await fetch(url);
            const data = await res.json();
            if (data && data[1]) {
                return data[1]
                    .filter(item => item.value !== null)
                    .map(item => ({ year: item.date, value: parseFloat(item.value.toFixed(1)) }))
                    .reverse();
            }
            return [];
        } catch (err) {
            return [];
        }
    }
};

export const CODES = {
    LAND: 'AG.LND.AGRI.ZS',
    GDP: 'NV.AGR.TOTL.ZS',
    POP: 'SP.RUR.TOTL.ZS',
    CROP_INDEX: 'AG.PRD.CROP.XD',
    AG_EMPLOYMENT: 'SL.AGR.EMPL.ZS'
};
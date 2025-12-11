const DB = {
    lastUpdated: "2025-12-08T12:00:00Z",
    stocks: [
        {
            name: "BrightFuture Academy",
            id: "x7l2df9",
            currentPrice: 38,
            availableStocks: 980,
            previousPrices: [],
            category: "education",
        },
        {
            name: "BrightFutureAcademy",
            id: "x7l2df10",
            currentPrice: 38,
            availableStocks: 980,
            previousPrices: [],
            category: "education",
        },
        {
            name: "WindCore Solutions",
            id: "v3b9qte",
            currentPrice: 61,
            availableStocks: 2200,
            previousPrices: [],
            category: "green energy",
        },
        {
            name: "QuantumShift Devices",
            id: "wb4n7ld",
            currentPrice: 91,
            availableStocks: 2600,
            previousPrices: [],
            category: "general tech",
        }]
};


export function getAllData(dataName) {
    return [...DB[dataName]]
};



export function findBy(dataName, paramsObject) {
    return DB[dataName].filter(item => {
        for (const key in paramsObject) {
            if (item[key] !== paramsObject[key]) {
                return false;
            }
        }
        return true;
    });
};



export function update(dataName, id, object) {
    const i = DB[dataName].findIndex(item => item.id === id)

    if (i !== -1) {
        DB[dataName][i] = { ...DB[dataName][i], ...object }
        DB.lastUpdated = new Date()
        return "The update was successful."
    } else {
        return "There is no record with the specified id"
    }

};


export function filterByNum(dataName, key, num, above) {
    const filteredArray = DB[dataName].filter((item) => {
        if (above === "true") {
            return (item[key] > num);
        }
        else {
            return (item[key] < num);

        }
    })
    return filteredArray

};





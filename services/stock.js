import { findBy, filterByNum, getAllData, update } from "../db/db.js"
import readlineSync from 'readline-sync';

export function searchStock(identifier) {
    const checkName = findBy("stocks", { name: identifier })
    const checkId = findBy("stocks", { id: identifier })
    return [...checkName, ...checkId]
};



export function getAllstocks(){
    return getAllData("stocks")
};



export function filterStocksByPrice(givenPrice, above) {
    if (givenPrice && Number(givenPrice)) {
        return filterByNum("stocks", "currentPrice", givenPrice, above);
    }

};



function UpdateAllstocks(category, operation, unusualStock) {
    const stocks = getAllstocks()
    stocks.forEach((stock) => {
        if (stock.category === category) {
            const percentUpload = operation === "buy" ? 0.01 : -0.01;
            const currentPrice = stock.currentPrice * (1 + percentUpload);
            const fieldsUpdate = {
                currentPrice: currentPrice,
                previousPrices: [stock.currentPrice, ...stock.previousPrices]
            }
            if (!(unusualStock === stock.id)) {
                update("stocks", stock.id, fieldsUpdate);
            }
        }
    })
};



export function OperateOnStock(operation, identifier) {
    const stock = searchStock(identifier)[0]
    const percentUpload = operation === "buy" ? 0.05 : -0.05;
    const currentPrice = stock.currentPrice * (1 + percentUpload);
    let amountStocks = Number(readlineSync.question("How many units do you want to close in this deal? "))
    const StocksUpload = operation === "buy" ? stock.availableStocks + amountStocks : stock.availableStocks-amountStocks;
    const fieldsUpdate = {
        currentPrice,
        previousPrices: [stock.currentPrice, ...stock.previousPrices],
        availableStocks: StocksUpload
    };
    update("stocks", stock.id, fieldsUpdate);
    UpdateAllstocks(stock.category, operation, stock.id);



};

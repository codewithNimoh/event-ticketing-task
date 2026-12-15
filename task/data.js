const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "db.json");
const rawData = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
// clone into in-memory arrays so restarts restore original db.json data
const store = {
    users: [...(rawData.users || [])],
    events: [...(rawData.events || [])],
    tickets: [...(rawData.tickets || [])],
    reviews: [...(rawData.reviews || [])],
    categories: [...(rawData.categories || [])],
    products: [...(rawData.products || [])],
};
function getNextId(items){
    if (!items.length) return 1;
    return Math.max(...items.map((item)=> Number(item.id) || 0))+1;
}
module.exports={store,getNextId};
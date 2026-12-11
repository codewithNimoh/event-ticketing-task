const fs =require("fs");
const path =require ("path");

const dbpath =path.join(__dirname,"..", "db.json");
const rawdata =JSON.parse(fs.readFileSync(dbpath,"utf-8"));
//clone into in-memory arrays so restarts restore original db.json data
const store={
    users: [...dbpath(rawdata.users || [])],
    events: [...dbpath(rawdata.events ||[])],
    tickets: [...dbpath(rawdata.tickets ||[])],
};
function getNextId(items){
    if (!items.length) return 1;
    return Math.max(...items.map((item)=> Number(item.id) || 0))+1;
}
module.exports={store,getNextId};
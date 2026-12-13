// Demo-only records. In the PHP/MySQL phase, this file will be replaced by database-backed data.
const demoTransactions = [
 {id:1,name:"Monthly salary",category:"Salary",date:"2026-11-28",payment:"Bank transfer",type:"income",amount:120000,icon:"↗"},
 {id:2,name:"Grocery shopping",category:"Food",date:"2026-11-27",payment:"UPI",type:"expense",amount:2450,icon:"🛒"},
 {id:3,name:"Petrol",category:"Transport",date:"2026-11-26",payment:"UPI",type:"expense",amount:1800,icon:"⛽"},
 {id:4,name:"Dinner with friends",category:"Food",date:"2026-11-24",payment:"Debit card",type:"expense",amount:1250,icon:"🍽"},
 {id:5,name:"Online shopping",category:"Shopping",date:"2026-11-22",payment:"Credit card",type:"expense",amount:4200,icon:"🛍"},
 {id:6,name:"Electricity bill",category:"Bills",date:"2026-11-19",payment:"UPI",type:"expense",amount:1650,icon:"⚡"},
 {id:7,name:"Movie tickets",category:"Entertainment",date:"2026-11-16",payment:"UPI",type:"expense",amount:750,icon:"🎬"},
 {id:8,name:"Cab ride",category:"Transport",date:"2026-11-14",payment:"Cash",type:"expense",amount:450,icon:"🚕"}
];
const categoryColors = ["#18a879","#a6b8c4","#e8b65a","#8e83d9","#e47b7e","#6aa9c6"];
function formatRupees(value){return "₹"+Number(value).toLocaleString("en-IN",{maximumFractionDigits:2});}
function formatDate(value){return new Date(value+"T00:00:00").toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"});}

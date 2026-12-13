document.addEventListener("DOMContentLoaded",()=>{
 const spendCtx=document.getElementById("spendingChart");
 if(spendCtx){new Chart(spendCtx,{type:"bar",data:{labels:["Jun","Jul","Aug","Sep","Oct","Nov"],datasets:[{label:"Income",data:[85000,92000,95000,105000,110000,120000],backgroundColor:"#18a879",borderRadius:4,barPercentage:.48},{label:"Expenses",data:[42000,39000,45000,41000,38000,35750],backgroundColor:"#b8c8d0",borderRadius:4,barPercentage:.48}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{callbacks:{label:c=>c.dataset.label+": "+formatRupees(c.raw)}}},scales:{x:{grid:{display:false},ticks:{color:"#9aa5b2",font:{size:9}}},y:{beginAtZero:true,grid:{color:"#f0f2f5"},ticks:{color:"#9aa5b2",font:{size:9},callback:v=>"₹"+(v/1000)+"k"}}}}});}
 const catCtx=document.getElementById("categoryChart");
 const categories=[{name:"Food",value:12500},{name:"Shopping",value:8500},{name:"Transport",value:6200},{name:"Bills",value:4550},{name:"Entertainment",value:4000}];
 if(catCtx){new Chart(catCtx,{type:"doughnut",data:{labels:categories.map(x=>x.name),datasets:[{data:categories.map(x=>x.value),backgroundColor:categoryColors,borderWidth:0,hoverOffset:4}]},options:{responsive:true,maintainAspectRatio:false,cutout:"76%",plugins:{legend:{display:false}}}});}
 const legend=document.getElementById("categoryLegend");
 if(legend)legend.innerHTML=categories.map((c,i)=>`<div class="category-item"><i class="category-color" style="background:${categoryColors[i]}"></i>${c.name}<strong>${formatRupees(c.value)}</strong></div>`).join("");
 const tbody=document.getElementById("recentTransactions");
 if(tbody)tbody.innerHTML=demoTransactions.slice(0,5).map(t=>`<tr><td><div class="transaction-name"><span class="transaction-icon">${t.icon}</span>${t.name}</div></td><td>${t.category}</td><td>${formatDate(t.date)}</td><td class="${t.type==="income"?"amount-positive":"amount-negative"}">${t.type==="income"?"+":"−"}${formatRupees(t.amount)}</td></tr>`).join("");
 const period=document.getElementById("periodSelect");
 if(period)period.addEventListener("change",()=>{const note=document.querySelector(".spending-panel .muted");if(note)note.textContent=period.value==="month"?"Track where your money goes":period.value==="week"?"Weekly view selected (demo data)":"Yearly view selected (demo data)";});
});

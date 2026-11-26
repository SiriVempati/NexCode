// Plain-JS cross-check of expected rows for the hard SQL problems (alasql isn't installed in this sandbox).
const dep=[[1,'Engineering'],[2,'Sales'],[3,'HR'],[4,'Legal']].map(([id,name])=>({id,name}));
const emp=[[1,'Asha',1,150,null,2015],[2,'Ben',1,120,1,2018],[3,'Chen',1,120,1,2020],[4,'Dia',2,90,1,2017],[5,'Eli',2,80,4,2019],[6,'Fay',3,70,1,2021],[7,'Gus',null,60,4,2022],[8,'Hana',2,110,1,2016]].map(([id,name,dept_id,salary,manager_id,hire_year])=>({id,name,dept_id,salary,manager_id,hire_year}));
const cus=[[1,'Acme','US'],[2,'Birch','IN'],[3,'Cobalt','US'],[4,'Delta','UK'],[5,'Echo','IN']].map(([id,name,country])=>({id,name,country}));
const ord=[[1,1,100,2023],[2,1,250,2024],[3,2,80,2023],[4,3,300,2024],[5,3,50,2024],[6,2,500,2024],[7,4,40,2022]].map(([id,customer_id,amount,order_year])=>({id,customer_id,amount,order_year}));
const sortBy=(a,...fs)=>[...a].sort((x,y)=>{for(const f of fs){const [k,d]=f;const u=k(x),v=k(y);if(u<v)return d;if(u>v)return -d}return 0});
const R={};
R['Top Two Salary Levels per Department']=sortBy(emp.filter(e=>e.dept_id!=null&&new Set(emp.filter(x=>x.dept_id===e.dept_id&&x.salary>e.salary).map(x=>x.salary)).size<2).map(e=>({dept:dep.find(d=>d.id===e.dept_id).name,employee:e.name,salary:e.salary})),[r=>r.dept,-1],[r=>r.salary,1],[r=>r.employee,-1]);
{const m={};emp.filter(e=>e.manager_id).forEach(e=>{const n=emp.find(x=>x.id===e.manager_id).name;m[n]=(m[n]||0)+1});R['Managers With Two or More Reports']=sortBy(Object.entries(m).filter(([,c])=>c>=2).map(([manager,report_count])=>({manager,report_count})),[r=>r.report_count,1]);}
R['Running Total per Customer']=sortBy(ord.map(o=>({id:o.id,customer_id:o.customer_id,amount:o.amount,running_total:ord.filter(x=>x.customer_id===o.customer_id&&x.id<=o.id).reduce((s,x)=>s+x.amount,0)})),[r=>r.customer_id,-1],[r=>r.id,-1]);
R['Customers With No 2024 Orders']=sortBy(cus.filter(c=>!ord.some(o=>o.customer_id===c.id&&o.order_year===2024)).map(c=>({name:c.name})),[r=>r.name,-1]);
R['Customers Active in 2023 and 2024']=sortBy(cus.filter(c=>new Set(ord.filter(o=>o.customer_id===c.id&&[2023,2024].includes(o.order_year)).map(o=>o.order_year)).size===2).map(c=>({name:c.name})),[r=>r.name,-1]);
R['Dense Rank Without Window Functions']=sortBy(emp.map(e=>({name:e.name,salary:e.salary,salary_rank:new Set(emp.filter(x=>x.salary>=e.salary).map(x=>x.salary)).size})),[r=>r.salary,1],[r=>r.name,-1]);
{const pay={};emp.filter(e=>e.dept_id!=null).forEach(e=>pay[e.dept_id]=(pay[e.dept_id]||0)+e.salary);const vals=Object.values(pay);const avg=vals.reduce((a,b)=>a+b,0)/vals.length;R['Departments Above Average Payroll']=sortBy(Object.entries(pay).filter(([,v])=>v>avg).map(([id])=>({name:dep.find(d=>d.id==id).name})),[r=>r.name,-1]);}
R['Orders Above the Customer Average']=sortBy(ord.filter(o=>{const mine=ord.filter(x=>x.customer_id===o.customer_id);return o.amount>mine.reduce((s,x)=>s+x.amount,0)/mine.length}).map(o=>({id:o.id,customer_id:o.customer_id,amount:o.amount})),[r=>r.id,-1]);
export default R;
if(process.argv[1].endsWith('sqlcheck.mjs'))for(const [k,v] of Object.entries(R))console.log(k,JSON.stringify(v));

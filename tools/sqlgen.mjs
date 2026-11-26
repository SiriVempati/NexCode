import alasql from 'alasql'; import fs from 'fs'; import {SQL_HARD} from './sqlhard.mjs';
export const SCHEMA=`departments(id, name)
employees(id, name, dept_id, salary, manager_id, hire_year)
customers(id, name, country)
orders(id, customer_id, amount, order_year)
products(id, name, category, price)`;
export const SETUP=`CREATE TABLE departments(id INT,name STRING);CREATE TABLE employees(id INT,name STRING,dept_id INT,salary INT,manager_id INT,hire_year INT);CREATE TABLE customers(id INT,name STRING,country STRING);CREATE TABLE orders(id INT,customer_id INT,amount INT,order_year INT);CREATE TABLE products(id INT,name STRING,category STRING,price INT);
INSERT INTO departments VALUES (1,'Engineering'),(2,'Sales'),(3,'HR'),(4,'Legal');
INSERT INTO employees VALUES (1,'Asha',1,150,NULL,2015),(2,'Ben',1,120,1,2018),(3,'Chen',1,120,1,2020),(4,'Dia',2,90,1,2017),(5,'Eli',2,80,4,2019),(6,'Fay',3,70,1,2021),(7,'Gus',NULL,60,4,2022),(8,'Hana',2,110,1,2016);
INSERT INTO customers VALUES (1,'Acme','US'),(2,'Birch','IN'),(3,'Cobalt','US'),(4,'Delta','UK'),(5,'Echo','IN');
INSERT INTO orders VALUES (1,1,100,2023),(2,1,250,2024),(3,2,80,2023),(4,3,300,2024),(5,3,50,2024),(6,2,500,2024),(7,4,40,2022);
INSERT INTO products VALUES (1,'Laptop','Tech',900),(2,'Phone','Tech',600),(3,'Desk','Home',300),(4,'Chair','Home',150),(5,'Pen','Office',2),(6,'Paper','Office',5);`;
// [title, diff, cat, desc, sql, orderedFlag]
const Q=[
['All Employees','Easy','SELECT basics','Return the name and salary of every employee.','SELECT name, salary FROM employees'],
['High Earners','Easy','Filtering','Names of employees earning more than 100.','SELECT name FROM employees WHERE salary > 100'],
['Employees Hired After 2018','Easy','Filtering','Return name and hire_year for employees hired after 2018, newest first.','SELECT name, hire_year FROM employees WHERE hire_year > 2018 ORDER BY hire_year DESC, name'],
['Top 3 Salaries','Easy','Sorting','The three highest-paid employees (name, salary), ties broken by name.','SELECT name, salary FROM employees ORDER BY salary DESC, name LIMIT 3'],
['Distinct Countries','Easy','DISTINCT','List each distinct customer country alphabetically.','SELECT DISTINCT country FROM customers ORDER BY country'],
['Employees Without Department','Easy','NULL handling','Names of employees whose dept_id is NULL.','SELECT name FROM employees WHERE dept_id IS NULL'],
['Employee Count','Easy','Aggregation','Return the total number of employees as emp_count.','SELECT COUNT(*) AS emp_count FROM employees'],
['Average Salary','Easy','Aggregation','Average salary as avg_salary.','SELECT AVG(salary) AS avg_salary FROM employees'],
['Employees per Department','Medium','GROUP BY','Department id and head count (exclude NULL dept), ordered by dept_id.','SELECT dept_id, COUNT(*) AS cnt FROM employees WHERE dept_id IS NOT NULL GROUP BY dept_id ORDER BY dept_id'],
['Departments With 2+ Employees','Medium','HAVING','dept_id values with at least two employees, ordered.','SELECT dept_id FROM employees WHERE dept_id IS NOT NULL GROUP BY dept_id HAVING COUNT(*) >= 2 ORDER BY dept_id'],
['Employee and Department Name','Medium','JOIN','Employee name with their department name (inner join), ordered by employee name.','SELECT e.name AS employee, d.name AS department FROM employees e JOIN departments d ON e.dept_id = d.id ORDER BY e.name'],
['All Employees With Department (LEFT JOIN)','Medium','JOIN','Every employee with department name, NULL if none, ordered by employee name.','SELECT e.name AS employee, d.name AS department FROM employees e LEFT JOIN departments d ON e.dept_id = d.id ORDER BY e.name'],
['Departments With No Employees','Medium','JOIN','Names of departments that have no employees.','SELECT d.name FROM departments d LEFT JOIN employees e ON e.dept_id = d.id WHERE e.id IS NULL'],
['Employee and Manager','Medium','Self join','Employee name and manager name for employees that have a manager, ordered by employee.','SELECT e.name AS employee, m.name AS manager FROM employees e JOIN employees m ON e.manager_id = m.id ORDER BY e.name'],
['Employees Earning More Than Manager','Medium','Self join','Names of employees paid more than their manager.','SELECT e.name FROM employees e JOIN employees m ON e.manager_id = m.id WHERE e.salary > m.salary'],
['Second Highest Salary','Medium','Subquery','The second highest distinct salary as second_sal.','SELECT MAX(salary) AS second_sal FROM employees WHERE salary < (SELECT MAX(salary) FROM employees)'],
['Above Average Earners','Medium','Subquery','Names of employees earning more than the company average, ordered by name.','SELECT name FROM employees WHERE salary > (SELECT AVG(salary) FROM employees) ORDER BY name'],
['Highest Paid Per Department','Hard','Subquery','For each dept, the max salary (dept_id, max_sal), ordered by dept_id; skip NULL dept.','SELECT dept_id, MAX(salary) AS max_sal FROM employees WHERE dept_id IS NOT NULL GROUP BY dept_id ORDER BY dept_id'],
['Total Spend Per Customer','Medium','JOIN + GROUP BY','Customer name and total order amount, ordered by total descending then name.','SELECT c.name, SUM(o.amount) AS spend FROM customers c JOIN orders o ON o.customer_id = c.id GROUP BY c.name ORDER BY spend DESC, c.name'],
['Customers Who Never Ordered','Easy','Anti join','Names of customers with no orders.','SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL'],
['Orders Per Year','Medium','GROUP BY','Order year, number of orders and revenue, ordered by year.','SELECT order_year, COUNT(*) AS order_count, SUM(amount) AS revenue FROM orders GROUP BY order_year ORDER BY order_year'],
['Customers With Repeat Orders','Medium','HAVING','Customer ids who placed more than one order, ordered.','SELECT customer_id FROM orders GROUP BY customer_id HAVING COUNT(*) > 1 ORDER BY customer_id'],
['Revenue By Country','Medium','JOIN + GROUP BY','Country and total revenue, highest first.','SELECT c.country, SUM(o.amount) AS revenue FROM customers c JOIN orders o ON o.customer_id = c.id GROUP BY c.country ORDER BY revenue DESC'],
['Most Expensive Product Per Category','Medium','GROUP BY','Category and max price, ordered by category.','SELECT category, MAX(price) AS max_price FROM products GROUP BY category ORDER BY category'],
['Products Priced Above Category Average','Hard','Correlated subquery','Product names priced above the average of their own category, ordered by name.','SELECT p.name FROM products p WHERE p.price > (SELECT AVG(price) FROM products WHERE category = p.category) ORDER BY p.name'],
['Customers Above Average Order','Hard','Subquery','Distinct customer names with any order larger than the average order amount, ordered.','SELECT DISTINCT c.name FROM customers c JOIN orders o ON o.customer_id = c.id WHERE o.amount > (SELECT AVG(amount) FROM orders) ORDER BY c.name'],
['Duplicate Salaries','Easy','GROUP BY','Salary values shared by more than one employee.','SELECT salary FROM employees GROUP BY salary HAVING COUNT(*) > 1'],
['Name Starts With A–D','Easy','LIKE / range','Employee names starting with A, B, C or D, ordered. Use alphabet comparison.','SELECT name FROM employees WHERE name < \'E\' ORDER BY name'],
['Department Payroll Share','Hard','Join + aggregate','Department name and total salary, ordered by total descending.','SELECT d.name, SUM(e.salary) AS payroll FROM departments d JOIN employees e ON e.dept_id = d.id GROUP BY d.name ORDER BY payroll DESC'],
['Employees Hired Each Year','Easy','GROUP BY','Hire year and count, ordered by year.','SELECT hire_year, COUNT(*) AS hires FROM employees GROUP BY hire_year ORDER BY hire_year'],
];
const out=[];alasql(SETUP);
for(const [t,cat,desc,sql,hint] of SQL_HARD) Q.push([t,'Hard',cat,desc,sql,hint]);
for(const [title,difficulty,category,description,sql,hint] of Q){
  const rows=alasql(sql);const slug=title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const ordered=/ORDER BY/i.test(sql);
  out.push({title,slug,difficulty,category,description,platform:'HackerRank',platformId:'SQL practice',schema:SCHEMA,
   expected:JSON.stringify({ordered,rows}),expectedPreview:JSON.stringify(rows.slice(0,3)),starter:'-- Write your query here\nSELECT ',hints:[...(hint?[hint]:[]),'Build it step by step: FROM/JOIN first, then WHERE, GROUP BY, HAVING, ORDER BY.']});
}
fs.writeFileSync('src/services/sqlProblems.ts',`// AUTO-GENERATED by tools/sqlgen.mjs (expected rows computed with alasql)\nexport const SQL_SETUP=${JSON.stringify(SETUP)};\nexport const SQL_SPECS=${JSON.stringify(out)} as {title:string;slug:string;difficulty:'Easy'|'Medium'|'Hard';category:string;description:string;platform:'HackerRank';platformId:string;schema:string;expected:string;expectedPreview:string;starter:string;hints:string[]}[];\n`);
console.log(out.length);

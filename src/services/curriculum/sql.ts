import { buildModules, M } from './helpers';
const mods: M[] = [
['SQL Basics',[
['SELECT, WHERE, ORDER BY, LIMIT','SELECT chooses columns, WHERE filters rows, ORDER BY sorts, LIMIT restricts. NULL needs IS NULL.',String.raw`SELECT name, salary FROM employees
WHERE salary > 100 AND dept_id IS NOT NULL
ORDER BY salary DESC, name
LIMIT 3;`,['How to test for NULL?',['= NULL','IS NULL','== NULL','NULL?'],1,'Comparisons with NULL are unknown; use IS NULL.']],
['DISTINCT, LIKE, IN, BETWEEN','Use IN for lists, BETWEEN for inclusive ranges, LIKE for patterns.',String.raw`SELECT DISTINCT country FROM customers WHERE country IN ('US', 'IN');
SELECT * FROM products WHERE price BETWEEN 100 AND 700 AND name LIKE 'P%';`,['BETWEEN 1 AND 3 includes?',['1 and 3','Only 2','1 only','3 only'],0,'BETWEEN is inclusive on both ends.']]]],
['Aggregation & Grouping',[
['COUNT, SUM, AVG, GROUP BY','Aggregates collapse rows; every non-aggregated selected column must be in GROUP BY.',String.raw`SELECT dept_id, COUNT(*) AS cnt, AVG(salary) AS avg_sal
FROM employees GROUP BY dept_id;`,['COUNT(*) vs COUNT(col)?',['Same','COUNT(col) skips NULLs','COUNT(*) skips NULLs','No difference'],1,'COUNT(col) ignores NULL values.']],
['HAVING vs WHERE','WHERE filters rows before grouping; HAVING filters groups after aggregation.',String.raw`SELECT customer_id, SUM(amount) AS spend FROM orders
WHERE order_year = 2024
GROUP BY customer_id HAVING SUM(amount) > 200;`,['HAVING filters?',['Rows before grouping','Groups after aggregation','Columns','Tables'],1,'It applies to aggregated groups.']]]],
['Joins',[
['INNER, LEFT, RIGHT, FULL Joins','INNER keeps matches; LEFT keeps all left rows with NULLs when unmatched.',String.raw`SELECT e.name, d.name AS dept
FROM employees e LEFT JOIN departments d ON e.dept_id = d.id;`,['LEFT JOIN keeps?',['Only matches','All left rows','All right rows','Neither'],1,'Unmatched left rows get NULL right columns.']],
['Self Joins & Anti Joins','Join a table to itself for hierarchies; LEFT JOIN ... WHERE right.id IS NULL finds missing relations.',String.raw`SELECT e.name, m.name AS manager FROM employees e JOIN employees m ON e.manager_id = m.id;
SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;`,['Anti join finds rows that?',['Match','Have no match','Duplicate','Are NULL'],1,'It lists rows lacking related rows.']]]],
['Subqueries & CTEs',[
['Scalar, Correlated Subqueries & EXISTS','A subquery returns a value or set; correlated subqueries reference the outer row; EXISTS tests presence.',String.raw`SELECT name FROM employees e
WHERE salary > (SELECT AVG(salary) FROM employees WHERE dept_id = e.dept_id);`,['Correlated subquery depends on?',['Nothing','The outer query row','A temp table','An index'],1,'It re-evaluates per outer row.']],
['WITH (CTEs) & Recursion','CTEs name intermediate results; recursive CTEs walk hierarchies.',String.raw`WITH RECURSIVE chain AS (
  SELECT id, manager_id, 1 AS lvl FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT e.id, e.manager_id, c.lvl + 1 FROM employees e JOIN chain c ON e.manager_id = c.id
) SELECT * FROM chain;`,['Recursive CTE needs?',['Anchor and recursive member','Trigger','Cursor','Index'],0,'An anchor query plus a recursive part joined by UNION ALL.']]]],
['Window Functions',[
['ROW_NUMBER, RANK, DENSE_RANK','Window functions compute across related rows without collapsing them.',String.raw`SELECT name, dept_id, salary,
  DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS r
FROM employees;`,['DENSE_RANK on ties gives?',['Gaps after ties','No gaps after ties','Random','Error'],1,'RANK leaves gaps; DENSE_RANK does not.']],
['LAG/LEAD & Running Totals','LAG/LEAD read neighbor rows; SUM() OVER (ORDER BY ...) gives running totals.',String.raw`SELECT order_year, amount,
  SUM(amount) OVER (ORDER BY id) AS running,
  LAG(amount) OVER (ORDER BY id) AS prev
FROM orders;`,['LAG returns?',['Next row value','Previous row value','Row count','Rank'],1,'It looks back by an offset.']]]],
['DDL, DML & Constraints',[
['CREATE, ALTER, INSERT, UPDATE, DELETE','DDL defines structure; DML changes data. Use WHERE with UPDATE/DELETE and transactions for safety.',String.raw`CREATE TABLE t (id INT PRIMARY KEY, email VARCHAR(100) UNIQUE NOT NULL);
INSERT INTO t VALUES (1, 'a@x.com');
UPDATE t SET email = 'b@x.com' WHERE id = 1;
DELETE FROM t WHERE id = 1;`,['Danger of UPDATE without WHERE?',['Syntax error','Updates every row','Nothing','Locks database'],1,'All rows match when no filter exists.']],
['Keys, Foreign Keys & Normalization','Primary keys identify rows; foreign keys enforce relationships; 1NF-3NF reduce redundancy.',String.raw`CREATE TABLE orders (
  id INT PRIMARY KEY,
  customer_id INT NOT NULL REFERENCES customers(id),
  amount INT CHECK (amount > 0)
);`,['A foreign key enforces?',['Uniqueness','Referential integrity','Speed','Encryption'],1,'Child rows must reference existing parents.']]]],
['Performance & Transactions',[
['Indexes, B-Trees & EXPLAIN','Indexes speed lookups on selective columns at the cost of writes; EXPLAIN shows the plan.',String.raw`CREATE INDEX idx_orders_customer ON orders(customer_id);
EXPLAIN SELECT * FROM orders WHERE customer_id = 3;`,['An index mainly speeds up?',['Inserts','Lookups and sorts on indexed columns','Backups','Joins on unindexed columns'],1,'It trades write cost for read speed.']],
['Transactions, ACID & Isolation','ACID: atomicity, consistency, isolation, durability. Isolation levels trade anomalies for concurrency.',String.raw`BEGIN;
UPDATE accounts SET bal = bal - 100 WHERE id = 1;
UPDATE accounts SET bal = bal + 100 WHERE id = 2;
COMMIT;   -- or ROLLBACK;`,['Atomicity means?',['All-or-nothing','Fast','Isolated','Indexed'],0,'A transaction fully applies or not at all.']]]],
];
export const SQL_MODULES = buildModules('sql', 'sql', mods);

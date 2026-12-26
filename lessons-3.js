/* ---------- Trimester 3: Data structures 2 ---------- */
L('DSA21-a','Binary search trees','A sorted structure you can search fast',
['Everything in the left subtree is smaller.','Everything in the right subtree is bigger.','To search, compare, then go left or right.','Visiting left, node, right gives sorted order.'],
'Insert 5, 3, 8, 4:\n5 at the top, 3 left, 8 right, 4 to the right of 3\nin-order: 3 4 5 8',
'What shape do you get if you insert 1, 2, 3, 4 in that order?','A chain leaning right, with slow O(n) search',['A balanced tree','An error','A heap'],'Each number is bigger than the one before.','Each new item goes right, so it becomes a linked list. That is why balanced trees exist.');
L('DSA22-a','Heaps','Always know the smallest item',
['Min-heap: each parent is no bigger than its children.','So the smallest is at the top.','Insert at the end and swap upward. Remove the top, then fix downward.','Both take O(log n), and looking at the top takes O(1).'],
'Find the 10 biggest of a million numbers:\nkeep a min-heap of size 10, and drop the top whenever it is beaten.',
'In an array heap, where are the children of index i (starting at 0)?','2i + 1 and 2i + 2',['i + 1 and i + 2','2i and 2i + 1','i / 2 and i / 2 + 1'],'Try i = 0. Its children are at 1 and 2.','For i = 0 that gives 1 and 2, and for i = 1 it gives 3 and 4.');
L('DSA23-a','Hash tables','Look something up almost instantly',
['A hash function turns the key into a bucket number.','Go straight to that bucket.','Two keys in one bucket is a collision: keep a small list there.','When it gets too full, make it bigger and rehash.'],
'"anu" → hash → bucket 4 → marks 87\nAverage O(1), worst case O(n)',
'When does a hash table become slow?','When many keys land in the same bucket',['When keys are strings','When it is empty','When keys are sorted'],'What if everyone goes to the same counter?','Then you search a long list inside one bucket, which is O(n).');
L('DSA24-a','BFS or DFS?','Explore a graph the right way',
['BFS uses a queue and goes level by level.','DFS uses recursion or a stack and goes deep first.','Fewest edges: BFS.','Cycles and topological order: DFS works well.','Always mark visited nodes.'],
'A–B, A–C, B–D\nBFS from A: A B C D\nDFS from A: A B D C',
'You want the fewest bus changes between two stops. Which one?','BFS',['DFS','Binary search','Merge sort'],'Which one reaches everything 1 step away before anything 2 steps away?','BFS reaches each node by a path with the fewest edges.');
L('DSA25-a','Dijkstra’s algorithm','The cheapest route when roads have costs',
['Set the start to 0 and the rest to infinity.','Take the unfinished node with the smallest distance.','See if going through it makes its neighbours cheaper.','Repeat. A priority queue makes this fast.'],
'A→B 4, A→C 1, C→B 2\nB is 4 directly, but through C it is 1 + 2 = 3',
'When can Dijkstra give a wrong answer?','When some edges have negative weight',['When there are cycles','When weights are large','When the graph is directed'],'It assumes going further never makes a path cheaper.','A negative edge could improve a node that is already finished. Bellman-Ford handles that.');
L('DSA26-a','Choose the right structure','Match the job to the container',
['Say which operation happens most.','Look up by key: hash map.','Need sorted order or ranges: balanced tree.','Need the smallest or largest again and again: heap.','Prefix search: trie.'],
'Autocomplete → trie\nLeaderboard top 10 → heap\nStudent by roll number → hash map',
'You often need all marks between 60 and 80. What fits best?','A balanced search tree',['A hash map','A stack','A queue'],'Is the order useful here?','A tree keeps items sorted, so it can go to 60 and walk to 80. A hash map has no order.');

/* ---------- Trimester 3: Computational foundations for AI ---------- */
L('CFAI1-a','Python for a Java person','Switch languages without starting again',
['Indentation replaces the braces.','No types or semicolons are needed.','/ always gives decimals, and // drops them.','list is like ArrayList, and dict is like HashMap.'],
'marks = [55, 72, 90]\npassed = [m for m in marks if m >= 60]\n# [72, 90]\n7 / 2 → 3.5     7 // 2 → 3',
'What is 9 // 4 in Python?','2',['2.25','3','1'],'// is floor division.','9 / 4 is 2.25, and // rounds down to 2.');
L('CFAI2-a','NumPy arrays','Do maths on a whole list at once',
['Make an array with np.array([...]).','Maths applies to each item, with no loop.','A condition gives True/False for each item.','Use that to pick items.'],
'a = np.array([1, 2, 3, 4])\na * 10      → [10 20 30 40]\na[a > 2]    → [3 4]',
'a = np.array([1, 2]) and b = [1, 2]. What is b * 2?','[1, 2, 1, 2]',['[2, 4]','An error','[1, 4]'],'b is a normal Python list, not an array.','A list times 2 repeats it. The NumPy array would give [2 4].');
L('CFAI3-a','Clean data with pandas','Turn a messy table into a useful one',
['Look first: df.head() and df.info().','Find gaps: df.isna().sum().','Fill them or drop them, and say why.','Group to get answers: df.groupby("x")["y"].mean().'],
'df[df["marks"] > 60]               filter rows\ndf.groupby("dept")["marks"].mean()  average per department',
'What should you do first with a new dataset?','Look at its rows, types and missing values',['Drop every row with a gap','Train a model','Sort it'],'Read the recipe before you start.','You can’t choose a sensible fix until you know what is wrong.');
L('CFAI4-a','Pick the right chart','See the answer in the data',
['One number’s spread: histogram.','Two numbers together: scatter plot.','Comparing groups: bar chart.','Change over time: line chart.'],
'Study hours vs marks → scatter\nMarks of the whole class → histogram',
'You want to see if sleep and marks are related. Which chart?','Scatter plot',['Pie chart','Histogram','Bar chart'],'You have two numbers for each person.','Each student is one dot, and a pattern in the dots shows a relationship.');
L('CFAI5-a','Loss and gradient descent in code','Watch a model learn',
['Predict with the current numbers.','Measure the loss.','Find the gradient of the loss.','Subtract rate × gradient, and repeat.'],
'for step in range(100):\n    pred = w * x\n    grad = 2 * np.mean((pred - y) * x)\n    w = w - 0.01 * grad',
'In gradient descent, what happens if you write w = w + 0.01 * grad instead of minus?','The loss goes up',['It learns faster','Nothing changes','w becomes 0'],'The gradient points uphill.','Adding the gradient climbs the hill, so the errors grow.');
L('CFAI6-a','Train and test','Find out if a model really learned',
['Split the data before training.','Train on one part.','Test on the part it has never seen.','Great on training but poor on test means overfitting.'],
'Train 99%, test 62%  → overfitting (memorised)\nTrain 60%, test 59%  → underfitting (too simple)',
'Why not test on the training data?','It could just have memorised the answers',['It is too slow','The data gets deleted','It is always wrong'],'Is an exam fair if you already saw the exact paper?','Only new data shows if it works in general.');

/* ---------- Trimester 3: Maths for data science ---------- */
L('MTDS1-a','Mean, median and spread','Describe data honestly',
['The mean is the total divided by the count.','The median is the middle value once sorted.','One extreme value pulls the mean, but barely moves the median.','Standard deviation says how far values usually are from the mean.'],
'Marks: 50, 52, 54, 56, 98\nmean = 62, median = 54',
'Which describes typical income when a few people are extremely rich?','The median',['The mean','The maximum','The variance'],'Which one ignores a huge value at the end?','A few giant incomes pull up the mean, while the median stays with the typical person.');
L('MTDS2-a','The normal curve','Read the bell curve quickly',
['It is centred at the mean.','About 68% lies within 1 standard deviation.','About 95% lies within 2.','z = (value − mean) / standard deviation.'],
'mean 60, sd 10\n80 → z = 2 → only about 2.5% score higher',
'Mean 70, sd 5. What is the z-score of 60?','−2',['2','−10','−0.5'],'(60 − 70) divided by 5.','−10 / 5 = −2, so it is two standard deviations below the mean.');
L('MTDS3-a','Standard error','How much can you trust an average?',
['A sample’s mean changes from sample to sample.','Standard error = sd / √n.','A bigger sample gives a smaller error.','To halve the error, you need 4 times the data.'],
'sd 20, n = 100 → 20 / 10 = 2\nsd 20, n = 400 → 20 / 20 = 1',
'sd is 12 and n is 36. What is the standard error?','2',['3','0.33','12'],'What is √36?','12 / 6 = 2.');
L('MTDS4-a','What a p-value means','Read a test result properly',
['Start with "nothing is going on". That is the null hypothesis.','The p-value is how likely data at least this extreme would be if that were true.','Small (often below 0.05): reject the null.','Not small: you don’t have enough evidence. That is not proof of no effect.'],
'p = 0.03 → if nothing were going on, you’d see results this extreme about 3% of the time',
'p = 0.40. What can you say?','There isn’t enough evidence to reject the null',['The null is proved true','There is a 40% chance the null is true','The effect is large'],'Not guilty is different from proven innocent.','A large p-value only means that the data fits the null well enough.');
L('MTDS5-a','Read a regression line','Say what the numbers mean',
['Slope: how much y changes when x goes up by 1.','Intercept: the predicted y when x is 0.','R² is the share of the variation the line explains.','Correlation does not prove cause.'],
'marks = 40 + 5 · hours\n3 hours → 55\nEach extra hour goes with 5 more marks',
'With marks = 40 + 5 · hours, what is predicted for 6 hours?','70',['45','270','30'],'5 × 6 first.','40 + 30 = 70.');
L('MTDS6-a','k-means clustering','Let the data form groups',
['Choose k, the number of groups.','Place k centres.','Give each point to its nearest centre.','Move each centre to the mean of its points. Repeat until nothing changes.'],
'1, 2, 9, 10 with k = 2\ngroups {1, 2} and {9, 10}, centres 1.5 and 9.5',
'Why scale the columns before k-means?','Large-number columns would dominate the distance',['k-means needs whole numbers','To choose k','To remove labels'],'Compare salary (50,000) with age (20).','Distance would be almost all salary, and age would hardly count.');

/* ---------- Trimester 3: Databases and back end ---------- */
L('FSBE1-a','SQL joins','Answers from two tables at once',
['Find the column that links the tables.','JOIN … ON says how the rows match.','INNER JOIN keeps only the matches.','LEFT JOIN keeps every row on the left, with NULL where nothing matches.'],
'SELECT s.name, m.marks\nFROM students s\nLEFT JOIN marks m ON m.student_id = s.id;',
'You want all students, including those with no marks yet. Which join?','LEFT JOIN from students',['INNER JOIN','No join is needed','DELETE'],'Who must never disappear from the list?','INNER JOIN would drop students with no marks. LEFT JOIN keeps them and shows NULL.');
L('FSBE2-a','SQL or NoSQL?','Pick a database for a reason',
['Clear relationships and strict rules: SQL.','Flexible documents read all at once: a document database.','Very fast temporary lookups: a key-value store.','Big systems often use more than one.'],
'Payments → SQL\nProduct pages with different fields → document database\nLogin sessions → key-value store',
'You are building bank transfers. What do you start with?','A SQL database with transactions',['A key-value cache','A text file','A document database with no transactions'],'Money must never leave one account without reaching the other.','Transactions make both changes happen, or neither.');
L('FSBE3-a','REST in one table','Name your API routes well',
['The URL names a thing. Use nouns.','The method says what to do.','GET reads, POST creates, PUT/PATCH updates, DELETE removes.','Return a status code that tells the truth.'],
'GET    /cakes      list      200\nPOST   /cakes      create    201\nGET    /cakes/7    read one  200 or 404\nDELETE /cakes/7    remove    204',
'Which is the best route for creating an order?','POST /orders',['GET /createOrder','POST /orders/create/new','DELETE /orders'],'Noun in the URL, action in the method.','POST already means create, so the URL only needs to name the thing.');
L('FSBE4-a','Idempotent requests','Safe to press twice',
['Networks fail, so clients retry.','Idempotent: doing it twice has the same effect as doing it once.','GET, PUT and DELETE should be idempotent. POST usually isn’t.','For payments, send a unique key so the server can spot a repeat.'],
'"Set oven to 180" twice → 180 ✓\n"Add 20 degrees" twice → 40 more ✗',
'Which one is idempotent?','Set the balance to ₹500',['Add ₹500','Send ₹500 again','Create a new order'],'Do it twice. Is the result different?','Setting the same value again changes nothing. Adding again does.');
L('FSBE5-a','Monolith or microservices?','Decide how to split an app',
['Monolith: one app, simpler to build and run.','Microservices: small services, each run and updated separately.','They cost more: networks, monitoring and spread-out data.','Start simple, and split when there is a real reason.'],
'One small team, new product → monolith\nMany teams that must release separately → microservices',
'Three students are building a first project. What is sensible?','A well-organised monolith',['Twelve microservices','One service per student per table','No backend tests'],'Who will run all those services?','They get no benefit from separate releases, but would pay all the extra costs.');
L('FSBE6-a','Logging in or allowed in?','Authentication and authorisation',
['Authentication: who are you?','Authorisation: are you allowed to do this?','Check both on the server, for every request.','Store passwords as salted hashes, never as plain text.'],
'Not logged in            → 401\nLogged in, not allowed   → 403',
'A logged-in student opens the admin page. What should the server return?','403',['200','401','500'],'We know who they are. What is missing?','They are authenticated but not authorised, so it is 403 Forbidden.');

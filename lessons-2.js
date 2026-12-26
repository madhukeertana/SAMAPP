/* ---------- Trimester 2: Data structures 1 ---------- */
L('DSA11-a','Big-O in plain words','Compare two solutions fairly',
['Count how the work grows when the input grows.','Keep only the fastest-growing part.','Drop constant numbers.','One loop over n is O(n). A full loop inside a full loop is O(n²).'],
'3n² + 10n + 7  → O(n²)\nInput × 2: O(n) work doubles, O(n²) work becomes 4×',
'What is the Big-O of 5n + 200?','O(n)',['O(5n + 200)','O(1)','O(n²)'],'Drop the constants.','As n grows, 200 stops mattering, and the 5 doesn’t change how it grows.');
L('DSA11-b','Spot O(log n)','Know a halving loop when you see one',
['Look at how the loop variable changes.','Adding 1 each time gives about n turns.','Doubling or halving each time gives about log₂ n turns.'],
'for (int i = 1; i < n; i = i * 2)\nn = 1000 → 1, 2, 4, … 512: just 10 turns',
'You halve 64 again and again until you reach 1. How many halvings?','6',['8','32','64'],'64 → 32 → 16 → …','2⁶ = 64, so it takes 6 halvings. That is log₂ 64.');
L('DSA12-a','Design a recursive method','A recipe that calls itself',
['Name the smallest case and answer it directly.','Trust that the method already works for a smaller input.','Use that smaller answer to build yours.','Check that every call moves toward the base case.'],
'int sum(int n) {\n  if (n == 0) return 0;     // smallest case\n  return n + sum(n - 1);    // trust the smaller one\n}\nsum(3) = 3 + 2 + 1 + 0 = 6',
'What happens if you remove the line if (n == 0) return 0; ?','It keeps calling until the stack overflows',['It returns 0','It returns n','It runs faster'],'What tells it to stop?','Nothing stops the calls, so the call stack fills up and Java throws StackOverflowError.');
L('DSA12-b','Why naive Fibonacci is slow','See repeated work',
['Draw the calls as a tree.','Look for the same call appearing twice.','Save each answer the first time. This is memoisation.'],
'fib(5) needs fib(4) and fib(3)\nfib(4) needs fib(3) again …\nWithout saving, the work grows exponentially. With saving, it is O(n).',
'What does memoisation do?','Stores answers so they aren’t worked out again',['Uses less memory','Removes the base case','Turns recursion into a loop'],'You wrote the answer on a sticky note.','It spends some memory to avoid repeating work.');
L('DSA13-a','Two pointers','Find a pair without checking all pairs',
['Sort the array, if it isn’t sorted already.','Put one pointer at each end.','Sum too small: move the left one right. Too big: move the right one left.','Stop when you find it or the pointers meet.'],
'[1, 3, 4, 6, 9], target 10\n1 + 9 = 10 → found in one step',
'Array [2, 4, 7, 11], target 11. 2 + 11 = 13. What now?','Move the right pointer left',['Move the left pointer right','Move both','Stop, there is no pair'],'13 is too big. Which move makes it smaller?','Moving the right pointer to 7 lowers the sum. Then 2 + 7 = 9 is too small, so left moves to 4, and 4 + 7 = 11.');
L('DSA13-b','Sliding window','The best stretch of k items, fast',
['Add up the first k items.','Slide by one: add the new item and subtract the old one.','Keep the best total.','Each slide costs the same, so it is O(n).'],
'[2, 1, 5, 1, 3], k = 3\n2+1+5 = 8 → +1 −2 = 7 → +3 −1 = 9\nbest = 9',
'The window [4, 2, 6] has sum 12. The next item is 5. What is the new sum?','13',['17','11','12'],'Add 5, and remove which number?','The 4 leaves and the 5 joins: 12 − 4 + 5 = 13.');
L('DSA14-a','Binary search','Find an item in a sorted list, fast',
['The list must be sorted.','Look at the middle.','Too small: search the right half. Too big: search the left half.','Repeat until you find it or low passes high.'],
'Find 7 in [1, 3, 5, 7, 9]\nmiddle 5 → too small → right half [7, 9] → 7 found',
'About how many looks does binary search need for 1,000,000 items?','About 20',['About 1,000','About 500,000','About 100'],'How many times can you halve a million?','2²⁰ is about a million, so 20 halvings are enough.');
L('DSA14-b','Get the middle right','Binary search without infinite loops',
['Loop while low <= high.','mid = low + (high − low) / 2, which can’t overflow.','Move past mid: low = mid + 1 or high = mid − 1.','Test it on a list with one item.'],
'while (low <= high) {\n  int mid = low + (high - low) / 2;\n  if (a[mid] == x) return mid;\n  if (a[mid] < x) low = mid + 1;\n  else high = mid - 1;\n}\nreturn -1;',
'Why write low = mid + 1 and not low = mid?','Otherwise low may stop moving and loop forever',['It is easier to read','mid is always wrong','To skip duplicates'],'Try low = 3 and high = 4.','With low = 3 and high = 4, mid is 3. Setting low = mid changes nothing, so the loop never ends.');
L('DSA15-a','Merge sort','Sort by splitting and merging',
['Split the list in half.','Sort each half in the same way.','Merge: keep taking the smaller front item.','About log n levels with n work each gives O(n log n).'],
'[4, 1, 3, 2] → [4, 1] [3, 2] → [1, 4] [2, 3] → [1, 2, 3, 4]',
'Merging [2, 7] and [3, 5]: what comes out second?','3',['2','5','7'],'Compare the front items each time.','2 comes out first. Then compare 7 and 3, and 3 is smaller.');
L('DSA15-b','Quick sort’s weak spot','Know when a fast sort is slow',
['Pick a pivot.','Smaller items go left, and bigger ones go right.','Sort each side the same way.','Good splits give O(n log n). Terrible splits give O(n²).'],
'Pivot = first item, on [1, 2, 3, 4, 5]:\nleft side is always empty → n levels → O(n²)',
'How do you make bad splits unlikely?','Pick the pivot at random',['Always pick the first item','Sort the list first','Use a bigger array'],'What if the list is already sorted?','A random pivot means that no particular input is reliably bad.');
L('DSA16-a','Linked lists','Insert without shifting everything',
['Each node stores a value and a link to the next node.','To insert: point the new node to the next one first.','Then point the previous node to the new one.','Reaching item k means walking there: O(k).'],
'A → C, insert B after A:\nB.next = A.next;   // B → C\nA.next = B;        // A → B → C',
'The list is A → C and you want B in between. What if you run A.next = B first, then B.next = A.next?','B points to itself and C is lost',['It works the same','A is deleted','Java fixes it'],'After the first line, what is A.next?','A.next is already B, so B.next = B. The link to C is gone.');
L('DSA16-b','Stack or queue?','Choose who gets served first',
['Stack: last in, first out, like a pile of plates.','Queue: first in, first out, like a line of customers.','Undo and matching brackets need a stack.','Waiting jobs need a queue.'],
'push 1, 2, 3 on a stack → pop gives 3\nadd 1, 2, 3 to a queue  → remove gives 1',
'You check whether ( [ ] ) is balanced. What do you use?','A stack',['A queue','A sorted array','A set'],'Which bracket must close first: the oldest or the newest?','The most recently opened bracket must close first, and that is last in, first out.');

/* ---------- Trimester 2: IoT ---------- */
L('FOIS1-a','Sense, think, act','See any smart device as three parts',
['Sense: a sensor measures something.','Think: the controller decides.','Act: an actuator does something.','Draw these three boxes before buying any parts.'],
'Smart oven:\ntemperature sensor → controller → heater on or off',
'In an automatic street light, what does the "sense" part?','The light sensor',['The bulb','The controller','The power supply'],'Which part measures the world?','The light sensor measures, the controller decides, and the bulb acts.');
L('FOIS1-b','Read a datasheet in a minute','Know if a part fits your board',
['Supply voltage: does your board provide it?','Signal voltage: is it safe for your board’s pins?','Range: does it measure what you need?','Interface: digital, analog, I²C or SPI?'],
'Sensor: 3.3 V supply, I²C, −40 to 85 °C\nBoard: 3.3 V pins with I²C → fits\nMeasuring an oven at 200 °C → does not fit',
'A module sends 5 V signals and your board’s pins allow only 3.3 V. What do you do?','Use a level shifter between them',['Connect it directly','Use a longer wire','Lower the code speed'],'Too much voltage on a pin can damage it.','A level shifter converts 5 V signals to a safe 3.3 V.');
L('FOIS2-a','Digital or analog sensor?','Read it with the right pin',
['Digital sensors give on or off, or a coded message.','Analog sensors give a voltage that varies.','An ADC turns that voltage into a number.','A 10-bit ADC gives 0 to 1023.'],
'Button → digital: 0 or 1\nLight sensor (LDR circuit) → analog: 0 to 1023',
'A 12-bit ADC gives values from 0 to…','4095',['1023','1200','4096'],'How many values can 12 bits hold? Remember that 0 is one of them.','2¹² = 4096 different values, so they run from 0 to 4095.');
L('FOIS2-b','Calm a noisy sensor','Readings you can trust',
['Take several readings.','Average them, or use the median if there are wild spikes.','Calibrate: compare with a known true value.','Correct every reading by that difference.'],
'Real temperature 25.0, sensor says 26.5\noffset = −1.5 → subtract 1.5 from each reading',
'Readings: 20, 21, 20, 95, 21. Which gives the most sensible value?','The median',['The average','The maximum','The last reading'],'What does the 95 do to an average?','The median is 21. The average is 35.4, pulled up by one bad spike.');
L('FOIS3-a','PWM: fake a dimmer','Control brightness using only on and off',
['A digital pin can only be on or off.','Switch it very fast.','The share of time it is on is the duty cycle.','More on-time means brighter or faster.'],
'25% duty → dim\n75% duty → bright\nArduino: analogWrite(pin, 0 to 255)',
'With analogWrite from 0 to 255, about what value is 50%?','127',['50','255','500'],'What is half of 255?','Half of 255 is about 127, so the pin is on about half of the time.');
L('FOIS3-b','I²C, SPI or UART?','Connect modules with few wires',
['UART: two devices, using TX and RX. Cross the wires.','I²C: many devices on two shared wires, each with an address.','SPI: faster, with more wires and a select line per device.'],
'Three small sensors, few pins free → I²C\nFast display → SPI\nGPS module → often UART',
'How does I²C know which sensor you are talking to?','Each one has an address',['Each has its own wire','By the order you connected them','By its voltage'],'Everyone shares the same two wires.','The controller sends an address first, and only the matching device answers.');
L('FOIS4-a','Which motor do I need?','Pick the right kind of movement',
['DC motor: spins continuously, good for wheels.','Servo: turns to an angle and holds it.','Stepper: moves in exact small steps.'],
'Robot wheels → DC motor\nOpening a small lid to 90° → servo\n3D printer axis → stepper',
'You need to turn a camera to exactly 45°. What is simplest?','A servo',['A DC motor','A buzzer','A fan'],'Which one understands angles?','A standard servo takes a target angle and holds that position.');
L('FOIS4-b','Never drive a motor from a pin','Keep your board alive',
['A pin can supply only a tiny current.','A motor needs much more.','Use a driver: the pin gives the signal, and the driver gives the power.','Connect the grounds together.'],
'Pin → driver → motor\nBattery → driver (power)\nBoard GND — driver GND — battery GND',
'Why do you need a motor driver?','The pin can’t supply enough current',['To make the code shorter','To connect to Wi-Fi','Motors are digital'],'What does a motor need lots of?','A pin gives a few milliamps, while a motor can need hundreds. Without a driver, you can damage the board.');
L('FOIS5-a','MQTT: post and subscribe','Devices that talk without knowing each other',
['A broker sits in the middle.','A sensor publishes to a topic.','Anyone subscribed to that topic gets the message.'],
'Sensor publishes 24.5 to home/kitchen/temp\nPhone subscribes to home/kitchen/temp → gets 24.5',
'What does the sensor need to know to send its data?','The broker and the topic',['Every subscriber’s address','The phone’s number','Nothing at all'],'Think of posting to a channel.','It publishes to a topic on the broker, and the broker delivers it to the subscribers.');
L('FOIS5-b','Wi-Fi, Bluetooth or LoRa?','Match the link to the job',
['Wi-Fi: lots of data, uses more power.','Bluetooth Low Energy: short range, tiny battery.','LoRa: kilometres of range, but very small messages.'],
'Camera → Wi-Fi\nFitness band → BLE\nSoil sensor in a far field → LoRa',
'A battery sensor 3 km away sends one number an hour. What fits?','LoRa',['Bluetooth','Wi-Fi','A USB cable'],'It is far away, with tiny messages.','LoRa trades speed for range and low power, which suits this exactly.');
L('FOIS6-a','Feedback control','Hold a steady value',
['Measure the current value.','Compare it with the target. The difference is the error.','Act to make the error smaller.','Repeat.'],
'Target 180 °C, now 170 → heater on\nNow 184 → heater off',
'An oven that heats for a fixed 10 minutes and never checks the temperature is…','Open loop, with no feedback',['Closed loop','A stepper','Calibrated'],'Does it ever measure the result?','Feedback needs a measurement of the result. Without one, it is open loop.');
L('FOIS6-b','Debug one block at a time','Find the faulty part quickly',
['Check power first.','Test the sensor alone: print its value.','Test the actuator alone, with a fixed command.','Then join them together, one at a time.'],
'Fan won’t start:\npower ok → sensor prints 31 ok → fan alone doesn’t spin → fault is in the fan part',
'Your project does nothing at all. What do you check first?','The power and ground connections',['The cloud dashboard','The code comments','The enclosure'],'What does every part need?','Every other part depends on power, and it takes seconds to check.');

/* ---------- Trimester 2: Maths for AI ---------- */
L('MTAI1-a','The dot product','Measure how alike two vectors are',
['Multiply matching parts.','Add the results.','Zero means they are at right angles.','Bigger and positive means they point in similar directions.'],
'(1, 2, 3) · (4, 0, 1) = 4 + 0 + 3 = 7',
'What is (2, −1) · (3, 6)?','0',['12','−6','9'],'2·3 plus (−1)·6.','6 − 6 = 0, so the two vectors are perpendicular.');
L('MTAI1-b','Multiply matrices','Row meets column',
['Check the sizes: (m × n)(n × p) gives m × p. The inner numbers must match.','Take a row from the first and a column from the second.','Their dot product is one entry.','Repeat for each row and column.'],
'[1 2] [5]   [1·5 + 2·6]   [17]\n[3 4] [6] = [3·5 + 4·6] = [39]',
'What size is a 2×3 matrix times a 3×4 matrix?','2×4',['3×3','2×3','It can’t be done'],'Inner numbers match and disappear.','The 3s match, and the outer numbers are left: 2×4.');
L('MTAI2-a','Eigenvectors','Directions a matrix doesn’t turn',
['Av = λv means: A only stretches v.','v is the eigenvector, and λ is the stretch.','Find λ from det(A − λI) = 0.','For a triangular matrix, λ values are on the diagonal.'],
'A = [2 0; 0 3]\n(1, 0) → (2, 0): stretched by 2\n(0, 1) → (0, 3): stretched by 3',
'What are the eigenvalues of [4 1; 0 5]?','4 and 5',['4 and 1','1 and 0','9 and 20'],'It is triangular.','The entry below the diagonal is 0, so the eigenvalues are the diagonal entries.');
L('MTAI2-b','PCA: keep what varies most','Shrink data and keep its shape',
['Centre the data by subtracting the mean.','Find the direction where the points spread out most.','That is the first principal component: the top eigenvector of the covariance matrix.','Keep the first few directions and drop the rest.'],
'Height in cm and height in inches: two columns, one real direction.\nPCA keeps almost everything with one number.',
'Which direction does PCA pick first?','The one with the most variance',['The one with the least variance','The x-axis','A random one'],'Where are the points most spread out?','Large spread carries the most information about how the points differ.');
L('MTAI3-a','The chain rule','Differentiate a function inside a function',
['Find the outside and the inside.','Differentiate the outside, leaving the inside alone.','Multiply by the derivative of the inside.'],
'y = (3x + 1)²\noutside: 2(3x + 1)\ninside: 3\ndy/dx = 6(3x + 1)',
'What is the derivative of (2x)³?','24x²',['6x²','3(2x)²','8x²'],'Outside: 3(2x)². Then multiply by the inside’s derivative.','3(2x)² · 2 = 3 · 4x² · 2 = 24x².');
L('MTAI3-b','The gradient','Know which way is uphill',
['Take the partial derivative for each variable.','Treat the other variables as constants.','Put them together in a vector.','It points in the steepest uphill direction.'],
'f = x² + 3y\n∂f/∂x = 2x,  ∂f/∂y = 3\nat (1, 5): gradient = (2, 3)',
'What is the gradient of f = x²y at (2, 3)?','(12, 4)',['(4, 12)','(6, 4)','(12, 2)'],'∂f/∂x = 2xy and ∂f/∂y = x².','2·2·3 = 12 and 2² = 4.');
L('MTAI4-a','Gradient descent','Walk downhill to the best answer',
['Start somewhere.','Find the gradient there.','Take a small step in the opposite direction.','Repeat until it stops improving.'],
'f(x) = x², start x = 4, rate 0.1\ngradient = 2·4 = 8\nnew x = 4 − 0.1·8 = 3.2',
'For f(x) = x², you are at x = 5 with rate 0.1. What is the new x?','4',['6','4.5','−5'],'Gradient is 2·5 = 10.','5 − 0.1 · 10 = 4.');
L('MTAI4-b','Choosing the learning rate','Steps that are neither tiny nor wild',
['Too small: training is very slow.','Too big: it jumps over the minimum and may get worse.','Watch the loss. It should fall steadily.','If the loss blows up, lower the rate.'],
'f = x², x = 1, rate 1.5\nnew x = 1 − 1.5·2 = −2 → then 4 → then −8: it blows up',
'The loss keeps getting bigger each step. What do you try first?','A smaller learning rate',['A bigger learning rate','More steps','Less data'],'It is jumping too far.','Growing loss usually means that each step overshoots the minimum.');
L('MTAI5-a','Bayes’ theorem','Update a belief with evidence',
['Imagine 1,000 cases.','Count how many truly have it, and how many of those test positive.','Count the false positives among the rest.','Answer = true positives ÷ all positives.'],
'1% have it, test catches 90%, false alarm 9%\nOf 1,000: 10 have it → 9 positive\n990 don’t → about 89 positive\n9 / 98 ≈ 9%',
'1% of people have an illness. A test catches 90% of cases but gives 9% false alarms. Why does a positive result mean only about a 9% chance of having it?','Healthy people are far more common, so false alarms pile up',['The test is broken','90% was a typo','Bayes only works for rare things'],'Compare 9 with 89.','A small share of a huge group is still more people than most of a tiny group.');
L('MTAI5-b','Expected value','The long-run average',
['List each outcome and its probability.','Multiply each pair.','Add them up.'],
'Fair die: (1+2+3+4+5+6)/6 = 3.5\nYou never roll 3.5. It is the average over many rolls.',
'You win ₹100 with probability 0.2, otherwise nothing. What is the expected win?','₹20',['₹100','₹50','₹2'],'100 × 0.2, plus 0 × 0.8.','100 · 0.2 + 0 · 0.8 = 20.');
L('MTAI6-a','Fit a line to data','Linear regression from start to finish',
['Guess a line: ŷ = wx + b.','Error = prediction − real value.','Square the errors and average them. That is the loss.','Change w and b to make the loss smaller.'],
'w = 2, b = 1, x = 3 → ŷ = 7\nreal y = 9 → error −2 → squared 4',
'Why square the errors?','So minus and plus errors don’t cancel out',['To make them smaller','To get whole numbers','To remove b'],'What is −3 plus 3?','Errors of −3 and +3 would add to 0 and look perfect. Squared, they give 18.');
L('MTAI6-b','The sigmoid','Turn any number into a probability',
['σ(z) = 1 / (1 + e⁻ᶻ).','The output is always between 0 and 1.','z = 0 gives exactly 0.5.','Above 0.5 usually means yes, and below means no.'],
'z = 4  → about 0.98\nz = 0  → 0.5\nz = −4 → about 0.02',
'A model gives z = −3. What does it think?','Probably no',['Probably yes','Exactly 50:50','It is an error'],'Is it above or below z = 0?','Negative z gives less than 0.5. Here it is about 0.05.');

/* ---------- Trimester 2: Front end ---------- */
L('FSFE1-a','What happens when you open a page','From address to pixels',
['DNS turns the name into an IP address.','The browser sends an HTTP request.','The server sends back HTML.','The browser builds the DOM, adds the CSS, lays it out and paints it.'],
'example.com → IP address → GET / → HTML → DOM + CSS → screen',
'What is the DOM?','The browser’s live tree of the page’s elements',['The server’s database','A CSS file','The website’s name'],'JavaScript changes this to change the page.','The browser turns HTML text into a tree of objects, and scripts can read and change it.');
L('FSFE1-b','Semantic HTML','Pages everyone can use',
['Pick the tag for its meaning, not its look.','button does things, and a goes places.','Every input needs a label.','Use h1 to h6 in order, like a table of contents.'],
'<label for="mail">Email</label>\n<input id="mail" type="email">\n<button>Sign up</button>',
'Why use <button> instead of a clickable <div>?','It works with the keyboard and screen readers automatically',['It loads faster','It is always blue','div is outdated'],'Try using the page without a mouse.','A button can be focused, pressed with Enter or Space, and announced properly. A div has none of that.');
L('FSFE2-a','Flexbox or grid?','Lay things out without fighting CSS',
['One row or one column: flexbox.','Rows and columns together: grid.','justify-content works along the main direction.','align-items works across it.'],
'.menu  { display: flex; gap: 12px; }\n.photos { display: grid; grid-template-columns: repeat(3, 1fr); }',
'In a flex row, which one centres items vertically?','align-items: center',['justify-content: center','text-align: center','gap: center'],'Vertical is across the row.','The main direction is horizontal, so vertical is the cross direction, which align-items controls.');
L('FSFE2-b','Design for the phone first','One page for every screen',
['Write the phone layout first, with no media query.','Add min-width rules for bigger screens.','Use flexible sizes such as %, fr and rem.','Test at 360 px wide.'],
'.cards { display: grid; gap: 16px; }\n@media (min-width: 700px) {\n  .cards { grid-template-columns: 1fr 1fr; }\n}',
'With this CSS, how many columns does a 400 px phone show?','1',['2','4','None'],'Is 400 at least 700?','The two-column rule starts at 700 px, so the phone keeps the simple one-column layout.');
L('FSFE3-a','let, const and ===','Safer JavaScript basics',
['Use const by default.','Use let when the value will be reassigned.','Use === because == converts types first.'],
'5 == "5"    → true   (converted)\n5 === "5"   → false  (different types)',
'Can you push an item into an array declared with const?','Yes, const only stops reassigning the variable',['No, it is frozen','Only once','Only numbers'],'The name is fixed. What about the contents?','const list = [] can’t point to another array, but its contents can still change.');
L('FSFE3-b','async and await','Wait for data without freezing the page',
['fetch returns a promise: "I’ll have it later".','await pauses this function until it arrives.','await normally sits inside an async function.','Use try/catch, because networks fail.'],
'async function load() {\n  try {\n    const res = await fetch("/api/cakes");\n    const cakes = await res.json();\n    show(cakes);\n  } catch (e) { showError(); }\n}',
'What do you get if you forget await before fetch?','A promise, not the response',['The data, but faster','null','A syntax error'],'What does fetch return?','Without await you hold the promise itself, so calling res.json() on it fails.');
L('FSFE4-a','React state','Make the screen update itself',
['Keep changing data in state with useState.','Change it only with the setter.','React then draws the component again.','Changing a normal variable won’t update the screen.'],
'const [count, setCount] = useState(0);\n<button onClick={() => setCount(count + 1)}>\n  {count}\n</button>',
'Why doesn’t count = count + 1 update the screen?','React isn’t told that anything changed',['count is a string','Buttons can’t change numbers','You need a page reload'],'Who tells React to draw again?','Only the setter tells React to draw the component again.');
L('FSFE4-b','Props and state','Know who owns the data',
['Props come from the parent and are read-only.','State belongs to the component.','Two components need the same data? Move it up to their shared parent.','To change it from a child, pass a function down.'],
'<Cake name="lemon" onEat={eat} />\nname  → prop, read-only\nonEat → function the child calls',
'Two sibling components need the same list. Where does the state go?','In their closest shared parent',['In both, copied','In the first sibling','In the CSS'],'Who can hand it to both?','The parent passes it down to both, so there is one copy and they always agree.');
L('FSFE5-a','Angular in four words','Find your way around an Angular app',
['Component: a piece of the screen.','Template: its HTML.','Service: shared logic or data.','Dependency injection: Angular hands you the service, so you don’t create it.'],
'{{ name }}          show a value\n[src]="photo"       set a property\n(click)="save()"    listen to an event',
'In Angular, what does (click)="save()" do?','Runs save() when clicked',['Shows the text save','Sets the click property','Imports a service'],'Round brackets mean events going out.','Round brackets listen for events, and square brackets set properties.');
L('FSFE5-b','Learn any framework quickly','Ask the same questions every time',
['How do I make a component?','Where does state live, and what updates the screen?','How do I pass data down and events up?','How do I load data and change pages?'],
'State:  React → useState   Angular → signals or class fields\nEvents: React → onClick    Angular → (click)',
'What is mostly the same in React and Angular?','Building screens from components with data and events',['The file names','The template syntax','Both use only plain JavaScript'],'Think of ideas, not spelling.','The ideas carry over. Mostly the spelling changes.');
L('FSFE6-a','Git, day to day','Save points for your code',
['Make a branch for each task.','git add chooses the changes.','git commit saves a snapshot, with a message.','git push uploads it, and a pull request asks others to review it.'],
'git switch -c add-login\ngit add .\ngit commit -m "Add login form"\ngit push -u origin add-login',
'What does git commit do?','Saves a snapshot on your computer',['Uploads to GitHub','Deletes old code','Merges two branches'],'Which command uploads?','commit is local. push sends your commits to GitHub.');
L('FSFE6-b','Stop XSS','Never let user text become code',
['Any text from a user could contain a script.','Show it as text, never as HTML.','In plain JavaScript, use textContent and not innerHTML.','React escapes text for you, unless you use dangerouslySetInnerHTML.'],
'comment = "<img src=x onerror=steal()>"\nel.innerHTML = comment    ✗ runs it\nel.textContent = comment  ✓ just shows it',
'Which is safe for showing a user’s comment?','textContent',['innerHTML','document.write','eval'],'Which one treats it as plain text?','textContent never reads its input as HTML, so nothing in it can run.');

// L(id, title, what it makes, [method steps], example, question, right answer, [wrong answers], hint, why)
// The id starts with the module it belongs to, e.g. PSPJ3-b is Java, module 3. Never change an id: saved progress uses it.
window.LESSONS=[];
const L=(id,t,w,s,e,q,r,o,h,y)=>LESSONS.push({id,m:id.split('-')[0],t,w,s,e,q,r,o,h,y});

/* ---------- Trimester 1: Java ---------- */
L('PSPJ1-a','Turn a problem into a program','A clear plan before any code',
['Write the inputs: what you are given.','Write the output: what you must produce.','List the steps between them in plain words.','Try the steps by hand on one small example. Only then type code.'],
'Problem: average of 3 marks\nInput: a, b, c\nSteps: add them, divide by 3.0\nOutput: the average\nBy hand: 6, 7, 8 → 21 / 3.0 = 7.0',
'What should you do right after writing your steps in plain words?','Trace them by hand on a small example',['Type the whole program','Add comments to the code','Pick a faster algorithm'],
'You would taste the batter before baking the whole tray.','A hand trace finds a wrong step in seconds. Finding the same mistake in finished code takes much longer.');
L('PSPJ1-b','int division drops the decimals','Correct answers when you divide',
['If both numbers are int, Java gives an int.','The decimal part is thrown away, not rounded.','Make one side a double to keep the decimals.','% gives the remainder.'],
'7 / 2     → 3\n7 / 2.0   → 3.5\n7 % 2     → 1',
'What is 9 / 4 in Java?','2',['2.25','2.5','3'],'Both numbers are int. What happens to the decimal part?','9 / 4 is 2.25, but int division throws away the .25 and leaves 2.');
L('PSPJ2-a','if ladders stop at the first match','Exactly one branch runs',
['Java checks the conditions from top to bottom.','The first true one runs.','Everything after it is skipped, even if it is also true.','So put the strictest condition first.'],
'int m = 95;\nif (m >= 40) print("Pass");\nelse if (m >= 90) print("Top");\n// prints Pass, and never reaches Top',
'With m = 95, how do you make this code print "Top"?','Check m >= 90 before m >= 40',['Change else if to else','Make m a double','Add a break after Pass'],
'Which condition should get the first chance?','95 passes both tests, so the order decides. The strictest test has to come first.');
L('PSPJ2-b','Count loop turns exactly','No more off-by-one errors',
['Find the start value.','Find the last value that still passes the condition.','Turns = last − start + 1, when the step is 1.','Check the edge: is it < or <= ?'],
'for (int i = 0; i < 5; i++)   → 0 1 2 3 4   (5 turns)\nfor (int i = 1; i <= 5; i++)  → 1 2 3 4 5   (5 turns)\nfor (int i = 0; i <= 5; i++)  → 0 1 2 3 4 5 (6 turns)',
'How many times does for (int i = 2; i < 8; i++) run?','6',['5','7','8'],'List the values of i: 2, 3, … What is the last one that is less than 8?','i goes through 2, 3, 4, 5, 6, 7. That is 7 − 2 + 1 = 6 turns.');
L('PSPJ3-a','What a method can change','Predict what the caller sees',
['Java always passes a copy of the value.','For an int, the copy is the number itself, so the original stays the same.','For an array, the copy is the address of the same array.','So changes inside the array show up outside, and changes to the int do not.'],
'void change(int[] arr, int n) {\n  arr[0] = 99;\n  n = 99;\n}\nint[] a = {1};  int n = 1;\nchange(a, n);   // a[0] is 99, n is still 1',
'Why does the caller’s int stay the same?','The method only got a copy of the number',['ints are constants in Java','The method returned void','Only arrays can be passed to methods'],
'If you photocopy a recipe and write on the copy, what happens to the original?','You spotted the array change in the quiz. This is the other half: the int is a separate copy, while the array copy still points to the same array.');
L('PSPJ3-b','Recursion: don’t forget the last call','Get the full answer from a recursive method',
['Find the base case: the call that stops.','Write each call on its own line until you reach it.','Put in the base case’s value. It counts too.','Work back up, adding as you go.'],
'int f(int n) {\n  if (n <= 1) return 1;\n  return n + f(n - 2);\n}\nf(5) = 5 + f(3)\n     = 5 + 3 + f(1)\n     = 5 + 3 + 1 = 9',
'What is f(7)?','16',['15','12','10'],'Write the calls: 7, 5, 3, then f(1). What does f(1) return?','7 + 5 + 3 + 1 = 16. Leaving out the last 1 gives 15, which is the same slip that turns 9 into 8.');
L('PSPJ3-c','Walk through an array','Find the largest value in any array',
['Indexes go from 0 to length − 1.','Start with the first element as your best so far.','Visit each element and replace the best when you find a bigger one.','After the loop, the best is the answer.'],
'int best = a[0];\nfor (int i = 1; i < a.length; i++)\n  if (a[i] > best) best = a[i];',
'Why start with best = a[0] instead of best = 0?','If every value is negative, 0 would be wrong',['0 is slower','a[0] is always the largest','Java does not allow 0'],'Try it on {-5, -2, -9}.','With all negative numbers, nothing beats 0, so you would return a value that isn’t in the array.');
L('PSPJ4-a','Class and object','Know what you are creating',
['A class is the recipe.','An object is one thing made from it, using new.','Each object has its own field values.','A constructor sets up the values when the object is made.'],
'class Cake {\n  String flavour;\n  Cake(String f) { this.flavour = f; }\n}\nCake a = new Cake("lemon");\nCake b = new Cake("cocoa");',
'If you change a.flavour, what happens to b.flavour?','Nothing, because b is a separate object',['It changes too','It becomes null','The code does not compile'],'Two cakes, one recipe. You ice one of them.','Each object keeps its own fields. Only static fields are shared by the whole class.');
L('PSPJ4-b','try, catch, finally','A program that survives a bad input',
['Put risky code in try.','If it throws, Java jumps straight to the matching catch.','The rest of the try block is skipped.','finally runs either way.'],
'try {\n  print("A");\n  int x = 5 / 0;\n  print("B");\n} catch (ArithmeticException e) {\n  print("C");\n} finally {\n  print("D");\n}',
'What does this print?','A C D',['A B C D','A C','A B D'],'The exception happens before print("B").','A prints, the division throws, B is skipped, catch prints C, and finally always prints D.');
L('PSPJ5-a','== or equals for Strings?','Compare text correctly',
['== asks: are these the same object?','equals asks: is the text the same?','new String(...) always makes a new object.','So == can be false when the text matches. It is not an error.'],
'String a = new String("hi");\nString b = new String("hi");\na == b        → false\na.equals(b)   → true',
'Two cakes from the same recipe: which check says they are "the same"?','equals, because the contents match',['==, because the recipe matches','Both of them','Neither, it gives an error'],'One check looks at the contents. The other asks if it is literally the same cake.','They are two objects with the same contents. equals gives true, while == gives false. Both lines compile and run.');
L('PSPJ5-b','Strings never change','Keep the result you made',
['A String is immutable: no method changes it.','Methods like toUpperCase() return a new String.','Save the result, or it is lost.','To build text in a loop, use StringBuilder.'],
'String s = "java";\ns.toUpperCase();\nprint(s);          // java\ns = s.toUpperCase();\nprint(s);          // JAVA',
'String s = "cat"; s.concat("s"); What is s now?','cat',['cats','s','null'],'Was the result saved anywhere?','concat returned "cats", but nobody stored it. s still points to "cat".');
L('PSPJ6-a','List, Set or Map?','Pick the right container',
['Order and repeats matter: use a List.','Only unique items matter: use a Set.','You look things up by a key: use a Map.','Say what you need in one sentence, then choose.'],
'List<String> steps      // in order, repeats are fine\nSet<String> allergies   // no repeats\nMap<String,Integer> price // name → price',
'You need each student’s marks by roll number. What fits?','HashMap',['ArrayList','HashSet','A plain int'],'You will search by roll number, which is a key.','A Map connects each key (roll number) to a value (marks), so you can look it up directly.');
L('PSPJ6-b','A stream is a small assembly line','Filter and change a list in one go',
['Start with list.stream().','filter keeps the items that pass a test.','map changes each item into something else.','Finish with a step that gives a result, like toList() or count().'],
'List.of(1, 2, 3, 4).stream()\n  .filter(n -> n % 2 == 0)\n  .map(n -> n * 10)\n  .toList();        // [20, 40]',
'What does filter(n -> n > 2) then map(n -> n + 1) give for [1, 2, 3]?','[4]',['[2, 3, 4]','[3]','[3, 4]'],'Filter first. Which numbers are left?','Only 3 passes the filter, then map makes it 4.');

/* ---------- Trimester 1: Digital design ---------- */
L('DDCA1-a','Fetch, decode, execute','How a CPU runs every program',
['Fetch: get the next instruction from memory. The program counter (PC) says where it is.','Decode: work out what it means and which registers it uses.','Execute: do it, for example add two numbers.','Move the PC on and repeat, billions of times.'],
'Like following a recipe card:\nFetch   → read the next line\nDecode  → "ah, that means whisk the eggs"\nExecute → whisk the eggs',
'Which part remembers where the next instruction is?','The program counter',['The ALU','The control unit','The data memory'],'It keeps your place in the recipe.','The PC holds the address of the instruction, so fetch knows where to look.');
L('DDCA1-b','Read a RISC-V instruction','Understand simple assembly',
['The first word is the action.','The next register is where the result goes.','The rest are the inputs.','lw loads from memory, and sw stores to memory.'],
'add x5, x6, x7    → x5 = x6 + x7\naddi x5, x6, 10   → x5 = x6 + 10\nlw x5, 8(x10)     → x5 = memory[x10 + 8]',
'What does add x1, x2, x3 do?','Puts x2 + x3 into x1',['Puts x1 + x2 into x3','Adds all three into x3','Stores x1 in memory'],'The result’s home comes first.','In RISC-V the destination register comes first, then the inputs.');
L('DDCA2-a','The path of one instruction','See what the datapath does',
['The PC picks an instruction from instruction memory.','The register file supplies the input values.','The ALU calculates.','The result goes back to a register, or the ALU’s answer is used as a memory address.'],
'add:  PC → instruction memory → registers → ALU → register\nlw:   PC → instruction memory → registers → ALU (address) → data memory → register',
'Why does lw use the ALU?','To calculate the memory address',['To compare two values','To move the PC back','It doesn’t use the ALU'],'lw x5, 8(x10): what has to be added?','The address is the base register plus the offset, and adding is the ALU’s job.');
L('DDCA2-b','The control unit gives orders','Know who decides what happens',
['It reads the instruction’s opcode.','It switches signals on or off, such as RegWrite and MemRead.','Multiplexers use those signals to choose between inputs.','The data itself goes through the datapath, not the control unit.'],
'add → RegWrite = 1, MemWrite = 0\nsw  → RegWrite = 0, MemWrite = 1',
'For sw (store word), which signal must be on?','MemWrite',['RegWrite','MemRead','None of them'],'Store: where is the data going?','sw writes to memory and doesn’t change a register, so MemWrite is 1 and RegWrite is 0.');
L('DDCA3-a','The register file','The CPU’s tiny, fast worktop',
['Registers sit inside the CPU, so they are very fast.','RISC-V has 32 of them, x0 to x31.','In one clock it can read two and write one.','x0 is always 0.'],
'32 registers need 5 bits to choose one, because 2⁵ = 32.',
'How many bits choose one of 32 registers?','5',['4','6','32'],'2 to what power is 32?','2⁵ = 32, so five bits can name every register from 0 to 31.');
L('DDCA3-b','Why there are layers of memory','Fast and big at the same time',
['Fast memory is small and expensive.','Big memory is slower and cheaper.','Programs reuse the same data and nearby data. This is called locality.','So keep what you are using now in the fast layer, the cache.'],
'Registers → cache → main memory → storage\nfastest and smallest  →  slowest and biggest\nLike worktop → cupboard → supermarket.',
'Why does a small cache help so much?','Programs keep reusing the same and nearby data',['It holds the whole program','It makes the clock faster','It replaces the registers'],'Which ingredients stay out on the worktop?','Because of locality, most requests are for something used recently or next to it, and that is already in the cache.');
L('DDCA4-a','Latch or flip-flop?','Know when a bit is allowed to change',
['Both store one bit.','A latch is level-sensitive: while enable is on, the output follows the input.','An edge-triggered flip-flop looks at the input only at the instant the clock changes.','CPUs use flip-flops so everything updates together.'],
'Latch     = oven door held open: things go in the whole time\nFlip-flop = a photo: only the instant of the click counts',
'The input changes while the clock stays high. What does a rising-edge flip-flop do?','Nothing, until the next rising edge',['Follows the input at once','Resets to 0','Flips its output'],'When does the camera click?','It samples only on the rising edge. A latch that is enabled would have followed the change.');
L('DDCA4-b','Finite state machines','Design anything that has steps',
['List the states it can be in.','List the inputs that can arrive.','For each state and input, write the next state.','Store the current state in flip-flops.'],
'Traffic light:\nGreen → (timer) → Yellow → (timer) → Red → (timer) → Green',
'How many flip-flops do you need for 4 states, using binary codes?','2',['1','3','4'],'Each flip-flop holds one bit. How many codes do n bits give?','2 bits give 00, 01, 10 and 11, which is enough for 4 states.');
L('DDCA5-a','Half adder and full adder','Add bits the way a CPU does',
['Add the input bits as normal numbers.','Write the total in binary.','The right bit is the sum.','The left bit is the carry-out.'],
'1 + 1     = 2 = 10 → sum 0, carry 1\n1 + 1 + 1 = 3 = 11 → sum 1, carry 1',
'A full adder gets 1, 0 and carry-in 1. What comes out?','Sum 0, carry 1',['Sum 1, carry 0','Sum 1, carry 1','Sum 0, carry 0'],'1 + 0 + 1 = 2. What is 2 in binary?','2 is 10 in binary, so the sum bit is 0 and the carry is 1.');
L('DDCA5-b','Negative numbers: two’s complement','Subtract using only an adder',
['Write the positive number in binary.','Flip every bit.','Add 1.','Now a − b is just a + (−b).'],
'5  = 0101\nflip → 1010\n+1   → 1011 = −5 (in 4 bits)',
'What is −3 in 4-bit two’s complement?','1101',['1011','1100','0011'],'3 = 0011. Flip it, then add 1.','0011 flips to 1100, and adding 1 gives 1101.');
L('DDCA6-a','The basic gates','The bricks of every chip',
['AND: 1 only if both inputs are 1.','OR: 1 if at least one is 1.','XOR: 1 if the inputs are different.','NAND and NOR are AND and OR flipped.'],
'A B | AND OR XOR NAND\n0 0 |  0   0   0   1\n0 1 |  0   1   1   1\n1 0 |  0   1   1   1\n1 1 |  1   1   0   0',
'Which gate gives the sum bit of a half adder?','XOR',['AND','OR','NAND'],'The sum is 1 when exactly one input is 1.','0+1 and 1+0 give sum 1, while 1+1 gives sum 0. That is exactly XOR. The carry is AND.');
L('DDCA6-b','Build anything from NAND','Why NAND is called universal',
['Join both inputs of a NAND: you get NOT.','Put a NOT after a NAND: you get AND.','Put a NOT on each input of a NAND: you get OR.','With NOT, AND and OR you can build any logic.'],
'NOT A   = A NAND A\nA AND B = NOT (A NAND B)\nA OR B  = (NOT A) NAND (NOT B)',
'What is 1 NAND 1?','0',['1','2','It depends on the clock'],'Do AND first, then flip it.','1 AND 1 is 1, and flipping gives 0. That is also why A NAND A equals NOT A.');

/* ---------- Trimester 1: Maths for computation ---------- */
L('MTCP1-a','If–then statements','Know when an "if" is false',
['p → q means: if p happens, q must happen.','It is false in one case only: p is true and q is false.','If p is false, nothing was promised, so it counts as true.'],
'"If you pass, I’ll bake a cake."\nYou pass, no cake  → I broke my word (false)\nYou don’t pass     → I promised nothing (true)',
'When is p → q false?','p is true and q is false',['p is false and q is true','Both are false','Both are true'],'When was the promise broken?','Only a true p with a false q breaks the promise.');
L('MTCP1-b','Contrapositive: flip and negate','Rewrite an "if" without changing it',
['Start with: if p, then q.','Swap the two parts.','Negate both of them.','You get: if not q, then not p. It always means the same as the original.'],
'If it rains, class is cancelled.\nContrapositive: if class is NOT cancelled, it is NOT raining.  ✓ same meaning\nInverse: if it does not rain, class is not cancelled.  ✗ not the same',
'What is the contrapositive of "If the oven is on, the kitchen is warm"?','If the kitchen is not warm, the oven is not on',['If the oven is not on, the kitchen is not warm','If the kitchen is warm, the oven is on','If the oven is on, the kitchen is not warm'],'Do both jobs: swap, and negate.','Negating without swapping gives the inverse, which can be false. The kitchen could be warm for another reason.');
L('MTCP1-c','Proof by induction','Prove something for every number',
['Base: show it is true for the first case.','Assume it is true for k.','Use that to show it is true for k + 1.','Like dominoes: the first falls, and each one knocks over the next.'],
'1 + 2 + … + n = n(n+1)/2\nBase n = 1: 1 = 1·2/2 ✓\nStep: k(k+1)/2 + (k+1) = (k+1)(k+2)/2 ✓',
'What goes wrong if you skip the base case?','Nothing starts the chain, so nothing is proved',['The proof is only slower','It works for even numbers only','Nothing goes wrong'],'What if nobody pushes the first domino?','The step only says "if k works, so does k + 1". Without a first true case, that never begins.');
L('MTCP2-a','Counting with overlap','Count two groups without double counting',
['Add the sizes of both sets.','Things in both sets got counted twice.','Subtract the overlap once.'],
'|A ∪ B| = |A| + |B| − |A ∩ B|\n20 like cake, 15 like cookies, 5 like both\n20 + 15 − 5 = 30',
'12 know Java, 10 know Python and 4 know both. How many know at least one?','18',['22','26','14'],'12 + 10 counts four people twice.','12 + 10 − 4 = 18.');
L('MTCP2-b','Equivalence relations','Check whether a rule makes neat groups',
['Reflexive: everything is related to itself.','Symmetric: if a relates to b, then b relates to a.','Transitive: if a → b and b → c, then a → c.','If all three hold, the set splits into separate groups.'],
'"Has the same birthday month as" passes all three, and splits people into 12 groups.\n"Is taller than" fails the first two.',
'Why is ≤ on numbers not an equivalence relation?','It is not symmetric',['It is not reflexive','It is not transitive','It is one'],'3 ≤ 5. Is 5 ≤ 3?','≤ is reflexive and transitive, but 3 ≤ 5 does not give 5 ≤ 3.');
L('MTCP3-a','Permutation or combination?','Choose the right counting formula',
['Ask: does order matter?','Yes: permutation, nPr = n! / (n − r)!','No: combination, nCr = n! / (r!(n − r)!)','Test it: does swapping two picks give a different result?'],
'1st, 2nd and 3rd prize from 5 people: 5·4·3 = 60\nA team of 3 from 5 people: 60 / 3! = 10',
'How many ways can you choose 2 cupcakes from 6 different ones?','15',['30','12','36'],'Does lemon-then-cocoa differ from cocoa-then-lemon?','Order doesn’t matter: 6·5 / 2 = 15.');
L('MTCP3-b','The pigeonhole principle','Prove a match must exist',
['Decide what the items are.','Decide what the boxes are.','If there are more items than boxes, some box has at least two items.'],
'13 people, 12 months\n→ at least two share a birth month.',
'A drawer has socks in 3 colours. How many must you take to be sure of a matching pair?','4',['2','3','6'],'What is the unluckiest start?','Three socks could be three different colours. The fourth must match one of them.');
L('MTCP4-a','GCD with the Euclidean algorithm','The biggest shared divisor, fast',
['Divide the bigger number by the smaller one.','Keep the remainder.','Replace the pair with the smaller number and the remainder.','When the remainder is 0, the last divisor is the GCD.'],
'gcd(84, 30)\n84 = 2·30 + 24\n30 = 1·24 + 6\n24 = 4·6 + 0   → gcd = 6',
'What is gcd(48, 18)?','6',['3','9','12'],'48 = 2·18 + 12. Carry on with 18 and 12.','48 and 18 → 18 and 12 → 12 and 6 → remainder 0, so the GCD is 6.');
L('MTCP4-b','Clock arithmetic (mod)','Work with remainders',
['a mod n is the remainder after dividing by n.','You can reduce numbers early, before adding or multiplying.','This keeps the numbers small.'],
'10 o’clock + 5 hours → 15 mod 12 = 3 o’clock\n(17 · 23) mod 5 = (2 · 3) mod 5 = 1',
'What is (14 · 9) mod 4?','2',['0','1','3'],'Reduce first: 14 mod 4 and 9 mod 4.','14 mod 4 = 2 and 9 mod 4 = 1, so the answer is 2 · 1 = 2.');
L('MTCP5-a','The handshake check','Spot graphs that can’t exist',
['Every edge has two ends.','So all the degrees added together equal 2 × the number of edges.','That total must be even.','If it is odd, the graph is impossible.'],
'5 vertices, each of degree 3\ntotal = 5 · 3 = 15, which is odd → impossible\n4 vertices, each of degree 3: total 12 → fine, 6 edges',
'Can a graph have 7 vertices, each of degree 5?','No, because the total 35 is odd',['Yes, because 5 is less than 7','Yes, with 35 edges','No, because 7 is prime'],'Multiply, then check whether it is even.','7 · 5 = 35 is odd, but every edge adds 2 to the total, so it can’t happen.');
L('MTCP5-b','Trees','Connected with nothing extra',
['A tree is connected and has no cycles.','With n vertices it always has n − 1 edges.','Remove any edge and it splits in two.','Add any edge and you get a cycle.'],
'6 vertices → 5 edges, whatever shape the tree has.',
'A connected graph has 8 vertices and 8 edges. Is it a tree?','No, it has one edge too many',['Yes','No, it has one edge too few','Only if it is directed'],'A tree on 8 vertices has how many edges?','It would need exactly 7. The extra edge creates a cycle.');
L('MTCP6-a','Simplify with Boolean laws','Shorter logic with the same meaning',
['A + A = A and A · A = A.','A + A′ = 1 and A · A′ = 0.','Absorption: A + AB = A.','De Morgan: (AB)′ = A′ + B′ and (A + B)′ = A′B′.'],
'AB + AB′ = A(B + B′) = A · 1 = A',
'What is (A + B)′?','A′ B′',['A′ + B′','AB','A + B′'],'Break the bar, and change the sign.','De Morgan: "not (A or B)" means "not A and not B".');
L('MTCP6-b','Solve a recurrence','Jump straight to the nth term',
['Write the characteristic equation: replace aₙ with r².','Solve for r.','With two different roots: aₙ = A·r₁ⁿ + B·r₂ⁿ.','Use the starting values to find A and B.'],
'aₙ = 5aₙ₋₁ − 6aₙ₋₂\nr² = 5r − 6 → r = 2 or 3\naₙ = A·2ⁿ + B·3ⁿ',
'What are the roots for aₙ = 3aₙ₋₁ − 2aₙ₋₂?','1 and 2',['2 and 3','−1 and −2','1 and 3'],'Solve r² − 3r + 2 = 0.','r² − 3r + 2 = (r − 1)(r − 2), so r is 1 or 2.');

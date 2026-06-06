const daaQuestions = [

{
id:301,
subject:"DAA",
question:"What are two main measures of algorithm efficiency?",
options:[
"Processor and Memory",
"Complexity and Capacity",
"Time and Space",
"Data and Space"
],
answer:"Time and Space",
explanation:"Algorithm efficiency is measured using time complexity and space complexity."
},

{
id:302,
subject:"DAA",
question:"The time factor when determining algorithm efficiency is measured by:",
options:[
"Counting microseconds",
"Counting the number of key operations",
"Counting the number of statements",
"Counting kilobytes"
],
answer:"Counting the number of key operations",
explanation:"Time complexity is analyzed by counting key operations performed by the algorithm."
},

{
id:303,
subject:"DAA",
question:"Which of the following case does not exist in complexity theory?",
options:[
"Best Case",
"Worst Case",
"Average Case",
"Null Case"
],
answer:"Null Case",
explanation:"Best, Worst, and Average cases are standard complexity measures."
},

{
id:304,
subject:"DAA",
question:"Which technique is used to solve the 8 Queens problem?",
options:[
"Greedy",
"Dynamic Programming",
"Branch and Bound",
"Backtracking"
],
answer:"Backtracking",
explanation:"The 8 Queens problem is a classic backtracking problem."
},

{
id:305,
subject:"DAA",
question:"Sorting is not possible using which method?",
options:[
"Insertion",
"Selection",
"Deletion",
"Exchange"
],
answer:"Deletion",
explanation:"Deletion alone cannot be used as a sorting technique."
},

{
id:306,
subject:"DAA",
question:"Dijkstra's algorithm bears similarity to:",
options:[
"BFS",
"Prim's Algorithm",
"DFS",
"Both BFS and DFS"
],
answer:"Prim's Algorithm",
explanation:"Dijkstra's and Prim's algorithms use similar greedy approaches."
},

{
id:307,
subject:"DAA",
question:"The first step in solving a problem is:",
options:[
"Understanding the Problem",
"Identify the Problem",
"Evaluate the Solution",
"Implementation"
],
answer:"Understanding the Problem",
explanation:"A clear understanding of the problem is essential before designing a solution."
},

{
id:308,
subject:"DAA",
question:"Which solution requires reasoning based on knowledge and experience?",
options:[
"Algorithmic Solution",
"Heuristic Solution",
"Random Solution",
"Optimal Solution"
],
answer:"Heuristic Solution",
explanation:"Heuristics use practical experience and reasoning."
},

{
id:309,
subject:"DAA",
question:"The space factor when determining algorithm efficiency is measured by:",
options:[
"Maximum memory needed",
"Minimum memory needed",
"Average memory needed",
"Disk space needed"
],
answer:"Maximum memory needed",
explanation:"Space complexity measures the maximum memory required."
},

{
id:310,
subject:"DAA",
question:"Prim's algorithm is based on which design technique?",
options:[
"Divide and Conquer",
"Dynamic Programming",
"Greedy Method",
"Branch and Bound"
],
answer:"Greedy Method",
explanation:"Prim's algorithm builds the MST using a greedy approach."
},

{
id:311,
subject:"DAA",
question:"What represents the minimum number of steps executed for given parameters?",
options:[
"Average Case",
"Worst Case",
"Time Complexity",
"Best Case"
],
answer:"Best Case",
explanation:"Best case represents the minimum execution steps."
},

{
id:312,
subject:"DAA",
question:"What represents the maximum number of steps executed for given parameters?",
options:[
"Average Case",
"Worst Case",
"Time Complexity",
"Best Case"
],
answer:"Worst Case",
explanation:"Worst case represents the maximum execution steps."
},

{
id:313,
subject:"DAA",
question:"Graphical representation of an algorithm is called:",
options:[
"Pseudo Code",
"Graph Coloring",
"Flow Chart",
"Dynamic Programming"
],
answer:"Flow Chart",
explanation:"Flowcharts visually represent algorithm steps."
},

{
id:314,
subject:"DAA",
question:"O(1) complexity indicates:",
options:[
"Constant Time",
"Quadratic Time",
"Linear Time",
"Cubic Time"
],
answer:"Constant Time",
explanation:"O(1) means execution time remains constant regardless of input size."
},

{
id:315,
subject:"DAA",
question:"O(n) complexity indicates:",
options:[
"Constant Time",
"Quadratic Time",
"Linear Time",
"Cubic Time"
],
answer:"Linear Time",
explanation:"Execution time grows linearly with input size."
},

{
id:316,
subject:"DAA",
question:"O(n²) complexity indicates:",
options:[
"Constant Time",
"Quadratic Time",
"Linear Time",
"Cubic Time"
],
answer:"Quadratic Time",
explanation:"Execution time grows proportionally to n squared."
},

{
id:317,
subject:"DAA",
question:"O(n³) complexity indicates:",
options:[
"Exponential Time",
"Quadratic Time",
"Linear Time",
"Cubic Time"
],
answer:"Cubic Time",
explanation:"Execution time grows proportionally to n cubed."
},

{
id:318,
subject:"DAA",
question:"O(2ⁿ) complexity indicates:",
options:[
"Constant Time",
"Quadratic Time",
"Linear Time",
"Exponential Time"
],
answer:"Exponential Time",
explanation:"Execution time doubles with each additional input element."
},

{
id:319,
subject:"DAA",
question:"Tight bound is denoted by:",
options:[
"Ω",
"Θ",
"ω",
"O"
],
answer:"Θ",
explanation:"Theta (Θ) represents the tight bound."
},

{
id:320,
subject:"DAA",
question:"Upper bound is denoted by:",
options:[
"Ω",
"Θ",
"ω",
"O"
],
answer:"O",
explanation:"Big O notation represents the upper bound."
},

{
id:321,
subject:"DAA",
question:"Lower bound is denoted by:",
options:[
"Ω",
"Θ",
"ω",
"O"
],
answer:"Ω",
explanation:"Omega (Ω) notation represents the lower bound."
},

{
id:322,
subject:"DAA",
question:"The output of Kruskal's and Prim's algorithms is:",
options:[
"Maximum Spanning Tree",
"Spanning Tree",
"Minimum Spanning Tree",
"Shortest Path"
],
answer:"Minimum Spanning Tree",
explanation:"Both algorithms generate a Minimum Spanning Tree (MST)."
},

{
id:323,
subject:"DAA",
question:"Which algorithm design technique is used in Floyd-Warshall Algorithm?",
options:[
"Backtracking",
"Greedy",
"Dynamic Programming",
"Divide and Conquer"
],
answer:"Dynamic Programming",
explanation:"Floyd-Warshall uses dynamic programming for all-pairs shortest paths."
},

{
id:324,
subject:"DAA",
question:"Which sorting algorithm has the lowest worst-case complexity among these?",
options:[
"Bubble Sort",
"Quick Sort",
"Merge Sort",
"Selection Sort"
],
answer:"Merge Sort",
explanation:"Merge Sort has O(n log n) worst-case complexity."
},

{
id:325,
subject:"DAA",
question:"An algorithm that calls itself directly or indirectly is called:",
options:[
"Sub Algorithm",
"Recursion",
"Polish Notation",
"Traversal"
],
answer:"Recursion",
explanation:"Recursion occurs when a function calls itself."
},

{
id:326,
subject:"DAA",
question:"A complete binary tree where each parent is greater than its children is called:",
options:[
"Binary Search Tree",
"AVL Tree",
"Balanced Tree",
"Heap"
],
answer:"Heap",
explanation:"This property defines a Max Heap."
},

{
id:327,
subject:"DAA",
question:"Which sorting procedure is generally the slowest?",
options:[
"Quick Sort",
"Heap Sort",
"Shell Sort",
"Bubble Sort"
],
answer:"Bubble Sort",
explanation:"Bubble Sort has poor performance for large datasets."
},

{
id:328,
subject:"DAA",
question:"The running time of Floyd-Warshall algorithm is:",
options:[
"Θ(n)",
"Θ(n³)",
"Θ(n²)",
"Θ(n log n)"
],
answer:"Θ(n³)",
explanation:"Floyd-Warshall performs three nested loops."
},

{
id:329,
subject:"DAA",
question:"The time required to search an element in a linked list of length n is:",
options:[
"O(log n)",
"O(n)",
"O(1)",
"O(n²)"
],
answer:"O(n)",
explanation:"Linear traversal may be required to find an element."
},

{
id:330,
subject:"DAA",
question:"Which statement is true?",
options:[
"P is subset of NP",
"NP is subset of P",
"P and NP are equal",
"NP is subset of NP-Hard"
],
answer:"P is subset of NP",
explanation:"Every problem solvable in polynomial time belongs to NP."
}

];
const cQuestions = [

{
id:101,
subject:"C",
question:"Developer of C language is?",
options:[
"Dennis Ritchie",
"Ken Thompson",
"Bill Gates",
"Peter Norton"
],
answer:"Dennis Ritchie",
explanation:"Dennis Ritchie developed the C programming language at Bell Labs."
},

{
id:102,
subject:"C",
question:"C language was developed in which year?",
options:[
"1970",
"1972",
"1976",
"1980"
],
answer:"1972",
explanation:"C was developed by Dennis Ritchie in 1972."
},

{
id:103,
subject:"C",
question:"C is classified as which type of programming language?",
options:[
"High-level",
"Low-level",
"Middle-level",
"Machine-level"
],
answer:"Middle-level",
explanation:"C combines features of both high-level and low-level languages."
},

{
id:104,
subject:"C",
question:"Which symbol is used for preprocessor directives in C?",
options:[
"!",
"#",
"~",
";"
],
answer:"#",
explanation:"All preprocessor directives begin with the # symbol."
},

{
id:105,
subject:"C",
question:"Which of the following is a scalar data type?",
options:[
"Float",
"Array",
"Union",
"Structure"
],
answer:"Float",
explanation:"Float is a scalar data type that stores a single value."
},

{
id:106,
subject:"C",
question:"Which of the following are tokens in C?",
options:[
"Keywords",
"Constants",
"Variables",
"All of the above"
],
answer:"All of the above",
explanation:"Keywords, constants, and identifiers are all tokens in C."
},

{
id:107,
subject:"C",
question:"Which symbol is used to terminate a statement in C?",
options:[
"!",
"#",
"~",
";"
],
answer:";",
explanation:"Every C statement ends with a semicolon."
},

{
id:108,
subject:"C",
question:"Which escape sequence is used for a new line?",
options:[
"\\a",
"\\b",
"\\m",
"\\n"
],
answer:"\\n",
explanation:"The \\n escape sequence moves the cursor to the next line."
},

{
id:109,
subject:"C",
question:"Character constants should be enclosed within:",
options:[
"Single quotes",
"Double quotes",
"Both single and double quotes",
"None of these"
],
answer:"Single quotes",
explanation:"Character constants are enclosed within single quotation marks."
},

{
id:110,
subject:"C",
question:"String constants should be enclosed within:",
options:[
"Single quotes",
"Double quotes",
"Both single and double quotes",
"None of these"
],
answer:"Double quotes",
explanation:"Strings in C are enclosed within double quotation marks."
},

{
id:111,
subject:"C",
question:"Which of the following is a valid compound assignment operator?",
options:[
"a=5",
"a=b",
"a=b=c",
"a+=10"
],
answer:"a+=10",
explanation:"+= is a compound assignment operator."
},

{
id:112,
subject:"C",
question:"The operator && is used for:",
options:[
"Assignment",
"Increment",
"Logical comparison",
"Condition checking"
],
answer:"Condition checking",
explanation:"&& is the logical AND operator used in conditional expressions."
},

{
id:113,
subject:"C",
question:"The operator & is primarily used as:",
options:[
"Bitwise AND",
"Logical AND",
"Addition operator",
"Division operator"
],
answer:"Bitwise AND",
explanation:"The & operator performs a bitwise AND operation."
},

{
id:114,
subject:"C",
question:"The equality operator in C is:",
options:[
":=",
".EQ",
"=",
"=="
],
answer:"==",
explanation:"== is used to compare two values for equality."
},

{
id:115,
subject:"C",
question:"Which operator is used for left bit shifting?",
options:[
">>",
"<<",
"==",
"&&"
],
answer:"<<",
explanation:"<< shifts bits to the left."
},

{
id:116,
subject:"C",
question:"Which operator is known as the ternary operator?",
options:[
"?:",
"*",
"sizeof",
"^"
],
answer:"?:",
explanation:"The conditional operator ?: is the only ternary operator in C."
},

{
id:117,
subject:"C",
question:"Explicit type conversion in C is known as:",
options:[
"Separation",
"Casting",
"Conversion",
"Disjunction"
],
answer:"Casting",
explanation:"Casting converts a value from one data type to another."
},

{
id:118,
subject:"C",
question:"What does a += 4 mean?",
options:[
"a=a+4",
"a+4=a",
"a=4",
"a=4+4"
],
answer:"a=a+4",
explanation:"The += operator adds the value and assigns the result."
},

{
id:119,
subject:"C",
question:"Which pair of functions is used for single character I/O?",
options:[
"getchar() and putchar()",
"scanf() and printf()",
"input() and output()",
"cin and cout"
],
answer:"getchar() and putchar()",
explanation:"These functions are used for character input and output."
},

{
id:120,
subject:"C",
question:"Which header file contains strcmp()?",
options:[
"string.h",
"strings.h",
"text.h",
"strcmp.h"
],
answer:"string.h",
explanation:"strcmp() is declared in string.h."
},

{
id:121,
subject:"C",
question:"Which header file contains character testing functions like isupper()?",
options:[
"ctype.h",
"string.h",
"math.h",
"conio.h"
],
answer:"ctype.h",
explanation:"ctype.h contains character classification functions."
},

{
id:122,
subject:"C",
question:"How many looping statements are available in C?",
options:[
"2",
"3",
"4",
"5"
],
answer:"3",
explanation:"for, while, and do-while are the three looping statements."
},

{
id:123,
subject:"C",
question:"Which of the following is an unconditional control statement?",
options:[
"if-else",
"for",
"goto",
"while"
],
answer:"goto",
explanation:"goto transfers control unconditionally."
},

{
id:124,
subject:"C",
question:"Which of the following is a storage class specifier?",
options:[
"printf",
"scanf",
"auto",
"output"
],
answer:"auto",
explanation:"auto is a storage class specifier in C."
},

{
id:125,
subject:"C",
question:"Array indexing in C starts from:",
options:[
"1",
"-1",
"0",
"Depends on programmer"
],
answer:"0",
explanation:"Arrays in C are zero-indexed."
},

{
id:126,
subject:"C",
question:"Which is the correct declaration of a pointer?",
options:[
"int ptr;",
"*int ptr;",
"int *ptr;",
"*ptr int;"
],
answer:"int *ptr;",
explanation:"Pointers are declared using the * symbol."
},

{
id:127,
subject:"C",
question:"Which function is used to compare two strings?",
options:[
"strcmp()",
"strcat()",
"strrev()",
"strchr()"
],
answer:"strcmp()",
explanation:"strcmp() compares two strings lexicographically."
},

{
id:128,
subject:"C",
question:"Which header file contains sqrt() and pow() functions?",
options:[
"stdio.h",
"string.h",
"ctype.h",
"math.h"
],
answer:"math.h",
explanation:"Mathematical functions are available in math.h."
},

{
id:129,
subject:"C",
question:"Which symbol is used to define an array?",
options:[
"[ ]",
"{ }",
"( )",
"< >"
],
answer:"[ ]",
explanation:"Square brackets are used in array declarations."
},

{
id:130,
subject:"C",
question:"Which of the following is a relational operator?",
options:[
"&&",
">=",
"?:",
"/* */"
],
answer:">=",
explanation:">= compares whether the left operand is greater than or equal to the right operand."
}

];
const javaQuestions = [

{
id:401,
subject:"JAVA",
question:"Who developed Java?",
options:[
"Google",
"Microsoft",
"Sun Microsystems",
"Apple"
],
answer:"Sun Microsystems",
explanation:"Java was developed by Sun Microsystems."
},

{
id:402,
subject:"JAVA",
question:"Which company currently owns Java?",
options:[
"IBM",
"Oracle",
"Google",
"Microsoft"
],
answer:"Oracle",
explanation:"Oracle acquired Sun Microsystems and now owns Java."
},

{
id:403,
subject:"JAVA",
question:"Which of the following is not a Java feature?",
options:[
"Object-Oriented",
"Portable",
"Use of Pointers",
"Secure"
],
answer:"Use of Pointers",
explanation:"Java does not support explicit pointers for security reasons."
},

{
id:404,
subject:"JAVA",
question:"Which keyword is used to define a class in Java?",
options:[
"struct",
"class",
"define",
"object"
],
answer:"class",
explanation:"The class keyword is used to create a class."
},

{
id:405,
subject:"JAVA",
question:"Which method is the entry point of a Java program?",
options:[
"start()",
"run()",
"main()",
"init()"
],
answer:"main()",
explanation:"Execution begins from the main() method."
},

{
id:406,
subject:"JAVA",
question:"Which of the following is a valid Java identifier?",
options:[
"1number",
"class",
"_count",
"float-value"
],
answer:"_count",
explanation:"Identifiers can begin with underscore and cannot contain hyphens."
},

{
id:407,
subject:"JAVA",
question:"Which package is imported by default in every Java program?",
options:[
"java.io",
"java.util",
"java.lang",
"java.net"
],
answer:"java.lang",
explanation:"java.lang is automatically imported."
},

{
id:408,
subject:"JAVA",
question:"Which data type is used to store a single character?",
options:[
"String",
"char",
"character",
"text"
],
answer:"char",
explanation:"char stores a single Unicode character."
},

{
id:409,
subject:"JAVA",
question:"What is the size of int data type in Java?",
options:[
"2 bytes",
"4 bytes",
"8 bytes",
"Depends on OS"
],
answer:"4 bytes",
explanation:"The int data type occupies 4 bytes."
},

{
id:410,
subject:"JAVA",
question:"Which operator is used for object creation?",
options:[
"create",
"new",
"malloc",
"alloc"
],
answer:"new",
explanation:"Objects are created using the new keyword."
},

{
id:411,
subject:"JAVA",
question:"Which keyword is used to inherit a class?",
options:[
"implement",
"inherits",
"extends",
"super"
],
answer:"extends",
explanation:"extends is used for class inheritance."
},

{
id:412,
subject:"JAVA",
question:"Which keyword is used to implement an interface?",
options:[
"extends",
"implements",
"interface",
"inherit"
],
answer:"implements",
explanation:"Classes implement interfaces using the implements keyword."
},

{
id:413,
subject:"JAVA",
question:"Which concept allows one method to have multiple forms?",
options:[
"Encapsulation",
"Abstraction",
"Polymorphism",
"Inheritance"
],
answer:"Polymorphism",
explanation:"Polymorphism allows methods to behave differently."
},

{
id:414,
subject:"JAVA",
question:"Which keyword refers to the current object?",
options:[
"self",
"current",
"this",
"super"
],
answer:"this",
explanation:"this refers to the current object instance."
},

{
id:415,
subject:"JAVA",
question:"Which keyword refers to the parent class object?",
options:[
"parent",
"base",
"super",
"this"
],
answer:"super",
explanation:"super is used to access parent class members."
},

{
id:416,
subject:"JAVA",
question:"Which exception occurs when dividing a number by zero?",
options:[
"ArithmeticException",
"IOException",
"NullPointerException",
"ArrayIndexOutOfBoundsException"
],
answer:"ArithmeticException",
explanation:"Division by zero causes ArithmeticException."
},

{
id:417,
subject:"JAVA",
question:"Which block is always executed whether an exception occurs or not?",
options:[
"try",
"catch",
"throw",
"finally"
],
answer:"finally",
explanation:"The finally block executes regardless of exceptions."
},

{
id:418,
subject:"JAVA",
question:"Which collection stores unique elements only?",
options:[
"ArrayList",
"LinkedList",
"HashSet",
"Vector"
],
answer:"HashSet",
explanation:"HashSet does not allow duplicate values."
},

{
id:419,
subject:"JAVA",
question:"Which collection maintains insertion order and allows duplicates?",
options:[
"HashSet",
"TreeSet",
"ArrayList",
"HashMap"
],
answer:"ArrayList",
explanation:"ArrayList preserves insertion order and allows duplicates."
},

{
id:420,
subject:"JAVA",
question:"Which interface is implemented by ArrayList?",
options:[
"Map",
"List",
"Set",
"Queue"
],
answer:"List",
explanation:"ArrayList is an implementation of the List interface."
},

{
id:421,
subject:"JAVA",
question:"Which class is used to read input from the keyboard?",
options:[
"Scanner",
"Printer",
"Reader",
"ConsoleInput"
],
answer:"Scanner",
explanation:"Scanner is commonly used for keyboard input."
},

{
id:422,
subject:"JAVA",
question:"Which keyword prevents method overriding?",
options:[
"const",
"static",
"final",
"private"
],
answer:"final",
explanation:"A final method cannot be overridden."
},

{
id:423,
subject:"JAVA",
question:"Which keyword is used to define constants?",
options:[
"const",
"static",
"final",
"fixed"
],
answer:"final",
explanation:"final variables act as constants."
},

{
id:424,
subject:"JAVA",
question:"Which loop executes at least once?",
options:[
"for",
"while",
"do-while",
"foreach"
],
answer:"do-while",
explanation:"The condition is checked after execution."
},

{
id:425,
subject:"JAVA",
question:"Which access modifier provides maximum accessibility?",
options:[
"private",
"protected",
"default",
"public"
],
answer:"public",
explanation:"public members can be accessed from anywhere."
},

{
id:426,
subject:"JAVA",
question:"Which access modifier restricts access to the same class only?",
options:[
"private",
"protected",
"public",
"default"
],
answer:"private",
explanation:"private members are accessible only within the same class."
},

{
id:427,
subject:"JAVA",
question:"Which keyword is used to throw an exception explicitly?",
options:[
"throws",
"catch",
"throw",
"finally"
],
answer:"throw",
explanation:"throw is used to explicitly generate an exception."
},

{
id:428,
subject:"JAVA",
question:"Which of the following is not a primitive data type?",
options:[
"int",
"float",
"String",
"char"
],
answer:"String",
explanation:"String is a class, not a primitive type."
},

{
id:429,
subject:"JAVA",
question:"Which package contains ArrayList class?",
options:[
"java.io",
"java.lang",
"java.util",
"java.net"
],
answer:"java.util",
explanation:"ArrayList belongs to the java.util package."
},

{
id:430,
subject:"JAVA",
question:"Java source code is compiled into:",
options:[
"Machine Code",
"Bytecode",
"Assembly Code",
"Native Code"
],
answer:"Bytecode",
explanation:"The Java compiler converts source code into bytecode (.class files)."
}

];
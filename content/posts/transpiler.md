---
title: "my compiler design project- transpiler"
date: "2025-11-18"
topics:
  - projects
  - compiler design
---

### Compiler Design Project — C to Python Transpiler  
Using Lex and Yacc

There’s a strange moment in computer science when you stop writing programs and start writing programs that understand programs.  
This project was that moment for me.

We’ve all written C.  
We’ve all written Python.  
But what does it actually mean to convert one into the other?

Not copy-paste.  
Not rewrite manually.  

But build a system that reads C code, understands its structure, and produces equivalent Python code.

That’s when I started thinking less like a programmer and more like a language designer.

#### From Characters to Meaning

The first time I ran the transpiler and saw tokens being generated from raw characters, it clicked:  
A compiler doesn’t “understand” code.  
It recognizes patterns.

Using Lex, we built a lexical analyzer that:
+ Read C source code character by character
+ Matched keywords, identifiers, operators, and literals using regular expressions
+ Ignored comments and whitespace
+ Produced a stream of tokens

At that stage, it still wasn’t “understanding” anything.  
It was just categorizing.  
Understanding came later.

#### Phase 1: Lexical Analysis (Lex)

The first step was building a lexical analyzer using Lex.

Here, I implemented regular-expression-based token recognition to:
+ Identify C keywords (int, float, if, for, etc.)
+ Recognize operators and delimiters
+ Parse numeric, string, and character literals
+ Handle identifiers
+ Ignore single-line and multi-line comments

At this stage, the input C program was reduced to a stream of tokens — structured symbols that the parser could understand.
This phase reinforced how compilers don’t “read code”, they categorize patterns.

#### Phase 2: Syntax Analysis and AST Construction (Yacc)

Using Yacc, we defined a grammar for a significant subset of C, including:
+ Variable declarations and initialization
+ Expressions and arithmetic operations
+ Conditionals (if, else if, else)
+ Loops (for, while)
+ Functions and return statements
+ I/O operations (printf, scanf)

Each grammar rule constructed an Abstract Syntax Tree (AST) node.  
Instead of treating code as text, the system represented programs as hierarchical structures:
+ Function nodes containing statement blocks
+ Control structures containing nested conditions
+ Expressions represented as binary operator trees
Designing and debugging AST construction was one of the most critical parts of the project, because any structural mistake would propagate into incorrect Python generation.

#### Phase 3: Code Generation Strategy

Once the AST was built, I implemented a recursive traversal function to generate Python code.

Key technical challenges included:
+ **Indentation Management**: Since Python relies on whitespace, indentation levels were tracked dynamically during traversal.

+ **For-loop Optimization:** Simple C for loops were pattern-matched and converted into Python’s range() construct.

+ **printf Conversion:** Format specifiers like %d, %f, and %s were parsed and translated into Python’s print().format() style.

+ **scanf Handling:** Input operations were converted into input() calls with appropriate type casting (int(), float()).

+ **Array Translation:** C arrays were converted into Python lists, with special handling for string initialization.

+ **main() Function Handling:** Translated into Python’s if __name__ == "__main__": idiom.

The system ensured that the generated Python code was not just syntactically valid, but readable and idiomatic.

#### System Integration: Web-Based GUI

To make the transpiler accessible, we built a web interface using:
+ HTML, CSS, and JavaScript (frontend)
+ Flask (backend)

The frontend allowed users to upload .c files and trigger transpilation via an HTTP POST request to a Flask endpoint.

The backend:
+ Saved the input file temporarily
+ Executed the transpiler
+ Returned the generated Python code as a JSON response

The interface displayed C and Python code side-by-side and allowed downloading the output.

This part of the project extended beyond compiler theory into full-stack integration and API design.

#### What I Learned

This project gave me hands-on experience with:

+ Formal grammar specification
+ Tokenization using regular expressions
+ AST data structures and memory management in C
+ Recursive tree traversal algorithms
+ Pattern recognition for semantic translation
+ Bridging differences between statically typed and dynamically typed languages
+ Integrating low-level systems code with a web application

More than anything, it changed how I look at programming languages.

Instead of seeing code as lines written by a developer, I now see it as structured data that can be analyzed, transformed, and regenerated — provided you define the rules correctly.

I realized:

Programming languages aren’t just tools.

They’re systems built on layers of interpretation.

And for the first time,

I got to build one.

![inserting c code](/blog/transpiler1.png)
![snippet of the output](/blog/transpiler2.png)
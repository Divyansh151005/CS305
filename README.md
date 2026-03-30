# Library Management System - Java Lab Exercise

## Overview
This project implements a comprehensive library management system demonstrating core Object-Oriented Programming (OOP) principles in Java.

## Installation Instructions

### Part 1: Java SDK Setup

1. **Install JDK 17 or higher**
   - Download from [Oracle's website](https://www.oracle.com/java/technologies/downloads/) or [OpenJDK](https://openjdk.org/)
   - Follow installation instructions for your operating system

2. **Set Environment Variables**
   - **JAVA_HOME**: Set to JDK installation directory
     - macOS/Linux: `export JAVA_HOME=/path/to/jdk`
     - Windows: Add `JAVA_HOME` in System Environment Variables
   - **PATH**: Add `$JAVA_HOME/bin` (or `%JAVA_HOME%\bin` on Windows)

3. **Verify Installation**
   ```bash
   java -version
   javac -version
   ```

4. **IDE Setup**
   - Install IntelliJ IDEA Community Edition, Eclipse, or VS Code
   - For VS Code: Install Java Extension Pack

## Compilation and Execution Steps

### Compile HelloWorld Program
```bash
javac HelloWorld.java
java HelloWorld
```

### Compile Library Management System
```bash
# Navigate to project root directory
cd /Users/divyanshbarodiya/Desktop/CS305

# Compile all Java files
javac -d bin src/com/library/*.java

# Run the main program
java -cp bin com.library.Main
```

### Using IDE
1. Open the project in your IDE
2. Set source folder: `src`
3. Set output folder: `bin` (or let IDE handle it)
4. Run `Main.java` or `HelloWorld.java`

## Project Structure
```
CS305/
├── src/
│   └── com/
│       └── library/
│           ├── Book.java           (Base class)
│           ├── Member.java         (Member class)
│           ├── Library.java        (Management system)
│           ├── FictionBook.java    (Inherits from Book)
│           ├── NonFictionBook.java (Inherits from Book)
│           ├── AcademicBook.java   (Inherits from NonFictionBook)
│           └── Main.java           (Demo program)
├── HelloWorld.java                 (Environment test)
└── README.md                       (This file)
```

## OOP Concepts Implemented

### 1. Encapsulation
- All attributes are declared as `private`
- Public getter and setter methods provide controlled access
- Input validation in setter methods (e.g., email validation in Member class)
- No direct access to internal data

### 2. Inheritance
- **FictionBook** and **NonFictionBook** inherit from **Book**
- **AcademicBook** inherits from **NonFictionBook** (multi-level inheritance)
- Proper use of `super()` keyword in constructors
- Method overriding in child classes (`toString()` method)

### 3. Polymorphism
- **Method Overriding**: Child classes override `toString()` method
- **Method Overloading**: Library class has multiple search methods (`searchBooksByTitle()`, `searchBooksByAuthor()`)
- **Runtime Polymorphism**: Books stored as base class references but display child class information

### 4. Abstraction
- Base class **Book** provides common structure
- Abstract concepts implemented through inheritance hierarchy
- Interface-like behavior through method overriding

### 5. Association
- **Library** class maintains relationships with **Book** and **Member** objects
- Proper object composition through Lists
- Clear relationships between classes

### 6. Data Hiding
- All attributes are private throughout all classes
- Controlled access through public methods only
- No direct access to internal data structures

## Class Descriptions

### Book (Base Class)
- Attributes: title, author, isbn, publicationYear, availableStatus
- Methods: Constructors, getters, setters, toString(), equals()

### Member
- Attributes: memberId, name, email, membershipDate
- Methods: Constructors, getters, setters, toString(), validateEmail()

### Library (Management System)
- Attributes: books (List), members (List), libraryName
- Methods: addBook(), removeBook(), registerMember(), unregisterMember(), 
  borrowBook(), returnBook(), searchBooksByTitle(), searchBooksByAuthor(), 
  displayAllBooks(), displayAllMembers()

### FictionBook (Extends Book)
- Additional: genre, isBestseller
- Overrides: toString()

### NonFictionBook (Extends Book)
- Additional: subjectArea, edition
- Overrides: toString()

### AcademicBook (Extends NonFictionBook)
- Additional: isbn10, publisher
- Overrides: toString()

## Sample Output

When you run the Main class, you'll see:
- Book creation and addition
- Member registration
- Book borrowing and returning operations
- Search functionality demonstrations
- Polymorphism examples
- Edge case handling (invalid ISBNs, member IDs, etc.)

## Testing

The Main class includes:
- Unit testing scenarios for each method
- Integration testing of complete workflows
- Edge case testing:
  - Borrowing non-existent books
  - Returning books not borrowed
  - Invalid member IDs
  - Duplicate operations

## Error Handling

- Email validation in Member class
- Null checks in Library methods
- Availability checks before borrowing
- Existence checks before operations

## Code Documentation

- JavaDoc comments for all classes and methods
- Inline comments explaining complex logic
- Clear method descriptions and parameter documentation

## Notes

- This implementation follows simple, straightforward design principles
- All OOP requirements are met without over-engineering
- Code is clean, readable, and well-documented
- Proper naming conventions (camelCase for methods, PascalCase for classes)

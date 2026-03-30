package com.library;

import java.util.List;

/**
 * Main class to demonstrate the library management system.
 * Shows usage of all classes and OOP concepts.
 */
public class Main {
    public static void main(String[] args) {
        System.out.println("=== Library Management System Demo ===\n");

        // Create library instance
        Library library = new Library("City Central Library");

        // Create various types of books (demonstrating inheritance and polymorphism)
        System.out.println("--- Creating Books ---");
        FictionBook fiction1 = new FictionBook("The Great Gatsby", "F. Scott Fitzgerald", 
                                                "978-0-7432-7356-5", 1925, "Classic", true);
        FictionBook fiction2 = new FictionBook("1984", "George Orwell", 
                                                "978-0-452-28423-4", 1949, "Dystopian", true);
        
        NonFictionBook nonFiction1 = new NonFictionBook("Sapiens", "Yuval Noah Harari", 
                                                         "978-0-06-231609-7", 2011, 
                                                         "History", "1st Edition");
        
        AcademicBook academic1 = new AcademicBook("Introduction to Algorithms", 
                                                   "Thomas H. Cormen", "978-0-262-03384-8", 
                                                   2009, "Computer Science", "3rd Edition",
                                                   "0262033844", "MIT Press");

        // Add books to library
        library.addBook(fiction1);
        library.addBook(fiction2);
        library.addBook(nonFiction1);
        library.addBook(academic1);

        // Register members
        System.out.println("\n--- Registering Members ---");
        Member member1 = new Member(1, "John Doe", "john.doe@email.com");
        Member member2 = new Member(2, "Jane Smith", "jane.smith@email.com");
        
        library.registerMember(member1);
        library.registerMember(member2);

        // Display all books and members
        library.displayAllBooks();
        library.displayAllMembers();

        // Demonstrate borrowing functionality
        System.out.println("\n--- Borrowing Books ---");
        library.borrowBook("978-0-7432-7356-5", 1);
        library.borrowBook("978-0-06-231609-7", 2);

        // Try to borrow unavailable book
        library.borrowBook("978-0-7432-7356-5", 2);

        // Display books after borrowing
        library.displayAllBooks();

        // Demonstrate returning functionality
        System.out.println("\n--- Returning Books ---");
        library.returnBook("978-0-7432-7356-5", 1);

        // Display books after returning
        library.displayAllBooks();

        // Demonstrate search functionality (method overloading)
        System.out.println("\n--- Searching Books ---");
        List<Book> searchResults = library.searchBooksByTitle("Gatsby");
        System.out.println("Search results for 'Gatsby':");
        for (Book book : searchResults) {
            System.out.println("  - " + book.getTitle() + " by " + book.getAuthor());
        }

        searchResults = library.searchBooksByAuthor("Orwell");
        System.out.println("\nSearch results for author 'Orwell':");
        for (Book book : searchResults) {
            System.out.println("  - " + book.getTitle());
        }

        // Demonstrate polymorphism - books stored as base class references
        System.out.println("\n--- Demonstrating Polymorphism ---");
        Book bookRef = fiction1;
        System.out.println("Book reference (polymorphism): " + bookRef.toString());

        bookRef = academic1;
        System.out.println("Academic book reference (polymorphism): " + bookRef.toString());

        // Demonstrate edge cases
        System.out.println("\n--- Testing Edge Cases ---");
        library.borrowBook("INVALID-ISBN", 1); // Non-existent book
        library.returnBook("978-0-06-231609-7", 999); // Invalid member ID
        library.returnBook("978-0-06-231609-7", 2); // Valid return

        System.out.println("\n=== Demo Complete ===");
    }
}

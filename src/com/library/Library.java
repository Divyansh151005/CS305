package com.library;

import java.util.ArrayList;
import java.util.List;

/**
 * Main library management system class.
 * Demonstrates association with Book and Member objects.
 * Shows method overloading through multiple search methods.
 */
public class Library {
    private List<Book> books;
    private List<Member> members;
    private String libraryName;

    /**
     * Constructor
     * @param libraryName Name of the library
     */
    public Library(String libraryName) {
        this.libraryName = libraryName;
        this.books = new ArrayList<>();
        this.members = new ArrayList<>();
    }

    /**
     * Adds a book to the library
     * @param book Book object to add
     */
    public void addBook(Book book) {
        if (book != null) {
            books.add(book);
            System.out.println("Book added: " + book.getTitle());
        }
    }

    /**
     * Removes a book from the library by ISBN
     * @param isbn ISBN of the book to remove
     * @return true if book was removed, false otherwise
     */
    public boolean removeBook(String isbn) {
        Book bookToRemove = null;
        for (Book book : books) {
            if (book.getIsbn().equals(isbn)) {
                bookToRemove = book;
                break;
            }
        }
        if (bookToRemove != null) {
            books.remove(bookToRemove);
            System.out.println("Book removed: " + bookToRemove.getTitle());
            return true;
        }
        System.out.println("Book with ISBN " + isbn + " not found.");
        return false;
    }

    /**
     * Registers a new member
     * @param member Member object to register
     */
    public void registerMember(Member member) {
        if (member != null) {
            members.add(member);
            System.out.println("Member registered: " + member.getName());
        }
    }

    /**
     * Unregisters a member by member ID
     * @param memberId ID of the member to unregister
     * @return true if member was unregistered, false otherwise
     */
    public boolean unregisterMember(int memberId) {
        Member memberToRemove = null;
        for (Member member : members) {
            if (member.getMemberId() == memberId) {
                memberToRemove = member;
                break;
            }
        }
        if (memberToRemove != null) {
            members.remove(memberToRemove);
            System.out.println("Member unregistered: " + memberToRemove.getName());
            return true;
        }
        System.out.println("Member with ID " + memberId + " not found.");
        return false;
    }

    /**
     * Allows a member to borrow a book
     * @param isbn ISBN of the book to borrow
     * @param memberId ID of the member borrowing
     * @return true if book was borrowed successfully, false otherwise
     */
    public boolean borrowBook(String isbn, int memberId) {
        Book book = null;
        Member member = null;

        // Find the book
        for (Book b : books) {
            if (b.getIsbn().equals(isbn)) {
                book = b;
                break;
            }
        }

        // Find the member
        for (Member m : members) {
            if (m.getMemberId() == memberId) {
                member = m;
                break;
            }
        }

        if (book == null) {
            System.out.println("Book with ISBN " + isbn + " not found.");
            return false;
        }

        if (member == null) {
            System.out.println("Member with ID " + memberId + " not found.");
            return false;
        }

        if (!book.isAvailableStatus()) {
            System.out.println("Book '" + book.getTitle() + "' is not available.");
            return false;
        }

        book.setAvailableStatus(false);
        System.out.println("Book '" + book.getTitle() + "' borrowed by " + member.getName());
        return true;
    }

    /**
     * Allows a member to return a book
     * @param isbn ISBN of the book to return
     * @param memberId ID of the member returning
     * @return true if book was returned successfully, false otherwise
     */
    public boolean returnBook(String isbn, int memberId) {
        Book book = null;
        Member member = null;

        // Find the book
        for (Book b : books) {
            if (b.getIsbn().equals(isbn)) {
                book = b;
                break;
            }
        }

        // Find the member
        for (Member m : members) {
            if (m.getMemberId() == memberId) {
                member = m;
                break;
            }
        }

        if (book == null) {
            System.out.println("Book with ISBN " + isbn + " not found.");
            return false;
        }

        if (member == null) {
            System.out.println("Member with ID " + memberId + " not found.");
            return false;
        }

        if (book.isAvailableStatus()) {
            System.out.println("Book '" + book.getTitle() + "' is already available.");
            return false;
        }

        book.setAvailableStatus(true);
        System.out.println("Book '" + book.getTitle() + "' returned by " + member.getName());
        return true;
    }

    /**
     * Searches for books by title
     * Demonstrates method overloading (polymorphism)
     * @param title Title to search for
     * @return List of books matching the title
     */
    public List<Book> searchBooksByTitle(String title) {
        List<Book> results = new ArrayList<>();
        for (Book book : books) {
            if (book.getTitle().toLowerCase().contains(title.toLowerCase())) {
                results.add(book);
            }
        }
        return results;
    }

    /**
     * Searches for books by author
     * Demonstrates method overloading (polymorphism)
     * @param author Author name to search for
     * @return List of books by the author
     */
    public List<Book> searchBooksByAuthor(String author) {
        List<Book> results = new ArrayList<>();
        for (Book book : books) {
            if (book.getAuthor().toLowerCase().contains(author.toLowerCase())) {
                results.add(book);
            }
        }
        return results;
    }

    /**
     * Displays all books in the library
     */
    public void displayAllBooks() {
        System.out.println("\n=== All Books in " + libraryName + " ===");
        if (books.isEmpty()) {
            System.out.println("No books in the library.");
        } else {
            for (Book book : books) {
                System.out.println(book);
            }
        }
    }

    /**
     * Displays all registered members
     */
    public void displayAllMembers() {
        System.out.println("\n=== All Members in " + libraryName + " ===");
        if (members.isEmpty()) {
            System.out.println("No members registered.");
        } else {
            for (Member member : members) {
                System.out.println(member);
            }
        }
    }

    // Getter methods
    public String getLibraryName() {
        return libraryName;
    }

    public void setLibraryName(String libraryName) {
        this.libraryName = libraryName;
    }
}

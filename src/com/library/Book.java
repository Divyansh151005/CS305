package com.library;

/**
 * Base class representing a Book in the library system.
 * Demonstrates encapsulation with private attributes and public accessors.
 */
public class Book {
    private String title;
    private String author;
    private String isbn;
    private int publicationYear;
    private boolean availableStatus;

    /**
     * Default constructor
     */
    public Book() {
        this.availableStatus = true;
    }

    /**
     * Parameterized constructor
     * @param title Book title
     * @param author Book author
     * @param isbn ISBN number
     * @param publicationYear Year of publication
     */
    public Book(String title, String author, String isbn, int publicationYear) {
        this.title = title;
        this.author = author;
        this.isbn = isbn;
        this.publicationYear = publicationYear;
        this.availableStatus = true;
    }

    // Getter methods
    public String getTitle() {
        return title;
    }

    public String getAuthor() {
        return author;
    }

    public String getIsbn() {
        return isbn;
    }

    public int getPublicationYear() {
        return publicationYear;
    }

    public boolean isAvailableStatus() {
        return availableStatus;
    }

    // Setter methods
    public void setTitle(String title) {
        this.title = title;
    }

    public void setAuthor(String author) {
        this.author = author;
    }

    public void setIsbn(String isbn) {
        this.isbn = isbn;
    }

    public void setPublicationYear(int publicationYear) {
        this.publicationYear = publicationYear;
    }

    public void setAvailableStatus(boolean availableStatus) {
        this.availableStatus = availableStatus;
    }

    /**
     * Returns string representation of the book
     * @return Formatted string with book information
     */
    @Override
    public String toString() {
        return "Book{" +
                "title='" + title + '\'' +
                ", author='" + author + '\'' +
                ", isbn='" + isbn + '\'' +
                ", publicationYear=" + publicationYear +
                ", availableStatus=" + availableStatus +
                '}';
    }

    /**
     * Compares two books based on ISBN
     * @param obj Object to compare
     * @return true if books have same ISBN, false otherwise
     */
    @Override
    public boolean equals(Object obj) {
        if (this == obj) return true;
        if (obj == null || getClass() != obj.getClass()) return false;
        Book book = (Book) obj;
        return isbn != null ? isbn.equals(book.isbn) : book.isbn == null;
    }
}

package com.library;

/**
 * Represents a non-fiction book.
 * Demonstrates inheritance by extending Book class.
 */
public class NonFictionBook extends Book {
    private String subjectArea;
    private String edition;

    /**
     * Default constructor
     */
    public NonFictionBook() {
        super();
    }

    /**
     * Parameterized constructor
     * @param title Book title
     * @param author Book author
     * @param isbn ISBN number
     * @param publicationYear Year of publication
     * @param subjectArea Subject area of the book
     * @param edition Edition of the book
     */
    public NonFictionBook(String title, String author, String isbn, int publicationYear,
                          String subjectArea, String edition) {
        super(title, author, isbn, publicationYear);
        this.subjectArea = subjectArea;
        this.edition = edition;
    }

    // Getter and setter methods
    public String getSubjectArea() {
        return subjectArea;
    }

    public void setSubjectArea(String subjectArea) {
        this.subjectArea = subjectArea;
    }

    public String getEdition() {
        return edition;
    }

    public void setEdition(String edition) {
        this.edition = edition;
    }

    /**
     * Overridden toString method to include subject area information
     * Demonstrates method overriding (polymorphism)
     * @return Formatted string with non-fiction book information
     */
    @Override
    public String toString() {
        return "NonFictionBook{" +
                "title='" + getTitle() + '\'' +
                ", author='" + getAuthor() + '\'' +
                ", isbn='" + getIsbn() + '\'' +
                ", publicationYear=" + getPublicationYear() +
                ", availableStatus=" + isAvailableStatus() +
                ", subjectArea='" + subjectArea + '\'' +
                ", edition='" + edition + '\'' +
                '}';
    }
}

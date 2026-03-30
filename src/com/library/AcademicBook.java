package com.library;

/**
 * Represents an academic book.
 * Demonstrates multi-level inheritance by extending NonFictionBook.
 */
public class AcademicBook extends NonFictionBook {
    private String isbn10;
    private String publisher;

    /**
     * Default constructor
     */
    public AcademicBook() {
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
     * @param isbn10 ISBN-10 number
     * @param publisher Publisher name
     */
    public AcademicBook(String title, String author, String isbn, int publicationYear,
                        String subjectArea, String edition, String isbn10, String publisher) {
        super(title, author, isbn, publicationYear, subjectArea, edition);
        this.isbn10 = isbn10;
        this.publisher = publisher;
    }

    // Getter and setter methods
    public String getIsbn10() {
        return isbn10;
    }

    public void setIsbn10(String isbn10) {
        this.isbn10 = isbn10;
    }

    public String getPublisher() {
        return publisher;
    }

    public void setPublisher(String publisher) {
        this.publisher = publisher;
    }

    /**
     * Overridden toString method to include academic-specific information
     * Demonstrates method overriding (polymorphism)
     * @return Formatted string with academic book information
     */
    @Override
    public String toString() {
        return "AcademicBook{" +
                "title='" + getTitle() + '\'' +
                ", author='" + getAuthor() + '\'' +
                ", isbn='" + getIsbn() + '\'' +
                ", publicationYear=" + getPublicationYear() +
                ", availableStatus=" + isAvailableStatus() +
                ", subjectArea='" + getSubjectArea() + '\'' +
                ", edition='" + getEdition() + '\'' +
                ", isbn10='" + isbn10 + '\'' +
                ", publisher='" + publisher + '\'' +
                '}';
    }
}

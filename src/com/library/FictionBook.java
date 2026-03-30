package com.library;

/**
 * Represents a fiction book.
 * Demonstrates inheritance by extending Book class.
 */
public class FictionBook extends Book {
    private String genre;
    private boolean isBestseller;

    /**
     * Default constructor
     */
    public FictionBook() {
        super();
    }

    /**
     * Parameterized constructor
     * @param title Book title
     * @param author Book author
     * @param isbn ISBN number
     * @param publicationYear Year of publication
     * @param genre Fiction genre
     * @param isBestseller Whether book is a bestseller
     */
    public FictionBook(String title, String author, String isbn, int publicationYear, 
                       String genre, boolean isBestseller) {
        super(title, author, isbn, publicationYear);
        this.genre = genre;
        this.isBestseller = isBestseller;
    }

    // Getter and setter methods
    public String getGenre() {
        return genre;
    }

    public void setGenre(String genre) {
        this.genre = genre;
    }

    public boolean isBestseller() {
        return isBestseller;
    }

    public void setBestseller(boolean bestseller) {
        isBestseller = bestseller;
    }

    /**
     * Overridden toString method to include genre information
     * Demonstrates method overriding (polymorphism)
     * @return Formatted string with fiction book information
     */
    @Override
    public String toString() {
        return "FictionBook{" +
                "title='" + getTitle() + '\'' +
                ", author='" + getAuthor() + '\'' +
                ", isbn='" + getIsbn() + '\'' +
                ", publicationYear=" + getPublicationYear() +
                ", availableStatus=" + isAvailableStatus() +
                ", genre='" + genre + '\'' +
                ", isBestseller=" + isBestseller +
                '}';
    }
}

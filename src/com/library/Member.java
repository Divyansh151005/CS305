package com.library;

import java.util.Date;
import java.util.regex.Pattern;

/**
 * Represents a library member.
 * Demonstrates encapsulation and input validation.
 */
public class Member {
    private int memberId;
    private String name;
    private String email;
    private Date membershipDate;

    /**
     * Default constructor
     */
    public Member() {
        this.membershipDate = new Date();
    }

    /**
     * Parameterized constructor
     * @param memberId Unique member identifier
     * @param name Member name
     * @param email Member email
     */
    public Member(int memberId, String name, String email) {
        this.memberId = memberId;
        this.name = name;
        if (validateEmail(email)) {
            this.email = email;
        } else {
            throw new IllegalArgumentException("Invalid email format");
        }
        this.membershipDate = new Date();
    }

    // Getter methods
    public int getMemberId() {
        return memberId;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public Date getMembershipDate() {
        return membershipDate;
    }

    // Setter methods
    public void setMemberId(int memberId) {
        this.memberId = memberId;
    }

    public void setName(String name) {
        this.name = name;
    }

    public void setEmail(String email) {
        if (validateEmail(email)) {
            this.email = email;
        } else {
            throw new IllegalArgumentException("Invalid email format");
        }
    }

    public void setMembershipDate(Date membershipDate) {
        this.membershipDate = membershipDate;
    }

    /**
     * Validates email format using regex pattern
     * @param email Email string to validate
     * @return true if email format is valid, false otherwise
     */
    public boolean validateEmail(String email) {
        if (email == null || email.isEmpty()) {
            return false;
        }
        String emailRegex = "^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$";
        Pattern pattern = Pattern.compile(emailRegex);
        return pattern.matcher(email).matches();
    }

    /**
     * Returns string representation of the member
     * @return Formatted string with member information
     */
    @Override
    public String toString() {
        return "Member{" +
                "memberId=" + memberId +
                ", name='" + name + '\'' +
                ", email='" + email + '\'' +
                ", membershipDate=" + membershipDate +
                '}';
    }
}

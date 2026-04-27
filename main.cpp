#include <iostream>
#include <fstream>
#include <string>
#include <vector>
#include <sstream>

using namespace std;

// Data Models
struct Book {
    int id;
    string title;
    string author;
    int available_copies;
};

struct User {
    int id;
    string name;
};

struct Issue {
    int user_id;
    int book_id;
    int issue_day;
    int return_day; // -1 if not returned
};

// Helper to split strings by delimiter
vector<string> split(const string& s, char delimiter) {
    vector<string> tokens;
    string token;
    istringstream tokenStream(s);
    while (getline(tokenStream, token, delimiter)) {
        tokens.push_back(token);
    }
    return tokens;
}

// Function prototypes
void add_book();
void view_books();
void register_user();
void view_users();
void issue_book();
void return_book();
void search_book();
void show_menu();

// File helpers
vector<Book> load_books();
void save_books(const vector<Book>& books);
bool user_exists(int id);
bool book_exists(int id);

int main() {
    int choice;
    
    while (true) {
        show_menu();
        cin >> choice;
        
        if (cin.fail()) {
            cin.clear();
            string dummy;
            getline(cin, dummy);
            cout << "Invalid input. Please enter a number." << endl;
            continue;
        }

        switch (choice) {
            case 1: add_book(); break;
            case 2: view_books(); break;
            case 3: register_user(); break;
            case 4: view_users(); break;
            case 5: issue_book(); break;
            case 6: return_book(); break;
            case 7: search_book(); break;
            case 8: 
                cout << "Exiting system. Bye!" << endl;
                return 0;
            default:
                cout << "Invalid choice. Try again." << endl;
        }
    }
    return 0;
}

void show_menu() {
    cout << "\n--- SPB Library Management System (Phase 2) ---" << endl;
    cout << "1. Add Book" << endl;
    cout << "2. View Books" << endl;
    cout << "3. Register User" << endl;
    cout << "4. View Users" << endl;
    cout << "5. Issue Book (New)" << endl;
    cout << "6. Return Book (New)" << endl;
    cout << "7. Search Book (New)" << endl;
    cout << "8. Exit" << endl;
    cout << "Enter choice: ";
}

// --- Phase 1 Functions ---
void add_book() {
    Book b;
    cout << "Enter Book ID: "; cin >> b.id;
    cin.ignore();
    cout << "Enter Title: "; getline(cin, b.title);
    cout << "Enter Author: "; getline(cin, b.author);
    cout << "Enter Available Copies: "; cin >> b.available_copies;

    ofstream outFile("books.txt", ios::app);
    if (outFile.is_open()) {
        outFile << b.id << "|" << b.title << "|" << b.author << "|" << b.available_copies << endl;
        outFile.close();
        cout << "Book added successfully!" << endl;
    }
}

void view_books() {
    vector<Book> books = load_books();
    cout << "\n--- Book List ---" << endl;
    for (size_t i = 0; i < books.size(); i++) {
        cout << "ID: " << books[i].id << " | Title: " << books[i].title 
             << " | Author: " << books[i].author << " | Copies: " << books[i].available_copies << endl;
    }
}

void register_user() {
    User u;
    cout << "Enter User ID: "; cin >> u.id;
    cin.ignore();
    cout << "Enter Name: "; getline(cin, u.name);

    ofstream outFile("users.txt", ios::app);
    if (outFile.is_open()) {
        outFile << u.id << "|" << u.name << endl;
        outFile.close();
        cout << "User registered successfully!" << endl;
    }
}

void view_users() {
    ifstream inFile("users.txt");
    string line;
    cout << "\n--- Registered Users ---" << endl;
    while (getline(inFile, line)) {
        vector<string> parts = split(line, '|');
        if (parts.size() >= 2)
            cout << "ID: " << parts[0] << " | Name: " << parts[1] << endl;
    }
}

// --- Phase 2 Functions ---

void issue_book() {
    int u_id, b_id, day;
    cout << "Enter User ID: "; cin >> u_id;
    cout << "Enter Book ID: "; cin >> b_id;
    cout << "Enter Current Day (int): "; cin >> day;

    if (!user_exists(u_id)) { cout << "User not found!" << endl; return; }
    
    vector<Book> books = load_books();
    bool found = false;
    for (size_t i = 0; i < books.size(); i++) {
        if (books[i].id == b_id) {
            found = true;
            if (books[i].available_copies > 0) {
                books[i].available_copies--;
                save_books(books); // save updated count

                ofstream outFile("issues.txt", ios::app);
                outFile << u_id << "|" << b_id << "|" << day << "|-1" << endl;
                outFile.close();
                cout << "Book issued successfully!" << endl;
            } else {
                cout << "No copies available!" << endl;
            }
            break;
        }
    }
    if (!found) cout << "Book not found!" << endl;
}

void return_book() {
    int u_id, b_id, r_day;
    cout << "Enter User ID: "; cin >> u_id;
    cout << "Enter Book ID: "; cin >> b_id;
    cout << "Enter Return Day (int): "; cin >> r_day;

    ifstream inFile("issues.txt");
    vector<string> all_issues;
    string line;
    bool found = false;
    int i_day = -1;

    while (getline(inFile, line)) {
        vector<string> parts = split(line, '|');
        // Use atoi instead of stoi for better compatibility
        if (atoi(parts[0].c_str()) == u_id && atoi(parts[1].c_str()) == b_id && parts[3] == "-1") {
            found = true;
            i_day = atoi(parts[2].c_str());
            // update this line
            stringstream ss;
            ss << u_id << "|" << b_id << "|" << parts[2] << "|" << r_day;
            all_issues.push_back(ss.str());
        } else {
            all_issues.push_back(line);
        }
    }
    inFile.close();

    if (found) {
        // Update issue record
        ofstream outFile("issues.txt");
        for (size_t i = 0; i < all_issues.size(); i++) outFile << all_issues[i] << endl;
        outFile.close();

        // Update book count
        vector<Book> books = load_books();
        for (size_t i = 0; i < books.size(); i++) {
            if (books[i].id == b_id) {
                books[i].available_copies++;
                break;
            }
        }
        save_books(books);

        // Calculate fine (due period = 7 days, fine = 2 per day extra)
        int delay = r_day - i_day - 7;
        if (delay > 0) {
            cout << "Book returned late! Delay: " << delay << " days. Fine: Rs. " << delay * 2 << endl;
        } else {
            cout << "Returned on time. No fine." << endl;
        }
    } else {
        cout << "No active issue found for this User/Book combination." << endl;
    }
}

void search_book() {
    string query;
    cout << "Enter book title to search: ";
    cin.ignore();
    getline(cin, query);

    vector<Book> books = load_books();
    cout << "\n--- Search Results ---" << endl;
    bool found = false;
    for (size_t i = 0; i < books.size(); i++) {
        // simple case-sensitive partial match
        if (books[i].title.find(query) != string::npos) {
            cout << "ID: " << books[i].id << " | Title: " << books[i].title << " | Author: " << books[i].author << " | Copies: " << books[i].available_copies << endl;
            found = true;
        }
    }
    if (!found) cout << "No matching books found." << endl;
}

// --- File Helpers ---

vector<Book> load_books() {
    vector<Book> books;
    ifstream inFile("books.txt");
    string line;
    while (getline(inFile, line)) {
        vector<string> p = split(line, '|');
        if (p.size() >= 4) {
            // Avoid initializer lists for compatibility
            Book b;
            b.id = atoi(p[0].c_str());
            b.title = p[1];
            b.author = p[2];
            b.available_copies = atoi(p[3].c_str());
            books.push_back(b);
        }
    }
    return books;
}

void save_books(const vector<Book>& books) {
    ofstream outFile("books.txt");
    for (size_t i = 0; i < books.size(); i++) {
        outFile << books[i].id << "|" << books[i].title << "|" << books[i].author << "|" << books[i].available_copies << endl;
    }
    outFile.close();
}

bool user_exists(int id) {
    ifstream inFile("users.txt");
    string line;
    while (getline(inFile, line)) {
        if (atoi(split(line, '|')[0].c_str()) == id) return true;
    }
    return false;
}

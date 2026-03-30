#include <iostream>
#include <fstream>
#include <string>
#include <vector>

using namespace std;

// Book structure as per Phase 1 requirements
struct Book {
    int id;
    string title;
    string author;
    int available_copies;
};

// User structure as per Phase 1 requirements
struct User {
    int id;
    string name;
};

// Function prototypes
void add_book();
void view_books();
void register_user();
void view_users();
void show_menu();

int main() {
    int choice;
    
    while (true) {
        show_menu();
        cin >> choice;
        
        // Handle input clear if needed
        if (cin.fail()) {
            cin.clear();
            string dummy;
            getline(cin, dummy);
            cout << "Invalid input. Please enter a number." << endl;
            continue;
        }

        switch (choice) {
            case 1:
                add_book();
                break;
            case 2:
                view_books();
                break;
            case 3:
                register_user();
                break;
            case 4:
                view_users();
                break;
            case 5:
                cout << "Exiting system. Bye!" << endl;
                return 0;
            default:
                cout << "Invalid choice. Try again." << endl;
        }
    }

    return 0;
}

void show_menu() {
    cout << "\n--- SPB Library Management System (Phase 1) ---" << endl;
    cout << "1. Add Book" << endl;
    cout << "2. View Books" << endl;
    cout << "3. Register User" << endl;
    cout << "4. View Users" << endl;
    cout << "5. Exit" << endl;
    cout << "Enter choice: ";
}

void add_book() {
    Book b;
    cout << "Enter Book ID: ";
    cin >> b.id;
    cin.ignore(); // clear newline
    cout << "Enter Title: ";
    getline(cin, b.title);
    cout << "Enter Author: ";
    getline(cin, b.author);
    cout << "Enter Available Copies: ";
    cin >> b.available_copies;

    ofstream outFile("books.txt", ios::app);
    if (outFile.is_open()) {
        // Simple space-separated storage for now
        outFile << b.id << "|" << b.title << "|" << b.author << "|" << b.available_copies << endl;
        outFile.close();
        cout << "Book added successfully!" << endl;
    } else {
        cout << "Error opening books.txt" << endl;
    }
}

void view_books() {
    ifstream inFile("books.txt");
    string line;
    
    cout << "\n--- Book List ---" << endl;
    if (inFile.is_open()) {
        while (getline(inFile, line)) {
            // Need to parse the | separators
            // Simple parsing for simplicity
            size_t pos1 = line.find('|');
            size_t pos2 = line.find('|', pos1 + 1);
            size_t pos3 = line.find('|', pos2 + 1);

            string id = line.substr(0, pos1);
            string title = line.substr(pos1 + 1, pos2 - pos1 - 1);
            string author = line.substr(pos2 + 1, pos3 - pos2 - 1);
            string copies = line.substr(pos3 + 1);

            cout << "ID: " << id << " | Title: " << title 
                 << " | Author: " << author << " | Copies: " << copies << endl;
        }
        inFile.close();
    } else {
        cout << "No books found (books.txt might not exist yet)." << endl;
    }
}

void register_user() {
    User u;
    cout << "Enter User ID: ";
    cin >> u.id;
    cin.ignore();
    cout << "Enter Name: ";
    getline(cin, u.name);

    ofstream outFile("users.txt", ios::app);
    if (outFile.is_open()) {
        outFile << u.id << "|" << u.name << endl;
        outFile.close();
        cout << "User registered successfully!" << endl;
    } else {
        cout << "Error opening users.txt" << endl;
    }
}

void view_users() {
    ifstream inFile("users.txt");
    string line;
    
    cout << "\n--- Registered Users ---" << endl;
    if (inFile.is_open()) {
        while (getline(inFile, line)) {
            size_t pos = line.find('|');
            string id = line.substr(0, pos);
            string name = line.substr(pos + 1);
            cout << "ID: " << id << " | Name: " << name << endl;
        }
        inFile.close();
    } else {
        cout << "No users found." << endl;
    }
}

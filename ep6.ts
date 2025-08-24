class Book {
    private title : string;
    private author : string;
    constructor(title : string, author : string) {
        this.title = title;
        this.author = author;
    }

    // getTitle() {
    //     return this.title;
    // }
    // getAuthor() {
    //     return this.author;
    // }
}

class Library {
    private books : Book[] = [];

    public addBook(book: Book): void {
        this.books.push(book);
    }
    getBooks() {
        return this.books;
    }
}

let book1 = new Book("Book1", "Author1");
let book2 = new Book("Book2", "Author2");
let book3 = new Book("Book3", "Author3");

let library = new Library();

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
console.log(library.getBooks());
/* You are tasked with designing a library management system. The library
lends out various types of items such as books, DVDs, and magazines. While
all items share some common properties (e.g., title, id, isAvailable), each
type has unique properties and behaviors. For example:

● Books have an author and a genre.
● DVDs have a director and duration.
● Magazines have an issueNumber and publisher.

Tasks
1. Step 1: Create a Base Class
○ Define a class LibraryItem to represent shared properties
(title, id, isAvailable) and methods (e.g., checkOut() and
returnItem()).

2. Step 2: Extend the Base Class
○ Create child classes Book, DVD, and Magazine that inherit from
LibraryItem.
○ Add unique properties and methods for each child class:
■ Book: Add properties like author and genre.
■ DVD: Add properties like director and duration.
■ Magazine: Add properties like issueNumber and publisher.

3. Step 3: Instantiate Objects
○ Create instances of each class and test the shared and unique
methods.
1

4. Step 4: Test the Inheritance
○ Use inherited methods like checkOut() and returnItem() to
manage the availability of items.
○ Test accessing and displaying unique properties of each child
class. */

class LibraryItem {
    constructor(title, id, isAvailable = true) {
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }

    checkOut() {
        if (this.isAvailable) {
            this.isAvailable = false;
            return `You have successfully checked out ${this.title}`;
        } else {
            return `${this.title} is unavailable!`;
        }
    }

    returnItem() {
        this.isAvailable = true;
        return `You have successfully returned ${this.title}`;
    }
}

class Book extends LibraryItem {
    constructor(title, id, author, genre, isAvailable = true) {
        super(title, id, isAvailable);
        this.author = author;
        this.genre = genre;
    }
    summary() {
        return `${this.title} is by ${this.author}. It can be found in the ${this.genre} section of the library.`;
    }
}

class DVD extends LibraryItem {
    constructor(title, id, director, duration, isAvailable = true) {
        super(title, id, isAvailable);
        this.director = director;
        this.duration = duration;
    }
    checkDuration() {
        if (this.duration < 90) {
            return `${this.title} is a short DVD!`;
        } else {
            return `Buckle up! ${this.title} will take up your entire afternoon!`;
        }
    }
}

class Magazine extends LibraryItem {
    constructor(title, id, issueNumber, publisher, isAvailable = true) {
        super(title, id, isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
    checkIssueNumber() {
        if (this.issueNumber > 30) {
            return `${this.title} has many more issues, don't forget to check them out too!`;
        } else {
            return `${this.title} This was not a popular magazine, you might want to check something else out.`;
        }
    }
}

const book1 = new Book("Green Eggs and Ham", 673, "Dr. Seuss", "Childrens", false);
const dvd1 = new DVD("Jaws", 378, "Stephen Spielburg", 120, false);
const magazine1 = new Magazine("Home Cooking with Paula Dean", 892, 250, "Food Network", true);

// testing Parent Methods
console.log(book1.checkOut());
console.log(book1.returnItem());
console.log(book1.checkOut());

// testing Child Methods
console.log(book1.summary());
console.log(dvd1.checkDuration());
console.log(magazine1.checkIssueNumber());

// testing Child Properties
console.log(book1.isAvailable);
console.log(dvd1.duration);
console.log(magazine1.publisher);

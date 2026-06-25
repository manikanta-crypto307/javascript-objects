const book = {
    title: "JavaScript Basics",
    author: "Mani",
    rating: 4.2,

    describe() {
        console.log("Book by an author named " + this.author);
    }
};

book.rating = 4.8;

console.log(book);

book.describe();
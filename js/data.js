/* =====================================================
   Bookora — Book catalogue data
   Covers load from Open Library (by ISBN). If a cover
   can't be loaded, the local SVG in images/books is used.
===================================================== */

const CATEGORIES = {
    programming: "Programming",
    finance: "Finance",
    "self-growth": "Self Growth",
    fiction: "Fiction",
    fantasy: "Fantasy",
    science: "Science",
    biography: "Biography"
};

const BOOKS = [
    {
        id: 1, slug: "atomic-habits", title: "Atomic Habits", author: "James Clear",
        category: "self-growth", price: 499, oldPrice: 799, rating: 4.9, reviews: 8420,
        isbn: "9780735211292", pages: 320, publisher: "Avery", year: 2018, featured: true,
        description: "A proven framework for improving every day. James Clear reveals practical strategies that teach you how to form good habits, break bad ones and master the tiny behaviours that lead to remarkable results."
    },
    {
        id: 2, slug: "the-alchemist", title: "The Alchemist", author: "Paulo Coelho",
        category: "fiction", price: 349, oldPrice: 450, rating: 4.7, reviews: 5012,
        isbn: "9780062315007", pages: 208, publisher: "HarperOne", year: 1988, featured: true,
        description: "Santiago, an Andalusian shepherd boy, travels from Spain to the Egyptian desert in search of treasure. A timeless story about listening to your heart and following your dreams."
    },
    {
        id: 3, slug: "deep-work", title: "Deep Work", author: "Cal Newport",
        category: "self-growth", price: 579, oldPrice: 699, rating: 4.6, reviews: 3104,
        isbn: "9781455586691", pages: 304, publisher: "Grand Central", year: 2016, featured: true,
        description: "Rules for focused success in a distracted world. Cal Newport argues that the ability to focus without distraction is becoming rare and valuable — and shows how to train it."
    },
    {
        id: 4, slug: "sapiens", title: "Sapiens", author: "Yuval Noah Harari",
        category: "science", price: 599, oldPrice: 899, rating: 4.7, reviews: 6230,
        isbn: "9780062316097", pages: 464, publisher: "Harper", year: 2014, featured: true,
        description: "A brief history of humankind, from the Stone Age to the twenty-first century. Harari explores how biology and history have defined us and enhanced our understanding of what it means to be human."
    },
    {
        id: 5, slug: "wings-of-fire", title: "Wings of Fire", author: "A.P.J. Abdul Kalam",
        category: "biography", price: 299, oldPrice: 499, rating: 4.8, reviews: 2341,
        isbn: "9788173711466", pages: 180, publisher: "Universities Press", year: 1999, featured: false,
        description: "The autobiography of A.P.J. Abdul Kalam, India's 11th President and a renowned aerospace scientist. It traces his journey from a small town in Tamil Nadu to becoming one of India's most beloved figures."
    },
    {
        id: 6, slug: "psychology-of-money", title: "The Psychology of Money", author: "Morgan Housel",
        category: "finance", price: 399, oldPrice: 499, rating: 4.8, reviews: 4870,
        isbn: "9780857197689", pages: 256, publisher: "Harriman House", year: 2020, featured: false,
        description: "Timeless lessons on wealth, greed and happiness. Doing well with money isn't necessarily about what you know — it's about how you behave."
    },
    {
        id: 7, slug: "rich-dad-poor-dad", title: "Rich Dad Poor Dad", author: "Robert T. Kiyosaki",
        category: "finance", price: 379, oldPrice: 499, rating: 4.6, reviews: 7215,
        isbn: "9781612680194", pages: 336, publisher: "Plata Publishing", year: 1997, featured: false,
        description: "What the rich teach their kids about money that the poor and middle class do not. A classic that challenges the belief that you need a high income to become rich."
    },
    {
        id: 8, slug: "clean-code", title: "Clean Code", author: "Robert C. Martin",
        category: "programming", price: 899, oldPrice: 1199, rating: 4.7, reviews: 1980,
        isbn: "9780132350884", pages: 464, publisher: "Prentice Hall", year: 2008, featured: false,
        description: "A handbook of agile software craftsmanship. Learn to tell good code from bad, write readable functions and refactor messy code into clean, maintainable software."
    },
    {
        id: 9, slug: "pragmatic-programmer", title: "The Pragmatic Programmer", author: "David Thomas & Andrew Hunt",
        category: "programming", price: 1099, oldPrice: 1399, rating: 4.8, reviews: 1422,
        isbn: "9780135957059", pages: 352, publisher: "Addison-Wesley", year: 2019, featured: false,
        description: "Your journey to mastery, 20th anniversary edition. Practical advice on everything from personal responsibility and career development to architectural techniques for flexible code."
    },
    {
        id: 10, slug: "harry-potter", title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling",
        category: "fantasy", price: 399, oldPrice: 499, rating: 4.9, reviews: 12503,
        isbn: "9780747532699", pages: 223, publisher: "Bloomsbury", year: 1997, featured: false,
        description: "Harry Potter has never even heard of Hogwarts when the letters start dropping on the doormat at number four, Privet Drive. The start of a magical adventure loved by millions."
    },
    {
        id: 11, slug: "the-hobbit", title: "The Hobbit", author: "J.R.R. Tolkien",
        category: "fantasy", price: 449, oldPrice: 599, rating: 4.8, reviews: 6890,
        isbn: "9780547928227", pages: 300, publisher: "Mariner Books", year: 1937, featured: false,
        description: "Bilbo Baggins is a hobbit who enjoys a comfortable life — until the wizard Gandalf and a company of dwarves sweep him into a quest to reclaim a treasure guarded by a dragon."
    },
    {
        id: 12, slug: "brief-history-of-time", title: "A Brief History of Time", author: "Stephen Hawking",
        category: "science", price: 449, oldPrice: 550, rating: 4.7, reviews: 3560,
        isbn: "9780553380163", pages: 212, publisher: "Bantam", year: 1988, featured: false,
        description: "From the Big Bang to black holes. Stephen Hawking explains the nature of space and time in clear, accessible language for curious readers."
    },
    {
        id: 13, slug: "ikigai", title: "Ikigai", author: "Héctor García & Francesc Miralles",
        category: "self-growth", price: 349, oldPrice: 499, rating: 4.6, reviews: 5320,
        isbn: "9780143130727", pages: 208, publisher: "Penguin Books", year: 2016, featured: false,
        description: "The Japanese secret to a long and happy life. Discover how finding your purpose and staying active can bring meaning and joy to every day."
    },
    {
        id: 14, slug: "cosmos", title: "Cosmos", author: "Carl Sagan",
        category: "science", price: 549, oldPrice: 699, rating: 4.8, reviews: 2110,
        isbn: "9780345539434", pages: 432, publisher: "Ballantine Books", year: 1980, featured: false,
        description: "A story of cosmic evolution, science and civilisation. Carl Sagan reveals a jewel-like blue world inhabited by a life form just beginning to discover its own identity."
    },
    {
        id: 15, slug: "to-kill-a-mockingbird", title: "To Kill a Mockingbird", author: "Harper Lee",
        category: "fiction", price: 399, oldPrice: 499, rating: 4.8, reviews: 9012,
        isbn: "9780061120084", pages: 336, publisher: "Harper Perennial", year: 1960, featured: false,
        description: "A gripping, heart-wrenching and wholly remarkable tale of coming of age in a South poisoned by prejudice, seen through the eyes of young Scout Finch."
    },
    {
        id: 16, slug: "intelligent-investor", title: "The Intelligent Investor", author: "Benjamin Graham",
        category: "finance", price: 699, oldPrice: 899, rating: 4.7, reviews: 3870,
        isbn: "9780060555665", pages: 640, publisher: "Harper Business", year: 1949, featured: false,
        description: "The definitive book on value investing. Benjamin Graham's philosophy of value investing shields investors from substantial error and teaches long-term strategies."
    },
    {
        id: 17, slug: "eloquent-javascript", title: "Eloquent JavaScript", author: "Marijn Haverbeke",
        category: "programming", price: 799, oldPrice: 999, rating: 4.6, reviews: 860,
        isbn: "9781593279509", pages: 472, publisher: "No Starch Press", year: 2018, featured: false,
        description: "A modern introduction to programming. Dive into JavaScript and learn to write beautiful, effective code, with exercises and full projects."
    },
    {
        id: 18, slug: "dune", title: "Dune", author: "Frank Herbert",
        category: "fantasy", price: 599, oldPrice: 799, rating: 4.7, reviews: 4410,
        isbn: "9780441172719", pages: 688, publisher: "Ace", year: 1965, featured: false,
        description: "Set on the desert planet Arrakis, Dune is the story of Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the spice."
    }
];

function coverUrl(book, size = "L") {
    return `https://covers.openlibrary.org/b/isbn/${book.isbn}-${size}.jpg?default=false`;
}

function localCover(book) {
    return `images/books/${book.slug}.svg`;
}

function getBookById(id) {
    return BOOKS.find(b => b.id === Number(id));
}

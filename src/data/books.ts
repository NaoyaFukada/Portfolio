interface Book {
  title: string;
  author: string;
  category: string;
}

export const favoriteBooks: Book[] = [
  {
    title: "The Art of Readable Code",
    author: "Trevor Foucher & Dustin Boswell",
    category: "Software Engineering",
  },
  {
    title: "Designing Data-Intensive Applications",
    author: "Martin Kleppmann",
    category: "System Design",
  },
];

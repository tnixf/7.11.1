let books = [
    "Мастер и Маргарита",
    "Гарри Поттер",
    "Властелин колец",
    "Дюна",
    "Отцы и дети"
];

const bookList = document.getElementById('bookList');
const addBookBtn = document.getElementById('addBookBtn');
const searchBookBtn = document.getElementById('searchBookBtn');

function displayBooks() {
    bookList.innerHTML = '';
    for (let i = 0; i < books.length; i++) {
        const listItem = document.createElement('li');
        listItem.textContent = `${i + 1}) ${books[i]}`;
        listItem.classList.add('book-item');
        bookList.append(listItem);
    }
}


function addBook() {
    const bookTitle = prompt('Введите название книги');
    
    if (bookTitle === null) {
        return;
    }
    
    if (bookTitle === '') {
        alert('Название книги не введено!');
        return;
    }
    
    books.push(bookTitle);
    displayBooks();
}


function searchBook() {
    const searchTerm = prompt('Введите название книги для поиска');
    
    if (searchTerm === null) {
        return;
    }
    
    if (searchTerm === '') {
        alert('Название для поиска не введено!');
        return;
    }
    
    
    const allBooks = document.querySelectorAll('.book-item');
    for (let i = 0; i < allBooks.length; i++) {
        allBooks[i].classList.remove('highlight');
    }
    
    let foundIndex = -1;
    for (let i = 0; i < books.length; i++) {
        if (books[i] === searchTerm) {
            foundIndex = i;
            break;
        }
    }
    
    if (foundIndex !== -1) {
        allBooks[foundIndex].classList.add('highlight');
    } else {
        alert('Книга не найдена!');
    }
}

addBookBtn.onclick = addBook;
searchBookBtn.onclick = searchBook;

displayBooks();
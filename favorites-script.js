const favoriteBooks = [
    { title: "Lilith", author: "George MacDonald", img: "./images/Lilith.webp" },
    { title: "1984", author: "George Orwell", img: "./images/1984.jpg" },
    { title: "Bilinməyən bir qadının məktubu", author: "Stefan Zweig", img: "./images/bilinmeyen bir kadinin mektubu.jpg" },
    { title: "Dönüşüm", author: "Franz Kafka", img: "./images/donusum.jpg" },
    { title: "Hamlet", author: "William Shakespeare", img: "./images/hamlet.jpg" },
    { title: "Martin Eden", author: "Jack London", img: "./images/Martin_Eden-kapak.jpg" },
    { title: "Olağanüstü bir gece", author: "Stefan Zweig", img: "./images/olaganustu bir gece.jpg" },
    { title: "Satranç", author: "Stefan Zweig", img: "./images/satranc.jpg" },
    { title: "Vadi", author: "Agatha Christie", img: "./images/Vadi.jpg" },
    { title: "Yeraltından notlar", author: "Fyodor Dostoevsky", img: "./images/yeraltindan notlar.jpg" },
    { title: "Şəkər Portağalı", author: "Jose Mauro de Vasconcelos", img: "./images/SHEKER_PORTAQALI_qapaq_yeni.jpg" },
    { title: "Necə starosta oldum", author: "Sənan Həsənzadə", img: "./images/necə starosta oldum.png" }
];

const grid = document.getElementById('favoritesGrid');

favoriteBooks.forEach(book => {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.innerHTML = `
        <div class="cover-wrapper"><img src="${book.img}" class="book-cover"></div>
        <h3 class="book-title">${book.title}</h3>
        <p class="book-author">${book.author}</p>
    `;
    grid.appendChild(card);
});

// Xarakterin hərəkət kodunu buraya da yapışdır (main-script.js-dəki kimi)

// ==========================================
// Profil Modal Əməliyyatları
// ==========================================
const profileBtn = document.getElementById('profileBtn');
const profileModal = document.getElementById('profileModal');
const modalClose = document.querySelector('.modal-close');

if (profileBtn && profileModal) {
    profileBtn.addEventListener('click', () => {
        profileModal.classList.add('show');
    });

    if (modalClose) {
        modalClose.addEventListener('click', () => {
            profileModal.classList.remove('show');
        });
    }

    profileModal.addEventListener('click', (e) => {
        if (e.target === profileModal) {
            profileModal.classList.remove('show');
        }
    });
}
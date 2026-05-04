// ==========================================
// 1. Google Books API İnteqrasiyası
// ==========================================
const bookGrid = document.getElementById('bookGrid');
const searchInput = document.getElementById('bookSearch');
const categoryButtons = document.querySelectorAll('.cat-pill');

async function fetchBooks(query = 'fiction') {
    bookGrid.innerHTML = '<div class="loading">Kitablar axtarılır...</div>';
    try {
        // Open Library API istifadə edilir (CORS problemi yoxdur)
        const response = await fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&limit=12`);
        const data = await response.json();
        
        if (!data.docs || data.docs.length === 0) {
            bookGrid.innerHTML = '<div class="error">Kitab tapılmadı.</div>';
            return;
        }
        
        // Open Library formatından Google Books formatına çevir
        const convertedBooks = data.docs.map(book => ({
            volumeInfo: {
                title: book.title || 'Naməlum Başlıq',
                authors: book.author_name || ['Naməlum Müəllif'],
                description: book.first_sentence?.[0] || 'Məlumat yoxdur',
                imageLinks: book.cover_i ? {
                    thumbnail: `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`,
                    smallThumbnail: `https://covers.openlibrary.org/b/id/${book.cover_i}-S.jpg`
                } : null,
                pageCount: book.number_of_pages_median || 'Məlum deyil',
                publishedDate: book.first_publish_year || 'Məlum deyil',
                categories: book.subject?.[0] || 'Ümumi'
            }
        }));
        
        displayBooks(convertedBooks);
    } catch (error) {
        console.error('API Xətası:', error);
        bookGrid.innerHTML = '<div class="error">Xəta baş verdi. İnternet bağlantınızı yoxlayın.</div>';
    }
}

function displayBooks(books) {
    bookGrid.innerHTML = '';
    if (!books || books.length === 0) {
        bookGrid.innerHTML = '<div class="error">Kitab tapılmadı.</div>';
        return;
    }

    books.forEach(book => {
        const info = book.volumeInfo || {};
        const thumbnail = info.imageLinks?.thumbnail || info.imageLinks?.smallThumbnail || 'https://via.placeholder.com/200x300?text=No+Cover';
        const title = info.title || 'Naməlum Başlıq';
        const authors = info.authors || ['Naməlum Müəllif'];
        const status = Math.random() > 0.3 ? 'Available' : 'On Loan';
        const statusClass = status === 'Available' ? 'available' : 'loaned';

        const card = document.createElement('div');
        card.className = 'book-card';
        
        card.innerHTML = `
            <div class="cover-wrapper">
                <img src="${thumbnail}" alt="${title}" class="book-cover">
            </div>
            <div class="book-info">
                <div class="status-badge ${statusClass}">
                    <span class="status-dot"></span> ${status}
                </div>
                <h3 class="book-title">${title.substring(0, 50)}${title.length > 50 ? '...' : ''}</h3>
                <p class="book-author">${authors[0]}</p>
                <button class="details-btn">Details</button>
            </div>
        `;

        // KLİK EDİLDİKDƏ YENİ SƏHİFƏYƏ KEÇİD
        const detailsBtn = card.querySelector('.details-btn');
        detailsBtn.addEventListener('click', () => {
            const bookData = {
                title: title,
                author: authors[0],
                thumbnail: thumbnail,
                description: info.description || 'Bu kitab haqqında ətraflı məlumat yoxdur.',
                pageCount: info.pageCount || 'Məlum deyil',
                publishedDate: info.publishedDate || 'Məlum deyil',
                categories: info.categories?.[0] || 'Ümumi'
            };
            localStorage.setItem('selectedBook', JSON.stringify(bookData));
            window.location.href = 'book-detail.html';
        });

        bookGrid.appendChild(card);
    });
}

// Axtarış hadisəsi
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && searchInput.value.trim()) {
        // Remove active class from all category buttons
        categoryButtons.forEach(b => b.classList.remove('active'));
        fetchBooks(searchInput.value);
    }
});

// Kateqoriya düymələri
categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const query = btn.dataset.query;
        const queryMap = {
            'science': 'subject:science',
            'fiction': 'subject:fiction',
            'horror': 'subject:horror',
            'philosophy': 'subject:philosophy',
            'history': 'subject:history',
            'art': 'subject:art OR subject:design'
        };
        fetchBooks(queryMap[query] || `subject:${query}`);
    });
});

// İlk yükləniş
fetchBooks('bestsellers');

// ==========================================
// 2. İnteraktiv Xarakter (Qravitasiya və Sürükləmə)
// ==========================================
const charBox = document.getElementById('char-container');
const mainChar = document.getElementById('main-char');

let isDragging = false;
let offset = { x: 0, y: 0 };
let velocityY = 0;
let isFalling = false;
const gravity = 0.8;

charBox.addEventListener('mousedown', (e) => {
    isDragging = true;
    isFalling = false;
    mainChar.src = "./images/Mouseni tutanda.png";
    const rect = charBox.getBoundingClientRect();
    charBox.style.bottom = 'auto';
    charBox.style.top = rect.top + 'px';
    charBox.style.left = rect.left + 'px';
    offset.x = e.clientX - rect.left;
    offset.y = e.clientY - rect.top;
});

window.addEventListener('mousemove', (e) => {
    if (isDragging) {
        charBox.style.left = (e.clientX - offset.x) + 'px';
        charBox.style.top = (e.clientY - offset.y) + 'px';
    }
});

window.addEventListener('mouseup', () => {
    if (isDragging) {
        isDragging = false;
        isFalling = true;
        velocityY = 0;
        mainChar.src = "./images/aşağı düşende.png";
        requestAnimationFrame(fall);
    }
});

function fall() {
    if (!isFalling) return;
    const rect = charBox.getBoundingClientRect();
    const ground = window.innerHeight - rect.height;
    velocityY += gravity;
    let newTop = rect.top + velocityY;

    if (newTop >= ground) {
        charBox.style.top = ground + 'px';
        mainChar.src = "./images/stabil.png";
        isFalling = false;
    } else {
        charBox.style.top = newTop + "px";
        requestAnimationFrame(fall);
    }
}

// ==========================================
// 3. Profil Modal Əməliyyatları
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
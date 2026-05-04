// Mock kitab məlumatları
const storeBooks = [
    {
        id: 1,
        title: 'Meditasiyon',
        author: 'Marcus Aurelius',
        price: 24.99,
        oldPrice: 34.99,
        cover: 'https://covers.openlibrary.org/b/id/7431833-M.jpg',
        category: 'Falsəfi',
        status: 'bestseller'
    },
    {
        id: 2,
        title: 'Sessizliğin Mimarı',
        author: 'C.J. Stone',
        price: 28.50,
        oldPrice: 42.00,
        cover: 'https://covers.openlibrary.org/b/id/8247130-M.jpg',
        category: 'Bədii',
        status: 'new'
    },
    {
        id: 3,
        title: 'Həyat Sənəti',
        author: 'Leo Tolstoy',
        price: 19.99,
        oldPrice: null,
        cover: 'https://covers.openlibrary.org/b/id/5822135-M.jpg',
        category: 'Falsəfi',
        status: 'discount'
    },
    {
        id: 4,
        title: 'Fəlsəfə Açılımı',
        author: 'Platon',
        price: 32.00,
        oldPrice: 45.00,
        cover: 'https://covers.openlibrary.org/b/id/6789456-M.jpg',
        category: 'Falsəfi',
        status: 'bestseller'
    },
    {
        id: 5,
        title: 'Təbiətin Arxitekturası',
        author: 'Elena Rostova',
        price: 35.99,
        oldPrice: null,
        cover: 'https://covers.openlibrary.org/b/id/8321654-M.jpg',
        category: 'Elm',
        status: 'limited'
    },
    {
        id: 6,
        title: 'Gizli Bahçə',
        author: 'Frances Hodgson Burnett',
        price: 22.50,
        oldPrice: 32.00,
        cover: 'https://covers.openlibrary.org/b/id/6654321-M.jpg',
        category: 'Bədii',
        status: 'discount'
    },
    {
        id: 7,
        title: 'Bilinən Əl',
        author: 'Paulo Coelho',
        price: 29.99,
        oldPrice: null,
        cover: 'https://covers.openlibrary.org/b/id/7987654-M.jpg',
        category: 'Falsəfi',
        status: 'new'
    },
    {
        id: 8,
        title: 'Səhərə Doğru',
        author: 'Fyodor Dostoyevski',
        price: 26.00,
        oldPrice: 38.00,
        cover: 'https://covers.openlibrary.org/b/id/8765432-M.jpg',
        category: 'Bədii',
        status: 'bestseller'
    }
];

const storeGrid = document.getElementById('storeGrid');
const profileBtn = document.getElementById('profileBtn');
const profileModal = document.getElementById('profileModal');
const modalClose = document.querySelector('.modal-close');
const filterButtons = document.querySelectorAll('.filter-btn');
const toastNotification = document.getElementById('toastNotification');

let currentFilter = 'all';

// Şəkil yüklənmə xətası zamanı placeholder istifadə et
function getImageUrl(bookCover) {
    return bookCover || 'https://via.placeholder.com/250x350?text=Kitab+Qapağı';
}

// Kitabları göstər
function displayBooks(books) {
    storeGrid.innerHTML = '';
    books.forEach((book, index) => {
        const discountPercent = book.oldPrice ? 
            Math.round(((book.oldPrice - book.price) / book.oldPrice) * 100) : 0;
        
        const statusText = {
            'bestseller': '⭐ Bestseller',
            'new': '🆕 Yeni Nəşr',
            'discount': `🏷 ${discountPercent}% Endirim`,
            'limited': '📦 Məhdud'
        };

        const card = document.createElement('div');
        card.className = 'store-card';
        card.style.animationDelay = `${index * 0.05}s`;
        
        card.innerHTML = `
            <img src="${getImageUrl(book.cover)}" alt="${book.title}" class="store-card-image" 
                 onerror="this.src='https://via.placeholder.com/250x350?text=Kitab+Qapağı'">
            <div class="store-card-body">
                <div class="store-card-category">${book.category}</div>
                <h3 class="store-card-title">${book.title}</h3>
                <p class="store-card-author">${book.author}</p>
                <div style="margin-bottom: 15px;">
                    <span class="store-status-badge ${book.status === 'limited' ? 'limited' : ''}">
                        ${statusText[book.status] || book.status}
                    </span>
                </div>
                <div class="store-card-footer">
                    <div>
                        ${book.oldPrice ? `<span class="store-card-price-old">${book.oldPrice.toFixed(2)} ₼</span>` : ''}
                        <div class="store-card-price">${book.price.toFixed(2)} ₼</div>
                    </div>
                    <button class="cart-btn" data-book-id="${book.id}">Səbətə</button>
                </div>
            </div>
        `;

        const cartBtn = card.querySelector('.cart-btn');
        cartBtn.addEventListener('click', () => addToCartAnimation(cartBtn, book));
        
        storeGrid.appendChild(card);
    });
}

// Səbətə əlavə et animasyonu
function addToCartAnimation(button, book) {
    button.classList.add('adding');
    
    // Toast göstər
    showToast(`"${book.title}" səbətə əlavə edildi!`);
    
    setTimeout(() => {
        button.classList.remove('adding');
    }, 600);
}

// Toast göstər
function showToast(message) {
    const toastText = toastNotification.querySelector('.toast-text');
    toastText.textContent = message;
    toastNotification.classList.add('show');
    
    setTimeout(() => {
        toastNotification.classList.remove('show');
    }, 3000);
}

// Filtrə
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        
        let filtered = storeBooks;
        if (currentFilter !== 'all') {
            filtered = storeBooks.filter(book => book.status === currentFilter);
        }
        displayBooks(filtered);
    });
});

// Modal əməliyyatları
profileBtn.addEventListener('click', () => {
    profileModal.classList.add('show');
});

modalClose.addEventListener('click', () => {
    profileModal.classList.remove('show');
});

profileModal.addEventListener('click', (e) => {
    if (e.target === profileModal) {
        profileModal.classList.remove('show');
    }
});

// Testimonialları animasiyalı göstər
let testimonialIndex = 0;
const testimonialInterval = setInterval(() => {
    const items = document.querySelectorAll('.testimonial-item');
    if (items.length === 0) return;
    
    items.forEach(item => {
        item.style.opacity = '0.5';
        item.style.transform = 'scale(0.95)';
    });
    
    testimonialIndex = (testimonialIndex + 1) % items.length;
    items[testimonialIndex].style.opacity = '1';
    items[testimonialIndex].style.transform = 'scale(1)';
}, 5000);

// Xarakter sürükləmə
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
        charBox.style.top = newTop + 'px';
        requestAnimationFrame(fall);
    }
}

// İlk yükləniş
displayBooks(storeBooks);
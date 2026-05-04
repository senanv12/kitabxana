document.addEventListener('DOMContentLoaded', () => {
    // 1. Kitab məlumatlarını localStorage-dan oxu
    const bookData = JSON.parse(localStorage.getItem('selectedBook'));

    if (bookData) {
        document.getElementById('detailCover').src = bookData.thumbnail.replace('zoom=1', 'zoom=0'); // Daha keyfiyyətli şəkil üçün
        document.getElementById('detailTitle').innerText = bookData.title;
        document.getElementById('detailAuthor').innerText = bookData.author;
        document.getElementById('detailDesc').innerText = bookData.description;
        document.getElementById('detailCategory').innerText = bookData.categories;
        
        // İli formatla (yalnız 4 rəqəmli il)
        const year = bookData.publishedDate ? bookData.publishedDate.substring(0, 4) : 'Məlum deyil';
        document.getElementById('detailYear').innerText = year;
        
        // Cədvəl məlumatları
        document.getElementById('detailPages').innerText = bookData.pageCount;
        document.getElementById('detailYearTable').innerText = bookData.publishedDate;
        document.getElementById('detailCategoryTable').innerText = bookData.categories;

        // Mağaza qiymətləri üçün simulyasiya (Random qiymət generasiyası)
        const basePrice = Math.floor(Math.random() * 20) + 10; // 10 ilə 30 AZN arası
        document.getElementById('bestPriceTxt').innerText = `${basePrice}.90 ₼`;
        document.getElementById('price1').innerText = `${basePrice}.90 ₼`;
        document.getElementById('price2').innerText = `${basePrice + 1}.50 ₼`;
        document.getElementById('price3').innerText = `${basePrice + 3}.00 ₼`;

    } else {
        document.querySelector('.book-detail-grid').innerHTML = '<p>Kitab tapılmadı. Zəhmət olmasa geri qayıdıb yenidən seçin.</p>';
    }

    // 2. İnteraktiv Ulduz Qiymətləndirməsi (Form üçün)
    const stars = document.querySelectorAll('.star-rating-input span');
    const ratingInput = document.getElementById('ratingValue');

    stars.forEach((star, index) => {
        star.addEventListener('click', () => {
            ratingInput.value = index + 1;
            // Bütün ulduzları sıfırla
            stars.forEach(s => {
                s.classList.remove('active');
                s.innerText = '☆';
            });
            // Seçilənə qədər olanları doldur
            for(let i = 0; i <= index; i++) {
                stars[i].classList.add('active');
                stars[i].innerText = '★';
            }
        });
    });

    // 3. Rəy Göndərmə Simulyasiyası
    const reviewForm = document.getElementById('reviewForm');
    const reviewsList = document.getElementById('reviewsList');

    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('reviewerName').value;
        const text = document.getElementById('reviewText').value;
        const rating = parseInt(ratingInput.value) || 5; // Default 5 ulduz

        // Ulduzları yarat (məs: ★★★★☆)
        let starsHtml = '';
        for(let i=1; i<=5; i++) {
            starsHtml += (i <= rating) ? '★' : '☆';
        }

        // Əgər ilk rəydirsə, "no-reviews" yazısını sil
        const noReviewsMsg = document.querySelector('.no-reviews');
        if(noReviewsMsg) noReviewsMsg.remove();

        // Rəy elementi yarat
        const reviewEl = document.createElement('div');
        reviewEl.className = 'review-item';
        reviewEl.innerHTML = `
            <h4>${name} <span style="color:#e67e22; font-size:1.1em; margin-left: 10px;">${starsHtml}</span></h4>
            <p>${text}</p>
        `;

        // Yuxarıya əlavə et
        reviewsList.prepend(reviewEl);

        // Formu təmizlə
        reviewForm.reset();
        ratingInput.value = 0;
        stars.forEach(s => {
            s.classList.remove('active');
            s.innerText = '☆';
        });

        // Ümumi reytinqi dəyişmək üçün animasiya
        document.getElementById('starDisplay').innerText = starsHtml;
        document.querySelector('.rating-text').innerText = '(1 rəy)';
    });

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
});
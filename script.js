// ==========================================
// 1. Ulduz (Sparkle) Effekti
// ==========================================
const creatorsEl = document.getElementById('creators');
const sparklesCount = 10;
const sparkleColors = ["#9E7AFF", "#FE8BBB"];

for(let i = 0; i < sparklesCount; i++) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "sparkle-icon");
    svg.setAttribute("width", "21");
    svg.setAttribute("height", "21");
    svg.setAttribute("viewBox", "0 0 21 21");
    
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M9.82531 0.843845C10.0553 0.215178 10.9446 0.215178 11.1746 0.843845L11.8618 2.72026C12.4006 4.19229 12.3916 6.39157 13.5 7.5C14.6084 8.60843 16.8077 8.59935 18.2797 9.13822L20.1561 9.82534C20.7858 10.0553 20.7858 10.9447 20.1561 11.1747L18.2797 11.8618C16.8077 12.4007 14.6084 12.3916 13.5 13.5C12.3916 14.6084 12.4006 16.8077 11.8618 18.2798L11.1746 20.1562C10.9446 20.7858 10.0553 20.7858 9.82531 20.1562L9.13819 18.2798C8.59932 16.8077 8.60843 14.6084 7.5 13.5C6.39157 12.3916 4.19225 12.4007 2.72023 11.8618L0.843814 11.1747C0.215148 10.9447 0.215148 10.0553 0.843814 9.82534L2.72023 9.13822C4.19225 8.59935 6.39157 8.60843 7.5 7.5C8.60843 6.39157 8.59932 4.19229 9.13819 2.72026L9.82531 0.843845Z");
    
    const color = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
    path.setAttribute("fill", color);
    svg.appendChild(path);
    
    const starX = (Math.random() * 120) - 10; 
    const starY = (Math.random() * 120) - 10; 
    const delay = Math.random() * 2;
    const scale = Math.random() * 1 + 0.3;
    
    svg.style.left = `${starX}%`;
    svg.style.top = `${starY}%`;
    svg.style.animationDelay = `${delay}s`;
    svg.style.setProperty('--scale', scale);
    
    creatorsEl.appendChild(svg);
}

// ==========================================
// 2. Parallax Kitablar (80 Ədəd)
// ==========================================
const books = [
    "./images/Lilith.webp", "./images/1984.jpg", "./images/bilinmeyen bir kadinin mektubu.jpg",
    "./images/donusum.jpg", "./images/hamlet.jpg", "./images/Martin_Eden-kapak.jpg",
    "./images/olaganustu bir gece.jpg", "./images/satranc.jpg", "./images/Vadi.jpg",
    "./images/yeraltindan notlar.jpg", "./images/SHEKER_PORTAQALI_qapaq_yeni.jpg",
    "./images/necə starosta oldum.png"
];

const parallaxBg = document.getElementById('parallax-bg');
const parallaxItems = [];
const totalBooks = 80; // Sayı 80 etdik

let activeDragItem = null;
let startX = 0, startY = 0;
let startElX = 0, startElY = 0;

for (let i = 0; i < totalBooks; i++) {
    const img = document.createElement('img');
    img.src = books[i % books.length]; 
    img.className = 'parallax-item';
    img.draggable = false; 

    // Ölçü (Mobildə daha kiçik kitablar üçün)
    const isMobile = window.innerWidth < 768;
    const size = isMobile ? (Math.random() * 40 + 60) : (Math.random() * 80 + 100); 

    const top = Math.random() * 95;   
    const left = Math.random() * 95;  
    const depth = Math.random() * 0.05 + 0.01; 

    img.style.width = `${size}px`;
    img.style.height = `${size * 1.5}px`; 
    img.style.top = `${top}%`;
    img.style.left = `${left}%`;
    
    const rotation = (Math.random() * 40) - 20; 
    img.style.transform = `rotate(${rotation}deg)`;
    img.dataset.rotation = rotation; 
    img.style.zIndex = Math.floor(depth * 100);
    img.dataset.depth = depth;

    // Tutma funksiyası (Həm Mouse, həm Touch)
    const onGrab = (e) => {
        activeDragItem = img;
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        startX = clientX;
        startY = clientY;
        startElX = img.offsetLeft;
        startElY = img.offsetTop;
        img.style.transition = 'none'; 
        img.style.zIndex = 2000; 
    };

    img.addEventListener('mousedown', onGrab);
    img.addEventListener('touchstart', onGrab, {passive: false});

    parallaxBg.appendChild(img);
    parallaxItems.push(img);
}

// ==========================================
// 3. İnteraktiv Xarakter
// ==========================================
const charEl = document.getElementById('interactive-char');
let isCharDragging = false;
let charVelocityY = 0;
const gravity = 1.2; 
let fallAnimationId = null;

const onCharGrab = (e) => {
    isCharDragging = true;
    activeDragItem = charEl;
    charEl.src = "./images/Mouseni tutanda.png"; 
    
    const rect = charEl.getBoundingClientRect();
    charEl.style.top = `${rect.top}px`;
    charEl.style.left = `${rect.left}px`;
    charEl.style.bottom = 'auto'; 

    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    startX = clientX;
    startY = clientY;
    startElX = rect.left;
    startElY = rect.top;

    cancelAnimationFrame(fallAnimationId);
    charVelocityY = 0;
};

charEl.addEventListener('mousedown', onCharGrab);
charEl.addEventListener('touchstart', onCharGrab, {passive: false});

// ==========================================
// 4. Qlobal Hərəkət (Move & Up)
// ==========================================
const onMove = (e) => {
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    if (activeDragItem) {
        if(e.cancelable) e.preventDefault(); // Səhifənin sürüşməsini dayandırır
        const dx = clientX - startX;
        const dy = clientY - startY;
        activeDragItem.style.left = `${startElX + dx}px`;
        activeDragItem.style.top = `${startElY + dy}px`;
    }

    // Parallax (Yalnız Mouse üçün daha yaxşıdır, Mobildə performansı qorumaq üçün)
    if (!e.touches) {
        const mouseX = clientX - window.innerWidth / 2;
        const mouseY = clientY - window.innerHeight / 2;
        parallaxItems.forEach(item => {
            const depth = parseFloat(item.dataset.depth);
            const moveX = mouseX * depth * -1;
            const moveY = mouseY * depth * -1;
            item.style.transform = `translate(${moveX}px, ${moveY}px) rotate(${item.dataset.rotation}deg)`;
        });
    }
};

const onEnd = () => {
    if (activeDragItem === charEl) {
        isCharDragging = false;
        charEl.src = "./images/aşağı düşende.png"; 
        startFalling();
    } else if (activeDragItem) {
        activeDragItem.style.transition = 'opacity 0.4s ease, filter 0.4s ease'; 
        activeDragItem.style.zIndex = Math.floor(parseFloat(activeDragItem.dataset.depth) * 100);
    }
    activeDragItem = null;
};

window.addEventListener('mousemove', onMove);
window.addEventListener('touchmove', onMove, {passive: false});
window.addEventListener('mouseup', onEnd);
window.addEventListener('touchend', onEnd);

function startFalling() {
    function fallLoop() {
        const rect = charEl.getBoundingClientRect();
        const maxTop = window.innerHeight - rect.height; 
        charVelocityY += gravity; 
        let newTop = rect.top + charVelocityY;

        if (newTop >= maxTop) {
            charEl.style.top = `${maxTop}px`;
            charEl.src = "./images/stabil.png";
            charVelocityY = 0;
        } else {
            charEl.style.top = `${newTop}px`;
            fallAnimationId = requestAnimationFrame(fallLoop);
        }
    }
    fallLoop();
}

// ==========================================
// 5. Font Dəyişmə Effekti (Touch Dəstəkli)
// ==========================================
const titleText = document.getElementById('titleText');
const letters = titleText.innerText.split('').map(l => `<span>${l}</span>`).join('');
titleText.innerHTML = letters;

const fonts = ["'Pacifico'", "'Cinzel'", "'Dancing Script'", "'Lobster'", "'Oswald'", "'Bangers'"];
const colors = ['#c0392b', '#2980b9', '#8e44ad', '#27ae60', '#d35400'];

const changeFonts = () => {
    titleText.querySelectorAll('span').forEach(s => {
        s.style.fontFamily = fonts[Math.floor(Math.random() * fonts.length)];
        s.style.color = colors[Math.floor(Math.random() * colors.length)];
        s.style.transform = `translateY(${(Math.random()*10)-5}px) rotate(${(Math.random()*10)-5}deg)`;
    });
};

titleText.addEventListener('mouseenter', changeFonts);
titleText.addEventListener('touchstart', changeFonts);
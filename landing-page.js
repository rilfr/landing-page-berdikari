gsap.registerPlugin(ScrollTrigger);

// --- HERO ANIMATION ---
const heroTl = gsap.timeline({
    scrollTrigger: { 
        trigger: "#hero", 
        start: "top top", 
        end: "bottom bottom", 
        scrub: 1 
    }
});

heroTl
    .to("#hero-state-1", { opacity: 0, scale: 0.95, y: -30 }, 0)
    .to("#hero-state-2", { opacity: 1, scale: 1, y: 0, pointerEvents: "auto" }, 0.5)
    .to("#hero-bg", { scale: 1.1, filter: "blur(12px)" }, 0);

// --- REVEAL ANIMATIONS ---
gsap.from(".reveal-title", { 
    scrollTrigger: { 
        trigger: ".reveal-title", 
        start: "top 80%" 
    }, 
    y: 50, 
    opacity: 0, 
    duration: 1.2, 
    ease: "power3.out" 
});

gsap.utils.toArray('.reveal-content').forEach(el => {
    gsap.from(el, { 
        scrollTrigger: { 
            trigger: el, 
            start: "top 85%" 
        }, 
        y: 30, 
        opacity: 0, 
        duration: 1, 
        ease: "power2.out" 
    });
});

// --- GALLERY LOGIC ---
const rawGalleryData = [
    { id: '01', title: 'Eco Sustainable', category: 'Tropical Kitchen', img: 'assets/galeri1.webp' },
    { id: '02', title: 'Minimalist Loft', category: 'Desain Interior Modern', img: 'assets/galeri2.webp' },
    { id: '03', title: 'Zen Sanctuary', category: 'Ruang Meditasi & Kerja', img: 'assets/galeri3.webp' },
    { id: '04', title: 'Aesthetic Bedroom', category: 'Ruang Istirahat Nyaman', img: 'assets/galeri4.webp' },
    { id: '05', title: 'Classic Heritage', category: 'Pelestarian Arsitektur', img: 'assets/galeri5.webp' }
];

// Create infinite loop array
const displayGalleryData = [
    rawGalleryData[rawGalleryData.length - 1],
    ...rawGalleryData,
    rawGalleryData[0]
];

const sliderTrack = document.getElementById('sliderTrack');
displayGalleryData.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'gallery-card group';
    card.innerHTML = `
        <div class="relative aspect-video bg-gray-50">
            <img src="${item.img}" class="w-full h-full object-cover">
            <div class="blur-overlay">
                <span class="text-[10px] font-bold uppercase tracking-[0.5em] mb-4 transform translate-y-4 group-hover:translate-y-0 transition-all duration-700">Proyek ${item.id}</span>
                <h3 class="text-2xl md:text-3xl font-extrabold tracking-tighter mb-2 transform translate-y-6 group-hover:translate-y-0 transition-all duration-700 delay-100">${item.title}</h3>
                <p class="text-xs opacity-50 transform translate-y-8 group-hover:translate-y-0 transition-all duration-700 delay-200">${item.category}</p>
            </div>
        </div>`;
    sliderTrack.appendChild(card);
});

let galleryIndex = 1; 
const totalItems = rawGalleryData.length;

const updateGallery = (instant = false) => {
    if (!sliderTrack.children[0]) return;
    
    const cardWidth = sliderTrack.children[0].offsetWidth;
    const gap = 32; 
    const containerWidth = document.querySelector('.slider-window').offsetWidth;
    const totalWidthPerItem = cardWidth + gap;
    const xOffset = -(galleryIndex * totalWidthPerItem) + (containerWidth - cardWidth) / 2;
    
    gsap.to(sliderTrack, { 
        x: xOffset, 
        duration: instant ? 0 : 1, 
        ease: "expo.out",
        onComplete: () => {
            if (galleryIndex === 0) {
                galleryIndex = totalItems;
                updateGallery(true);
            } else if (galleryIndex === totalItems + 1) {
                galleryIndex = 1;
                updateGallery(true);
            }
        }
    });

    let uiIndex = galleryIndex;
    if (uiIndex === 0) uiIndex = totalItems;
    if (uiIndex === totalItems + 1) uiIndex = 1;
    const progressIndex = uiIndex - 1;
    
    const progressBar = document.getElementById('progressBar');
    const currentIndexText = document.getElementById('currentIndexText');
    
    if (progressBar) progressBar.style.width = `${((progressIndex + 1) / totalItems) * 100}%`;
    if (currentIndexText) currentIndexText.innerText = `0${progressIndex + 1}`;
};

document.getElementById('nextBtn').onclick = () => { galleryIndex++; updateGallery(); };
document.getElementById('prevBtn').onclick = () => { galleryIndex--; updateGallery(); };

// --- TESTIMONIALS LOGIC ---
const testiData = [
    {
        name: "Bapak Agus",
        project: "Client Project Bangun Rumah",
        text: "Membangun rumah dari nol biasanya sangat melelahkan, tapi Berdikari Konstruksi membuatnya jadi jauh lebih mudah. Mereka benar-benar mendengarkan kebutuhan keluarga saya dan memberikan solusi desain yang fungsional tanpa membuang-buang anggaran."
    },
    {
        name: "Ibu Diana",
        project: "Client Project Interior",
        text: "Saya sangat terkesan dengan cara tim Berdikari merancang interior. Berdikari sangat memperhatikan sisi ergonomis dan kenyamanan. Benar-benar desain yang solutif dan mengerti cara kami menggunakan ruangan."
    },
    {
        name: "Bapak Gito",
        project: "Client Project Renovasi",
        text: "Rumah lama saya punya banyak masalah struktur, tapi Berdikari Konstruksi berhasil memberikan solusi renovasi yang sangat cerdas. Mereka sangat teliti dalam memilih material yang berkualitas namun tetap efisien secara biaya."
    }
];

const testiTrack = document.getElementById('testiTrack');
const testiDots = document.getElementById('testiDots');

if (testiTrack && testiDots) {
    testiData.forEach((t, i) => {
        const slide = document.createElement('div');
        slide.className = 'testi-card';
        slide.innerHTML = `
            <div class="testi-box">
                <p class="text-xl md:text-2xl italic text-gray-500 leading-relaxed max-w-3xl mx-auto mb-10">"${t.text}"</p>
                <h4 class="text-2xl font-extrabold mb-2">${t.name}</h4>
                <span class="text-[11px] font-bold uppercase tracking-[0.3em] text-gray-300">${t.project}</span>
            </div>
        `;
        testiTrack.appendChild(slide);
        
        const dot = document.createElement('div');
        dot.className = `dot ${i === 0 ? 'active' : ''}`;
        dot.onclick = () => { testiIndex = i; updateTesti(); };
        testiDots.appendChild(dot);
    });
}

let testiIndex = 0;
const updateTesti = () => {
    gsap.to(testiTrack, { x: -(testiIndex * 100) + "%", duration: 1, ease: "expo.inOut" });
    Array.from(testiDots.children).forEach((dot, i) => {
        dot.classList.toggle('active', i === testiIndex);
    });
};

document.getElementById('testiNext').onclick = () => { testiIndex = (testiIndex + 1) % testiData.length; updateTesti(); };
document.getElementById('testiPrev').onclick = () => { testiIndex = (testiIndex - 1 + testiData.length) % testiData.length; updateTesti(); };

// Handle Form Submission to WhatsApp
document.getElementById('consultationForm').onsubmit = (e) => {
    e.preventDefault();

    // Mengambil nilai dari input form
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const location = document.getElementById('location').value;
    const message = document.getElementById('message').value;

    // Nomor tujuan (format 62)
    const whatsappNumber = "6282336701380";

    // Format Pesan (menggunakan simbol * untuk teks tebal di WA)
    const text = `Halo Berdikari Konstruksi,\n\nSaya ingin berkonsultasi mengenai proyek saya.\n\n*Detail Klien:*\n- Nama: ${name}\n- No. WA: ${phone}\n- Lokasi: ${location}\n\n*Pesan:*\n${message}`;

    // Encode URL agar karakter spesial terbaca
    const encodedText = encodeURIComponent(text);
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

    // Feedback visual pada tombol sebelum redirect
    const btn = e.target.querySelector('button');
    const originalText = btn.innerText;
    
    btn.innerText = "Membuka WhatsApp...";

    // Membuka tautan di jendela baru
    setTimeout(() => {
        window.open(whatsappURL, '_blank');
        
        // Mengembalikan tombol ke keadaan awal setelah redirect
        setTimeout(() => {
            btn.innerText = originalText;
            e.target.reset(); // Mengosongkan form kembali
        }, 1000);
    }, 500);
};

// --- INITIALIZE ---
window.addEventListener('load', () => updateGallery(true));
window.addEventListener('resize', () => updateGallery(true));
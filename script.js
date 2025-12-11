document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }

    // Close menu when clicking a link (Mobile)
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });

    // Intersection Observer for Fade-in effects
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Number Counter Animation
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the slower

    const countObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const updateCount = () => {
                    const target = +counter.getAttribute('data-target');
                    const count = +counter.innerText;
                    const inc = target / speed;

                    if (count < target) {
                        counter.innerText = Math.ceil(count + inc);
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = target;
                    }
                };
                updateCount();
                observer.unobserve(counter); // Only run once
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => {
        countObserver.observe(counter);
    });

    // Hero Slideshow
    const heroSlides = document.querySelectorAll('.hero-slide');
    if (heroSlides.length > 0) {
        let currentHeroIdx = 0;
        setInterval(() => {
            heroSlides[currentHeroIdx].classList.remove('active');
            currentHeroIdx = (currentHeroIdx + 1) % heroSlides.length;
            heroSlides[currentHeroIdx].classList.add('active');
        }, 4000); // Change image every 4 seconds
    }

    // About Slideshow
    const aboutSlides = document.querySelectorAll('.about-slide');
    if (aboutSlides.length > 0) {
        let currentAboutIdx = 0;
        setInterval(() => {
            aboutSlides[currentAboutIdx].classList.remove('active');
            currentAboutIdx = (currentAboutIdx + 1) % aboutSlides.length;
            aboutSlides[currentAboutIdx].classList.add('active');
        }, 4500); // Change image every 4.5 seconds
    }

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');

    // Initial check
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            // Remove inline styles to let CSS take over
            navbar.style.background = '';
            navbar.style.padding = '';
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.background = '';
            navbar.style.padding = '';
        }
    });

    // Brand Image Slideshow with Text Update
    const cards = document.querySelectorAll('.brand-card');

    cards.forEach(card => {
        const slides = card.querySelectorAll('.brand-slide');
        const subText = card.querySelector('.slide-sub');
        const descText = card.querySelector('.slide-desc');
        let currentSlide = 0;

        // Set initial text if active slide exists
        if (slides.length > 0) {
            const active = slides[0];
            if (active.dataset.sub) subText.innerText = active.dataset.sub;
            if (active.dataset.desc) descText.innerText = active.dataset.desc;
        }

        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            const nextSlide = slides[currentSlide];

            nextSlide.classList.add('active');

            // Update Text with Fade Effect (Simulated via instant switch as CSS handles main fade)
            // Ideally we could add a fade class to text too, but direct switch follows image trigger
            if (nextSlide.dataset.sub) subText.innerText = nextSlide.dataset.sub;
            if (nextSlide.dataset.desc) descText.innerText = nextSlide.dataset.desc;

        }, 3000); // Change every 3 seconds
    });
});

/* Modal Logic */
function openModal(src) {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImg");
    const body = document.body;

    modal.style.display = "flex"; // Flex to center
    setTimeout(() => { modal.classList.add("show"); }, 10); // Trigger transition
    modalImg.src = src;

    // Disable scroll on body
    body.style.overflow = "hidden";
}

function closeModal() {
    const modal = document.getElementById("imageModal");
    const body = document.body;

    modal.classList.remove("show");
    setTimeout(() => { modal.style.display = "none"; }, 300); // Wait for transition

    // Enable scroll
    body.style.overflow = "auto";
}

// Close on escape key
document.addEventListener('keydown', function (event) {
    if (event.key === "Escape") {
        closeModal();
    }
});


/* -----------------------------------------------------------
   Product Data & Logic
   ----------------------------------------------------------- */
const products = [
    // Tem+
    {
        id: 'tem_bat', brand: 'tem', name: 'Tem+ Powerbank 10000mAh',
        img: 'images/templus_thumb1.jpg',
        thumbs: [
            'images/templus_thumb1.jpg', 'images/templus_thumb2.jpg',
            'images/templus_thumb3.jpg', 'images/templus_thumb4.jpg',
            'images/templus_thumb5.jpg'
        ],
        detailImgs: ['images/templus_detail.jpg'],
        desc: '대용량임에도 슬림한 디자인. 듀얼 포트 고속 충전을 지원하는 프리미엄 보조배터리입니다.',
        specs: ['Capacity: 10,000mAh', 'Output: PD 20W / QC 3.0', 'Weight: 350g']
    },
    {
        id: 'tem_mag', brand: 'tem', name: 'Tem+ MagSafe Battery 5000mAh',
        img: 'images/magsafe_thumb1.jpg',
        thumbs: [
            'images/magsafe_thumb1.jpg', 'images/magsafe_thumb2.jpg',
            'images/magsafe_thumb3.jpg', 'images/magsafe_thumb4.jpg',
            'images/magsafe_thumb5.jpg'
        ],
        detailImgs: ['images/magsafe_detail.jpg'],
        desc: '선 없이 간편하게 착. 마그네틱 무선 충전으로 자유로운 모바일 라이프를 즐기세요.',
        specs: ['Capacity: 5,000mAh', 'Output: Wireless 15W', 'Compatibility: MagSafe Series']
    },
    {
        id: 'tem_cook', brand: 'tem', name: 'TemCook+ Smart Board',
        img: 'images/temcook_thumb1.jpg',
        thumbs: [
            'images/temcook_thumb1.jpg', 'images/temcook_thumb2.jpg',
            'images/temcook_thumb3.jpg', 'images/temcook_thumb4.jpg',
            'images/temcook_thumb5.jpg'
        ],
        detailImgs: ['images/temcook_detail_1.jpg', 'images/temcook_detail_2.jpg', 'images/temcook_detail_3.jpg'],
        desc: '도마 살균과 건조를 한 번에. 주방의 위생을 책임지는 스마트 케어 시스템.',
        specs: ['Function: UV-C Sterilization', 'Drying: Hot Air System', 'Material: TPU Board']
    },
    {
        id: 'tem_ind', brand: 'tem', name: 'TemCook+ Induction',
        img: 'images/temcook_induction_thumb1.jpg',
        thumbs: [
            'images/temcook_induction_thumb1.jpg',
            'images/temcook_induction_thumb2.jpg',
            'images/temcook_induction_thumb3.jpg',
            'images/temcook_induction_thumb4.jpg',
            'images/temcook_induction_thumb5.jpg'
        ],
        detailImgs: ['images/temcook_induction_detail.jpg'],
        desc: '스마트한 요리의 시작. 강력한 화력과 정밀한 온도 조절이 가능한 프리미엄 인덕션.',
        specs: ['Output: 2000W Max', 'Control: Touch & Slide', 'Feature: Safety Lock & Timer']
    },
    {
        id: 'tem_warmer', brand: 'tem', name: 'Tem+ Wireless Magnetic Dual Hand Warmer',
        img: 'images/temwarmer_thumb1.jpg',
        thumbs: [
            'images/temwarmer_thumb1.jpg', 'images/temwarmer_thumb2.jpg',
            'images/temwarmer_thumb3.jpg', 'images/temwarmer_thumb4.jpg',
            'images/temwarmer_thumb5.jpg'
        ],
        detailImgs: ['images/temwarmer_detail1.jpg', 'images/temwarmer_detail2.jpg'],
        desc: '추운 겨울, 손끝까지 전해지는 따뜻함. 분리형 듀얼 디자인으로 나누어 쓸 수 있는 스마트 핸드워머.',
        specs: ['Battery: 5,000mAh x 2', 'Heat: 3 Levels (45/50/55°C)', 'Type: Magnetic Detachable']
    },
    {
        id: 'tem_fan', brand: 'tem', name: 'TemFan+ Cordless Fan',
        img: 'images/temfan_thumb1.jpg',
        thumbs: [
            'images/temfan_thumb1.jpg', 'images/temfan_thumb2.jpg',
            'images/temfan_thumb3.jpg', 'images/temfan_thumb4.jpg'
        ],
        detailImgs: ['images/temfan_detail1.jpg', 'images/temfan_detail2.jpg'],
        desc: '조용하지만 강력한 바람. 무선으로 어디서나 시원함을 경험하세요.',
        specs: ['Battery: 4,000mAh', 'Noise: < 20dB', 'Modes: 4 Speed Levels']
    },
    // aromacos
    {
        id: 'aroma_trav', brand: 'aroma', name: 'Aroma Travel Kit',
        img: 'images/aroma_1_thumb1.jpg',
        thumbs: [
            'images/aroma_1_thumb1.jpg', 'images/aroma_1_thumb2.jpg'
        ],
        detailImgs: ['images/aroma_1_detail1.jpg', 'images/aroma_1_detail2.jpg'],
        desc: '여행지에서도 나만의 향기를. 샴푸, 바디워시, 로션으로 구성된 프리미엄 트래블 키트.',
        specs: ['Components: Shampoo, Body Wash, Lotion', 'Volume: 50ml x 5', 'Scent: Signature Herb']
    },
    {
        id: 'aroma_ess', brand: 'aroma', name: 'Signature Essence 7',
        img: 'images/aroma_ess_7_thumb1.jpg',
        thumbs: [
            'images/aroma_ess_7_thumb1.jpg', 'images/aroma_ess_7_thumb2.jpg',
            'images/aroma_ess_7_thumb3.jpg'
        ],
        detailImgs: ['images/aroma_ess_7_detail_1.jpg', 'images/aroma_ess_7_detail_2.jpg'],
        desc: '피부 본연의 힘을 깨우는 7가지 자연 유래 성분 에센스.',
        specs: ['Volume: 50ml', 'Skin Type: All Skin Types', 'Effect: Hydrating, Soothing']
    },
    {
        id: 'aroma_body', brand: 'aroma', name: 'Perfume Body Care 3',
        img: 'images/aroma_body_3_thumb1.jpg',
        thumbs: [
            'images/aroma_body_3_thumb1.jpg', 'images/aroma_body_3_thumb2.jpg',
            'images/aroma_body_3_thumb3.jpg'
        ],
        detailImgs: ['images/aroma_body_3_detail.jpg'],
        desc: '샤워 후에도 은은하게 지속되는 향기. 바디워시, 로션, 미스트 3종 세트.',
        specs: ['Volume: 300ml x 3', 'Scent: Floral Musk', 'Feature: Long-lasting Fragrance']
    },
    {
        id: 'aroma_hair', brand: 'aroma', name: 'Damage Care Hair Set',
        img: 'images/aroma_hair_3_thumb1.jpg',
        thumbs: [
            'images/aroma_hair_3_thumb1.jpg', 'images/aroma_hair_3_thumb2.jpg',
            'images/aroma_hair_3_thumb3.jpg'
        ],
        detailImgs: ['images/aroma_hair_3_detail.jpg'],
        desc: '손상된 모발에 영양을 공급하는 고농축 단백질 샴푸 & 트리트먼트.',
        specs: ['Volume: 500ml', 'Key Ingredient: Keratin, Argan Oil', 'Effect: Repair & Shine']
    },
    {
        id: 'aroma_hand3', brand: 'aroma', name: 'Hand Cream Trio',
        img: 'images/aroma_hand_3_thumb1.jpg',
        thumbs: [
            'images/aroma_hand_3_thumb1.jpg', 'images/aroma_hand_3_thumb2.jpg',
            'images/aroma_hand_3_thumb3.jpg'
        ],
        detailImgs: ['images/aroma_hand_3_detail.jpg'],
        desc: '세 가지 기분 좋은 향기로 손끝까지 촉촉하게 관리하세요.',
        specs: ['Volume: 30ml x 3', 'Scents: Rose, Cotton, Citrus', 'Texture: Soft & Non-sticky']
    },
    {
        id: 'aroma_hand50', brand: 'aroma', name: 'Daily Hand Cream',
        img: 'images/aroma_hand_50_thumb1.jpg',
        thumbs: [
            'images/aroma_hand_50_thumb1.jpg', 'images/aroma_hand_50_thumb2.jpg'
        ],
        detailImgs: ['images/aroma_hand_50_detail.jpg'],
        desc: '넉넉한 용량으로 매일매일 부담 없이 사용하는 데일리 핸드크림.',
        specs: ['Volume: 50ml', 'Scent: Shea Butter', 'Moisture: 24h Hydration']
    },
    {
        id: 'aroma_diff', brand: 'aroma', name: 'Premium Diffuser',
        img: 'images/aroma_diffuser_thumb1.jpg',
        thumbs: [
            'images/aroma_diffuser_thumb1.jpg', 'images/aroma_diffuser_thumb2.jpg',
            'images/aroma_diffuser_thumb3.jpg', 'images/aroma_diffuser_thumb4.jpg',
            'images/aroma_diffuser_thumb5.jpg'
        ],
        detailImgs: ['images/aroma_diffuser_detail_1.jpg', 'images/aroma_diffuser_detail_2.jpg'],
        desc: '공간의 품격을 높이는 깊고 풍부한 향기. 인테리어 오브제로도 손색없습니다.',
        specs: ['Volume: 200ml', 'Reed Sticks: 5pcs', 'Duration: 2-3 Months']
    }
];

// Page Logic
const path = window.location.pathname;
const urlParams = new URLSearchParams(window.location.search);

// 1. Products Page (products.html)
if (path.includes('products.html')) {
    const listContainer = document.getElementById('product-list');
    const category = urlParams.get('category') || 'all';
    const filterBtns = document.querySelectorAll('.filter-btn');

    let slideIntervals = []; // To clear intervals on re-render

    // Filter Function
    function renderProducts(filter) {
        listContainer.innerHTML = ''; // Clear current
        // Clear existing intervals
        slideIntervals.forEach(clearInterval);
        slideIntervals = [];

        const filtered = filter === 'all'
            ? products
            : products.filter(p => p.brand === filter);

        filtered.forEach(p => {
            const item = document.createElement('div');
            item.className = 'product-item';

            // Image Area HTML
            let imgHtml = '';
            if (p.thumbs && p.thumbs.length > 1) {
                const slides = p.thumbs.map(src =>
                    `<div class="mini-slide"><img src="${src}" alt="${p.name}"></div>`
                ).join('');

                // Add unique ID for JS ref if needed, or just class
                imgHtml = `<div class="mini-slideshow" data-length="${p.thumbs.length}">${slides}</div>`;
            } else {
                imgHtml = `<img src="${p.img}" alt="${p.name}">`; // Standard single img
            }

            item.innerHTML = `
                <div class="prod-img-box">
                    ${imgHtml}
                </div>
                <div class="prod-info">
                    <span class="prod-brand">${p.brand === 'tem' ? 'Tem+' : 'aromacos'}</span>
                    <h3 class="prod-title">${p.name}</h3>
                    <a href="product_detail.html?id=${p.id}" class="view-btn">View Details</a>
                </div>
            `;
            listContainer.appendChild(item);
        });

        // Initialize Slideshows
        const sliders = document.querySelectorAll('.mini-slideshow');
        sliders.forEach(slider => {
            let idx = 0;
            const length = parseInt(slider.dataset.length);

            const interval = setInterval(() => {
                idx = (idx + 1) % length;
                slider.style.transform = `translateX(-${idx * 100}%)`;
            }, 2000); // Slide every 2 seconds

            slideIntervals.push(interval);
        });
    }

    // Initial Render
    renderProducts(category);

    // Update Active Button
    filterBtns.forEach(btn => {
        if (btn.dataset.filter === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }

        // Click Event
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.filter);
        });
    });
}

// 2. Product Detail Page (product_detail.html)
if (path.includes('product_detail.html')) {
    const detailContainer = document.getElementById('detail-container');
    const id = urlParams.get('id');
    const product = products.find(p => p.id === id);

    if (product) {
        // Generate Spec List HTML
        const specHtml = product.specs.map(s => {
            const [key, val] = s.split(':');
            return `<li><span>${key}</span> <strong>${val || ''}</strong></li>`;
        }).join('');

        // Generate Images HTML (sequential)
        // Use default empty array fallback or product.img wrapped in array if detailedImgs missing,
        // but our data above covers it.
        const imagesToRender = product.detailImgs || [product.img];
        const imgsHtml = imagesToRender.map(src =>
            `<img src="${src}" alt="${product.name} Detail" style="display:block; margin:0 auto; width:100%;">`
        ).join('');

        // Render Landing-style Detail Page
        detailContainer.className = 'detail-container'; // Override grid class
        detailContainer.innerHTML = `
            <!-- Top Section: Info & Thumbnail -->
            <div class="detail-header">
                <div class="detail-top-img">
                    <img src="${product.img}" alt="${product.name}">
                </div>
                <span class="detail-brand-badge">${product.brand === 'tem' ? 'Tem+' : 'aromacos'}</span>
                <h1 class="detail-title">${product.name}</h1>
                <p class="detail-sub">${product.desc}</p>
                
                <div class="detail-actions">
                    <a href="products.html?category=${product.brand}" class="btn-list">목록으로</a>
                </div>
            </div>

            <!-- Bottom Section: Full Detail Image -->
            <div class="detail-divider">
                <h3>상세 정보</h3>
            </div>
            <div class="detail-full-content" style="display:flex; flex-direction:column;">
                ${imgsHtml}
            </div>
        `;
    } else {
        detailContainer.innerHTML = '<p style="text-align:center; padding:50px;">Product not found.</p>';
    }
}

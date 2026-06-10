// Данные для галереи (технологии и IT)
const imagesData = [
    { id: 1, src: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=300&h=200&fit=crop", title: "Python", category: "lang", description: "Самый популярный язык для AI и анализа данных", date: "10.06.2025", tags: ["python", "язык"] },
    { id: 2, src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&h=200&fit=crop", title: "VS Code", category: "tools", description: "Лучший редактор кода от Microsoft", date: "12.06.2025", tags: ["редактор", "инструмент"] },
    { id: 3, src: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=300&h=200&fit=crop", title: "JavaScript", category: "lang", description: "Язык для веб-разработки и не только", date: "15.06.2025", tags: ["js", "фронтенд"] },
    { id: 4, src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=300&h=200&fit=crop", title: "React", category: "tech", description: "Библиотека для создания UI", date: "18.06.2025", tags: ["react", "фреймворк"] },
    { id: 5, src: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=300&h=200&fit=crop", title: "Git", category: "tools", description: "Система контроля версий", date: "20.06.2025", tags: ["git", "контроль версий"] },
    { id: 6, src: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=300&h=200&fit=crop", title: "Docker", category: "tools", description: "Контейнеризация для разработки", date: "22.06.2025", tags: ["docker", "деплой"] },
    { id: 7, src: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=300&h=200&fit=crop", title: "AI", category: "tech", description: "Искусственный интеллект", date: "25.06.2025", tags: ["ai", "нейросети"] }
];

let likesData = {};
let currentFilter = "all";
let currentView = "grid";

function renderGallery() {
    const galleryContainer = document.getElementById("image-gallery");
    if (!galleryContainer) return;

    let filtered = imagesData;
    if (currentFilter !== "all") {
        filtered = imagesData.filter(img => img.category === currentFilter);
    }

    document.getElementById("image-counter").innerText = filtered.length;

    let html = "";
    filtered.forEach(img => {
        const likes = likesData[img.id] || 0;
        html += `
            <article class="image-card" data-category="${img.category}" data-id="${img.id}">
                <div class="card-image">
                    <img src="${img.src}" alt="${img.title}" class="gallery-img" loading="lazy" onerror="this.src='https://placehold.co/300x200?text=Tech+Image'">
                    <div class="image-overlay">
                        <button class="like-btn" data-id="${img.id}">
                            <i class="far fa-heart"></i>
                            <span class="like-count">${likes}</span>
                        </button>
                        <button class="zoom-btn" onclick="alert('💻 ${img.title}\\n${img.description}')">
                            <i class="fas fa-expand"></i>
                        </button>
                    </div>
                </div>
                <div class="card-content">
                    <h3 class="image-title">${img.title}</h3>
                    <p class="image-date"><i class="far fa-calendar"></i> ${img.date}</p>
                    <p class="image-description">${img.description}</p>
                    <div class="image-tags">
                        ${img.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                    </div>
                </div>
            </article>
        `;
    });

    galleryContainer.innerHTML = html;

    if (currentView === "list") {
        galleryContainer.classList.add("list-view");
    } else {
        galleryContainer.classList.remove("list-view");
    }

    attachLikeEvents();
    updateTotalLikes();
}

function updateTotalLikes() {
    let total = 0;
    for (let id in likesData) {
        total += likesData[id];
    }
    const totalSpan = document.getElementById("total-likes");
    if (totalSpan) totalSpan.innerText = total;
}

function attachLikeEvents() {
    const likeBtns = document.querySelectorAll(".like-btn");
    likeBtns.forEach(btn => {
        btn.removeEventListener("click", likeClickHandler);
        btn.addEventListener("click", likeClickHandler);
    });
}

function likeClickHandler(e) {
    e.stopPropagation();
    const btn = e.currentTarget;
    const id = parseInt(btn.getAttribute("data-id"));
    const likesSpan = btn.querySelector(".like-count");
    let current = likesData[id] || 0;
    const wasLiked = btn.classList.contains("liked");

    if (!wasLiked) {
        current++;
        btn.classList.add("liked");
        btn.querySelector("i").classList.remove("far");
        btn.querySelector("i").classList.add("fas");
    } else {
        current--;
        btn.classList.remove("liked");
        btn.querySelector("i").classList.remove("fas");
        btn.querySelector("i").classList.add("far");
    }
    likesData[id] = current;
    likesSpan.innerText = current;
    updateTotalLikes();

    btn.style.transform = "scale(1.2)";
    setTimeout(() => { btn.style.transform = "scale(1)"; }, 200);
}

function initFiltersAndViews() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.getAttribute("data-filter");
            renderGallery();
        });
    });

    const gridBtn = document.getElementById("grid-view");
    const listBtn = document.getElementById("list-view");
    if (gridBtn && listBtn) {
        gridBtn.addEventListener("click", () => {
            currentView = "grid";
            gridBtn.classList.add("active");
            listBtn.classList.remove("active");
            renderGallery();
        });
        listBtn.addEventListener("click", () => {
            currentView = "list";
            listBtn.classList.add("active");
            gridBtn.classList.remove("active");
            renderGallery();
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    console.log("IT-галерея загружена!");
    imagesData.forEach(img => { if (likesData[img.id] === undefined) likesData[img.id] = 0; });
    renderGallery();
    initFiltersAndViews();
    console.log("✅ JavaScript работает, картинки загружаются");
});
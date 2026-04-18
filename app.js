// AI Tools Database
const aiTools = [
    {
        id: 1,
        name: "ChatGPT",
        category: "text",
        description: "Найпопулярніший AI чат-бот для генерації тексту, відповідей на запитання та допомоги в різноманітних завданнях",
        icon: "💬",
        pricing: "Freemium",
        url: "https://chat.openai.com",
        tags: ["chatbot", "writing", "coding"],
        featured: true
    },
    {
        id: 2,
        name: "Midjourney",
        category: "image",
        description: "Потужний AI генератор зображень, який створює неймовірні арт-роботи з текстових описів",
        icon: "🎨",
        pricing: "Paid",
        url: "https://midjourney.com",
        tags: ["art", "design", "creative"],
        featured: true
    },
    {
        id: 3,
        name: "GitHub Copilot",
        category: "code",
        description: "AI асистент програміста, який допомагає писати код швидше та ефективніше",
        icon: "👨‍💻",
        pricing: "Paid",
        url: "https://github.com/features/copilot",
        tags: ["programming", "automation", "developer"],
        featured: true
    },
    {
        id: 4,
        name: "DALL-E 3",
        category: "image",
        description: "Передовий AI генератор зображень від OpenAI з можливістю створення надзвичайно деталізованих картинок",
        icon: "🖼️",
        pricing: "Paid",
        url: "https://openai.com/dall-e-3",
        tags: ["art", "images", "creative"],
        featured: false
    },
    {
        id: 5,
        name: "Jasper AI",
        category: "text",
        description: "Професійний AI копірайтер для маркетингу, блогів та бізнес-контенту",
        icon: "✍️",
        pricing: "Paid",
        url: "https://jasper.ai",
        tags: ["marketing", "copywriting", "content"],
        featured: false
    },
    {
        id: 6,
        name: "Synthesia",
        category: "video",
        description: "Створюйте AI відео з аватарами без камери чи акторів",
        icon: "🎥",
        pricing: "Paid",
        url: "https://synthesia.io",
        tags: ["video", "avatar", "presentation"],
        featured: true
    },
    {
        id: 7,
        name: "ElevenLabs",
        category: "audio",
        description: "Найреалістичніший AI voice generator з підтримкою багатьох мов",
        icon: "🎙️",
        pricing: "Freemium",
        url: "https://elevenlabs.io",
        tags: ["voice", "tts", "audio"],
        featured: false
    },
    {
        id: 8,
        name: "Notion AI",
        category: "productivity",
        description: "AI асистент вбудований в Notion для швидкого написання та організації документів",
        icon: "📝",
        pricing: "Freemium",
        url: "https://notion.so/product/ai",
        tags: ["notes", "productivity", "workspace"],
        featured: false
    },
    {
        id: 9,
        name: "Runway ML",
        category: "video",
        description: "AI інструменти для редагування відео: видалення об'єктів, зміна фону та генерація відео",
        icon: "🎬",
        pricing: "Freemium",
        url: "https://runwayml.com",
        tags: ["video editing", "creative", "effects"],
        featured: true
    },
    {
        id: 10,
        name: "Claude",
        category: "text",
        description: "AI асистент від Anthropic для глибоких розмов, аналізу та написання контенту",
        icon: "🤖",
        pricing: "Freemium",
        url: "https://claude.ai",
        tags: ["chatbot", "analysis", "writing"],
        featured: true
    },
    {
        id: 11,
        name: "Stable Diffusion",
        category: "image",
        description: "Open-source AI генератор зображень з повним контролем та можливістю локального запуску",
        icon: "🌟",
        pricing: "Free",
        url: "https://stability.ai",
        tags: ["open-source", "art", "customizable"],
        featured: false
    },
    {
        id: 12,
        name: "Grammarly",
        category: "text",
        description: "AI асистент для перевірки граматики, стилю та покращення письма англійською",
        icon: "📖",
        pricing: "Freemium",
        url: "https://grammarly.com",
        tags: ["grammar", "writing", "editing"],
        featured: false
    },
    {
        id: 13,
        name: "Copy.ai",
        category: "text",
        description: "AI копірайтер для маркетингового контенту, соцмереж та email кампаній",
        icon: "📧",
        pricing: "Freemium",
        url: "https://copy.ai",
        tags: ["marketing", "copywriting", "social media"],
        featured: false
    },
    {
        id: 14,
        name: "Otter.ai",
        category: "audio",
        description: "AI транскрипція зустрічей та аудіо в реальному часі з пошуком по ключових словах",
        icon: "🎧",
        pricing: "Freemium",
        url: "https://otter.ai",
        tags: ["transcription", "meetings", "notes"],
        featured: false
    },
    {
        id: 15,
        name: "Canva AI",
        category: "image",
        description: "AI інструменти в Canva для дизайну: Magic Edit, Background Remover та Text to Image",
        icon: "🎨",
        pricing: "Freemium",
        url: "https://canva.com",
        tags: ["design", "graphics", "templates"],
        featured: false
    },
    {
        id: 16,
        name: "Perplexity AI",
        category: "text",
        description: "AI пошуковик який надає відповіді з джерелами та цитатами",
        icon: "🔍",
        pricing: "Freemium",
        url: "https://perplexity.ai",
        tags: ["search", "research", "citations"],
        featured: true
    },
    {
        id: 17,
        name: "Descript",
        category: "video",
        description: "Редагуйте відео як текст, з AI озвучкою та автоматичними субтитрами",
        icon: "✂️",
        pricing: "Freemium",
        url: "https://descript.com",
        tags: ["video editing", "podcasting", "transcription"],
        featured: false
    },
    {
        id: 18,
        name: "Tome",
        category: "productivity",
        description: "AI створення презентацій з автоматичним дизайном та контентом",
        icon: "📊",
        pricing: "Freemium",
        url: "https://tome.app",
        tags: ["presentations", "slides", "storytelling"],
        featured: false
    },
    {
        id: 19,
        name: "Murf AI",
        category: "audio",
        description: "Професійний AI voice-over generator з 120+ голосами та акцентами",
        icon: "🗣️",
        pricing: "Paid",
        url: "https://murf.ai",
        tags: ["voice", "narration", "voiceover"],
        featured: false
    },
    {
        id: 20,
        name: "Fireflies.ai",
        category: "productivity",
        description: "AI нотатки та транскрипція для зустрічей Zoom, Google Meet та Teams",
        icon: "🔥",
        pricing: "Freemium",
        url: "https://fireflies.ai",
        tags: ["meetings", "transcription", "automation"],
        featured: false
    },
    {
        id: 21,
        name: "Replicate",
        category: "code",
        description: "Платформа для запуску AI моделей в cloud без налаштування інфраструктури",
        icon: "⚙️",
        pricing: "Pay-as-you-go",
        url: "https://replicate.com",
        tags: ["api", "ml", "cloud"],
        featured: false
    },
    {
        id: 22,
        name: "HeyGen",
        category: "video",
        description: "AI відео генератор з реалістичними аватарами для маркетингу та навчання",
        icon: "👤",
        pricing: "Freemium",
        url: "https://heygen.com",
        tags: ["video", "avatars", "marketing"],
        featured: false
    },
    {
        id: 23,
        name: "Rewind AI",
        category: "productivity",
        description: "Записує все що ви робите на Mac і дозволяє шукати з AI",
        icon: "⏮️",
        pricing: "Paid",
        url: "https://rewind.ai",
        tags: ["memory", "search", "productivity"],
        featured: false
    },
    {
        id: 24,
        name: "Luma AI",
        category: "video",
        description: "Створюйте 3D моделі та відео з фотографій використовуючи AI",
        icon: "📸",
        pricing: "Freemium",
        url: "https://lumalabs.ai",
        tags: ["3d", "scanning", "video"],
        featured: false
    }
];

// State
let currentFilter = 'all';
let searchQuery = '';

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderTools();
    setupEventListeners();
    updateToolCount();
});

// Render tools
function renderTools() {
    const toolsGrid = document.getElementById('toolsGrid');
    const filteredTools = filterTools();
    
    if (filteredTools.length === 0) {
        toolsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-secondary);">
                <div style="font-size: 3rem; margin-bottom: 1rem;">🔍</div>
                <h3>Інструменти не знайдено</h3>
                <p>Спробуйте змінити фільтри або пошуковий запит</p>
            </div>
        `;
        return;
    }

    toolsGrid.innerHTML = filteredTools.map((tool, index) => `
        <div class="tool-card" style="animation-delay: ${index * 0.1}s;">
            <div class="tool-header">
                <div>
                    <div class="tool-icon" style="background: linear-gradient(135deg, ${getGradientColors(tool.category)});">
                        ${tool.icon}
                    </div>
                    <h3 class="tool-name">${tool.name}</h3>
                    <span class="tool-category">${getCategoryName(tool.category)}</span>
                </div>
            </div>
            <p class="tool-description">${tool.description}</p>
            <div class="tool-tags">
                ${tool.tags.map(tag => `<span class="tag">#${tag}</span>`).join('')}
            </div>
            <div class="tool-footer">
                <span class="tool-pricing">${tool.pricing}</span>
                <a href="${tool.url}" target="_blank" class="tool-link">
                    Переглянути →
                </a>
            </div>
        </div>
    `).join('');
}

// Filter tools
function filterTools() {
    let filtered = aiTools;
    
    // Category filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(tool => tool.category === currentFilter);
    }
    
    // Search filter
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(tool => 
            tool.name.toLowerCase().includes(query) ||
            tool.description.toLowerCase().includes(query) ||
            tool.tags.some(tag => tag.toLowerCase().includes(query))
        );
    }
    
    return filtered;
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.category;
            renderTools();
        });
    });
    
    // Search input
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function(e) {
        searchQuery = e.target.value;
        renderTools();
    });
    
    // Submit form
    const submitForm = document.getElementById('submitForm');
    submitForm.addEventListener('submit', function(e) {
        e.preventDefault();
        handleSubmit();
    });
}

// Handle form submission
function handleSubmit() {
    alert('Дякуємо за подання! Ми розглянемо ваш інструмент протягом 24 годин.\n\nДля featured listing ($99) будь ласка надішліть оплату на:\n\nPayPal: payments@aitoolkithub.com\nEmail: Вкажіть назву вашого інструменту в темі листа');
    closeSubmitModal();
    document.getElementById('submitForm').reset();
}

// Modal functions
function showSubmitModal() {
    document.getElementById('submitModal').classList.add('active');
}

function closeSubmitModal() {
    document.getElementById('submitModal').classList.remove('active');
}

// Helper functions
function getCategoryName(category) {
    const names = {
        'text': 'Текст',
        'image': 'Зображення',
        'video': 'Відео',
        'code': 'Код',
        'audio': 'Аудіо',
        'productivity': 'Продуктивність'
    };
    return names[category] || category;
}

function getGradientColors(category) {
    const gradients = {
        'text': '#00d9ff, #7c3aed',
        'image': '#ec4899, #f59e0b',
        'video': '#8b5cf6, #3b82f6',
        'code': '#10b981, #059669',
        'audio': '#f43f5e, #ec4899',
        'productivity': '#6366f1, #8b5cf6'
    };
    return gradients[category] || '#00d9ff, #7c3aed';
}

function updateToolCount() {
    document.getElementById('toolCount').textContent = aiTools.length + '+';
}

// Close modal on outside click
window.addEventListener('click', function(e) {
    const modal = document.getElementById('submitModal');
    if (e.target === modal) {
        closeSubmitModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeSubmitModal();
    }
});

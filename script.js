// DOM Elementlerini Seç
const listView = document.getElementById('list-view');
const addView = document.getElementById('add-view');
const cardsContainer = document.getElementById('cards-container');
const emptyState = document.getElementById('empty-state');
const cardCountLabel = document.getElementById('card-count');
const fabBtn = document.getElementById('fab-add');
const inpQ = document.getElementById('inp-q');
const inpA = document.getElementById('inp-a');
const toastEl = document.getElementById('toast');

// Uygulama Başlat
document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
    // İlk açılış kontrolü ve örnek veri yükleme
    checkAndLoadDemoData();
    renderCards();
    setupEventListeners();
}

// --- YENİ EKLENEN FONKSİYON: Örnek Veri Kontrolü ---
function checkAndLoadDemoData() {
    const storedData = localStorage.getItem('proFlashcards');
    
    // Eğer localStorage'da hiç veri yoksa (null ise), örnek kartları ekle
    if (storedData === null) {
        const demoCards = [
            {
                id: 1,
                q: "HTML Nedir?",
                a: "Hyper Text Markup Language. Web sayfalarının iskeletini oluşturan işaretleme dilidir."
            },
            {
                id: 2,
                q: "CSS Flexbox ne işe yarar?",
                a: "Öğeleri tek boyutlu (satır veya sütun) olarak hizalamak ve düzenlemek için kullanılan CSS modülüdür."
            },
            {
                id: 3,
                q: "JavaScript'te 'let' ve 'const' farkı nedir?",
                a: "'let' ile tanımlanan değişkenlerin değeri değişebilir, 'const' sabittir ve değiştirilemez."
            }
        ];
        localStorage.setItem('proFlashcards', JSON.stringify(demoCards));
    }
}

function setupEventListeners() {
    // Görünüm Değiştirme (FAB Butonuna basınca)
    fabBtn.addEventListener('click', () => {
        toggleView(true); // Add moduna geç
    });

    // İptal Butonu
    document.getElementById('btn-cancel').addEventListener('click', () => {
        toggleView(false); // Liste moduna dön
    });

    // Kaydet Butonu
    document.getElementById('btn-save').addEventListener('click', saveCard);
}

// Görünüm Değiştirici
function toggleView(isAdding) {
    if (isAdding) {
        listView.classList.remove('active-view');
        setTimeout(() => addView.classList.add('active-view'), 100); 
        fabBtn.classList.add('hidden');
    } else {
        addView.classList.remove('active-view');
        setTimeout(() => listView.classList.add('active-view'), 100);
        fabBtn.classList.remove('hidden');
        inpQ.value = '';
        inpA.value = '';
    }
}

// Kartları Render Et
function renderCards() {
    const cards = getCards();
    cardsContainer.innerHTML = '';
    
    cardCountLabel.textContent = cards.length;

    if (cards.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }
    
    emptyState.classList.add('hidden');

    cards.forEach((card, index) => {
        const el = document.createElement('div');
        el.className = 'flashcard';
        // Animasyon: Her kart biraz daha geç gelir (0.1s çarpı index)
        el.style.animation = `fadeIn 0.5s ease forwards ${index * 0.1}s`;
        
        el.innerHTML = `
            <div class="card-inner">
                <div class="card-front">
                    <button class="btn-delete" onclick="deleteCard(event, ${card.id})">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                    <h3>${card.q}</h3>
                    <small style="color:var(--text-muted); margin-top:10px; font-size:0.8rem">(Cevap için dokun)</small>
                </div>
                <div class="card-back">
                    <p>${card.a}</p>
                </div>
            </div>
        `;

        el.addEventListener('click', () => {
            el.classList.toggle('flipped');
        });

        cardsContainer.appendChild(el);
    });
}

// Kart Kaydetme
function saveCard() {
    const q = inpQ.value.trim();
    const a = inpA.value.trim();

    if (!q || !a) {
        showToast('Lütfen boş alanları doldur!', true);
        return;
    }

    const cards = getCards();
    const newCard = { id: Date.now(), q, a };
    cards.unshift(newCard); // En başa ekle

    localStorage.setItem('proFlashcards', JSON.stringify(cards));
    
    showToast('Kart başarıyla eklendi');
    renderCards();
    toggleView(false);
}

// Kart Silme
window.deleteCard = function(event, id) {
    event.stopPropagation(); 
    
    if(!confirm('Bu kartı silmek istediğine emin misin?')) return;

    let cards = getCards();
    cards = cards.filter(c => c.id !== id);
    localStorage.setItem('proFlashcards', JSON.stringify(cards));
    
    renderCards();
    showToast('Kart silindi', true);
}

// LocalStorage Helper
function getCards() {
    return JSON.parse(localStorage.getItem('proFlashcards')) || [];
}

// Custom Toast Bildirimi
function showToast(msg, isError = false) {
    toastEl.textContent = msg;
    toastEl.style.background = isError ? '#ef4444' : '#10b981';
    toastEl.classList.add('show');

    setTimeout(() => {
        toastEl.classList.remove('show');
    }, 3000);
}

// CSS Keyframes
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
}`;
document.head.appendChild(styleSheet);
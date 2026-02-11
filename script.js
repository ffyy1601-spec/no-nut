// ==========================================
// DATA SECTION
// ==========================================

const dailyQuotes = [
    { day: 1, text: "Yolculuk binlerce kilometrelik bir adımla başlar.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Napoleon_crossing_the_Alps_David.jpg/640px-Napoleon_crossing_the_Alps_David.jpg", emoji: "😼" },
    { day: 2, text: "Hâlâ buradasın? Şaşırtıcı.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Heracles_Farnese_MAN_Napoli_Inv6001_n01.jpg/480px-Heracles_Farnese_MAN_Napoli_Inv6001_n01.jpg", emoji: "🦍" },
    { day: 3, text: "3 Gün! Bir şeyler değişiyor.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Atlas_Van_der_Lam_Palais_Royal_Amsterdam.jpg/480px-Atlas_Van_der_Lam_Palais_Royal_Amsterdam.jpg", emoji: "🏋️" },
    { day: 4, text: "Dopamin krizi vuruyor mu? Dayan!", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/The_Thinker_Mus%C3%A9e_Rodin.jpg/480px-The_Thinker_Mus%C3%A9e_Rodin.jpg", emoji: "🤔" },
    { day: 5, text: "5. Gün. Artık geri dönmek yok.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c9/Wanderer_above_the_sea_of_fog.jpg/640px-Wanderer_above_the_sea_of_fog.jpg", emoji: "🏔️" },
    { day: 6, text: "Neredeyse bir hafta... Ciddi misin?", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Leonidas_I_of_Sparta.jpg/480px-Leonidas_I_of_Sparta.jpg", emoji: "🛡️" },
    { day: 7, text: "1. HAFTA BİTTİ! 🎉", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/David_Michelangelo_head.jpg/480px-David_Michelangelo_head.jpg", emoji: "👑" },
    { day: 8, text: "Yeni hafta, yeni zorluklar. Hazır mısın?", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Vincent_Willem_van_Gogh_127.jpg/480px-Vincent_Willem_van_Gogh_127.jpg", emoji: "🎨" },
    { day: 9, text: "Enerjin yükseliyor. Hisset.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Zeus_Otricoli_Pio-Clementino_Inv257.jpg/480px-Zeus_Otricoli_Pio-Clementino_Inv257.jpg", emoji: "⚡" },
    { day: 10, text: "Çift hanelere ulaştın! 🚀", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg/640px-Michelangelo_-_Creation_of_Adam_%28cropped%29.jpg", emoji: "🌌" },
    { day: 11, text: "Disiplin. Başka yolu yok.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Mura_della_citt%C3%A0_tra_Porta_Nola_e_Porta_Sarno%2C_Pompeii_%2844284144075%29.jpg/640px-Mura_della_citt%C3%A0_tra_Porta_Nola_e_Porta_Sarno%2C_Pompeii_%2844284144075%29.jpg", emoji: "🧱" },
    { day: 12, text: "Savaşmaya devam et asker.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/US_Navy_040316-N-8209D-092_Builder_Constructionman_Joshua_C._Knight_salutes_the_Ensign_during_morning_colors.jpg/640px-US_Navy_040316-N-8209D-092_Builder_Constructionman_Joshua_C._Knight_salutes_the_Ensign_during_morning_colors.jpg", emoji: "🫡" },
    { day: 13, text: "Şeytan seni dürtüyor ama sen duymuyorsun.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/1853-Gustave_Dore-Inferno-Canto_1.jpg/480px-1853-Gustave_Dore-Inferno-Canto_1.jpg", emoji: "😈" },
    { day: 14, text: "2. HAFTA BİTTİ! Efsanesin.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Pugilist_at_rest_Massimo_Inv1055.jpg/480px-Pugilist_at_rest_Massimo_Inv1055.jpg", emoji: "🥊" },
    { day: 15, text: "Yarı yol! Dağın zirvesi göründü.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Monk_by_the_Sea_by_Caspar_David_Friedrich.jpg/640px-Monk_by_the_Sea_by_Caspar_David_Friedrich.jpg", emoji: "⛰️" },
    { day: 16, text: "Sıradanlar elendi, sen kaldın.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg/640px-The_Last_Supper_-_Leonardo_Da_Vinci_-_High_Resolution_32x16.jpg", emoji: "🍞" },
    { day: 17, text: "Zor gün. Ama sen daha zorsun.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Laoco%C3%B6n_and_His_Sons.jpg/480px-Laoco%C3%B6n_and_His_Sons.jpg", emoji: "🐍" },
    { day: 18, text: "Kontrol sende. Hep sende oldu.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Antinous_Mondragone_Louvre_Ma1205.jpg/480px-Antinous_Mondragone_Louvre_Ma1205.jpg", emoji: "🗿" },
    { day: 19, text: "Aynadaki yüze bak. Değişti.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/480px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg", emoji: "🖼️" },
    { day: 20, text: "20 Gün. Şaka değil.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/1632_Rembrandt_The_Anatomy_Lesson_of_Dr._Nicolaes_Tulp_Mauritshuis.jpg/640px-1632_Rembrandt_The_Anatomy_Lesson_of_Dr._Nicolaes_Tulp_Mauritshuis.jpg", emoji: "🎓" },
    { day: 21, text: "3. HAFTA BİTTİ! Artık özgürsün.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Liberty_Leading_the_People.jpg/640px-Liberty_Leading_the_People.jpg", emoji: "🏳️" },
    { day: 22, text: "Hayat daha net. Renkler daha parlak.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Claude_Monet_1899_Nympheas_aka_Water_Lilies_NG_Londra.jpg/640px-Claude_Monet_1899_Nympheas_aka_Water_Lilies_NG_Londra.jpg", emoji: "🌺" },
    { day: 23, text: "Pes etmek mi? Komik olma.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Socrates.png/480px-Socrates.png", emoji: "🏛️" },
    { day: 24, text: "Son hafta. Dayan.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Katsushika_Hokusai%2C_The_Great_Wave_off_Kanagawa.jpg/640px-Katsushika_Hokusai%2C_The_Great_Wave_off_Kanagawa.jpg", emoji: "🌊" },
    { day: 25, text: "Gerçek güç budur.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Samson_and_the_Lion_MET_DT619.jpg/480px-Samson_and_the_Lion_MET_DT619.jpg", emoji: "🦁" },
    { day: 26, text: "Gurur duy.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Alexander_the_Great_mosaic_%28cropped%29.jpg/640px-Alexander_the_Great_mosaic_%28cropped%29.jpg", emoji: "⚔️" },
    { day: 27, text: "Karakterini inşa ediyorsun.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Giordano_Bruno_Campo_de_Fiori.jpg/480px-Giordano_Bruno_Campo_de_Fiori.jpg", emoji: "🕯️" },
    { day: 28, text: "4. HAFTA BİTTİ! İnanılmaz.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Un_coin_de_table_Fantin_Latour_Orsay.jpg/640px-Un_coin_de_table_Fantin_Latour_Orsay.jpg", emoji: "🍷" },
    { day: 29, text: "Son günün arifesi. Şampiyon.", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Bronze_statue_of_Emperor_Augustus%2C_National_Archaeological_Museum_of_Athens_%2814088921286%29.jpg/480px-Bronze_statue_of_Emperor_Augustus%2C_National_Archaeological_Museum_of_Athens_%2814088921286%29.jpg", emoji: "🤴" },
    { day: 30, text: "ZAFER! EFSANESİN! 🏆", img: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/David_by_Michelangelo_JBU03.jpg/480px-David_by_Michelangelo_JBU03.jpg", emoji: "🌟" }
];

const failureMessages = [
    "Beceriksiz. Kendine verdiğin sözü bile tutamadın.",
    "Yine mi? Cidden mi? Şaka yapıyorsun sanmıştım.",
    "Sıfırlandı. Tıpkı saygınlığın gibi.",
    "Ödül bekliyordun değil mi? Al sana ödül: Koca bir hiç.",
    "Tebrikler, iraden ıslak mendilden daha sağlam değilmiş."
];

const rewards = {
    7: { title: "1. Hafta Rozeti", message: "Çaylaklıktan acemiliğe terfi ettin.", icon: "🥉" },
    14: { title: "2. Hafta Rozeti", message: "İraden çelikleşiyor.", icon: "🥈" },
    21: { title: "3. Hafta Rozeti", message: "Alışkanlık avcısı!", icon: "🥇" },
    28: { title: "4. Hafta Rozeti", message: "Usta seviyesi!", icon: "💎" },
    30: { title: "EFSANEVİ BAŞARI", message: "30 GÜN TAMAMLANDI!", icon: "👑" }
};

// ==========================================
// APP LOGIC
// ==========================================

const gridContainer = document.querySelector('.grid-container');
const actionButtonsEl = document.getElementById('control-panel');
const statusMessageEl = document.getElementById('status-message');
const btnSuccess = document.getElementById('btn-success');
const btnFail = document.getElementById('btn-fail');
const failModal = document.getElementById('fail-modal');
const failMessageEl = document.getElementById('fail-message');
const rewardModal = document.getElementById('reward-modal');
const rewardIconEl = document.getElementById('reward-icon');
const rewardTitleEl = document.getElementById('reward-title');
const rewardMessageEl = document.getElementById('reward-message');

const STATE_KEY = 'nofap_challenge_state';
let state = {
    currentDay: 1,
    lastCheckIn: null,
    startDate: new Date().toDateString()
};

function init() {
    loadState();
    // renderRuler();
    renderGrid();
    checkDailyStatus();
    // updateRuler();
    setupEventListeners();
}

function loadState() {
    const savedState = localStorage.getItem(STATE_KEY);
    if (savedState) {
        state = JSON.parse(savedState);
    }
}

function saveState() {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

function getTodayString() {
    return new Date().toDateString();
}

function checkDailyStatus() {
    const today = getTodayString();
    const isCheckedIn = state.lastCheckIn === today;

    if (isCheckedIn) {
        if (actionButtonsEl) actionButtonsEl.classList.add('hidden');
        if (statusMessageEl) statusMessageEl.classList.add('visible');
    } else {
        if (actionButtonsEl) actionButtonsEl.classList.remove('hidden');
        if (statusMessageEl) statusMessageEl.classList.remove('visible');
    }
}

// Ruler functions removed


function renderGrid() {
    if (!gridContainer) return;
    gridContainer.innerHTML = '';

    dailyQuotes.forEach((quote, index) => {
        const dayNum = quote.day;
        const card = document.createElement('div');
        card.classList.add('grid-card');

        if (dayNum < state.currentDay) {
            // Completed Day
            card.classList.add('unlocked');
            card.innerHTML = `
                <div class="card-inner">
                    <div class="card-front">
                        <!-- Image with Fallback -->
                        <img src="${quote.img}" alt="Day ${dayNum}" class="card-img" onerror="this.onerror=null;this.style.display='none';this.nextElementSibling.style.display='flex'">
                        <div class="card-fallback-emoji" style="display:none; width:100%; height:100%; justify-content:center; align-items:center; font-size:4rem; background:var(--card-bg);">
                            ${quote.emoji}
                        </div>
                        <div class="card-overlay">
                            <span class="day-badge">${dayNum}. GÜN</span>
                            <p class="quote-text-small">"${quote.text}"</p>
                        </div>
                    </div>
                </div>
            `;
        } else if (dayNum === state.currentDay) {
            // Current Active Day
            card.classList.add('current');
            card.innerHTML = `
                <div class="card-inner">
                     <div class="card-front locked-view">
                        <span class="lock-icon">🔒</span>
                        <span class="day-large">${dayNum}</span>
                        <span class="status-text">Bugünün Hedefi</span>
                    </div>
                </div>
            `;
        } else {
            // Future Locked Day
            card.classList.add('locked');
            card.innerHTML = `
                <div class="card-inner">
                    <div class="card-front locked-view">
                        <span class="lock-icon">🔒</span>
                        <span class="day-large">${dayNum}</span>
                    </div>
                </div>
            `;
        }

        gridContainer.appendChild(card);
    });
}

function setupEventListeners() {
    const startBtn = document.getElementById('start-btn');
    const introScreen = document.getElementById('intro-screen');
    const appContainer = document.getElementById('app-container');

    if (startBtn) {
        startBtn.addEventListener('click', () => {
            introScreen.style.opacity = '0';
            setTimeout(() => {
                introScreen.style.display = 'none';
                appContainer.style.display = 'flex';
                renderGrid();
            }, 500);
        });
    }

    if (btnSuccess) btnSuccess.addEventListener('click', handleSuccess);
    if (btnFail) btnFail.addEventListener('click', handleFail);
}

function handleSuccess() {
    const today = getTodayString();

    const currentCard = document.querySelector('.grid-card.current');
    if (currentCard) {
        currentCard.classList.add('unlocking-anim');

        setTimeout(() => {
            currentCard.classList.remove('current', 'unlocking-anim');
            currentCard.classList.add('unlocked');

            const quote = dailyQuotes[state.currentDay - 1];
            currentCard.innerHTML = `
                <div class="card-inner flip-in">
                    <div class="card-front">
                        <img src="${quote.img}" alt="Day ${quote.day}" class="card-img" onerror="this.onerror=null;this.style.display='none';this.nextElementSibling.style.display='flex'">
                        <div class="card-fallback-emoji" style="display:none; width:100%; height:100%; justify-content:center; align-items:center; font-size:4rem; background:var(--card-bg);">
                            ${quote.emoji}
                        </div>
                        <div class="card-overlay">
                            <span class="day-badge">${quote.day}. GÜN</span>
                            <p class="quote-text-small">"${quote.text}"</p>
                        </div>
                    </div>
                </div>
            `;

            triggerConfetti(50);
        }, 600);
    }

    state.lastCheckIn = today;

    if (rewards[state.currentDay]) {
        setTimeout(() => showRewardModal(rewards[state.currentDay]), 1000);
    }

    if (state.currentDay < 30) {
        state.currentDay++;
    }

    saveState();
    checkDailyStatus();

    setTimeout(() => {
        renderGrid();
    }, 2000);
}

function handleFail() {
    const today = getTodayString();

    const randomMsg = failureMessages[Math.floor(Math.random() * failureMessages.length)];
    failMessageEl.textContent = randomMsg;
    failModal.classList.add('visible');

    state.currentDay = 1;
    state.lastCheckIn = today;

    saveState();
}

function showRewardModal(reward) {
    rewardIconEl.textContent = reward.icon;
    rewardTitleEl.textContent = reward.title;
    rewardMessageEl.textContent = reward.message;
    rewardModal.classList.add('visible');
    triggerConfetti(150);
}

function triggerConfetti(count = 100) {
    const canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.zIndex = '9999';
    canvas.style.pointerEvents = 'none';
    document.body.appendChild(canvas);

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];

    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            vx: Math.random() * 2 - 1,
            vy: Math.random() * 3 + 2,
            color: `hsl(${Math.random() * 50 + 40}, 100%, 60%)`,
            size: Math.random() * 5 + 2
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let activeParticles = 0;

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.05; // gravity

            if (p.y < canvas.height) {
                ctx.fillStyle = p.color;
                ctx.fillRect(p.x, p.y, p.size, p.size);
                activeParticles++;
            }
        });

        if (activeParticles > 0) {
            requestAnimationFrame(animate);
        } else {
            document.body.removeChild(canvas);
        }
    }

    animate();
}

window.closeModal = (id) => {
    document.getElementById(id).classList.remove('visible');
    if (id === 'fail-modal') {
        location.reload();
    }
};

init();

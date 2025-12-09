let slideIndex = 0;
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.querySelector(".rotator-dots");
let dots = [];

const homeSection = document.querySelector(".full-rotator") || document.querySelector(".hero");

const ROTATE_INTERVAL = 5000;  
const IDLE_TIMEOUT = 10000;     

let autoRotateTimer = null;
let idleTimer = null;

let userInteracting = false;
let userDownSection = false;

/* Create dots */
if (dotsContainer) {
    slides.forEach((_, i) => {
        const dot = document.createElement("div");
        dot.classList.add("dot");
        if (i === 0) dot.classList.add("active");

        dot.addEventListener("click", () => {
            userInteracting = true;
            stopRotation();
            setActiveSlide(i);
            restartIdleCheck();
        });

        dotsContainer.appendChild(dot);
    });

    dots = dotsContainer.querySelectorAll(".dot");
}

/* Set slide */
function setActiveSlide(i) {
    slideIndex = i;

    slides.forEach((slide, idx) => slide.classList.toggle("active", idx === slideIndex));
    if (dots.length) {
        dots.forEach((dot, idx) => dot.classList.toggle("active", idx === slideIndex));
    }
}

/* Next slide */
function nextSlide() {
    slideIndex = (slideIndex + 1) % slides.length;
    setActiveSlide(slideIndex);
}

/* Start/Stop rotation */
function startRotation() {
    stopRotation();
    autoRotateTimer = setInterval(() => {
        if (!userInteracting && !userDownSection) nextSlide();
    }, ROTATE_INTERVAL);
}

function stopRotation() {
    if (autoRotateTimer) clearInterval(autoRotateTimer);
}

/* Idle timer */
function restartIdleCheck() {
    if (idleTimer) clearTimeout(idleTimer);

    idleTimer = setTimeout(() => {
        userInteracting = false;
        if (!userDownSection) startRotation();
    }, IDLE_TIMEOUT);
}

/* STOP rotation only on REAL interaction (NOT mouse move) */
const interactionEvents = [
    "click",
    "touchstart",
    "touchend",
    "keydown",
    "input",
    "change",
    "mousedown"
];

interactionEvents.forEach(evt => {
    homeSection.addEventListener(evt, () => {
        userInteracting = true;
        stopRotation();
        restartIdleCheck();
    }, { passive: true });
});

/* Scroll behavior */
const observer = new IntersectionObserver((entries) => {
    const entry = entries[0];

    if (!entry.isIntersecting) {
        userDownSection = true;
        stopRotation();
        setActiveSlide(0);
    } else {
        userDownSection = false;
        setActiveSlide(0);
        restartIdleCheck();
    }
}, { threshold: 0.45 });

observer.observe(homeSection);

/* Init */
setActiveSlide(0);
startRotation();



// services section 

const track = document.querySelector(".services-track");
const cards = Array.from(document.querySelectorAll(".service-card"));

let index = 0;
const cardWidth = cards[0].offsetWidth + 30; // card + gap

// Clone first 3 cards and append for infinite loop
for (let i = 0; i < 3; i++) {
    track.appendChild(cards[i].cloneNode(true));
}

function moveSlider() {
    index++;
    track.style.transform = `translateX(-${index * cardWidth}px)`;

    // If reached end, reset instantly (no flicker)
    if (index >= cards.length) {
        setTimeout(() => {
            track.style.transition = "none";
            track.style.transform = "translateX(0px)";
            index = 0;

            // Re-enable transition
            setTimeout(() => {
                track.style.transition = "transform 0.5s ease-in-out";
            }, 20);
        }, 500);
    }
}

setInterval(moveSlider, 2500);

// Language translations object
const translations = {
    en: {
        heroTitle: "Connecting Villages to Verified Repairs",
        getStarted: "Get Started",
        selectLocation: "Select Your Location",
        selectService: "Select service",
        mechanic: "Mechanic",
        plumber: "Plumber",
        electrician: "Electrician",
        otherService: "Other Service",
        languageOptions: "Language options",
        ratingSystem: "Rating system",
        ctaTitle: "Are you a mechanic<br>or service provider?",
        joinNow: "Join Now"
    },
    hi: {
        heroTitle: "गांवों को सत्यापित मरम्मत से जोड़ना",
        getStarted: "शुरू करें",
        selectLocation: "अपना स्थान चुनें",
        selectService: "सेवा चुनें",
        mechanic: "मैकेनिक",
        plumber: "प्लंबर",
        electrician: "इलेक्ट्रीशियन",
        otherService: "अन्य सेवा",
        languageOptions: "भाषा विकल्प",
        ratingSystem: "रेटिंग प्रणाली",
        ctaTitle: "क्या आप एक मैकेनिक<br>या सेवा प्रदाता हैं?",
        joinNow: "अभी जुड़ें"
    },
    mr: {
        heroTitle: "खेड्यांना सत्यापित दुरुस्तीशी जोडणे",
        getStarted: "सुरू करा",
        selectLocation: "तुमचे स्थान निवडा",
        selectService: "सेवा निवडा",
        mechanic: "मेकॅनिक",
        plumber: "प्लंबर",
        electrician: "इलेक्ट्रिशियन",
        otherService: "इतर सेवा",
        languageOptions: "भाषा पर्याय",
        ratingSystem: "रेटिंग प्रणाली",
        ctaTitle: "तुम्ही एक मेकॅनिक<br>किंवा सेवा प्रदाता आहात का?",
        joinNow: "आता सामील व्हा"
    },
    gu: {
        heroTitle: "ગામોને ચકાસાયેલ સમારકામ સાથે જોડવું",
        getStarted: "શરૂ કરો",
        selectLocation: "તમારું સ્થાન પસંદ કરો",
        selectService: "સેવા પસંદ કરો",
        mechanic: "મિકેનિક",
        plumber: "પ્લમ્બર",
        electrician: "ઇલેક્ટ્રીશિયન",
        otherService: "અન્ય સેવા",
        languageOptions: "ભાષા વિકલ્પો",
        ratingSystem: "રેટિંગ સિસ્ટમ",
        ctaTitle: "શું તમે મિકેનિક<br>અથવા સેવા પ્રદાતા છો?",
        joinNow: "હમણાં જોડાઓ"
    },
    pa: {
        heroTitle: "ਪਿੰਡਾਂ ਨੂੰ ਪ੍ਰਮਾਣਿਤ ਮੁਰੰਮਤ ਨਾਲ ਜੋੜਨਾ",
        getStarted: "ਸ਼ੁਰੂ ਕਰੋ",
        selectLocation: "ਆਪਣਾ ਸਥਾਨ ਚੁਣੋ",
        selectService: "ਸੇਵਾ ਚੁਣੋ",
        mechanic: "ਮਕੈਨਿਕ",
        plumber: "ਪਲੰਬਰ",
        electrician: "ਇਲੈਕਟ੍ਰੀਸ਼ੀਅਨ",
        otherService: "ਹੋਰ ਸੇਵਾ",
        languageOptions: "ਭਾਸ਼ਾ ਵਿਕਲਪ",
        ratingSystem: "ਰੇਟਿੰਗ ਸਿਸਟਮ",
        ctaTitle: "ਕੀ ਤੁਸੀਂ ਇੱਕ ਮਕੈਨਿਕ<br>ਜਾਂ ਸੇਵਾ ਪ੍ਰਦਾਤਾ ਹੋ?",
        joinNow: "ਹੁਣੇ ਸ਼ਾਮਲ ਹੋਵੋ"
    },
    bn: {
        heroTitle: "গ্রামগুলিকে যাচাইকৃত মেরামতের সাথে সংযুক্ত করা",
        getStarted: "শুরু করুন",
        selectLocation: "আপনার অবস্থান নির্বাচন করুন",
        selectService: "সেবা নির্বাচন করুন",
        mechanic: "মেকানিক",
        plumber: "প্লাম্বার",
        electrician: "ইলেকট্রিশিয়ান",
        otherService: "অন্যান্য সেবা",
        languageOptions: "ভাষা বিকল্প",
        ratingSystem: "রেটিং সিস্টেম",
        ctaTitle: "আপনি কি একজন মেকানিক<br>বা সেবা প্রদানকারী?",
        joinNow: "এখনই যোগ দিন"
    },
    ta: {
        heroTitle: "கிராமங்களை சரிபார்க்கப்பட்ட பழுதுபார்ப்புடன் இணைத்தல்",
        getStarted: "தொடங்குங்கள்",
        selectLocation: "உங்கள் இடத்தைத் தேர்ந்தெடுக்கவும்",
        selectService: "சேவையைத் தேர்ந்தெடுக்கவும்",
        mechanic: "மெக்கானிக்",
        plumber: "பிளம்பர்",
        electrician: "எலக்ட்ரீஷியன்",
        otherService: "மற்ற சேவை",
        languageOptions: "மொழி விருப்பங்கள்",
        ratingSystem: "மதிப்பீட்டு முறை",
        ctaTitle: "நீங்கள் ஒரு மெக்கானிக்<br>அல்லது சேவை வழங்குநரா?",
        joinNow: "இப்போது சேரவும்"
    },
    te: {
        heroTitle: "గ్రామాలను ధృవీకరించబడిన మరమ్మతులతో కనెక్ట్ చేయడం",
        getStarted: "ప్రారంభించండి",
        selectLocation: "మీ స్థానాన్ని ఎంచుకోండి",
        selectService: "సేవను ఎంచుకోండి",
        mechanic: "మెకానిక్",
        plumber: "ప్లంబర్",
        electrician: "ఎలక్ట్రీషియన్",
        otherService: "ఇతర సేవ",
        languageOptions: "భాషా ఎంపికలు",
        ratingSystem: "రేటింగ్ వ్యవస్థ",
        ctaTitle: "మీరు ఒక మెకానిక్<br>లేదా సేవా ప్రదాత?",
        joinNow: "ఇప్పుడే చేరండి"
    }
};

// Current language
let currentLang = 'hi';

// Toggle dropdown
function toggleLanguageDropdown() {
    const dropdown = document.getElementById('languageDropdown');
    const display = document.querySelector('.language-display');
    
    dropdown.classList.toggle('show');
    display.classList.toggle('active');
}

// Change language
function changeLanguage(langCode, langName, flag) {
    currentLang = langCode;
    
    // Update selected language display
    document.getElementById('selectedLanguage').textContent = langName;
    
    // Update selected state in dropdown
    const options = document.querySelectorAll('.language-option');
    options.forEach(option => option.classList.remove('selected'));
    event.target.closest('.language-option').classList.add('selected');
    
    // Close dropdown
    document.getElementById('languageDropdown').classList.remove('show');
    document.querySelector('.language-display').classList.remove('active');
    
    // Apply translations
    applyTranslations(langCode);
    
    // Save to localStorage
    localStorage.setItem('selectedLanguage', langCode);
}

// Apply translations to the page
function applyTranslations(langCode) {
    const trans = translations[langCode];
    
    // Update all text elements with data-translate attribute
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        if (trans[key]) {
            element.innerHTML = trans[key];
        }
    });
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const selector = document.querySelector('.language-selector');
    if (selector && !selector.contains(event.target)) {
        document.getElementById('languageDropdown').classList.remove('show');
        document.querySelector('.language-display').classList.remove('active');
    }
});

// Load saved language on page load
window.addEventListener('DOMContentLoaded', function() {
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang && translations[savedLang]) {
        applyTranslations(savedLang);
    }
});



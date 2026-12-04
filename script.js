// ==========================================
// 1. إعدادات الواتساب (بدّل هذا الرقم برقمك)
// ==========================================
const WHATSAPP_NUMBER = "212600000000"; // اكتب رقمك بصيغة 2126XXXXXXXX بدون + أو 00

// ==========================================
// 2. قائمة الحلويات المغربية (10 أصناف فاخرة)
// ==========================================
const products = [
  {
    id: 1,
    category: "almond",
    basePriceMAD: 150,
    img: "https://cdn.eremnews.io/media/65dd57c2-eee2-4c32-ad0a-65057afe302a.webp",
    name: { en: "Kaab El Ghazal Royal", fr: "Cornes de Gazelle Royales", ar: "كعب الغزال الملكي" },
    badge: { en: "Best Seller", fr: "Meilleure Vente", ar: "الأكثر مبيعاً" },
    desc: {
      en: "Crescent pastries filled with scented Beldi almond paste, cinnamon, and orange blossom.",
      fr: "Pâtisseries en croissant fourrées à la pâte d'amandes Beldi, cannelle et fleur d'oranger.",
      ar: "حلوى الهلال المغربية بحشوة اللوز البلدي الفاخر، القرفة، وماء الزهر المقطر."
    }
  },
  {
    id: 2,
    category: "honey",
    basePriceMAD: 160,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEXZ2VjZRzUIbcc2BocszpJPFGPlzVD8Kkzfqm9n2snpIosgJLG7hoUjo&s=10",
    name: { en: "Briouates aux Amandes & Miel", fr: "Briouates Amandes & Miel", ar: "بريوات باللوز والعسل الحر" },
    badge: { en: "Chef's Choice", fr: "Choix du Chef", ar: "اختيار الشيف" },
    desc: {
      en: "Crispy golden warqa triangles stuffed with roasted almonds and dipped in pure Atlas honey.",
      fr: "Triangles croustillants farcis aux amandes grillées et enrobés de miel pur de l'Atlas.",
      ar: "مثلثات مقرمشة محشوة بعقدة اللوز المحمر ومغموسة في عسل الأطلس الطبيعي."
    }
  },
  {
    id: 3,
    category: "almond",
    basePriceMAD: 130,
    img: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhtFPpw1YOcVYY0kCbIVYaTbrTKtyZbalTCdQkI-YWaX0oRusCkdmbtJMtLVSo17zqUJ3WSWYa7b_4EtruNsy8g3GhWHWoKnVsrsOvcmFp-nooUxHm8SBYnOElMmjmUPikt2yRRYd722x318rk7cIVTP6DxsSpTlBfSrsmVsi-bKphCidOlYnG9grfOVxs/s720/%D8%B7%D8%B1%D9%8A%D9%82%D8%A9%20%D9%88%20%D9%85%D9%82%D8%A7%D8%AF%D9%8A%D8%B1%20%D8%AA%D8%AD%D8%B6%D9%8A%D8%B1%20%D8%BA%D8%B1%D9%8A%D8%A8%D8%A9%20%D8%A8%D8%A7%D9%84%D9%84%D9%88%D8%B2%20%D9%88%D8%A7%D9%84%D8%AF%D9%82%D9%8A%D9%82%20%D8%A7%D9%84%D9%85%D8%AD%D9%85%D8%B5.jpg",
    name: { en: "Ghriba Bahla Sésame", fr: "Ghriba Bahla au Sésame", ar: "غريبة البهلة بالزنجلان واللوز" },
    badge: { en: "Traditional", fr: "Traditionnel", ar: "أصيل" },
    desc: {
      en: "Melt-in-your-mouth Moroccan shortbread studded with toasted sesame and crushed almonds.",
      fr: "Sablé marocain fondant parsemé de graines de sésame grillées et d'amandes concassées.",
      ar: "غريبة مغربية هشة تذوب في الفم غنية بالزنجلان المحمص واللوز المهرمش."
    }
  },
  {
    id: 4,
    category: "honey",
    basePriceMAD: 140,
    img: "https://m.lalaplus.ma/content/uploads/2017/05/ob_e5788f_chebakia1-1.jpg",
    name: { en: "Chebakia Fleurs de Rose", fr: "Chebakia aux Pétales de Rose", ar: "شباكية ملكية ببتلات الورد" },
    badge: { en: "Signature", fr: "Signature", ar: "توقيع الدار" },
    desc: {
      en: "Hand-folded sesame and anise pastries glazed with warm blossom honey and dried rosebuds.",
      fr: "Pâtisseries tressées au sésame et anis glacées au miel chaud et boutons de rose.",
      ar: "شباكية مشبكة باليد بالزنجلان والنافع، معسلة ومزينة ببتلات الورد البلدي."
    }
  },
  {
    id: 5,
    category: "gift",
    basePriceMAD: 120,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkqlnilqdDERXk4E1hgGT0jxF7IeMgPMiIt4bcuRX21WS7-AxmBb9_hFk&s=10",
    name: { en: "Coffret Impérial Casablanca", fr: "Coffret Impérial Casablanca", ar: "علبة الدار البيضاء الإمبراطورية" },
    badge: { en: "Luxury Box", fr: "Coffret Luxe", ar: "علبة فاخرة" },
    desc: {
      en: "Assortment of 42 royal pastries presented in an embossed crimson and gold keepsake box.",
      fr: "Assortiment de 42 pâtisseries royales dans un coffret prestige bordeaux et or.",
      ar: "تشكيلة من 42 قطعة من أرقى الحلويات المغربية في علبة ملكية ذهبية."
    }
  },
  {
    id: 6,
    category: "almond",
    basePriceMAD: 100,
    img: "https://i.ytimg.com/vi/gKpq4NdcwU8/sddefault.jpg",
    name: { en: "Fekkas Royale Pistache", fr: "Fekkas Royal aux Pistaches", ar: "فقاص ملكي بالفستق واللوز" },
    badge: { en: "Crunchy", fr: "Croustillant", ar: "مقرمش" },
    desc: {
      en: "Twice-baked artisanal biscuits enriched with whole pistachios, almonds, and rosewater.",
      fr: "Biscuits artisanaux dorés aux pistaches entières, amandes et eau de rose.",
      ar: "فقاص مغربي محمر بعناية بحبات الفستق الكاملة واللوز وماء الورد."
    }
  },
  {
    id: 7,
    category: "almond",
    basePriceMAD: 190,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIGyLGvrtSGuSDqk7kj0CPCyqvb6qKbxf4DkofwsAqLs3ZDSq5CoD71k8W&s=10",
    name: { en: "Mhanncha aux Amandes", fr: "M'hanncha aux Amandes", ar: "محنشة ملكية باللوز" },
    badge: { en: "Royal", fr: "Royal", ar: "ملكي" },
    desc: {
      en: "Coiled crisp pastry filled with fragrant almond paste, mastic gum, and toasted almond flakes.",
      fr: "Spirale croustillante fourrée à la pâte d'amandes parfumée et amandes effilées.",
      ar: "محنشة مقرمشة محشوة بعقدة اللوز والمسكة الحرة ومزينة برقائق اللوز المحمر."
    }
  },
  {
    id: 8,
    category: "almond",
    basePriceMAD: 175,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlbpaLAUPcYwCbBMkx8mcaQbqUt4W0s9P-Crm561rypWkoZDJk-ssFgtfy&s=10",
    name: { en: "Ghriba Mlouwza Citron", fr: "Ghriba M'louwza Citron", ar: "غريبة بنكهة الحامض" },
    badge: { en: "Soft & Tender", fr: "Fondant", ar: "معلكة" },
    desc: {
      en: "Soft almond macaroons delicately scented with fresh lemon zest and dusted with powdered sugar.",
      fr: "Macarons moelleux aux amandes parfumés au zeste de citron frais et sucre glace.",
      ar: "حلوى المعلكة باللوز البلدي وقشور الحامض الطري والسكر الصقيل."
    }
  },
  {
    id: 9,
    category: "honey",
    basePriceMAD: 155,
    img: "https://kitchen.sayidaty.net/uploads/small/4e/4e56f5f9dbd6f435a0ab47cd38b63d34_w360_h360.jpg",
    name: { en: "Sellou Royal aux Noix", fr: "Sellou Royal aux Fruits Secs", ar: "سفوف / سلو ملكي بالمكسرات" },
    badge: { en: "Healthy & Rich", fr: "Authentique", ar: "غني ومغذي" },
    desc: {
      en: "Traditional roasted flour blend enriched with almonds, walnuts, sesame, and pure honey.",
      fr: "Mélange traditionnel grillé riche en amandes, noix, sésame et miel pur.",
      ar: "سلو مغربي أصيل محضر باللوز، الجوز، الزنجلان، والعسل الطبيعي."
    }
  },
  {
    id: 10,
    category: "gift",
    basePriceMAD: 250,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1LYqfHxAEg5lqMhsWhMyVXAErIaHwJjsvDijxx15uDsbKUiDJbY9J6PE&s=10",
    name: { en: "Coffret Prestige Dattes Majhoul", fr: "Coffret Dattes Majhoul Farcies", ar: "علبة تمور المجهول المحشوة" },
    badge: { en: "VIP Gift", fr: "Cadeau VIP", ar: "هدية فاخرة" },
    desc: {
      en: "Stuffed Royal Majhoul dates filled with pistachio marzipan, walnuts, and caramelized almonds.",
      fr: "Dattes Majhoul royales farcies à la pâte de pistache, noix et amandes caramélisées.",
      ar: "تمور المجهول الملكية محشوة بعقدة الفستق، الجوز، واللوز المكرمل."
    }
  }
];

// ==========================================
// 3. قاموس الترجمة (EN / FR / AR)
// ==========================================
const translations = {
  en: {
    navHome: "Home",
    navSweets: "Our Sweets",
    navAbout: "About Us",
    navServices: "Our Services",
    navContact: "Contact",
    heroCta: "Discover Our Sweets",
    trustQuality: "Premium Quality",
    trustDelivery: "Fast Delivery",
    trustPayment: "Secure Payment",
    trustLove: "Made with Love",
    sweetsKicker: "Royal Moroccan Patisserie",
    sweetsTitle: "Our Signature Sweets",
    sweetsDesc: "Handcrafted daily in Casablanca using pure almond paste, organic honey, orange blossom water, and roasted sesame.",
    catAll: "All Sweets",
    catAlmond: "Almond Delights",
    catHoney: "Honey & Sesame",
    catGift: "Royal Gift Boxes",
    aboutBadge: "Artisanal Heritage",
    aboutKicker: "Our Heritage",
    aboutTitle: "Where Tradition Meets Royal Elegance",
    aboutP1: "At CASA_MAGIC, every pastry tells a story of Moroccan hospitality. Born in the heart of Casablanca, our master pastry chefs combine ancestral recipes with refined presentation.",
    aboutP2: "We select only Beldi almonds, pure Atlas blossom honey, Damascus rose petals, and cold-pressed argan oil to deliver an unforgettable sensory experience.",
    statRecipes: "Authentic Recipes",
    statClients: "Happy Clients",
    statDelivery: "Fresh Delivery",
    servicesKicker: "Bespoke Experiences",
    servicesTitle: "Our Royal Services",
    srv1Title: "Weddings & Celebrations",
    srv1Desc: "Custom-designed silver and gold platters for Moroccan weddings, engagements, and family milestones.",
    srv2Title: "Luxury Corporate Gifting",
    srv2Desc: "Personalized velvet and gold-embossed gift boxes for Ramadan, Eid, and prestigious corporate events.",
    srv3Title: "Express Worldwide Shipping",
    srv3Desc: "Sealed freshness packaging delivered across Morocco within 24 hours and internationally in 72 hours.",
    contactKicker: "Get In Touch",
    contactTitle: "Order Custom Platters",
    contactDesc: "Planning an event or craving a custom selection? Send us your request via WhatsApp and our concierge will assist you immediately.",
    formTitle: "Send a Sweet Inquiry",
    phName: "Full Name",
    phPhone: "Phone / WhatsApp Number",
    phMsg: "Tell us about your desired sweets or quantity...",
    btnSendWa: "Send via WhatsApp",
    cartTitle: "Your Royal Basket",
    phAddress: "Your City & Delivery Address...",
    totalLabel: "Total Amount",
    btnCheckout: "Order on WhatsApp",
    phSearch: "Search Kaab El Ghazal, Briouates, Gift Boxes...",
    addBtn: "Add",
    emptyCart: "Your royal basket is currently empty.",
    box500: "500g Box",
    box1kg: "1 Kg Royal Box",
    box2kg: "2 Kg Celebration Platter"
  },
  fr: {
    navHome: "Accueil",
    navSweets: "Nos Douceurs",
    navAbout: "À Propos",
    navServices: "Nos Services",
    navContact: "Contact",
    heroCta: "Découvrir Nos Douceurs",
    trustQuality: "Qualité Premium",
    trustDelivery: "Livraison Rapide",
    trustPayment: "Paiement Sécurisé",
    trustLove: "Fait avec Amour",
    sweetsKicker: "Pâtisserie Royale Marocaine",
    sweetsTitle: "Nos Douceurs Signatures",
    sweetsDesc: "Préparées chaque jour à Casablanca avec de la pâte d'amandes pure, du miel bio, de l'eau de fleur d'oranger et du sésame grillé.",
    catAll: "Toutes les Douceurs",
    catAlmond: "Délices aux Amandes",
    catHoney: "Miel & Sésame",
    catGift: "Coffrets Cadeaux",
    aboutBadge: "Héritage Artisanal",
    aboutKicker: "Notre Héritage",
    aboutTitle: "Là où la Tradition Rencontre l'Élégance Royale",
    aboutP1: "Chez CASA_MAGIC, chaque pâtisserie raconte une histoire d'hospitalité marocaine. Nés au cœur de Casablanca, nos maîtres pâtissiers allient recettes ancestrales et présentation raffinée.",
    aboutP2: "Nous sélectionnons uniquement des amandes Beldi, du miel pur de l'Atlas, des pétales de rose de Damas et de l'huile d'argan.",
    statRecipes: "Recettes Authentiques",
    statClients: "Clients Satisfaits",
    statDelivery: "Livraison Fraîche",
    servicesKicker: "Expériences Sur-Mesure",
    servicesTitle: "Nos Services Royaux",
    srv1Title: "Mariages & Célébrations",
    srv1Desc: "Plateaux argentés et dorés sur-mesure pour mariages marocains, fiançailles et fêtes familiales.",
    srv2Title: "Cadeaux d'Entreprise Luxe",
    srv2Desc: "Coffrets personnalisés en velours et dorure pour Ramadan, l'Aïd et vos événements professionnels.",
    srv3Title: "Livraison Express Mondiale",
    srv3Desc: "Emballage fraîcheur scellé livré partout au Maroc en 24h et à l'international en 72h.",
    contactKicker: "Contactez-Nous",
    contactTitle: "Commander un Plateau Sur-Mesure",
    contactDesc: "Vous organisez un événement ? Envoyez-nous votre demande via WhatsApp et notre conciergerie vous répondra immédiatement.",
    formTitle: "Envoyer une Demande",
    phName: "Nom Complet",
    phPhone: "Téléphone / WhatsApp",
    phMsg: "Précisez les douceurs souhaitées ou la quantité...",
    btnSendWa: "Envoyer sur WhatsApp",
    cartTitle: "Votre Panier Royal",
    phAddress: "Votre Ville et Adresse de livraison...",
    totalLabel: "Montant Total",
    btnCheckout: "Commander sur WhatsApp",
    phSearch: "Rechercher Cornes de Gazelle, Briouates...",
    addBtn: "Ajouter",
    emptyCart: "Votre panier royal est actuellement vide.",
    box500: "Boîte 500g",
    box1kg: "Boîte Royale 1 Kg",
    box2kg: "Plateau Fête 2 Kg"
  },
  ar: {
    navHome: "الرئيسية",
    navSweets: "حلوياتنا",
    navAbout: "من نحن",
    navServices: "خدماتنا",
    navContact: "تواصل معنا",
    heroCta: "اكتشف حلوياتنا",
    trustQuality: "جودة ملكية عالية",
    trustDelivery: "توصيل سريع",
    trustPayment: "دفع آمن",
    trustLove: "صُنع بكل حب",
    sweetsKicker: "حلويات مغربية ملكية",
    sweetsTitle: "تشكيلة حلوياتنا الفاخرة",
    sweetsDesc: "تُحضّر يومياً في الدار البيضاء بأجود أنواع اللوز البلدي، العسل الحر، ماء الزهر المقطر، والزنجلان المحمص.",
    catAll: "جميع الحلويات",
    catAlmond: "حلويات اللوز",
    catHoney: "العسل والزنجلان",
    catGift: "علب الهدايا الملكية",
    aboutBadge: "تراث أصيل 100%",
    aboutKicker: "تراثنا العريق",
    aboutTitle: "حيث تلتقي الأصالة بالأناقة الملكية",
    aboutP1: "في CASA_MAGIC، كل قطعة حلوى تروي قصة الكرم المغربي الأصيل. من قلب الدار البيضاء، يجمع أمهر الحرفيين بين الوصفات العريقة والتقديم العصري الراقي.",
    aboutP2: "نختار بعناية اللوز البلدي، عسل الأطلس الصافي، بتلات الورد الدمشقي، وزيت الأركان لنقدم لكم تجربة لا تُنسى.",
    statRecipes: "وصفة أصيلة",
    statClients: "زبون سعيد",
    statDelivery: "توصيل طازج",
    servicesKicker: "تجارب مصممة خصيصاً لكم",
    servicesTitle: "خدماتنا الملكية",
    srv1Title: "الأعراس والمناسبات",
    srv1Desc: "تشكيلات وصواني فضية وذهبية مصممة خصيصاً للأعراس المغربية، الخطوبة، والمناسبات العائلية.",
    srv2Title: "هدايا الشركات الفاخرة",
    srv2Desc: "علب هدايا مخملية ومذهبة مخصصة لشهر رمضان، الأعياد، ومناسبات الشركات الراقية.",
    srv3Title: "شحن سريع لجميع المدن والدول",
    srv3Desc: "تغليف محكم يحافظ على الطراوة مع توصيل داخل المغرب خلال 24 ساعة ودولياً خلال 72 ساعة.",
    contactKicker: "تواصل معنا",
    contactTitle: "اطلب تشكيلة خاصة لمناسبتك",
    contactDesc: "هل تخطط لمناسبة أو ترغب في تشكيلة مخصصة؟ أرسل طلبك عبر الواتساب وسيتواصل معك فريقنا فوراً.",
    formTitle: "أرسل استفسارك عبر الواتساب",
    phName: "الاسم الكامل",
    phPhone: "رقم الهاتف / الواتساب",
    phMsg: "اكتب تفاصيل الحلويات أو الكمية المطلوبة...",
    btnSendWa: "إرسال عبر الواتساب",
    cartTitle: "سلتك الملكية",
    phAddress: "المدينة وعنوان التوصيل...",
    totalLabel: "المجموع الإجمالي",
    btnCheckout: "إتمام الطلب عبر الواتساب",
    phSearch: "ابحث عن كعب الغزال، بريوات، علب هدايا...",
    addBtn: "أضف",
    emptyCart: "سلتك الملكية فارغة حالياً.",
    box500: "علبة 500 غرام",
    box1kg: "علبة ملكية 1 كيلوغرام",
    box2kg: "صينية مناسبات 2 كيلوغرام"
  }
};

// ==========================================
// 4. الحالة والمتغيرات الأساسية
// ==========================================
let currentLang = "en";
let currency = "MAD";
const exchangeRate = 0.1;
let cart = [];
let currentCategory = "all";

const productsGrid = document.getElementById("productsGrid");
const cartCount = document.getElementById("cartCount");
const cartItemsContainer = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const searchModal = document.getElementById("searchModal");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const toastEl = document.getElementById("toast");

// ==========================================
// 5. وظائف اللغة والتنسيق
// ==========================================
function applyLanguage(lang) {
  currentLang = lang;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";

  const dict = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.placeholder = dict[key];
  });

  renderProducts();
  updateCartUI();
}

function formatPrice(madAmount) {
  if (currency === "MAD") {
    return `${madAmount} MAD`;
  }
  return `$${(madAmount * exchangeRate).toFixed(2)}`;
}

// ==========================================
// 6. عرض المنتجات والسلة
// ==========================================
function renderProducts() {
  const dict = translations[currentLang];
  const filtered = currentCategory === "all"
    ? products
    : products.filter(p => p.category === currentCategory);

  productsGrid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-img-wrap">
        <span class="product-badge">${product.badge[currentLang]}</span>
        <img src="${product.img}" alt="${product.name[currentLang]}" loading="lazy">
      </div>
      <div class="product-body">
        <h3 class="product-title">${product.name[currentLang]}</h3>
        <p class="product-desc">${product.desc[currentLang]}</p>
        <select class="weight-select" id="weight-${product.id}" onchange="updateCardPrice(${product.id})">
          <option value="0.5">${dict.box500}</option>
          <option value="1" selected>${dict.box1kg}</option>
          <option value="2">${dict.box2kg}</option>
        </select>
        <div class="product-footer">
          <span class="product-price" id="price-${product.id}">${formatPrice(product.basePriceMAD)}</span>
          <button class="add-btn" onclick="addToCart(${product.id})">
            <i class="fa-solid fa-bag-shopping"></i> ${dict.addBtn}
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

window.updateCardPrice = function(id) {
  const product = products.find(p => p.id === id);
  const multiplier = parseFloat(document.getElementById(`weight-${id}`).value);
  const finalPrice = Math.round(product.basePriceMAD * multiplier);
  document.getElementById(`price-${id}`).textContent = formatPrice(finalPrice);
};

window.addToCart = function(id) {
  const product = products.find(p => p.id === id);
  const weightSelect = document.getElementById(`weight-${id}`);
  const multiplier = weightSelect ? parseFloat(weightSelect.value) : 1;
  const weightLabel = multiplier === 0.5 ? "500g" : multiplier === 1 ? "1 Kg" : "2 Kg";
  const unitPriceMAD = Math.round(product.basePriceMAD * multiplier);
  const key = `${id}-${weightLabel}`;

  const existing = cart.find(item => item.key === key);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key,
      id: product.id,
      nameObj: product.name,
      weight: weightLabel,
      unitPriceMAD,
      img: product.img,
      qty: 1
    });
  }

  updateCartUI();
  const msg = currentLang === "ar"
    ? `تمت إضافة ${product.name.ar} (${weightLabel}) إلى السلة`
    : `Added ${product.name[currentLang]} (${weightLabel})`;
  showToast(msg);
};

function updateCartUI() {
  const dict = translations[currentLang];
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCount.textContent = totalItems;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p style="text-align:center;color:var(--text-muted);margin-top:40px;">${dict.emptyCart}</p>`;
    cartTotalEl.textContent = formatPrice(0);
    return;
  }

  let totalMAD = 0;
  cartItemsContainer.innerHTML = cart.map(item => {
    totalMAD += item.unitPriceMAD * item.qty;
    return `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.nameObj[currentLang]}">
        <div class="cart-item-info">
          <h4>${item.nameObj[currentLang]}</h4>
          <span>${item.weight} • ${formatPrice(item.unitPriceMAD)}</span>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQty('${item.key}', -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeQty('${item.key}', 1)">+</button>
          </div>
        </div>
        <button class="icon-btn" onclick="removeItem('${item.key}')"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;
  }).join("");

  cartTotalEl.textContent = formatPrice(totalMAD);
}

window.changeQty = function(key, delta) {
  const item = cart.find(i => i.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.key !== key);
  }
  updateCartUI();
};

window.removeItem = function(key) {
  cart = cart.filter(i => i.key !== key);
  updateCartUI();
};

// ==========================================
// 7. الربط المباشر مع الواتساب (الطلبات + الاستفسارات)
// ==========================================
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast(currentLang === "ar" ? "المرجو إضافة حلويات للسلة أولاً!" : "Your basket is empty!");
    return;
  }

  const address = document.getElementById("checkoutAddress").value.trim() || "Not specified";
  let totalMAD = 0;
  let itemsLines = "";

  cart.forEach((item, index) => {
    const subTotal = item.unitPriceMAD * item.qty;
    totalMAD += subTotal;
    itemsLines += `${index + 1}. *${item.nameObj.ar}* (${item.nameObj.en})\n   - الكمية / Qty: ${item.qty} × ${item.weight}\n   - الثمن: ${formatPrice(subTotal)}\n`;
  });

  const message =
    `👑 *طلب جديد من متجر CASA_MAGIC* 👑\n` +
    `--------------------------\n` +
    `${itemsLines}` +
    `--------------------------\n` +
    `💰 *المجموع الإجمالي:* ${formatPrice(totalMAD)}\n` +
    `📍 *العنوان:* ${address}\n\n` +
    `شكراً لتواصلكم مع CASA_MAGIC!`;

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, "_blank");
});

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const occasion = document.getElementById("custOccasion").value;
  const msg = document.getElementById("custMsg").value.trim();

  const waText =
    `✨ *استفسار / طلب خاص — CASA_MAGIC* ✨\n` +
    `👤 *الاسم:* ${name}\n` +
    `📞 *الهاتف:* ${phone}\n` +
    `🎉 *المناسبة:* ${occasion}\n` +
    `📝 *التفاصيل:* ${msg}`;

  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
  window.open(waUrl, "_blank");
  e.target.reset();
});

document.getElementById("footerWaLink").addEventListener("click", (e) => {
  e.preventDefault();
  window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank");
});

// ==========================================
// 8. الأحداث والتنقل
// ==========================================
document.getElementById("langSelect").addEventListener("change", (e) => {
  applyLanguage(e.target.value);
});

document.getElementById("currencyToggle").addEventListener("click", (e) => {
  currency = currency === "MAD" ? "USD" : "MAD";
  e.target.textContent = currency;
  renderProducts();
  updateCartUI();
});

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    renderProducts();
  });
});

document.getElementById("cartOpenBtn").addEventListener("click", () => {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
});

function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
}

document.getElementById("cartCloseBtn").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

document.getElementById("searchOpenBtn").addEventListener("click", () => {
  searchModal.classList.add("open");
  searchInput.focus();
  renderSearchResults("");
});

document.getElementById("searchCloseBtn").addEventListener("click", () => {
  searchModal.classList.remove("open");
});

searchInput.addEventListener("input", (e) => {
  renderSearchResults(e.target.value.toLowerCase());
});

function renderSearchResults(query) {
  const matches = products.filter(p =>
    p.name.en.toLowerCase().includes(query) ||
    p.name.fr.toLowerCase().includes(query) ||
    p.name.ar.includes(query)
  );
  searchResults.innerHTML = matches.map(p => `
    <div class="search-result-item" onclick="addToCart(${p.id}); searchModal.classList.remove('open');">
      <div>
        <strong style="color:var(--gold-light)">${p.name[currentLang]}</strong>
        <p style="font-size:0.82rem;color:var(--text-muted)">${formatPrice(p.basePriceMAD)} / Kg</p>
      </div>
      <span style="color:var(--gold-main);font-size:0.85rem;">+ ${translations[currentLang].addBtn}</span>
    </div>
  `).join("");
}

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 3200);
}

// تشغيل المتجر
applyLanguage("en");
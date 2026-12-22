const SUPABASE_URL = "https://eulondulcaygkhyzylnq.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV1bG9uZHVsY2F5Z2toeXp5bG5xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc4NDY1NzgsImV4cCI6MjExMzQyMjU3OH0.tNm5gjLlN0TEK11qngJoFGWpYi32SFj0aQhukBlDbug";

const supabaseClient =
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("YOUR_PROJECT_ID") &&
  SUPABASE_ANON_KEY.startsWith("eyJ")
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

const TRANSLATIONS = {
  en: {
    templeTitle: "SRI SRI SRI NOOKAMBIKA AMMAVARI ALAYAM",
    templeSubtitle: "Palla Vari Veedhi, Old Gajuwaka Junction - 530026 • Managed by Chinni Krishna Youth Members",
    liveBadge: "NEW CONSTRUCTION LIVE",
    navHome: "Home",
    navConstruction: "New Construction",
    navSeva: "Seva & Timings",
    navAnnadanam: "Annadanam",
    navPhotos: "Temple Photos",
    navLocation: "Location",
    clientReviewBtn: "Client Review & Suggestions",
    accountingBtn: "Accounting & Ledger",
    keyPagesBtn: "Key Member Pages",
    authBtn: "Sign In / Create Account",
    signOutBtn: "Sign Out",
    heroPill: "Nava Nirmana • New Temple Construction Project",
    heroTitle: "Sri Sri Sri Nookambika Ammavari Alayam",
    heroSubtitle: "Construction Sponsorship, Seva Booking & Restricted Committee Operations",
    ctaSponsor: "Sponsor New Construction",
    ctaDarshan: "Book Special Darshan",
    ctaClientPreview: "Share With Client (80% Ready)",
    constructionHeading: "New Temple Construction Progress",
    raisedLabel: "Raised So Far",
    goalLabel: "Phase Goal",
    brickTitle: "Sacred Brick Seva",
    brickDesc: "100 Bricks for Sanctum Wall",
    sponsorBricksBtn: "Sponsor Bricks",
    cementTitle: "Cement Bag Seva",
    cementDesc: "5 Bags Construction Grade",
    sponsorCementBtn: "Sponsor Cement",
    pillarTitle: "Granite Pillar Seva",
    pillarDesc: "Donor Name Engraved on Plaque",
    sponsorPillarBtn: "Sponsor Pillar",
    customTitle: "Custom Nirmana Nidhi",
    customDesc: "Any Amount for Alayam Construction",
    donateCustomBtn: "Donate Custom",
    timingsHeading: "Darshan Timings • దర్శన సమయాలు",
    morningLabel: "Morning:",
    eveningLabel: "Evening:",
    timingsNote: "Special Poojas on Tuesdays, Fridays & Amavasya. Temporary Balalayam active during construction.",
    sevaHeading: "Special Darshan & Seva Booking",
    selectSevaLabel: "Select Seva",
    sevaDateLabel: "Seva Date",
    proceedSevaBtn: "Proceed to PhonePe Seva",
    annadanamHeading: "Annadanam & Prasad Seva",
    prasadText: "<strong>Daily Prasadam:</strong> Pulihora, Sweet Pongal & Bellam Panakam",
    annadanamNote: "Sponsor Tuesday / Friday Annadanam for visitors & construction workers.",
    sponsorAnnadanamBtn: "Sponsor Annadanam (₹1,500)",
    upiHeading: "PhonePe UPI Payment & UTR",
    upiCommitteeLabel: "UPI ID (Chinni Krishna Youth Committee)",
    copyUpiBtn: "Copy UPI",
    submitUtrBtn: "Submit PhonePe UTR & Receipt",
    galleryHeading: "Temple & Construction Gallery",
    galleryNote: "Real photos of Sri Nookambika Ammavaru and stone construction will be added in assets/.",
    locationHeading: "Contact & Temple Location",
    copyAddressBtn: "Copy Address",
    callCommitteeBtn: "Call Committee",
    clientModalTitle: "Client Progress Review & Suggestions",
    overallCompletionLabel: "Overall Portal Completion",
    designStatusLabel: "Theme & Layout",
    authStatusLabel: "Member Auth & RLS",
    mediaStatusLabel: "Photos & Map Embed",
    doneHeading: "Completed Modules",
    pendingHeading: "Remaining Before Final Handover",
    shareLinkHeading: "Share With Client",
    copySummaryBtn: "Copy Client Summary",
    suggestionFormHeading: "Submit Client Suggestions / Feedback",
    reviewerNameLabel: "Reviewer / Committee Member Name *",
    reviewerContactLabel: "Phone or Email (Optional)",
    suggestionLabel: "Suggestions or Changes Requested *",
    sendSuggestionBtn: "Save Suggestion",
    authModalTitle: "Member Access • Sign In or Create Account",
    signInTab: "Sign In",
    signUpTab: "Create Account",
    emailLabel: "Email Address *",
    passwordLabel: "Password *",
    paymentModalTitle: "Submit PhonePe Payment & UTR",
    chatTitle: "Ammavari Alayam Assistant",
    chatWelcome: "Namaskaram! 🙏 Ask about darshan timings, new construction sponsorships, PhonePe UTR, or temple location."
  },
  te: {
    templeTitle: "శ్రీ శ్రీ శ్రీ నూకాంబిక అమ్మవారి ఆలయం",
    templeSubtitle: "పల్ల వారి వీధి, పాత గాజువాక జంక్షన్ - 530026 • చిన్ని కృష్ణ యూత్ సభ్యుల నిర్వహణ",
    liveBadge: "కొత్త నిర్మాణం ప్రత్యక్షం",
    navHome: "హోమ్",
    navConstruction: "కొత్త నిర్మాణం",
    navSeva: "సేవ & సమయాలు",
    navAnnadanam: "అన్నదానం",
    navPhotos: "ఆలయ ఫోటోలు",
    navLocation: "చిరునామా",
    clientReviewBtn: "క్లయింట్ సమీక్ష & సూచనలు",
    accountingBtn: "అకౌంటింగ్ & లెడ్జర్",
    keyPagesBtn: "కీలక సభ్యుల పేజీలు",
    authBtn: "సైన్ ఇన్ / ఖాతా తెరవండి",
    signOutBtn: "సైన్ అవుట్",
    heroPill: "నవ నిర్మాణ • కొత్త ఆలయ నిర్మాణ ప్రాజెక్ట్",
    heroTitle: "శ్రీ శ్రీ శ్రీ నూకాంబిక అమ్మవారి ఆలయం",
    heroSubtitle: "నిర్మాణ విరాళాలు, సేవ బుకింగ్ & కమిటీ నిర్వహణ పోర్టల్",
    ctaSponsor: "నిర్మాణానికి సహకరించండి",
    ctaDarshan: "ప్రత్యేక దర్శనం బుక్ చేయండి",
    ctaClientPreview: "క్లయింట్‌తో పంచుకోండి (80% పూర్తయింది)",
    constructionHeading: "కొత్త ఆలయ నిర్మాణ పురోగతి",
    raisedLabel: "ఇప్పటివరకు సేకరించినది",
    goalLabel: "దశ లక్ష్యం",
    brickTitle: "పవిత్ర ఇటుక సేవ",
    brickDesc: "గర్భగుడి గోడ కోసం 100 ఇటుకలు",
    sponsorBricksBtn: "ఇటుకలు సమర్పించండి",
    cementTitle: "సిమెంట్ బస్తా సేవ",
    cementDesc: "5 సిమెంట్ బస్తాలు",
    sponsorCementBtn: "సిమెంట్ సమర్పించండి",
    pillarTitle: "గ్రానైట్ స్తంభం సేవ",
    pillarDesc: "దాత పేరు శిలాఫలకంపై",
    sponsorPillarBtn: "స్తంభం సమర్పించండి",
    customTitle: "నవ నిర్మాణ నిధి",
    customDesc: "ఆలయ నిర్మాణానికి మీ ఇష్టమైన మొత్తం",
    donateCustomBtn: "విరాళం ఇవ్వండి",
    timingsHeading: "దర్శన సమయాలు",
    morningLabel: "ఉదయం:",
    eveningLabel: "సాయంత్రం:",
    timingsNote: "మంగళ, శుక్రవారాలు మరియు అమావాస్య రోజులలో ప్రత్యేక పూజలు.",
    sevaHeading: "ప్రత్యేక దర్శనం & సేవ బుకింగ్",
    selectSevaLabel: "సేవ ఎంచుకోండి",
    sevaDateLabel: "సేవ తేదీ",
    proceedSevaBtn: "PhonePe సేవకు వెళ్లండి",
    annadanamHeading: "అన్నదానం & ప్రసాద సేవ",
    prasadText: "<strong>రోజువారీ ప్రసాదం:</strong> పులిహోర, పొంగలి & పానకం",
    annadanamNote: "భక్తులు మరియు కార్మికుల కోసం అన్నదానానికి సహకరించండి.",
    sponsorAnnadanamBtn: "అన్నదానం (₹1,500)",
    upiHeading: "PhonePe UPI చెల్లింపు & UTR",
    upiCommitteeLabel: "UPI ID (చిన్ని కృష్ణ యూత్ కమిటీ)",
    copyUpiBtn: "కాపీ చేయండి",
    submitUtrBtn: "UTR సమర్పించి రసీదు పొందండి",
    galleryHeading: "ఆలయ & నిర్మాణ ఫోటోలు",
    galleryNote: "అమ్మవారి మరియు నిర్మాణ ఫోటోలు assets/ లో చేర్చబడతాయి.",
    locationHeading: "సంప్రదింపు & ఆలయ చిరునామా",
    copyAddressBtn: "చిరునామా కాపీ",
    callCommitteeBtn: "కమిటీకి కాల్",
    clientModalTitle: "క్లయింట్ పురోగతి సమీక్ష & సూచనలు",
    overallCompletionLabel: "మొత్తం పోర్టల్ పూర్తి",
    designStatusLabel: "థీమ్ & లేఅవుట్",
    authStatusLabel: "సభ్యుల లాగిన్ & RLS",
    mediaStatusLabel: "ఫోటోలు & మ్యాప్",
    doneHeading: "పూర్తయిన భాగాలు",
    pendingHeading: "చివరి దశలో చేర్చాల్సినవి",
    shareLinkHeading: "క్లయింట్‌తో పంచుకోండి",
    copySummaryBtn: "సారాంశం కాపీ",
    suggestionFormHeading: "క్లయింట్ సూచనలు / మార్పులు",
    reviewerNameLabel: "సమీక్షకుడి పేరు *",
    reviewerContactLabel: "ఫోన్ లేదా ఇమెయిల్ (ఐచ్ఛికం)",
    suggestionLabel: "సూచనలు లేదా మార్పులు *",
    sendSuggestionBtn: "సూచన సేవ్ చేయండి",
    authModalTitle: "సభ్యుల ప్రవేశం • సైన్ ఇన్ లేదా ఖాతా",
    signInTab: "సైన్ ఇన్",
    signUpTab: "ఖాతా తెరవండి",
    emailLabel: "ఇమెయిల్ చిరునామా *",
    passwordLabel: "పాస్‌వర్డ్ *",
    paymentModalTitle: "PhonePe చెల్లింపు & UTR సమర్పణ",
    chatTitle: "అమ్మవారి ఆలయ సహాయకుడు",
    chatWelcome: "నమస్కారం! 🙏 దర్శన సమయాలు, నిర్మాణ విరాళాలు, PhonePe UTR లేదా చిరునామా గురించి అడగండి."
  },
  hi: {
    templeTitle: "श्री श्री श्री नूकांबिका अम्मवारी आलयम",
    templeSubtitle: "पल्ला वारी वीधि, ओल्ड गाजुवाका जंक्शन - 530026 • चिन्नी कृष्णा यूथ मेंबर्स द्वारा संचालित",
    liveBadge: "नया निर्माण लाइव",
    navHome: "होम",
    navConstruction: "नया निर्माण",
    navSeva: "सेवा और समय",
    navAnnadanam: "अन्नदानम",
    navPhotos: "मंदिर फ़ोटो",
    navLocation: "पता",
    clientReviewBtn: "क्लाइंट समीक्षा और सुझाव",
    accountingBtn: "लेखांकन और लेजर",
    keyPagesBtn: "मुख्य सदस्य पेज",
    authBtn: "साइन इन / खाता बनाएँ",
    signOutBtn: "साइन आउट",
    heroPill: "नव निर्माण • नया मंदिर निर्माण परियोजना",
    heroTitle: "श्री श्री श्री नूकांबिका अम्मवारी आलयम",
    heroSubtitle: "निर्माण सहयोग, सेवा बुकिंग और समिति संचालन पोर्टल",
    ctaSponsor: "नव निर्माण में सहयोग करें",
    ctaDarshan: "विशेष दर्शन बुक करें",
    ctaClientPreview: "क्लाइंट को दिखाएँ (80% तैयार)",
    constructionHeading: "नए मंदिर निर्माण की प्रगति",
    raisedLabel: "अब तक प्राप्त",
    goalLabel: "चरण लक्ष्य",
    brickTitle: "पवित्र ईंट सेवा",
    brickDesc: "गर्भगृह दीवार के लिए 100 ईंटें",
    sponsorBricksBtn: "ईंटें दान करें",
    cementTitle: "सीमेंट बोरी सेवा",
    cementDesc: "5 बोरी सीमेंट",
    sponsorCementBtn: "सीमेंट दान करें",
    pillarTitle: "ग्रेनाइट स्तंभ सेवा",
    pillarDesc: "दानदाता का नाम शिलालेख पर",
    sponsorPillarBtn: "स्तंभ दान करें",
    customTitle: "नव निर्माण निधि",
    customDesc: "मंदिर निर्माण हेतु अपनी इच्छानुसार राशि",
    donateCustomBtn: "दान करें",
    timingsHeading: "दर्शन का समय",
    morningLabel: "सुबह:",
    eveningLabel: "शाम:",
    timingsNote: "मंगलवार, शुक्रवार और अमावस्या को विशेष पूजा। निर्माण के दौरान अस्थायी बालालयम खुला है।",
    sevaHeading: "विशेष दर्शन और सेवा बुकिंग",
    selectSevaLabel: "सेवा चुनें",
    sevaDateLabel: "सेवा तिथि",
    proceedSevaBtn: "PhonePe सेवा पर आगे बढ़ें",
    annadanamHeading: "अन्नदानम और प्रसाद सेवा",
    prasadText: "<strong>दैनिक प्रसादम:</strong> पुलिहोरा, पोंगल और बेलम पानकम",
    annadanamNote: "श्रद्धालुओं और निर्माण श्रमिकों के लिए अन्नदानम में सहयोग करें।",
    sponsorAnnadanamBtn: "अन्नदानम (₹1,500)",
    upiHeading: "PhonePe UPI भुगतान और UTR",
    upiCommitteeLabel: "UPI ID (चिन्नी कृष्णा यूथ कमेटी)",
    copyUpiBtn: "UPI कॉपी करें",
    submitUtrBtn: "UTR जमा करें और रसीद पाएँ",
    galleryHeading: "मंदिर और निर्माण गैलरी",
    galleryNote: "अम्मवारू और निर्माण की वास्तविक फ़ोटो assets/ में जोड़ी जाएँगी।",
    locationHeading: "संपर्क और मंदिर का पता",
    copyAddressBtn: "पता कॉपी करें",
    callCommitteeBtn: "समिति को कॉल करें",
    clientModalTitle: "क्लाइंट प्रगति समीक्षा और सुझाव",
    overallCompletionLabel: "कुल पोर्टल पूर्णता",
    designStatusLabel: "थीम और लेआउट",
    authStatusLabel: "लॉगिन और RLS",
    mediaStatusLabel: "फ़ोटो और मैप",
    doneHeading: "पूर्ण मॉड्यूल",
    pendingHeading: "अंतिम चरण से पहले शेष कार्य",
    shareLinkHeading: "क्लाइंट के साथ साझा करें",
    copySummaryBtn: "सारांश कॉपी करें",
    suggestionFormHeading: "क्लाइंट सुझाव / फीडबैक भेजें",
    reviewerNameLabel: "समीक्षक / सदस्य का नाम *",
    reviewerContactLabel: "फ़ोन या ईमेल (वैकल्पिक)",
    suggestionLabel: "सुझाव या आवश्यक बदलाव *",
    sendSuggestionBtn: "सुझाव सेव करें",
    authModalTitle: "सदस्य प्रवेश • साइन इन या नया खाता",
    signInTab: "साइन इन",
    signUpTab: "खाता बनाएँ",
    emailLabel: "ईमेल पता *",
    passwordLabel: "पासवर्ड *",
    paymentModalTitle: "PhonePe भुगतान और UTR जमा करें",
    chatTitle: "अम्मवारी आलयम सहायक",
    chatWelcome: "नमस्कारम! 🙏 दर्शन समय, निर्माण सहयोग, PhonePe UTR या मंदिर के पते के बारे में पूछें।"
  }
};

let currentLang = "en";
let authMode = "signin";
let currentSession = null;
let isApprovedMember = false;
let cachedPayments = [];
let cachedExpenses = [];
let cachedSuggestions = [];

document.addEventListener("DOMContentLoaded", async () => {
  registerServiceWorker();
  const savedLang = localStorage.getItem("nka_lang") || "en";
  setLanguage(savedLang);

  const dateInput = document.getElementById("sevaDate");
  if (dateInput) dateInput.valueAsDate = new Date();
  await loadLiveConstructionStatus();

  if (supabaseClient) {
    const { data } = await supabaseClient.auth.getSession();
    await handleAuthSession(data.session || null);
    supabaseClient.auth.onAuthStateChange((_event, session) => {
      handleAuthSession(session || null);
    });
  }
});

function setLanguage(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : "en";
  localStorage.setItem("nka_lang", currentLang);
  const select = document.getElementById("langSelect");
  if (select) select.value = currentLang;

  const dict = TRANSLATIONS[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!dict[key]) return;
    if (key === "prasadText") {
      el.innerHTML = dict[key];
    } else {
      el.textContent = dict[key];
    }
  });
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

function openClientReviewModal() {
  document.getElementById("shareSummaryStatus").textContent = "";
  document.getElementById("suggestionStatusMsg").textContent = "";
  document.getElementById("clientReviewModal").classList.add("open");
}

function copyClientShareSummary() {
  const url = window.location.href;
  const summary =
    `Sri Sri Sri Nookambika Ammavari Alayam Portal Review (80% Complete)\n` +
    `Link: ${url}\n` +
    `Done: Heritage Sandstone & Terracotta theme, English/Telugu/Hindi switcher, New Construction sponsorships, PhonePe UTR receipt flow, AI helper, restricted accounting ledger.\n` +
    `Pending: Final committee approval, real Ammavaru/construction photos, Google Maps embed.\n` +
    `Please reply with any suggestions or changes needed.`;
  navigator.clipboard.writeText(summary);
  document.getElementById("shareSummaryStatus").textContent = "Summary copied to clipboard.";
}

async function submitClientSuggestion(e) {
  e.preventDefault();
  const btn = document.getElementById("submitSuggestionBtn");
  const statusEl = document.getElementById("suggestionStatusMsg");
  btn.disabled = true;

  const row = {
    reviewer_name: document.getElementById("revName").value.trim(),
    contact: document.getElementById("revContact").value.trim(),
    language: currentLang,
    suggestion: document.getElementById("revSuggestion").value.trim()
  };

  let savedRemote = false;
  if (supabaseClient) {
    const { error } = await supabaseClient.from("temple_suggestions").insert([row]);
    if (!error) savedRemote = true;
  }

  const localList = JSON.parse(localStorage.getItem("nka_suggestions") || "[]");
  localList.unshift({ ...row, created_at: new Date().toISOString() });
  localStorage.setItem("nka_suggestions", JSON.stringify(localList));

  btn.disabled = false;
  e.target.reset();
  statusEl.textContent = savedRemote
    ? "Saved to Supabase for committee review."
    : "Saved locally on this device (add temple_suggestions SQL in Supabase to sync).";

  if (isApprovedMember) await loadDashboardData();
}

async function handleAuthSession(session) {
  currentSession = session;
  isApprovedMember = false;

  const authOpenBtn = document.getElementById("authOpenBtn");
  const memberBadge = document.getElementById("memberEmailBadge");
  const signOutBtn = document.getElementById("signOutBtn");
  const dashBtn = document.getElementById("memberDashboardBtn");
  const keyPagesBtn = document.getElementById("memberKeyPagesBtn");
  const workspace = document.getElementById("restrictedMemberWorkspace");

  if (!session?.user) {
    authOpenBtn.classList.remove("hidden-auth");
    memberBadge.classList.add("hidden-auth");
    signOutBtn.classList.add("hidden-auth");
    dashBtn.classList.add("hidden-auth");
    keyPagesBtn.classList.add("hidden-auth");
    workspace.classList.add("hidden-auth");
    closeModal("memberPortalModal");
    return;
  }

  authOpenBtn.classList.add("hidden-auth");
  memberBadge.textContent = session.user.email;
  memberBadge.classList.remove("hidden-auth");
  signOutBtn.classList.remove("hidden-auth");

  const { data: memberRow } = await supabaseClient
    .from("committee_members")
    .select("is_approved, role")
    .eq("user_id", session.user.id)
    .maybeSingle();

  isApprovedMember = Boolean(memberRow?.is_approved);

  if (isApprovedMember) {
    dashBtn.classList.remove("hidden-auth");
    keyPagesBtn.classList.remove("hidden-auth");
    workspace.classList.remove("hidden-auth");
    await loadDashboardData();
  } else {
    dashBtn.classList.add("hidden-auth");
    keyPagesBtn.classList.add("hidden-auth");
    workspace.classList.add("hidden-auth");
    closeModal("memberPortalModal");
  }
}

function togglePasswordVisibility() {
  const input = document.getElementById("authPassword");
  const btn = document.getElementById("togglePasswordBtn");
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  btn.textContent = show ? "Hide" : "Show";
}

function resetPasswordVisibility() {
  const input = document.getElementById("authPassword");
  const btn = document.getElementById("togglePasswordBtn");
  if (input) input.type = "password";
  if (btn) btn.textContent = "Show";
}

function openAuthModal(mode = "signin") {
  resetPasswordVisibility();
  switchAuthMode(mode);
  document.getElementById("authStatusMsg").textContent = "";
  document.getElementById("authModal").classList.add("open");
}

function switchAuthMode(mode) {
  authMode = mode;
  document.getElementById("tabSignIn").classList.toggle("active", mode === "signin");
  document.getElementById("tabSignUp").classList.toggle("active", mode === "signup");
  document.getElementById("authSubmitBtn").textContent =
    mode === "signin" ? TRANSLATIONS[currentLang].signInTab : TRANSLATIONS[currentLang].signUpTab;
}

async function submitAuthForm(e) {
  e.preventDefault();
  if (!supabaseClient) {
    alert("Configure SUPABASE_URL and SUPABASE_ANON_KEY in app.js first.");
    return;
  }
  const email = document.getElementById("authEmail").value.trim();
  const password = document.getElementById("authPassword").value;
  const msgEl = document.getElementById("authStatusMsg");

  if (authMode === "signin") {
    const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) {
      msgEl.textContent = error.message;
      return;
    }
    closeModal("authModal");
  } else {
    const { data, error } = await supabaseClient.auth.signUp({ email, password });
    if (error) {
      msgEl.textContent = error.message;
      return;
    }
    if (data.user) {
      await supabaseClient.from("committee_members").upsert(
        { user_id: data.user.id, email, role: "member", is_approved: false },
        { onConflict: "user_id" }
      );
    }
    msgEl.textContent =
      "Account created. Confirm email if required, then wait for committee approval in Supabase.";
  }
}

async function signOutMember() {
  if (!supabaseClient) return;
  await supabaseClient.auth.signOut();
}

function openMemberPage(view) {
  if (!currentSession || !isApprovedMember) return;
  document.getElementById("memberPortalModal").classList.add("open");
  if (view === "keypages") {
    document.getElementById("memberModalTitle").textContent = "Key Member-Only Pages";
    switchMemberTab("keyPagesTab", document.getElementById("tabKeyPagesBtn"));
  } else {
    document.getElementById("memberModalTitle").textContent = "Accounting & Temple Ledger";
    switchMemberTab("paymentsTab", document.getElementById("tabPaymentsBtn"));
  }
}

function switchMemberTab(tabId, btnEl) {
  if (!isApprovedMember) return;
  document.querySelectorAll(".dash-tab-panel").forEach((el) => (el.style.display = "none"));
  document.querySelectorAll(".dash-tabs .tab-btn").forEach((b) => b.classList.remove("active"));
  document.getElementById(tabId).style.display = "block";
  if (btnEl) btnEl.classList.add("active");
}

async function loadLiveConstructionStatus() {
  if (!supabaseClient) return;
  const { data, error } = await supabaseClient
    .from("temple_updates")
    .select("*")
    .limit(1)
    .maybeSingle();

  if (!error && data) {
    document.getElementById("stageTitle").textContent = "Current Phase: " + data.stage_name;
    document.getElementById("constructionBar").style.width = data.completion_percent + "%";
    document.getElementById("constructionBar").textContent = data.completion_percent + "% Completed";
    document.getElementById("targetAmountDisplay").textContent = "₹" + Number(data.target_amount).toLocaleString("en-IN");
    document.getElementById("liveNoticeText").textContent = data.notice_text;
  }
}

function selectContribution(category, subItem, amount) {
  document.getElementById("payCategory").value = category;
  document.getElementById("paySubItem").value = subItem;
  document.getElementById("payAmount").value = amount;
  openPaymentModal();
}

function bookSelectedSeva() {
  const [sevaName, price] = document.getElementById("sevaSelect").value.split("|");
  const date = document.getElementById("sevaDate").value;
  selectContribution("Special Darshan & Seva", `${sevaName} (${date})`, Number(price));
}

function openPaymentModal() {
  document.getElementById("receiptBox").style.display = "none";
  document.getElementById("paymentForm").style.display = "block";
  document.getElementById("paymentModal").classList.add("open");
}

function closeModal(id) {
  if (id === "authModal") resetPasswordVisibility();
  document.getElementById(id).classList.remove("open");
}

async function submitPaymentToDB(e) {
  e.preventDefault();
  if (!currentSession?.user) {
    closeModal("paymentModal");
    openAuthModal("signin");
    alert("Please sign in or create an account before recording a UTR submission.");
    return;
  }

  const btn = document.getElementById("submitPayBtn");
  btn.disabled = true;
  btn.textContent = "Saving...";

  const receiptNo = "NKA-" + Math.floor(100000 + Math.random() * 900000);
  const record = {
    receipt_no: receiptNo,
    payer_name: document.getElementById("payName").value.trim(),
    phone: document.getElementById("payPhone").value.trim(),
    gotram: document.getElementById("payGotram").value.trim(),
    category: document.getElementById("payCategory").value,
    sub_item: document.getElementById("paySubItem").value.trim(),
    seva_date: document.getElementById("sevaDate").value || null,
    amount: Number(document.getElementById("payAmount").value),
    utr_number: document.getElementById("payUtr").value.trim(),
    status: "Pending Verification",
    created_by: currentSession.user.id
  };

  const { error } = await supabaseClient.from("temple_payments").insert([record]);
  btn.disabled = false;
  btn.textContent = "Save Payment & Generate Receipt";

  if (error) {
    alert("Database Error: " + error.message);
    return;
  }

  document.getElementById("recNo").textContent = receiptNo;
  document.getElementById("recName").textContent = record.payer_name;
  document.getElementById("recPurpose").textContent = `${record.category} (${record.sub_item || "Seva"})`;
  document.getElementById("recAmount").textContent = record.amount.toLocaleString("en-IN");
  document.getElementById("recUtr").textContent = record.utr_number;
  document.getElementById("paymentForm").style.display = "none";
  document.getElementById("receiptBox").style.display = "block";

  if (isApprovedMember) loadDashboardData();
}

async function loadDashboardData() {
  if (!supabaseClient || !isApprovedMember) return;
  const [payRes, expRes, sugRes] = await Promise.all([
    supabaseClient.from("temple_payments").select("*").order("created_at", { ascending: false }),
    supabaseClient.from("temple_expenses").select("*").order("created_at", { ascending: false }),
    supabaseClient.from("temple_suggestions").select("*").order("created_at", { ascending: false })
  ]);
  cachedPayments = payRes.data || [];
  cachedExpenses = expRes.data || [];
  cachedSuggestions = sugRes.error
    ? JSON.parse(localStorage.getItem("nka_suggestions") || "[]")
    : sugRes.data || [];
  renderAccountingSummary();
  renderPaymentsTable();
  renderExpensesTable();
  renderSuggestionsTable();
}

function renderAccountingSummary() {
  let totalIncome = 0;
  let verifiedIncome = 0;
  const catTotals = {};

  cachedPayments.forEach((p) => {
    const amt = Number(p.amount) || 0;
    if (p.status !== "Rejected") {
      totalIncome += amt;
      catTotals[p.category] = (catTotals[p.category] || 0) + amt;
    }
    if (p.status === "Verified") verifiedIncome += amt;
  });

  const totalExpense = cachedExpenses.reduce((sum, ex) => sum + (Number(ex.amount) || 0), 0);
  const netBalance = verifiedIncome - totalExpense;

  document.getElementById("kpiTotalIncome").textContent = "₹" + totalIncome.toLocaleString("en-IN");
  document.getElementById("kpiVerifiedIncome").textContent = "₹" + verifiedIncome.toLocaleString("en-IN");
  document.getElementById("kpiTotalExpense").textContent = "₹" + totalExpense.toLocaleString("en-IN");
  document.getElementById("kpiNetBalance").textContent = "₹" + netBalance.toLocaleString("en-IN");

  if (catTotals["New Temple Construction"]) {
    document.getElementById("raisedAmountDisplay").textContent =
      "₹" + catTotals["New Temple Construction"].toLocaleString("en-IN");
  }

  document.getElementById("categoryBreakdown").innerHTML = Object.entries(catTotals)
    .map(([cat, sum]) => `<span class="split-pill">${cat}: ₹${sum.toLocaleString("en-IN")}</span>`)
    .join("");
}

function renderPaymentsTable() {
  const tbody = document.getElementById("paymentsTableBody");
  if (!cachedPayments.length) {
    tbody.innerHTML = `<tr><td colspan="7">No records found.</td></tr>`;
    return;
  }
  tbody.innerHTML = cachedPayments
    .map(
      (p) => `
    <tr>
      <td><strong>${p.receipt_no}</strong></td>
      <td>${p.payer_name}<br/><small>${p.phone}</small></td>
      <td>${p.category}<br/><small>${p.sub_item || ""}</small></td>
      <td><strong>₹${Number(p.amount).toLocaleString("en-IN")}</strong></td>
      <td><code>${p.utr_number}</code></td>
      <td><strong>${p.status}</strong></td>
      <td>
        <button class="btn-mini" onclick="updatePaymentStatus('${p.id}', 'Verified')">Verify</button>
        <button class="btn-mini" style="background:#8E2424" onclick="updatePaymentStatus('${p.id}', 'Rejected')">Reject</button>
      </td>
    </tr>`
    )
    .join("");
}

async function updatePaymentStatus(id, status) {
  if (!isApprovedMember) return;
  await supabaseClient.from("temple_payments").update({ status }).eq("id", id);
  loadDashboardData();
}

async function addExpenseToDB(e) {
  e.preventDefault();
  if (!isApprovedMember) return;
  const exp = {
    title: document.getElementById("expTitle").value.trim(),
    category: document.getElementById("expCategory").value,
    amount: Number(document.getElementById("expAmount").value),
    paid_to: document.getElementById("expPaidTo").value.trim(),
    expense_date: new Date().toISOString().split("T")[0],
    created_by: currentSession.user.id
  };
  await supabaseClient.from("temple_expenses").insert([exp]);
  e.target.reset();
  loadDashboardData();
}

function renderExpensesTable() {
  const tbody = document.getElementById("expensesTableBody");
  if (!cachedExpenses.length) {
    tbody.innerHTML = `<tr><td colspan="5">No expenses recorded.</td></tr>`;
    return;
  }
  tbody.innerHTML = cachedExpenses
    .map(
      (ex) => `
    <tr>
      <td>${ex.expense_date}</td>
      <td>${ex.title}</td>
      <td>${ex.category}</td>
      <td>${ex.paid_to || "-"}</td>
      <td><strong>₹${Number(ex.amount).toLocaleString("en-IN")}</strong></td>
    </tr>`
    )
    .join("");
}

function renderSuggestionsTable() {
  const tbody = document.getElementById("suggestionsTableBody");
  if (!cachedSuggestions.length) {
    tbody.innerHTML = `<tr><td colspan="4">No suggestions submitted yet.</td></tr>`;
    return;
  }
  tbody.innerHTML = cachedSuggestions
    .map(
      (s) => `
    <tr>
      <td><strong>${s.reviewer_name}</strong></td>
      <td>${s.contact || "-"}</td>
      <td>${s.language || "en"}</td>
      <td>${s.suggestion}</td>
    </tr>`
    )
    .join("");
}

async function updateConstructionProgress(e) {
  e.preventDefault();
  if (!isApprovedMember) return;
  const stage = document.getElementById("setStageName").value.trim();
  const pct = Number(document.getElementById("setPercent").value);
  const target = Number(document.getElementById("setTarget").value);
  const notice = document.getElementById("setNotice").value.trim();

  const { data } = await supabaseClient.from("temple_updates").select("id").limit(1).maybeSingle();
  if (data) {
    await supabaseClient
      .from("temple_updates")
      .update({ stage_name: stage, completion_percent: pct, target_amount: target, notice_text: notice })
      .eq("id", data.id);
  }
  await loadLiveConstructionStatus();
  alert("Updated.");
}

function exportPaymentsCSV() {
  if (!isApprovedMember) return;
  const headers = ["Receipt No", "Name", "Phone", "Gotram", "Category", "Sub Item", "Amount", "UTR", "Status"];
  const rows = cachedPayments.map((p) => [
    p.receipt_no,
    `"${p.payer_name}"`,
    p.phone,
    `"${p.gotram || ""}"`,
    `"${p.category}"`,
    `"${p.sub_item || ""}"`,
    p.amount,
    `"${p.utr_number}"`,
    p.status
  ]);
  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "Nookambika_Alayam_Accounts.csv";
  a.click();
}

function toggleChat() {
  document.getElementById("aiChatWindow").classList.toggle("open");
}

function askQuickQuestion(q) {
  document.getElementById("aiUserInput").value = q;
  sendChatMessage(new Event("submit"));
}

function sendChatMessage(e) {
  e.preventDefault();
  const input = document.getElementById("aiUserInput");
  const text = input.value.trim();
  if (!text) return;
  appendChatBubble(text, "user-msg");
  input.value = "";
  setTimeout(() => appendChatBubble(getTempleAIReply(text.toLowerCase()), "bot-msg"), 250);
}

function appendChatBubble(htmlText, className) {
  const box = document.getElementById("aiChatMessages");
  const div = document.createElement("div");
  div.className = className;
  div.innerHTML = htmlText;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function getTempleAIReply(q) {
  if (currentLang === "te") {
    if (q.includes("timing") || q.includes("open") || q.includes("సమయ")) {
      return "🕒 ఉదయం: 5:30 AM – 12:30 PM, సాయంత్రం: 4:30 PM – 9:00 PM.";
    }
    if (q.includes("construction") || q.includes("brick") || q.includes("నిర్మాణ")) {
      return "🏛️ విరాళాలు: ఇటుక సేవ (₹1,116), సిమెంట్ సేవ (₹2,116), స్తంభం సేవ (₹11,116).";
    }
    return "🙏 PhonePe UPI: <code>nookambika.temple@ybl</code> • చిరునామా: పల్ల వారి వీధి, పాత గాజువాక, 530026.";
  }
  if (currentLang === "hi") {
    if (q.includes("timing") || q.includes("open") || q.includes("समय")) {
      return "🕒 सुबह: 5:30 AM – 12:30 PM, शाम: 4:30 PM – 9:00 PM।";
    }
    if (q.includes("construction") || q.includes("brick") || q.includes("निर्माण")) {
      return "🏛️ सहयोग: ईंट सेवा (₹1,116), सीमेंट सेवा (₹2,116), स्तंभ सेवा (₹11,116)।";
    }
    return "🙏 PhonePe UPI: <code>nookambika.temple@ybl</code> • पता: पल्ला वारी वीधि, ओल्ड गाजुवाका, 530026।";
  }
  if (q.includes("timing") || q.includes("open")) {
    return "🕒 Morning: 5:30 AM – 12:30 PM, Evening: 4:30 PM – 9:00 PM.";
  }
  if (q.includes("construction") || q.includes("brick") || q.includes("cement")) {
    return "🏛️ Sponsorships: Sacred Bricks (₹1,116), Cement Bags (₹2,116), Granite Pillar (₹11,116).";
  }
  if (q.includes("phonepe") || q.includes("utr") || q.includes("upi")) {
    return "📲 Pay to <code>nookambika.temple@ybl</code>, then submit the UTR reference under PhonePe UPI Payment & UTR.";
  }
  if (q.includes("address") || q.includes("map")) {
    return "📍 Palla Vari Veedhi, Old Gajuwaka Junction, Visakhapatnam - 530026.";
  }
  return "🙏 Ask about timings, new construction sponsorships, PhonePe UTR, or location.";
}

function copyText(text, msg) {
  navigator.clipboard.writeText(text);
  alert(msg);
}
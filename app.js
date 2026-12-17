/* ATHLETICS ASSOCIATION OF DADRA AND NAGAR HAVELI AND DAMAN AND DIU
   Static frontend. Loads live content from the backend API when
   window.AA_API_BASE is set (config.js); otherwise uses the built-in
   content below, which mirrors the demo site's seed data.
   No contact details are invented here — phone/email/address are
   placeholders the Association replaces from the Admin Panel. */

'use strict';

/* ------------------------------------------------------------ fallback data */
const FALLBACK = {
  settings: {
    associationName: 'Athletics Association of Dadra and Nagar Haveli and Daman and Diu',
    affiliationLine: 'Affiliated to Athletics Federation of India',
    aboutEn: 'The Athletics Association of Dadra and Nagar Haveli and Daman and Diu is the governing body for the sport of athletics in the Union Territory. The Association promotes track and field athletics across Dadra and Nagar Haveli, Daman and Diu, organises Union Territory championships, and prepares athletes from the Union Territory for national-level competitions under the Athletics Federation of India.',
    aboutHi: 'एथलेटिक्स एसोसिएशन ऑफ दादरा और नगर हवेली और दमन और दीव, केंद्र शासित प्रदेश में एथलेटिक्स खेल की नियामक संस्था है। एसोसिएशन दादरा और नगर हवेली, दमन और दीव में ट्रैक और फील्ड एथलेटिक्स को बढ़ावा देता है, प्रदेश स्तरीय चैंपियनशिप आयोजित करता है और भारतीय एथलेटिक्स महासंघ के अंतर्गत प्रदेश के खिलाड़ियों को राष्ट्रीय स्तर की प्रतियोगिताओं के लिए तैयार करता है।',
    aboutUsEn: 'We are the athletics family of the Union Territory of Dadra and Nagar Haveli and Daman and Diu. Working with our affiliated district associations, we conduct championships, selection trials, coaching camps and technical officials\' programmes, so that talented athletes from every corner of the Union Territory get a fair chance to compete, improve and progress to the national stage.',
    aboutUsHi: 'हम केंद्र शासित प्रदेश दादरा और नगर हवेली और दमन और दीव का एथलेटिक्स परिवार हैं। अपने संबद्ध जिला संघों के साथ मिलकर हम चैंपियनशिप, चयन ट्रायल, कोचिंग शिविर और तकनीकी अधिकारियों के कार्यक्रम आयोजित करते हैं, ताकि प्रदेश के हर कोने के प्रतिभाशाली खिलाड़ियों को प्रतिस्पर्धा करने, बेहतर बनने और राष्ट्रीय मंच तक पहुँचने का उचित अवसर मिले।',
    activitiesEn: 'The Association conducts competitions and training in track events — sprints, middle and long distance running, hurdles, steeplechase and relays — and field events — long jump, high jump, triple jump, shot put, discus throw, javelin throw and hammer throw — along with cross country running, road running and race walking. It also organises coaching camps for athletes and training programmes for technical officials and coaches.',
    activitiesHi: 'एसोसिएशन ट्रैक इवेंट्स — स्प्रिंट, मध्यम और लंबी दूरी की दौड़, बाधा दौड़, स्टीपलचेज़ और रिले — और फील्ड इवेंट्स — लंबी कूद, ऊँची कूद, त्रिकूद, गोला फेंक, चक्का फेंक, भाला फेंक और हथौड़ा फेंक — के साथ-साथ क्रॉस कंट्री दौड़, रोड रनिंग और रेस वॉकिंग में प्रतियोगिताएँ और प्रशिक्षण आयोजित करता है। यह खिलाड़ियों के लिए कोचिंग शिविर और तकनीकी अधिकारियों व कोचों के लिए प्रशिक्षण कार्यक्रम भी आयोजित करता है।',
    associationEn: 'The Association is the apex body for athletics in the Union Territory, affiliated to the Athletics Federation of India. It prepares the annual athletics calendar, conducts Union Territory championships for all age groups, maintains Union Territory records, nominates teams for national championships, and represents the Union Territory in national athletics affairs. The Association works through its affiliated district associations in Dadra and Nagar Haveli, Daman and Diu.',
    associationHi: 'एसोसिएशन केंद्र शासित प्रदेश में एथलेटिक्स की सर्वोच्च संस्था है और भारतीय एथलेटिक्स महासंघ से संबद्ध है। यह वार्षिक एथलेटिक्स कैलेंडर तैयार करता है, सभी आयु वर्गों के लिए प्रदेश स्तरीय चैंपियनशिप आयोजित करता है, प्रदेश रिकॉर्ड रखता है, राष्ट्रीय चैंपियनशिप के लिए टीमों का नामांकन करता है और राष्ट्रीय एथलेटिक्स मामलों में प्रदेश का प्रतिनिधित्व करता है। एसोसिएशन दादरा और नगर हवेली, दमन और दीव में अपने संबद्ध जिला संघों के माध्यम से कार्य करता है।',
    presidentMessageEn: "The President's message will be published here. The Association can add the President's message text from the Admin Panel (Edit Website).",
    presidentMessageHi: 'अध्यक्ष का संदेश यहाँ प्रकाशित किया जाएगा। एसोसिएशन एडमिन पैनल (वेबसाइट संपादित करें) से अध्यक्ष का संदेश जोड़ सकता है।',
    presidentName: 'Deepesh T. Tandel',
    address: 'Silvassa, Dadra and Nagar Haveli and Daman and Diu — full office address to be updated from the Admin Panel',
    phone: 'To be updated from the Admin Panel',
    email: 'To be updated from the Admin Panel',
    officeHours: '10:00 AM to 5:00 PM (update from Admin Panel)',
    facebookUrl: '', instagramUrl: '', twitterUrl: '', youtubeUrl: '',
    navHomeEn: "Home",
    navHomeHi: "होम",
    navAboutEn: "About",
    navAboutHi: "जानकारी",
    navAboutUsEn: "About Us",
    navAboutUsHi: "हमारे बारे में",
    navAboutAssocEn: "About the Association",
    navAboutAssocHi: "संघ के बारे में",
    navAssociationEn: "Association",
    navAssociationHi: "संघ",
    navDistrictsEn: "Affiliated District Association",
    navDistrictsHi: "संबद्ध जिला संघ",
    navCommitteeEn: "Committee",
    navCommitteeHi: "समिति",
    navPresidentEn: "President's Message",
    navPresidentHi: "अध्यक्ष का संदेश",
    navElectionsEn: "Elections",
    navElectionsHi: "चुनाव",
    navDocumentsEn: "Documents",
    navDocumentsHi: "दस्तावेज़",
    navCircularsEn: "Circulars",
    navCircularsHi: "परिपत्र",
    navActivitiesEn: "Activities",
    navActivitiesHi: "गतिविधियाँ",
    navEventsEn: "Events",
    navEventsHi: "कार्यक्रम",
    navEventsUpcomingEn: "Upcoming Events",
    navEventsUpcomingHi: "आगामी कार्यक्रम",
    navEventsStateEn: "State Events",
    navEventsStateHi: "प्रदेश कार्यक्रम",
    navEventsNationalEn: "National Events",
    navEventsNationalHi: "राष्ट्रीय कार्यक्रम",
    navResultsEn: "Results",
    navResultsHi: "परिणाम",
    navAthletesEn: "Athletes",
    navAthletesHi: "खिलाड़ी",
    navGalleryEn: "Gallery",
    navGalleryHi: "गैलरी",
    navGalleryEventEn: "Event Gallery",
    navGalleryEventHi: "कार्यक्रम गैलरी",
    navGalleryMediaEn: "Media Gallery",
    navGalleryMediaHi: "मीडिया गैलरी",
    navNewsEn: "News",
    navNewsHi: "समाचार",
    navContactEn: "Contact",
    navContactHi: "संपर्क",
    headingWhoWeAreEn: "Who We Are",
    headingWhoWeAreHi: "हम कौन हैं",
    headingWhatWeDoEn: "What We Do",
    headingWhatWeDoHi: "हम क्या करते हैं",
    headingLatestNewsEn: "Latest News",
    headingLatestNewsHi: "ताज़ा समाचार",
    headingSocialMediaEn: "Social Media",
    headingSocialMediaHi: "सोशल मीडिया",
    headingGetInTouchEn: "Get In Touch",
    headingGetInTouchHi: "संपर्क करें",
    headingAboutUsEn: "About Us",
    headingAboutUsHi: "हमारे बारे में",
    headingOurCommitteeEn: "Our Committee",
    headingOurCommitteeHi: "हमारी समिति",
    headingAssociationEn: "Association",
    headingAssociationHi: "संघ",
    headingDistrictsEn: "Affiliated District Associations",
    headingDistrictsHi: "संबद्ध जिला संघ",
    headingCommitteeEn: "Committee",
    headingCommitteeHi: "समिति",
    headingPresidentEn: "President's Message",
    headingPresidentHi: "अध्यक्ष का संदेश",
    headingElectionsEn: "Elections",
    headingElectionsHi: "चुनाव",
    headingDocumentsEn: "Documents",
    headingDocumentsHi: "दस्तावेज़",
    headingCircularsEn: "Circulars",
    headingCircularsHi: "परिपत्र",
    headingActivitiesEn: "Activities",
    headingActivitiesHi: "गतिविधियाँ",
    headingEventsEn: "Events",
    headingEventsHi: "कार्यक्रम",
    headingResultsEn: "Results",
    headingResultsHi: "परिणाम",
    headingAthletesEn: "Athletes",
    headingAthletesHi: "खिलाड़ी",
    headingGalleryEn: "Gallery",
    headingGalleryHi: "गैलरी",
    headingNewsEn: "News",
    headingNewsHi: "समाचार",
    headingContactEn: "Contact Us",
    headingContactHi: "संपर्क करें",
    btnReadMoreEn: "Read More",
    btnReadMoreHi: "और पढ़ें",
    btnSubmitEn: "Submit",
    btnSubmitHi: "भेजें",
    btnDownloadPdfEn: "Download PDF",
    btnDownloadPdfHi: "PDF डाउनलोड करें",
    labelYourNameEn: "Your Name",
    labelYourNameHi: "आपका नाम",
    labelPhoneEn: "Phone",
    labelPhoneHi: "फ़ोन",
    labelEmailEn: "Email",
    labelEmailHi: "ईमेल",
    labelYourMessageEn: "Your Message",
    labelYourMessageHi: "आपका संदेश",
    labelAddressEn: "Address",
    labelAddressHi: "पता",
    labelTimingEn: "Timing",
    labelTimingHi: "समय",
    menuLabelEn: "Menu",
    menuLabelHi: "मेनू",
    footerQuickLinksEn: "Quick Links",
    footerQuickLinksHi: "त्वरित लिंक",
    emptyCommitteeEn: "Committee members will be added from the Admin Panel.",
    emptyCommitteeHi: "समिति के सदस्य एडमिन पैनल से जोड़े जाएंगे।",
    emptyNewsEn: "News will be published here. Check back soon.",
    emptyNewsHi: "समाचार यहाँ प्रकाशित किए जाएंगे। जल्द ही देखें।",
    emptySocialEn: "Social media links will be added from the Admin Panel.",
    emptySocialHi: "सोशल मीडिया लिंक एडमिन पैनल से जोड़े जाएंगे।",
    emptyCommitteeNoteEn: "Office bearers of the Association. Photos and details can be updated from the Admin Panel.",
    emptyCommitteeNoteHi: "संघ के पदाधिकारी। फोटो और विवरण एडमिन पैनल से अपडेट किए जा सकते हैं।",
    emptyDocumentsEn: "No documents published yet. Documents (PDFs) can be uploaded from the Admin Panel.",
    emptyDocumentsHi: "अभी कोई दस्तावेज़ प्रकाशित नहीं हुआ है। दस्तावेज़ (PDF) एडमिन पैनल से अपलोड किए जा सकते हैं।",
    emptyCircularsEn: "No circulars published yet. Circulars (PDFs) can be uploaded from the Admin Panel.",
    emptyCircularsHi: "अभी कोई परिपत्र प्रकाशित नहीं हुआ है। परिपत्र (PDF) एडमिन पैनल से अपलोड किए जा सकते हैं।",
    emptyEventsEn: "No events in this category yet. Events can be added from the Admin Panel.",
    emptyEventsHi: "इस श्रेणी में अभी कोई कार्यक्रम नहीं है। कार्यक्रम एडमिन पैनल से जोड़े जा सकते हैं।",
    emptyResultsEn: "No results published yet. Results can be added from the Admin Panel.",
    emptyResultsHi: "अभी कोई परिणाम प्रकाशित नहीं हुआ है। परिणाम एडमिन पैनल से जोड़े जा सकते हैं।",
    emptyAthletesEn: "No athletes listed yet. Athletes can be added from the Admin Panel with a photo, name and details.",
    emptyAthletesHi: "अभी कोई खिलाड़ी सूचीबद्ध नहीं है। खिलाड़ी एडमिन पैनल से फोटो, नाम और विवरण के साथ जोड़े जा सकते हैं।",
    emptyGalleryEn: "No photos in this gallery yet. Photos can be uploaded from the Admin Panel.",
    emptyGalleryHi: "इस गैलरी में अभी कोई फोटो नहीं है। फोटो एडमिन पैनल से अपलोड की जा सकती हैं।",
    formOfflineEn: "Thank you! The online form needs the backend to be connected. Please contact the Association on the phone/email shown here.",
    formOfflineHi: "धन्यवाद! ऑनलाइन फॉर्म के लिए बैकएंड जुड़ा होना चाहिए। कृपया यहाँ दिए गए फ़ोन/ईमेल पर संपर्क करें।",
    formSuccessEn: "Thank you! Your message has been sent to the Association.",
    formSuccessHi: "धन्यवाद! आपका संदेश संघ को भेज दिया गया है।",
    formErrorEn: "Could not send. Please try again.",
    formErrorHi: "भेजा नहीं जा सका। कृपया फिर प्रयास करें।",
    formSendFailEn: "Could not send. Please try again later.",
    formSendFailHi: "भेजा नहीं जा सका। कृपया बाद में फिर प्रयास करें।",
    adminPanelNeededEn: "Admin Panel needs the backend URL. Set window.AA_API_BASE in config.js after deploying the backend, then open the backend /admin link.",
    adminPanelNeededHi: "एडमिन पैनल के लिए बैकएंड URL चाहिए। बैकएंड deploy करने के बाद config.js में window.AA_API_BASE सेट करें, फिर बैकएंड का /admin लिंक खोलें।",
    presidentTag: "PRESIDENT",
    siteDescription: "Athletics Association of Dadra and Nagar Haveli and Daman and Diu — affiliated to Athletics Federation of India. Championships, results, athletes, news and district associations."
  },
  slides: [
    { id: 1, captionEn: 'Young athletes in action on the track', captionHi: 'ट्रैक पर एक्शन में युवा खिलाड़ी', cls: 'hero-1', image: 'assets/hero-1.jpg' },
    { id: 2, captionEn: 'On your marks — sprint events', captionHi: 'अपने निशान पर — स्प्रिंट इवेंट', cls: 'hero-2', image: 'assets/hero-2.jpg' },
    { id: 3, captionEn: 'Championship racing at its best', captionHi: 'चैंपियनशिप दौड़ अपने सर्वश्रेष्ठ रूप में', cls: 'hero-3', image: 'assets/hero-3.jpg' }
  ],
  committee: [
    { id: 1, name: 'Deepesh T. Tandel', role: 'President', note: '', photo_url: '' },
    { id: 2, name: 'Ashish Patel', role: 'Vice President', note: '', photo_url: '' },
    { id: 3, name: 'Philia A. Thomas', role: 'Secretary', note: '', photo_url: '' },
    { id: 4, name: 'Prakashdas Hiralal Tandel', role: 'Treasurer', note: '', photo_url: '' },
    { id: 5, name: 'Kalyani Bendare', role: 'Executive Member', note: '', photo_url: '' },
    { id: 6, name: 'Joel Shaji', role: 'Executive Member', note: '', photo_url: '' },
    { id: 7, name: 'Niyati Patel', role: 'Executive Member', note: '', photo_url: '' }
  ],
  districts: [
    { id: 1, name: 'Dadra and Nagar Haveli District Athletics Association', detail: 'District unit for Dadra and Nagar Haveli (Silvassa region). Office-bearer and contact details will be updated by the Association from the Admin Panel.' },
    { id: 2, name: 'Daman District Athletics Association', detail: 'District unit for Daman. Office-bearer and contact details will be updated by the Association from the Admin Panel.' },
    { id: 3, name: 'Diu District Athletics Association', detail: 'District unit for Diu. Office-bearer and contact details will be updated by the Association from the Admin Panel.' }
  ],
  elections: [
    { id: 1, titleEn: 'Annual General Meeting', titleHi: 'वार्षिक आम बैठक', bodyEn: 'Details of the Annual General Meeting of the Association — date, venue and agenda — will be published here. The Association can update this notice from the Admin Panel.', bodyHi: 'एसोसिएशन की वार्षिक आम बैठक का विवरण — तिथि, स्थान और कार्यसूची — यहाँ प्रकाशित किया जाएगा। एसोसिएशन एडमिन पैनल से यह सूचना अपडेट कर सकता है।' },
    { id: 2, titleEn: 'List of Elected / Nominated Office Bearers', titleHi: 'निर्वाचित / मनोनीत पदाधिकारियों की सूची', bodyEn: 'The list of elected and nominated office bearers of the Association will be published here after the elections. The Association can publish the list from the Admin Panel.', bodyHi: 'चुनाव के बाद एसोसिएशन के निर्वाचित और मनोनीत पदाधिकारियों की सूची यहाँ प्रकाशित की जाएगी। एसोसिएशन एडमिन पैनल से सूची प्रकाशित कर सकता है।' },
    { id: 3, titleEn: 'List of Contesting Candidate After Scrutiny', titleHi: 'जांच के बाद चुनाव लड़ने वाले उम्मीदवारों की सूची', bodyEn: 'The list of contesting candidates after scrutiny of nominations will be published here. The Association can publish the list from the Admin Panel.', bodyHi: 'नामांकन पत्रों की जांच के बाद चुनाव लड़ने वाले उम्मीदवारों की सूची यहाँ प्रकाशित की जाएगी। एसोसिएशन एडमिन पैनल से सूची प्रकाशित कर सकता है।' }
  ],
  documents: [], circulars: [], events: [], results: [], athletes: [], news: [], gallery: []
};

/* ------------------------------------------------------------------- state */
let DATA = JSON.parse(JSON.stringify(FALLBACK));
let lang = 'en';
let page = 'home';
let eventTab = 'upcoming';
let galleryTab = 'event';
let heroIdx = 0;
let heroTimer = null;

const API_BASE = (window.AA_API_BASE || '').replace(/\/$/, '');
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const t = (en, hi) => (lang === 'hi' ? hi : en);
const initials = (name) => name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

/* ------------------------------------------------- navigation (go + scroll) */
function scrollToTop() {
  // The page scroller may be the window OR a fixed shell container
  // (data-generated-space-root) depending on the host — reset them all.
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  const shell = document.querySelector('[data-generated-space-root]');
  if (shell) shell.scrollTop = 0;
  requestAnimationFrame(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    if (shell) shell.scrollTop = 0;
  });
}
function go(p) {
  page = p;
  closeMobileNav();
  render();
  scrollToTop();
}
function closeMobileNav() {
  const nav = $('#mainNav');
  if (nav) nav.classList.remove('open');
}

/* ------------------------------------------------------------ live content */
async function loadLive() {
  if (!API_BASE) return;
  try {
    const res = await fetch(API_BASE + '/api/content');
    const d = await res.json();
    if (d && d.ok) {
      const s = d.settings || {};
      // backend stores settings as a flat key map; map onto DATA shape
      const map = {
        associationName: 'association_name', affiliationLine: 'affiliation_line',
        aboutEn: 'about_en', aboutHi: 'about_hi', aboutUsEn: 'about_us_en', aboutUsHi: 'about_us_hi',
        activitiesEn: 'activities_en', activitiesHi: 'activities_hi',
        associationEn: 'association_en', associationHi: 'association_hi',
        presidentMessageEn: 'president_message_en', presidentMessageHi: 'president_message_hi',
        presidentName: 'president_name', address: 'address', phone: 'phone', email: 'email',
        officeHours: 'office_hours', facebookUrl: 'facebook_url', instagramUrl: 'instagram_url',
        twitterUrl: 'twitter_url', youtubeUrl: 'youtube_url',
        navHomeEn: 'nav_home_en',
        navHomeHi: 'nav_home_hi',
        navAboutEn: 'nav_about_en',
        navAboutHi: 'nav_about_hi',
        navAboutUsEn: 'nav_about_us_en',
        navAboutUsHi: 'nav_about_us_hi',
        navAboutAssocEn: 'nav_about_assoc_en',
        navAboutAssocHi: 'nav_about_assoc_hi',
        navAssociationEn: 'nav_association_en',
        navAssociationHi: 'nav_association_hi',
        navDistrictsEn: 'nav_districts_en',
        navDistrictsHi: 'nav_districts_hi',
        navCommitteeEn: 'nav_committee_en',
        navCommitteeHi: 'nav_committee_hi',
        navPresidentEn: 'nav_president_en',
        navPresidentHi: 'nav_president_hi',
        navElectionsEn: 'nav_elections_en',
        navElectionsHi: 'nav_elections_hi',
        navDocumentsEn: 'nav_documents_en',
        navDocumentsHi: 'nav_documents_hi',
        navCircularsEn: 'nav_circulars_en',
        navCircularsHi: 'nav_circulars_hi',
        navActivitiesEn: 'nav_activities_en',
        navActivitiesHi: 'nav_activities_hi',
        navEventsEn: 'nav_events_en',
        navEventsHi: 'nav_events_hi',
        navEventsUpcomingEn: 'nav_events_upcoming_en',
        navEventsUpcomingHi: 'nav_events_upcoming_hi',
        navEventsStateEn: 'nav_events_state_en',
        navEventsStateHi: 'nav_events_state_hi',
        navEventsNationalEn: 'nav_events_national_en',
        navEventsNationalHi: 'nav_events_national_hi',
        navResultsEn: 'nav_results_en',
        navResultsHi: 'nav_results_hi',
        navAthletesEn: 'nav_athletes_en',
        navAthletesHi: 'nav_athletes_hi',
        navGalleryEn: 'nav_gallery_en',
        navGalleryHi: 'nav_gallery_hi',
        navGalleryEventEn: 'nav_gallery_event_en',
        navGalleryEventHi: 'nav_gallery_event_hi',
        navGalleryMediaEn: 'nav_gallery_media_en',
        navGalleryMediaHi: 'nav_gallery_media_hi',
        navNewsEn: 'nav_news_en',
        navNewsHi: 'nav_news_hi',
        navContactEn: 'nav_contact_en',
        navContactHi: 'nav_contact_hi',
        headingWhoWeAreEn: 'heading_who_we_are_en',
        headingWhoWeAreHi: 'heading_who_we_are_hi',
        headingWhatWeDoEn: 'heading_what_we_do_en',
        headingWhatWeDoHi: 'heading_what_we_do_hi',
        headingLatestNewsEn: 'heading_latest_news_en',
        headingLatestNewsHi: 'heading_latest_news_hi',
        headingSocialMediaEn: 'heading_social_media_en',
        headingSocialMediaHi: 'heading_social_media_hi',
        headingGetInTouchEn: 'heading_get_in_touch_en',
        headingGetInTouchHi: 'heading_get_in_touch_hi',
        headingAboutUsEn: 'heading_about_us_en',
        headingAboutUsHi: 'heading_about_us_hi',
        headingOurCommitteeEn: 'heading_our_committee_en',
        headingOurCommitteeHi: 'heading_our_committee_hi',
        headingAssociationEn: 'heading_association_en',
        headingAssociationHi: 'heading_association_hi',
        headingDistrictsEn: 'heading_districts_en',
        headingDistrictsHi: 'heading_districts_hi',
        headingCommitteeEn: 'heading_committee_en',
        headingCommitteeHi: 'heading_committee_hi',
        headingPresidentEn: 'heading_president_en',
        headingPresidentHi: 'heading_president_hi',
        headingElectionsEn: 'heading_elections_en',
        headingElectionsHi: 'heading_elections_hi',
        headingDocumentsEn: 'heading_documents_en',
        headingDocumentsHi: 'heading_documents_hi',
        headingCircularsEn: 'heading_circulars_en',
        headingCircularsHi: 'heading_circulars_hi',
        headingActivitiesEn: 'heading_activities_en',
        headingActivitiesHi: 'heading_activities_hi',
        headingEventsEn: 'heading_events_en',
        headingEventsHi: 'heading_events_hi',
        headingResultsEn: 'heading_results_en',
        headingResultsHi: 'heading_results_hi',
        headingAthletesEn: 'heading_athletes_en',
        headingAthletesHi: 'heading_athletes_hi',
        headingGalleryEn: 'heading_gallery_en',
        headingGalleryHi: 'heading_gallery_hi',
        headingNewsEn: 'heading_news_en',
        headingNewsHi: 'heading_news_hi',
        headingContactEn: 'heading_contact_en',
        headingContactHi: 'heading_contact_hi',
        btnReadMoreEn: 'btn_read_more_en',
        btnReadMoreHi: 'btn_read_more_hi',
        btnSubmitEn: 'btn_submit_en',
        btnSubmitHi: 'btn_submit_hi',
        btnDownloadPdfEn: 'btn_download_pdf_en',
        btnDownloadPdfHi: 'btn_download_pdf_hi',
        labelYourNameEn: 'label_your_name_en',
        labelYourNameHi: 'label_your_name_hi',
        labelPhoneEn: 'label_phone_en',
        labelPhoneHi: 'label_phone_hi',
        labelEmailEn: 'label_email_en',
        labelEmailHi: 'label_email_hi',
        labelYourMessageEn: 'label_your_message_en',
        labelYourMessageHi: 'label_your_message_hi',
        labelAddressEn: 'label_address_en',
        labelAddressHi: 'label_address_hi',
        labelTimingEn: 'label_timing_en',
        labelTimingHi: 'label_timing_hi',
        menuLabelEn: 'menu_label_en',
        menuLabelHi: 'menu_label_hi',
        footerQuickLinksEn: 'footer_quick_links_en',
        footerQuickLinksHi: 'footer_quick_links_hi',
        emptyCommitteeEn: 'empty_committee_en',
        emptyCommitteeHi: 'empty_committee_hi',
        emptyNewsEn: 'empty_news_en',
        emptyNewsHi: 'empty_news_hi',
        emptySocialEn: 'empty_social_en',
        emptySocialHi: 'empty_social_hi',
        emptyCommitteeNoteEn: 'empty_committee_note_en',
        emptyCommitteeNoteHi: 'empty_committee_note_hi',
        emptyDocumentsEn: 'empty_documents_en',
        emptyDocumentsHi: 'empty_documents_hi',
        emptyCircularsEn: 'empty_circulars_en',
        emptyCircularsHi: 'empty_circulars_hi',
        emptyEventsEn: 'empty_events_en',
        emptyEventsHi: 'empty_events_hi',
        emptyResultsEn: 'empty_results_en',
        emptyResultsHi: 'empty_results_hi',
        emptyAthletesEn: 'empty_athletes_en',
        emptyAthletesHi: 'empty_athletes_hi',
        emptyGalleryEn: 'empty_gallery_en',
        emptyGalleryHi: 'empty_gallery_hi',
        formOfflineEn: 'form_offline_en',
        formOfflineHi: 'form_offline_hi',
        formSuccessEn: 'form_success_en',
        formSuccessHi: 'form_success_hi',
        formErrorEn: 'form_error_en',
        formErrorHi: 'form_error_hi',
        formSendFailEn: 'form_send_fail_en',
        formSendFailHi: 'form_send_fail_hi',
        adminPanelNeededEn: 'admin_panel_needed_en',
        adminPanelNeededHi: 'admin_panel_needed_hi',
        presidentTag: 'president_tag',
        siteDescription: 'site_description'
      };
      for (const [k, key] of Object.entries(map)) if (s[key] !== undefined && s[key] !== '') DATA.settings[k] = s[key];
      if (Array.isArray(d.slides) && d.slides.length) DATA.slides = d.slides;
      if (Array.isArray(d.committee) && d.committee.length) DATA.committee = d.committee;
      if (Array.isArray(d.districts) && d.districts.length) DATA.districts = d.districts;
      if (Array.isArray(d.elections) && d.elections.length) DATA.elections = d.elections;
      for (const k of ['documents', 'circulars', 'events', 'results', 'athletes', 'news', 'gallery']) {
        if (Array.isArray(d[k])) DATA[k] = d[k];
      }
      render();
    }
  } catch (e) { /* backend unreachable — built-in content stays */ }
}

/* PDF link helpers: a Google Drive file link opens in Drive's viewer;
   uploaded PDFs (data URLs) and other links open as-is, in a new tab. */
function pdfHref(url) {
  const u = String(url || '').trim();
  const m = u.match(/drive\.google\.com\/file\/d\/([\w-]+)/) ||
            u.match(/drive\.google\.com\/open\?[^#]*\bid=([\w-]+)/) ||
            u.match(/drive\.google\.com\/uc\?[^#]*\bid=([\w-]+)/);
  return m ? 'https://drive.google.com/file/d/' + m[1] + '/view' : u;
}
function pdfViewLink(url) {
  if (!url) return '';
  return '<a class="pdf-view" href="' + esc(pdfHref(url)) + '" target="_blank" rel="noopener">View</a>';
}
/* S NO | PARTICULARS | DOWNLOAD LINK table (Elections/Documents/Circulars).
   rows: [{name, sub, file_url}] — sub is small text under the name. */
function pdfTable(rows) {
  return '<div class="pdf-table-wrap"><table class="pdf-table">' +
    '<thead><tr><th class="pdf-sno">S NO</th><th>PARTICULARS</th><th class="pdf-dl">DOWNLOAD LINK</th></tr></thead>' +
    '<tbody>' + rows.map((r, i) =>
      '<tr><td class="pdf-sno">' + (i + 1) + '</td>' +
      '<td class="pdf-name">' + esc(r.name) +
      (r.sub ? '<div class="pdf-sub">' + esc(r.sub) + '</div>' : '') + '</td>' +
      '<td class="pdf-dl">' + pdfViewLink(r.file_url) + '</td></tr>'
    ).join('') + '</tbody></table></div>';
}

/* ---------------------------------------------------------------- components */
function committeeCards(list) {
  const s = DATA.settings;
  if (!list || !list.length) return '<p class="empty">' + t(s.emptyCommitteeEn, s.emptyCommitteeHi) + '</p>';
  return '<div class="photo-cards">' + list.map((m) => {
    const photo = m.photo_url || m.imageUrl
      ? '<img src="' + esc(m.photo_url || m.imageUrl) + '" alt="' + esc(m.name) + '">'
      : esc(initials(m.name));
    return '<div class="photo-card"><div class="photo">' + photo + '</div>' +
      '<div class="body"><div class="name">' + esc(m.name) + '</div>' +
      '<div class="role">' + esc(m.role) + '</div>' +
      (m.note ? '<div class="note">' + esc(m.note) + '</div>' : '') + '</div></div>';
  }).join('') + '</div>';
}

function newsCards(list) {
  const s = DATA.settings;
  if (!list || !list.length) return '<p class="empty">' + t(s.emptyNewsEn, s.emptyNewsHi) + '</p>';
  return '<div class="cards">' + list.map((n) => '<div class="card">' +
    (n.date ? '<div class="date">' + esc(n.date) + '</div>' : '') +
    '<h3>' + esc(lang === 'hi' && n.title_hi ? n.title_hi : n.title) + '</h3>' +
    '<p>' + esc(lang === 'hi' && n.body_hi ? n.body_hi : (n.body || '')) + '</p></div>').join('') + '</div>';
}

function contactForm() {
  const s = DATA.settings;
  return '<form id="contactForm">' +
    '<label>' + t(s.labelYourNameEn, s.labelYourNameHi) + '</label><input name="name" required>' +
    '<label>' + t(s.labelPhoneEn, s.labelPhoneHi) + '</label><input name="phone" required>' +
    '<label>' + t(s.labelEmailEn, s.labelEmailHi) + '</label><input name="email" type="email">' +
    '<label>' + t(s.labelYourMessageEn, s.labelYourMessageHi) + '</label><textarea name="message" rows="4" required></textarea>' +
    '<button class="btn" type="submit">' + t(s.btnSubmitEn, s.btnSubmitHi) + '</button>' +
    '<p class="form-note" id="formNote" hidden></p></form>';
}

/* -------------------------------------------------------------------- pages */
function pageHome() {
  const s = DATA.settings;
  const slides = DATA.slides.map((sl, i) => {
    // Photo for this slide: backend image_url wins, else built-in image,
    // else the matching hero photo by position. If the image fails to load
    // it removes itself and the gradient background + caption still show.
    const img = sl.image_url || sl.image || ('assets/hero-' + ((i % 3) + 1) + '.jpg');
    return '<div class="hero-slide ' + (sl.cls || 'hero-' + ((i % 3) + 1)) + (i === heroIdx ? ' active' : '') + '">' +
    '<img class="hero-img" src="' + esc(img) + '" alt="" onerror="this.remove()">' +
    '<div class="hero-caption"><h2>' + esc(lang === 'hi' ? (sl.captionHi || sl.captionEn) : sl.captionEn) + '</h2>' +
    '<p>' + esc(s.associationName) + '</p></div></div>';
  }).join('');
  return '<section class="hero">' + slides +
    '<div class="hero-dots">' + DATA.slides.map((_, i) =>
      '<button type="button" data-hero="' + i + '" class="' + (i === heroIdx ? 'on' : '') + '" aria-label="Slide ' + (i + 1) + '"></button>').join('') + '</div></section>' +
    '<section class="section"><h2>' + t(s.headingWhoWeAreEn, s.headingWhoWeAreHi) + '</h2>' +
    '<p class="lead">' + esc(t(s.aboutEn, s.aboutHi)) + '</p>' +
    '<button class="btn blue" type="button" data-go="about">' + t(s.btnReadMoreEn, s.btnReadMoreHi) + '</button></section>' +
    '<section class="section"><h2>' + t(s.headingWhatWeDoEn, s.headingWhatWeDoHi) + '</h2>' +
    '<p>' + esc(t(s.activitiesEn, s.activitiesHi)) + '</p></section>' +
    '<section class="section news-strip"><h2>' + t(s.headingLatestNewsEn, s.headingLatestNewsHi) + '</h2>' +
    newsCards(DATA.news) + '</section>' +
    '<section class="section"><h2>' + t(s.headingSocialMediaEn, s.headingSocialMediaHi) + '</h2>' +
    '<div class="social-row">' +
    (s.facebookUrl ? '<a href="' + esc(s.facebookUrl) + '" target="_blank" rel="noopener">Facebook</a>' : '') +
    (s.instagramUrl ? '<a href="' + esc(s.instagramUrl) + '" target="_blank" rel="noopener">Instagram</a>' : '') +
    (s.twitterUrl ? '<a href="' + esc(s.twitterUrl) + '" target="_blank" rel="noopener">Twitter / X</a>' : '') +
    (s.youtubeUrl ? '<a href="' + esc(s.youtubeUrl) + '" target="_blank" rel="noopener">YouTube</a>' : '') +
    (!s.facebookUrl && !s.instagramUrl && !s.twitterUrl && !s.youtubeUrl
      ? '<p>' + t(s.emptySocialEn, s.emptySocialHi) + '</p>' : '') +
    '</div></section>' +
    '<section class="section"><h2>' + t(s.headingGetInTouchEn, s.headingGetInTouchHi) + '</h2>' +
    '<div class="contact-grid"><div>' +
    '<p><strong>' + t(s.labelAddressEn, s.labelAddressHi) + ':</strong> ' + esc(s.address) + '</p>' +
    '<p><strong>' + t(s.labelPhoneEn, s.labelPhoneHi) + ':</strong> ' + esc(s.phone) + '</p>' +
    '<p><strong>' + t(s.labelEmailEn, s.labelEmailHi) + ':</strong> ' + esc(s.email) + '</p>' +
    '<p><strong>' + t(s.labelTimingEn, s.labelTimingHi) + ':</strong> ' + esc(s.officeHours) + '</p></div>' +
    '<div>' + contactForm() + '</div></div></section>';
}

function pageAbout() {
  const s = DATA.settings;
  return '<h2>' + t(s.headingAboutUsEn, s.headingAboutUsHi) + '</h2><p class="lead">' + esc(t(s.aboutEn, s.aboutHi)) + '</p>' +
    '<div class="section"><h3>' + t(s.headingOurCommitteeEn, s.headingOurCommitteeHi) + '</h3>' + committeeCards(DATA.committee) + '</div>';
}
function pageAboutUs() {
  const s = DATA.settings;
  return '<h2>' + t(s.headingAboutUsEn, s.headingAboutUsHi) + '</h2><p class="lead">' + esc(t(s.aboutUsEn, s.aboutUsHi)) + '</p>' +
    '<div class="section"><h3>' + t(s.headingOurCommitteeEn, s.headingOurCommitteeHi) + '</h3>' + committeeCards(DATA.committee) + '</div>';
}
function pageAssociation() {
  const s = DATA.settings;
  return '<h2>' + t(s.headingAssociationEn, s.headingAssociationHi) + '</h2><p class="lead">' + esc(t(s.associationEn, s.associationHi)) + '</p>';
}
function pageDistricts() {
  const s = DATA.settings;
  return '<h2>' + t(s.headingDistrictsEn, s.headingDistrictsHi) + '</h2>' +
    '<div class="cards">' + DATA.districts.map((d) => '<div class="card"><h3>' + esc(d.name) + '</h3><p>' + esc(d.detail || '') + '</p></div>').join('') + '</div>';
}
function pageCommittee() {
  const s = DATA.settings;
  return '<h2>' + t(s.headingCommitteeEn, s.headingCommitteeHi) + '</h2>' +
    '<p>' + t(s.emptyCommitteeNoteEn, s.emptyCommitteeNoteHi) + '</p>' +
    committeeCards(DATA.committee);
}
function pagePresident() {
  const s = DATA.settings;
  return '<h2>' + t(s.headingPresidentEn, s.headingPresidentHi) + '</h2>' +
    '<div class="cards"><div class="card"><h3>' + esc(s.presidentName) + '</h3><div class="tag">' + esc(s.presidentTag) + '</div></div></div>' +
    '<p class="lead" style="margin-top:16px">' + esc(t(s.presidentMessageEn, s.presidentMessageHi)) + '</p>';
}
function pageElections() {
  const s = DATA.settings;
  return '<h2>' + t(s.headingElectionsEn, s.headingElectionsHi) + '</h2>' +
    pdfTable(DATA.elections.map((e) => ({
      name: lang === 'hi' ? (e.title_hi || e.titleHi || e.title_en || e.titleEn) : (e.title_en || e.titleEn),
      sub: lang === 'hi' ? (e.body_hi || e.bodyHi || e.body_en || e.bodyEn) : (e.body_en || e.bodyEn),
      file_url: e.file_url
    })));
}
function docList(list, emptyMsg) {
  if (!list || !list.length) return '<p class="empty">' + emptyMsg + '</p>';
  return pdfTable(list.map((d) => ({
    name: d.title,
    sub: [d.date, d.body].filter(Boolean).join(' — '),
    file_url: d.file_url
  })));
}
function pageDocuments() {
  const s = DATA.settings;
  return '<h2>' + t(s.headingDocumentsEn, s.headingDocumentsHi) + '</h2>' + docList(DATA.documents, t(s.emptyDocumentsEn, s.emptyDocumentsHi));
}
function pageCirculars() {
  const s = DATA.settings;
  return '<h2>' + t(s.headingCircularsEn, s.headingCircularsHi) + '</h2>' + docList(DATA.circulars, t(s.emptyCircularsEn, s.emptyCircularsHi));
}
function pageActivities() {
  const s = DATA.settings;
  return '<h2>' + t(s.headingActivitiesEn, s.headingActivitiesHi) + '</h2><p class="lead">' + esc(t(s.activitiesEn, s.activitiesHi)) + '</p>';
}
function pageEvents() {
  const s = DATA.settings;
  const tabs = [['upcoming', t(s.navEventsUpcomingEn, s.navEventsUpcomingHi)], ['state', t(s.navEventsStateEn, s.navEventsStateHi)], ['national', t(s.navEventsNationalEn, s.navEventsNationalHi)]];
  const list = DATA.events.filter((e) => (e.category || 'upcoming') === eventTab);
  return '<h2>' + t(s.headingEventsEn, s.headingEventsHi) + '</h2>' +
    '<div class="tabs">' + tabs.map(([k, label]) => '<button type="button" data-tab="' + k + '" class="' + (eventTab === k ? 'on' : '') + '">' + label + '</button>').join('') + '</div>' +
    (list.length ? '<div class="cards">' + list.map((e) => '<div class="card">' +
      (e.event_date ? '<div class="date">' + esc(e.event_date) + '</div>' : '') +
      '<h3>' + esc(e.title) + '</h3><p>' + esc(e.description || '') + '</p></div>').join('') + '</div>'
      : '<p class="empty">' + t(s.emptyEventsEn, s.emptyEventsHi) + '</p>');
}
function pageResults() {
  const s = DATA.settings;
  if (!DATA.results.length) return '<h2>' + t(s.headingResultsEn, s.headingResultsHi) + '</h2><p class="empty">' + t(s.emptyResultsEn, s.emptyResultsHi) + '</p>';
  return '<h2>' + t(s.headingResultsEn, s.headingResultsHi) + '</h2><div class="cards">' + DATA.results.map((r) => '<div class="card">' +
    (r.event_date ? '<div class="date">' + esc(r.event_date) + '</div>' : '') +
    '<h3>' + esc(r.title) + '</h3><p>' + esc(r.description || '') + '</p></div>').join('') + '</div>';
}
function pageAthletes() {
  const s = DATA.settings;
  if (!DATA.athletes.length) return '<h2>' + t(s.headingAthletesEn, s.headingAthletesHi) + '</h2><p class="empty">' + t(s.emptyAthletesEn, s.emptyAthletesHi) + '</p>';
  return '<h2>' + t(s.headingAthletesEn, s.headingAthletesHi) + '</h2><div class="photo-cards">' + DATA.athletes.map((a) => {
    const photo = a.photo_url ? '<img src="' + esc(a.photo_url) + '" alt="' + esc(a.name) + '">' : esc(initials(a.name));
    return '<div class="photo-card"><div class="photo">' + photo + '</div><div class="body"><div class="name">' + esc(a.name) + '</div>' +
      (a.event ? '<div class="role">' + esc(a.event) + '</div>' : '') +
      (a.detail ? '<div class="note">' + esc(a.detail) + '</div>' : '') + '</div></div>';
  }).join('') + '</div>';
}
function pageGallery() {
  const s = DATA.settings;
  const tabs = [['event', t(s.navGalleryEventEn, s.navGalleryEventHi)], ['media', t(s.navGalleryMediaEn, s.navGalleryMediaHi)]];
  const list = DATA.gallery.filter((g) => (g.kind || 'event') === galleryTab);
  return '<h2>' + t(s.headingGalleryEn, s.headingGalleryHi) + '</h2>' +
    '<div class="tabs">' + tabs.map(([k, label]) => '<button type="button" data-gtab="' + k + '" class="' + (galleryTab === k ? 'on' : '') + '">' + label + '</button>').join('') + '</div>' +
    (list.length ? '<div class="photo-cards">' + list.map((g) => '<div class="photo-card"><div class="photo">' +
      (g.image_url ? '<img src="' + esc(g.image_url) + '" alt="' + esc(g.caption || '') + '">' : '📷') +
      '</div><div class="body"><div class="name">' + esc(g.caption || '') + '</div></div></div>').join('') + '</div>'
      : '<p class="empty">' + t(s.emptyGalleryEn, s.emptyGalleryHi) + '</p>');
}
function pageNews() {
  const s = DATA.settings;
  return '<h2>' + t(s.headingNewsEn, s.headingNewsHi) + '</h2>' + newsCards(DATA.news);
}
function pageContact() {
  const s = DATA.settings;
  return '<h2>' + t(s.headingContactEn, s.headingContactHi) + '</h2>' +
    '<div class="contact-grid"><div>' +
    '<p><strong>' + t(s.labelAddressEn, s.labelAddressHi) + ':</strong> ' + esc(s.address) + '</p>' +
    '<p><strong>' + t(s.labelPhoneEn, s.labelPhoneHi) + ':</strong> ' + esc(s.phone) + '</p>' +
    '<p><strong>' + t(s.labelEmailEn, s.labelEmailHi) + ':</strong> ' + esc(s.email) + '</p>' +
    '<p><strong>' + t(s.labelTimingEn, s.labelTimingHi) + ':</strong> ' + esc(s.officeHours) + '</p></div>' +
    '<div>' + contactForm() + '</div></div>';
}

const PAGES = {
  home: pageHome, about: pageAbout, aboutus: pageAboutUs, association: pageAssociation,
  districts: pageDistricts, committee: pageCommittee, president: pagePresident,
  elections: pageElections, documents: pageDocuments, circulars: pageCirculars,
  activities: pageActivities, events: pageEvents, results: pageResults,
  athletes: pageAthletes, gallery: pageGallery, news: pageNews, contact: pageContact
};

/* --------------------------------------------------------------------- nav */
const NAV = [
  { id: 'home', kEn: 'navHomeEn', kHi: 'navHomeHi' },
  { id: 'about', kEn: 'navAboutEn', kHi: 'navAboutHi', children: [
    { id: 'aboutus', kEn: 'navAboutUsEn', kHi: 'navAboutUsHi' },
    { id: 'about', kEn: 'navAboutAssocEn', kHi: 'navAboutAssocHi' },
  ]},
  { id: 'association', kEn: 'navAssociationEn', kHi: 'navAssociationHi', children: [
    { id: 'association', kEn: 'navAssociationEn', kHi: 'navAssociationHi' },
    { id: 'districts', kEn: 'navDistrictsEn', kHi: 'navDistrictsHi' },
    { id: 'committee', kEn: 'navCommitteeEn', kHi: 'navCommitteeHi' },
    { id: 'president', kEn: 'navPresidentEn', kHi: 'navPresidentHi' },
  ]},
  { id: 'committee', kEn: 'navCommitteeEn', kHi: 'navCommitteeHi' },
  { id: 'elections', kEn: 'navElectionsEn', kHi: 'navElectionsHi' },
  { id: 'documents', kEn: 'navDocumentsEn', kHi: 'navDocumentsHi' },
  { id: 'circulars', kEn: 'navCircularsEn', kHi: 'navCircularsHi' },
  { id: 'activities', kEn: 'navActivitiesEn', kHi: 'navActivitiesHi' },
  { id: 'events', kEn: 'navEventsEn', kHi: 'navEventsHi', children: [
    { id: 'events', kEn: 'navEventsUpcomingEn', kHi: 'navEventsUpcomingHi' },
    { id: 'events', kEn: 'navEventsStateEn', kHi: 'navEventsStateHi' },
    { id: 'events', kEn: 'navEventsNationalEn', kHi: 'navEventsNationalHi' },
  ]},
  { id: 'results', kEn: 'navResultsEn', kHi: 'navResultsHi' },
  { id: 'athletes', kEn: 'navAthletesEn', kHi: 'navAthletesHi' },
  { id: 'gallery', kEn: 'navGalleryEn', kHi: 'navGalleryHi', children: [
    { id: 'gallery', kEn: 'navGalleryEventEn', kHi: 'navGalleryEventHi' },
    { id: 'gallery', kEn: 'navGalleryMediaEn', kHi: 'navGalleryMediaHi' },
  ]},
  { id: 'news', kEn: 'navNewsEn', kHi: 'navNewsHi' },
  { id: 'contact', kEn: 'navContactEn', kHi: 'navContactHi' },
];

function renderNav() {
  const nav = $('#mainNav');
  nav.innerHTML = '<ul>' + NAV.map((n) => {
    const label = t(DATA.settings[n.kEn], DATA.settings[n.kHi]);
    if (!n.children) return '<li><button type="button" data-go="' + n.id + '" class="' + (page === n.id ? 'active' : '') + '">' + label + '</button></li>';
    return '<li><button type="button" data-go="' + n.id + '">' + label + ' ▾</button>' +
      '<div class="dropdown">' + n.children.map((c) => '<button type="button" data-go="' + c.id + '">' + t(DATA.settings[c.kEn], DATA.settings[c.kHi]) + '</button>').join('') + '</div></li>';
  }).join('') + '</ul>';
  $('#footerLinks').innerHTML = NAV.map((n) => '<li><button type="button" data-go="' + n.id + '">' + t(DATA.settings[n.kEn], DATA.settings[n.kHi]) + '</button></li>').join('');
}

/* ------------------------------------------------------------------ render */
function render() {
  renderNav();
  const s = DATA.settings;
  $('#siteTitle').textContent = s.associationName.toUpperCase();
  $('#affiliationLine').textContent = s.affiliationLine;
  $('#footerName').textContent = s.associationName;
  $('#footerAffiliation').textContent = s.affiliationLine;
  $('#footerContact').innerHTML = '<strong>' + t(s.labelAddressEn, s.labelAddressHi) + ':</strong> ' + esc(s.address) + '<br>' +
    '<strong>' + t(s.labelPhoneEn, s.labelPhoneHi) + ':</strong> ' + esc(s.phone) + '<br>' +
    '<strong>' + t(s.labelEmailEn, s.labelEmailHi) + ':</strong> ' + esc(s.email) + '<br>' +
    '<strong>' + t(s.labelTimingEn, s.labelTimingHi) + ':</strong> ' + esc(s.officeHours);
  $('#langToggle').textContent = lang === 'en' ? 'हिंदी' : 'English';
  document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  document.querySelectorAll('[data-en]').forEach((el) => { el.textContent = t(el.dataset.en, el.dataset.hi); });
  const fq = $('#footerQuickLinks'); if (fq) fq.textContent = t(s.footerQuickLinksEn, s.footerQuickLinksHi);
  const fg = $('#footerGetInTouch'); if (fg) fg.textContent = t(s.headingGetInTouchEn, s.headingGetInTouchHi);
  const mt = $('#menuToggle'); if (mt) mt.textContent = '☰ ' + t(s.menuLabelEn, s.menuLabelHi);
  document.title = s.associationName;
  const md = document.querySelector('meta[name="description"]'); if (md) md.setAttribute('content', s.siteDescription);
  const fn = PAGES[page] || pageHome;
  $('#page').innerHTML = fn();
  bindPage();
  startHero();
}

function startHero() {
  if (heroTimer) { clearInterval(heroTimer); heroTimer = null; }
  if (page !== 'home' || !DATA.slides.length) return;
  heroTimer = setInterval(() => {
    heroIdx = (heroIdx + 1) % DATA.slides.length;
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('[data-hero]');
    slides.forEach((el, i) => el.classList.toggle('active', i === heroIdx));
    dots.forEach((el, i) => el.classList.toggle('on', i === heroIdx));
  }, 5000);
}

function bindPage() {
  document.querySelectorAll('[data-go]').forEach((el) => {
    el.addEventListener('click', () => go(el.dataset.go));
  });
  document.querySelectorAll('[data-hero]').forEach((el) => {
    el.addEventListener('click', () => {
      heroIdx = Number(el.dataset.hero);
      document.querySelectorAll('.hero-slide').forEach((s, i) => s.classList.toggle('active', i === heroIdx));
      document.querySelectorAll('[data-hero]').forEach((d, i) => d.classList.toggle('on', i === heroIdx));
    });
  });
  document.querySelectorAll('[data-tab]').forEach((el) => {
    el.addEventListener('click', () => { eventTab = el.dataset.tab; render(); });
  });
  document.querySelectorAll('[data-gtab]').forEach((el) => {
    el.addEventListener('click', () => { galleryTab = el.dataset.gtab; render(); });
  });
  const form = $('#contactForm');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const note = $('#formNote');
      const data = Object.fromEntries(new FormData(form).entries());
      if (!API_BASE) {
        note.hidden = false;
        note.textContent = t(DATA.settings.formOfflineEn, DATA.settings.formOfflineHi);
        return;
      }
      try {
        const res = await fetch(API_BASE + '/api/messages', {
          method: 'POST', headers: { 'content-type': 'application/json' },
          body: JSON.stringify(data)
        });
        const d = await res.json();
        note.hidden = false;
        note.textContent = d.ok
          ? t(DATA.settings.formSuccessEn, DATA.settings.formSuccessHi)
          : (d.error || t(DATA.settings.formErrorEn, DATA.settings.formErrorHi));
        if (d.ok) form.reset();
      } catch (err) {
        note.hidden = false;
        note.textContent = t(DATA.settings.formSendFailEn, DATA.settings.formSendFailHi);
      }
    });
  }
}

/* -------------------------------------------------------------------- init */
document.addEventListener('DOMContentLoaded', () => {
  $('#year').textContent = new Date().getFullYear();
  // Admin link is intentionally hidden from the public site — Admin Panel
  // is opened only via the backend /admin URL.
  const adminLink = $('#adminLink');
  if (adminLink) {
    if (API_BASE) {
      adminLink.href = API_BASE + '/admin';
    } else {
      adminLink.href = '#';
      adminLink.addEventListener('click', (e) => {
        e.preventDefault();
        alert(t(DATA.settings.adminPanelNeededEn, DATA.settings.adminPanelNeededHi));
      });
    }
  }
  // Logo click (header + footer, both logos) always goes to Home, top.
  ['logoBtn', 'iaLogoBtn', 'footerLogoBtn', 'footerIaLogoBtn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => go('home'));
  });
  $('#menuToggle').addEventListener('click', () => {
    const nav = $('#mainNav');
    nav.classList.toggle('open');
    $('#menuToggle').setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
  });
  $('#langToggle').addEventListener('click', () => { lang = lang === 'en' ? 'hi' : 'en'; render(); });
  document.querySelectorAll('.main-nav li').forEach((li) => {
    const btn = li.querySelector(':scope > button');
    if (btn && li.querySelector('.dropdown')) {
      btn.addEventListener('click', (e) => {
        if (window.innerWidth <= 700) { e.stopPropagation(); li.classList.toggle('open'); }
      });
    }
  });
  render();
  loadLive();
});

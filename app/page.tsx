"use client";
import { useState, useEffect } from "react";
import galleryPhotos from "./gallery-photos.json";

const content = {
 en:{nav:["Home","About us","Campuses","Programmes","Admissions","Activities","Gallery","Contact"],welcome:"Welcome to Sunshine Academy",hero:"Building bright futures through excellence",intro:"A welcoming environment where children learn, grow, and discover their full potential.",discover:"Discover our school",about:"Since January 2015, Sunshine Academy has welcomed nursery and primary learners in Rusizi, Rwanda.",campus:"Two campuses, one vision",programmes:["Nursery education","Primary education"],descriptions:["Learning through play, discovery and creativity.","Building strong academic foundations and practical skills."],admissions:"Visit our school to learn about available places and registration.",activities:"Traditional and modern dance, crafts, gardening and practical learning projects.",contact:"Visit us at either campus in Rusizi District, Western Province, Rwanda.",motto:"We strive for excellence!",numbers:"Sunshine Academy in numbers",stats:["Learners","Campuses","Established","Years of excellence"],apply:"Apply for admission",projects:["Practical skills","Arts & culture","Agriculture & poultry"],all:"All photos",labels:["School life","Graduation & achievements","Celebrations & special events","Sports & clubs","Arts & culture","Practical skills & entrepreneurship","Agriculture & poultry","School meals & nutrition","Educational Trips & Outdoor Adventures"],close:"Close",previous:"Previous",next:"Next",soon:"Photos coming soon."},
 fr:{nav:["Accueil","À propos","Campus","Programmes","Inscriptions","Activités","Galerie","Contact"],welcome:"Bienvenue à Sunshine Academy",hero:"Construisons un avenir radieux par l’excellence",intro:"Un environnement accueillant où les enfants apprennent, grandissent et découvrent tout leur potentiel.",discover:"Découvrir notre école",about:"Depuis janvier 2015, Sunshine Academy accueille les élèves de maternelle et du primaire à Rusizi, au Rwanda.",campus:"Deux campus, une vision",programmes:["Éducation maternelle","Éducation primaire"],descriptions:["Apprendre par le jeu, la découverte et la créativité.","Acquérir des bases scolaires solides et des compétences pratiques."],admissions:"Visitez notre école pour connaître les places disponibles et les modalités d'admission.",activities:"Danse traditionnelle et moderne, travaux manuels, jardinage et projets d'apprentissage pratique.",contact:"Retrouvez-nous dans nos deux campus du district de Rusizi, Province de l'Ouest, Rwanda.",motto:"We strive for excellence!",numbers:"Sunshine Academy en chiffres",stats:["Élèves","Campus","Création","Années d'excellence"],apply:"Demande d'inscription",projects:["Compétences pratiques","Arts et culture","Agriculture et aviculture"],all:"Toutes les photos",labels:["Vie scolaire","Diplômes et distinctions","Fêtes et événements spéciaux","Sports et clubs","Arts et culture","Compétences pratiques et entrepreneuriat","Agriculture et aviculture","Repas et nutrition","Sorties éducatives et aventures en plein air"],close:"Fermer",previous:"Précédent",next:"Suivant",soon:"Photos à venir."},
 rw:{nav:["Ahabanza","Ibyerekeye ishuri","Amashami","Amasomo","Kwiyandikisha","Ibikorwa","Amafoto","Twandikire"],welcome:"Murakaza neza muri Sunshine Academy",hero:"Twubaka ejo hazaza heza",intro:"Ahantu heza kandi hakira abana, aho bigira, bakurira kandi bavumbura ubushobozi bwabo bwose.",discover:"Menya ishuri ryacu",about:"Kuva muri Mutarama 2015, Sunshine Academy yakira abana bo mu mashuri y'incuke n'abanza mu karere ka Rusizi, mu Rwanda.",campus:"Amashami abiri, icyerekezo kimwe",programmes:["Amashuri y'incuke","Amashuri abanza"],descriptions:["Kwiga binyuze mu mikino, kuvumbura no guhanga.","Kubaka ubumenyi bukomeye n'ubushobozi ngiro."],admissions:"Sura ishuri ryacu kugira ngo umenye imyanya ihari n'uburyo bwo kwiyandikisha.",activities:"Imbyino gakondo n'izigezweho, ubukorikori, ubuhinzi n'imishinga yo kwiga binyuze mu bikorwa.",contact:"Dusure ku mashami yacu mu karere ka Rusizi, Intara y'Iburengerazuba, mu Rwanda.",motto:"We strive for excellence!",numbers:"Sunshine Academy mu mibare",stats:["Abanyeshuri","Amashami","Umwaka ryashinzwe","Imyaka y'uburezi"],apply:"Kwiyandikisha",projects:["Ubumenyi ngiro","Ubuhanzi n'umuco","Ubuhinzi n'ubworozi"],all:"Amafoto yose",labels:["Ubuzima ku ishuri","Impamyabumenyi n'ibihembo","Ibirori n'ibikorwa byihariye","Imikino n'amatsinda","Ubuhanzi n'umuco","Ubumenyi ngiro no kwihangira imirimo","Ubuhinzi n'ubworozi bw'inkoko","Amafunguro ku ishuri","Ingendo shuri n’ibikorwa byo hanze"],close:"Funga",previous:"Ibanjirije",next:"Ikurikira",soon:"Amafoto azashyirwaho."}
};
const aboutContent = {
  "en": [
    [
      "Our History",
      "Founded on 15 January 2015 in Kamembe, Rusizi District, Sunshine Academy began with approximately 80 learners and a strong commitment to quality education. Through dedication, visionary leadership and the continuous pursuit of excellence, it has grown into one of Rwanda’s leading nursery and primary schools.",
      "In 2023, the Gihundwe-Karushaririza campus was established and accredited. Today, over 900 learners attend our two campuses, and more than 1,300 learners have received their education at Sunshine Academy since its establishment.",
      "Outstanding national examination results place our school among the top performers regionally and nationally. Our reputation for excellence, discipline, innovation and holistic education makes us a preferred choice for parents, educators and expatriate families from Asia, Europe and Africa, particularly Rwanda’s neighbouring countries."
    ],
    [
      "Our Vision",
      "To become a leading educational institution of international standards, recognised for academic excellence, innovation, character development and the preparation of responsible global citizens capable of transforming society."
    ],
    [
      "Our Mission",
      "To provide high-quality, inclusive and holistic education in a safe, nurturing and inspiring environment where every child can discover, develop and achieve their full potential.",
      "We equip learners with academic knowledge, practical skills, creativity, moral values and confidence to succeed in a rapidly changing world."
    ],
    [
      "Our Core Values",
      "Excellence: Pursuing the highest standards in education and school life.",
      "Integrity: Honesty, transparency and strong moral principles.",
      "Discipline: Responsibility, self-control and commitment.",
      "Respect: Human dignity, diversity and cultural differences.",
      "Innovation: Creativity, curiosity and critical thinking.",
      "Compassion: Kindness, empathy, generosity and solidarity.",
      "Responsibility: Accountability, independence and environmental awareness.",
      "Teamwork: Collaboration and mutual support.",
      "Resilience: Perseverance, confidence and courage to overcome challenges."
    ],
    [
      "Our Educational Philosophy",
      "Education goes beyond the classroom and academic achievement. Every child has unique talents and potential, and our responsibility is to create an environment where they can flourish.",
      "Academic excellence",
      "Moral and character development",
      "Practical and entrepreneurial skills",
      "Creativity, arts and culture",
      "Technology and innovation",
      "Physical, emotional and social well-being",
      "Environmental awareness and sustainable development",
      "Leadership and global citizenship",
      "We educate not only for examinations but also for life."
    ],
    [
      "A Message from the Founder",
      "At Sunshine Academy, we believe that every child deserves the opportunity to learn, grow and shine. Our commitment is to nurture excellence, build character and prepare future generations to make a positive difference in the world."
    ],
    [
      "Our Achievements",
      "Outstanding national examination performance at regional and national levels.",
      "Recognition for academic excellence and contribution to educational development.",
      "More than 1,300 learners educated since 2015.",
      "Over 900 current learners across two campuses.",
      "Establishment and accreditation of Gihundwe-Karushaririza in 2023.",
      "Practical skills and entrepreneurship programmes.",
      "A multicultural community of local and international families.",
      "Strong and growing trust among parents and education professionals."
    ],
    [
      "Our Future",
      "Developing modern educational infrastructure.",
      "Expanding access to high-quality education.",
      "Introducing internationally recognised educational programmes.",
      "Establishing Sunshine International School.",
      "Progressively expanding into secondary education.",
      "Strengthening science, technology and digital learning.",
      "Developing entrepreneurship and practical skills.",
      "Promoting environmental sustainability.",
      "Building national and international educational partnerships.",
      "Our ambition is to become a centre of educational excellence serving Rwanda, Africa and the global community."
    ]
  ],
  "fr": [
    [
      "Notre histoire",
      "Fondée le 15 janvier 2015 à Kamembe, dans le district de Rusizi, Sunshine Academy a commencé avec environ 80 élèves et un engagement fort envers une éducation de qualité. Grâce à son dévouement, à sa vision et à sa quête d’excellence, elle est devenue une école maternelle et primaire de référence au Rwanda.",
      "En 2023, le campus de Gihundwe-Karushaririza a été créé et agréé. Aujourd’hui, plus de 900 élèves fréquentent nos deux campus et plus de 1 300 élèves ont étudié dans notre école depuis sa création.",
      "Ses excellents résultats aux examens nationaux la placent parmi les meilleures écoles de la région et du pays. Sa réputation en matière d’excellence, de discipline, d’innovation et d’éducation intégrale en fait un choix privilégié des parents, des enseignants et des familles expatriées d’Asie, d’Europe et d’Afrique, notamment des pays limitrophes du Rwanda."
    ],
    [
      "Notre vision",
      "Devenir une institution éducative de référence aux standards internationaux, reconnue pour son excellence académique, son innovation, la formation du caractère et la préparation de citoyens du monde responsables, capables de transformer la société."
    ],
    [
      "Notre mission",
      "Offrir une éducation intégrale, inclusive et de qualité dans un environnement sûr, bienveillant et stimulant où chaque enfant peut découvrir, développer et réaliser son potentiel.",
      "Transmettre les connaissances, les compétences pratiques, la créativité, les valeurs morales et la confiance nécessaires pour réussir dans un monde en évolution."
    ],
    [
      "Nos valeurs fondamentales",
      "Excellence : viser les plus hauts standards éducatifs.",
      "Intégrité : honnêteté, transparence et principes moraux.",
      "Discipline : responsabilité, maîtrise de soi et engagement.",
      "Respect : dignité humaine, diversité et différences culturelles.",
      "Innovation : créativité, curiosité et esprit critique.",
      "Compassion : bienveillance, empathie, générosité et solidarité.",
      "Responsabilité : autonomie, engagement et conscience environnementale.",
      "Esprit d’équipe : collaboration et soutien mutuel.",
      "Résilience : persévérance, confiance et courage face aux défis."
    ],
    [
      "Notre philosophie éducative",
      "L’éducation dépasse la salle de classe et la réussite scolaire. Chaque enfant possède des talents uniques que nous devons aider à s’épanouir.",
      "Excellence académique",
      "Formation morale et du caractère",
      "Compétences pratiques et entrepreneuriales",
      "Créativité, arts et culture",
      "Technologie et innovation",
      "Bien-être physique, émotionnel et social",
      "Environnement et développement durable",
      "Leadership et citoyenneté mondiale",
      "Nous éduquons non seulement pour les examens, mais aussi pour la vie."
    ],
    [
      "Un mot du fondateur",
      "À Sunshine Academy, nous croyons que chaque enfant mérite la possibilité d’apprendre, de grandir et de briller. Nous nous engageons à cultiver l’excellence, à former le caractère et à préparer les générations futures à contribuer positivement au monde."
    ],
    [
      "Nos réalisations",
      "Excellents résultats aux examens nationaux, dans la région et le pays.",
      "Reconnaissance de l’excellence académique et de la contribution à l’éducation.",
      "Plus de 1 300 élèves formés depuis 2015.",
      "Plus de 900 élèves actuellement sur deux campus.",
      "Création et agrément du campus de Gihundwe-Karushaririza en 2023.",
      "Programmes de compétences pratiques et d’entrepreneuriat.",
      "Communauté multiculturelle de familles locales et internationales.",
      "Confiance croissante des parents et des professionnels de l’éducation."
    ],
    [
      "Notre avenir",
      "Développer des infrastructures éducatives modernes.",
      "Élargir l’accès à une éducation de qualité.",
      "Introduire des programmes reconnus internationalement.",
      "Créer Sunshine International School.",
      "Étendre progressivement l’offre au secondaire.",
      "Renforcer les sciences, la technologie et le numérique.",
      "Développer l’entrepreneuriat et les compétences pratiques.",
      "Promouvoir le développement durable.",
      "Construire des partenariats éducatifs nationaux et internationaux.",
      "Notre ambition est de devenir un centre d’excellence au service du Rwanda, de l’Afrique et du monde."
    ]
  ],
  "rw": [
    [
      "Amateka yacu",
      "Sunshine Academy yashinzwe ku wa 15 Mutarama 2015 i Kamembe mu karere ka Rusizi, itangirana abanyeshuri bagera kuri 80, igamije gutanga uburezi bufite ireme. Kubera ubwitange, icyerekezo no guharanira indashyikirwa, yabaye rimwe mu mashuri y’incuke n’abanza akomeye mu Rwanda.",
      "Mu 2023 ishami rya Gihundwe-Karushaririza ryashinzwe kandi ryemererwa gukora. Ubu amashami yacu abiri yigamo abanyeshuri barenga 900, kandi abarenga 1 300 bamaze kwiga mu ishuri ryacu kuva ryashingwa.",
      "Ibisubizo byiza mu bizamini bya Leta bituma ishuri riba mu mashuri y’indashyikirwa mu karere no mu gihugu. Uburezi bufite ireme, ikinyabupfura no guhanga udushya bituma rikundwa n’ababyeyi, abarimu n’imiryango ituruka muri Aziya, i Burayi no muri Afurika, cyane cyane mu bihugu bituranye n’u Rwanda."
    ],
    [
      "Icyerekezo cyacu",
      "Kuba ikigo cy’uburezi cy’indashyikirwa kigendera ku bipimo mpuzamahanga, kizwiho ireme ry’uburezi, guhanga udushya, uburere bwiza no gutegura abaturage b’isi bashoboye guhindura sosiyete."
    ],
    [
      "Intego yacu",
      "Gutanga uburezi bufite ireme, budaheza kandi bwuzuye, ahantu hatekanye kandi hashishikariza buri mwana kuvumbura no guteza imbere ubushobozi bwe.",
      "Guha abanyeshuri ubumenyi, ubushobozi ngiro, guhanga, indangagaciro n’icyizere cyo gutsinda mu isi ihinduka."
    ],
    [
      "Indangagaciro zacu",
      "Indashyikirwa: guharanira ireme rihanitse.",
      "Ubunyangamugayo: ukuri no gukorera mu mucyo.",
      "Ikinyabupfura: kwigenzura no kwitanga.",
      "Kubaha: agaciro ka muntu n’ubudasa.",
      "Guhanga udushya: amatsiko no gutekereza byimbitse.",
      "Impuhwe: ineza, ubuntu n’ubufatanye.",
      "Inshingano: kwigenga no kubungabunga ibidukikije.",
      "Gukorera hamwe: gufatanya no gushyigikirana.",
      "Kwihangana: ubutwari n’icyizere mu guhangana n’imbogamizi."
    ],
    [
      "Uburyo bwacu bwo kwigisha",
      "Uburezi burenze amasomo n’ibizamini. Buri mwana afite impano zihariye tugomba kumufasha guteza imbere.",
      "Ireme ry’amasomo",
      "Uburere n’indangagaciro",
      "Ubumenyi ngiro no kwihangira imirimo",
      "Ubuhanzi n’umuco",
      "Ikoranabuhanga no guhanga udushya",
      "Ubuzima bw’umubiri, amarangamutima n’imibanire",
      "Kubungabunga ibidukikije n’iterambere rirambye",
      "Ubuyobozi n’ubwenegihugu bw’isi",
      "Twigisha abana atari ugutsinda ibizamini gusa, ahubwo no kubategurira ubuzima."
    ],
    [
      "Ubutumwa bw’uwashinze ishuri",
      "Muri Sunshine Academy, twemera ko buri mwana akwiriye amahirwe yo kwiga, gukura no kugera ku ntego ze. Duharanira indashyikirwa, uburere bwiza no gutegura ab’igihe kizaza kugira uruhare rwiza mu isi."
    ],
    [
      "Ibyo twagezeho",
      "Ibisubizo by’indashyikirwa mu bizamini bya Leta mu karere no mu gihugu.",
      "Kumenyekana kubera ireme ry’uburezi n’uruhare mu iterambere ryabwo.",
      "Abanyeshuri barenga 1 300 bize hano kuva mu 2015.",
      "Abanyeshuri barenga 900 mu mashami abiri.",
      "Ishami rya Gihundwe-Karushaririza ryashinzwe kandi ryemererwa gukora mu 2023.",
      "Gahunda z’ubumenyi ngiro no kwihangira imirimo.",
      "Imiryango yo mu Rwanda no mu mahanga ifite imico itandukanye.",
      "Icyizere cy’ababyeyi n’abakora mu burezi."
    ],
    [
      "Ejo hazaza hacu",
      "Kubaka inyubako z’uburezi zigezweho.",
      "Kwagura amahirwe yo kubona uburezi bufite ireme.",
      "Gutangiza gahunda z’amasomo zemewe ku rwego mpuzamahanga.",
      "Gushinga Sunshine International School.",
      "Kwagura ishuri rikagera ku mashuri yisumbuye.",
      "Guteza imbere siyansi n’ikoranabuhanga.",
      "Guteza imbere kwihangira imirimo n’ubumenyi ngiro.",
      "Guteza imbere ibidukikije n’iterambere rirambye.",
      "Gufatanya n’ibigo by’uburezi byo mu gihugu no mu mahanga.",
      "Intego yacu ni ukuba ikigo cy’indashyikirwa gifasha u Rwanda, Afurika n’isi."
    ]
  ]
};

const educationContent = {"en": [["Daycare", "Little steps, big beginnings.", "Welcome to a world of warmth, care and discovery, where our youngest children feel safe and encouraged to take their first steps towards learning. A French-speaking environment.", "A French-speaking environment."], ["Nursery School", "Where curiosity blossoms into confidence.", "Welcome to a joyful world of imagination, creativity and discovery, where children learn through play and build strong foundations for a bright future. French-medium education.", "French-medium education."], ["Primary School", "Building knowledge, character and excellence.", "Welcome to an inspiring environment where every child is encouraged to excel academically, develop practical skills and discover their talents. Rwanda National Curriculum (REB), taught in English, with French taught continuously throughout the primary years.", "Rwanda National Curriculum (REB), taught in English, with French taught continuously throughout the primary years."], ["Secondary School — Coming soon", "Preparing tomorrow’s leaders.", "A new chapter is on the horizon. We look forward to empowering young minds through academic excellence, innovation and leadership.", ""]], "fr": [["Crèche", "Petits pas, grands débuts.", "Bienvenue dans un univers de douceur, de sécurité et de découverte, où les tout-petits font leurs premiers pas vers l’apprentissage. Un environnement francophone.", "Un environnement francophone."], ["Maternelle", "La curiosité fait grandir la confiance.", "Bienvenue dans un univers joyeux de créativité et de découverte, où les enfants apprennent par le jeu et construisent les bases de leur avenir. Un enseignement en français.", "Un enseignement en français."], ["Primaire", "Construire le savoir, le caractère et l’excellence.", "Bienvenue dans un environnement stimulant où chaque enfant est encouragé à réussir, à développer ses compétences pratiques et à découvrir ses talents. Programme national rwandais (REB), dispensé en anglais, avec un enseignement continu du français tout au long du cycle primaire.", "Programme national rwandais (REB), dispensé en anglais, avec un enseignement continu du français tout au long du cycle primaire."], ["Secondaire — Bientôt", "Préparer les leaders de demain.", "Un nouveau chapitre se prépare. Nous souhaitons accompagner les jeunes vers l’excellence académique, l’innovation et le leadership.", ""]], "rw": [["Irera ry’abana bato", "Intambwe nto, intangiriro nziza.", "Murakaza neza ahantu harangwa n’urukundo, umutekano no kuvumbura, aho abana bato batangira kwiga. Abana barererwa mu rurimi rw’Igifaransa.", "Abana barererwa mu rurimi rw’Igifaransa."], ["Amashuri y’incuke", "Amatsiko abyara icyizere.", "Murakaza neza ahantu huzuye ibyishimo, guhanga no kuvumbura, aho abana bigira mu mikino bagategura ejo hazaza. Inyigisho zitangwa mu Gifaransa.", "Inyigisho zitangwa mu Gifaransa."], ["Amashuri abanza", "Ubumenyi, uburere n’indashyikirwa.", "Murakaza neza ahantu buri mwana ashishikarizwa gutsinda, guteza imbere ubumenyi ngiro no kuvumbura impano ze. Integanyanyigisho y’igihugu (REB) yigishwa mu Cyongereza, kandi Igifaransa kigakomeza kwigishwa mu byiciro byose by’amashuri abanza.", "Integanyanyigisho y’igihugu (REB) yigishwa mu Cyongereza, kandi Igifaransa kigakomeza kwigishwa mu byiciro byose by’amashuri abanza."], ["Amashuri yisumbuye — Vuba", "Gutegura abayobozi b’ejo hazaza.", "Icyiciro gishya kiri gutegurwa. Twifuza gufasha urubyiruko kugera ku ndashyikirwa mu masomo, guhanga udushya no kuyobora.", ""]]};
const aboutPhotoNames = ["about/history.jpg", "our vision/p6 clever.jpeg", "our mission/mission.jfif", "about/values.jpg", "our-educational-phylosophy/Sunshine Academy Robotics Lab-2.png", "a message from-the founder/founder.jfif", "our achievements/WhatsApp Image 2026-12-11 at 02.02.48.jpeg", "our-future/Sunshine Academy Future Campus.png"];
const programmePhotoNames = ["day-care/daycare.jpg", "nurseries/nursery.jpg", "about/primary.jpg", "secondary-school/Sunshine Academy Robotics Lab-1.png"];
function SectionPhoto({src,label,lang}:{src:string;label:string;lang:keyof typeof content}) {
 const [failed,setFailed]=useState(false);
 return <div className="relative mb-7 mx-auto flex aspect-[16/7] max-h-[420px] w-full items-center justify-center overflow-hidden rounded-xl bg-[#EDE0CC] text-[#123c65]">
 {(failed||!src)?<div className="p-5 text-center text-base"><span aria-hidden="true" className="mb-2 block text-2xl">▧</span>{lang==="en"?"Photo to be added":lang==="fr"?"Photo à ajouter":"Ifoto izashyirwaho"}<span className="mt-1 block text-base">{label}</span></div>:<img src={src} alt={label} loading="lazy" onError={()=>setFailed(true)} className="h-full w-full object-cover"/>}
 </div>;
}

const ids=["home","about","campuses","programmes","admissions","activities","gallery","contact"];
const categories=["life","graduation","celebrations","sports","arts","skills","agriculture","meals","trips","community","other"];
const slides = ["1.jpg","2.jpg","3.jpg","4.jpeg","5.jpeg","6.jpg","7.jpg","8.jpg","9.jpg","10.jpeg","11.jpg","12.jpg","13.jpg","14.jpg","16.jpg"];
const contactText = {
  "en": {
    "campuses": "Campus contacts",
    "admin": "Administrator",
    "note": "When the campus contacts are unavailable, please contact the School Administration on:",
    "email": "Email address",
    "heading": "Send us a message",
    "name": "Full name",
    "phone": "Phone number",
    "campus": "Preferred campus",
    "general": "General enquiry",
    "subject": "Subject",
    "choose": "Select a subject",
    "topics": [
      "Admissions and registration",
      "School fees",
      "Academic programmes",
      "School visit",
      "Partnerships and sponsorships",
      "Suggestions and feedback",
      "Other enquiries"
    ],
    "message": "Your message",
    "privacy": "Your details will be sent through FormSubmit to the school to respond to your enquiry. Please do not include sensitive information.",
    "send": "Send message"
  },
  "fr": {
    "campuses": "Contacts des campus",
    "admin": "Administration",
    "note": "Lorsque les contacts des campus ne sont pas joignables, veuillez contacter l’administration de l’école aux numéros suivants :",
    "email": "Adresse e-mail",
    "heading": "Envoyez-nous un message",
    "name": "Nom complet",
    "phone": "Téléphone",
    "campus": "Campus souhaité",
    "general": "Demande générale",
    "subject": "Objet",
    "choose": "Choisir un objet",
    "topics": [
      "Admissions et inscriptions",
      "Frais scolaires",
      "Programmes scolaires",
      "Visite de l’école",
      "Partenariats et parrainage",
      "Suggestions et commentaires",
      "Autres demandes"
    ],
    "message": "Votre message",
    "privacy": "Vos coordonnées seront transmises via FormSubmit à l’école pour répondre à votre demande. Ne communiquez pas de données sensibles.",
    "send": "Envoyer le message"
  },
  "rw": {
    "campuses": "Telefoni z’amashami",
    "admin": "Ubuyobozi",
    "note": "Iyo mutabashije kubona abo ku mashami, mwavugana n’ubuyobozi bw’ishuri kuri nimero zikurikira:",
    "email": "Imeyili",
    "heading": "Twoherereze ubutumwa",
    "name": "Amazina yose",
    "phone": "Nimero ya telefoni",
    "campus": "Ishami mwifuza",
    "general": "Ikibazo rusange",
    "subject": "Impamvu",
    "choose": "Hitamo impamvu",
    "topics": [
      "Kwakira no kwandikisha abanyeshuri",
      "Amafaranga y’ishuri",
      "Gahunda z’amasomo",
      "Gusura ishuri",
      "Ubufatanye n’inkunga",
      "Ibitekerezo n’inama",
      "Ibindi bibazo"
    ],
    "message": "Ubutumwa bwawe",
    "privacy": "Amakuru yawe azanyuzwa kuri FormSubmit agezwe ku ishuri kugira ngo risubize ikibazo cyawe. Ntushyiremo amakuru y’ibanga.",
    "send": "Ohereza ubutumwa"
  }
};
const fieldClass="mt-1 block w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-800";

function Registration({lang}:{lang:keyof typeof content}) {
 const r = {
 en:["Online registration","Child’s full name","Date of birth","Gender","Female","Male","Preferred campus","Class requested","Academic year","Previous school (optional)","Parent or guardian’s full name","Relationship to child","Telephone / WhatsApp","Email (optional)","Residential address","Registration fee","Payment method","Merchant code","MoMo transfer","Transaction reference","I am the parent or authorised guardian and agree to the school processing these details for admissions.","Preview only — online submissions and payments are not yet enabled. Do not enter real personal information or pay until the school confirms availability.","Submit registration (not yet available)","Select","Daycare","Payment and admission are subject to school verification."],
 fr:["Inscription en ligne","Nom complet de l’enfant","Date de naissance","Sexe","Féminin","Masculin","Campus souhaité","Classe demandée","Année scolaire","École précédente (facultatif)","Nom du parent ou tuteur","Lien avec l’enfant","Téléphone / WhatsApp","E-mail (facultatif)","Adresse de résidence","Frais d’inscription","Mode de paiement","Code marchand","Transfert MoMo","Référence de transaction","Je suis le parent ou tuteur autorisé et consens au traitement de ces données pour l’admission.","Aperçu uniquement : les inscriptions et paiements en ligne ne sont pas encore activés. Ne saisissez pas de données réelles et ne payez pas avant confirmation de l’école.","Envoyer (bientôt disponible)","Choisir","Crèche","Le paiement et l’admission sont soumis à la vérification de l’école."],
 rw:["Kwiyandikisha kuri interineti","Amazina yose y’umwana","Itariki y’amavuko","Igitsina","Gore","Gabo","Ishami mwifuza","Icyiciro mwifuza","Umwaka w’amashuri","Ishuri yabanje kwigamo (si ngombwa)","Amazina y’umubyeyi cyangwa umurinzi","Isano n’umwana","Telefoni / WhatsApp","Imeyili (si ngombwa)","Aho mutuye","Amafaranga yo kwiyandikisha","Uburyo bwo kwishyura","Kode y’umucuruzi","Kohereza MoMo","Nimero y’igikorwa cyo kwishyura","Ndi umubyeyi cyangwa umurinzi wemewe kandi nemeye ko ishuri rikoresha aya makuru mu kwandikisha umwana.","Igerageza gusa: kwiyandikisha no kwishyura kuri interineti ntibiratangira. Ntimushyiremo amakuru nyayo cyangwa ngo mwishyure mbere y’uko ishuri ribyemeza.","Ohereza (ntibiratangira)","Hitamo","Irera ry’abana bato","Ishuri rigomba kugenzura ubwishyu no kwemeza iyakirwa ry’umwana."]
 }[lang];
 const [level,setLevel]=useState(""); const [method,setMethod]=useState("merchant");
 return <section id="registration" className="mt-10 scroll-mt-48 rounded-2xl bg-white p-5 text-slate-800 md:p-8">
 <h3 className="text-2xl md:text-[36px] font-bold text-[#123c65]">{r[0]}</h3>
 <p className="my-4 rounded-lg bg-amber-100 p-4 text-amber-950" role="status">{r[21]}</p>
 <form onSubmit={e=>e.preventDefault()} className="space-y-5">
 <div className="grid gap-4 md:grid-cols-2">
 {[[1,"text"],[2,"date"],[10,"text"],[11,"text"],[12,"tel"],[13,"email"],[14,"text"],[8,"text"],[9,"text"]].map(([i,type])=><label key={i} className="block">{r[Number(i)]}<input disabled type={String(type)} className={fieldClass}/></label>)}
 <label>{r[3]}<select disabled className={fieldClass}><option>{r[23]}</option><option>{r[4]}</option><option>{r[5]}</option></select></label>
 <label>{r[6]}<select className={fieldClass} defaultValue=""><option value="">{r[23]}</option><option>Kamembe-Cyapa</option><option>Gihundwe-Karushaririza</option></select></label>
 <label>{r[7]}<select className={fieldClass} value={level} onChange={e=>setLevel(e.target.value)}><option value="">{r[23]}</option><option value="Daycare">{r[24]}</option>{["N1","N2","N3","P1","P2","P3","P4","P5","P6"].map(c=><option key={c}>{c}</option>)}</select></label>
 </div>
 <div className="rounded-xl bg-[#F8EED5] p-5"><p className="font-bold text-[#123c65]">{r[15]}</p><p className="text-3xl font-bold text-[#123c65]">{level?(level==="Daycare"?"20,000 RWF":"15,000 RWF"):"—"}</p></div>
 <label className="block">{r[16]}<select className={fieldClass} value={method} onChange={e=>setMethod(e.target.value)}><option value="merchant">{r[17]}</option><option value="transfer">{r[18]}</option></select></label>
 <div className="rounded-xl bg-yellow-300 p-5 text-[#123c65]"><strong>MTN MoMo</strong><p className="text-2xl font-bold">{method==="merchant"?"188500":"0783 872 757"}</p><p>{method==="merchant"?"SUNSHINE ACADEMY":"BIGIRIMANA ELIE"}</p></div>
 <label className="block">{r[19]}<input disabled className={fieldClass}/></label><label className="flex items-start gap-2"><input disabled type="checkbox" className="mt-1"/>{r[20]}</label><p>{r[25]}</p><button disabled type="submit" className="w-full rounded-lg bg-slate-400 px-6 py-3 font-bold text-white">{r[22]}</button>
 </form></section>;
}

export default function Home(){
 const [lang,setLang]=useState<keyof typeof content>("en"); const t=content[lang]; const ct=contactText[lang];
 const [open,setOpen]=useState(false); const [slide,setSlide]=useState(0); const [paused,setPaused]=useState(false);
 const [limit,setLimit]=useState(24); const [filter,setFilter]=useState("all"); const [selected,setSelected]=useState<number|null>(null);
 const visible=galleryPhotos.filter(p=>filter==="all"||p.category===filter);
 const label=(c:string)=>c==="community"?({en:"Community Service & Solidarity",fr:"Solidarité et service communautaire",rw:"Ubufatanye no gufasha abaturage"}[lang]):c==="other"?({en:"Other photos",fr:"Autres photos",rw:"Andi mafoto"}[lang]):t.labels[categories.indexOf(c)]||t.all;
 const photoLabel=(c:string)=>label(c);
 useEffect(()=>{if(paused||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const timer=window.setInterval(()=>setSlide(i=>(i+1)%slides.length),7000);return()=>window.clearInterval(timer);},[paused]);
 useEffect(()=>{if(selected===null||!visible.length)return;const handler=(e:KeyboardEvent)=>{if(e.key==="Escape")setSelected(null);if(e.key==="ArrowRight")setSelected(i=>i===null?null:(i+1)%visible.length);if(e.key==="ArrowLeft")setSelected(i=>i===null?null:(i+visible.length-1)%visible.length);};window.addEventListener("keydown",handler);return()=>window.removeEventListener("keydown",handler);},[selected,visible.length]);
 return <div lang={lang} className="min-h-screen bg-[#EDE0CC] text-slate-800">
 <header style={{backgroundColor:"#F8EED5"}} className="sticky top-0 z-50 bg-[#F8EED5] text-[#123c65] shadow-lg"><div className="flex w-full flex-wrap items-center justify-between gap-3 px-4 py-4 md:px-6"><a href="#home" className="flex items-center gap-3"><img
  src="/images/logo.png"
  alt="Sunshine Academy Logo"
  style={{backgroundColor:"#F8EED5"}}
  className="h-16 w-auto rounded-md bg-[#F8EED5] p-1 object-contain md:h-20"
/><span><strong className="block font-serif text-xl font-bold sm:text-3xl lg:text-[47px] leading-tight">Sunshine Academy</strong><small style={{color:"#B8860B"}} className="block font-serif text-base font-bold italic sm:text-lg lg:text-[20px] leading-tight">{t.motto}</small></span></a><div className="flex gap-2">{(["en","fr","rw"] as const).map(l=><button key={l} aria-pressed={lang===l} onClick={()=>setLang(l)} className={`rounded px-3 py-2 text-sm font-bold ${lang===l?"bg-yellow-300 text-[#123c65]":"border border-[#123c65]/40"}`}>{l.toUpperCase()}</button>)}<button aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)} className="rounded border px-3 lg:hidden">☰</button></div></div><nav className={`${open?"flex":"hidden"} w-full flex-col gap-2 bg-[#123c65] px-4 py-2 text-white md:px-6 lg:flex lg:flex-row lg:justify-between`}>{[0,3,2,1,4,5,6,7].map(i=><a key={ids[i]} href={`#${ids[i]}`} onClick={()=>setOpen(false)} style={{color:"#F8EED5"}} className="rounded px-2 py-2  font-bold uppercase tracking-wide hover:bg-[#EDE0CC]/10   lg:text-[20px]">{t.nav[i]}</a>)}</nav></header>
 <main><section id="home" className="relative isolate flex min-h-[540px] scroll-mt-48 items-center overflow-hidden bg-[#123c65] text-white md:min-h-[650px]"><div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden">{slides.map((photo,i)=><img key={photo} src={`/images/slideshow/${photo}`} alt="" className="absolute inset-0 h-full w-full object-cover motion-reduce:!transition-none motion-reduce:!transform-none" style={{opacity:slide===i?1:0,transform:slide===i?"scale(1.07)":"scale(1)",transition:"opacity 2000ms ease-in-out, transform 9000ms ease-out"}}/>)}</div><div className="absolute inset-0 -z-10" style={{background: "linear-gradient(to right, rgba(9,41,69,0.9) 0%, rgba(9,41,69,0.5) 50%, rgba(9,41,69,0.2) 100%)"}}/><div className="w-full px-4 py-20 md:px-6 md:py-24"><h1 className="mb-5 max-w-5xl font-serif text-3xl font-bold leading-tight text-yellow-300 sm:text-4xl lg:text-[57px]">{t.welcome.endsWith("Sunshine Academy") ? <>{t.welcome.slice(0, -"Sunshine Academy".length).trim()}<span className="block">Sunshine Academy</span></> : t.welcome}</h1><p style={{color:"#FFFFFF",fontFamily:"Arial, sans-serif"}} className="max-w-4xl text-xl font-bold italic leading-snug sm:text-2xl lg:text-3xl">{t.hero}</p><p style={{color:"#FFFFFF",fontFamily:"Arial, sans-serif",fontSize:"20px",fontWeight:400}} className="mt-6 max-w-xl leading-relaxed">{t.intro}</p><div className="mt-8 flex flex-wrap gap-4"><a href="#registration" className="rounded-lg bg-yellow-300 px-6 py-4 font-bold text-[#123c65]">{t.apply}</a><a href="#about" style={{color:"#FFFFFF"}} className="rounded-lg border border-white px-6 py-4 font-bold">{t.discover}</a></div><div className="mt-10 flex items-center gap-3">{slides.map((s,i)=><button key={s} aria-label={`${i+1}`} aria-pressed={slide===i} onClick={()=>setSlide(i)} className={`h-4 w-4 rounded-full border ${slide===i?"bg-yellow-300":"bg-[#EDE0CC]/40"}`}/>)}<button aria-label={paused?"Play":"Pause"} onClick={()=>setPaused(!paused)} className="rounded border px-3 py-1">{paused?"▶":"Ⅱ"}</button></div></div></section>
 <section id="about" style={{fontFamily:"Arial, sans-serif"}} className="scroll-mt-48 bg-[#F8EED5] px-4 py-16 md:px-6">
 <div className="mb-10 text-center"><p className="font-bold uppercase tracking-widest text-[#B8860B]  lg:text-[20px]">{t.motto}</p><h2 className="text-3xl md:text-[45px] mt-3   font-bold text-[#123c65]">{t.nav[1]} — Sunshine Academy</h2><p className="mt-3 text-lg italic text-[#123c65]">{lang==="en"?"Excellence in Education, Character and Innovation.":lang==="fr"?"Excellence dans l’éducation, le caractère et l’innovation.":"Indashyikirwa mu burezi, uburere no guhanga udushya."}</p></div>
 <div className="mb-12 grid grid-cols-2 gap-3 md:grid-cols-4">{["1,300+","900+","2","2015"].map((n,i)=><div key={n} className="rounded-xl bg-[#123c65] p-5 text-center text-base text-white"><strong className="block text-3xl md:text-[36px] font-bold text-yellow-300">{n}</strong><span>{i===0?(lang==="en"?"Learners educated":lang==="fr"?"Élèves formés":"Abanyeshuri bize hano"):t.stats[[0,0,1,2][i]]}</span></div>)}</div>
</section>
 <section id="programmes" style={{fontFamily:"Arial, sans-serif"}} className="w-full scroll-mt-48 bg-[#F8EED5] px-4 py-16 md:px-6"><div className="mx-auto max-w-6xl"><h2 className="text-3xl md:text-[45px] mb-10 text-center  font-bold text-[#123c65] ">{lang==="en"?"Our Educational Programmes":lang==="fr"?"Notre enseignement":"Ibyiciro by’amashuri yacu"}</h2><div className="mb-12 text-center"><h3 className="mb-5 text-2xl font-bold text-[#123c65] md:text-[30px]">{lang==="en"?"Quality education at every stage of childhood":lang==="fr"?"Une éducation de qualité à chaque étape de l’enfance":"Uburezi bufite ireme kuri buri cyiciro cy’imikurire y’umwana"}</h3><p className="mx-auto mb-4 max-w-5xl text-base leading-relaxed md:text-[20px]">{lang==="en"?"Sunshine Academy provides a nurturing and stimulating learning environment through its Day Care, Nursery and Primary School programmes. We are committed to supporting every child’s intellectual, emotional, social and physical development, laying a strong foundation for lifelong learning.":lang==="fr"?"Sunshine Academy offre un environnement bienveillant et stimulant à travers ses programmes de crèche, de maternelle et de primaire. Nous nous engageons à favoriser le développement intellectuel, émotionnel, social et physique de chaque enfant, en posant des bases solides pour un apprentissage tout au long de la vie.":"Sunshine Academy itanga uburezi n’uburere mu rwego rw’irera ry’abana bato, amashuri y’incuke n’amashuri abanza, mu buryo bushishikariza abana kwiga. Dushyigikira imikurire ya buri mwana mu bwenge, mu marangamutima, mu mibanire n’abandi no mu mikurire y’umubiri, tumutegurira gukomeza kwiga mu buzima bwe bwose."}</p><div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">{educationContent[lang].map(([heading,tagline,,languageNote],i)=><a key={i} href={`#programme-${i}`} className="rounded-xl border border-[#B8860B]/30 bg-white p-5 text-[#123c65] shadow-sm hover:border-[#B8860B]"><span aria-hidden="true" className="mb-3 block text-2xl text-[#B8860B]">{["♡","✿","▤","☆"][i]}</span><span className="block text-lg font-bold md:text-xl">{i===0&&lang==="en"?"Day Care":heading}</span><span className="mt-2 block text-sm leading-relaxed text-slate-600 md:text-base">{tagline}</span>{languageNote&&<span className="mt-3 block text-sm font-semibold leading-relaxed text-[#123c65] md:text-base">{languageNote}</span>}</a>)}</div><div className="mt-8 rounded-xl border border-[#B8860B]/30 bg-white p-6"><h3 className="mb-3 text-xl font-bold text-[#123c65] md:text-[26px]">{lang==="en"?"Our Vision for International Education":lang==="fr"?"Notre vision internationale":"Icyerekezo cyacu mpuzamahanga"}</h3><p className="mb-4 text-base leading-relaxed md:text-[20px]">{lang==="en"?"As part of our vision for continuous growth, we look forward to introducing our Secondary School programme in the near future.":lang==="fr"?"Dans le cadre de notre vision de développement continu, nous prévoyons d’ouvrir prochainement notre section secondaire.":"Mu rwego rwo gukomeza kwagura ibikorwa byacu, turateganya gutangiza amashuri yisumbuye mu gihe cya vuba."}</p><p className="text-base leading-relaxed md:text-[20px]">{lang==="en"?"We also plan to introduce an international curriculum, opening new educational opportunities and preparing our students to thrive in an increasingly interconnected world.":lang==="fr"?"Nous prévoyons également d’introduire un programme d’enseignement international afin d’offrir de nouvelles perspectives éducatives et de préparer nos élèves à évoluer dans un monde de plus en plus interconnecté.":"Duteganya kandi gutangiza integanyanyigisho mpuzamahanga kugira ngo twagure amahirwe yo kwiga kandi dutegurire abanyeshuri bacu kuzabasha kwiga no gukorera ku rwego mpuzamahanga."}</p></div></div><div className="flex flex-col gap-10">{educationContent[lang].map(([heading,tagline,description],i)=><article key={i} id={`programme-${i}`} className="scroll-mt-48 rounded-2xl border border-[#B8860B]/20 bg-white p-6 shadow-sm md:p-10"><h3 className="text-2xl md:text-[36px] mb-6 font-serif  font-bold text-[#123c65] ">{heading}</h3><SectionPhoto key={programmePhotoNames[i]} src={programmePhotoNames[i] ? `/images/${programmePhotoNames[i]}` : ""} label={heading} lang={lang}/>{i===3&&<p className="mb-5 text-sm italic opacity-80">{lang==="en"?"Concept illustration of our educational vision.":lang==="fr"?"Illustration conceptuelle de notre vision éducative.":"Ishusho igaragaza icyerekezo cyacu cy’uburezi."}</p>}<p className="mb-4 text-lg font-bold italic text-[#8B6508] md:text-xl">{tagline}</p><p className="text-base md:text-[20px] leading-relaxed">{description}</p></article>)}</div></div></section>
 <section id="campuses" className="scroll-mt-48 bg-slate-50 px-4 md:px-6 py-16"><div className="w-full"><h2 className="text-3xl md:text-[45px] mb-8  font-bold text-[#123c65]">{t.campus}</h2><div className="flex flex-col gap-8">{["Kamembe-Cyapa","Gihundwe-Karushaririza"].map((c,i)=><article key={c} className="rounded-2xl border-t-4 border-emerald-600 bg-[#EDE0CC] p-8 shadow"><span className="font-bold text-emerald-700">0{i+1}</span><h3 className="text-2xl md:text-[36px] mt-3  font-bold text-[#123c65]">{c}</h3><p className="mb-5 md:text-[20px]">Rusizi, Rwanda</p><SectionPhoto key={c} src={`/images/campuses/${i===0?"cyapa":"karushaririza"}.jpg`} label={c} lang={lang}/></article>)}</div></div></section>
 <section id="about-details" style={{fontFamily:"Arial, sans-serif"}} className="scroll-mt-48 bg-[#F8EED5] px-4 py-16 md:px-6">
 <div className="mx-auto max-w-6xl flex flex-col gap-10">{[2,1,0,3,4,5,6,7].map((i,position)=>{const [heading,...paragraphs]=aboutContent[lang][i];return <article key={i} className={`rounded-2xl border border-[#B8860B]/20 p-6 md:p-10 shadow-sm ${i===6?"bg-[#123c65] text-white":"bg-white text-slate-800"}`}>
 <h3 className={`text-2xl md:text-[36px] mb-6 font-serif   font-bold ${i===6?"text-yellow-300":"text-[#123c65]"}`}><span className="mr-3 text-lg text-[#B8860B]">0{position+1}</span>{heading}</h3>
 <SectionPhoto key={aboutPhotoNames[i]} src={aboutPhotoNames[i] ? `/images/${aboutPhotoNames[i]}` : ""} label={heading} lang={lang}/>{(i===4||i===7)&&<p className="mb-5 text-sm italic opacity-80">{lang==="en"?"Concept illustration of our educational vision.":lang==="fr"?"Illustration conceptuelle de notre vision éducative.":"Ishusho igaragaza icyerekezo cyacu cy’uburezi."}</p>}
 {i===3?<div className="flex flex-col gap-4">{paragraphs.map((p,j)=><div key={j} className="rounded-xl border-t-4 border-[#B8860B] bg-[#F8EED5] p-5"><strong className="text-lg md:text-xl text-[#123c65]">{p.split(":")[0]}</strong><p className="mt-2 text-base md:text-[20px] leading-relaxed">{p.split(":").slice(1).join(":").trim()}</p></div>)}</div>:<div className="space-y-5 text-base md:text-[20px] leading-relaxed">{paragraphs.map((p,j)=><p key={j}>{(i===6||i===7&&j<paragraphs.length-1||i===4&&j>0&&j<paragraphs.length-1)&&<span className="mr-2 font-bold text-[#B8860B]">•</span>}{p}</p>)}</div>}
 {i===5&&<p className="mt-8 rounded-xl border-l-4 border-[#B8860B] bg-[#F8EED5] p-6 text-xl md:text-[22px] font-bold text-[#123c65]">{lang==="en"?"Founder":lang==="fr"?"Fondateur":"Uwashinze ishuri"}</p>}
 {i===6&&<div className="mt-8 rounded-xl border border-yellow-300/50 bg-white/10 p-6"><p className="text-xl md:text-[22px] font-bold text-yellow-300">KAYONDO Edward</p><p className="mt-2 text-base text-white">{lang==="en"?"Principal":lang==="fr"?"Directeur de l’école (Principal)":"Umuyobozi w’ishuri"}</p></div>}
 <div className="clear-both"/></article>})}</div></section>
 <section id="admissions" className="scroll-mt-48 bg-[#176b49] px-4 md:px-6 py-16 text-white"><div className="w-full"><h2 className="text-3xl md:text-[45px]  font-bold text-yellow-300">{t.nav[4]}</h2><p className="mt-4 text-base md:text-[20px]">{t.admissions}</p><a href="#contact" className="mt-6 inline-block rounded-lg bg-yellow-300 px-6 py-3 font-bold text-[#123c65]">{t.nav[7]}</a><a href="#registration" className="ml-3 mt-6 inline-block rounded-lg bg-yellow-300 px-6 py-3 font-bold text-[#123c65]">{t.apply}</a><Registration lang={lang}/></div></section>
 <section id="activities" className="w-full scroll-mt-48 px-4 md:px-6 py-16"><h2 className="text-3xl md:text-[45px] mb-4  font-bold text-[#123c65]">{t.nav[5]}</h2><p className="mb-8 text-base md:text-[20px]">{t.activities}</p><div className="grid gap-6 md:grid-cols-3">{t.projects.map((p,i)=><article key={p} className="overflow-hidden rounded-xl border bg-slate-50"><img src={["/images/gallery/pratical-skills/soap.jpeg","/images/activities/arts-culture/0.jpg","/images/activities/agriculture%20and%20poultry/chiken.jpeg"][i]} alt={p} loading="lazy" className="aspect-video w-full object-cover"/><h3 className="text-2xl md:text-[36px] p-5  font-bold text-[#123c65]">{p}</h3></article>)}</div></section>
 <section id="gallery" className="scroll-mt-48 bg-slate-50 px-4 md:px-6 py-16"><div className="w-full"><h2 className="text-3xl md:text-[45px]  font-bold text-[#123c65]">{t.nav[6]}</h2><div className="my-8 flex flex-wrap gap-2">{["all",...categories.filter(c=>galleryPhotos.some(p=>p.category===c))].map(c=><button key={c} aria-pressed={filter===c} onClick={()=>{setFilter(c);setSelected(null);setLimit(24);}} className={`rounded-full border px-4 py-2 text-sm font-semibold ${filter===c?"bg-[#123c65] text-white":"bg-[#EDE0CC] text-[#123c65]"}`}>{label(c)}</button>)}</div>{!visible.length&&<p>{t.soon}</p>}<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visible.slice(0,limit).map((p,i)=><button key={p.src} onClick={()=>setSelected(i)} className="overflow-hidden rounded-2xl bg-[#EDE0CC] text-left shadow hover:shadow-lg"><img src={p.src} alt={photoLabel(p.category)} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover"/><span className="block p-4 font-semibold text-[#123c65]">{photoLabel(p.category)}</span></button>)}</div><p className="mt-5 text-center">{Math.min(limit,visible.length)} / {visible.length}</p>{limit<visible.length&&<button onClick={()=>setLimit(n=>n+24)} className="mx-auto mt-4 block rounded-lg bg-[#123c65] px-6 py-3 font-bold text-white">{lang==="en"?"Load more photos":lang==="fr"?"Afficher plus de photos":"Reba andi mafoto"}</button>}</div></section>
 {selected!==null&&visible[selected]&&<div role="dialog" aria-modal="true" aria-label={t.nav[6]} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 p-4 text-white" onClick={()=>setSelected(null)}><button autoFocus onClick={()=>setSelected(null)} className="absolute right-4 top-4 rounded border px-4 py-2">{t.close} ×</button><img src={visible[selected].src} alt={photoLabel(visible[selected].category)} className="max-h-[72vh] max-w-full object-contain" onClick={e=>e.stopPropagation()}/><div className="mt-4 flex items-center gap-4" onClick={e=>e.stopPropagation()}><button className="rounded border px-3 py-2" onClick={()=>setSelected((selected+visible.length-1)%visible.length)}>{t.previous}</button><span>{selected+1} / {visible.length}</span><button className="rounded border px-3 py-2" onClick={()=>setSelected((selected+1)%visible.length)}>{t.next}</button></div></div>}
 <section id="contact" className="w-full scroll-mt-48 px-4 md:px-6 py-16"><h2 className="text-3xl md:text-[45px] mb-4  font-bold text-[#123c65]">{t.nav[7]}</h2><p className="text-base md:text-[20px]">{t.contact}</p><div className="mt-8 grid gap-8 lg:grid-cols-2"><div className="rounded-2xl bg-white p-6 shadow-sm"><h3 className="text-xl md:text-[26px]  font-bold text-[#123c65]">{ct.campuses}</h3><div className="mt-4 flex flex-col gap-3">{["+250788516048","+250788873758"].map(n=><div key={n} className="flex flex-wrap items-center gap-3"><a href={`tel:${n}`} className="text-[20px] md:text-[22px] font-bold text-[#123c65] hover:underline">☎ {n.replace(/^(\+250)(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3 $4")}</a><a href={`https://wa.me/${n.slice(1)}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${n}`} className="inline-flex items-center gap-2 rounded-lg bg-[#176b49] px-3 py-2 text-sm font-bold text-white hover:opacity-90">WhatsApp</a></div>)}</div><h3 className="text-xl md:text-[26px] mt-8  font-bold text-[#123c65]">{ct.admin}</h3><p className="mt-2 md:text-[20px]">{ct.note}</p><div className="mt-4 flex flex-col gap-3">{["+250787691756","+250788405449","+250788405478"].map(n=><div key={n} className="flex flex-wrap items-center gap-3"><a href={`tel:${n}`} className="text-[20px] md:text-[22px] font-bold text-[#123c65] hover:underline">☎ {n.replace(/^(\+250)(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3 $4")}</a><a href={`https://wa.me/${n.slice(1)}`} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${n}`} className="inline-flex items-center gap-2 rounded-lg bg-[#176b49] px-3 py-2 text-sm font-bold text-white hover:opacity-90">WhatsApp</a></div>)}</div><h3 className="text-xl md:text-[26px] mt-8  font-bold text-[#123c65]">{ct.email}</h3><a className="break-all text-[20px] font-bold text-[#123c65] underline" href="mailto:sunshinebigirimana@gmail.com">sunshinebigirimana@gmail.com</a><h3 className="text-xl md:text-[26px] mt-8 font-bold text-[#123c65]">{lang==="en"?"Official website":lang==="fr"?"Site web officiel":"Urubuga rwemewe rw’ishuri"}</h3><a className="break-all text-[20px] font-bold text-[#123c65] underline" href="https://www.sunshineacademy.rw">www.sunshineacademy.rw</a></div><form action="https://formsubmit.co/sunshinebigirimana@gmail.com" method="POST" className="rounded-2xl bg-white p-6 shadow-sm space-y-4"><h3 className="text-xl md:text-[26px]  font-bold text-[#123c65]">{ct.heading}</h3><input type="hidden" name="_subject" value="Sunshine Academy website enquiry"/><input type="text" name="_honey" style={{display:"none"}} tabIndex={-1} autoComplete="off"/><label className="block">{ct.name} *<input required name="name" autoComplete="name" maxLength={120} className={fieldClass}/></label><label className="block">{ct.email} *<input required type="email" name="email" autoComplete="email" className={fieldClass}/></label><label className="block">{ct.phone} *<input required type="tel" name="phone" autoComplete="tel" maxLength={40} className={fieldClass}/></label><label className="block">{ct.campus}<select name="campus" className={fieldClass}><option value="General">{ct.general}</option><option>Kamembe-Cyapa</option><option>Gihundwe-Karushaririza</option></select></label><label className="block">{ct.subject} *<select required name="subject" className={fieldClass}><option value="">{ct.choose}</option>{ct.topics.map((topic,i)=><option key={i} value={contactText.en.topics[i]}>{topic}</option>)}</select></label><label className="block">{ct.message} *<textarea required name="message" rows={5} maxLength={3000} className={fieldClass}/></label><p className="text-sm text-slate-600">{ct.privacy}</p><button type="submit" className="w-full rounded-lg bg-[#123c65] px-6 py-3 font-bold text-white hover:opacity-90">{ct.send}</button></form></div></section></main><footer className="bg-[#123c65] px-4 md:px-6 py-12 text-center text-white"><strong className="text-lg">SUNSHINE ACADEMY</strong><p className="mt-2 text-base font-medium italic text-yellow-300">{t.motto}</p><p className="mt-3 text-sm text-blue-100">Kamembe-Cyapa · Gihundwe-Karushaririza · Rwanda</p><div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-3 text-base"><a className="break-all hover:underline" href="mailto:sunshinebigirimana@gmail.com">sunshinebigirimana@gmail.com</a><a className="break-all hover:underline" href="https://www.sunshineacademy.rw">www.sunshineacademy.rw</a></div></footer></div>;
}



import { PortfolioData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  name: 'Zuzana Malíková',
  heroKicker: 'Osobní portfolio',
  heroHeadline: 'Studentka s láskou k tvořivosti, knihám a klidné estetice.',
  aboutLead:
    'Vítej na mém osobním místě, kde postupně skládám svůj příběh — od školních lavic až po věci, které mi dělají radost ve volném čase.',
  aboutParagraph:
    'Momentálně studuji na vysoké škole a ve volných chvílích nejraději tvořím, čtu si u dobré kávy nebo vyrážím s fotoaparátem objevovat nová místa. Mám ráda jemné detaily, čistou práci a věci, které mají duši.',
  portraitImage: '/src/assets/images/hero_portrait_1796299923160.jpg',
  portraitAlt: 'Portrét autorky portfolia u okna na světle růžovém pozadí',
  facts: [
    {
      id: 'fact-study',
      label: 'Aktuálně',
      value: 'Vysoká škola',
      detail: 'Denní studium a vlastní projekty',
    },
    {
      id: 'fact-location',
      label: 'Působiště',
      value: 'Česká republika',
      detail: 'Mezi přednáškami a kavárnami',
    },
    {
      id: 'fact-focus',
      label: 'Zaměření',
      value: 'Tvorba & komunikace',
      detail: 'Estetika, psaní a vizuální přehled',
    },
    {
      id: 'fact-motto',
      label: 'Naladění',
      value: 'Jemnost a řád',
      detail: 'Krok za krokem k velkým cílům',
    },
  ],
  hobbiesIntro:
    'Věci, ke kterým se vracím po přednáškách i o víkendech — bez spěchu a s radostí z každého drobného detailu.',
  hobbies: [
    {
      id: 'hobby-reading',
      title: 'Čtení knih a pomalá rána u kávy',
      category: 'odpocinek',
      categoryLabel: 'Odpočinek',
      frequency: 'Každý den',
      summary:
        'Beletrie, eseje o umění i seberozvoj. Nejraději čtu s hrnkem cappuccina a látkovou záložkou.',
      story:
        'Knihy jsou pro mě nejlepším způsobem, jak na chvíli zpomalit. Vedle klasických románů si ráda vypisuji myšlenky do zápisníku a vracím se k oblíbeným kapitolám v klidných nedělních ránech.',
      image: '/src/assets/images/hobby_reading_coffee_1796299922088.jpg',
      imageAlt: 'Otevřená kniha s růžovou stužkou vedle šálku cappuccina na stole',
      featured: true,
    },
    {
      id: 'hobby-drawing',
      title: 'Kreslení, akvarel a psaní deníku',
      category: 'tvorba',
      categoryLabel: 'Tvorba',
      frequency: 'Několikrát týdně',
      summary:
        'Jemné botanické skici, pastelové barvy a ručně psané poznámky na krémovém papíře.',
      story:
        'Tvoření rukama mi pomáhá vyčistit si hlavu po náročném dni u obrazovky. Ráda kombinuji tušové linky s jemnými akvarelovými odstíny růžové a ukládám si do skicáku drobné vzpomínky z ročních období.',
      image: '/src/assets/images/hobby_creative_journal_1796299921606.jpg',
      imageAlt: 'Skicák s botanickými kresbami, plnicím perem a pastelovým akvarelem',
    },
    {
      id: 'hobby-photo',
      title: 'Analogová fotografie a cestování',
      category: 'objevovani',
      categoryLabel: 'Objevování',
      frequency: 'O víkendech a prázdninách',
      summary:
        'Zachycování světla, architektury a malých kaváren na klasický 35mm kinofilm.',
      story:
        'Na focení na film mě baví trpělivost — člověk si každé políčko dopředu promyslí a pak s napětím čeká na vyvolané snímky. Z každé cesty si kromě fotek vozím i lisované květiny a zápisky.',
      image: '/src/assets/images/hobby_travel_camera_1796299922966.jpg',
      imageAlt: 'Klasický analogový fotoaparát vedle cestovního deníku s lisovanými květy',
    },
    {
      id: 'hobby-baking',
      title: 'Pečení, hudba a dlouhé procházky',
      category: 'odpocinek',
      categoryLabel: 'Odpočinek',
      frequency: 'Volné odpoledne',
      summary:
        'Domácí koláče pro rodinu, podzimní playlisty a procházky městem i přírodou.',
      story:
        'Když mám chuť na něco hmatatelného a voňavého, peču kynuté nebo ovocné dezerty podle rodinných receptů. A když potřebuji novou inspiraci, nasadím sluchátka a jdu se projít bez konkrétního cíle.',
    },
  ],
  schoolsIntro:
    'Moje dosavadní cesta vzděláváním — od prvních školních let přes středoškolské základy až po současné vysokoškolské studium.',
  schools: [
    {
      id: 'school-zakladni',
      order: '01.',
      level: 'základní',
      levelTitle: 'Základní škola',
      schoolName: 'Základní škola (doplň název školy)',
      period: '2012 – 2016',
      status: '',
      location: 'Rodné město',
      focus: 'První stupeň základní školy',
      description:
        'První školní roky, začátky čtení, psaní a objevování nových zájmů i prvních přátelství.',
      highlights: [],
    },
    {
      id: 'school-zakladni-2',
      order: '02.',
      level: 'základní',
      levelTitle: 'Základní škola',
      schoolName: 'Základní škola (doplň název druhé školy)',
      period: '2016 – 2021',
      status: 'Ukončeno závěrečnou prací',
      location: 'Rodné město',
      focus: 'Druhý stupeň základní školy',
      description:
        'Pokračování na druhé základní škole až do deváté třídy, završené obhajobou závěrečné práce a přípravou na střední školu.',
      highlights: [],
    },
    {
      id: 'school-stredni',
      order: '03.',
      level: 'střední',
      levelTitle: 'Střední škola',
      schoolName: 'Střední škola / Gymnázium (doplň název)',
      period: '2021 – 2025',
      status: 'Úspěšná maturita',
      location: 'Středoškolské studium',
      focus: 'Humanitní & kreativní zaměření',
      description:
        'Čtyři roky, které mě naučily samostatnosti, kritickému myšlení a práci na delších seminárních pracích. Vyvrcholením byla maturitní zkouška a výběr dalšího směru.',
      highlights: [],
    },
    {
      id: 'school-vysoka',
      order: '04.',
      level: 'vysoká',
      levelTitle: 'Vysoká škola',
      schoolName: 'Vysoká škola (doplň název fakulty a oboru)',
      period: '2025 – současnost',
      status: 'Aktuálně studuji',
      location: 'Univerzitní město',
      focus: 'Vysokoškolské bakalářské studium',
      description:
        'Nová kapitola plná přednášek, seminářů, samostatného bádání i nových poznatků. Postupně propojuji teorii s praxí a buduji vlastní portfolio.',
      highlights: [],
      isCurrent: true,
    },
  ],
  visionIntro:
    'Místo pro moje plány, sny a věci, které bych si v příštích letech přála zažít, dokázat a splnit.',
  visionStatement:
    'Do budoucna bych si přála jít vlastní cestou v klidu, obklopená lidmi, na kterých mi záleží, a věnovat se něčemu, co mi bude dávat smysl. Chci si udržet zvídavost, radost z malých věcí a odvahu zkoušet nové výzvy.',
  visionGoals: [
    {
      id: 'vision-1',
      order: '01.',
      title: 'Úspěšně dokončit vysokou školu',
      horizon: 'Nejbližší roky',
      description:
        'Zvládnout studium s dobrým pocitem, nabrat praktické zkušenosti a odnést si z něj nejen titul, ale i chuť dál se učit.',
    },
    {
      id: 'vision-2',
      order: '02.',
      title: 'Práce, která mě bude bavit a naplňovat',
      horizon: 'Po studiu',
      description:
        'Najít uplatnění, kde budu moct spojit pečlivost, vlastní nápady a spolupráci s fajn týmem.',
    },
    {
      id: 'vision-3',
      order: '03.',
      title: 'Cestování a poznávání nových míst',
      horizon: 'Průběžně',
      description:
        'Podívat se na místa, která mám na seznamu přání, sbírat zážitky a vracet se domů s novou inspirací.',
    },
    {
      id: 'vision-4',
      order: '04.',
      title: 'Spokojený život a rovnováha',
      horizon: 'Dlouhodobě',
      description:
        'Mít čas na rodinu, přátele, svoje záliby i odpočinek — a nezapomínat na věci, které mi dělají radost každý den.',
    },
    {
      id: 'vision-5',
      order: '05.',
      title: 'Další osobní přání (doplň si podle sebe)',
      horizon: 'Do budoucna',
      description:
        'Prostor pro další sen, cíl nebo přání, které si chceš v životě splnit.',
    },
  ],
  contactEmail: 'malikov.zuzana@gmail.com',
};

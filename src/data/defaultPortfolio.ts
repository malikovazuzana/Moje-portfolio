import { PortfolioData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  name: 'Zuzana Malíková',
  heroKicker: 'Osobní portfolio',
  heroHeadline: 'Kreativní studentka, která ráda tvoří a objevuje.',
  aboutLead:
    'Vítej na mé osobní stránce, kde postupně vkládám svůj příběh od školních lavic až po to, co mi dělá radost ve volném čase. Postupně sem budu přidávat i své cíle, nápady a zkušenosti, které nasbírám',
  aboutParagraph:
    'Je mi 20 let, bydlím kousek od Brna a momentálně studuji na Masarykově univerzitě v Brně, konkrétně Filozofickou fakultu na katedře KISK. KISK mě velmi nadchl, baví mě na něm vlastně všechno. Neustále se tu něco děje, jsou zde různé akce, a to se mi na tom líbí snad nejvíc. Necelé dva roky jsem dělala aerial silks, což je vzdušná akrobacie na šálách, měla jsem dokonce i dvoje vystoupení. Hrozně moc mě to bavilo, a teď přemýšlím, že bych se k tomu ráda vrátila. Ve volných chvílích nejraději trávím čas s přáteli a rodinou, u dobrého filmu, při čtení zajímavých knih i vybarvování antistresových omalovánek, u kterých nad ničím nepřemýšlím a můžu si odpočinout. Ráda cestuji a poznávám nová místa. Nejvíce mě baví krásné výhledy a kouzelná příroda.',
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
    'Chvíle, kdy vypnu hlavu a dělám přesně to, co mi zrovna dělá radost.',
  hobbies: [
    {
      id: 'hobby-reading',
      title: 'ČTENÍ KNIH, SLEDOVÁNÍ FILMŮ A POSLECH PODCASTŮ',
      category: 'odpocinek',
      categoryLabel: 'Odpočinek',
      frequency: 'Každý den',
      summary:
        'Ráda čtu knihy, které jsou zajímavé a hlavně mě něco naučí. Z filmů mám nejraději komedie a horory. U hororů oceňuji, když jsou nějak napínavé. No a podcasty, nejraději mám true crime, baví mě poslouchat reálné situace a skutečné případy, které se staly, i když to občas není příjemný poslech a řeší se drsné činy.',
      story: '',
      featured: true,
    },
    {
      id: 'hobby-drawing',
      title: 'VAŘENÍ A PEČENÍ',
      category: 'tvorba',
      categoryLabel: 'Tvorba',
      frequency: 'Několikrát týdně',
      summary:
        'Mám ráda zkoušet nové věci, a proto ráda vařím zkouším nové recepty a nebo jen experimentuji v kuchyni. Stejně tak mě baví pečení, i když moc nemám ráda sladké. Jsem ráda, když můžu udělat radost někomu blízkému.',
      story: '',
    },
    {
      id: 'hobby-photo',
      title: 'CESTOVÁNÍ A PŘÍRODA',
      category: 'objevovani',
      categoryLabel: 'Objevování',
      frequency: 'O víkendech a prázdninách',
      summary:
        'Cestování a objevování nových míst mě moc baví. Ráda vyrážím na delší túry do hor, třeba naposledy jsem byla na Pradědu. Nepohrdnu ani klidným odpočinkem u moře. Kdykoliv se přede mnou objeví krásný výhled, chci si ho hned vyfotit a zaznamenat, abych se k němu mohla později vrátit.',
      story: '',
    },
    {
      id: 'hobby-baking',
      title: 'ZVĚDAVOST A UČENÍ SE NOVÝM VĚCEM',
      category: 'odpocinek',
      categoryLabel: 'Odpočinek',
      frequency: 'Volné odpoledne',
      summary:
        'Baví mě objevovat nové věci a rozšiřovat si své obzory. Když mě nějaké téma zaujme, ráda se o něm dozvím co nejvíc.',
      story: '',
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
      schoolName: 'Základní škola Jedovnice',
      period: '2012 – 2019',
      status: '',
      location: 'Jedovnice',
      focus: 'Všeobecný základ a první kroužky',
      description:
        'Na této základní škole jsem pobyla až do 7. třídy, po které jsem přestoupila na jinou. Zažila jsem zde první svůj kroužek, který jsem si zamilovala, a to byla výtvarka. Modelovaly jsme z hlíny, pekly v obří peci a tvořily i různé jiné výtvory.',
      highlights: [],
    },
    {
      id: 'school-zakladni-2',
      order: '02.',
      level: 'základní',
      levelTitle: 'Základní škola',
      schoolName: 'Základní škola Tomáše Garrigua Masaryka, Blansko',
      period: '2019 – 2021',
      status: 'Ukončeno závěrečnou prací',
      location: 'Blansko',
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
      schoolName: 'Střední škola / Gymnázium Blansko',
      period: '2021 – 2025',
      status: 'Úspěšná maturita',
      location: 'Blansko',
      focus: 'Všeobecné gymnázium',
      description:
        'Čtyři roky, které mě naučily samostatnosti, kritickému myšlení a práci na delších pracích. Závěrem byla maturitní zkouška a výběr dalšího směru.',
      highlights: [],
    },
    {
      id: 'school-vysoka',
      order: '04.',
      level: 'vysoká',
      levelTitle: 'Vysoká škola',
      schoolName:
        'Masarykova univerzita, Filozofická fakulta - Informační studie a knihovnictví',
      period: '2026 – současnost',
      status: 'Aktuálně studuji',
      location: 'Brno',
      focus: 'Vysokoškolské bakalářské studium',
      description:
        'Nová kapitola plná přednášek, seminářů a hlavně samostatnosti. Postupně propojuji teorii s praxí a buduji vlastní portfolio.',
      highlights: [],
      isCurrent: true,
    },
  ],
  kiskIntro:
    'Něco málo o mém vysokoškolském oboru Informační studie a knihovnictví na Filozofické fakultě Masarykovy univerzity a v této sekci chci přiblížit i přehled předmětů, ať už povinných či povinně volitelných. KISK jsem si vybrala proto, že se chci vzdělávat v informační vědě a rozvíjet informační gramotnost. Baví mě i knihovnictví, ale spíše v tom širším smyslu práce s informacemi, ale samozřejmě i samotné čtení. Hlavně se ráda učím nové věci i přístupy.',
  kiskDescription:
    'KISK je Katedra Informačních studií a knihovnictví na Filozofické fakultě Masarykovy univerzity v Brně. Studium se zaměřuje na moderní technologie a design služeb, ale nechybí ani knihovnictví. Líbí se mi tu příjemné prostředí i praktické úkoly, které pomáhají proniknout do tématu a vytvořit si vlastní pohled na jednotlivé předměty. K tomu patří i pestrý komunitní život a řada formálních i neformálních akcí pro studenty.',
  kiskSemesters: [
    {
      id: 'sem-1',
      number: 1,
      label: '1. semestr',
      statusLabel: 'Aktuální semestr',
      subjects: [
        {
          id: 'sub-1',
          name: 'Úvod do knihovnictví',
          type: 'Povinný předmět',
          note: 'Úvod do problematiky oboru, kde se probírají základní pojmy, knihovní legislativa i fungování knihovnických procesů. Velký důraz je kladen na historický vývoj a proměny knihovnictví od roku 1918 až do současnosti.',
          learningOutcome: 'Písemný text.',
        },
        {
          id: 'sub-2',
          name: 'Informační služby a vyhledávání',
          type: 'Povinný předmět',
          note: 'Kurz zaměřený na vyhledávání a zpracovávání informací, který propojuje teorii informační vědy s využitím designového myšlení. Součástí je i pohled na megatrendy a kritická reflexe dopadů umělé inteligence.',
          learningOutcome:
            'Písemný test a tři úkoly – vlastní portfolio, AI prototyp a prototyp služby.',
        },
        {
          id: 'sub-3',
          name: 'Psaní odborných textů',
          type: 'Povinný předmět',
          note: 'Kurz zaměřený na základní kompetence pro práci s odborným textem a zdroji. Pokrývá celý proces odborné práce: vyhledávání ověřitelných informací, práce s odbornými databázemi, posuzování věrohodnosti a správnosti zdrojů i správné citování a zdrojování. Součástí kurzu je také práce s umělou inteligencí a zásady jejího využívání.',
          learningOutcome:
            'Dva úkoly – práce s odborným heslem a Wikipedické heslo.',
        },
        {
          id: 'sub-4',
          name: 'Literatura v kulturním kontextu',
          type: 'Povinný předmět',
          note: 'Kurz propojující dějiny středověké literatury se současným přístupem k informacím. Vedle interpretace kanonických děl se zaměřuje na jejich širší kulturní zasazení a práci s různorodými zdroji – od sekundárních přes podcasty až po filmové adaptace. Kurz také rozvíjí kompetence informačního kurátora i kritické myšlení.',
          learningOutcome:
            'Portfolio reflektující 5 probíraných témat ze semestru a následná prezentace na kolokviu.',
        },
        {
          id: 'sub-5',
          name: 'Blok expertů',
          type: 'Povinně volitelný předmět',
          note: 'Online předmět postavený na hostech z praxe, kteří v každé přednášce sdílí vlastní zkušenosti a reálné příklady k probíranému tématu.',
          learningOutcome:
            'Průběžné reflexe a krátké pětiotázkové odpovědníky po přednáškách zaměřené na hlavní myšlenky tématu. Při zisku méně než 60% ze všech odpovědníků závěrečná esej.',
        },
        {
          id: 'sub-6',
          name: 'Filozofie pro posluchače nefilozofických oborů',
          type: 'Volitelný předmět',
          note: 'Předmět zaměřen na Platóna, jeho myšlenky a spisy, ale také na představení základních filozofických disciplín a rozdílů mezi antikou a moderní dobou.',
          learningOutcome: 'Prezenční test skládající se z 20 otázek.',
        },
        {
          id: 'sub-7',
          name: 'CORE – Rakousko: mýty a realita',
          type: 'Celouniverzitní základ',
          note: 'Předmět zaměřený na Rakousko. Dorazili i hosté, kteří nám pověděli o studiu v Rakousku, a řešila se i témata jako hudba, sport, jídlo i kultura.',
          learningOutcome:
            'Odpovědník, který nemá charakter vědomostního testu, jde o kritickou reflexi a formulaci vlastních poznatků ke kurzu.',
        },
        {
          id: 'sub-8',
          name: 'Prolegomena k oboru',
          type: 'Povinný předmět',
          note: 'Dvoudenní akce zaměřená na workshopy – například jak na portfolio, prohlídka Experimentální knihovny (Knihovna Na Křižovatce) nebo setkání se staršími spolužáky.',
          learningOutcome:
            'Registrace a účast minimálně na třech zvolených workshopech.',
        },
      ],
    },
    {
      id: 'sem-2',
      number: 2,
      label: '2. semestr',
      statusLabel: 'Připravuje se',
      subjects: [],
    },
    {
      id: 'sem-3',
      number: 3,
      label: '3. semestr',
      statusLabel: 'Připravuje se',
      subjects: [],
    },
    {
      id: 'sem-4',
      number: 4,
      label: '4. semestr',
      statusLabel: 'Připravuje se',
      subjects: [],
    },
    {
      id: 'sem-5',
      number: 5,
      label: '5. semestr',
      statusLabel: 'Připravuje se',
      subjects: [],
    },
    {
      id: 'sem-6',
      number: 6,
      label: '6. semestr',
      statusLabel: 'Připravuje se',
      subjects: [],
    },
  ],
  visionIntro:
    'Místo pro moje plány a sny, které bych si v příštích letech přála zažít, dokázat a splnit.',
  visionStatement:
    'Do budoucna bych si přála jít vlastní cestou, obklopená lidmi, na kterých mi záleží, a věnovat se něčemu, co mi bude dávat smysl. Mít stále radost z malých věcí a odvahu zkoušet nové výzvy.',
  visionGoals: [
    {
      id: 'vision-1',
      order: '01.',
      title: 'Úspěšně dokončit vysokou školu',
      horizon: 'Nejbližší roky',
      description:
        'Zvládnout studium s dobrým pocitem, nabrat praktické zkušenosti a odnést si z něj nejen titul.',
    },
    {
      id: 'vision-2',
      order: '02.',
      title: 'Práce, která mě bude bavit',
      horizon: 'Po studiu',
      description:
        'Najít uplatnění, kde budu moct spojit pečlivost, vlastní nápady a spolupráci.',
    },
    {
      id: 'vision-3',
      order: '03.',
      title: 'Poznávání nových míst',
      horizon: 'Průběžně',
      description:
        'Podívat se na místa, která mám na seznamu přání a sbírat nezapomenutelné zážitky.',
    },
    {
      id: 'vision-4',
      order: '04.',
      title: 'Vlastní výroba svíček',
      horizon: 'Nejbližší roky',
      description:
        'Chtěla bych zkusit a snad i rozjet takový svůj menší podnikavý projekt. Vyrábět originální svíčky, které budou mít specifickou vůni i vzhled.',
    },
    {
      id: 'vision-5',
      order: '05.',
      title: 'Absolvovat kurz modeláže nehtů',
      horizon: 'Nejbližší roky',
      description:
        'Baví mě úprava a lakování nehtů, a i když jsem modeláž nikdy úplně nevyzkoušela, věřím, že by mě nadchla a chtěla bych se tuto dovednost naučit.',
    },
  ],
  contactEmail: 'malikov.zuzana@gmail.com',
};

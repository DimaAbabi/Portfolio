// ============================================================================
//  БАЗА МОДЕЛЕЙ / MODELS DATABASE
//  Каталог ниже был автоматически заполнен по файлам из public/Renders.
//  Отредактируй названия, категорию, tris, текстуры, теги и описания.
//
//  • category — КАК ПЕРЕКЛЮЧИТЬ КАТЕГОРИЮ / HOW TO TOGGLE CATEGORY:
//        category: "client"    -> модель появится в фильтре «Заказы» / "Client Work"
//        category: "personal"  -> модель появится в фильтре «Личные» / "Personal"
//  • polygons (Полигоны / Tris): количество треугольников — число, напр. 12400 (в UI выводится как «12 400»). 0 -> строка скрыта.
//  • textures: "" -> блок «Текстуры» скрывается
//  • description: "" -> описание скрывается
//  • tags: "Environment" | "Weapon" | "Prop" | "Architecture" | "Character"
//  • После добавления новых картинок запусти:  npm run images
// ============================================================================

export type Localized = { ru: string; en: string; cz: string; lt: string };

export interface ModelItem {
  id: string;
  title: Localized;
  /** "client" = Заказы / Client Work, "personal" = Личные / Personal */
  category: "client" | "personal";
  polyType: "low" | "mid" | "high";
  /** Полигоны / Tris — triangle count. 0 = hidden in the modal. */
  polygons: number;
  software: string[];
  textures: Localized;
  tags: string[];
  renderImage: string;
  wireframeImages: string[];
  description: Localized;
}

export const modelsData: ModelItem[] = [
  {
    id: "bonnie",
    title: { ru: "Bonnie", en: "Bonnie", cz: "Bonnie", lt: "Bonnie" },
    category: "personal", // Update category to "client" or "personal"
    polyType: "high",
    polygons: 103276,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Character"],
    renderImage: "/Renders/highpoly_bonnie.png",
    wireframeImages: ["/Renders/highpoly_bonnie_wire.png"],
    description: {
      ru: "Мой первый high-poly персонаж, созданный с использованием модификатора Subdivision Surface. Вдохновением послужила вселенная Five Nights at Freddy's, а Бонни выбран как любимый аниматроник из-за его гитары — в моём портфолио также есть отдельная модель гитары, но выполненная в другом стиле",
      en: "My first high-poly character, built using the Subdivision Surface modifier. It was inspired by the Five Nights at Freddy's universe, and I picked Bonnie as my favorite animatronic because of his guitar — my portfolio also has a separate guitar model, made in a different style",
      cz: "Moje první high-poly postava, vytvořená pomocí modifikátoru Subdivision Surface. Inspirací byl svět Five Nights at Freddy's a Bonnieho jsem si vybral jako svého oblíbeného animatronika kvůli jeho kytaře — v portfoliu mám také samostatný model kytary, ale v jiném stylu",
      lt: "Mano pirmasis high-poly personažas, sukurtas naudojant Subdivision Surface modifikatorių. Įkvėpimo sėmiausi iš Five Nights at Freddy's visatos, o Bonnie pasirinkau kaip mėgstamiausią animatroniką dėl jo gitaros — mano portfolio taip pat yra atskiras gitaros modelis, tik kitokio stiliaus",
    },
  },
  {
    id: "awp",
    title: { ru: "Awp", en: "Awp", cz: "Awp", lt: "Awp" },
    category: "personal", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 36021,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Weapon"],
    renderImage: "/Renders/lowpoly_awp.png",
    wireframeImages: ["/Renders/lowpoly_awp_wire.png"],
    description: {
      ru: "Совместный проект с другом, выполненный в реальном времени в одной сцене Blender с помощью аддона Multi-user и Radmin VPN. В качестве модели выбрали культовую снайперскую винтовку AWP: я отвечал за нижнюю и левую часть, а напарник — за верхнюю и правую. Для финала решили отойти от стандартных скинов и оформили винтовку в собственной цветовой гамме с изображением дракона на левой стороне",
      en: "A joint project with a friend, built in real time in a single Blender scene using the Multi-user add-on and Radmin VPN. We chose the iconic AWP sniper rifle: I handled the bottom and left side, while my partner did the top and right. For the final look we moved away from standard skins and gave the rifle our own color scheme with a dragon on the left side",
      cz: "Společný projekt s kamarádem, vytvořený v reálném čase v jedné scéně Blenderu pomocí doplňku Multi-user a Radmin VPN. Jako model jsme zvolili kultovní odstřelovačku AWP: já jsem měl na starosti spodní a levou část, parťák horní a pravou. Na závěr jsme se odklonili od standardních skinů a pušku pojali ve vlastní barevné paletě s drakem na levé straně",
      lt: "Bendras projektas su draugu, kurtas realiuoju laiku vienoje Blender scenoje naudojant Multi-user priedą ir Radmin VPN. Modeliui pasirinkome kultinį snaiperio šautuvą AWP: aš buvau atsakingas už apatinę ir kairę dalį, o partneris — už viršutinę ir dešinę. Galutiniam variantui atsisakėme standartinių skinų ir šautuvą apipavidalinome savo spalvomis su drakono atvaizdu kairėje pusėje",
    },
  },
  {
    id: "barrel",
    title: { ru: "Barrel", en: "Barrel", cz: "Barrel", lt: "Barrel" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 2060,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Prop"],
    renderImage: "/Renders/lowpoly_barrel.png",
    wireframeImages: ["/Renders/lowpoly_barrel_wire.png"],
    description: {
      ru: "Бочка, созданная на заказ по референсу заказчика как элемент игрового окружения. Модель выполнена с круглой геометрией и хорошо оптимизирована",
      en: "A barrel commissioned from the client's reference as a piece of game environment. The model has rounded geometry and is well optimized",
      cz: "Sud vytvořený na zakázku podle reference klienta jako prvek herního prostředí. Model má kulatou geometrii a je dobře optimalizovaný",
      lt: "Statinė, sukurta pagal užsakovo referenciją kaip žaidimo aplinkos elementas. Modelis turi apvalią geometriją ir yra gerai optimizuotas",
    },
  },
  {
    id: "bayonet",
    title: { ru: "Bayonet", en: "Bayonet", cz: "Bayonet", lt: "Bayonet" },
    category: "personal", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 2978,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Weapon"],
    renderImage: "/Renders/lowpoly_bayonet.png",
    wireframeImages: ["/Renders/lowpoly_bayonet_wire.png"],
    description: {
      ru: "Нож, созданный для пополнения личной коллекции оружия в портфолио. Выбрал именно эту модель за её простую форму",
      en: "A knife made to expand the personal weapon collection in my portfolio. I chose this particular model for its simple shape",
      cz: "Nůž vytvořený pro rozšíření osobní sbírky zbraní v portfoliu. Vybral jsem právě tento model kvůli jeho jednoduchému tvaru",
      lt: "Peilis, sukurtas asmeninei ginklų kolekcijai portfolio papildyti. Pasirinkau būtent šį modelį dėl jo paprastos formos",
    },
  },
  {
    id: "bridge",
    title: { ru: "Bridge", en: "Bridge", cz: "Bridge", lt: "Bridge" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 7384,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Architecture"],
    renderImage: "/Renders/lowpoly_bridge.png",
    wireframeImages: ["/Renders/lowpoly_bridge_wire.png"],
    description: {
      ru: "Мост задумывался как элемент окружения, через который игрок может перейти на другую часть острова. Модель постепенно дорабатывалась по мере того, как заказчик присылал новые референсы",
      en: "The bridge was designed as an environment piece that lets the player cross to another part of the island. The model was refined step by step as the client sent new references",
      cz: "Most byl navržen jako prvek prostředí, po kterém hráč může přejít na jinou část ostrova. Model se postupně dolaďoval podle toho, jak klient posílal nové reference",
      lt: "Tiltas buvo sumanytas kaip aplinkos elementas, per kurį žaidėjas gali pereiti į kitą salos dalį. Modelis palaipsniui tobulintas, kai užsakovas atsiųsdavo naujų referencijų",
    },
  },
  {
    id: "bucketcrab",
    title: { ru: "Bucketcrab", en: "Bucketcrab", cz: "Bucketcrab", lt: "Bucketcrab" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 2976,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Character"],
    renderImage: "/Renders/lowpoly_bucketcrab.png",
    wireframeImages: ["/Renders/lowpoly_bucketcrab_wire.png"],
    description: {
      ru: "Единственная модель в подборке, сделанная по референсу для другого заказчика. Оплаты я так и не дождался, так что персонажа оставил себе — зато забавный образ краба в ведре отлично разнообразил портфолио",
      en: "The only model in this selection made from a reference for a different client. I never got paid, so I kept the character for myself — and the funny crab-in-a-bucket design adds nice variety to the portfolio",
      cz: "Jediný model v tomto výběru, vytvořený podle reference pro jiného klienta. Platby jsem se nikdy nedočkal, takže jsem si postavičku nechal — vtipný krab v kyblíku ale portfolio pěkně oživil",
      lt: "Vienintelis šios kolekcijos modelis, sukurtas pagal referenciją kitam užsakovui. Apmokėjimo taip ir nesulaukiau, todėl personažą pasilikau sau — užtat juokingas krabas kibire puikiai paįvairino portfolio",
    },
  },
  {
    id: "cat",
    title: { ru: "Cat", en: "Cat", cz: "Cat", lt: "Cat" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 784,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Character"],
    renderImage: "/Renders/lowpoly_cat.png",
    wireframeImages: ["/Renders/lowpoly_cat_wire.png"],
    description: {
      ru: "Кот задумывался в паре с мышью для одного заказчика: он разрешил взять любой референс и блочную стилизацию. Я сгенерировал референс через нейросеть и собрал модель по нему, но потом заказчик внезапно захотел стиль «Тома и Джерри» — после жалобы на трату времени его аккаунт заблокировали",
      en: "The cat was planned as a pair with the mouse for one client, who allowed any reference and a blocky style. I generated a reference with a neural network and built the model from it, but then the client suddenly wanted a \"Tom and Jerry\" style — after I reported the wasted time, the client's account was banned",
      cz: "Kocour byl navržen do páru s myší pro jednoho klienta, který povolil libovolnou referenci a kostkovaný styl. Referenci jsem vygeneroval pomocí neuronové sítě a podle ní sestavil model, ale pak klient najednou chtěl styl „Toma a Jerryho“ — po stížnosti na promarněný čas byl účet klienta zablokován",
      lt: "Katinas buvo sumanytas poroje su pele vienam užsakovui, kuris leido naudoti bet kokią referenciją ir kubelių stilių. Referenciją sugeneravau neuroniniu tinklu ir pagal ją sukūriau modelį, bet tada užsakovas staiga panoro „Tomo ir Džerio“ stiliaus — po skundo dėl iššvaistyto laiko užsakovo paskyra buvo užblokuota",
    },
  },
  {
    id: "chest",
    title: { ru: "Chest", en: "Chest", cz: "Chest", lt: "Chest" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 856,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Prop"],
    renderImage: "/Renders/lowpoly_chest .png",
    wireframeImages: ["/Renders/lowpoly_chest_wire.png"],
    description: {
      ru: "Сундук задумывался как элемент окружения и создавался по референсу, но в игре у него будет своя механика: когда игрок подходит к нему, он получает определённую награду",
      en: "The chest was designed as an environment piece and built from a reference, but in the game it has its own mechanic: when the player approaches it, they receive a specific reward",
      cz: "Truhla byla navržena jako prvek prostředí a vznikla podle reference, ve hře ale bude mít vlastní mechaniku: když k ní hráč přistoupí, získá určitou odměnu",
      lt: "Skrynia buvo sumanyta kaip aplinkos elementas ir kurta pagal referenciją, tačiau žaidime ji turės savo mechaniką: priėjęs prie jos žaidėjas gauna tam tikrą apdovanojimą",
    },
  },
  {
    id: "fountain",
    title: { ru: "Fountain", en: "Fountain", cz: "Fountain", lt: "Fountain" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 1828,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Architecture"],
    renderImage: "/Renders/lowpoly_fountain.png",
    wireframeImages: ["/Renders/lowpoly_fountain_wire.png"],
    description: {
      ru: "Декоративный фонтан для игрового окружения, смоделированный по референсу. В процессе правок по просьбе заказчика я сделал его формы более массивными, чтобы модель лучше сочеталась с самим островом, и добавил отдельную плоскость для поверхности воды",
      en: "A decorative fountain for the game environment, modeled from a reference. During revisions, at the client's request, I made its shapes chunkier so the model would blend better with the island itself, and added a separate plane for the water surface",
      cz: "Dekorativní fontána pro herní prostředí, vymodelovaná podle reference. Během úprav jsem na přání klienta udělal její tvary mohutnější, aby model lépe ladil se samotným ostrovem, a přidal jsem samostatnou rovinu pro vodní hladinu",
      lt: "Dekoratyvinis fontanas žaidimo aplinkai, sumodeliuotas pagal referenciją. Taisymų metu užsakovo prašymu padariau jo formas masyvesnes, kad modelis geriau derėtų prie pačios salos, ir pridėjau atskirą plokštumą vandens paviršiui",
    },
  },
  {
    id: "Egg Stand",
    title: { ru: "Egg Stand", en: "Egg Stand", cz: "Egg Stand", lt: "Egg Stand" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 2244,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Prop"],
    renderImage: "/Renders/lowpoly_gear.png",
    wireframeImages: ["/Renders/lowpoly_gear_wire.png"],
    description: {
      ru: "Постамент для игровой точки покупки, созданный по референсу заказчика: над ним в воздухе парит отдельная модель яйца. Задумывался так, чтобы сделать зону взаимодействия заметной на фоне окружения острова — здесь игрок может купить яйцо, из которого с разным шансом выпадают питомцы",
      en: "A pedestal for an in-game purchase point, built from the client's reference, with a separate egg model floating in the air above it. It was designed to make the interaction zone stand out against the island's environment — this is where the player can buy an egg that hatches pets at different drop chances",
      cz: "Podstavec pro herní nákupní bod, vytvořený podle reference klienta: nad ním ve vzduchu levituje samostatný model vejce. Byl navržen tak, aby zóna interakce byla na pozadí ostrova dobře viditelná — hráč si zde může koupit vejce, ze kterého s různou šancí padají mazlíčci",
      lt: "Pjedestalas žaidimo pirkimo taškui, sukurtas pagal užsakovo referenciją: virš jo ore sklando atskiras kiaušinio modelis. Sumanytas taip, kad sąveikos zona būtų pastebima salos aplinkos fone — čia žaidėjas gali nusipirkti kiaušinį, iš kurio su skirtinga tikimybe iškrenta augintiniai",
    },
  },
  {
    id: "grenade",
    title: { ru: "Grenade", en: "Grenade", cz: "Grenade", lt: "Grenade" },
    category: "personal", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 1588,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Weapon"],
    renderImage: "/Renders/lowpoly_grenade.png",
    wireframeImages: ["/Renders/lowpoly_grenade_wire.png"],
    description: {
      ru: "Модель осколочной гранаты, изначально созданная для моего собственного прототипа игры про зомби. Геометрия выполнена максимально простой и лёгкой для использования в игре. Хотя разработка самой игры была приостановлена, граната всё равно пополнила мою коллекцию оружия в портфолио",
      en: "A fragmentation grenade model originally made for my own zombie game prototype. The geometry is kept as simple and lightweight as possible for in-game use. Although development of the game itself was put on hold, the grenade still joined the weapon collection in my portfolio",
      cz: "Model tříštivého granátu, původně vytvořený pro můj vlastní prototyp hry o zombie. Geometrie je co nejjednodušší a nejlehčí pro použití ve hře. I když byl vývoj samotné hry pozastaven, granát i tak rozšířil mou sbírku zbraní v portfoliu",
      lt: "Skeveldrinės granatos modelis, iš pradžių sukurtas mano paties žaidimo apie zombius prototipui. Geometrija padaryta kuo paprastesnė ir lengvesnė naudoti žaidime. Nors paties žaidimo kūrimas buvo sustabdytas, granata vis tiek papildė mano ginklų kolekciją portfolio",
    },
  },
  {
    id: "guitar",
    title: { ru: "Guitar", en: "Guitar", cz: "Guitar", lt: "Guitar" },
    category: "personal", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 5072,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Prop"],
    renderImage: "/Renders/lowpoly_guitar.png",
    wireframeImages: ["/Renders/lowpoly_guitar_wire.png"],
    description: {
      ru: "Модель акустической гитары, созданная благодаря любви к игре на ней в реальной жизни. В Blender я решил отойти от привычного оформления и сделать для корпуса нестандартную космическую текстуру. Теперь хочется однажды воплотить такой же дизайн на настоящей гитаре — разве что добавив табы, которые в самой модели оказались упущены",
      en: "An acoustic guitar model born from my love of playing it in real life. In Blender I decided to break from the usual look and give the body an unusual cosmic texture. Now I'd like to bring the same design to a real guitar one day — just adding the frets that ended up missing from the model",
      cz: "Model akustické kytary, který vznikl díky mé lásce ke hraní na ni ve skutečném životě. V Blenderu jsem se rozhodl odklonit od obvyklého vzhledu a dát tělu netradiční vesmírnou texturu. Teď bych jednou rád přenesl stejný design na skutečnou kytaru — jen bych přidal pražce, které v modelu chybí",
      lt: "Akustinės gitaros modelis, gimęs iš meilės groti ja realiame gyvenime. Blenderyje nusprendžiau atsisakyti įprasto apipavidalinimo ir korpusui sukurti neįprastą kosminę tekstūrą. Dabar norėčiau kada nors tokį patį dizainą perkelti ant tikros gitaros — tik pridėjus skersinius, kurių pačiame modelyje pritrūko",
    },
  },
  {
    id: "house1",
    title: { ru: "House1", en: "House1", cz: "House1", lt: "House1" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 1936,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Architecture"],
    renderImage: "/Renders/lowpoly_house1.png",
    wireframeImages: ["/Renders/lowpoly_house1_wire.png"],
    description: {
      ru: "Первый домик для пустынного острова, сделанный по референсу заказчика. Поскольку исходный референс показывал не все ракурсы, я сначала запросил дополнительные виды со всех сторон, а затем точно воспроизвёл форму модели. Внутри здания предусмотрен скрытый рычаг, который будет связан с будущим лором игры и иметь определённые механики, дорабатываемые по ходу проекта",
      en: "The first house for the desert island, built from the client's reference. Since the original reference didn't show every angle, I first asked for additional views from all sides and then reproduced the shape precisely. Inside the building there is a hidden lever that will tie into the game's future lore and have specific mechanics, refined as the project develops",
      cz: "První domek pro pouštní ostrov, vytvořený podle reference klienta. Protože původní reference neukazovala všechny úhly, nejprve jsem si vyžádal další pohledy ze všech stran a pak přesně zopakoval tvar modelu. Uvnitř budovy je skrytá páka, která bude spojena s budoucím lore hry a bude mít určité mechaniky, dolaďované v průběhu projektu",
      lt: "Pirmasis namelis dykumos salai, sukurtas pagal užsakovo referenciją. Kadangi pradinė referencija rodė ne visus kampus, pirmiausia paprašiau papildomų vaizdų iš visų pusių, o tada tiksliai atkūriau modelio formą. Pastato viduje numatyta paslėpta svirtis, kuri bus susijusi su būsimu žaidimo lore ir turės tam tikras mechanikas, tobulinamas projekto eigoje",
    },
  },
  {
    id: "hyperbolic",
    title: { ru: "Hyperbolic", en: "Hyperbolic", cz: "Hyperbolic", lt: "Hyperbolic" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 64684,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Architecture"],
    renderImage: "/Renders/lowpoly_hyperbolic.png",
    wireframeImages: ["/Renders/lowpoly_hyperbolic_wire1.png", "/Renders/lowpoly_hyperbolic_wire2.png", "/Renders/lowpoly_hyperbolic_wire3.png", "/Renders/lowpoly_hyperbolic_wire4.png", "/Renders/lowpoly_hyperbolic_wire5.png"],
    description: {
      ru: "Локация, созданная на заказ по референсам для отдельного проекта по мотивам Гиперболической комнаты времени из аниме Dragon Ball. В игре она задействована как квестовая зона. Сначала я изучил похожие модели в сети, чтобы оценить пропорции, а затем повторил самостоятельно. Команде проекта особенно понравился общий вид локации и добавленные детали интерьера — стол и кровать",
      en: "A location commissioned from references for a separate project based on the Hyperbolic Time Chamber from the Dragon Ball anime. In the game it serves as a quest zone. I first studied similar models online to judge the proportions, then recreated it on my own. The project team especially liked the overall look of the location and the added interior details — the table and the bed",
      cz: "Lokace vytvořená na zakázku podle referencí pro samostatný projekt inspirovaný Hyperbolickou časovou komnatou z anime Dragon Ball. Ve hře slouží jako questová zóna. Nejprve jsem na internetu prostudoval podobné modely, abych odhadl proporce, a pak ji vytvořil sám. Týmu projektu se nejvíc líbil celkový vzhled lokace a přidané detaily interiéru — stůl a postel",
      lt: "Lokacija, sukurta pagal užsakymą ir referencijas atskiram projektui, įkvėptam Hiperbolinio laiko kambario iš anime Dragon Ball. Žaidime ji naudojama kaip užduočių zona. Pirmiausia internete išnagrinėjau panašius modelius, kad įvertinčiau proporcijas, o tada atkūriau savarankiškai. Projekto komandai ypač patiko bendras lokacijos vaizdas ir pridėtos interjero detalės — stalas ir lova",
    },
  },
  {
    id: "japanhouse",
    title: { ru: "Japanhouse", en: "Japanhouse", cz: "Japanhouse", lt: "Japanhouse" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 391124,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Architecture"],
    renderImage: "/Renders/lowpoly_japanhouse.png",
    wireframeImages: [],
    description: {
      ru: "Крупная архитектурная модель в японском стиле, созданная на заказ по референсу для локации острова. В отличие от остальных моделей, эта постройка оказалась самой сложной и масштабной. Для кубических элементов я использовал Roblox Studio, а саму крышу смоделировал в Blender. От импортированных деталей из Studio пришлось отказаться, так как при переносе в Blender их сетка становилась слишком неаккуратной",
      en: "A large Japanese-style architectural model commissioned from a reference for an island location. Unlike the other models, this building turned out to be the most complex and large-scale. I used Roblox Studio for the cube-based elements and modeled the roof itself in Blender. I had to drop the parts imported from Studio, because their mesh became too messy when transferred to Blender",
      cz: "Velký architektonický model v japonském stylu, vytvořený na zakázku podle reference pro lokaci na ostrově. Na rozdíl od ostatních modelů se tato stavba ukázala jako nejsložitější a nejrozsáhlejší. Pro krychlové prvky jsem použil Roblox Studio a samotnou střechu jsem vymodeloval v Blenderu. Od importovaných dílů ze Studia jsem musel upustit, protože jejich síť byla po přenosu do Blenderu příliš neuspořádaná",
      lt: "Didelis japoniško stiliaus architektūrinis modelis, sukurtas pagal užsakymą ir referenciją salos lokacijai. Skirtingai nei kiti modeliai, šis pastatas pasirodė pats sudėtingiausias ir didžiausias. Kubiniams elementams naudojau Roblox Studio, o patį stogą sumodeliavau Blender'yje. Iš Studio importuotų detalių teko atsisakyti, nes perkeliant į Blender jų tinklelis tapdavo per daug netvarkingas",
    },
  },
  {
    id: "kamehouse",
    title: { ru: "Kamehouse", en: "Kamehouse", cz: "Kamehouse", lt: "Kamehouse" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 13636,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Architecture"],
    renderImage: "/Renders/lowpoly_kamehouse.png",
    wireframeImages: ["/Renders/lowpoly_kamehouse_wire.png"],
    description: {
      ru: "Модель Kame House, сделанная на заказ по референсу для проекта по вселенной Dragon Ball. Здание служит декоративным элементом игрового окружения",
      en: "A Kame House model commissioned from a reference for a Dragon Ball universe project. The building serves as a decorative piece of the game environment",
      cz: "Model Kame House vytvořený na zakázku podle reference pro projekt ze světa Dragon Ball. Budova slouží jako dekorativní prvek herního prostředí",
      lt: "Kame House modelis, sukurtas pagal užsakymą ir referenciją projektui pagal Dragon Ball visatą. Pastatas atlieka dekoratyvinio žaidimo aplinkos elemento vaidmenį",
    },
  },
  {
    id: "kunai",
    title: { ru: "Kunai", en: "Kunai", cz: "Kunai", lt: "Kunai" },
    category: "personal", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 45422,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Weapon"],
    renderImage: "/Renders/lowpoly_kunai.png",
    wireframeImages: ["/Renders/lowpoly_kunai_wire.png"],
    description: {
      ru: "Кунай создан в совместной работе с тем же другом, с которым мы делали AWP. Мы снова разделили модель по частям: я делал нижнюю часть, а друг — верхнюю, острую",
      en: "The kunai was made together with the same friend I built the AWP with. We split the model into parts again: I made the bottom part, and my friend the top, sharp one",
      cz: "Tento kunai vznikl ve spolupráci se stejným kamarádem, se kterým jsme dělali AWP. Model jsme si opět rozdělili na části: já dělal spodní část a kamarád horní, ostrou",
      lt: "Šis kunai sukurtas kartu su tuo pačiu draugu, su kuriuo darėme AWP. Modelį vėl pasidalijome dalimis: aš dariau apatinę dalį, o draugas — viršutinę, aštriąją",
    },
  },
  {
    id: "lamp",
    title: { ru: "Lamp", en: "Lamp", cz: "Lamp", lt: "Lamp" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 414,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Prop"],
    renderImage: "/Renders/lowpoly_lamp.png",
    wireframeImages: ["/Renders/lowpoly_lamp_wire.png"],
    description: {
      ru: "Декоративная лампа для игрового окружения, созданная по референсу заказчика. Когда мы обсуждали саму модель, заказчик ещё не решил, будет ли в игре смена дня и ночи, поэтому я предложил опираться на то, что лампа особенно хорошо будет работать на атмосферу в тёмное время суток",
      en: "A decorative lamp for the game environment, built from the client's reference. When we were discussing the model, the client hadn't yet decided whether the game would have a day-night cycle, so I suggested designing around the idea that the lamp would add the most atmosphere at night",
      cz: "Dekorativní lampa pro herní prostředí, vytvořená podle reference klienta. Když jsme model probírali, klient se ještě nerozhodl, zda bude ve hře střídání dne a noci, a tak jsem navrhl vycházet z toho, že lampa nejvíc dotvoří atmosféru za tmy",
      lt: "Dekoratyvinė lempa žaidimo aplinkai, sukurta pagal užsakovo referenciją. Kai aptarinėjome patį modelį, užsakovas dar nebuvo nusprendęs, ar žaidime bus dienos ir nakties kaita, todėl pasiūliau remtis tuo, kad lempa ypač gerai kurs atmosferą tamsiuoju paros metu",
    },
  },
  {
    id: "log",
    title: { ru: "Log", en: "Log", cz: "Log", lt: "Log" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 235,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Environment"],
    renderImage: "/Renders/lowpoly_log.png",
    wireframeImages: ["/Renders/lowpoly_log_wire.png"],
    description: {
      ru: "Бревно как декоративный элемент окружения, созданный по референсу заказчика так, чтобы органично сочетаться с деревьями, расставленными по острову, и дополнять рельеф локации",
      en: "A log as a decorative environment piece, built from the client's reference to blend naturally with the trees placed around the island and complement the location's terrain",
      cz: "Kmen jako dekorativní prvek prostředí, vytvořený podle reference klienta tak, aby přirozeně ladil se stromy rozmístěnými po ostrově a doplňoval terén lokace",
      lt: "Rąstas kaip dekoratyvinis aplinkos elementas, sukurtas pagal užsakovo referenciją taip, kad natūraliai derėtų prie po salą išdėliotų medžių ir papildytų lokacijos reljefą",
    },
  },
  {
    id: "lookout",
    title: { ru: "Lookout", en: "Lookout", cz: "Lookout", lt: "Lookout" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 300551,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Architecture"],
    renderImage: "/Renders/lowpoly_lookout.png",
    wireframeImages: ["/Renders/lowpoly_lookout_wire1.png", "/Renders/lowpoly_lookout_wire2.png", "/Renders/lowpoly_lookout_wire3.png"],
    description: {
      ru: "Lookout сделан по референсу как локация из Dragon Ball по заказу. В отличие от остальных моделей по Dragon Ball, именно Lookout оказался самой сложной и детальной из всех работ, которые я когда-либо делал",
      en: "The Lookout was commissioned from a reference as a location from Dragon Ball. Unlike the other Dragon Ball models, the Lookout turned out to be the most complex and detailed of all the work I've ever done",
      cz: "Lookout vznikl na zakázku podle reference jako lokace z Dragon Ball. Na rozdíl od ostatních modelů z Dragon Ball se právě Lookout ukázal jako nejsložitější a nejdetailnější ze všech prací, které jsem kdy dělal",
      lt: "Lookout sukurtas pagal užsakymą ir referenciją kaip lokacija iš Dragon Ball. Skirtingai nei kiti Dragon Ball modeliai, būtent Lookout pasirodė pats sudėtingiausias ir detaliausias iš visų kada nors mano atliktų darbų",
    },
  },
  {
    id: "mouse",
    title: { ru: "Mouse", en: "Mouse", cz: "Mouse", lt: "Mouse" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 276,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Character"],
    renderImage: "/Renders/lowpoly_mouse.png",
    wireframeImages: ["/Renders/lowpoly_mouse_wire.png"],
    description: {
      ru: "Персонаж, задумывавшийся в паре с котом для заказчика: стилизация должна была быть блочной, а референс можно было взять любой. Я сгенерировал референс через нейросеть и собрал модель по нему, но в итоге заказчик внезапно захотел стиль «Тома и Джерри» — я подал жалобу на трату времени, и его аккаунт заблокировали",
      en: "A character planned as a pair with the cat for a client: the style had to be blocky, and any reference was allowed. I generated a reference with a neural network and built the model from it, but in the end the client suddenly wanted a \"Tom and Jerry\" style — I reported the wasted time, and the client's account was banned",
      cz: "Postavička navržená do páru s kocourem pro klienta: stylizace měla být kostkovaná a reference mohla být libovolná. Referenci jsem vygeneroval pomocí neuronové sítě a podle ní sestavil model, ale nakonec klient najednou chtěl styl „Toma a Jerryho“ — podal jsem stížnost na promarněný čas a účet klienta byl zablokován",
      lt: "Personažas, sumanytas poroje su katinu užsakovui: stilius turėjo būti kubelių, o referenciją buvo galima pasirinkti bet kokią. Referenciją sugeneravau neuroniniu tinklu ir pagal ją sukūriau modelį, bet galiausiai užsakovas staiga panoro „Tomo ir Džerio“ stiliaus — pateikiau skundą dėl iššvaistyto laiko, ir užsakovo paskyra buvo užblokuota",
    },
  },
  {
    id: "portal1",
    title: { ru: "Portal1", en: "Portal1", cz: "Portal1", lt: "Portal1" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 3828,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Architecture"],
    renderImage: "/Renders/lowpoly_portal1.png",
    wireframeImages: ["/Renders/lowpoly_portal1_wire.png"],
    description: {
      ru: "Первый вариант интерактивного портала для телепортации между островами, выполненный по референсу заказчика. Чтобы модели в серии не выглядели однотипно, этот портал сделан без верхнего декоративного элемента, но с более проработанными боковыми деталями",
      en: "The first version of an interactive portal for teleporting between islands, built from the client's reference. To keep the models in the series from looking alike, this portal has no top decorative element but more detailed side pieces",
      cz: "První varianta interaktivního portálu pro teleportaci mezi ostrovy, vytvořená podle reference klienta. Aby modely v sérii nevypadaly stejně, je tento portál bez horního dekorativního prvku, zato s propracovanějšími bočními detaily",
      lt: "Pirmasis interaktyvaus portalo, skirto teleportuotis tarp salų, variantas, sukurtas pagal užsakovo referenciją. Kad serijos modeliai neatrodytų vienodi, šis portalas padarytas be viršutinio dekoratyvinio elemento, bet su labiau išdirbtomis šoninėmis detalėmis",
    },
  },
  {
    id: "portal2",
    title: { ru: "Portal2", en: "Portal2", cz: "Portal2", lt: "Portal2" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 1660,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Architecture"],
    renderImage: "/Renders/lowpoly_portal2.png",
    wireframeImages: ["/Renders/lowpoly_portal2_wire.png"],
    description: {
      ru: "Второй вариант портала, созданный по референсу заказчика и выделяющийся более ярким свечением и декоративной короной наверху. Чтобы корона органично вписывалась в силуэт, я изменил геометрию верхней части рамки, добавив заострение по центру",
      en: "The second portal version, built from the client's reference and set apart by a brighter glow and a decorative crown on top. To make the crown fit the silhouette naturally, I changed the geometry of the top of the frame, adding a point in the center",
      cz: "Druhá varianta portálu, vytvořená podle reference klienta, která vyniká jasnější září a dekorativní korunou nahoře. Aby koruna přirozeně zapadla do siluety, upravil jsem geometrii horní části rámu a přidal uprostřed špičku",
      lt: "Antrasis portalo variantas, sukurtas pagal užsakovo referenciją, išsiskiriantis ryškesniu švytėjimu ir dekoratyvine karūna viršuje. Kad karūna natūraliai įsilietų į siluetą, pakeičiau viršutinės rėmo dalies geometriją, centre pridėdamas smaigalį",
    },
  },
  {
    id: "portal3",
    title: { ru: "Portal3", en: "Portal3", cz: "Portal3", lt: "Portal3" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 4280,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Architecture"],
    renderImage: "/Renders/lowpoly_portal3.png",
    wireframeImages: ["/Renders/lowpoly_portal3_wire.png"],
    description: {
      ru: "Интерактивный портал для быстрого перемещения между островами, созданный по референсу заказчика. Позволяет игроку экономить время за счёт мгновенной телепортации при входе в зону портала и оформлен с отсылкой к лидерборду",
      en: "An interactive portal for fast travel between islands, built from the client's reference. It saves the player time with instant teleportation on entering the portal zone, and its design references the leaderboard",
      cz: "Interaktivní portál pro rychlý přesun mezi ostrovy, vytvořený podle reference klienta. Hráči šetří čas okamžitou teleportací při vstupu do zóny portálu a jeho vzhled odkazuje na žebříček",
      lt: "Interaktyvus portalas greitam judėjimui tarp salų, sukurtas pagal užsakovo referenciją. Leidžia žaidėjui sutaupyti laiko akimirksniu teleportuojantis įžengus į portalo zoną, o jo apipavidalinimas primena lyderių lentelę",
    },
  },
  {
    id: "redplants",
    title: { ru: "Redplants", en: "Redplants", cz: "Redplants", lt: "Redplants" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 34020,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Environment"],
    renderImage: "/Renders/lowpoly_redplants.png",
    wireframeImages: ["/Renders/lowpoly_redplants_wire.png"],
    description: {
      ru: "Декоративные красные растения для одного из островов, созданные по референсу заказчика. Модель выполнена в таком стиле, чтобы работать как элемент окружения и дополнять оформление локации",
      en: "Decorative red plants for one of the islands, built from the client's reference. The model's style is designed to work as an environment piece and complement the location's look",
      cz: "Dekorativní červené rostliny pro jeden z ostrovů, vytvořené podle reference klienta. Model je ve stylu, který funguje jako prvek prostředí a doplňuje vzhled lokace",
      lt: "Dekoratyviniai raudoni augalai vienai iš salų, sukurti pagal užsakovo referenciją. Modelis atliktas tokiu stiliumi, kad veiktų kaip aplinkos elementas ir papildytų lokacijos apipavidalinimą",
    },
  },
  {
    id: "ribcage",
    title: { ru: "Ribcage", en: "Ribcage", cz: "Ribcage", lt: "Ribcage" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 446,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Prop"],
    renderImage: "/Renders/lowpoly_ribcage.png",
    wireframeImages: ["/Renders/lowpoly_ribcage_wire.png"],
    description: {
      ru: "Грудная клетка для декора окружения острова, созданная по референсу заказчика. В этот раз я сделал всё идеально и без поправок со стороны заказчика, в итоге модель хорошо дополняет остров",
      en: "A ribcage for decorating the island environment, built from the client's reference. This time I nailed it with no revisions requested by the client, and the model complements the island well",
      cz: "Hrudní koš jako dekorace prostředí ostrova, vytvořený podle reference klienta. Tentokrát jsem vše udělal napoprvé a bez připomínek klienta, a model tak ostrov pěkně doplňuje",
      lt: "Krūtinės ląsta salos aplinkos dekorui, sukurta pagal užsakovo referenciją. Šįkart viską padariau idealiai ir be užsakovo pataisymų, todėl modelis puikiai papildo salą",
    },
  },
  {
    id: "room",
    title: { ru: "Room", en: "Room", cz: "Room", lt: "Room" },
    category: "personal", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 1428575,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Architecture"],
    renderImage: "/Renders/lowpoly_room.png",
    wireframeImages: ["/Renders/lowpoly_room_wire.png", "/Renders/lowpoly_room_wire1.png", "/Renders/lowpoly_room_wire2.png", "/Renders/lowpoly_room_wire3.png", "/Renders/lowpoly_room_wire4.png", "/Renders/lowpoly_room_wire5.png", "/Renders/lowpoly_room_wire6.png"],
    description: {
      ru: "Это моя первая локация, которую я делал в Blender. Комната задумывалась как убежище от монстра для хоррора в Roblox Studio, который мы хотели сделать вместе с другом, когда оба только изучали программу. Крышу я убрал из рендера, чтобы хорошо показать само пространство комнаты. Друг в итоге забросил и проект, и Blender, а я продолжил заниматься и развиваться дальше",
      en: "This is the first location I ever made in Blender. The room was meant as a hideout from a monster in a Roblox Studio horror game that a friend and I wanted to make while we were both still learning the software. I removed the roof from the render to show the room's space clearly. My friend eventually dropped both the project and Blender, while I kept going and growing",
      cz: "Tohle je moje první lokace, kterou jsem dělal v Blenderu. Místnost měla sloužit jako úkryt před monstrem v hororu v Roblox Studiu, který jsme chtěli udělat s kamarádem, když jsme se oba program teprve učili. Střechu jsem z renderu odstranil, aby byl dobře vidět samotný prostor místnosti. Kamarád nakonec projekt i Blender opustil, zatímco já pokračoval a dál se rozvíjel",
      lt: "Tai mano pirmoji lokacija, kurią kūriau Blender'yje. Kambarys buvo sumanytas kaip slėptuvė nuo pabaisos siaubo žaidime Roblox Studio, kurį norėjome sukurti kartu su draugu, kai abu tik mokėmės programos. Stogą iš renderio pašalinau, kad gerai matytųsi pati kambario erdvė. Draugas galiausiai metė ir projektą, ir Blender, o aš tęsiau ir toliau tobulėjau",
    },
  },
  {
    id: "sci-fi_chest",
    title: { ru: "Sci Fi Chest", en: "Sci Fi Chest", cz: "Sci Fi Chest", lt: "Sci Fi Chest" },
    category: "personal", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 3272,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Prop"],
    renderImage: "/Renders/lowpoly_sci-fi_chest.png",
    wireframeImages: ["/Renders/lowpoly_sci-fi_chest_wire.png"],
    description: {
      ru: "Сундук для моего собственного проекта в стиле зомби-апокалипсиса. Модель проектировалась как интерактивный объект: при взаимодействии с сундуком открывается оружейный инвентарь игрока",
      en: "A chest for my own zombie-apocalypse project. The model was designed as an interactive object: interacting with the chest opens the player's weapon inventory",
      cz: "Truhla pro můj vlastní projekt ve stylu zombie apokalypsy. Model byl navržen jako interaktivní objekt: při interakci s truhlou se otevře hráčův inventář zbraní",
      lt: "Skrynia mano paties zombių apokalipsės stiliaus projektui. Modelis projektuotas kaip interaktyvus objektas: sąveikaujant su skrynia atsidaro žaidėjo ginklų inventorius",
    },
  },
  {
    id: "snowytree1",
    title: { ru: "Snowytree1", en: "Snowytree1", cz: "Snowytree1", lt: "Snowytree1" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 304,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Environment"],
    renderImage: "/Renders/lowpoly_snowytree1.png",
    wireframeImages: ["/Renders/lowpoly_snowytree1_wire.png"],
    description: {
      ru: "Снежное дерево для декора окружения, созданное по референсу заказчика для зимнего острова. Я взял за основу модель второго дерева, изменил её форму так, чтобы снег был хорошо заметен, и оформил как отдельную снежную вариацию",
      en: "A snowy tree for environment decoration, built from the client's reference for the winter island. I took the second tree model as a base, reshaped it so the snow would be clearly visible, and made it a separate snowy variant",
      cz: "Zasněžený strom pro dekoraci prostředí, vytvořený podle reference klienta pro zimní ostrov. Jako základ jsem vzal model druhého stromu, upravil jeho tvar tak, aby byl sníh dobře vidět, a pojal ho jako samostatnou zasněženou variantu",
      lt: "Apsnigtas medis aplinkos dekorui, sukurtas pagal užsakovo referenciją žiemos salai. Pagrindu paėmiau antrojo medžio modelį, pakeičiau jo formą, kad sniegas būtų gerai matomas, ir apipavidalinau kaip atskirą snieguotą variantą",
    },
  },
  {
    id: "trampoline",
    title: { ru: "Trampoline", en: "Trampoline", cz: "Trampoline", lt: "Trampoline" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 3080,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Prop"],
    renderImage: "/Renders/lowpoly_trampoline.png",
    wireframeImages: ["/Renders/lowpoly_trampoline_wire.png"],
    description: {
      ru: "Батут, созданный по референсу заказчика: он вписан в окружение как элемент локации, но при этом имеет собственную игровую механику. Когда игрок оказывается над батутом, его высоко подбрасывает до уровня облаков, откуда можно добраться до других островов",
      en: "A trampoline built from the client's reference: it fits into the environment as part of the location but also has its own gameplay mechanic. When the player lands on it, they are launched high up to cloud level, from where they can reach other islands",
      cz: "Trampolína vytvořená podle reference klienta: zapadá do prostředí jako prvek lokace, ale zároveň má vlastní herní mechaniku. Když se hráč ocitne nad trampolínou, vymrští ho vysoko až do úrovně mraků, odkud se dá dostat na další ostrovy",
      lt: "Batutas, sukurtas pagal užsakovo referenciją: jis įkomponuotas į aplinką kaip lokacijos elementas, bet kartu turi savo žaidimo mechaniką. Kai žaidėjas atsiduria virš batuto, jį aukštai išmeta iki debesų lygio, iš kur galima pasiekti kitas salas",
    },
  },
  {
    id: "trashbin",
    title: { ru: "Trashbin", en: "Trashbin", cz: "Trashbin", lt: "Trashbin" },
    category: "personal", // Update category to "client" or "personal"
    polyType: "high",
    polygons: 781824,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Prop"],
    renderImage: "/Renders/lowpoly_trashbin.png",
    wireframeImages: ["/Renders/lowpoly_trashbin_wire1.png", "/Renders/lowpoly_trashbin_wire2.png", "/Renders/lowpoly_trashbin_wire3.png"],
    description: {
      ru: "Эта хай-поли модель мусорки — одна из работ, которые я сделал для своих видеоуроков по созданию моделей в рамках подработки и выложил на YouTube, чтобы преподаватель мог показать их группе детей. Урок получился удачным: дети всё повторили без проблем",
      en: "This high-poly trash bin is one of the models I made for my 3D-modeling video lessons as a side job and uploaded to YouTube so a teacher could show them to a group of kids. The lesson went well: the kids followed along without any problems",
      cz: "Tento high-poly model odpadkového koše je jednou z prací, které jsem v rámci přivýdělku vytvořil pro svá videa o tvorbě modelů a nahrál na YouTube, aby je učitel mohl ukázat skupině dětí. Lekce se povedla: děti vše zopakovaly bez problémů",
      lt: "Šis high-poly šiukšliadėžės modelis — vienas iš darbų, kuriuos sukūriau savo vaizdo pamokoms apie modelių kūrimą, dirbdamas papildomai, ir įkėliau į YouTube, kad mokytojas galėtų juos parodyti vaikų grupei. Pamoka pavyko: vaikai viską pakartojo be problemų",
    },
  },
  {
    id: "tree1",
    title: { ru: "Tree1", en: "Tree1", cz: "Tree1", lt: "Tree1" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 1310,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Environment"],
    renderImage: "/Renders/lowpoly_tree1.png",
    wireframeImages: ["/Renders/lowpoly_tree1_wire.png"],
    description: {
      ru: "Первый вариант из набора трёх деревьев для оформления острова, созданный по референсу заказчика. Как элемент окружения оно выделяется более высокой формой и небольшими участками крупной листвы квадратной формы",
      en: "The first of a set of three trees for decorating the island, built from the client's reference. As an environment piece it stands out with a taller shape and small clusters of large, square foliage",
      cz: "První varianta ze sady tří stromů pro výzdobu ostrova, vytvořená podle reference klienta. Jako prvek prostředí vyniká vyšším tvarem a menšími shluky velkých čtvercových listů",
      lt: "Pirmasis variantas iš trijų medžių rinkinio salai apipavidalinti, sukurtas pagal užsakovo referenciją. Kaip aplinkos elementas jis išsiskiria aukštesne forma ir nedideliais stambios kvadratinės lapijos plotais",
    },
  },
  {
    id: "tree2",
    title: { ru: "Tree2", en: "Tree2", cz: "Tree2", lt: "Tree2" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 224,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Environment"],
    renderImage: "/Renders/lowpoly_tree2.png",
    wireframeImages: ["/Renders/lowpoly_tree2_wire.png"],
    description: {
      ru: "Второй вариант из набора трёх деревьев для оформления острова, созданный по референсу заказчика. Как элемент окружения модель выполнена в простом стилизованном виде и выделяется тем, что это единственная ель среди всех деревьев",
      en: "The second of a set of three trees for decorating the island, built from the client's reference. As an environment piece it has a simple stylized look and stands out as the only spruce among all the trees",
      cz: "Druhá varianta ze sady tří stromů pro výzdobu ostrova, vytvořená podle reference klienta. Jako prvek prostředí má jednoduchý stylizovaný vzhled a vyniká tím, že je jediným smrkem mezi všemi stromy",
      lt: "Antrasis variantas iš trijų medžių rinkinio salai apipavidalinti, sukurtas pagal užsakovo referenciją. Kaip aplinkos elementas modelis atliktas paprastu stilizuotu būdu ir išsiskiria tuo, kad tai vienintelė eglė tarp visų medžių",
    },
  },
  {
    id: "tree3",
    title: { ru: "Tree3", en: "Tree3", cz: "Tree3", lt: "Tree3" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 648,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Environment"],
    renderImage: "/Renders/lowpoly_tree3.png",
    wireframeImages: ["/Renders/lowpoly_tree3_wire.png"],
    description: {
      ru: "Третий вариант из набора деревьев для оформления острова, созданный по референсу заказчика как элемент окружения. Оно такое же высокое, как первый вариант, но по стилю ближе ко второму дереву, при этом листва расположена выше",
      en: "The third of a set of trees for decorating the island, built from the client's reference as an environment piece. It is as tall as the first version but closer in style to the second tree, with the foliage placed higher up",
      cz: "Třetí varianta ze sady stromů pro výzdobu ostrova, vytvořená podle reference klienta jako prvek prostředí. Je stejně vysoký jako první varianta, stylem má ale blíž k druhému stromu a listí je umístěno výš",
      lt: "Trečiasis variantas iš medžių rinkinio salai apipavidalinti, sukurtas pagal užsakovo referenciją kaip aplinkos elementas. Jis toks pat aukštas kaip pirmasis variantas, bet stiliumi artimesnis antrajam medžiui, o lapija išdėstyta aukščiau",
    },
  },
  {
    id: "trunkssword",
    title: { ru: "Trunkssword", en: "Trunkssword", cz: "Trunkssword", lt: "Trunkssword" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 4022,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Weapon"],
    renderImage: "/Renders/lowpoly_trunkssword.png",
    wireframeImages: ["/Renders/lowpoly_trunkssword_wire.png"],
    description: {
      ru: "Меч Транкса из вселенной Dragon Ball, сделанный по референсу на заказ для одного из наших с командой проектов. По задумке меч идёт в паре с креплением-ножнами за спиной персонажа, откуда он выхватывается одной рукой в отдельной анимации",
      en: "Trunks' sword from the Dragon Ball universe, commissioned from a reference for one of my team's projects. The sword is designed to pair with a scabbard mount on the character's back, from which it is drawn one-handed in a dedicated animation",
      cz: "Trunksův meč ze světa Dragon Ball, vytvořený na zakázku podle reference pro jeden z projektů mého týmu. Meč je navržen v páru s pochvou upevněnou na zádech postavy, odkud se v samostatné animaci tasí jednou rukou",
      lt: "Trunkso kardas iš Dragon Ball visatos, sukurtas pagal užsakymą ir referenciją vienam iš mūsų komandos projektų. Pagal sumanymą kardas eina poroje su makštimis ant personažo nugaros, iš kurių jis viena ranka ištraukiamas atskiroje animacijoje",
    },
  },
  {
    id: "windmill",
    title: { ru: "Windmill", en: "Windmill", cz: "Windmill", lt: "Windmill" },
    category: "client", // Update category to "client" or "personal"
    polyType: "low",
    polygons: 150,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Architecture"],
    renderImage: "/Renders/lowpoly_windmill.png",
    wireframeImages: ["/Renders/lowpoly_windmill_wire.png"],
    description: {
      ru: "Ветряная мельница, созданная по референсу заказчика в качестве декоративного объекта для одного из островов. Она выделяется в локации тем, что имеет больше деталей в отличие от других моделей и сама по себе большого размера, при этом лопасти выполнены так, чтобы при необходимости добавить им анимацию вращения",
      en: "A windmill built from the client's reference as a decorative object for one of the islands. It stands out in the location for having more detail than the other models and for its large size, and the blades are built so a rotation animation can be added if needed",
      cz: "Větrný mlýn vytvořený podle reference klienta jako dekorativní objekt pro jeden z ostrovů. V lokaci vyniká tím, že má oproti ostatním modelům více detailů a je sám o sobě velký, přičemž lopatky jsou udělané tak, aby jim šlo v případě potřeby přidat animaci otáčení",
      lt: "Vėjo malūnas, sukurtas pagal užsakovo referenciją kaip dekoratyvinis objektas vienai iš salų. Lokacijoje jis išsiskiria tuo, kad turi daugiau detalių nei kiti modeliai ir pats savaime yra didelis, o sparnai padaryti taip, kad prireikus būtų galima pridėti sukimosi animaciją",
    },
  },
  {
    id: "pumpkin",
    title: { ru: "Pumpkin", en: "Pumpkin", cz: "Pumpkin", lt: "Pumpkin" },
    category: "personal", // Update category to "client" or "personal"
    polyType: "mid",
    polygons: 38296,
    software: ["Blender"],
    textures: { ru: "", en: "", cz: "", lt: "" },
    tags: ["Prop"],
    renderImage: "/Renders/midpoly_pumpkin.png",
    wireframeImages: ["/Renders/midpoly_pumpkin_wire.png"],
    description: {
      ru: "Эту тыкву я сделал к Хэллоуину в свободный день — просто захотелось смоделировать что-то своё для души. В дальнейшем планирую добавить её в наш проект по Dragon Ball как эксклюзивный аксессуар создателя",
      en: "I made this pumpkin for Halloween on a free day — I just felt like modeling something of my own, for fun. Later I plan to add it to our Dragon Ball project as an exclusive creator accessory",
      cz: "Tuhle dýni jsem udělal na Halloween ve volný den — prostě jsem chtěl vymodelovat něco svého pro radost. Později ji plánuji přidat do našeho projektu Dragon Ball jako exkluzivní doplněk tvůrce",
      lt: "Šį moliūgą padariau Helovinui laisvą dieną — tiesiog norėjosi sumodeliuoti kažką savo, dėl malonumo. Ateityje planuoju jį pridėti į mūsų Dragon Ball projektą kaip išskirtinį kūrėjo aksesuarą",
    },
  },
];

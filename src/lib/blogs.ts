export interface BlogPost {
  id: number;
  title: string;
  author: string;
  image: string;
  date: string;
  views: number;
  comments: number;
  excerpt: string;
  body: string[];
}

// Static content, no backend. Swap for DB/CMS when posts are managed live.
export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Why Tarri Poha Is Nagpur's True Breakfast Icon And How We Make It Fresh Every Morning.",
    author: "Ananya Deshmukh",
    image: "/gallary/tarri poha.webp",
    date: "22 June 2026",
    views: 187,
    comments: 42,
    excerpt:
      "Spicy black chana tarri poured over steaming poha — widely rated the best poha in Nagpur. A behind-the-scenes look at how our signature tarri poha recipe is built fresh every single dawn.",
    body: [
      "Tarri poha is not just a dish in Nagpur — it is a morning cultural institution. While flattened rice is eaten across Maharashtra and Madhya Pradesh, nowhere does it possess the unapologetic, fiery soul of Nagpur's signature chana tarri.",
      "The secret lies in the contrast: pillow-soft steamed poha tempered with mustard seeds, curry leaves, and turmeric on one side, meets a slow-simmered, spice-infused black chana gravy on the other. A generous garnish of crisp sev, finely diced raw onions, and a fresh squeeze of lemon completes the legendary bowl.",
      "At Pohewala, our cooks start brewing the tarri before sunrise. Using twelve stone-ground spices, cold-pressed oil, and an overnight soak of desi black chana, we slow-simmer until the rich red spiced oil (the 'tarri') separates and infuses every spoonful.",
      "If you are searching for the best breakfast in Nagpur or searching for authentic tarri poha near you, Pohewala keeps this legacy alive with unwavering hygienic standards and authentic hometown flavor.",
    ],
  },
  {
    id: 2,
    title: "From Cutting Chai To Cold Coffee: The Story Behind Every Sip We Serve At Our Outlets.",
    author: "Aarav Sharma",
    image: "/gallary/thick coffee.webp",
    date: "14 July 2026",
    views: 142,
    comments: 29,
    excerpt:
      "From Nagpur's beloved adrak cutting chai to thick, velvety cold coffee — explore how our handcrafted beverage menu pairs perfectly with every breakfast and snack.",
    body: [
      "No Indian breakfast counter is complete without the rhythmic clink of chai glasses and the comforting aroma of fresh crushed ginger and green cardamom. In Nagpur, cutting chai is more than a drink; it is an unspoken connection between friends, commuters, and food lovers.",
      "At Pohewala, our signature cutting chai is brewed in continuous small batches using full-cream milk, single-origin Assam tea leaves, and freshly pounded spices. It is strong, comforting, and designed to cut through the fiery warmth of a morning tarri poha bowl.",
      "By mid-afternoon, when Nagpur's sunny weather takes over, our patrons turn to another outlet favorite: our thick, creamy cold coffee. Whipped with premium cocoa and ice cream, it delivers a dessert-like refreshment that re-energizes your work day.",
      "Whether you need that sunrise caffeine kick or an afternoon sweet chill, Pohewala's beverage lineup is prepared with pure ingredients and zero compromises.",
    ],
  },
  {
    id: 3,
    title: "From A Family Recipe To A Poha Franchise: How Pohewala Is Taking Nagpur's Breakfast National.",
    author: "Aarav Sharma",
    image: "/gallary/kanda poha.webp",
    date: "28 August 2026",
    views: 245,
    comments: 68,
    excerpt:
      "How a humble family recipe sparked India's fastest-growing poha QSR chain — and what makes the Pohewala franchise opportunity a high-ROI business for entrepreneurs nationwide.",
    body: [
      "Every great food brand begins with an obsession. For Pohewala, it began with a simple question: Why isn't India's favorite, healthiest morning breakfast organized into a modern, hygienic Quick Service Restaurant (QSR) chain?",
      "For generations, poha was confined either to street-side carts with questionable hygiene or expensive fine-dining menus where it lost its authentic street soul. Pohewala bridged that gap — offering spotless open kitchens, standardized recipes, rapid prep times, and accessible price points.",
      "Today, as entrepreneurs look for profitable food franchise opportunities in India, the breakfast QSR segment stands out. With low raw-material wastage, steady all-day foot traffic, and high customer retention, our franchise model empowers outlet partners with turn-key operational support, centralized spices, and extensive staff training.",
      "From Nagpur to metros across India, Pohewala is proving that traditional regional comfort food has the power to build the next generation of scalable food businesses.",
    ],
  },
  {
    id: 4,
    title: "Nothing Beats Monsoon Rain With Piping Hot Crispy Sabudana Vada And Street Snacks.",
    author: "Ananya Deshmukh",
    image: "/gallary/sabudana vada.webp",
    date: "10 September 2026",
    views: 115,
    comments: 37,
    excerpt:
      "When the monsoon clouds roll in, nothing satisfies like golden-fried, crunchy sabudana vadas and hot savory bites served fresh from Pohewala's kitchen.",
    body: [
      "There is an irresistible craving that arrives with the first monsoon showers in central India: the craving for sizzling, golden-fried snacks paired with a steaming cup of tea.",
      "While bhajiya and pakoras are monsoon staples, Pohewala's crispy Sabudana Vada has earned a devoted following. Crisp and crackling on the outside, fluffy and tender on the inside, each patty is made from premium sago pearls, roasted crushed peanuts, cumin, and fresh green chillies.",
      "Fried to order in fresh oil, our vadas never feel greasy or soggy. Served alongside tangy curd chutney and spicy green dip, it is the ultimate snack to savor while watching raindrops wash over the city.",
      "Stop by your nearest Pohewala outlet this rainy season and indulge in Nagpur's favorite monsoon ritual.",
    ],
  },
  {
    id: 5,
    title: "Misal Poha vs Misal Pav: Decoding Maharashtra's Spiciest Morning Debate.",
    author: "Rohan Kulkarni",
    image: "/gallary/misal poha.webp",
    date: "19 September 2026",
    views: 168,
    comments: 53,
    excerpt:
      "Is fiery sprouted-moth kat best enjoyed with soft leavened pav or layered over light, lemon-steamed poha? We break down Maharashtra's ultimate breakfast rivalry.",
    body: [
      "Few dishes evoke as much culinary passion in Western and Central India as Misal. With its glistening layer of red rassa (spicy gravy), sprouted moth beans (matki), crunch of farsan, and lemon-coriander garnish, it represents the pinnacle of spicy morning dining.",
      "In Pune and Kolhapur, the debate leans heavily toward soft bakery ladi pav. But head east toward Vidarbha and Nagpur, and you will encounter a regional revelation: Misal Poha.",
      "By substituting heavy pav with light, gluten-free flattened rice, Misal Poha allows the complex layers of spices and sprouted legumes to soak deeply into every grain without weighing you down for the rest of the day.",
      "At Pohewala, we craft our Misal broth with authentic dry coconut, stone-crushed red chillies, and ginger-garlic paste. Taste both at our outlets and decide for yourself which side of the rivalry you stand on!",
    ],
  },
  {
    id: 6,
    title: "Is Poha The Ultimate Healthy Indian Breakfast? Nutrition, Calories, And Gut Health.",
    author: "Dr. Kavita Nair",
    image: "/gallary/dahi poha.webp",
    date: "2 October 2026",
    views: 290,
    comments: 74,
    excerpt:
      "Dietitians and fitness enthusiasts rate poha among India's most balanced breakfasts. Learn about iron enrichment, probiotics in Dahi Poha, and calorie density.",
    body: [
      "In a world crowded with processed morning cereals and sugary breakfast bars, traditional Indian breakfast items are re-emerging as global superfoods. Chief among them is poha (beaten rice).",
      "During the traditional processing of paddy into poha, passing through heavy iron rollers naturally enriches the flattened flakes with bioavailable dietary iron — making it an excellent natural booster for combatting anemia.",
      "Furthermore, poha is naturally gluten-free, easily digestible, and provides sustained carbohydrates that keep hunger pangs at bay without inducing morning lethargy. When paired with protein-rich roasted peanuts or prepared as Dahi Poha with natural curd, it delivers gut-friendly probiotics that nurture gut flora.",
      "At Pohewala, our dishes are prepared fresh with minimal healthy fats and fresh vegetable garnishes, making clean, healthy dining accessible to everyone on the go.",
    ],
  },
  {
    id: 7,
    title: "Fasting Flavors: The Secrets To Fluffy, Non-Sticky Sabudana Khichdi.",
    author: "Ananya Deshmukh",
    image: "/gallary/sabudana khichdi.webp",
    date: "18 October 2026",
    views: 133,
    comments: 31,
    excerpt:
      "Mastering Upvas cuisine: how our chefs create tender, non-sticky Sabudana Khichdi with roasted peanuts and ghee that makes fasting a celebration.",
    body: [
      "In Indian culinary culture, fasting days (Upvas) bring forth some of the most flavorful and comforting dishes in the home repertoire. Yet, anyone who has tried cooking Sabudana Khichdi knows its notorious pitfall: tapioca pearls turning into a gummy, sticky clump.",
      "The secret to restaurant-quality Sabudana Khichdi lies in precision water ratios, thorough starch rinsing, and a disciplined 6-hour slow soaking cycle. Every pearl must be soft to the center when pressed between your fingers, yet separate easily.",
      "In Pohewala kitchens, we toss our soaked sago with coarse roasted groundnuts, sendha namak (rock salt), green chillies, and ghee. The groundnuts act as natural spacers, preventing starch adhesion while coating each pearl in a rich, nutty aroma.",
      "Whether you are observing Ekadashi, Navratri, or simply craving clean comfort food, our fasting specials are prepared in strictly vegetarian conditions you can trust.",
    ],
  },
  {
    id: 8,
    title: "Desi Comfort: Why Fresh Butter-Tossed Stuffed Parathas Never Go Out Of Style.",
    author: "Aarav Sharma",
    image: "/gallary/aloo paratha.webp",
    date: "28 October 2026",
    views: 176,
    comments: 48,
    excerpt:
      "Tawa-roasted until golden brown and served with chilled curd and spicy pickle: explore why Pohewala's stuffed aloo and paneer parathas remain the ultimate comfort meal.",
    body: [
      "While poha is our namesake and passion, breakfast cravings in India are as diverse as its people. When hunger calls for something hearty and substantial, nothing rivals a steaming, tawa-roasted stuffed paratha.",
      "At Pohewala, our paratha dough is kneaded daily using 100% whole wheat flour with zero maida fillers. Our fillings — spiced mashed potatoes infused with roasted cumin, amchur, and coriander, or crumbly fresh malai paneer with green chillies — are seasoned to perfection.",
      "Each paratha is rolled fresh upon order and roasted slowly on heavy cast-iron tawas until the surface achieves a crisp, blistered golden shell while preserving a soft, steaming interior. Served with a generous dollop of white butter, refreshing curd, and homestyle pickle.",
      "From busy college students to working professionals seeking a wholesome lunch, our stuffed parathas bring the warmth of a mother's kitchen right to your table.",
    ],
  },
];

const menuData = [
    {
        id: 1,
        name: "Pad Thai",
        cuisine: "asian",
        description: "Stir-fried rice noodles with shrimp, tofu, peanuts, and tamarind sauce.",
        price: 1249.99,
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&q=80",
        tags: ["popular"],
        rating: 4.8,
        spicy: true
    },
    {
        id: 2,
        name: "Sushi Platter",
        cuisine: "asian",
        description: "Assorted nigiri and maki rolls with fresh wasabi and pickled ginger.",
        price: 3219.99,
        image: "https://png.pngtree.com/thumb_back/fw800/background/20241126/pngtree-display-of-a-sushi-platter-with-mixed-rolls-and-nigiri-image_16649162.jpg",
        tags: ["chef's pick"],
        rating: 4.9,
        spicy: false
    },
    {
        id: 3,
        name: "Tonkotsu Ramen",
        cuisine: "asian",
        description: "Rich pork bone broth with chashu, soft-boiled egg, nori, and wood ear mushrooms.",
        price: 1490.99,
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80",
        tags: ["popular"],
        rating: 4.7,
        spicy: false
    },
    {
        id: 4,
        name: "Dim Sum Basket",
        cuisine: "asian",
        description: "Steamed dumplings filled with shrimp, pork, and vegetables in bamboo baskets.",
        price: 1409.99,
        image: "https://img.freepik.com/premium-photo/dimsum-chinese-food-that-looks-very-delicious_166446-410.jpg",
        tags: [],
        rating: 4.6,
        spicy: false
    },
    {
        id: 5,
        name: "Kung Pao Chicken",
        cuisine: "asian",
        description: "Wok-fired chicken with peanuts, chili peppers, and Sichuan peppercorns.",
        price: 1369.99,
        image: "https://www.chewoutloud.com/wp-content/uploads/2022/08/Kung-Pao-Chicken-Horizontal.jpg",
        tags: [],
        rating: 4.5,
        spicy: true
    },
    {
        id: 6,
        name: "Bibimbap",
        cuisine: "asian",
        description: "Korean mixed rice bowl with sauteed vegetables, gochujang, and fried egg.",
        price: 1190.99,
        image: "https://www.seriouseats.com/thmb/9gYczIvS4R7ZvK19ahBns0xOG_k=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/20230113-Bibimbap-AmandaSuarez-hero-331e5e1ffa5b400fbb684e59b14d57c1.JPG",
        tags: ["vegetarian"],
        rating: 4.7,
        spicy: true
    },
    {
        id: 7,
        name: "Tom Yum Soup",
        cuisine: "asian",
        description: "Hot and sour Thai soup with prawns, lemongrass, galangal, and lime leaves.",
        price: 1074.99,
        image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiJmno9grl8YY1gCVTeJTg7rhG_QpOy1qqVUxuYZhWhTDNOjAdk9HKrEYumCqxxqmae2n4Dm2h1H-tTn7AX8mNmpddEu1G1RuVQIYXHTs8cMb-bO3gEbPpqtdFH1AIne4AyGSfAPc8oDIg/s1600/IMG_1427jk.jpg",
        tags: [],
        rating: 4.6,
        spicy: true
    },
    {
        id: 8,
        name: "Spring Rolls",
        cuisine: "asian",
        description: "Crispy golden rolls stuffed with vegetables and glass noodles, served with sweet chili.",
        price: 1705.99,
        image: "https://wpsu.org/wp-content/uploads/2023/02/fried-spring-rolls.jpg",
        tags: ["vegetarian"],
        rating: 4.4,
        spicy: false
    },

    {
        id: 9,
        name: "Margherita Pizza",
        cuisine: "european",
        description: "Wood-fired Neapolitan pizza with San Marzano tomatoes, fresh mozzarella, and basil.",
        price: 1475.99,
        image: "https://everydayairfryerrecipe.com/wp-content/uploads/2026/01/margherita-pizza-recipe.webp",
        tags: ["popular", "vegetarian"],
        rating: 4.8,
        spicy: false
    },
    {
        id: 10,
        name: "Beef Bourguignon",
        cuisine: "european",
        description: "Slow-braised beef in Burgundy wine with pearl onions, carrots, and mushrooms.",
        price: 2469.99,
        image: "https://www.proofdc.com/wp-content/uploads/media/02/90486277-beef-bourguignon-recipe-proofdc.jpg",
        tags: ["chef's pick"],
        rating: 4.9,
        spicy: false
    },
    {
        id: 11,
        name: "Seafood Paella",
        cuisine: "european",
        description: "Saffron-infused Spanish rice with prawns, mussels, calamari, and chorizo.",
        price: 1999.99,
        image: "https://www.platingsandpairings.com/wp-content/uploads/2016/01/seafood-paella-recipe-3-scaled.jpg",
        tags: ["popular"],
        rating: 4.8,
        spicy: false
    },
    {
        id: 12,
        name: "Fish & Chips",
        cuisine: "european",
        description: "Beer-battered Atlantic cod with twice-cooked chips, mushy peas, and tartar sauce.",
        price: 1584.99,
        image: "https://i.pinimg.com/736x/20/22/e0/2022e0cf90251567b8d7a6572a469f33.jpg",
        tags: [],
        rating: 4.5,
        spicy: false
    },
    {
        id: 13,
        name: "Pasta Carbonara",
        cuisine: "european",
        description: "Silky spaghetti with guanciale, pecorino Romano, egg yolk, and black pepper.",
        price: 1640.99,
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&q=80",
        tags: ["popular"],
        rating: 4.7,
        spicy: false
    },
    {
        id: 14,
        name: "Greek Salad",
        cuisine: "european",
        description: "Vine tomatoes, cucumber, Kalamata olives, feta cheese, and oregano vinaigrette.",
        price: 1093.99,
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80",
        tags: ["vegetarian"],
        rating: 4.4,
        spicy: false
    },
    {
        id: 15,
        name: "Wiener Schnitzel",
        cuisine: "european",
        description: "Golden pan-fried veal cutlet with lemon, lingonberry jam, and potato salad.",
        price: 1890.99,
        image: "https://thumbs.dreamstime.com/b/austrian-wiener-schnitzel-thin-breaded-veal-cutlet-pan-fried-delicious-austrian-wiener-schnitzel-thin-breaded-veal-cutlet-326237163.jpg",
        tags: [],
        rating: 4.6,
        spicy: false
    },
    {
        id: 16,
        name: "French Croissant",
        cuisine: "european",
        description: "Buttery, flaky all-butter croissant baked fresh daily with artisan jam.",
        price: 1059.99,
        image: "https://img.freepik.com/premium-photo/classic-croissant-with-flaky-layers-french-pastry-perfection_1106454-19082.jpg?w=2000",
        tags: ["vegetarian"],
        rating: 4.7,
        spicy: false
    },

    {
        id: 17,
        name: "Jollof Rice",
        cuisine: "african",
        description: "Smoky West African tomato rice cooked with scotch bonnet peppers and aromatic spices.",
        price: 1247.99,
        image: "https://thumbs.dreamstime.com/b/african-styled-jollof-rice-fried-chicken-created-generative-ai-293176600.jpg",
        tags: ["popular"],
        rating: 4.8,
        spicy: true
    },
    {
        id: 18,
        name: "Injera with Wat",
        cuisine: "african",
        description: "Ethiopian sourdough flatbread served with spiced lentil and chicken stews.",
        price: 1447.99,
        image: "https://img.freepik.com/premium-photo/ethiopian-injera-with-spicy-doro-wat-stew-tender-chicken-boiled-eggs-vibrant-dining-setting_1260445-3777.jpg?w=996",
        tags: ["chef's pick"],
        rating: 4.7,
        spicy: true
    },
    {
        id: 19,
        name: "Bobotie",
        cuisine: "african",
        description: "South African spiced meat bake with egg custard topping, served with yellow rice.",
        price: 1599.99,
        image: "https://www.bing.com/images/search?view=detailV2&ccid=rnLGfRHW&id=72F166D6C700A92F622DADD9279FA920C8401055&thid=OIP.rnLGfRHW46msK01fkubtbQHaEM&mediaurl=https%3A%2F%2Fourbigescape.com%2Fwp-content%2Fuploads%2F2023%2F11%2FLeonardo_Diffusion_XL_South_African_Bobotie_on_the_table_ready_1.jpg&cdnurl=https%3A%2F%2Fthfvnext.bing.com%2Fth%2Fid%2FR.ae72c67d11d6e3a9ac2b4d5f92e6ed6d%3Frik%3DVRBAyCCpnyfZrQ%26pid%3DImgRaw%26r%3D0&exph=1344&expw=2376&q=bobotie&FORM=IRPRST&ck=E1730CEA9E11DB69054007D5FBDB21D3&selectedIndex=4&itb=0&cw=915&ch=437&ajaxhist=0&ajaxserp=0",
          tags: [],
        rating: 4.5,
        spicy: false
    },
    {
        id: 20,
        name: "Bunny Chow",
        cuisine: "african",
        description: "Durban-style hollowed bread loaf filled with fragrant lamb curry.",
        price: 1145.99,
        image: "https://media.audleytravel.com/-/media/images/home/africa/south-africa/country-guides/south-africa-beyond-safari-and-wine/shutterstock_2283389403_bunny_chow.jpg?q=60&w=1600&h=1142",
        tags: [],
        rating: 4.6,
        spicy: true
    },
    {
        id: 21,
        name: "Lamb Tagine",
        cuisine: "african",
        description: "Moroccan slow-cooked lamb with apricots, almonds, and warm Ras el Hanout spices.",
        price: 2297.99,
        image: "https://stirthatpot.com/wp-content/uploads/2024/03/moroccan-spiced-lamb-tagine-2.jpg",
        tags: ["chef's pick"],
        rating: 4.9,
        spicy: false
    },
    {
        id: 22,
        name: "Peri-Peri Chicken",
        cuisine: "african",
        description: "Flame-grilled chicken marinated in fiery peri-peri chili sauce with lemon.",
        price: 1690.99,
        image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=600&q=80",
        tags: ["popular"],
        rating: 4.7,
        spicy: true
    },
    {
        id: 23,
        name: "Fufu & Egusi",
        cuisine: "african",
        description: "Pounded yam dough served with rich melon seed soup, spinach, and smoked fish.",
        price: 1345.99,
        image: "https://img.freepik.com/premium-photo/nigerian-egusi-soup-with-pounded-yam-fufu_1327465-81458.jpg?w=826",
        tags: [],
        rating: 4.5,
        spicy: false
    },
    {
        id: 24,
        name: "Suya Skewers",
        cuisine: "african",
        description: "Nigerian spiced beef skewers rubbed with ground peanuts and cayenne pepper.",
        price: 1090.99,
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
        tags: ["popular"],
        rating: 4.6,
        spicy: true
    }
];

const cuisineCategories = {
    asian: {
        name: "Asian",
        icon: "fa-bowl-food",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&q=80",
        description: "From the delicate art of sushi to fiery Sichuan wok creations — experience the incredible diversity of Asian flavors."
    },
    european: {
        name: "European",
        icon: "fa-wheat-awn",
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
        description: "Classic French bistro fare, rustic Italian trattoria dishes, and hearty British comfort — Europe's finest on your plate."
    },
    african: {
        name: "African",
        icon: "fa-mortar-pestle",
        image: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=800&q=80",
        description: "Bold spice blends, smoky flavors, and generations of culinary tradition — discover the richness of African cuisine."
    }
};

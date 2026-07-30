import {ImageSourcePropType} from 'react-native';

export type Category = 'Hats' | 'Tops' | 'Outerwear' | 'Bottoms' | 'Shoes';

export type Clothing = {
  id: string;
  name: string;
  description: string;
  category: Category;
  image: ImageSourcePropType;
  custom?: boolean;
};

const asset = (name: string): ImageSourcePropType => {
  const images: Record<string, ImageSourcePropType> = {
    ClassicFedora: require('./assets/ClassicFedora.png'),
    WoolBeanie: require('./assets/WoolBeanie.png'),
    BaseballCap: require('./assets/BaseballCap.png'),
    FlatCap: require('./assets/FlatCap.png'),
    BucketHat: require('./assets/BucketHat.png'),
    WhiteOxfordShirt: require('./assets/WhiteOxfordShirt.png'),
    BasicBlackTShirt: require('./assets/BasicBlackTShirt.png'),
    ClassicPoloShirt: require('./assets/ClassicPoloShirt.png'),
    LinenButtonShirt: require('./assets/LinenButtonShirt.png'),
    KnitCrewSweater: require('./assets/KnitCrewSweater.png'),
    TailoredBlazer: require('./assets/TailoredBlazer.png'),
    ClassicLeatherJacket: require('./assets/ClassicLeatherJacket.png'),
    DenimTruckerJacket: require('./assets/DenimTruckerJacket.png'),
    TimelessTrenchCoat: require('./assets/TimelessTrenchCoat.png'),
    ModernBomberJacket: require('./assets/ModernBomberJacket.png'),
    SlimFitJeans: require('./assets/SlimFitJeans.png'),
    ClassicChinoPants: require('./assets/ClassicChinoPants.png'),
    TailoredDressTrousers: require('./assets/TailoredDressTrousers.png'),
    UtilityCargoPants: require('./assets/UtilityCargoPants.png'),
    LinenSummerShorts: require('./assets/LinenSummerShorts.png'),
    WhiteLeatherSneakers: require('./assets/WhiteLeatherSneakers.png'),
    ClassicLeatherLoafers: require('./assets/ClassicLeatherLoafers.png'),
    ChelseaLeatherBoots: require('./assets/ChelseaLeatherBoots.png'),
    OxfordDressShoes: require('./assets/OxfordDressShoes.png'),
    PerformanceRunningSneakers: require('./assets/PerformanceRunningSneakers.png'),
  };
  return images[name];
};

const catalog: Array<[string, Category, string]> = [
  ['ClassicFedora', 'Hats', 'Timeless felt hat with a structured brim.'],
  ['WoolBeanie', 'Hats', 'Soft knitted beanie for casual outfits.'],
  ['BaseballCap', 'Hats', 'Minimal cotton cap for everyday wear.'],
  ['FlatCap', 'Hats', 'Classic tailored cap with a vintage look.'],
  ['BucketHat', 'Hats', 'Relaxed bucket hat for modern streetwear.'],
  ['WhiteOxfordShirt', 'Tops', 'Crisp button-up shirt for versatile styling.'],
  ['BasicBlackTShirt', 'Tops', 'Soft cotton essential for daily outfits.'],
  ['ClassicPoloShirt', 'Tops', 'Smart-casual polo with a clean fit.'],
  ['LinenButtonShirt', 'Tops', 'Lightweight shirt ideal for warm weather.'],
  ['KnitCrewSweater', 'Tops', 'Comfortable crewneck sweater for layering.'],
  ['TailoredBlazer', 'Outerwear', 'Elegant blazer suitable for formal looks.'],
  ['ClassicLeatherJacket', 'Outerwear', 'Classic leather jacket with modern styling.'],
  ['DenimTruckerJacket', 'Outerwear', 'Casual denim layer for everyday outfits.'],
  ['TimelessTrenchCoat', 'Outerwear', 'Long timeless coat with refined details.'],
  ['ModernBomberJacket', 'Outerwear', 'Sporty lightweight jacket with ribbed cuffs.'],
  ['SlimFitJeans', 'Bottoms', 'Dark denim jeans with a modern fit.'],
  ['ClassicChinoPants', 'Bottoms', 'Smart casual cotton trousers.'],
  ['TailoredDressTrousers', 'Bottoms', 'Elegant pants for business and formal wear.'],
  ['UtilityCargoPants', 'Bottoms', 'Functional pants with multiple pockets.'],
  ['LinenSummerShorts', 'Bottoms', 'Breathable shorts for summer outfits.'],
  ['WhiteLeatherSneakers', 'Shoes', 'Clean sneakers suitable for almost any outfit.'],
  ['ClassicLeatherLoafers', 'Shoes', 'Slip-on shoes with a sophisticated appearance.'],
  ['ChelseaLeatherBoots', 'Shoes', 'Sleek ankle boots with elastic side panels.'],
  ['OxfordDressShoes', 'Shoes', 'Classic lace-up shoes for formal occasions.'],
  ['PerformanceRunningSneakers', 'Shoes', 'Comfortable athletic shoes for casual wear.'],
];

export const initialClothes: Clothing[] = catalog.map(([name, category, description]) => ({
  id: name,
  name: name.replace(/([a-z])([A-Z])/g, '$1 $2'),
  category,
  description,
  image: asset(name),
}));

export const categories: Category[] = ['Hats', 'Tops', 'Outerwear', 'Bottoms', 'Shoes'];

export const questions = [
  'What are the biggest fashion trends this season, and which ones are worth trying?',
  'How can I build a timeless wardrobe without spending a fortune?',
  'What are the most common fashion mistakes people make, and how can they avoid them?',
  'How do you choose colors, fabrics, and accessories that work well together?',
  'Which clothing items do you consider essential for creating stylish outfits for almost any occasion?',
] as const;

export const answers: Record<string, string[]> = {
  [questions[0]]: [
    'This season is about relaxed tailoring, neutral color and high-quality basics. Try a structured blazer, straight-leg trousers or clean white sneakers. Earth tones make them effortless to combine, while one confident accent keeps the look personal.',
    'Minimalism is leading the conversation: clean shapes, better fabrics and fewer visible logos. Build a monochrome base, then use burgundy or forest green as a controlled accent. Fit should always come before novelty.',
    'Layering is the most useful trend to adopt. Combine a T-shirt, overshirt and light jacket, mixing denim, cotton and knit textures. You gain depth, comfort and an outfit that adapts throughout the day.',
    'Vintage details are back: relaxed denim, leather jackets, loafers and retro sneakers. Choose one piece that already speaks your language instead of recreating a costume.',
    'The strongest trend is confidence through simplicity. Start with timeless essentials and add one current item. That tension between polish and character is where modern style lives.',
  ],
  [questions[1]]: [
    'Buy fewer, better pieces. Begin with neutral T-shirts, dark jeans, a white shirt, blazer and clean sneakers. Every new item should work in at least three outfits.',
    'Great style is not a logo. Compare fabric, seams and fit in affordable stores, then spend only where wear-per-use will be high.',
    'Upgrade gradually, beginning with shoes, jackets and jeans. Durable everyday pieces repay you each time you reach for them.',
    'Build around classics and refresh with one seasonal detail. A leather jacket, tailored trousers and a fine sweater have a much longer life than a microtrend.',
    'Care is part of the budget: follow labels, store knitwear correctly and repair small damage early. Well-kept clothing looks premium for longer.',
  ],
  [questions[2]]: [
    'The most common mistake is poor fit. A small alteration can do more for an outfit than an expensive label.',
    'Too many statement pieces compete instead of communicating. Choose one focal point and give it room.',
    'Shoes finish the sentence. Keep them clean, in good repair and at the same level of formality as the outfit.',
    'Do not borrow every trend. Filter it through your lifestyle, proportions and confidence.',
    'When color feels chaotic, return to neutrals and introduce one accent through a jacket, shoe or accessory.',
  ],
  [questions[3]]: [
    'Begin with black, white, grey, navy or beige, then introduce one accent. A small palette feels intentional and makes dressing easier.',
    'Use texture for depth: cotton, denim, wool, leather and knitwear can make neighboring tones feel rich rather than flat.',
    'Accessories should support the silhouette. A watch, belt and simple eyewear are often enough.',
    'Match formality: leather shoes belong naturally with tailoring, while clean sneakers relax denim and casual jackets.',
    'When in doubt, simplify. Limit patterns, repeat one color and keep one or two accessories.',
  ],
  [questions[4]]: [
    'A white shirt, black and white T-shirts, dark jeans, tailored trousers and a neutral blazer form a flexible core.',
    'A quality jacket and clean sneakers solve more daily outfits than almost any statement purchase.',
    'White sneakers, leather shoes and comfortable boots cover casual, smart and formal settings.',
    'Well-fitting jeans, solid tees, knitwear and a classic coat create dozens of combinations.',
    'Finish the wardrobe with a leather belt, elegant watch, sunglasses and a simple structured bag.',
  ],
};

export const articleImages = [
  require('./assets/Image (Fashion).png'),
  require('./assets/Image (Fashion)-1.png'),
  require('./assets/Image (Fashion)-2.png'),
  require('./assets/Image (Fashion)-3.png'),
];

const articleBodies = [
  `A timeless wardrobe is not about owning hundreds of clothing items—it is about choosing versatile, well-made pieces that remain stylish regardless of changing trends.\n\nStart with classic basics such as a white button-up shirt, plain black and white T-shirts, dark denim jeans, tailored trousers, a neutral blazer, a lightweight sweater, and a quality jacket. Choose neutral colors because they pair effortlessly.\n\nFit is equally important. Clothing that fits your body properly creates cleaner proportions and enhances your silhouette. Accessories should complete an outfit rather than dominate it.`,
  `Successful outfits are rarely built around many bright colors at once. Begin with a neutral foundation before adding one or two accent colors.\n\nTexture changes how color behaves. Leather, denim, wool, linen, suede and cotton all reflect light differently. Mixing textures adds depth without complicated patterns.\n\nLighter colors feel fresh in spring and summer, while deeper warm tones naturally complement colder seasons.`,
  `The biggest fashion mistakes are usually unrelated to price. Poor fit is first: clothing that is too loose or too tight creates an unbalanced appearance.\n\nAvoid wearing too many statement pieces together. Let one item become the focal point. Keep footwear clean, garments pressed and accessories maintained.\n\nFinally, dress for the occasion. It demonstrates confidence and good judgment.`,
  `Every versatile wardrobe begins with high-quality basics: neutral T-shirts, a crisp white shirt, dark jeans, tailored trousers, knitwear and a classic blazer.\n\nClean white sneakers provide a casual option, while loafers, Chelsea boots or dress shoes cover formal situations. Finish with a belt, watch, sunglasses and a structured bag.`,
];

export const articles = [
  {id: 'timeless', title: 'Building a Timeless Wardrobe', label: 'STYLE', minutes: 7, body: articleBodies[0], image: articleImages[0]},
  {id: 'colors', title: 'How to Combine Colors Like a Stylist', label: 'COLOR', minutes: 5, body: articleBodies[1], image: articleImages[1]},
  {id: 'mistakes', title: 'Fashion Mistakes That Instantly Affect Your Style', label: 'DETAILS', minutes: 6, body: articleBodies[2], image: articleImages[2]},
  {id: 'essentials', title: 'Essential Clothing Every Closet Should Have', label: 'WARDROBE', minutes: 8, body: articleBodies[3], image: articleImages[3]},
];

export const quiz = [
  {image: require('./assets/Streetwear.png'), answer: 'Streetwear', options: ['Casual', 'Streetwear', 'Business', 'Formal']},
  {image: require('./assets/Formal.png'), answer: 'Formal', options: ['Bohemian', 'Streetwear', 'Athleisure', 'Formal']},
  {image: require('./assets/Business.png'), answer: 'Business', options: ['Streetwear', 'Old Money', 'Business', 'Preppy']},
  {image: require('./assets/Casual.png'), answer: 'Casual', options: ['Casual', 'Formal', 'Punk', 'Business']},
  {image: require('./assets/Streetwear-2.png'), answer: 'Streetwear', options: ['Classic', 'Casual', 'Streetwear', 'Formal']},
];

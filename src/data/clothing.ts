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
    ClassicFedora: require('../assets/clothing/hats/ClassicFedora.png'),
    WoolBeanie: require('../assets/clothing/hats/WoolBeanie.png'),
    BaseballCap: require('../assets/clothing/hats/BaseballCap.png'),
    FlatCap: require('../assets/clothing/hats/FlatCap.png'),
    BucketHat: require('../assets/clothing/hats/BucketHat.png'),
    WhiteOxfordShirt: require('../assets/clothing/tops/WhiteOxfordShirt.png'),
    BasicBlackTShirt: require('../assets/clothing/tops/BasicBlackTShirt.png'),
    ClassicPoloShirt: require('../assets/clothing/tops/ClassicPoloShirt.png'),
    LinenButtonShirt: require('../assets/clothing/tops/LinenButtonShirt.png'),
    KnitCrewSweater: require('../assets/clothing/tops/KnitCrewSweater.png'),
    TailoredBlazer: require('../assets/clothing/outerwear/TailoredBlazer.png'),
    ClassicLeatherJacket: require('../assets/clothing/outerwear/ClassicLeatherJacket.png'),
    DenimTruckerJacket: require('../assets/clothing/outerwear/DenimTruckerJacket.png'),
    TimelessTrenchCoat: require('../assets/clothing/outerwear/TimelessTrenchCoat.png'),
    ModernBomberJacket: require('../assets/clothing/outerwear/ModernBomberJacket.png'),
    SlimFitJeans: require('../assets/clothing/bottoms/SlimFitJeans.png'),
    ClassicChinoPants: require('../assets/clothing/bottoms/ClassicChinoPants.png'),
    TailoredDressTrousers: require('../assets/clothing/bottoms/TailoredDressTrousers.png'),
    UtilityCargoPants: require('../assets/clothing/bottoms/UtilityCargoPants.png'),
    LinenSummerShorts: require('../assets/clothing/bottoms/LinenSummerShorts.png'),
    WhiteLeatherSneakers: require('../assets/clothing/shoes/WhiteLeatherSneakers.png'),
    ClassicLeatherLoafers: require('../assets/clothing/shoes/ClassicLeatherLoafers.png'),
    ChelseaLeatherBoots: require('../assets/clothing/shoes/ChelseaLeatherBoots.png'),
    OxfordDressShoes: require('../assets/clothing/shoes/OxfordDressShoes.png'),
    PerformanceRunningSneakers: require('../assets/clothing/shoes/PerformanceRunningSneakers.png'),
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

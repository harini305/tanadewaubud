// Every item from the TanaRasa menu. Prices in thousand Rupiah.
const s = (t) => t.trim().split('\n').map((l) => l.split('|').map((x) => x.trim()));
export const MENU = [
  ['TanaDewa signature, for two', s(`Ayam betutu|259|Slow-cooked whole chicken in banana leaf with steamed rice, chicken broth, banana stem soup, crackers and sayur urab. Pairs with Sababay Reserve White
Bebek betutu|359|Slow-cooked whole duck in banana leaf with steamed rice, chicken broth, banana stem soup, crackers and sayur urab. Pairs with Sababay Reserve White
Babi samsam Kengetan|369|Slow-roasted pork belly with rice, cassava leaves, lawar, chicken satay lilit, ares soup and three sambals. Pairs with Sababay Ascaro`)],
  ['Balinese culinary delights', s(`Sayur urab|65|Steamed vegetables, grated coconut and Balinese herbs
Lawar cumi|85|Balinese calamari salad with long beans and young papaya
Sate ayam pelalah|115|Chicken satay, pelalah sauce, pickles, peanut sauce and rice
Babi goreng sambal matah|115|Crispy pork belly, raw sambal, cucumber salad and rice
Nasi campur Bali|115|Rice, shredded chicken, minced chicken satay, egg, tempeh, peanuts and urab
Bebek goreng Singakerta|150|Crispy duck, galangal floss, urab, sambal, rice and crackers
Udang bakar asam|155|Grilled prawns, sweet and sour tamarind sauce and rice
Snapper "nyat nyat"|159|Slow-cooked snapper in Balinese spices with urab, sambal, rice and crackers
Babi kecap|159|Pork belly braised in sweet soy with long bean salad, sambal, rice and crackers
Sari segara bakar|269|Grilled fish, prawns, mussels and squid with morning glory, sambal and rice`)],
  ['Indonesian archipelago', s(`Soto ayam|79|Clear chicken soup, glass noodles, turmeric broth and egg
Gado-gado|89|Vegetables, egg, potato, tofu, tempeh, crackers and peanut sauce
Nasi goreng rendang|125|Rendang fried rice with beef rendang, egg and shrimp crackers
Nasi goreng kampung|125|Fried rice with egg, grilled prawn, chicken skewer and shrimp crackers
Mie goreng ayam|125|Fried egg noodles with chicken skewer, grilled prawn and shrimp crackers
Sate campur|135|Chicken, beef and pork skewers with peanut sauce, rice, pickles and sambal
Nasi goreng pork belly|150|Fried rice with crispy pork belly, egg and shrimp crackers
Rendang sapi|150|Braised beef, grilled eggplant, corn fritter, green chilli sambal and rice
Snapper tuturuga|159|Snapper in turmeric and coconut milk with rice and crackers
Sop buntut|179|Slow-cooked oxtail and root vegetables with rice, sambal and crackers`)],
  ['Asian delights', s(`Crispy spring rolls|79|Four vegetarian rolls with sweet chilli sauce
Rice paper rolls|79|Four rolls with herbs, vermicelli and vegetables
Pan-fried mushroom dumplings|79|Five dumplings with chilli oil
Thai green curry|99|Coconut milk, vegetables, tofu and rice. Add chicken 29
Thai beef salad|119|Grilled beef, herbs, vegetables and lime dressing
Tom yum talay|125|Spicy-sour soup with shrimp, squid, fish and rice
Chicken tikka masala|129|With paratha bread and tomato chutney
Stir-fried beef|149|With vegetables, garlic, soy, lime and rice
Stir-fried pork|149|With vegetables, garlic, soy, lime and rice
Thai lime garlic steamed fish|159|Fish fillet with coriander, chilli, lime and rice`)],
  ['International', s(`Roasted pumpkin soup|79|Creamy puréed pumpkin
Creamy mushroom soup|79|Shiitake and button mushrooms with cream
Caesar salad|79|With bacon, Parmesan and croutons. Add grilled chicken 29 or prawns 39
Hawaiian chicken salad|119|Chicken, avocado, pineapple, quinoa and balsamic dressing
Tuna poke bowl|129|Marinated tuna, quinoa, edamame, avocado and pickled ginger
Vegetarian burger|129|Plant-based beancake, lettuce, tomato and fries
BLT sandwich|129|Sourdough, cheese, pork bacon, tomato, lettuce and fries
Club sandwich|139|Egg, cheese, grilled chicken, pork bacon and fries
Aglio e olio pasta|149|Spaghetti with prawns, garlic, chilli and Parmesan
Bolognese pasta|149|Slow-cooked ground beef, tomato and herbs
Creamy pesto chicken pasta|149|Chicken, basil, garlic and Parmesan
Seafood marinara pasta|149|Shrimp, mussels and calamari
Carbonara pasta|149|Bacon, egg and Parmesan
Chicken burger|149|Crispy chicken, caramelised onion, cheddar and fries
Balinese pizza|159|Betutu-style chicken, sambal matah and mozzarella
TanaRasa beef burger|169|Beef, cheese, fried egg, bacon and fries
Seafood marinara pizza|169|Shrimp, mussels, calamari and mozzarella
Meat lover pizza|169|Beef pepperoni, chicken, pork bacon, ground beef and mozzarella
BBQ pork ribs|259|With vegetables and fries, mashed potato or rice
Grilled beef tenderloin|409|With vegetables and fries, mashed potato or rice`)],
  ['More vegetarian plates and sides', s(`Nasi campur Bali vegetarian|99|Rice, tofu, egg, tempeh, peanuts and urab
Vegetarian fried rice|99|With tempeh, tofu, crackers and a vegetable skewer
Vegetarian fried noodles|99|With tempeh, tofu, crackers and a vegetable skewer
Stir-fried vegetables (cap cay)|99|With tofu, rice and crackers
Steamed white rice|19
Fries or potato wedges|59
Side salad with house dressing|59`)],
  ['Dessert', s(`Bubur injin|79|Black rice pudding, coconut milk and jackfruit
Banana fritters|79|With chocolate sauce and vanilla ice cream
Triple scoop ice cream|79|Three flavours
Cendol ice|79|Pandan jelly, palm sugar, jackfruit and coconut ice cream
Exotic fruit platter|79|Seasonal tropical fruit
Four elements of Tanadewa|89|Pisang goreng, dadar gulung, bubur injin and coconut ice cream
Cheesecake|89|With passion fruit and strawberry coulis
Molten cake|89|Warm chocolate cake with vanilla ice cream`)],
  ['Coffee and tea', s(`Balinese coffee|25
Espresso, single or double|30 / 35
Black coffee|35
Cappuccino, café latte, caramel macchiato latte or flat white|40
Jasmine green, lemongrass delight, temple of rose, midnight in Paris or masala chai|25
Iced coffee|35
Iced latte or iced cappuccino|40
Iced tea, lemon tea or mint tea|25
Affogato|45|Espresso with vanilla, coconut or chocolate ice cream`)],
  ['Cold drinks', s(`Fresh juice|55|Orange, honeydew, watermelon, papaya or mixed
Whole young coconut|50
Squash|45|Orange, lime or pineapple
Soft drinks|30|Coca-Cola, Coke Zero, Sprite, tonic or soda water
Still or sparkling water, 380 ml|40
Milkshake|50|Vanilla, chocolate or strawberry
Smoothies|55|The Dragons, Tropicool, Mix Berry, Zesty Cubes or Golden Tropic
Mocktails|50|Berry Mint, Ginger & Lime Sparkle, TanaSunrise, Jungle Ubud, Passion Mojito or Tana Ubud`)],
  ['Cocktails and beer', s(`Signature cocktails|150|Espresso Martini, Chocolate Martini, Ubud Tropical, Pineapple Punch or Royal Purple
Classic cocktails|150|Caipiroska, Long Island Iced Tea, Piña Colada, Margarita or Mojito
Red or white sangria|150
Watermelon Mint, Campuhan, Strawberry Crush or Tropical Ginger|125
Arak Negroni|150|Arak Bumbung, Campari and vermouth rosso
Janger, Legong, Bagus Bali, Sekar Ayu or Jegeg Bulan|115|Made with Arak Bumbung
Bintang, small or large|60 / 120
Singaraja|50`)],
  ['Spirits, by glass / by bottle', s(`Hendrick's|150 / 3,000
Bombay Sapphire|130 / 2,500
Gordon|110 / 1,800
Grey Goose|150 / 3,000
Absolut Original|110 / 2,000
Smirnoff|100 / 1,800
Bacardi Light, Bacardi Spiced or Myer's Dark Rum|110 / 2,000
Patron Reposado|250 / 4,000
Patron Silver|200 / 3,700
Jose Cuervo Gold|130 / 2,000
Glenfiddich 12, Glenlivet 12, Chivas Regal 12 or Johnnie Walker Black|150 / 3,500
Johnnie Walker Red, Jack Daniel's or Jim Beam|130 / 2,500`)],
  ['Wine, by bottle', s(`Bodega Norton Reserva Malbec|900|Argentina
Beringer Founders' Estate Pinot Noir or Cabernet Sauvignon|800|California
Castel Cabernet Sauvignon|800|France
Dourthe Grands Terroirs Bordeaux Supérieur|800|France
Mouton Cadet Classic Rouge|800|France
Monkey Puzzle Cabernet Sauvignon|700|Chile
Zilzie Shiraz|700|Australia
Two Islands Cabernet Merlot or Shiraz|600|Bali
Sababay Reserve Red|600|Bali
Sababay Red Velvet|500|Bali
Beringer Main & Vine Chardonnay|800|California
Dourthe Grands Terroirs Bordeaux Blanc|800|France
Castel Sauvignon Blanc|800|France
Mouton Cadet Classic Blanc|800|France
Ponte Chardonnay|700|Italy
Monkey Puzzle Sauvignon Blanc|700|Chile
Two Islands Pinot Grigio, Chardonnay or Riesling|600|Bali
Sababay Reserve White|600|Bali
Sababay White Velvet|500|Bali
Castel Rosé|800|France
Bach Viña Extrísima Rosado|800|Spain
Two Islands Rosé|600|Bali
Sababay Pink Blossom|550|Bali
Hatten Aga Rosé|500|Bali
Alba Luna Prosecco Brut|800|Italy
Ponte Bianco Vino Frizzante|800|Italy
Hatten Tunjung Brut Sparkling|650|Bali
Sababay Ascaro|650|Bali
Sababay Moscato De Bali|650|Bali`)],
];

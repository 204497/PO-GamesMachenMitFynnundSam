// QUESTION BANK
// Each prompt has answers grouped by rarity tier (1 = very common, 5 = very rare).
//   - Answers are separated by "|".
//   - Alternative spellings of the SAME answer are separated by "/". The first spelling is shown on screen.
// "facts" (optional): fun facts for Learn mode. The key is the answer's first spelling.
// "hints" (optional): a message for a WRONG answer people often give, e.g. "html" for programming languages.
//                     The player sees the hint and can try again.
// To add a question: copy a block, change the prompt, answers, facts and hints. That's it.

const ELFSTEDEN_FACT = "This is one of the Elfsteden: the 11 Frisian cities on the famous 200 km Elfstedentocht skating route.";
const EAR_BONES_FACT = "The malleus, incus and stapes (hammer, anvil, stirrup) carry sound from your eardrum to your inner ear.";
const WINTER_HINT = "That's a Winter Olympics sport! Think summer.";

const QUESTION_BANK = [
  // ======================= GEOGRAPHY =======================
  {
    prompt: "Name a country in Europe",
    answers: {
      1: "france/frankrijk|germany/duitsland|spain/spanje|italy/italie|united kingdom/uk/great britain/britain/verenigd koninkrijk|netherlands/holland/nederland",
      2: "belgium/belgie|portugal|poland/polen|sweden/zweden|norway/noorwegen|greece/griekenland|switzerland/zwitserland|austria/oostenrijk|denmark/denemarken|ireland/ierland|ukraine/oekraine|russia/rusland|england/engeland",
      3: "finland|czechia/czech republic/tsjechie|hungary/hongarije|romania/roemenie|croatia/kroatie|iceland/ijsland|luxembourg/luxemburg|bulgaria/bulgarije|turkey/turkiye/turkije|scotland/schotland|wales",
      4: "serbia/servie|slovakia/slowakije|slovenia/slovenie|estonia/estland|latvia/letland|lithuania/litouwen|albania/albanie|bosnia and herzegovina/bosnia/bosnie|belarus/wit-rusland|malta|cyprus|monaco|northern ireland/noord-ierland",
      5: "montenegro|north macedonia/macedonia/noord-macedonie|moldova/moldavie|andorra|liechtenstein|san marino|vatican city/vatican/vaticaanstad|kosovo|georgia/georgie|armenia/armenie|azerbaijan/azerbeidzjan|kazakhstan/kazachstan"
    },
    facts: {
      "france": "France is the most visited country in the world.",
      "netherlands": "About a quarter of the Netherlands lies below sea level.",
      "iceland": "Iceland has no army and is one of the most volcanically active places on Earth.",
      "liechtenstein": "Liechtenstein is doubly landlocked: it has no coast, and neither do its neighbours. The only other such country is Uzbekistan.",
      "vatican city": "Vatican City is the smallest country in the world, about 0.44 km². That's smaller than many city parks.",
      "san marino": "San Marino claims to be the oldest republic in the world, founded in 301 AD.",
      "andorra": "Andorra has two heads of state at the same time: the President of France and a Spanish bishop.",
      "montenegro": "Montenegro uses the euro even though it is not a member of the EU.",
      "moldova": "Moldova's Mileștii Mici is the largest wine cellar in the world, with about 200 km of underground tunnels.",
      "kosovo": "Kosovo declared independence in 2008, which makes it one of Europe's youngest countries.",
      "kazakhstan": "Kazakhstan is mostly in Asia, but a small part west of the Ural River counts as Europe.",
      "scotland": "Scotland's national animal is the unicorn."
    },
    hints: {
      "europe": "Europe is the continent. Name a country in it!",
      "eu": "The EU is a union, not a country. Name one of its members!",
      "greenland": "Greenland belongs to Denmark, but geographically it's part of North America.",
      "faroe islands": "The Faroe Islands are part of the Kingdom of Denmark, not an independent country."
    }
  },
  {
    prompt: "Name a country in Africa",
    answers: {
      1: "egypt/egypte|south africa/zuid-afrika",
      2: "nigeria|kenya/kenia|morocco/marokko",
      3: "ghana|ethiopia/ethiopie|algeria/algerije|tunisia/tunesie|senegal|cameroon/kameroen|tanzania|uganda|congo/dr congo/drc/democratic republic of the congo/republic of the congo/congo-brazzaville/congo-kinshasa|somalia/somalie|sudan/soedan|libya/libie|madagascar|zimbabwe",
      4: "angola|mozambique/mozambique|namibia/namibie|botswana|zambia|mali|niger|chad/tsjaad|rwanda|ivory coast/cote d'ivoire/ivoorkust|cape verde/cabo verde/kaapverdie|mauritius|liberia|sierra leone|gambia|south sudan/zuid-soedan",
      5: "malawi|burkina faso|benin|togo|gabon|guinea/guinee|guinea-bissau/guinee-bissau|equatorial guinea/equatoriaal-guinea|eritrea|djibouti|lesotho|eswatini/swaziland|burundi|central african republic/car/centraal-afrikaanse republiek|mauritania/mauritanie|seychelles|comoros/comoren|sao tome and principe"
    },
    facts: {
      "egypt": "The Great Pyramid of Giza was the tallest human-made structure in the world for about 3,800 years.",
      "nigeria": "Nigeria has the largest population in Africa: more than 200 million people.",
      "ethiopia": "Ethiopia uses its own calendar, which runs about 7 to 8 years behind ours.",
      "madagascar": "About 90% of Madagascar's wildlife is found nowhere else on Earth, including all wild lemurs.",
      "lesotho": "Lesotho is completely surrounded by South Africa, and even its lowest point is about 1,400 m above sea level.",
      "eswatini": "Eswatini is one of the last countries where the king has almost total power.",
      "burkina faso": "Burkina Faso means 'land of honest people'.",
      "djibouti": "Lake Assal in Djibouti is the lowest point in Africa, about 155 m below sea level.",
      "seychelles": "The Seychelles has the smallest population of any African country.",
      "sao tome and principe": "São Tomé and Príncipe lies almost exactly on the equator."
    },
    hints: {
      "africa": "Africa is the continent. Name a country in it!",
      "sahara": "The Sahara is a desert that crosses many countries. Name one of them!",
      "western sahara": "Western Sahara is a disputed territory, not a fully recognised country. Try another!"
    }
  },
  {
    prompt: "Name a capital city in Asia",
    answers: {
      1: "tokyo|beijing/peking",
      2: "bangkok|seoul|new delhi/delhi|singapore",
      3: "jakarta|manila|kuala lumpur|hanoi|tehran/teheran|baghdad/bagdad|kabul|islamabad|jerusalem|riyadh|abu dhabi|doha|taipei",
      4: "kathmandu/katmandu|dhaka|colombo|beirut|damascus/damascus|amman|ankara|pyongyang|ulaanbaatar/ulan bator/ulaan baatar|phnom penh|tashkent|kuwait city/kuwait|muscat|yerevan|tbilisi|baku",
      5: "thimphu|vientiane|naypyidaw/nay pyi taw/naypyitaw|astana|bishkek|dushanbe|ashgabat|male|sanaa/sana'a|manama|dili|bandar seri begawan|sri jayawardenepura kotte/kotte|nicosia|putrajaya"
    },
    facts: {
      "tokyo": "The Tokyo area is the biggest city region in the world, with about 37 million people.",
      "bangkok": "Bangkok's full ceremonial name is one of the longest place names in the world.",
      "ulaanbaatar": "Ulaanbaatar in Mongolia is the coldest national capital in the world.",
      "thimphu": "Thimphu in Bhutan is one of the only capitals in the world without traffic lights.",
      "naypyidaw": "Naypyidaw has been Myanmar's capital since 2005. Its enormous highways are often almost empty.",
      "astana": "Kazakhstan's capital keeps getting renamed: it was called Nur-Sultan from 2019 to 2022.",
      "putrajaya": "Putrajaya is Malaysia's government centre, while Kuala Lumpur is still the official capital."
    },
    hints: {
      "dubai": "Dubai is famous, but the capital of the UAE is Abu Dhabi!",
      "istanbul": "Istanbul is Turkey's biggest city, but the capital is Ankara!",
      "shanghai": "Shanghai is huge, but China's capital is Beijing!",
      "mumbai": "Mumbai is India's biggest city, but the capital is New Delhi!",
      "hong kong": "Hong Kong is a city in China, not a national capital.",
      "osaka": "Osaka is big, but Japan's capital is Tokyo!",
      "karachi": "Karachi is Pakistan's biggest city, but the capital is Islamabad!",
      "ho chi minh city": "Ho Chi Minh City is Vietnam's biggest city, but the capital is Hanoi!",
      "tel aviv": "Tel Aviv is Israel's economic centre, but it isn't the capital. Try another!"
    }
  },
  {
    prompt: "Name a city or town in the Netherlands",
    answers: {
      1: "amsterdam|rotterdam|utrecht|den haag/the hague/'s-gravenhage",
      2: "eindhoven|groningen|maastricht",
      3: "tilburg|almere|breda|nijmegen|apeldoorn|haarlem|arnhem|enschede|amersfoort|zwolle|leiden|delft|den bosch/'s-hertogenbosch|gouda|zoetermeer",
      4: "dordrecht|zaandam/zaanstad|leeuwarden|alkmaar|deventer|hilversum|venlo|helmond|emmen|oss|roosendaal|middelburg|hoorn|assen|lelystad|vlissingen|schiedam|heerlen|roermond|den helder|purmerend|hengelo|almelo|ede|veenendaal|amstelveen|hoofddorp/haarlemmermeer|nieuwegein|katwijk|alphen aan den rijn|zeist|vlaardingen|giethoorn|volendam|edam|urk|zandvoort|noordwijk|scheveningen|valkenburg|wageningen|heerenveen|drachten",
      5: "kampen|harderwijk|sneek|zutphen|doetinchem|terneuzen|sittard|weert|bergen op zoom|goes|tiel|culemborg|franeker|dokkum|elburg|hindeloopen|bolsward|harlingen|workum|sloten|ijlst|stavoren|gorinchem/gorkum|capelle aan den ijssel|spijkenisse|maassluis|delfzijl|meppel|hoogeveen|steenwijk|marken|monnickendam|enkhuizen|medemblik|den burg|wassenaar|rijswijk|voorburg|nunspeet|ermelo|barneveld|oosterbeek|winterswijk|oldenzaal|kerkrade|venray|veldhoven|valkenswaard|uden|veghel|boxtel|waalwijk|oosterhout|etten-leur|schoonhoven|woerden|ijsselstein|houten|soest|baarn|bussum|naarden|huizen|laren|blaricum|weesp|diemen|heemstede|bloemendaal|beverwijk|heemskerk|castricum|schagen|heerhugowaard|zwijndrecht|papendrecht|sliedrecht|hellevoetsluis|brielle|zierikzee|hulst|sluis|emmeloord|dronten|zeewolde|nijkerk|hardenberg|coevorden|rijssen|nijverdal|joure"
    },
    facts: {
      "amsterdam": "Amsterdam is the capital, but the government sits in The Hague.",
      "rotterdam": "Rotterdam has the largest port in Europe.",
      "maastricht": "The Maastricht Treaty, signed there in 1992, created the European Union.",
      "delft": "Delft is famous for its blue-and-white pottery: Delfts Blauw.",
      "gouda": "Gouda cheese is named after the city, where farmers came to trade it.",
      "almere": "Almere stands on land that was sea until the 1960s. The first houses were built in 1976.",
      "lelystad": "Lelystad is named after Cornelis Lely, the engineer behind the Afsluitdijk.",
      "elburg": "Elburg still has its almost square medieval street plan.",
      "giethoorn": "Giethoorn has canals instead of streets in its old centre, which is why it's called 'the Venice of the North'.",
      "urk": "Urk was an island in the Zuiderzee until the Noordoostpolder was drained around it in the 1940s.",
      "brielle": "On 1 April 1572 the Watergeuzen captured Brielle. It's remembered with the saying 'Op 1 april verloor Alva zijn bril'.",
      "leeuwarden": ELFSTEDEN_FACT, "sneek": ELFSTEDEN_FACT, "ijlst": ELFSTEDEN_FACT, "sloten": ELFSTEDEN_FACT,
      "stavoren": ELFSTEDEN_FACT, "hindeloopen": ELFSTEDEN_FACT, "workum": ELFSTEDEN_FACT, "bolsward": ELFSTEDEN_FACT,
      "harlingen": ELFSTEDEN_FACT, "franeker": ELFSTEDEN_FACT, "dokkum": ELFSTEDEN_FACT
    },
    hints: {
      "texel": "Texel is an island. Its biggest town is Den Burg!",
      "randstad": "The Randstad is a region with many cities. Name one of them!"
    }
  },
  {
    prompt: "Name a Dutch province",
    answers: {
      1: "noord-holland/north holland|zuid-holland/south holland|utrecht",
      2: "friesland/fryslan|groningen|noord-brabant/brabant/north brabant|limburg|gelderland",
      3: "zeeland|overijssel|drenthe",
      4: "flevoland"
    },
    facts: {
      "flevoland": "Flevoland is the youngest province (1986). Almost all of it used to be sea.",
      "drenthe": "Drenthe has almost all of the Dutch hunebedden: giant stone graves more than 5,000 years old.",
      "zeeland": "Zeeland means 'sea land'. The Delta Works were built there after the flood of 1953.",
      "friesland": "Friesland has its own official language: Frisian (Frysk)."
    },
    hints: {
      "holland": "Holland is really two provinces: Noord-Holland and Zuid-Holland. Pick one!",
      "amsterdam": "Amsterdam is a city. Which province is it in?",
      "veluwe": "The Veluwe is a nature area. Which province is it in?"
    }
  },
  {
    prompt: "Name a US state",
    answers: {
      1: "california|texas|new york|florida",
      2: "hawaii|alaska|washington|nevada|arizona|colorado|georgia|ohio|michigan|illinois",
      3: "massachusetts|pennsylvania|new jersey|virginia|oregon|utah|louisiana|tennessee|north carolina|south carolina|minnesota|kentucky|indiana|missouri",
      4: "alabama|mississippi|oklahoma|kansas|nebraska|iowa|wisconsin|arkansas|new mexico|montana|idaho|wyoming|maryland|connecticut|maine|vermont|new hampshire|west virginia|north dakota|south dakota",
      5: "delaware|rhode island"
    },
    facts: {
      "alaska": "Alaska is the largest US state, more than twice the size of Texas.",
      "hawaii": "Hawaii is the only US state made up entirely of islands.",
      "wyoming": "Wyoming has the fewest people of any US state.",
      "delaware": "Delaware was the first state to sign the US Constitution, in 1787.",
      "rhode island": "Rhode Island is the smallest US state, but until 2020 it had the longest official name."
    },
    hints: {
      "washington dc": "Washington D.C. is the capital, but it isn't a state! (Washington state is a different place.)",
      "puerto rico": "Puerto Rico belongs to the US, but it isn't a state.",
      "los angeles": "Los Angeles is a city. Which state is it in?",
      "chicago": "Chicago is a city. Which state is it in?"
    }
  },

  // ======================= SCIENCE & NATURE =======================
  {
    prompt: "Name a planet or dwarf planet in our solar system",
    answers: {
      1: "earth/aarde|mars|jupiter",
      2: "saturn/saturnus|venus|mercury/mercurius|neptune/neptunus|pluto",
      3: "uranus",
      4: "ceres",
      5: "eris|haumea|makemake|sedna|quaoar|gonggong|orcus"
    },
    facts: {
      "earth": "Earth is the only planet not named after a Greek or Roman god.",
      "mars": "Mars has the tallest volcano in the solar system, Olympus Mons, about 2.5 times as high as Mount Everest.",
      "jupiter": "Jupiter is so big that all the other planets would fit inside it.",
      "saturn": "Saturn is less dense than water, so it would float in a big enough bathtub.",
      "venus": "A day on Venus (243 Earth days) is longer than its year (225 Earth days).",
      "mercury": "Mercury is the closest planet to the Sun, but Venus is hotter because of its thick atmosphere.",
      "neptune": "Neptune has the fastest winds in the solar system: over 2,000 km/h.",
      "uranus": "Uranus spins on its side, tilted about 98 degrees.",
      "pluto": "Pluto was called a planet until 2006, when it was reclassified as a dwarf planet.",
      "ceres": "Ceres is the largest object in the asteroid belt between Mars and Jupiter.",
      "eris": "Eris is about the same size as Pluto. Its discovery in 2005 is why Pluto lost its planet status.",
      "haumea": "Haumea spins once every 4 hours, so fast that it is stretched into an egg shape.",
      "makemake": "Makemake was found just after Easter 2005 and is named after the creator god of the people of Easter Island.",
      "sedna": "Sedna is so far away that one orbit around the Sun takes about 11,000 years."
    },
    hints: {
      "sun": "The Sun is a star, not a planet!",
      "zon": "The Sun is a star, not a planet!",
      "moon": "The Moon is a moon, not a planet!",
      "maan": "The Moon is a moon, not a planet!",
      "planet x": "Planet X (or Planet Nine) hasn't been found yet!"
    }
  },
  {
    prompt: "Name a moon in our solar system",
    answers: {
      1: "the moon/moon/luna/maan",
      2: "titan|europa|io|ganymede|phobos",
      3: "deimos|callisto|enceladus|triton|charon",
      4: "miranda|oberon|titania|mimas|iapetus|rhea|dione|hyperion|ariel|umbriel",
      5: "nereid|proteus|tethys|phoebe|amalthea|himalia|janus|epimetheus|pandora|prometheus|metis|thebe|puck|larissa|hydra|nix|kerberos|styx|dysnomia|namaka|hiiaka/hi'iaka|leda|elara|carme|pasiphae|sinope|ananke|lysithea|pan|atlas|daphnis|ymir|cordelia|ophelia|bianca|cressida|desdemona|juliet|portia|rosalind|belinda|perdita|mab|cupid|caliban|sycorax|prospero|setebos|naiad|thalassa|despina|galatea|halimede|psamathe|neso|hippocamp"
    },
    facts: {
      "the moon": "The Moon moves about 3.8 cm further away from Earth every year.",
      "titan": "Titan is the only moon with a thick atmosphere, and it has lakes of liquid methane.",
      "io": "Io is the most volcanically active place in the solar system.",
      "europa": "Europa probably has a salty ocean under its ice with more water than all of Earth's oceans.",
      "ganymede": "Ganymede is the largest moon in the solar system: it's even bigger than the planet Mercury.",
      "triton": "Triton orbits Neptune backwards, against the direction the planet spins.",
      "charon": "Charon is so big compared to Pluto that the two orbit a point in space between them.",
      "enceladus": "Enceladus shoots giant geysers of water ice into space from its south pole.",
      "miranda": "Most of Uranus's moons, like Miranda, Juliet and Ophelia, are named after characters from Shakespeare."
    },
    hints: {
      "sun": "The Sun is a star, not a moon!",
      "pluto": "Pluto is a dwarf planet. But it does have moons...",
      "death star": "That's no moon... it's a space station! 😄"
    }
  },
  {
    prompt: "Name a chemical element",
    answers: {
      1: "oxygen/zuurstof|hydrogen/waterstof|carbon/koolstof|gold/goud|iron/ijzer",
      2: "silver/zilver|nitrogen/stikstof|helium|copper/koper",
      3: "sodium/natrium|calcium|aluminium/aluminum|zinc/zink|lead/lood|chlorine/chloor|uranium|neon|potassium/kalium|magnesium|sulfur/sulphur/zwavel|platinum/platina|lithium|mercury/kwik|tin|titanium|silicon/silicium",
      4: "phosphorus/fosfor|fluorine/fluor|iodine/jood|nickel/nikkel|cobalt/kobalt|argon|plutonium|radon|boron/boor|chromium/chroom|manganese/mangaan|tungsten/wolfraam/wolfram|krypton|xenon|radium|arsenic/arseen|barium",
      5: "beryllium|scandium|gallium|germanium|selenium/seleen|bismuth/bismut|osmium|iridium|palladium|caesium/cesium|francium|thorium|hafnium|tellurium|polonium|einsteinium|vanadium|molybdenum/molybdeen|strontium|rubidium|antimony/antimoon|bromine/broom|cadmium|indium|lanthanum/lanthaan|neodymium|yttrium|zirconium|niobium|technetium|ruthenium|rhodium|cerium|praseodymium|promethium|samarium|europium|gadolinium|terbium|dysprosium|holmium|erbium|thulium|ytterbium|lutetium|tantalum/tantaal|rhenium|thallium|astatine/astaat|actinium|protactinium|neptunium|americium|curium|berkelium|californium|fermium|mendelevium|nobelium|lawrencium|rutherfordium|dubnium|seaborgium|bohrium|hassium|meitnerium|darmstadtium|roentgenium|copernicium|nihonium|flerovium|moscovium|livermorium|tennessine|oganesson"
    },
    facts: {
      "hydrogen": "About 75% of all normal matter in the universe (by mass) is hydrogen.",
      "gold": "All the gold ever mined would fit in a cube of roughly 22 metres on each side.",
      "helium": "Helium was discovered in the Sun before it was found on Earth.",
      "mercury": "Mercury is the only metal that is liquid at room temperature.",
      "tungsten": "Tungsten has the highest melting point of all metals: 3,422 °C.",
      "osmium": "Osmium is the densest natural element. A milk carton full of it would weigh about 22 kg.",
      "gallium": "Gallium melts at about 30 °C, so it melts in your hand.",
      "francium": "Francium is so rare that there is estimated to be less than 30 grams of it in the Earth's crust at any moment.",
      "einsteinium": "Einsteinium was first found in the debris of the first hydrogen bomb test, in 1952.",
      "bismuth": "Bismuth forms rainbow-coloured crystals shaped like little staircases.",
      "iridium": "A thin layer of iridium in rocks all over the world is evidence that an asteroid helped wipe out the dinosaurs.",
      "polonium": "Polonium was discovered by Marie and Pierre Curie and named after Marie's home country, Poland.",
      "americium": "Americium is used in most smoke detectors in people's homes.",
      "oganesson": "Oganesson is the heaviest element ever made. Only a handful of its atoms have ever existed.",
      "technetium": "Technetium was the first element made artificially, in 1937. Its name comes from the Greek for 'artificial'."
    },
    hints: {
      "water": "Water (H₂O) is a molecule made of two elements. Can you name one?",
      "steel": "Steel is an alloy, a mix of iron and carbon. Name one of those!",
      "bronze": "Bronze is an alloy of copper and tin. Name one of those!",
      "brass": "Brass is an alloy of copper and zinc. Name one of those!",
      "salt": "Salt is sodium chloride: a compound of two elements. Name one!",
      "air": "Air is a mix of gases. Mostly nitrogen and oxygen...",
      "kryptonite": "Kryptonite only exists in Superman comics! 😄",
      "vibranium": "Vibranium only exists in Marvel films! 😄",
      "adamantium": "Adamantium only exists in Marvel comics! 😄"
    }
  },
  {
    prompt: "Name an animal that lives in the sea",
    answers: {
      1: "shark/haai|whale/walvis|dolphin/dolfijn|octopus",
      2: "jellyfish/kwal|crab/krab|starfish/sea star/zeester|seal/zeehond|sea turtle/turtle/zeeschildpad|squid/inktvis|lobster/kreeft|shrimp/prawn/garnaal|orca/killer whale|blue whale",
      3: "clownfish|seahorse/zeepaardje|eel/paling|stingray/pijlstaartrog|walrus|sea lion/zeeleeuw|tuna/tonijn|pufferfish/puffer fish/kogelvis|hammerhead/hammerhead shark|penguin/pinguin|cod/kabeljauw|great white shark/great white|whale shark|humpback whale/humpback|salmon/zalm|hermit crab/heremietkreeft",
      4: "manta ray/manta|swordfish/zwaardvis|narwhal|barracuda|anglerfish|coral/koraal|sea urchin/zee-egel|manatee|cuttlefish|beluga|krill|sea cucumber|lionfish|marlin|halibut|herring/haring|mackerel/makreel|sardine|anchovy/ansjovis|sea otter|clam|oyster/oester|mussel/mossel|sea anemone/anemone|sponge/sea sponge|sea slug|flying fish|moray eel/moray|sperm whale/potvis|porpoise/bruinvis|sea snake|flounder/plaice/schol|grouper|parrotfish|blue tang/dory/surgeonfish|angelfish|stonefish|giant squid|nautilus|box jellyfish|portuguese man o' war/man o war|barnacle|king crab|mantis shrimp|elephant seal|leopard seal|seagull/gull/meeuw|tiger shark|bull shark",
      5: "dugong|nudibranch|oarfish|sunfish/mola mola/maanvis|blobfish|vampire squid|albatross|sea pen|hagfish|isopod|giant isopod|scallop|sea snail/conch|grey whale/gray whale|bowhead whale|minke whale|marine iguana|sole/tong|turbot/tarbot|haddock|pollock|triggerfish|butterflyfish|goby|blenny|frogfish|scorpionfish|sea dragon/leafy sea dragon|pipefish|colossal squid|comb jelly|spider crab/japanese spider crab|horseshoe crab|polar bear/ijsbeer|puffin|pelican|cormorant|basking shark|megamouth shark|goblin shark|greenland shark|lanternfish|gulper eel|viperfish|dragonfish|sea spider|tube worm|bobbit worm|christmas tree worm|lugworm/zeepier"
    },
    facts: {
      "shark": "Sharks are older than trees: they've existed for over 400 million years.",
      "dolphin": "Dolphins sleep with one half of their brain at a time.",
      "octopus": "An octopus has three hearts and blue blood.",
      "blue whale": "The blue whale is the largest animal that has ever lived, bigger than any dinosaur.",
      "seahorse": "With seahorses, the male gets pregnant and gives birth.",
      "coral": "Coral looks like rock or a plant, but it's made of tiny animals called polyps.",
      "narwhal": "A narwhal's 'horn' is actually a tooth that can grow up to 3 metres long.",
      "krill": "Krill are tiny, but Antarctic krill together weigh more than almost any other animal species on Earth.",
      "mantis shrimp": "A mantis shrimp punches so fast that it can break aquarium glass.",
      "dugong": "Dugongs, or 'sea cows', are probably behind many old stories about mermaids.",
      "nudibranch": "Some nudibranchs eat stinging animals and keep the stingers to use for their own defence.",
      "oarfish": "The oarfish is the longest bony fish in the world and can grow over 8 metres long.",
      "sunfish": "The ocean sunfish is the heaviest bony fish and can weigh around 2,000 kg.",
      "blobfish": "A blobfish only looks like a blob out of the water. Deep in the sea it looks like a normal fish.",
      "vampire squid": "The vampire squid is neither a vampire nor a squid. It eats 'marine snow': drifting bits of dead material.",
      "albatross": "The wandering albatross has the largest wingspan of any living bird: up to about 3.5 metres.",
      "hagfish": "When attacked, a hagfish can turn a bucket of water into slime within seconds.",
      "giant isopod": "Giant isopods can go years without eating. One in a Japanese aquarium didn't eat for over 5 years.",
      "greenland shark": "Greenland sharks may live for around 400 years: the longest-living animals with a backbone.",
      "polar bear": "Polar bears count as marine mammals because they spend so much of their lives on sea ice."
    },
    hints: {
      "fish": "Too vague! Which fish?",
      "vis": "Too vague! Which fish?",
      "mermaid": "Mermaids aren't real... sadly! 🧜",
      "kraken": "The kraken is a legend. But its real-life version, the giant squid, does exist!",
      "nemo": "Nemo is a character. What kind of fish is he?",
      "spongebob": "SpongeBob is a cartoon. But real sea sponges do exist!",
      "goldfish": "Goldfish live in fresh water, not the sea!",
      "hippo": "Hippos live in rivers and lakes, not the sea!",
      "frog": "Frogs can't live in salt water!",
      "plankton": "Plankton is a group of many tiny living things. Name a specific animal!"
    }
  },
  {
    prompt: "Name a bone in the human body",
    answers: {
      1: "skull/schedel|rib/ribs/ribben",
      2: "femur/dijbeen|spine/vertebra/vertebrae/backbone/ruggengraat/wervel|jaw/jawbone/mandible/kaak|pelvis/bekken/hip bone/hip/heup",
      3: "tibia/scheenbeen|fibula/kuitbeen|humerus/opperarmbeen|radius/spaakbeen|ulna/ellepijp|sternum/borstbeen|clavicle/collarbone/sleutelbeen|scapula/shoulder blade/schouderblad|patella/kneecap/knieschijf|coccyx/tailbone/stuitje|cranium",
      4: "sacrum/heiligbeen|talus|calcaneus/heel bone/hielbeen|metatarsal|metacarpal|phalanx/phalanges/finger bone/toe bone|carpal|tarsal|frontal bone|maxilla|zygomatic/cheekbone/jukbeen",
      5: "hyoid/tongbeen|stapes/stirrup/stijgbeugel|incus/anvil/aambeeld|malleus/hammer/hamer|scaphoid|lunate|sphenoid|ethmoid|occipital|parietal|temporal bone|nasal bone|lacrimal|vomer|cuboid|navicular|cuneiform|trapezium|trapezoid|hamate|pisiform|triquetrum|capitate|ilium|ischium|pubis|atlas|axis|sesamoid"
    },
    facts: {
      "skull": "A baby's skull has soft spots because its bones haven't grown together yet.",
      "rib": "Roughly 1 in 100 to 200 people has an extra rib in their neck, called a cervical rib.",
      "femur": "The femur (thigh bone) is the longest and strongest bone in your body.",
      "patella": "Babies are born without hard kneecaps: they start out as cartilage.",
      "coccyx": "Your coccyx (tailbone) is what's left of a tail our distant ancestors had.",
      "hyoid": "The hyoid in your neck is the only bone that isn't connected to any other bone.",
      "stapes": "The stapes in your ear is the smallest bone in your body: about 3 mm long.",
      "malleus": EAR_BONES_FACT,
      "incus": EAR_BONES_FACT,
      "atlas": "The atlas, your top neck bone, is named after the Greek titan who held up the sky. It holds up your head!",
      "pisiform": "The pisiform is a wrist bone named after a pea ('pisum' in Latin) because of its shape.",
      "vomer": "The vomer, in your nose, is named after the Latin word for ploughshare because of its shape."
    },
    hints: {
      "funny bone": "The 'funny bone' is actually a nerve, not a bone! The bone there is the humerus...",
      "teeth": "Teeth are not bones! They're made of enamel and dentin.",
      "tooth": "Teeth are not bones! They're made of enamel and dentin.",
      "cartilage": "Cartilage is softer tissue, not bone. Try again!",
      "nose": "Most of your nose is cartilage. Only the top part has a real bone...",
      "ear": "Your outer ear has no bones, but INSIDE your ear are the three smallest bones in your body..."
    }
  },
  {
    prompt: "Name a famous scientist or inventor",
    answers: {
      1: "albert einstein/einstein|isaac newton/newton|thomas edison/edison|charles darwin/darwin",
      2: "marie curie/curie|nikola tesla/tesla|galileo galilei/galileo|stephen hawking/hawking|leonardo da vinci/da vinci/leonardo",
      3: "alan turing/turing|ada lovelace/lovelace|pythagoras|archimedes|alexander graham bell/graham bell|nicolaus copernicus/copernicus|johannes kepler/kepler|louis pasteur/pasteur|alexander fleming/fleming|dmitri mendeleev/mendeleev|wright brothers/orville wright/wilbur wright|benjamin franklin/franklin|steve jobs/jobs|bill gates/gates|henry ford/ford|alfred nobel/nobel|robert oppenheimer/oppenheimer|johannes gutenberg/gutenberg|aristotle/aristoteles",
      4: "christiaan huygens/huygens|antoni van leeuwenhoek/van leeuwenhoek/leeuwenhoek|michael faraday/faraday|james clerk maxwell/maxwell|niels bohr/bohr|rosalind franklin|hedy lamarr|gregor mendel/mendel|euclid|leonhard euler/euler|james watt|guglielmo marconi/marconi|steve wozniak/wozniak|james dyson/dyson|karl benz/benz|richard feynman/feynman|max planck/planck|erwin schrodinger/schrodinger|werner heisenberg/heisenberg|carl linnaeus/linnaeus|robert hooke/hooke|tycho brahe/brahe|blaise pascal/pascal|rene descartes/descartes|alessandro volta/volta|georg ohm/ohm|lord kelvin/kelvin|anders celsius/celsius|daniel fahrenheit/fahrenheit|hippocrates|jane goodall/goodall|carl sagan/sagan|edwin hubble/hubble|ernest rutherford/rutherford|john dalton/dalton|robert boyle/boyle|edward jenner/jenner",
      5: "hendrik lorentz/lorentz|heike kamerlingh onnes/kamerlingh onnes|edsger dijkstra/dijkstra|lise meitner/meitner|emmy noether/noether|srinivasa ramanujan/ramanujan|grace hopper|tim berners-lee/berners-lee|ibn al-haytham/alhazen|katherine johnson|chien-shiung wu|barbara mcclintock|simon stevin/stevin|john logie baird/baird|ptolemy|hypatia|al-khwarizmi|ibn sina/avicenna|luigi galvani/galvani|andre-marie ampere/ampere|antoine lavoisier/lavoisier|john von neumann/von neumann|claude shannon/shannon|linus torvalds/torvalds|guido van rossum/van rossum|andrew tanenbaum/tanenbaum|willem einthoven/einthoven|jan ingenhousz/ingenhousz|hugo de vries|jacobus van 't hoff/van 't hoff|pieter zeeman/zeeman|gerard 't hooft/'t hooft|cornelis drebbel/drebbel|katalin kariko/kariko|jennifer doudna/doudna|rachel carson"
    },
    facts: {
      "albert einstein": "Einstein got his Nobel Prize not for relativity, but for explaining the photoelectric effect.",
      "isaac newton": "Isaac Newton was also in charge of England's Royal Mint and hunted down people who forged coins.",
      "alan turing": "Alan Turing helped crack the German Enigma code in WWII and is called the father of computer science.",
      "ada lovelace": "Ada Lovelace wrote what's seen as the first computer program, in the 1840s, for a machine that was never finished.",
      "alfred nobel": "Alfred Nobel invented dynamite, then left his fortune to create the Nobel Prizes.",
      "christiaan huygens": "Dutch scientist Christiaan Huygens invented the pendulum clock and discovered Saturn's moon Titan.",
      "antoni van leeuwenhoek": "Antoni van Leeuwenhoek from Delft was the first person to see bacteria, using microscopes he made himself.",
      "hedy lamarr": "Hollywood actress Hedy Lamarr co-invented a radio technique that helped pave the way for Wi-Fi and Bluetooth.",
      "daniel fahrenheit": "Daniel Fahrenheit invented the mercury thermometer and did much of his work in Amsterdam and The Hague.",
      "hendrik lorentz": "Hendrik Lorentz won the Nobel Prize in Physics in 1902. Einstein later built on his formulas for relativity.",
      "heike kamerlingh onnes": "Heike Kamerlingh Onnes from Leiden discovered superconductivity in 1911.",
      "edsger dijkstra": "Dutch computer scientist Edsger Dijkstra invented the shortest-path algorithm that route planners still build on.",
      "grace hopper": "Grace Hopper built one of the first compilers and made the word 'bug' famous after a real moth was found in a computer.",
      "simon stevin": "Simon Stevin made decimal numbers popular in Europe and invented Dutch words like 'wiskunde'.",
      "guido van rossum": "Dutch programmer Guido van Rossum created the programming language Python, first released in 1991.",
      "cornelis drebbel": "Dutchman Cornelis Drebbel built the first navigable submarine and tested it in the Thames around 1620.",
      "tim berners-lee": "Tim Berners-Lee invented the World Wide Web in 1989 and chose not to patent it, so everyone could use it for free."
    },
    hints: {
      "elon musk": "Elon Musk runs tech companies, but he isn't really known as an inventor or scientist. Try another!",
      "mark zuckerberg": "Mark Zuckerberg founded Facebook, but he's not usually called an inventor. Try another!",
      "frankenstein": "Victor Frankenstein is a fictional scientist from a novel! 😄",
      "tony stark": "Tony Stark only exists in Marvel! 😄",
      "rick sanchez": "Rick is a cartoon scientist! 😄"
    }
  },

  // ======================= COMPUTERS & PROGRAMMING =======================
  {
    prompt: "Name a programming language",
    answers: {
      1: "python|java|javascript/js|c|c++/cpp",
      2: "c#/c sharp/csharp|php|sql|scratch",
      3: "swift|kotlin|ruby|go/golang|rust|typescript/ts|r",
      4: "lua|perl|matlab|assembly/asm|dart|basic|visual basic/vb/vba|bash|objective-c/objc|powershell|logo",
      5: "haskell|fortran|cobol|pascal|lisp|prolog|erlang|elixir|scala|julia|ocaml|f#/f sharp|delphi|clojure|zig|groovy|apl|smalltalk|ada|algol|simula|racket|scheme|crystal|nim|solidity|gdscript|luau|carbon|mojo|elm|coffeescript|actionscript|qbasic|small basic|processing|verilog|vhdl|cuda|abap|awk|tcl|forth|d|befunge"
    },
    facts: {
      "python": "Python is named after the comedy group Monty Python, not the snake. It was made by a Dutchman, Guido van Rossum.",
      "javascript": "JavaScript was created in about 10 days in 1995, and has almost nothing to do with Java.",
      "c": "C was created in the early 1970s to write the Unix operating system.",
      "scratch": "Scratch was made at MIT to teach kids programming with drag-and-drop blocks.",
      "go": "Go was created at Google. Its mascot is a blue gopher.",
      "rust": "Rust is named after a type of fungus. It's built to prevent memory bugs that crash programs.",
      "lua": "Lua means 'moon' in Portuguese. It was made in Brazil, and Roblox games use a version of it.",
      "assembly": "Assembly is the closest you get to the machine code a processor actually runs.",
      "cobol": "COBOL is from 1959, but a lot of banking software still runs on it today.",
      "fortran": "Fortran (1957) is one of the oldest languages still in use, for example in weather models.",
      "haskell": "Haskell is a purely functional language, named after the logician Haskell Curry.",
      "prolog": "In Prolog you only write facts and rules, and the computer works out the answer itself.",
      "ada": "The language Ada is named after Ada Lovelace, the first programmer.",
      "logo": "In Logo you program a little turtle that draws lines on the screen."
    },
    hints: {
      "html": "HTML is a markup language: it describes a page, but it can't make decisions or loops. Try a real programming language!",
      "css": "CSS is a style sheet language: it only does the looks. Try a real programming language!",
      "json": "JSON is a data format, not a programming language. Try again!",
      "xml": "XML is a data/markup format, not a programming language. Try again!",
      "markdown": "Markdown is a way to format text, not a programming language. Try again!",
      "english": "Haha, a human language! Try a programming language. 😄",
      "binary": "Binary is a number system (0 and 1), not a programming language. Try again!",
      "minecraft": "Minecraft is a game... though you CAN program in it with redstone! Try a real language. 😄",
      "react": "React is a library for JavaScript, not a language on its own. Maybe name the language it uses?",
      "arduino": "Arduino is a board! You program it in a version of C++...",
      "unity": "Unity is a game engine. You program it in C#...",
      "linux": "Linux is an operating system, not a programming language. Try again!"
    }
  },
  {
    prompt: "Name a programming concept or keyword",
    answers: {
      1: "variable|loop|function|if",
      2: "string|array/list|integer/int|boolean/bool|class|print",
      3: "for|while|else|return|method|parameter/argument|object|bug|debugging/debug|input|output|comment|condition|bit|byte|binary",
      4: "recursion|algorithm|compiler|syntax|float|char/character|constant/const|library|framework|api|import|exception|try|break|else if/elif|switch|def|var|let|true|false|and|or|not|index|operator|statement|event|sorting/sort|hexadecimal/hex|ascii|git|ide|terminal|syntax error|infinite loop|pseudocode|flowchart|range|len|append",
      5: "polymorphism|inheritance|encapsulation|lambda|closure|iterator|pointer|hash table/hashmap/hash map/dictionary/dict|stack|queue|overflow/stack overflow|null/none/nil|enum|tuple|binary search|big o/big o notation|interpreter|garbage collection|abstraction|case|expression|module|package|instance|constructor|interface|static|public|private|void|async|await|callback|thread|bubble sort|quicksort|merge sort|linked list|binary tree/tree|graph|unicode|nested loop|scope|global variable/global|local variable|continue|pass"
    },
    facts: {
      "bug": "The word 'bug' became famous in 1947, when a real moth got stuck in a computer at Harvard.",
      "boolean": "Booleans (true/false) are named after George Boole, a 19th-century mathematician.",
      "algorithm": "'Algorithm' comes from the name of the Persian mathematician al-Khwarizmi.",
      "recursion": "Recursion is a function that calls itself, like two mirrors facing each other.",
      "stack": "A stack works like a pile of plates: the last thing you put on is the first thing you take off (LIFO).",
      "queue": "A queue works like a line at the supermarket: first in, first out (FIFO).",
      "null": "Tony Hoare, who invented null, later called it his 'billion-dollar mistake'.",
      "binary search": "Binary search finds a word among 1 million sorted words in at most 20 steps, by halving the list every time.",
      "byte": "A byte is 8 bits, so it can store 2⁸ = 256 different values.",
      "ascii": "In ASCII, the letter 'A' is stored as the number 65.",
      "bubble sort": "Bubble sort is simple but slow: for 1,000 items it may need about 500,000 comparisons.",
      "infinite loop": "Apple's old headquarters was at the address '1 Infinite Loop'."
    },
    hints: {
      "computer": "That's the machine! Name something you use when you WRITE code.",
      "code": "Too general! Name a specific concept, like something you'd use inside code.",
      "hacking": "Hmm, that's not really a programming concept. Try something like a keyword or data type!",
      "python": "Python is a language! Name a concept or keyword you'd use IN a language."
    }
  },
  {
    prompt: "Name a part of a computer",
    answers: {
      1: "keyboard/toetsenbord|mouse/muis|screen/monitor/display/beeldscherm",
      2: "cpu/processor|ram/memory/werkgeheugen|hard drive/hard disk/harde schijf/hdd|motherboard/moederbord|gpu/graphics card/videokaart|printer",
      3: "ssd|power supply/psu/voeding|fan/ventilator|usb port/usb|webcam|speaker/speakers|case/behuizing|battery/accu|touchpad/trackpad|microphone/microfoon|headphones/headset/koptelefoon|usb stick/flash drive",
      4: "cooler/heatsink/koelblok|bios|network card/nic/netwerkkaart|cache|sound card/geluidskaart|thermal paste/koelpasta|bus|register/registers|alu|cd drive/dvd drive/optical drive|floppy disk/diskette|hdmi port/hdmi|ethernet port|wifi card/wi-fi card|chip/microchip|rom|power button",
      5: "control unit/besturingseenheid|northbridge|southbridge|cmos battery/cmos|vrm|pcie/pci express|sata|uefi|clock/clock generator|transistor|chipset|pcb/printed circuit board|capacitor/condensator|vram|heat pipe|water cooling/liquid cooling/aio|reset button|trackpoint|card reader/sd card reader"
    },
    facts: {
      "cpu": "A 3 GHz processor 'ticks' 3 billion times per second.",
      "ram": "RAM forgets everything when the power goes off. That's why you have to save your work to an SSD or hard drive.",
      "bios": "The BIOS is the first program that runs when you turn on a PC: it checks the hardware and then starts the operating system.",
      "alu": "The ALU (Arithmetic Logic Unit) is the part of the CPU that actually adds, subtracts and compares numbers.",
      "cache": "Cache is tiny, super-fast memory inside the CPU that keeps the data it needs most often.",
      "thermal paste": "Thermal paste fills microscopic gaps between the CPU and its cooler so heat can escape.",
      "mouse": "The first computer mouse (1964) was made of wood.",
      "transistor": "A modern processor contains billions of transistors: tiny switches that are either on (1) or off (0).",
      "floppy disk": "A floppy disk held only 1.44 MB. That's less than one photo from a modern phone. It lives on as the 'save' icon!"
    },
    hints: {
      "windows": "Windows is software (an operating system), not a part you can touch. Try hardware!",
      "internet": "The internet isn't a part of a computer. Try something inside or attached to it!",
      "wifi": "Wi-Fi is a wireless connection. The PART that does it is called a... ?",
      "chrome": "Chrome is a program, not a hardware part. Try again!",
      "software": "Software isn't a part you can touch. Try hardware!",
      "cloud": "The cloud is someone else's computer! 😄 Try a part of YOUR computer."
    }
  },
  {
    prompt: "Name a social media app or website",
    answers: {
      1: "instagram/insta|tiktok|snapchat/snap|youtube|whatsapp",
      2: "facebook|x/twitter|discord|pinterest|reddit",
      3: "linkedin|twitch|telegram|threads|bereal|tumblr|messenger/facebook messenger",
      4: "bluesky|mastodon|wechat|signal|quora|vine|myspace|clubhouse|vk|imessage|soundcloud|skype",
      5: "hyves|weibo|line|kakaotalk|flickr|deviantart|letterboxd|goodreads|strava|nextdoor|kik|periscope|google+/google plus|orkut|habbo/habbo hotel|patreon|medium|substack|behance|dribbble|lemon8|truth social|parler|xing|qq|douyin|xiaohongshu/rednote|yubo|wattpad|vsco|triller|kick"
    },
    facts: {
      "tiktok": "In China, TikTok's sister app is called Douyin.",
      "whatsapp": "Facebook bought WhatsApp in 2014 for about 19 billion dollars.",
      "x": "Twitter was renamed X in 2023.",
      "bereal": "BeReal tells everyone at the same random moment to post a photo within 2 minutes.",
      "vine": "Vine let you post 6-second looping videos. It shut down in 2017.",
      "myspace": "Around 2006, Myspace was the biggest social network in the world.",
      "hyves": "Hyves was the biggest Dutch social network before Facebook took over. It shut down in 2013.",
      "youtube": "The first YouTube video, 'Me at the zoo', was uploaded in 2005 and is only 19 seconds long.",
      "habbo": "Habbo Hotel, a pixel-art hangout, was created in Finland in 2000 and is still online."
    },
    hints: {
      "google": "Google is a search engine, not really social media. Try again!",
      "netflix": "Netflix is for streaming films, not social media. Try again!",
      "spotify": "Spotify is for music, not really social media. Try again!",
      "roblox": "Roblox is a game platform. Try a social media app!",
      "fortnite": "Fortnite is a game, not social media. Try again!",
      "chatgpt": "ChatGPT is an AI chatbot, not social media. Try again!",
      "duolingo": "Duolingo is for learning languages, not social media. Try again!"
    }
  },

  // ======================= HISTORY & CULTURE =======================
  {
    prompt: "Name a Roman emperor",
    answers: {
      1: "augustus|nero|caligula",
      2: "constantine/constantine the great/constantijn|marcus aurelius|hadrian/hadrianus|tiberius|claudius",
      3: "trajan/trajanus|commodus|vespasian/vespasianus|diocletian/diocletianus|titus|domitian/domitianus",
      4: "septimius severus|caracalla|elagabalus/heliogabalus|theodosius|valerian/valerianus|aurelian/aurelianus|antoninus pius|galba|otho|vitellius|nerva|justinian/justinianus",
      5: "pertinax|didius julianus|macrinus|severus alexander|maximinus thrax|gordian/gordianus|philip the arab|decius|gallienus|probus|julian/julian the apostate|valentinian/valentinianus|romulus augustulus|jovian|honorius|maximian|constantius|galerius|licinius|constans|valens|gratian|arcadius|majorian|lucius verus|geta|trebonianus gallus|claudius gothicus|tacitus|carus|numerian|carinus|maxentius|julius nepos|anthemius|petronius maximus"
    },
    facts: {
      "augustus": "The month of August is named after Augustus, the first Roman emperor.",
      "nero": "Nero is said to have played music while Rome burned in 64 AD, but historians doubt it.",
      "caligula": "Caligula supposedly planned to make his horse a consul.",
      "hadrian": "Hadrian built a 117 km wall across northern England. Parts of it still stand.",
      "constantine": "Constantine was the first Christian emperor and founded Constantinople, today's Istanbul.",
      "didius julianus": "Didius Julianus bought the empire at an auction in 193 AD and was killed 66 days later.",
      "romulus augustulus": "Romulus Augustulus, the last emperor of the Western Roman Empire, was removed in 476 AD while still a teenager.",
      "tacitus": "Emperor Tacitus (275–276) has the same name as the famous historian Tacitus, who wrote about the Batavians in the Netherlands."
    },
    hints: {
      "julius caesar": "Julius Caesar was never emperor! But his adopted son became the very first one...",
      "caesar": "Julius Caesar was never emperor! But his adopted son became the very first one...",
      "romulus": "Romulus was the legendary first KING of Rome, not an emperor. Try again!",
      "cleopatra": "Cleopatra was queen of Egypt, not a Roman emperor!",
      "spartacus": "Spartacus was a gladiator who led a slave revolt, not an emperor!",
      "maximus": "Maximus is the hero of the film Gladiator, not an emperor! 😄",
      "napoleon": "Napoleon was emperor of France, not Rome!",
      "charlemagne": "Charlemagne was crowned 'Roman Emperor' in 800, but of a different empire. Try the ancient ones!"
    }
  },
  {
    prompt: "Name a Greek god or goddess",
    answers: {
      1: "zeus|poseidon|hades",
      2: "athena|apollo|aphrodite|ares|hermes|hera",
      3: "artemis|dionysus|hephaestus|demeter|nike|eros|heracles/hercules",
      4: "persephone|hestia|gaia|kronos/cronus|helios|selene|pan|nemesis|hypnos|iris|hecate|eos|prometheus|atlas",
      5: "nyx|eris|tyche|morpheus|thanatos|asclepius|uranus/ouranos|rhea|chaos|hebe|aeolus|tartarus|nereus|themis|mnemosyne|hyperion|oceanus|pontus|erebus|aether|hemera|boreas|zephyrus|notus|triton|proteus|amphitrite|muses/the muses|calliope|clio|plutus|harmonia|phobos|deimos|enyo|metis|leto|dione|maia|eileithyia|psyche|chronos|ananke"
    },
    facts: {
      "zeus": "Zeus was king of the gods and threw lightning bolts. The Romans called him Jupiter.",
      "hermes": "Hermes, the messenger god, had winged sandals. The Romans called him Mercury.",
      "nike": "Nike is the goddess of victory, which is where the sports brand got its name.",
      "eros": "Eros is the god of love. The Romans called him Cupid.",
      "heracles": "Heracles was born half-human, but after his twelve labours he was made a god on Mount Olympus.",
      "atlas": "Atlas was punished by holding up the sky forever. That's why a book of maps is called an atlas.",
      "hypnos": "Hypnos is the god of sleep. The word 'hypnosis' comes from his name.",
      "morpheus": "Morpheus, the god of dreams, gave his name to the painkiller morphine.",
      "nyx": "Nyx, goddess of the night, was so powerful that even Zeus was said to fear her.",
      "phobos": "Phobos, god of fear, gave his name to the word 'phobia' and to a moon of Mars."
    },
    hints: {
      "jupiter": "Jupiter is the ROMAN name. What did the Greeks call him?",
      "mars": "Mars is the ROMAN god of war. What did the Greeks call him?",
      "venus": "Venus is the ROMAN goddess of love. What did the Greeks call her?",
      "neptune": "Neptune is the ROMAN sea god. What did the Greeks call him?",
      "mercury": "Mercury is the ROMAN messenger god. What did the Greeks call him?",
      "minerva": "Minerva is ROMAN. What did the Greeks call the goddess of wisdom?",
      "thor": "Thor is a NORSE god, not Greek!",
      "odin": "Odin is a NORSE god, not Greek!",
      "loki": "Loki is a NORSE god, not Greek!",
      "ra": "Ra is an EGYPTIAN god, not Greek!",
      "anubis": "Anubis is an EGYPTIAN god, not Greek!",
      "medusa": "Medusa was a monster (a Gorgon), not a goddess!",
      "achilles": "Achilles was a hero, not a god. Close though!",
      "perseus": "Perseus was a hero, not a god. Try again!",
      "percy jackson": "Percy is a half-god from the books! Name his dad maybe? 😄"
    }
  },
  {
    prompt: "Name a famous painter",
    answers: {
      1: "vincent van gogh/van gogh|pablo picasso/picasso|leonardo da vinci/da vinci/leonardo",
      2: "rembrandt/rembrandt van rijn|claude monet/monet|michelangelo|johannes vermeer/vermeer/jan vermeer",
      3: "salvador dali/dali|frida kahlo/kahlo/frida|andy warhol/warhol|edvard munch/munch|piet mondriaan/mondriaan/mondrian|henri matisse/matisse|raphael/raffaello/rafael|banksy|paul cezanne/cezanne|pierre-auguste renoir/renoir|gustav klimt/klimt",
      4: "m.c. escher/escher/mc escher|jheronimus bosch/hieronymus bosch/jeroen bosch/bosch|rene magritte/magritte|wassily kandinsky/kandinsky|edgar degas/degas|sandro botticelli/botticelli|frans hals|william turner/turner|caravaggio|jackson pollock/pollock|peter paul rubens/rubens|francisco goya/goya|hokusai|paul gauguin/gauguin|georges seurat/seurat|bob ross|eugene delacroix/delacroix|edouard manet/manet|diego velazquez/velazquez",
      5: "jan steen|karel appel|pieter bruegel/bruegel/brueghel|jan van eyck/van eyck|georgia o'keeffe/o'keeffe|edward hopper/hopper|artemisia gentileschi/gentileschi|yayoi kusama/kusama|jean-michel basquiat/basquiat|mark rothko/rothko|david hockney/hockney|jan toorop/toorop|el greco|keith haring/haring|roy lichtenstein/lichtenstein|paul klee/klee|joan miro/miro|marc chagall/chagall|egon schiele/schiele|amedeo modigliani/modigliani|titian/tiziano|carel fabritius/fabritius|judith leyster/leyster|pieter de hooch/de hooch|ferdinand bol|jacob van ruisdael/ruisdael|hendrick avercamp/avercamp|isaac israels|george hendrik breitner/breitner|kees van dongen/van dongen|theo van doesburg/van doesburg|corneille|lucebert|marlene dumas|william blake|john constable/constable|jacques-louis david|camille pissarro/pissarro|henri de toulouse-lautrec/toulouse-lautrec|albrecht durer/durer|hans holbein/holbein|caspar david friedrich|tamara de lempicka|damien hirst/hirst|jeff koons/koons"
    },
    facts: {
      "vincent van gogh": "Van Gogh sold very few paintings while he was alive. Today they're worth tens of millions.",
      "rembrandt": "Rembrandt's 'The Night Watch' is actually a daytime scene. The varnish darkened over the centuries.",
      "johannes vermeer": "Only about 35 paintings by Vermeer are known, including 'Girl with a Pearl Earring'.",
      "banksy": "Nobody knows for sure who Banksy is. One of his paintings shredded itself right after being sold at an auction.",
      "m.c. escher": "M.C. Escher drew impossible buildings and endless staircases that still inspire mathematicians and game designers.",
      "jheronimus bosch": "Jheronimus Bosch named himself after his home town, 's-Hertogenbosch (Den Bosch).",
      "jan steen": "A messy household in Dutch is 'een huishouden van Jan Steen', after his chaotic paintings.",
      "hendrick avercamp": "Hendrick Avercamp painted busy winter scenes full of ice skaters, from a time when Dutch canals froze often.",
      "carel fabritius": "Carel Fabritius painted 'The Goldfinch' and died young in the Delft gunpowder explosion of 1654.",
      "bob ross": "Bob Ross painted more than 30,000 paintings and became famous for his 'happy little trees' on TV.",
      "piet mondriaan": "Piet Mondriaan's grids of black lines and red, yellow and blue blocks are still copied in fashion and design."
    },
    hints: {
      "michelangelo buonarroti": "Just 'Michelangelo' is enough! 😄",
      "donatello": "Donatello was a sculptor, not a painter (and a Ninja Turtle 🐢). Try again!",
      "rodin": "Rodin was a sculptor, not a painter. Try again!",
      "shakespeare": "Shakespeare was a writer, not a painter!",
      "beethoven": "Beethoven was a composer, not a painter!"
    }
  },
  {
    prompt: "Name a Disney or Pixar animated film",
    answers: {
      1: "frozen/frozen 2/frozen ii|the lion king/lion king/de leeuwenkoning|toy story/toy story 2/toy story 3/toy story 4|cars/cars 2/cars 3|finding nemo/nemo",
      2: "moana/vaiana/moana 2|up|coco|aladdin|tangled/rapunzel|encanto|inside out/inside out 2|ratatouille|monsters inc/monsters, inc.|the incredibles/incredibles/incredibles 2|zootopia/zootropolis/zootopia 2|wall-e/walle|cinderella/assepoester|beauty and the beast/belle en het beest|the little mermaid/little mermaid/de kleine zeemeermin",
      3: "snow white/sneeuwwitje|mulan|bambi|dumbo|pinocchio|peter pan|big hero 6|brave|wreck-it ralph/wreck it ralph|lilo and stitch|hercules|tarzan|pocahontas|luca|soul|the jungle book/jungle book|101 dalmatians|sleeping beauty/doornroosje|alice in wonderland|finding dory|monsters university|lady and the tramp",
      4: "onward|elemental|turning red|a bug's life/a bugs life|bolt|the princess and the frog|wish|raya and the last dragon/raya|the emperor's new groove/emperors new groove|brother bear|the aristocats/aristocats|robin hood|fantasia|the sword in the stone|lightyear|the good dinosaur|ralph breaks the internet|the hunchback of notre dame/hunchback|winnie the pooh/the many adventures of winnie the pooh|the nightmare before christmas",
      5: "treasure planet|atlantis/atlantis the lost empire|home on the range|chicken little|meet the robinsons|the black cauldron|oliver and company|the rescuers/the rescuers down under|strange world|the fox and the hound|the great mouse detective|dinosaur|fantasia 2000|the three caballeros|saludos amigos|elio|planes"
    },
    facts: {
      "frozen": "Frozen was inspired by the fairy tale The Snow Queen by Hans Christian Andersen.",
      "toy story": "Toy Story (1995) was the first feature film made entirely with computer animation.",
      "snow white": "Snow White (1937) was Disney's first full-length animated film.",
      "up": "About 20,000 balloons were animated for the scene where the house lifts off.",
      "fantasia": "Fantasia (1940) is built around classical music: the animation tells the stories without dialogue.",
      "atlantis": "Atlantis has its own language, Atlantean, made up by the same linguist who created Klingon for Star Trek.",
      "treasure planet": "Treasure Planet is the story of Treasure Island, set in space.",
      "meet the robinsons": "Meet the Robinsons ends with a quote from Walt Disney himself: 'Keep moving forward.'",
      "the black cauldron": "The Black Cauldron (1985) was Disney's first animated film to get a PG rating.",
      "ratatouille": "To make Ratatouille, the animators took cooking classes and studied real rats."
    },
    hints: {
      "shrek": "Shrek is made by DreamWorks, not Disney or Pixar!",
      "kung fu panda": "Kung Fu Panda is made by DreamWorks, not Disney!",
      "how to train your dragon": "How to Train Your Dragon is DreamWorks, not Disney!",
      "madagascar": "Madagascar is a DreamWorks film, not Disney!",
      "minions": "The Minions are from Illumination, not Disney!",
      "despicable me": "Despicable Me is from Illumination, not Disney!",
      "spirited away": "Spirited Away is from Studio Ghibli, not Disney!",
      "ice age": "Ice Age was made by Blue Sky Studios. Disney owns it now, but it's not a Disney animated film. Try again!",
      "star wars": "Disney owns Star Wars, but it's not an animated Disney film! 😄",
      "mickey mouse": "Mickey is a character! Name a Disney film."
    }
  },
  {
    prompt: "Name a musical instrument",
    answers: {
      1: "piano|guitar/gitaar/electric guitar|drums/drum/drumstel|violin/viool/fiddle",
      2: "flute/fluit|trumpet/trompet|saxophone/sax/saxofoon|cello|bass/bass guitar/basgitaar|keyboard",
      3: "clarinet/klarinet|harp|ukulele|trombone|accordion/accordeon|harmonica/mondharmonica|xylophone/xylofoon|organ/orgel|recorder/blokfluit|tuba|triangle/triangel|tambourine/tamboerijn",
      4: "oboe/hobo|bassoon/fagot|banjo|mandolin/mandoline|viola/altviool|double bass/contrabass|french horn/horn/hoorn|harpsichord/klavecimbel|bagpipes/bagpipe/doedelzak|glockenspiel|marimba|cymbals/cymbal/bekken|synthesizer/synth|snare drum/snare|bongos/bongo|congas/conga|djembe|gong|castanets/castagnetten|maracas|cowbell|kazoo|melodica|pan flute/panpipes/panfluit|lyre/lier|tin whistle/whistle",
      5: "sitar|theremin|didgeridoo|ocarina|kalimba|hurdy-gurdy/draailier|bouzouki|balalaika|steelpan/steel drum|lute/luit|zither/citer|erhu|koto|shamisen|piccolo|celesta|euphonium|cajon|timpani/pauken|bugle|cornet|flugelhorn|sousaphone|bass clarinet|english horn/cor anglais|contrabassoon|dulcimer|autoharp|keytar|drum machine|turntables/turntable|vibraphone|tabla|duduk|oud|bandoneon|concertina|handpan/hang|washboard|jaw harp/mondharp|spoons|mellotron|harmonium|steel guitar/lap steel|carillon/beiaard|barrel organ/street organ/draaiorgel"
    },
    facts: {
      "piano": "A piano has 88 keys, and inside, little hammers hit the strings.",
      "violin": "A violin is made of more than 70 separate pieces of wood.",
      "saxophone": "The saxophone is made of metal, but it's a woodwind instrument because it uses a reed.",
      "theremin": "You play a theremin without touching it: you move your hands near two antennas.",
      "didgeridoo": "Didgeridoo players use circular breathing: breathing in through the nose while still blowing out.",
      "piccolo": "The piccolo is half the size of a flute and plays an octave higher.",
      "ocarina": "The ocarina is thousands of years old, but many people know it from The Legend of Zelda games.",
      "barrel organ": "The draaiorgel (street organ) is a typical Dutch sight. It plays music from folded cardboard 'books' full of holes.",
      "carillon": "A carillon is a set of tower bells played from a keyboard. The Netherlands and Belgium have the most carillons in the world.",
      "kazoo": "You don't blow into a kazoo, you hum into it."
    },
    hints: {
      "voice": "Your voice IS an instrument, but name one you can hold! 😄",
      "stem": "Your voice IS an instrument, but name one you can hold! 😄",
      "dj": "A DJ is a person! What do they play on?",
      "spotify": "Spotify plays music, but it's not an instrument! 😄",
      "microphone": "A microphone records sound, but it's not an instrument. Try again!",
      "speaker": "A speaker plays sound, but it's not an instrument. Try again!"
    }
  },
  {
    prompt: "Name a sport at the Summer Olympics",
    answers: {
      1: "football/soccer/voetbal|swimming/zwemmen|athletics/track and field/atletiek|basketball/basketbal|tennis",
      2: "gymnastics/turnen|cycling/wielrennen/fietsen|volleyball/volleybal|boxing/boksen|hockey/field hockey|table tennis/ping pong/tafeltennis",
      3: "rowing/roeien|judo|handball/handbal|badminton|sailing/zeilen|archery/boogschieten|fencing/schermen|wrestling/worstelen|weightlifting/gewichtheffen|diving/schoonspringen|triathlon|golf|rugby/rugby sevens|skateboarding/skateboarden|surfing/surfen|beach volleyball/beachvolleybal|marathon",
      4: "equestrian/horse riding/dressage/paardrijden|taekwondo|canoeing/canoe/kayak/kayaking/kanoen|shooting/schieten|sport climbing/climbing/klimmen|breaking/breakdancing|water polo/waterpolo|bmx|baseball/honkbal|karate|mountain biking/mtb|high jump/hoogspringen|long jump/verspringen|pole vault/polsstokhoogspringen|javelin/speerwerpen|shot put/kogelstoten|hurdles/horden|decathlon/tienkamp|rhythmic gymnastics|windsurfing",
      5: "modern pentathlon/moderne vijfkamp|trampoline/trampolinespringen|artistic swimming/synchronized swimming|softball|discus/discuswerpen|hammer throw/kogelslingeren|heptathlon/zevenkamp|race walking/snelwandelen|steeplechase|marathon swimming/open water swimming|canoe slalom|kitesurfing/kiteboarding|3x3 basketball|keirin|omnium|madison|flag football|cricket|lacrosse|squash|tug of war/touwtrekken"
    },
    facts: {
      "skateboarding": "Two of the first Olympic skateboarding champions (Tokyo 2021) were only 13 years old.",
      "surfing": "At the Paris 2024 Olympics, the surfing took place in Tahiti, about 15,000 km from Paris.",
      "golf": "Golf returned to the Olympics in 2016 after 112 years away.",
      "water polo": "Water polo has been at the Olympics since 1900, making it one of the oldest Olympic team sports.",
      "breaking": "Breaking (breakdancing) made its Olympic debut at Paris 2024.",
      "modern pentathlon": "Modern pentathlon was invented by the founder of the modern Olympics, based on the skills a 19th-century soldier needed.",
      "trampoline": "Trampoline became an Olympic sport at Sydney 2000.",
      "artistic swimming": "Artistic swimmers are not allowed to touch the bottom of the pool during their routine.",
      "softball": "Softball was dropped after 2008, came back for Tokyo 2020, and returns again for LA 2028.",
      "tug of war": "Tug of war really was an Olympic sport, from 1900 to 1920!",
      "cricket": "Cricket returns to the Olympics at LA 2028, along with flag football, lacrosse and squash.",
      "marathon": "The marathon is 42.195 km long. That odd number comes from the 1908 London Olympics route."
    },
    hints: {
      "korfball": "Korfball, a Dutch invention, was only a demonstration sport at the 1920 and 1928 Olympics. Try another!",
      "korfbal": "Korfball, a Dutch invention, was only a demonstration sport at the 1920 and 1928 Olympics. Try another!",
      "ice hockey": WINTER_HINT, "ijshockey": WINTER_HINT,
      "speed skating": WINTER_HINT, "schaatsen": WINTER_HINT, "ice skating": WINTER_HINT,
      "skiing": WINTER_HINT, "skien": WINTER_HINT, "snowboarding": WINTER_HINT,
      "curling": WINTER_HINT, "bobsleigh": WINTER_HINT, "biathlon": WINTER_HINT, "figure skating": WINTER_HINT,
      "formula 1": "Formula 1 isn't an Olympic sport. Try again!",
      "darts": "Darts isn't an Olympic sport (yet). Try again!",
      "chess": "Chess isn't an Olympic sport. Try again!",
      "esports": "Esports aren't in the Summer Olympics (yet!). Try again!",
      "american football": "American football isn't in the Olympics, but its cousin 'flag football' will be at LA 2028!"
    }
  },

  // ======================= FOOD & LANGUAGE =======================
  {
    prompt: "Name a fruit",
    answers: {
      1: "apple/appel|banana/banaan|orange/sinaasappel|strawberry/aardbei|grape/grapes/druif",
      2: "pear/peer|cherry/kers|mango|pineapple/ananas|watermelon/watermeloen|kiwi|lemon/citroen|peach/perzik|blueberry/bosbes",
      3: "raspberry/framboos|plum/pruim|melon/meloen|lime/limoen|apricot/abrikoos|coconut/kokosnoot|avocado|pomegranate/granaatappel|papaya|grapefruit|blackberry/braam|fig/vijg",
      4: "passion fruit/passievrucht|lychee/lychee/litchi|nectarine|cranberry|mandarin/tangerine/clementine/mandarijn|guava|date/dates/dadel|persimmon/kaki|gooseberry/kruisbes|kumquat|quince/kweepeer|dragon fruit/pitaya|redcurrant/currant/aalbes|starfruit/carambola|blackcurrant/zwarte bes|cantaloupe|tomato/tomaat|plantain/bakbanaan",
      5: "durian|rambutan|mangosteen|jackfruit|feijoa|salak/snake fruit|ackee|cherimoya|loquat|physalis|tamarind|longan|soursop|medlar/mispel|elderberry/vlierbes|honeydew|blood orange/bloedsinaasappel|nashi/asian pear|cucumber/komkommer|pumpkin/pompoen|olive/olijf|acai|goji/goji berry|mulberry/moerbei|boysenberry|huckleberry|cloudberry|lingonberry/cowberry/vossenbes|sloe/sleedoorn|rose hip/rosehip/rozenbottel|kiwano/horned melon|pomelo|yuzu|breadfruit|custard apple|sapodilla|jabuticaba|miracle fruit/miracle berry|marula|baobab|prickly pear/cactus fruit|satsuma|bergamot|citron"
    },
    facts: {
      "banana": "Botanically, bananas are berries, but strawberries are not.",
      "strawberry": "The 'seeds' on the outside of a strawberry are actually its tiny real fruits.",
      "pineapple": "One pineapple takes about 18 months to 2 years to grow.",
      "kiwi": "Kiwi fruit used to be called 'Chinese gooseberry' until New Zealand renamed it to sell it abroad.",
      "avocado": "An avocado is a berry with one big seed.",
      "tomato": "A tomato is botanically a fruit, but in 1893 the US Supreme Court ruled it a vegetable for tax purposes!",
      "cucumber": "Cucumbers are botanically fruits: they grow from a flower and contain seeds.",
      "durian": "Durian smells so strong that it's banned on public transport in Singapore.",
      "miracle fruit": "After eating a miracle berry, sour food like lemons tastes sweet for about an hour."
    },
    hints: {
      "rhubarb": "Rhubarb is actually a vegetable (you eat the stem). Try again!",
      "rabarber": "Rhubarb is actually a vegetable (you eat the stem). Try again!",
      "carrot": "A carrot is a root vegetable. Try a fruit!",
      "potato": "A potato is a tuber, not a fruit. Try again!",
      "raisin": "A raisin is a dried grape. Name the fresh fruit!",
      "rozijn": "A raisin is a dried grape. Name the fresh fruit!",
      "nut": "Too vague! And most 'nuts' are seeds...",
      "peanut": "A peanut is a legume, like a bean, not a fruit!",
      "fruit": "Haha, name a specific one! 😄"
    }
  },
  {
    prompt: "Name a topping you can put on a pizza",
    answers: {
      1: "cheese/kaas/mozzarella|tomato/tomato sauce/tomatensaus/tomaat|pepperoni|salami|ham",
      2: "mushrooms/mushroom/champignons/champignon|pineapple/ananas|onion/onions/ui/red onion|olives/olive/olijven/black olives|bell pepper/pepper/paprika/roasted peppers|chicken/kip|basil/basilicum",
      3: "tuna/tonijn|bacon/spek|spinach/spinazie|garlic/knoflook|oregano|sausage/worst|sweetcorn/corn/mais|jalapeno/jalapenos|anchovies/anchovy/ansjovis|egg/ei|minced meat/beef/gehakt|rocket/arugula/rucola",
      4: "artichoke/artisjok|prosciutto|gorgonzola|parmesan/parmezaan|ricotta|feta|goat cheese/geitenkaas|capers/kappertjes|shrimp/prawns/garnalen|shoarma/shawarma/kebab/doner|sun-dried tomato|chili flakes/chilli|courgette/zucchini|aubergine/eggplant|broccoli|potato/aardappel|honey/hot honey/honing|cheddar|gouda|blue cheese|meatballs/gehaktballetjes|chorizo|bbq sauce/barbecue sauce|olive oil/olijfolie",
      5: "truffle/truffel|nduja/'nduja|burrata|fig/figs/vijgen|pear/peer|walnuts/walnut/walnoten|pesto|pistachio/pistache|mortadella|smoked salmon/salmon/zalm|clams|kale/boerenkool|brie|camembert|provolone|pecorino|fontina|taleggio|stracciatella|pulled pork|tandoori chicken|mussels/mosselen|calamari/squid/inktvis|crab/krab|lobster/kreeft|avocado|sweet potato/zoete aardappel|asparagus/asperges|leek/prei|pumpkin/pompoen|beetroot/rode biet|nutella/chocolate|banana/banaan|curry|peas/erwtjes|fries/french fries/patat|sardines|pancetta|speck|guanciale|bresaola|parsley/peterselie|thyme/tijm|rosemary/rozemarijn|chives/bieslook|sriracha|hot sauce"
    },
    facts: {
      "tomato": "Tomatoes only arrived in Europe from the Americas in the 1500s, so the very first pizzas had none.",
      "basil": "The colours of a pizza Margherita (basil, mozzarella, tomato) match the Italian flag.",
      "pepperoni": "Pepperoni is the most popular pizza topping in the United States.",
      "pineapple": "Pineapple on pizza ('Hawaiian') was invented in Canada, not Hawaii.",
      "truffle": "Truffles grow underground and are found by trained dogs or pigs.",
      "nduja": "'Nduja is a spicy, spreadable sausage from Calabria in southern Italy.",
      "banana": "In Sweden, pizza with banana and curry powder is a real, popular classic!",
      "fries": "In Italy, 'pizza patatosa' with fries on top is a real thing, popular with kids."
    },
    hints: {
      "pizza": "Haha, pizza on pizza? 😄 Name a topping!",
      "ketchup": "Ketchup on pizza... most Italians would be very sad. 😄 Try another!",
      "dough": "Dough is the base, not a topping! 😄",
      "deeg": "Dough is the base, not a topping! 😄",
      "margherita": "Margherita is a type of pizza. Name one of its toppings!",
      "hawaii": "Pizza Hawaii is a type of pizza. Name one of its toppings!"
    }
  },
  {
    prompt: "Name a word that rhymes with 'cat'",
    answers: {
      1: "bat|hat|mat|rat",
      2: "sat|fat|pat|that",
      3: "flat|chat|at",
      4: "splat|brat|spat|gnat|vat|combat|format|democrat|copycat|doormat|wombat|bobcat|tomcat|wildcat",
      5: "diplomat|acrobat|thermostat|aristocrat|habitat|caveat|laundromat|autocrat|bureaucrat|dingbat|scat|drat|slat|tat|chitchat|sprat|begat|cravat|hazmat|nonfat|polecat|muskrat|top hat|hard hat|frat|stat|technocrat|plutocrat|ziggurat|rheostat|lariat|secretariat|proletariat"
    },
    facts: {
      "bat": "Bats are the only mammals that can truly fly.",
      "gnat": "In 'gnat' the g is silent, just like in 'gnome' and 'gnaw'.",
      "wombat": "Wombats produce cube-shaped poop.",
      "acrobat": "'Acrobat' comes from the Greek for 'walking on tiptoe'.",
      "thermostat": "'Thermostat' comes from Greek: 'thermos' (hot) + 'statos' (standing still).",
      "laundromat": "'Laundromat' started as a brand name before it became an ordinary word.",
      "caveat": "'Caveat' is Latin for 'let him beware'.",
      "ziggurat": "A ziggurat is a stepped temple tower from ancient Mesopotamia.",
      "cravat": "'Cravat' comes from 'Croat': Croatian soldiers in the 1600s wore scarves that became fashionable in France."
    },
    hints: {
      "cat": "Nice try, but the word itself doesn't count! 😄",
      "kat": "That's just 'cat' in Dutch! 😄 Try a real rhyme.",
      "dog": "Dog doesn't rhyme with cat... but nice thinking! 😄",
      "cut": "Close! But the vowel has to sound like 'a' in cat.",
      "cap": "Close! But it has to END with the '-at' sound."
    }
  }
];

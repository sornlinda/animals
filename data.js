const img = (path) => path;

const DATA = {
  pets: [
    {
      name: "Golden Retriever",
      latin: "Canis lupus familiaris",
      image: img("./image/pet/Golden Retriever.avif"),
      blurb:
        "A friendly, intelligent dog breed known for its gentle nature and loyalty to family.",
      status: "Domesticated",
      stats: {
        Lifespan: "10–12 years",
        Weight: "25–34 kg",
        Diet: "Omnivore",
        Habitat: "Domestic / Worldwide",
      },
      habitat:
        "Golden Retrievers live alongside humans in homes around the world. Originally bred in Scotland in the 1800s as hunting and retrieving dogs, they thrive in both city apartments and countryside homes, as long as they get regular exercise.",
      diet: "They eat a balanced diet of commercial dog food, occasionally supplemented with lean meats, vegetables, and rice. Like most dogs, they should never be fed chocolate, grapes, or onions.",
      behavior:
        "Known for their patience and friendliness, Golden Retrievers are often used as guide dogs, therapy dogs, and search-and-rescue animals. They are highly trainable and form strong bonds with their families.",
      facts: [
        "Golden Retrievers were originally bred to retrieve waterfowl during hunts without damaging the bird.",
        "They have a water-repellent double coat that helps them swim comfortably.",
        "Their gentle 'soft mouth' lets them carry an egg without breaking it.",
      ],
    },
    {
      name: "Orange Tabby Cat",
      latin: "Felis catus",
      image: img("./image/pet/Orange Tabby Cat.jpg"),
      blurb:
        "A warm-colored domestic cat with a bold, independent personality and a love of sunny windowsills.",
      status: "Domesticated",
      stats: {
        Lifespan: "12–18 years",
        Weight: "3.5–5.5 kg",
        Diet: "Carnivore",
        Habitat: "Domestic / Worldwide",
      },
      habitat:
        "Tabby cats are one of the most common coat patterns in domestic cats and are found in homes on every continent. They adapt easily to apartment life or larger homes with outdoor access.",
      diet: "As obligate carnivores, cats need a diet rich in animal protein. Commercial cat food formulated with taurine and other essential nutrients keeps them healthy.",
      behavior:
        "Orange tabbies have a reputation for being especially social and food-motivated, though personality varies by individual cat rather than coat color. They're skilled hunters, even indoors, often play-stalking toys.",
      facts: [
        "'Tabby' refers to a coat pattern, not a breed — any cat breed can have tabby markings.",
        "Most orange tabbies are male due to how the orange coloring gene is inherited.",
        "Cats spend an average of 12–16 hours a day sleeping.",
      ],
    },
    {
      name: "Hamster",
      latin: "Cricetinae",
      image: img("image/pet/Hamster.jpg"),
      blurb:
        "A small, pouch-cheeked rodent that's become one of the world's most popular starter pets.",
      status: "Domesticated",
      stats: {
        Lifespan: "2–3 years",
        Weight: "100–150 g",
        Diet: "Omnivore",
        Habitat: "Domestic / Originally Middle East",
      },
      habitat:
        "Wild hamsters originate from dry grasslands and desert edges in the Middle East and parts of Europe and Asia, where they dig extensive burrow systems. Pet hamsters live in cages furnished with bedding, tunnels, and a wheel.",
      diet: "Hamsters eat a mix of seeds, grains, fresh vegetables, and occasional protein like mealworms. They famously stuff food into their cheek pouches to carry back to their burrow.",
      behavior:
        "Hamsters are mostly nocturnal, becoming active at dusk. They're solitary animals in the wild and many species should be housed alone as pets to avoid territorial fighting.",
      facts: [
        "A hamster's cheek pouches can stretch back to its shoulders when full.",
        "Wild hamsters can travel several miles in a single night searching for food.",
        "Their name comes from the German word 'hamstern,' meaning to hoard.",
      ],
    },
    {
      name: "Holland Lop Rabbit",
      latin: "Oryctolagus cuniculus",
      image: img("image/pet/Holland lop rabbit.jpeg"),
      blurb:
        "A small rabbit breed known for its floppy ears and friendly personality.",
      status: "Domesticated",
      stats: {
        Lifespan: "7–12 years",
        Weight: "1–2 kg",
        Diet: "Herbivore",
        Habitat: "Domestic",
      },
      habitat:
        "Holland Lop rabbits are kept as pets in homes and require spacious enclosures and exercise.",
      diet: "They mainly eat hay, fresh vegetables, pellets, and clean water.",
      behavior: "They are social, curious, and enjoy interacting with people.",
      facts: [
        "Their floppy ears develop as they grow.",
        "They communicate using body language.",
        "They need objects to chew to keep their teeth healthy.",
      ],
    },
    {
      name: "Guinea Pig",
      latin: "Cavia porcellus",
      image: img("image/pet/Guinea-Pig-Breed.webp"),
      blurb:
        "A friendly small mammal known for its gentle nature and squeaking sounds.",
      status: "Domesticated",
      stats: {
        Lifespan: "5–8 years",
        Weight: "700–1200 g",
        Diet: "Herbivore",
        Habitat: "Indoor Enclosures",
      },
      habitat:
        "Guinea pigs live in spacious cages with soft bedding and places to hide.",
      diet: "They eat hay, fresh vegetables, pellets, and foods rich in vitamin C.",
      behavior:
        "They are social animals that enjoy companionship and communicate with whistles and squeaks.",
      facts: [
        "Guinea pigs cannot produce their own vitamin C.",
        "They are active during both day and night.",
        "They rarely bite when handled gently.",
      ],
    },
    {
      name: "Bearded Dragon",
      latin: "Pogona vitticeps",
      image: img("image/pet/bearded-dragon.jpg"),
      blurb:
        "A calm and friendly lizard often recommended for first-time reptile owners.",
      status: "Domesticated",
      stats: {
        Lifespan: "10–15 years",
        Weight: "300–600 g",
        Diet: "Omnivore",
        Habitat: "Terrariums",
      },
      habitat:
        "Bearded dragons require warm terrariums with heat lamps, UVB lighting, and climbing areas.",
      diet: "They eat insects, leafy greens, vegetables, and occasional fruits.",
      behavior:
        "They bask under lights, climb rocks, and may wave an arm as a social signal.",
      facts: [
        "They puff out their throat when threatened.",
        "Their name comes from the spiky scales under their chin.",
        "They enjoy basking in warm temperatures.",
      ],
    },
    {
      name: "Domestic Rabbit",
      latin: "Oryctolagus cuniculus",
      image: img("image/pet/rabbit.jpg"),
      blurb:
        "A quiet and affectionate pet that can form strong bonds with its owner.",
      status: "Domesticated",
      stats: {
        Lifespan: "8–12 years",
        Weight: "1–3 kg",
        Diet: "Herbivore",
        Habitat: "Homes and Hutches",
      },
      habitat:
        "Domestic rabbits live indoors or in protected outdoor hutches with room to hop and explore.",
      diet: "Their diet consists mainly of hay, leafy vegetables, pellets, and fresh water.",
      behavior:
        "Rabbits are curious and playful and can learn routines and litter training.",
      facts: [
        "Rabbit teeth grow continuously throughout life.",
        "They express happiness by jumping and twisting in the air.",
        "They have nearly 360-degree vision.",
      ],
    },
    {
      name: "Budgerigar (Budgie)",
      latin: "Melopsittacus undulatus",
      image: img("image/pet/Budgerigar (Budgie).jpg"),
      blurb:
        "A small, colorful parrot popular for its playful nature and ability to mimic sounds.",
      status: "Domesticated",
      stats: {
        Lifespan: "7–15 years",
        Weight: "30–40 g",
        Diet: "Herbivore",
        Habitat: "Homes and Aviaries",
      },
      habitat:
        "Budgies are commonly kept as pets in homes and aviaries around the world.",
      diet: "They eat seeds, pellets, vegetables, and fresh fruits.",
      behavior:
        "Budgies are social birds that enjoy interaction and can learn to imitate words and sounds.",
      facts: [
        "They are one of the world's most popular pet birds.",
        "Some budgies can learn dozens of words.",
        "They enjoy toys and climbing activities.",
      ],
    },
    {
      name: "Cockatiel",
      latin: "Nymphicus hollandicus",
      image: img("image/pet/Cockatiel.jpeg"),
      blurb:
        "A friendly parrot recognized by its crest and cheerful whistling.",
      status: "Domesticated",
      stats: {
        Lifespan: "15–25 years",
        Weight: "80–120 g",
        Diet: "Herbivore",
        Habitat: "Homes and Aviaries",
      },
      habitat:
        "Cockatiels are popular companion birds kept indoors around the world.",
      diet: "They eat seeds, pellets, vegetables, and leafy greens.",
      behavior:
        "They enjoy human companionship and often whistle tunes or mimic simple sounds.",
      facts: [
        "Their crest reflects their mood.",
        "They can be trained to perch on a person's hand.",
        "Cockatiels are native to Australia.",
      ],
    },
    {
      name: "Ferret",
      latin: "Mustela furo",
      image: img("image/pet/Ferret.jpg"),
      blurb: "An energetic and curious pet known for its playful personality.",
      status: "Domesticated",
      stats: {
        Lifespan: "6–10 years",
        Weight: "0.7–2 kg",
        Diet: "Carnivore",
        Habitat: "Homes",
      },
      habitat:
        "Ferrets are kept as indoor pets with spacious cages and supervised play areas.",
      diet: "They require a high-protein diet consisting mainly of meat-based foods.",
      behavior:
        "Ferrets are active explorers and enjoy tunnels, toys, and interactive play.",
      facts: [
        "They can sleep up to 18 hours a day.",
        "Ferrets are very flexible and can squeeze through small spaces.",
        "They are naturally curious animals.",
      ],
    },
    {
      name: "Canary",
      latin: "Serinus canaria domestica",
      image: img("image/pet/Canary.webp"),
      blurb:
        "A small songbird admired for its beautiful singing and bright colors.",
      status: "Domesticated",
      stats: {
        Lifespan: "10–15 years",
        Weight: "15–25 g",
        Diet: "Herbivore",
        Habitat: "Cages and Aviaries",
      },
      habitat:
        "Canaries are commonly kept indoors in cages with plenty of space to fly.",
      diet: "They feed on seeds, greens, and specially formulated bird food.",
      behavior: "Male canaries are especially known for their melodic songs.",
      facts: [
        "Canaries have been kept as pets for centuries.",
        "They come in many different colors.",
        "Their songs can vary from bird to bird.",
      ],
    },
    {
      name: "Fancy Mouse",
      latin: "Mus musculus domesticus",
      image: img("image/pet/Fancy Mouse.webp"),
      blurb:
        "A tiny and intelligent rodent often kept as a beginner-friendly pet.",
      status: "Domesticated",
      stats: {
        Lifespan: "1.5–3 years",
        Weight: "20–45 g",
        Diet: "Omnivore",
        Habitat: "Indoor Enclosures",
      },
      habitat:
        "Fancy mice are kept in secure cages with bedding, tunnels, and exercise wheels.",
      diet: "They eat grains, seeds, vegetables, and specially prepared rodent food.",
      behavior:
        "They are active, curious, and enjoy exploring their surroundings.",
      facts: [
        "Mice have an excellent sense of smell.",
        "They communicate using high-frequency sounds.",
        "They enjoy climbing and burrowing.",
      ],
    },
  ],
  forest: [
    {
      name: "Gray Wolf",
      latin: "Canis lupus",
      image: img("image/Forest/Gray Wolf.avif"),
      blurb:
        "A highly social predator that hunts in coordinated packs across forests, tundra, and mountains.",
      status: "Least Concern",
      stats: {
        Lifespan: "6–8 years (wild)",
        Weight: "30–80 kg",
        Diet: "Carnivore",
        Habitat: "Forests, tundra, mountains",
      },
      habitat:
        "Gray wolves once ranged across most of the Northern Hemisphere. Today they're found in remaining wilderness areas of North America, Europe, and Asia, especially dense forests and protected reserves.",
      diet: "Wolves are apex predators that hunt large hoofed animals like deer, elk, and moose, often targeting the weak, old, or young. A pack can take down prey many times larger than a single wolf.",
      behavior:
        "Wolves live in tight-knit family packs led by a breeding pair. They communicate through howls that can travel several kilometers, used to coordinate hunts and mark territory.",
      facts: [
        "A wolf pack's territory can span over 500 square kilometers.",
        "Wolves can run at speeds of up to 60 km/h in short bursts.",
        "Each wolf howl has a unique pitch, like a vocal fingerprint.",
      ],
    },
    {
      name: "Brown Bear",
      latin: "Ursus arctos",
      image: img("image/Forest/Brown Bear.jpg"),
      blurb:
        "A massive, powerful omnivore found in forests across the Northern Hemisphere, from Europe to North America.",
      status: "Least Concern",
      stats: {
        Lifespan: "20–30 years",
        Weight: "130–360 kg",
        Diet: "Omnivore",
        Habitat: "Forests, mountains",
      },
      habitat:
        "Brown bears live in forested and mountainous regions across Europe, Asia, and North America (where they're often called grizzly bears). They need large territories with access to food sources across all seasons.",
      diet: "Despite their fearsome reputation, brown bears get about 90% of their diet from plants — berries, roots, and grasses — supplemented with fish, insects, and occasional larger prey.",
      behavior:
        "Brown bears are mostly solitary, coming together only to mate or, for mothers, to raise cubs. They hibernate through winter, surviving months without eating by living off stored fat.",
      facts: [
        "A brown bear's bite force can exceed 1,200 PSI — strong enough to crush bone.",
        "Cubs stay with their mother for up to three years learning survival skills.",
        "Despite their size, brown bears can sprint at speeds over 50 km/h.",
      ],
    },
    {
      name: "Bengal Tiger",
      latin: "Panthera tigris tigris",
      image: img("image/Forest/Bengal Tiger.jpg"),
      blurb:
        "The largest of the big cats, a powerful striped hunter of dense forests and mangrove swamps.",
      status: "Endangered",
      stats: {
        Lifespan: "10–15 years (wild)",
        Weight: "140–260 kg",
        Diet: "Carnivore",
        Habitat: "Forests, mangroves of South Asia",
      },
      habitat:
        "Bengal tigers are found primarily in India, with smaller populations in Bangladesh, Nepal, and Bhutan. They favor dense forest, tall grassland, and mangrove habitats like the Sundarbans.",
      diet: "As apex predators, Bengal tigers hunt deer, wild boar, and other large mammals, relying on stealth and a powerful ambush pounce rather than long chases.",
      behavior:
        "Tigers are solitary and territorial, marking large home ranges with scent and claw marks. Each tiger's stripe pattern is unique, much like a human fingerprint.",
      facts: [
        "A tiger's roar can be heard up to 3 kilometers away.",
        "Tigers are excellent swimmers and often cool off in rivers and ponds.",
        "Fewer than 3,000 Bengal tigers remain in the wild today.",
      ],
    },
    {
      name: "Red Panda",
      latin: "Ailurus fulgens",
      image: img("image/Forest/Red Panda.jpeg"),
      blurb:
        "A small, russet-colored mammal that spends most of its life in the trees of high-altitude forests.",
      status: "Endangered",
      stats: {
        Lifespan: "8–10 years",
        Weight: "3.5–6.2 kg",
        Diet: "Herbivore (mostly)",
        Habitat: "Himalayan forests",
      },
      habitat:
        "Red pandas live in temperate forests of the Himalayas and parts of China, typically at elevations between 2,200 and 4,800 meters, where bamboo grows thick beneath conifer canopies.",
      diet: "Their diet is over 90% bamboo, though they'll also eat fruit, acorns, and the occasional bird egg or small insect. A special wrist bone acts like a thumb to help them grip bamboo stalks.",
      behavior:
        "Red pandas are mostly solitary and nocturnal/crepuscular, sleeping curled in tree branches during the day. They use their long, bushy tail for balance and as a blanket in cold weather.",
      facts: [
        "Red pandas were classified before giant pandas — the name 'panda' originally referred to them.",
        "They mark territory using a scent gland near the base of their tail.",
        "Despite the name, red pandas are not closely related to giant pandas.",
      ],
    },
    {
      name: "White-tailed Deer",
      latin: "Odocoileus virginianus",
      image: img("image/Forest/White-tailed Deer.jpg"),
      blurb:
        "A graceful, alert herbivore recognized by the flash of its white tail when it senses danger.",
      status: "Least Concern",
      stats: {
        Lifespan: "6–14 years",
        Weight: "45–135 kg",
        Diet: "Herbivore",
        Habitat: "Forests, woodland edges",
      },
      habitat:
        "White-tailed deer are among the most widespread large mammals in the Americas, thriving in forests, farmland edges, and even suburban parks from Canada down to South America.",
      diet: "They graze on grasses, leaves, twigs, and fruit, shifting their diet seasonally. In winter, they rely more heavily on woody browse like bark and twigs.",
      behavior:
        "When startled, a white-tailed deer raises its tail like a flag — a warning signal to other deer called 'flagging.' They are most active at dawn and dusk.",
      facts: [
        "A white-tailed deer can leap nearly 3 meters high and 9 meters in a single bound.",
        "Males (bucks) grow and shed a new set of antlers every year.",
        "Fawns are born with white spots that fade after a few months, helping them hide in dappled light.",
      ],
    },
    {
      name: "Red Fox",
      latin: "Vulpes vulpes",
      image: img("image/Forest/red fox.webp"),
      blurb:
        "A clever and adaptable forest mammal known for its reddish fur and bushy tail.",
      status: "Least Concern",
      stats: {
        Lifespan: "3–5 years (wild)",
        Weight: "3–14 kg",
        Diet: "Omnivore",
        Habitat: "Forests and Woodlands",
      },
      habitat:
        "Red foxes live in forests, grasslands, and rural areas across Europe, Asia, North America, and parts of North Africa.",
      diet: "They eat small mammals, birds, insects, fruits, berries, and other available food sources.",
      behavior:
        "Red foxes are mostly solitary and are active during the evening and night. They are excellent hunters and use their keen hearing to locate prey.",
      facts: [
        "Their bushy tail helps them balance and stay warm during cold weather.",
        "Red foxes can hear small animals moving beneath snow or leaves.",
        "They are one of the most widespread wild canine species in the world.",
      ],
    },
    {
      name: "Wild Boar",
      latin: "Sus scrofa",
      image: img("image/Forest/Wild Boar.jpg"),
      blurb:
        "A sturdy forest-dwelling pig known for its intelligence and strong tusks.",
      status: "Least Concern",
      stats: {
        Lifespan: "10–14 years",
        Weight: "50–150 kg",
        Diet: "Omnivore",
        Habitat: "Forests and Woodlands",
      },
      habitat:
        "Wild boars inhabit forests, grasslands, and wetlands across Europe, Asia, and parts of Africa.",
      diet: "They eat roots, fruits, nuts, insects, small animals, and fungi.",
      behavior:
        "They are social animals that often travel in family groups called sounders.",
      facts: [
        "Wild boars use their snouts to dig for food.",
        "They are excellent swimmers.",
        "Their tusks continue growing throughout their lives.",
      ],
    },
    {
      name: "Moose",
      latin: "Alces alces",
      image: img("image/Forest/Moose.webp"),
      blurb:
        "The largest member of the deer family, recognized by its huge antlers.",
      status: "Least Concern",
      stats: {
        Lifespan: "15–20 years",
        Weight: "270–700 kg",
        Diet: "Herbivore",
        Habitat: "Boreal Forests",
      },
      habitat:
        "Moose live in northern forests across North America, Europe, and Asia.",
      diet: "They feed on leaves, twigs, bark, and aquatic plants.",
      behavior:
        "Mostly solitary, moose are strong swimmers and can dive underwater for food.",
      facts: [
        "Male moose grow large antlers every year.",
        "They can run up to 56 km/h.",
        "They are excellent swimmers.",
      ],
    },
    {
      name: "Raccoon",
      latin: "Procyon lotor",
      image: img("image/Forest/Raccoon.jpg"),
      blurb:
        "A curious mammal famous for its black facial mask and dexterous paws.",
      status: "Least Concern",
      stats: {
        Lifespan: "2–5 years (wild)",
        Weight: "4–10 kg",
        Diet: "Omnivore",
        Habitat: "Forests and Urban Areas",
      },
      habitat:
        "Raccoons inhabit forests, marshes, and even cities throughout North America.",
      diet: "They eat fruits, insects, fish, eggs, nuts, and small animals.",
      behavior:
        "They are mostly nocturnal and use their sensitive front paws to explore objects.",
      facts: [
        "Raccoons are excellent climbers.",
        "They can open simple locks and containers.",
        "Their front paws are highly sensitive to touch.",
      ],
    },
    {
      name: "European Badger",
      latin: "Meles meles",
      image: img("image/Forest/European Badger.avif"),
      blurb:
        "A burrowing mammal known for its distinctive black-and-white striped face.",
      status: "Least Concern",
      stats: {
        Lifespan: "10–14 years",
        Weight: "7–17 kg",
        Diet: "Omnivore",
        Habitat: "Woodlands",
      },
      habitat:
        "European badgers live in forests and countryside across Europe and parts of Asia.",
      diet: "They eat earthworms, insects, fruits, roots, and small animals.",
      behavior:
        "Badgers dig extensive underground tunnel systems called setts where families live together.",
      facts: [
        "They are powerful diggers.",
        "Badgers are mostly active at night.",
        "Some setts are used for generations.",
      ],
    },
    {
      name: "Red Squirrel",
      latin: "Sciurus vulgaris",
      image: img("image/Forest/Red Squirrel.jpg"),
      blurb:
        "A small tree-dwelling rodent known for its fluffy tail and agility.",
      status: "Least Concern",
      stats: {
        Lifespan: "3–7 years",
        Weight: "250–350 g",
        Diet: "Omnivore",
        Habitat: "Forests",
      },
      habitat:
        "Red squirrels are commonly found in coniferous and mixed forests throughout Europe and Asia.",
      diet: "They eat seeds, nuts, berries, mushrooms, and occasionally bird eggs.",
      behavior:
        "They spend much of their time in trees and store food for the winter.",
      facts: [
        "Their tails help them balance while jumping.",
        "They bury nuts in many locations as food caches.",
        "They can leap several meters between branches.",
      ],
    },
    {
      name: "Black Bear",
      latin: "Ursus americanus",
      image: img("image/Forest/Black Bear.avif"),
      blurb:
        "A large and adaptable bear commonly found in North American forests.",
      status: "Least Concern",
      stats: {
        Lifespan: "20–30 years",
        Weight: "90–270 kg",
        Diet: "Omnivore",
        Habitat: "Forests",
      },
      habitat:
        "Black bears inhabit forests, mountains, and swamps throughout North America.",
      diet: "They eat berries, nuts, insects, fish, honey, and small mammals.",
      behavior:
        "They are usually solitary and spend much of their time searching for food or climbing trees.",
      facts: [
        "Black bears are skilled climbers.",
        "They have an excellent sense of smell.",
        "Not all black bears are black; some have brown or cinnamon-colored fur.",
      ],
    },
    {
      name: "Lynx",
      latin: "Lynx lynx",
      image: img("image/Forest/Lynx.webp"),
      blurb:
        "A medium-sized wild cat recognized by its tufted ears and excellent hunting skills.",
      status: "Least Concern",
      stats: {
        Lifespan: "10–17 years",
        Weight: "18–30 kg",
        Diet: "Carnivore",
        Habitat: "Forests and Mountains",
      },
      habitat:
        "Lynxes are found in dense forests across Europe and Asia, preferring areas with plenty of cover.",
      diet: "They hunt rabbits, deer, birds, and other small mammals.",
      behavior: "Lynxes are solitary and mostly active at dawn and dusk.",
      facts: [
        "Their large paws act like natural snowshoes.",
        "Ear tufts may help detect sounds.",
        "They are excellent climbers and jumpers.",
      ],
    },
    {
      name: "Wolverine",
      latin: "Gulo gulo",
      image: img("image/Forest/Wolverine.webp"),
      blurb:
        "A fearless and powerful mammal known for its strength and endurance.",
      status: "Least Concern",
      stats: {
        Lifespan: "7–12 years",
        Weight: "9–25 kg",
        Diet: "Carnivore",
        Habitat: "Boreal Forests",
      },
      habitat:
        "Wolverines inhabit cold forests and tundra regions in North America and northern Eurasia.",
      diet: "They feed on carrion, rodents, rabbits, and occasionally larger animals.",
      behavior:
        "They travel long distances in search of food and are known for their persistence.",
      facts: [
        "Wolverines have extremely powerful jaws.",
        "They can cover dozens of kilometers in a day.",
        "They often cache food under snow.",
      ],
    },
    {
      name: "Lion",
      latin: "Panthera leo",
      image: img("image/Forest/Lion.jpg"),
      blurb:
        "A powerful big cat known as the 'King of the Jungle,' famous for its strength and social pride structure.",
      status: "Vulnerable",
      stats: {
        Lifespan: "10–14 years (wild)",
        Weight: "120–250 kg",
        Diet: "Carnivore",
        Habitat: "Grasslands and Open Woodlands",
      },
      habitat:
        "Lions are primarily found in sub-Saharan Africa, living in grasslands, savannas, and open woodlands. A small population also survives in western India.",
      diet: "They mainly hunt large herbivores such as zebras, antelopes, wildebeest, and buffalo, but may also scavenge food.",
      behavior:
        "Unlike most cats, lions are highly social and live in groups called prides. Females usually hunt together, while males defend the group's territory.",
      facts: [
        "A lion's roar can be heard from up to 8 kilometers away.",
        "Male lions are recognized by their impressive manes.",
        "Lions spend up to 20 hours a day resting or sleeping.",
      ],
    },
    {
      name: "European Pine Marten",
      latin: "Martes martes",
      image: img("image/Forest/European Pine Marten.jpg"),
      blurb:
        "An agile tree-climbing mammal with soft brown fur and a creamy throat patch.",
      status: "Least Concern",
      stats: {
        Lifespan: "8–10 years",
        Weight: "1–2 kg",
        Diet: "Omnivore",
        Habitat: "Woodlands",
      },
      habitat:
        "Pine martens live in mature forests across Europe and western Asia.",
      diet: "They eat berries, birds, eggs, insects, and small mammals.",
      behavior:
        "They spend much of their time climbing trees and hunting at night.",
      facts: [
        "They are excellent jumpers.",
        "Their tails help with balance.",
        "They often nest in hollow trees.",
      ],
    },
    {
      name: "Elk",
      latin: "Cervus canadensis",
      image: img("image/Forest/Elk.jpg"),
      blurb:
        "A large deer species famous for the males' impressive antlers and bugling calls.",
      status: "Least Concern",
      stats: {
        Lifespan: "10–15 years",
        Weight: "225–450 kg",
        Diet: "Herbivore",
        Habitat: "Forests and Meadows",
      },
      habitat:
        "Elk inhabit forests, grasslands, and mountain regions in North America and eastern Asia.",
      diet: "They graze on grasses, shrubs, bark, and leaves.",
      behavior:
        "They live in herds and males compete for mates during the breeding season.",
      facts: [
        "Male elk shed and regrow their antlers each year.",
        "Their bugling calls can be heard over long distances.",
        "They are strong swimmers.",
      ],
    },
    {
      name: "Binturong",
      latin: "Arctictis binturong",
      image: img("image/Forest/Binturong.jpg"),
      blurb: "An unusual tree-dwelling mammal often called the 'bearcat'.",
      status: "Vulnerable",
      stats: {
        Lifespan: "18–25 years",
        Weight: "9–20 kg",
        Diet: "Omnivore",
        Habitat: "Tropical Forests",
      },
      habitat:
        "Binturongs live in the dense tropical forests of South and Southeast Asia.",
      diet: "They eat fruit, birds, eggs, insects, and small mammals.",
      behavior:
        "They spend most of their lives in trees and use their prehensile tail for climbing.",
      facts: [
        "Their scent is often compared to buttered popcorn.",
        "They have a tail that can grip branches.",
        "They are mostly active at night.",
      ],
    },
    {
      name: "Tapir",
      latin: "Tapirus terrestris",
      image: img("image/Forest/Tapir.jpg"),
      blurb:
        "A shy herbivore with a short trunk-like snout that roams tropical forests.",
      status: "Vulnerable",
      stats: {
        Lifespan: "25–30 years",
        Weight: "150–300 kg",
        Diet: "Herbivore",
        Habitat: "Rainforests",
      },
      habitat:
        "Tapirs inhabit tropical forests and wetlands in Central and South America.",
      diet: "They feed on leaves, fruits, aquatic plants, and twigs.",
      behavior: "Tapirs are solitary animals and are excellent swimmers.",
      facts: [
        "Their flexible snout helps them grab leaves and fruit.",
        "Young tapirs have striped and spotted coats for camouflage.",
        "They often cool off by soaking in rivers or ponds.",
      ],
    },
    {
      name: "Jaguar",
      latin: "Panthera onca",
      image: img("image/Forest/Jaguar.jpg"),
      blurb:
        "A powerful spotted big cat and the largest feline native to the Americas.",
      status: "Near Threatened",
      stats: {
        Lifespan: "12–15 years",
        Weight: "56–96 kg",
        Diet: "Carnivore",
        Habitat: "Rainforests",
      },
      habitat:
        "Jaguars inhabit tropical forests, wetlands, and grasslands in Central and South America.",
      diet: "They hunt deer, capybaras, fish, turtles, and other animals.",
      behavior:
        "Excellent swimmers, jaguars often hunt near rivers and are usually solitary.",
      facts: [
        "They have one of the strongest bite forces among big cats.",
        "Their spots are called rosettes.",
        "They can climb trees with ease.",
      ],
    },
    {
      name: "Chimpanzee",
      latin: "Pan troglodytes",
      image: img("image/Forest/Chimpanzee.jpg"),
      blurb:
        "An intelligent primate known for using tools and living in social groups.",
      status: "Endangered",
      stats: {
        Lifespan: "33–50 years",
        Weight: "32–60 kg",
        Diet: "Omnivore",
        Habitat: "Tropical Forests",
      },
      habitat:
        "Chimpanzees live in forests and woodlands across central and western Africa.",
      diet: "They eat fruits, leaves, seeds, insects, and occasionally small animals.",
      behavior:
        "They live in communities and communicate with sounds, gestures, and facial expressions.",
      facts: [
        "Chimpanzees share about 98% of their DNA with humans.",
        "They can make and use simple tools.",
        "Each individual has a unique personality.",
      ],
    },
    {
      name: "Sloth",
      latin: "Bradypus variegatus",
      image: img("image/Forest/Sloth.jpg"),
      blurb:
        "A slow-moving tree dweller famous for spending most of its life hanging upside down.",
      status: "Least Concern",
      stats: {
        Lifespan: "20–30 years",
        Weight: "3–6 kg",
        Diet: "Herbivore",
        Habitat: "Rainforests",
      },
      habitat:
        "Sloths are found in the tropical rainforests of Central and South America.",
      diet: "They mainly eat leaves, buds, and tender shoots.",
      behavior: "They move slowly to conserve energy and avoid predators.",
      facts: [
        "Algae often grow on their fur, providing camouflage.",
        "They can swim surprisingly well.",
        "They sleep up to 15 hours a day.",
      ],
    },
    {
      name: "Gorilla",
      latin: "Gorilla gorilla",
      image: img("image/Forest/Gorilla.jpg"),
      blurb:
        "The world's largest living primate, known for its strength and family groups.",
      status: "Critically Endangered",
      stats: {
        Lifespan: "35–40 years",
        Weight: "100–270 kg",
        Diet: "Herbivore",
        Habitat: "Tropical Forests",
      },
      habitat: "Gorillas live in the forests of central Africa.",
      diet: "They eat leaves, stems, fruit, and bamboo shoots.",
      behavior: "They live in troops led by a dominant silverback male.",
      facts: [
        "Gorillas can communicate through many vocal sounds.",
        "They build nests from leaves each night.",
        "Despite their size, they are generally gentle animals.",
      ],
    },
    {
      name: "Howler Monkey",
      latin: "Alouatta",
      image: img("image/Forest/Howler Monkey.jpeg"),
      blurb: "A tree-dwelling monkey famous for its incredibly loud calls.",
      status: "Least Concern",
      stats: {
        Lifespan: "15–20 years",
        Weight: "4–10 kg",
        Diet: "Herbivore",
        Habitat: "Rainforests",
      },
      habitat:
        "Howler monkeys live in forests throughout Central and South America.",
      diet: "They mainly eat leaves, fruit, and flowers.",
      behavior:
        "Groups communicate with powerful howls heard several kilometers away.",
      facts: [
        "Their calls are among the loudest of any land animal.",
        "They spend most of their lives in trees.",
        "Their tails can grip branches like a fifth limb.",
      ],
    },
    {
      name: "Sun Bear",
      latin: "Helarctos malayanus",
      image: img("image/Forest/Sun Bear.jpg"),
      blurb:
        "The smallest bear species, recognized by the pale patch on its chest.",
      status: "Vulnerable",
      stats: {
        Lifespan: "20–25 years",
        Weight: "25–65 kg",
        Diet: "Omnivore",
        Habitat: "Tropical Forests",
      },
      habitat: "Sun bears inhabit dense forests in Southeast Asia.",
      diet: "They eat fruits, insects, honey, birds, and small mammals.",
      behavior: "Excellent climbers, they spend much of their time in trees.",
      facts: [
        "They have exceptionally long tongues for extracting honey.",
        "They are the smallest bear species.",
        "Their curved claws are ideal for climbing.",
      ],
    },
    {
      name: "Mandrill",
      latin: "Mandrillus sphinx",
      image: img("image/Forest/Mandrill.jpg"),
      blurb:
        "A colorful primate with a bright blue-and-red face and social lifestyle.",
      status: "Vulnerable",
      stats: {
        Lifespan: "20–30 years",
        Weight: "11–54 kg",
        Diet: "Omnivore",
        Habitat: "Rainforests",
      },
      habitat: "Mandrills live in the tropical forests of west-central Africa.",
      diet: "They feed on fruits, seeds, roots, insects, and small animals.",
      behavior:
        "They live in large troops and forage mostly on the forest floor.",
      facts: [
        "Male mandrills are much larger than females.",
        "Their bright facial colors become more vivid with age.",
        "They are among the largest monkey species in the world.",
      ],
    },
  ],
  ocean: [
    {
      name: "Bottlenose Dolphin",
      latin: "Tursiops truncatus",
      image: img("image/Ocean/Bottlenose Dolphin.avif"),
      blurb:
        "A highly intelligent, social marine mammal famous for its curiosity and playful behavior.",
      status: "Least Concern",
      stats: {
        Lifespan: "40–50 years",
        Weight: "150–300 kg",
        Diet: "Carnivore",
        Habitat: "Warm & temperate oceans worldwide",
      },
      habitat:
        "Bottlenose dolphins live in coastal and offshore waters across nearly every ocean except the polar regions, often found in bays, estuaries, and open seas.",
      diet: "They hunt fish, squid, and crustaceans, using echolocation — sound waves bounced off objects — to find prey even in murky water.",
      behavior:
        "Dolphins live in social groups called pods and use a complex system of clicks, whistles, and body language to communicate. Each dolphin develops its own unique signature whistle, similar to a name.",
      facts: [
        "Bottlenose dolphins can dive to depths of around 300 meters.",
        "They sleep with one half of their brain at a time, keeping the other half alert to breathe and watch for danger.",
        "Some dolphins use sea sponges as tools to protect their snouts while foraging on the seafloor.",
      ],
    },
    {
      name: "Green Sea Turtle",
      latin: "Chelonia mydas",
      image: img("image/Ocean/Green Sea Turtle.webp"),
      blurb:
        "An ancient ocean wanderer that can migrate thousands of kilometers between feeding and nesting grounds.",
      status: "Endangered",
      stats: {
        Lifespan: "60–70+ years",
        Weight: "110–190 kg",
        Diet: "Herbivore (adults)",
        Habitat: "Tropical & subtropical oceans",
      },
      habitat:
        "Green sea turtles live in warm coastal waters worldwide, especially around coral reefs and seagrass meadows where adults graze, though they nest on sandy beaches.",
      diet: "Adult green sea turtles are mostly herbivorous, grazing on seagrasses and algae — a rare diet among sea turtles, most of which are carnivorous.",
      behavior:
        "Famous for long-distance migration, green sea turtles can travel over 2,500 kilometers between feeding grounds and the exact beach where they themselves hatched, decades earlier.",
      facts: [
        "Green sea turtles get their name from the greenish color of their body fat, not their shell.",
        "A turtle's sex is determined by the temperature of the sand around its eggs — warmer sand produces more females.",
        "They can hold their breath for several hours while resting.",
      ],
    },
    {
      name: "Clownfish",
      latin: "Amphiprion ocellaris",
      image: img("image/Ocean/Clownfish.jpeg"),
      blurb:
        "A small, brightly striped reef fish best known for its unusual partnership with stinging sea anemones.",
      status: "Least Concern",
      stats: {
        Lifespan: "6–10 years",
        Weight: "~30–40 g",
        Diet: "Omnivore",
        Habitat: "Coral reefs, Indo-Pacific",
      },
      habitat:
        "Clownfish live among the coral reefs of the warm, tropical waters of the Indo-Pacific, almost always found nestled within the tentacles of a host sea anemone.",
      diet: "They feed on algae, plankton, and small invertebrates, and even nibble on dead tentacles from their anemone home, helping keep it clean.",
      behavior:
        "Clownfish have a mucus coating that protects them from their anemone's stinging cells, a defense other fish lack. In exchange for shelter, the clownfish protects the anemone from predators.",
      facts: [
        "All clownfish are born male, and the most dominant fish in a group becomes female.",
        "A clownfish rarely strays more than a few meters from its host anemone.",
        "Their bright orange and white stripes may help confuse predators about their size.",
      ],
    },
    {
      name: "Octopus",
      latin: "Octopus vulgaris",
      image: img("image/Ocean/Octopus.jpeg"),
      blurb:
        "A remarkably intelligent, shape-shifting invertebrate capable of solving puzzles and squeezing through tiny gaps.",
      status: "Least Concern",
      stats: {
        Lifespan: "1–2 years",
        Weight: "3–10 kg",
        Diet: "Carnivore",
        Habitat: "Coral reefs, rocky seafloor",
      },
      habitat:
        "Octopuses are found in oceans worldwide, from shallow tide pools to deep-sea trenches, often hiding in rocky crevices, reefs, or dens they dig themselves.",
      diet: "They are skilled hunters, preying on crabs, mollusks, and small fish, using their beak to crack shells and venom to subdue prey.",
      behavior:
        "Octopuses are famously intelligent, capable of using tools, solving mazes, and even unscrewing jar lids. They have no rigid skeleton, letting them squeeze through openings barely larger than their eye.",
      facts: [
        "An octopus has three hearts and blue, copper-based blood.",
        "They can change both the color and texture of their skin in less than a second.",
        "Most octopus species live for only one to two years, even though they're remarkably smart.",
      ],
    },
    {
      name: "Great White Shark",
      latin: "Carcharodon carcharias",
      image: img("image/Ocean/Great White Shark.jpg"),
      blurb:
        "One of the ocean's most powerful apex predators, vital to keeping marine ecosystems in balance.",
      status: "Vulnerable",
      stats: {
        Lifespan: "30–70 years",
        Weight: "680–1,100 kg",
        Diet: "Carnivore",
        Habitat: "Coastal & open oceans worldwide",
      },
      habitat:
        "Great white sharks roam coastal and offshore waters across the globe, from South Africa and Australia to California and the Mediterranean, often patrolling areas with seal colonies.",
      diet: "They prey on seals, sea lions, fish, and occasionally whale carcasses, using a powerful sense of smell and electroreception to detect prey from far away.",
      behavior:
        "Despite their fearsome reputation, great whites are curious rather than aggressive toward humans, with most bites believed to be cases of mistaken identity rather than predation.",
      facts: [
        "Great whites can detect a single drop of blood in 100 liters of water.",
        "They can breach completely out of the water while hunting seals.",
        "Some individuals migrate thousands of kilometers across open ocean each year.",
      ],
    },
    {
      name: "Blue Whale",
      latin: "Balaenoptera musculus",
      image: img("image/Ocean/Blue Whale.jpg"),
      blurb: "The largest animal ever known to have lived on Earth.",
      status: "Endangered",
      stats: {
        Lifespan: "80–90 years",
        Weight: "100–180 tons",
        Diet: "Carnivore (Krill)",
        Habitat: "Open Oceans",
      },
      habitat:
        "Blue whales are found in oceans around the world, migrating between feeding and breeding grounds.",
      diet: "They feed mainly on tiny shrimp-like animals called krill.",
      behavior:
        "Usually solitary or found in pairs, they communicate using deep, low-frequency calls.",
      facts: [
        "Their heart can weigh as much as a small car.",
        "Their tongue can weigh as much as an elephant.",
        "They are the largest animals known to have existed.",
      ],
    },
    {
      name: "Manta Ray",
      latin: "Mobula birostris",
      image: img("image/Ocean/Manta Ray.avif"),
      blurb: "A graceful giant ray that glides through tropical seas.",
      status: "Vulnerable",
      stats: {
        Lifespan: "40 years",
        Weight: "Up to 1,600 kg",
        Diet: "Planktivore",
        Habitat: "Tropical Oceans",
      },
      habitat: "Manta rays inhabit warm oceans and coral reef areas worldwide.",
      diet: "They filter plankton and tiny fish from seawater.",
      behavior:
        "Often seen swimming gracefully and performing underwater acrobatics.",
      facts: [
        "Their wingspan can exceed 7 meters.",
        "They have one of the largest brains among fish.",
        "Unlike stingrays, they do not have a venomous tail spine.",
      ],
    },
    {
      name: "Seahorse",
      latin: "Hippocampus",
      image: img("image/Ocean/Seahorse.jpg"),
      blurb: "A unique fish known for its horse-like head and upright posture.",
      status: "Vulnerable",
      stats: {
        Lifespan: "1–5 years",
        Weight: "Varies",
        Diet: "Carnivore",
        Habitat: "Seagrass Beds and Coral Reefs",
      },
      habitat:
        "Seahorses live among coral reefs and seagrass in shallow tropical waters.",
      diet: "They feed on tiny crustaceans and plankton.",
      behavior: "They anchor themselves to plants using their curled tails.",
      facts: [
        "Male seahorses carry and give birth to babies.",
        "They are poor swimmers.",
        "They use camouflage to hide from predators.",
      ],
    },
    {
      name: "Jellyfish",
      latin: "Scyphozoa",
      image: img("image/Ocean/Jellyfish.avif"),
      blurb: "A soft-bodied marine animal that drifts with ocean currents.",
      status: "Least Concern",
      stats: {
        Lifespan: "Several months to years",
        Weight: "Varies",
        Diet: "Carnivore",
        Habitat: "Worldwide Oceans",
      },
      habitat:
        "Jellyfish are found in every ocean, from coastal waters to the deep sea.",
      diet: "They eat plankton, fish eggs, and small marine animals.",
      behavior:
        "They drift with currents and use stinging tentacles to capture prey.",
      facts: [
        "Some species glow in the dark.",
        "They have existed for over 500 million years.",
        "They have no brain or bones.",
      ],
    },
    {
      name: "Walrus",
      latin: "Odobenus rosmarus",
      image: img("image/Ocean/Walrus.webp"),
      blurb: "A large marine mammal recognized by its long tusks and whiskers.",
      status: "Vulnerable",
      stats: {
        Lifespan: "30–40 years",
        Weight: "400–1,700 kg",
        Diet: "Carnivore",
        Habitat: "Arctic Seas",
      },
      habitat: "Walruses live in the cold Arctic Ocean and nearby coastlines.",
      diet: "They mainly eat clams, mollusks, and other bottom-dwelling animals.",
      behavior: "They gather in large groups on ice floes and beaches.",
      facts: [
        "Both males and females have tusks.",
        "Their whiskers help locate food underwater.",
        "They can dive over 80 meters deep.",
      ],
    },
    {
      name: "Sea Otter",
      latin: "Enhydra lutris",
      image: img("image/Ocean/Sea Otter.jpg"),
      blurb: "A playful marine mammal famous for floating on its back.",
      status: "Endangered",
      stats: {
        Lifespan: "10–20 years",
        Weight: "14–45 kg",
        Diet: "Carnivore",
        Habitat: "Coastal Waters",
      },
      habitat: "Sea otters inhabit kelp forests along the Pacific coast.",
      diet: "They eat sea urchins, shellfish, crabs, and fish.",
      behavior: "They use rocks as tools to crack open shellfish.",
      facts: [
        "They have the densest fur of any mammal.",
        "They often hold hands while sleeping.",
        "They play an important role in maintaining kelp forests.",
      ],
    },
    {
      name: "Moray Eel",
      latin: "Muraenidae",
      image: img("image/Ocean/Moray Eel.jpg"),
      blurb: "A long-bodied predator that hides among coral reefs and rocks.",
      status: "Least Concern",
      stats: {
        Lifespan: "10–30 years",
        Weight: "Up to 30 kg",
        Diet: "Carnivore",
        Habitat: "Coral Reefs",
      },
      habitat: "Moray eels inhabit tropical and subtropical reefs worldwide.",
      diet: "They prey on fish, octopuses, and crustaceans.",
      behavior: "They spend much of the day hidden in rocky crevices.",
      facts: [
        "They have a second set of jaws inside their mouths.",
        "Their open-mouth appearance helps them breathe.",
        "Some species exceed 3 meters in length.",
      ],
    },
    {
      name: "Swordfish",
      latin: "Xiphias gladius",
      image: img("image/Ocean/Swordfish.jpg"),
      blurb: "A fast-swimming predator with a long, sword-like bill.",
      status: "Least Concern",
      stats: {
        Lifespan: "9 years",
        Weight: "Up to 650 kg",
        Diet: "Carnivore",
        Habitat: "Open Ocean",
      },
      habitat:
        "Swordfish are found in tropical and temperate oceans worldwide.",
      diet: "They feed on fish and squid.",
      behavior:
        "They migrate long distances and are capable of rapid bursts of speed.",
      facts: [
        "Their bill is used to slash at prey.",
        "They can swim over 90 km/h.",
        "Adults have no visible scales.",
      ],
    },
    {
      name: "Narwhal",
      latin: "Monodon monoceros",
      image: img("image/Ocean/Narwhal.jpg"),
      blurb: "An Arctic whale famous for its long spiral tusk.",
      status: "Near Threatened",
      stats: {
        Lifespan: "40–50 years",
        Weight: "800–1,600 kg",
        Diet: "Carnivore",
        Habitat: "Arctic Ocean",
      },
      habitat:
        "Narwhals inhabit icy Arctic waters around Greenland and Canada.",
      diet: "They eat fish, squid, and shrimp.",
      behavior: "They travel in pods and migrate with changing sea ice.",
      facts: [
        "The tusk is actually an elongated tooth.",
        "Some tusks grow over 3 meters long.",
        "They are often called the 'unicorns of the sea.'",
      ],
    },
    {
      name: "Sea Lion",
      latin: "Zalophus californianus",
      image: img("image/Ocean/Sea Lion.jpg"),
      blurb: "An intelligent and social marine mammal known for its loud bark.",
      status: "Least Concern",
      stats: {
        Lifespan: "20–30 years",
        Weight: "50–390 kg",
        Diet: "Carnivore",
        Habitat: "Coastal Waters",
      },
      habitat:
        "Sea lions live along rocky coasts and islands in the Pacific Ocean.",
      diet: "They feed on fish, squid, and octopuses.",
      behavior: "They gather in large colonies and are agile swimmers.",
      facts: [
        "They can rotate their hind flippers to walk on land.",
        "They communicate with loud barking calls.",
        "Sea lions are commonly trained for educational shows and research.",
      ],
    },
    {
      name: "Beluga Whale",
      latin: "Delphinapterus leucas",
      image: img("image/Ocean/Beluga Whale.webp"),
      blurb: "A white Arctic whale famous for its expressive face and sounds.",
      status: "Least Concern",
      stats: {
        Lifespan: "35–50 years",
        Weight: "700–1,600 kg",
        Diet: "Carnivore",
        Habitat: "Arctic and Subarctic Seas",
      },
      habitat:
        "Belugas inhabit cold northern oceans and often travel into estuaries and rivers.",
      diet: "They feed on fish, crustaceans, worms, and squid.",
      behavior: "Highly social, they communicate with whistles and clicks.",
      facts: [
        "They are nicknamed the 'canaries of the sea.'",
        "Their necks are flexible, allowing them to turn their heads.",
        "Young belugas are born gray and gradually turn white.",
      ],
    },
    {
      name: "Giant Squid",
      latin: "Architeuthis dux",
      image: img("image/Ocean/Giant Squid.webp"),
      blurb:
        "An elusive deep-sea creature with enormous eyes and long tentacles.",
      status: "Least Concern",
      stats: {
        Lifespan: "3–5 years",
        Weight: "150–275 kg",
        Diet: "Carnivore",
        Habitat: "Deep Ocean",
      },
      habitat: "Giant squids live in deep waters far below the ocean surface.",
      diet: "They hunt fish and other squid using powerful tentacles.",
      behavior:
        "Rarely seen alive, they spend most of their lives in deep darkness.",
      facts: [
        "Their eyes are among the largest in the animal kingdom.",
        "Some individuals can exceed 12 meters in length.",
        "Sperm whales are one of their main predators.",
      ],
    },
    {
      name: "Whale Shark",
      latin: "Rhincodon typus",
      image: img("image/Ocean/Whale Shark.jpg"),
      blurb:
        "The world's largest fish, known for its gentle nature and spotted body.",
      status: "Endangered",
      stats: {
        Lifespan: "70–100 years",
        Weight: "15–20 tons",
        Diet: "Plankton",
        Habitat: "Warm Tropical Oceans",
      },
      habitat:
        "Whale sharks inhabit tropical and warm-temperate oceans around the world, often near the surface.",
      diet: "They filter-feed on plankton, fish eggs, and tiny marine animals.",
      behavior:
        "They are slow-moving and harmless to humans despite their enormous size.",
      facts: [
        "Whale sharks can grow over 18 meters long.",
        "Each whale shark has a unique pattern of white spots.",
        "They are the largest living species of fish.",
      ],
    },
    {
      name: "Hammerhead Shark",
      latin: "Sphyrna mokarran",
      image: img("image/Ocean/Hammerhead Shark.avif"),
      blurb: "A distinctive shark recognized by its wide, hammer-shaped head.",
      status: "Critically Endangered",
      stats: {
        Lifespan: "20–30 years",
        Weight: "230–450 kg",
        Diet: "Carnivore",
        Habitat: "Coastal and Open Oceans",
      },
      habitat:
        "Hammerhead sharks live in warm coastal waters and sometimes migrate in large schools.",
      diet: "They eat fish, squid, octopuses, and stingrays.",
      behavior:
        "Their unusual head improves their ability to detect prey using electrical signals.",
      facts: [
        "Their eyes provide nearly 360-degree vision.",
        "Some species form schools of hundreds during the day.",
        "The wide head helps pin stingrays to the seafloor while hunting.",
      ],
    },
    {
      name: "Tiger Shark",
      latin: "Galeocerdo cuvier",
      image: img("image/Ocean/Tiger shark.png"),
      blurb: "A powerful predator named for the dark stripes along its body.",
      status: "Near Threatened",
      stats: {
        Lifespan: "20–30 years",
        Weight: "385–635 kg",
        Diet: "Carnivore",
        Habitat: "Tropical and Subtropical Oceans",
      },
      habitat:
        "Tiger sharks inhabit coastal waters, reefs, and open oceans in warm regions worldwide.",
      diet: "They feed on fish, turtles, seabirds, squid, and crustaceans.",
      behavior: "Mostly solitary hunters, they often search for food at night.",
      facts: [
        "Young tiger sharks have dark stripes that fade with age.",
        "They are excellent swimmers and travel long distances.",
        "Their broad diet has earned them the nickname 'garbage cans of the sea.'",
      ],
    },
    {
      name: "Bull Shark",
      latin: "Carcharhinus leucas",
      image: img("image/Ocean/Bull Shark.webp"),
      blurb:
        "A stocky shark famous for its ability to live in both saltwater and freshwater.",
      status: "Near Threatened",
      stats: {
        Lifespan: "16–25 years",
        Weight: "90–230 kg",
        Diet: "Carnivore",
        Habitat: "Coastal Waters and Rivers",
      },
      habitat:
        "Bull sharks are found in warm oceans but can also swim far up rivers and into freshwater lakes.",
      diet: "They eat fish, rays, turtles, and smaller sharks.",
      behavior:
        "They are adaptable predators capable of surviving in changing salinity.",
      facts: [
        "Bull sharks have been found thousands of kilometers up major rivers.",
        "They can regulate the salt levels in their bodies to survive in freshwater.",
        "They are among the few shark species commonly found in rivers.",
      ],
    },
    {
      name: "Blacktip Reef Shark",
      latin: "Carcharhinus melanopterus",
      image: img("image/Ocean/Blacktip Reef Shark.jpg"),
      blurb:
        "A fast-swimming reef shark identified by the black tips on its fins.",
      status: "Vulnerable",
      stats: {
        Lifespan: "10–15 years",
        Weight: "13–45 kg",
        Diet: "Carnivore",
        Habitat: "Coral Reefs",
      },
      habitat:
        "Blacktip reef sharks inhabit shallow coral reefs throughout the Indo-Pacific region.",
      diet: "They feed on small fish, octopuses, squid, and crustaceans.",
      behavior:
        "They often patrol shallow lagoons and reef edges in search of prey.",
      facts: [
        "Their dorsal and tail fins have distinctive black markings.",
        "They are commonly seen by snorkelers and divers.",
        "They rarely pose a threat to humans.",
      ],
    },
    {
      name: "Nurse Shark",
      latin: "Ginglymostoma cirratum",
      image: img("image/Ocean/Nurse Shark.jpg"),
      blurb:
        "A slow-moving bottom-dwelling shark that spends much of the day resting.",
      status: "Vulnerable",
      stats: {
        Lifespan: "20–25 years",
        Weight: "75–110 kg",
        Diet: "Carnivore",
        Habitat: "Shallow Tropical Waters",
      },
      habitat:
        "Nurse sharks are commonly found around coral reefs, mangroves, and sandy bottoms in tropical seas.",
      diet: "They feed on crabs, lobsters, mollusks, and small fish.",
      behavior:
        "They are mostly nocturnal and often rest in groups during the day.",
      facts: [
        "They use suction to pull prey from hiding places.",
        "Nurse sharks can remain motionless on the seafloor for long periods.",
        "They are generally calm and non-aggressive toward humans.",
      ],
    },
  ],
  discoveries: [
    {
      name: "African Elephant",
      latin: "Loxodonta africana",
      image: img("image/Dicoveries/Elephant.jpg"),
      blurb:
        "Genetic research revealed African elephants are actually two distinct species — a discovery that reshaped conservation science.",
      status: "Endangered",
      stats: {
        Lifespan: "60–70 years",
        Weight: "2,700–6,000 kg",
        Diet: "Herbivore",
        Habitat: "Savannas & forests of Africa",
      },
      habitat:
        "African elephants range across savannas, grasslands, and forests throughout sub-Saharan Africa, requiring vast territories to find enough food and water.",
      diet: "As the largest land animals, elephants eat up to 150 kg of vegetation daily, including grasses, bark, roots, and fruit, using their trunk to gather food.",
      behavior:
        "Elephants live in tight matriarchal family groups led by the oldest female. They display behaviors suggesting grief, empathy, and long-term memory, including returning to the bones of deceased herd members.",
      facts: [
        "DNA studies in the 2010s confirmed savanna and forest elephants are genetically distinct species.",
        "An elephant's trunk contains over 40,000 muscles and can both uproot a tree and pick up a single blade of grass.",
        "Elephants can recognize themselves in a mirror, a rare sign of self-awareness in animals.",
      ],
    },
    {
      name: "Tapanuli Orangutan",
      latin: "Pongo tapanuliensis",
      image: img("image/Dicoveries/Tapanuli Orangutan.jpg"),
      blurb:
        "Described as a distinct species only in 2017, making it one of the newest great apes known to science.",
      status: "Critically Endangered",
      stats: {
        Lifespan: "~50 years",
        Weight: "35–90 kg",
        Diet: "Omnivore",
        Habitat: "Batang Toru forest, Sumatra",
      },
      habitat:
        "This species is found nowhere else on Earth except a single isolated forest patch — the Batang Toru ecosystem in South Tapanuli, Sumatra, Indonesia — with fewer than 800 individuals remaining.",
      diet: "Like other orangutans, they eat mostly fruit, supplemented with leaves, bark, insects, and occasionally small vertebrates.",
      behavior:
        "Researchers identified the Tapanuli orangutan as genetically and physically distinct from Sumatran and Bornean orangutans in 2017, based on skull shape, genetics, and even differences in their calls.",
      facts: [
        "It's considered the rarest great ape species on Earth.",
        "The discovery came from studying the genetics and skeleton of a single individual found injured in 2013.",
        "Its entire population lives within an area smaller than many cities.",
      ],
    },
    {
      name: "Axolotl",
      latin: "Ambystoma mexicanum",
      image: img("image/Dicoveries/Axolotl.webp"),
      blurb:
        "A salamander that never grows up — and a living mystery to scientists studying regeneration.",
      status: "Critically Endangered",
      stats: {
        Lifespan: "10–15 years",
        Weight: "60–110 g",
        Diet: "Carnivore",
        Habitat: "Lake Xochimilco, Mexico",
      },
      habitat:
        "Axolotls exist almost entirely in the wild within a single shrinking lake system, Lake Xochimilco near Mexico City, making them critically endangered despite being common in captivity.",
      diet: "They are carnivorous, feeding on small invertebrates, worms, and fish in the wild, using a sudden suction-feeding motion to catch prey.",
      behavior:
        "Unlike most amphibians, axolotls retain juvenile features — including their feathery external gills — for their entire lives, a trait called neoteny. They rarely undergo full metamorphosis into a land-dwelling form.",
      facts: [
        "Axolotls can regrow entire limbs, parts of their spinal cord, and even portions of their brain.",
        "Scientists study axolotl regeneration for insights into potential human medical treatments.",
        "Wild axolotl populations have dropped so sharply they're now considered critically endangered.",
      ],
    },
    {
      name: "Okapi",
      latin: "Okapia johnstoni",
      image: img("image/Dicoveries/Okapi.jpg"),
      blurb:
        "Often called the 'forest giraffe,' this striped relative of the giraffe wasn't confirmed by science until 1901.",
      status: "Endangered",
      stats: {
        Lifespan: "20–30 years",
        Weight: "200–350 kg",
        Diet: "Herbivore",
        Habitat: "Ituri Forest, DR Congo",
      },
      habitat:
        "Okapis live exclusively in the dense rainforests of the Ituri Forest in the Democratic Republic of Congo, making them notoriously difficult to study or even spot in the wild.",
      diet: "They browse on leaves, buds, fruit, and fungi, using a long prehensile tongue similar to a giraffe's to strip leaves from branches — and even clean their own ears.",
      behavior:
        "Okapis are shy and solitary, relying on excellent hearing and a keen sense of smell to avoid predators like leopards. Their zebra-like leg stripes are believed to help camouflage them in dappled forest light.",
      facts: [
        "Local Congolese communities knew of the okapi long before Western science confirmed its existence in 1901.",
        "Despite their striped legs, okapis are most closely related to giraffes, not zebras.",
        "An okapi's tongue is long enough to wash its own eyelids.",
      ],
    },
    {
      name: "Koala",
      latin: "Phascolarctos cinereus",
      image: img("image/Dicoveries/Koala.webp"),
      blurb:
        "Recent gut microbiome research is uncovering exactly how koalas survive on a diet that would poison most animals.",
      status: "Vulnerable",
      stats: {
        Lifespan: "13–18 years",
        Weight: "4–15 kg",
        Diet: "Herbivore (specialist)",
        Habitat: "Eucalyptus forests, Australia",
      },
      habitat:
        "Koalas live exclusively in the eucalyptus forests and woodlands of eastern and southern Australia, rarely descending from the trees they call home.",
      diet: "Koalas eat almost nothing but eucalyptus leaves, which are toxic and low in nutrition for most animals — a diet made possible by specialized gut bacteria that detoxify the leaves.",
      behavior:
        "Koalas sleep up to 20 hours a day to conserve energy, since their diet provides very little. Scientists studying their gut microbiome hope the findings could help conservation breeding programs.",
      facts: [
        "Koalas have fingerprints almost indistinguishable from human fingerprints.",
        "Baby koalas eat a substance called 'pap' from their mother, which transfers the gut bacteria needed to digest eucalyptus.",
        "A koala's low-energy diet is the main reason they sleep so much of the day.",
      ],
    },
    {
      name: "Yeti Crab",
      latin: "Kiwa hirsuta",
      image: img("image/Dicoveries/Yeti Crab.webp"),
      blurb:
        "A deep-sea crab with hairy claws first described by scientists in 2005.",
      status: "Not Evaluated",
      stats: {
        Lifespan: "Unknown",
        Weight: "Unknown",
        Diet: "Omnivore",
        Habitat: "Hydrothermal Vents",
      },
      habitat:
        "Yeti crabs live near deep-sea hydrothermal vents in the Pacific Ocean.",
      diet: "They cultivate bacteria on their hairy claws and may also consume small organisms.",
      behavior: "They cluster in large groups around warm underwater vents.",
      facts: [
        "The species was unknown until the 21st century.",
        "Its hairy claws inspired its common name.",
        "It thrives in extreme environments.",
      ],
    },
    {
      name: "Olinguito",
      latin: "Bassaricyon neblina",
      image: img("image/Dicoveries/Olinguito.jpg"),
      blurb:
        "A small tree-dwelling mammal officially identified as a new species in 2013.",
      status: "Least Concern",
      stats: {
        Lifespan: "Up to 15 years",
        Weight: "0.9–1.1 kg",
        Diet: "Omnivore",
        Habitat: "Cloud Forests",
      },
      habitat:
        "Olinguitos inhabit cloud forests in Colombia and Ecuador at high elevations.",
      diet: "They eat fruits, nectar, insects, and small animals.",
      behavior:
        "Mostly active at night, they spend much of their lives climbing through trees.",
      facts: [
        "It was the first new carnivorous mammal discovered in the Americas in decades.",
        "For years it was mistaken for a related species in zoos.",
        "It has thick brown fur adapted to cool mountain forests.",
      ],
    },
    {
      name: "Mariana Snailfish",
      latin: "Pseudoliparis swirei",
      image: img("image/Dicoveries/Mariana Snailfish.jpg"),
      blurb:
        "One of the deepest-living fish ever discovered, surviving under enormous pressure.",
      status: "Not Evaluated",
      stats: {
        Lifespan: "Unknown",
        Weight: "Up to 100 g",
        Diet: "Carnivore",
        Habitat: "Deep Ocean Trenches",
      },
      habitat:
        "It lives in the Mariana Trench at depths exceeding 8,000 meters.",
      diet: "It feeds on tiny crustaceans and other small deep-sea animals.",
      behavior:
        "Its soft body is specially adapted to withstand extreme underwater pressure.",
      facts: [
        "It was formally described in 2017.",
        "It inhabits one of the deepest known environments for fish.",
        "Its body would not survive at the ocean surface without damage.",
      ],
    },
    {
      name: "Ruby Seadragon",
      latin: "Phyllopteryx dewysea",
      image: img("image/Dicoveries/Ruby Seadragon.jpeg"),
      blurb:
        "A bright red relative of the seahorse discovered off the coast of Australia.",
      status: "Data Deficient",
      stats: {
        Lifespan: "Unknown",
        Weight: "Unknown",
        Diet: "Carnivore",
        Habitat: "Deep Coastal Waters",
      },
      habitat: "Ruby seadragons inhabit deeper waters off Western Australia.",
      diet: "They feed on tiny crustaceans and planktonic animals.",
      behavior:
        "Their red color helps camouflage them in deep water where red light does not penetrate.",
      facts: [
        "The species was officially described in 2015.",
        "It is much rarer than leafy and weedy seadragons.",
        "Its vivid color appears nearly black in deep ocean conditions.",
      ],
    },
    {
      name: "Voeltzkow's Chameleon",
      latin: "Furcifer voeltzkowi",
      image: img("image/Dicoveries/Voeltzkow's Chameleon.jpeg"),
      blurb:
        "A colorful chameleon rediscovered after being unseen by scientists for over 100 years.",
      status: "Data Deficient",
      stats: {
        Lifespan: "2–5 years",
        Weight: "50–100 g",
        Diet: "Carnivore",
        Habitat: "Forests of Madagascar",
      },
      habitat: "It lives in seasonal forests in northwestern Madagascar.",
      diet: "It feeds mainly on insects and other small invertebrates.",
      behavior:
        "Like many chameleons, it changes color and moves slowly through vegetation.",
      facts: [
        "Scientists rediscovered it in 2018.",
        "It had not been documented since the late 1800s.",
        "Females display striking colors during breeding season.",
      ],
    },
    {
      name: "Glass Octopus",
      latin: "Vitreledonella richardi",
      image: img("image/Dicoveries/Glass Octopus.jpeg"),
      blurb: "An elusive deep-sea octopus with a nearly transparent body.",
      status: "Least Concern",
      stats: {
        Lifespan: "Unknown",
        Weight: "Unknown",
        Diet: "Carnivore",
        Habitat: "Open Ocean",
      },
      habitat:
        "Glass octopuses inhabit tropical and subtropical open oceans at great depths.",
      diet: "They prey on small fish and planktonic animals.",
      behavior:
        "Their transparent body helps them avoid predators in the open water.",
      facts: [
        "Almost all of its body is transparent except for its eyes and digestive organs.",
        "It is rarely observed alive in its natural habitat.",
        "Its camouflage makes it difficult for both predators and researchers to spot.",
      ],
    },
  ],
  birds: [
    {
      name: "Bald Eagle",
      latin: "Haliaeetus leucocephalus",
      image: img("image/Birds/Bald Eagle.jpg"),
      blurb:
        "A striking white-headed raptor and the national bird of the United States, famed for its sharp eyesight and powerful talons.",
      status: "Least Concern",
      stats: {
        Lifespan: "20–30 years",
        Weight: "3–6.3 kg",
        Diet: "Carnivore",
        Habitat: "Lakes, rivers, coastlines",
      },
      habitat:
        "Bald eagles are found across North America, almost always near large bodies of open water like lakes, rivers, and coastlines, where they can spot fish from high above.",
      diet: "Fish make up the bulk of their diet, snatched from the water's surface with their talons, though they'll also eat waterfowl, small mammals, and carrion.",
      behavior:
        "Bald eagles build some of the largest nests of any bird, returning to and adding onto the same nest for years. They mate for life and perform a dramatic courtship display involving locking talons mid-air and free-falling together.",
      facts: [
        "A bald eagle's eyesight is roughly four to five times sharper than a human's.",
        "Their nests can weigh over a ton after years of additions.",
        "Despite the name, bald eagles aren't actually bald — 'bald' is an old word meaning 'white-headed.'",
      ],
    },
    {
      name: "Indian Peacock",
      latin: "Pavo cristatus",
      image: img("image/Birds/Indian Peacock.avif"),
      blurb:
        "A vividly colored bird famous for the male's iridescent, fan-shaped tail display used to attract mates.",
      status: "Least Concern",
      stats: {
        Lifespan: "15–20 years",
        Weight: "4–6 kg",
        Diet: "Omnivore",
        Habitat: "Forests & farmland, South Asia",
      },
      habitat:
        "Indian peacocks are native to the forests, scrublands, and farmland of the Indian subcontinent, and have been introduced as ornamental birds in parks worldwide.",
      diet: "They forage on the ground for seeds, insects, small reptiles, and plant matter, using their strong legs to scratch through leaf litter.",
      behavior:
        "Only males, properly called peacocks, grow the famous train of iridescent feathers, which they fan out and shake in a rattling display to attract females, known as peahens.",
      facts: [
        "A peacock's train feathers can total over 200 individual feathers and regrow each year after molting.",
        "The shimmering colors come from microscopic feather structures that bend light, not pigment.",
        "Peacocks can fly, though their heavy tail makes it a short, clumsy effort.",
      ],
    },
    {
      name: "Scarlet Macaw",
      latin: "Ara macao",
      image: img("image/Birds/Scarlet Macaw.webp"),
      blurb:
        "A large, vividly colored rainforest parrot known for its intelligence, loud calls, and lifelong pair bonds.",
      status: "Least Concern",
      stats: {
        Lifespan: "40–50 years",
        Weight: "0.9–1.5 kg",
        Diet: "Herbivore",
        Habitat: "Rainforests, Central & South America",
      },
      habitat:
        "Scarlet macaws live in the rainforest canopies of Central and South America, often seen flying in pairs or small flocks above the treetops.",
      diet: "They eat fruit, seeds, nuts, and nectar, including some toxic seeds that other animals avoid — clay-licking at riverbanks is believed to help neutralize the toxins.",
      behavior:
        "Macaws are highly social and intelligent, capable of mimicking sounds and solving problems. They form monogamous pair bonds that can last a lifetime, often seen flying side by side.",
      facts: [
        "Scarlet macaws can live as long as some humans, with captive birds reaching 75 years or more.",
        "Their loud calls can carry over a mile through dense rainforest.",
        "Macaws use their strong, curved beak almost like a third hand for climbing and manipulating food.",
      ],
    },
    {
      name: "Ruby-throated Hummingbird",
      latin: "Archilochus colubris",
      image: img("image/Birds/Ruby-throated Hummingbird.jpeg"),
      blurb:
        "A tiny, dazzling bird whose wings beat dozens of times per second, letting it hover and even fly backwards.",
      status: "Least Concern",
      stats: {
        Lifespan: "3–5 years",
        Weight: "2–6 g",
        Diet: "Nectarivore",
        Habitat: "Gardens & forests, eastern North America",
      },
      habitat:
        "Ruby-throated hummingbirds breed across eastern North America in summer and migrate to Central America for the winter, favoring gardens, forest edges, and meadows with flowering plants.",
      diet: "They feed mainly on flower nectar, using a long tongue to lap it up, and supplement their diet with small insects and spiders for protein.",
      behavior:
        "Their wings beat around 50 times per second, the only bird movement that lets them hover in place and fly backward. To fuel this, they must eat roughly their own body weight in nectar each day.",
      facts: [
        "A ruby-throated hummingbird's heart can beat over 1,200 times per minute during flight.",
        "They migrate up to 800 km nonstop across the Gulf of Mexico, despite weighing less than a nickel.",
        "Their iridescent throat patch only flashes ruby-red at certain angles to light.",
      ],
    },
    {
      name: "Great Horned Owl",
      latin: "Bubo virginianus",
      image: img("image/Birds/Great Horned Owl.webp"),
      blurb:
        "A powerful nocturnal hunter with tufted 'horns' and near-silent flight that lets it ambush prey unheard.",
      status: "Least Concern",
      stats: {
        Lifespan: "10–15 years",
        Weight: "0.9–2.5 kg",
        Diet: "Carnivore",
        Habitat: "Forests across the Americas",
      },
      habitat:
        "Great horned owls are one of the most adaptable raptors in the Americas, found in dense forests, swamps, deserts, and even city parks from the Arctic to South America.",
      diet: "They hunt a wide range of prey, from rodents and rabbits to skunks and other birds — including other owls. Their grip strength can exceed 200 PSI.",
      behavior:
        "Specialized feathers give great horned owls nearly silent flight, allowing them to surprise prey in total darkness. They have excellent low-light vision and rotate their heads up to 270 degrees.",
      facts: [
        "Their 'horns' are actually tufts of feathers, not ears.",
        "Great horned owls are one of the few predators that regularly eat skunks.",
        "They can't move their eyes in their sockets, so they rotate their entire head instead.",
      ],
    },
    {
      name: "Toucan",
      latin: "Ramphastos toco",
      image: img("image/Birds/Toucan.jpg"),
      blurb: "A colorful rainforest bird famous for its enormous orange beak.",
      status: "Least Concern",
      stats: {
        Lifespan: "15–20 years",
        Weight: "500–900 g",
        Diet: "Omnivore",
        Habitat: "Tropical Rainforests",
      },
      habitat:
        "Toucans live in the forests of Central and South America, spending most of their time in trees.",
      diet: "They eat fruits, insects, eggs, and small reptiles.",
      behavior:
        "Toucans are social birds that often travel in small groups and communicate with loud calls.",
      facts: [
        "Their large beak helps regulate body temperature.",
        "Despite its size, the beak is lightweight.",
        "They are excellent fruit dispersers in rainforest ecosystems.",
      ],
    },
    {
      name: "Atlantic Puffin",
      latin: "Fratercula arctica",
      image: img("image/Birds/Atlantic Puffin.jpeg"),
      blurb:
        "A charming seabird with a brightly colored beak during the breeding season.",
      status: "Vulnerable",
      stats: {
        Lifespan: "20–30 years",
        Weight: "320–550 g",
        Diet: "Carnivore",
        Habitat: "Rocky Coastal Cliffs",
      },
      habitat:
        "Atlantic puffins breed on cliffs and islands across the North Atlantic Ocean.",
      diet: "They mainly eat small fish such as sand eels and herring.",
      behavior:
        "Puffins are excellent swimmers and use their wings to 'fly' underwater.",
      facts: [
        "They can carry several fish in their beak at once.",
        "Their colorful beak fades after breeding season.",
        "They spend most of their lives at sea.",
      ],
    },
    {
      name: "Flamingo",
      latin: "Phoenicopterus roseus",
      image: img("image/Birds/Flamingo.webp"),
      blurb: "A long-legged wading bird famous for its bright pink feathers.",
      status: "Least Concern",
      stats: {
        Lifespan: "20–30 years",
        Weight: "2–4 kg",
        Diet: "Omnivore",
        Habitat: "Lagoons and Salt Lakes",
      },
      habitat:
        "Flamingos inhabit shallow lakes, lagoons, and wetlands in warm climates.",
      diet: "They filter-feed on algae, shrimp, and tiny aquatic organisms.",
      behavior:
        "They often gather in large colonies containing thousands of birds.",
      facts: [
        "Their pink color comes from pigments in their food.",
        "They can stand on one leg for long periods.",
        "Some species migrate seasonally.",
      ],
    },
    {
      name: "Kingfisher",
      latin: "Alcedo atthis",
      image: img("image/Birds/Kingfisher.webp"),
      blurb:
        "A brilliantly colored bird known for diving into water to catch fish.",
      status: "Least Concern",
      stats: {
        Lifespan: "6–10 years",
        Weight: "30–45 g",
        Diet: "Carnivore",
        Habitat: "Rivers and Streams",
      },
      habitat:
        "Kingfishers are commonly found near rivers, ponds, and lakes with clear water.",
      diet: "They eat fish, insects, and small aquatic animals.",
      behavior:
        "They perch quietly before diving headfirst into the water to catch prey.",
      facts: [
        "Their eyesight is specially adapted for hunting underwater.",
        "They nest in tunnels dug into riverbanks.",
        "Many species have vivid blue feathers.",
      ],
    },
    {
      name: "Cassowary",
      latin: "Casuarius casuarius",
      image: img("image/Birds/Cassowary.jpg"),
      blurb:
        "A large flightless bird with a colorful neck and helmet-like casque.",
      status: "Least Concern",
      stats: {
        Lifespan: "40–50 years",
        Weight: "30–60 kg",
        Diet: "Omnivore",
        Habitat: "Tropical Rainforests",
      },
      habitat:
        "Cassowaries inhabit dense rainforests of northern Australia and New Guinea.",
      diet: "They eat fruit, fungi, insects, and small animals.",
      behavior: "Usually solitary, they can run quickly through thick forest.",
      facts: [
        "They are among the tallest birds in the world.",
        "Their powerful legs can deliver dangerous kicks.",
        "They play an important role in dispersing rainforest seeds.",
      ],
    },
    {
      name: "Secretary Bird",
      latin: "Sagittarius serpentarius",
      image: img("image/Birds/Secretary Bird.jpeg"),
      blurb: "A tall African bird of prey famous for hunting snakes on foot.",
      status: "Endangered",
      stats: {
        Lifespan: "10–15 years",
        Weight: "3–5 kg",
        Diet: "Carnivore",
        Habitat: "Grasslands and Savannas",
      },
      habitat:
        "Secretary birds live in open grasslands and savannas across sub-Saharan Africa.",
      diet: "They feed on snakes, rodents, insects, and small birds.",
      behavior:
        "Rather than swooping from the sky, they often hunt by walking and stomping on prey.",
      facts: [
        "They can deliver extremely fast and powerful kicks.",
        "Their long legs help protect them from snake bites.",
        "They build large nests in acacia trees.",
      ],
    },
    {
      name: "Common Ostrich",
      latin: "Struthio camelus",
      image: img("image/Birds/Common Ostrich.jpg"),
      blurb:
        "The world's largest and heaviest living bird, unable to fly but capable of incredible speed.",
      status: "Least Concern",
      stats: {
        Lifespan: "30–40 years",
        Weight: "90–150 kg",
        Diet: "Omnivore",
        Habitat: "Savannas and Deserts",
      },
      habitat:
        "Ostriches inhabit open grasslands and semi-arid regions across Africa.",
      diet: "They eat seeds, grasses, flowers, insects, and small animals.",
      behavior:
        "They rely on powerful legs to escape predators instead of flying.",
      facts: [
        "They can run up to 70 km/h.",
        "Their eyes are larger than their brains.",
        "They lay the largest eggs of any living bird.",
      ],
    },
    {
      name: "Barn Owl",
      latin: "Tyto alba",
      image: img("image/Birds/Barn Owl.jpg"),
      blurb: "A silent nocturnal hunter recognized by its heart-shaped face.",
      status: "Least Concern",
      stats: {
        Lifespan: "4–15 years",
        Weight: "400–700 g",
        Diet: "Carnivore",
        Habitat: "Farmland and Woodlands",
      },
      habitat:
        "Barn owls live in open countryside, grasslands, and agricultural areas on every continent except Antarctica.",
      diet: "They mainly hunt mice, rats, and other small mammals.",
      behavior:
        "They fly almost silently at night using exceptional hearing to locate prey.",
      facts: [
        "Their facial disc helps funnel sound to their ears.",
        "They can hunt in complete darkness.",
        "They often nest in barns, towers, and hollow trees.",
      ],
    },
    {
      name: "Snowy Owl",
      latin: "Bubo scandiacus",
      image: img("image/Birds/Snowy Owl.webp"),
      blurb: "A majestic white owl adapted to the cold Arctic tundra.",
      status: "Vulnerable",
      stats: {
        Lifespan: "10–15 years",
        Weight: "1.5–3 kg",
        Diet: "Carnivore",
        Habitat: "Arctic Tundra",
      },
      habitat:
        "Snowy owls breed across the Arctic tundra and move south during some winters.",
      diet: "They mainly hunt lemmings, rabbits, and other small mammals.",
      behavior: "Unlike many owls, they are often active during the daytime.",
      facts: [
        "Males are usually whiter than females.",
        "They can rotate their heads up to 270 degrees.",
        "They have thick feathers covering even their feet for warmth.",
      ],
    },
    {
      name: "Harpy Eagle",
      latin: "Harpia harpyja",
      image: img("image/Birds/Harpy Eagle.jpeg"),
      blurb: "One of the world's most powerful eagles with enormous talons.",
      status: "Near Threatened",
      stats: {
        Lifespan: "25–35 years",
        Weight: "4–9 kg",
        Diet: "Carnivore",
        Habitat: "Tropical Rainforests",
      },
      habitat:
        "Harpy eagles live in the rainforests of Central and South America.",
      diet: "They hunt monkeys, sloths, and large birds.",
      behavior:
        "They nest high in massive rainforest trees and defend large territories.",
      facts: [
        "Their talons are comparable in size to a grizzly bear's claws.",
        "They are among the strongest birds of prey.",
        "A single nest may be used for many years.",
      ],
    },
    {
      name: "Cockatiel",
      latin: "Nymphicus hollandicus",
      image: img("image/Birds/Cockatiel.jpeg"),
      blurb: "A friendly parrot popular as a household pet.",
      status: "Least Concern",
      stats: {
        Lifespan: "15–25 years",
        Weight: "80–120 g",
        Diet: "Herbivore",
        Habitat: "Woodlands and Grasslands",
      },
      habitat:
        "Native to Australia, cockatiels inhabit open forests and grasslands.",
      diet: "They eat seeds, grasses, fruits, and vegetables.",
      behavior:
        "They are social birds that enjoy whistling and mimicking sounds.",
      facts: [
        "Their crest changes position depending on their mood.",
        "They are among the most popular pet birds.",
        "Wild cockatiels usually travel in flocks.",
      ],
    },
    {
      name: "European Robin",
      latin: "Erithacus rubecula",
      image: img("image/Birds/European Robin.jpg"),
      blurb: "A small songbird recognized by its bright orange-red breast.",
      status: "Least Concern",
      stats: {
        Lifespan: "2–5 years",
        Weight: "16–22 g",
        Diet: "Omnivore",
        Habitat: "Forests and Gardens",
      },
      habitat:
        "European robins are commonly found in woodlands, parks, and gardens across Europe.",
      diet: "They feed on insects, worms, berries, and seeds.",
      behavior:
        "They are highly territorial and often sing throughout the year.",
      facts: [
        "Robins are associated with Christmas traditions in many countries.",
        "Both males and females sing.",
        "They often follow gardeners looking for worms.",
      ],
    },
    {
      name: "Kea",
      latin: "Nestor notabilis",
      image: img("image/Birds/Kea.jpg"),
      blurb: "An intelligent alpine parrot native to New Zealand.",
      status: "Endangered",
      stats: {
        Lifespan: "20–30 years",
        Weight: "800–1,000 g",
        Diet: "Omnivore",
        Habitat: "Mountain Forests",
      },
      habitat:
        "Keas inhabit the mountainous regions of New Zealand's South Island.",
      diet: "They eat fruits, seeds, insects, and occasionally carrion.",
      behavior:
        "Known for curiosity, they often investigate backpacks and vehicles.",
      facts: [
        "Keas are considered one of the smartest bird species.",
        "They enjoy solving puzzles.",
        "They are the world's only alpine parrots.",
      ],
    },
    {
      name: "Shoebill",
      latin: "Balaeniceps rex",
      image: img("image/Birds/Shoebill.jpg"),
      blurb: "A large African bird with an enormous shoe-shaped bill.",
      status: "Vulnerable",
      stats: {
        Lifespan: "35–50 years",
        Weight: "4–7 kg",
        Diet: "Carnivore",
        Habitat: "Swamps and Wetlands",
      },
      habitat:
        "Shoebills inhabit freshwater marshes and swamps in central and eastern Africa.",
      diet: "They feed on fish, frogs, and small reptiles.",
      behavior: "They stand motionless for long periods before striking prey.",
      facts: [
        "Their bill can exceed 20 centimeters in length.",
        "They are usually solitary birds.",
        "They are known for their intense, statue-like stare.",
      ],
    },
    {
      name: "Blue Jay",
      latin: "Cyanocitta cristata",
      image: img("image/Birds/Blue Jay.webp"),
      blurb: "A colorful and intelligent songbird native to North America.",
      status: "Least Concern",
      stats: {
        Lifespan: "7–17 years",
        Weight: "70–100 g",
        Diet: "Omnivore",
        Habitat: "Forests and Suburbs",
      },
      habitat:
        "Blue jays thrive in forests, parks, and residential neighborhoods.",
      diet: "They eat nuts, seeds, insects, and fruits.",
      behavior:
        "They are known for their loud calls and ability to mimic hawks.",
      facts: [
        "Blue feather color comes from light reflection, not blue pigment.",
        "They often store acorns for later use.",
        "They are highly social birds.",
      ],
    },
    {
      name: "Black Swan",
      latin: "Cygnus atratus",
      image: img("image/Birds/Black Swan.jpg"),
      blurb: "An elegant waterbird with striking black plumage and a red bill.",
      status: "Least Concern",
      stats: {
        Lifespan: "20–30 years",
        Weight: "4–9 kg",
        Diet: "Herbivore",
        Habitat: "Lakes and Wetlands",
      },
      habitat:
        "Black swans are native to Australia and inhabit lakes, rivers, and marshes.",
      diet: "They feed mainly on aquatic plants and algae.",
      behavior: "They often travel in pairs or family groups.",
      facts: [
        "They were once thought to be mythical in Europe.",
        "Their wingspan can exceed 2 meters.",
        "They are strong swimmers and capable flyers.",
      ],
    },
    {
      name: "Northern Cardinal",
      latin: "Cardinalis cardinalis",
      image: img("image/Birds/Northern Cardinal.avif"),
      blurb: "A bright red songbird commonly seen in North American gardens.",
      status: "Least Concern",
      stats: {
        Lifespan: "3–15 years",
        Weight: "40–50 g",
        Diet: "Omnivore",
        Habitat: "Woodlands and Gardens",
      },
      habitat:
        "Northern cardinals inhabit forests, shrublands, and suburban areas.",
      diet: "They eat seeds, fruits, and insects.",
      behavior: "Pairs often remain together throughout the year.",
      facts: [
        "Males are brilliant red while females are mostly brownish.",
        "They are frequent visitors to bird feeders.",
        "Their songs can be heard year-round.",
      ],
    },
    {
      name: "Andean Condor",
      latin: "Vultur gryphus",
      image: img("image/Birds/Andean Condor.webp"),
      blurb:
        "One of the world's largest flying birds with an enormous wingspan.",
      status: "Vulnerable",
      stats: {
        Lifespan: "50–70 years",
        Weight: "8–15 kg",
        Diet: "Carnivore",
        Habitat: "Mountains and Cliffs",
      },
      habitat:
        "Andean condors soar above the Andes Mountains and nearby Pacific coasts.",
      diet: "They mainly feed on carrion from large mammals.",
      behavior:
        "They spend hours gliding on air currents with little wing flapping.",
      facts: [
        "Their wingspan can reach over 3 meters.",
        "They are among the longest-living birds.",
        "They play an important ecological role by cleaning up carcasses.",
      ],
    },
  ],
  vanishing: [
    {
      name: "Vaquita",
      latin: "Phocoena sinus",
      image: img("image/extenct/Vaquita.webp"),
      blurb:
        "The world's smallest and most endangered porpoise, with an estimated population now in the single digits.",
      status: "Critically Endangered",
      stats: {
        Remaining: "Roughly 7–10 individuals",
        Weight: "30–55 kg",
        Diet: "Carnivore",
        Habitat: "Gulf of California, Mexico",
      },
      habitat:
        "Vaquitas live nowhere else on Earth except a small corner of Mexico's northern Gulf of California, making them one of the most geographically restricted marine mammals known.",
      diet: "They hunt small fish, squid, and crustaceans near the seafloor, typically alone or in pairs rather than large groups.",
      behavior:
        "Vaquitas are extremely shy and rarely seen, often avoiding boats entirely. Their main threat isn't direct hunting but accidental drowning in illegal gillnets set for the totoaba fish.",
      facts: [
        "Vaquitas were only discovered by science in 1958 — and may go extinct within a few decades of that discovery.",
        "Their population has fallen from around 567 individuals in 1997 to roughly 7–10 today.",
        "Distinctive dark rings around their eyes have earned them the nickname 'panda of the sea.'",
      ],
    },
    {
      name: "Tapanuli Orangutan",
      latin: "Pongo tapanuliensis",
      image: img("image/extenct/Tapanuli Orangutan.jpg"),
      blurb:
        "The rarest great ape species on Earth, confined to a single forest with a population small enough to fit inside a single stadium section.",
      status: "Critically Endangered",
      stats: {
        Remaining: "~800 individuals",
        Weight: "35–90 kg",
        Diet: "Omnivore",
        Habitat: "Batang Toru forest, Sumatra",
      },
      habitat:
        "This species exists in only one place on the planet — the Batang Toru ecosystem in South Tapanuli, Sumatra, Indonesia — and nowhere else.",
      diet: "Like other orangutans, it eats mostly fruit, supplemented with leaves, bark, insects, and occasionally small vertebrates.",
      behavior:
        "Identified as a distinct species only in 2017, the Tapanuli orangutan's tiny, fragmented habitat and slow reproductive rate make it especially vulnerable — modeling suggests the loss of even a few individuals a year could doom the species.",
      facts: [
        "It was the first new great ape species described by science in nearly a century.",
        "Its entire global population lives within an area smaller than many cities.",
        "Road construction and habitat fragmentation are considered the most urgent threats to its survival.",
      ],
    },
    {
      name: "Tyrannosaurus rex",
      latin: "Tyrannosaurus rex",
      image: img("image/extenct/Tyrannosaurus rex.jpg"),
      blurb:
        "One of the largest land predators to ever exist, wiped out along with most dinosaurs in the mass extinction 66 million years ago.",
      status: "Extinct",
      stats: {
        Existed: "~68–66 million years ago",
        Length: "~12 meters",
        Diet: "Carnivore",
        Region: "Western North America",
      },
      habitat:
        "T. rex fossils have been found across what is now western North America, in floodplain and forest environments during the very end of the Cretaceous period.",
      diet: "As an apex predator, T. rex hunted large herbivorous dinosaurs like Triceratops and Edmontosaurus, and likely scavenged carcasses as well, using one of the strongest bite forces ever measured in a land animal.",
      behavior:
        "Fossil evidence suggests T. rex had excellent eyesight and a strong sense of smell. Its extinction came suddenly, alongside roughly 75% of all species on Earth, after an asteroid impact near present-day Mexico.",
      facts: [
        "A T. rex bite could exert over 12,000 pounds of force, capable of crushing bone.",
        "Despite famously tiny arms, each arm could still lift around 180 kg.",
        "T. rex lived closer in time to humans than to the earliest dinosaurs like Stegosaurus.",
      ],
    },
    {
      name: "Woolly Mammoth",
      latin: "Mammuthus primigenius",
      image: img("image/extenct/Woolly Mammoth.jpg"),
      blurb:
        "A massive, shaggy relative of the modern elephant that roamed the Ice Age tundra until the last small population disappeared just a few thousand years ago.",
      status: "Extinct",
      stats: {
        Existed: "Until ~4,000 years ago",
        Weight: "Up to 6,000 kg",
        Diet: "Herbivore",
        Region: "Northern Eurasia & North America",
      },
      habitat:
        "Woolly mammoths lived across the cold steppe-tundra of Ice Age Eurasia and North America, insulated by a thick double coat of fur and a layer of fat up to 9 cm thick.",
      diet: "They grazed mainly on grasses and sedges, using their long curved tusks to sweep snow aside and reach vegetation buried beneath it.",
      behavior:
        "Mammoths likely lived in matriarchal herds much like modern elephants. Most died out around 10,000 years ago as the climate warmed, but a small isolated population survived on Russia's remote Wrangel Island until about 4,000 years ago.",
      facts: [
        "The last mammoths on Wrangel Island were alive at the same time the Great Pyramid of Giza was being built.",
        "Frozen mammoth carcasses preserved in permafrost still contain hair, skin, and stomach contents.",
        "Scientists have extracted enough preserved DNA to seriously study 'de-extinction' possibilities.",
      ],
    },
    {
      name: "Smilodon (Saber-toothed Cat)",
      latin: "Smilodon fatalis",
      image: img("image/extenct/Smilodon (Saber-toothed Cat).jpg"),
      blurb:
        "An iconic Ice Age predator known for its enormous canine teeth, which vanished at the end of the last Ice Age.",
      status: "Extinct",
      stats: {
        Existed: "Until ~10,000 years ago",
        Weight: "160–280 kg",
        Diet: "Carnivore",
        Region: "The Americas",
      },
      habitat:
        "Smilodon lived across North and South America during the Pleistocene epoch, in habitats ranging from open grassland to forest, often near tar seeps like California's La Brea.",
      diet: "It hunted large Ice Age herbivores such as bison and young mammoths, using its huge canine teeth to deliver a precise, fatal bite to the throat rather than for fighting.",
      behavior:
        "Smilodon was heavily built with powerful forelimbs, likely used to wrestle large prey to the ground before delivering the killing bite. It went extinct alongside many other megafauna as the Ice Age ended and large prey became scarce.",
      facts: [
        "Its canine teeth could grow up to 28 cm long, including the root.",
        "Thousands of Smilodon fossils have been recovered from the La Brea Tar Pits in Los Angeles.",
        "Despite the nickname 'saber-toothed tiger,' Smilodon wasn't closely related to modern tigers.",
      ],
    },
    {
      name: "Triceratops",
      latin: "Triceratops horridus",
      image: img("image/extenct/Triceratops.jpg"),
      blurb:
        "A three-horned, heavily armored plant-eating dinosaur, among the last non-bird dinosaurs to exist before the mass extinction.",
      status: "Extinct",
      stats: {
        Existed: "~68–66 million years ago",
        Length: "~9 meters",
        Diet: "Herbivore",
        Region: "Western North America",
      },
      habitat:
        "Triceratops lived in the same floodplain habitats as T. rex at the very end of the Cretaceous period, in what is now the western United States and Canada.",
      diet: "It used its sharp beak and rows of shearing teeth to feed on tough, low-growing plants like ferns and cycads.",
      behavior:
        "Its massive frill and three horns were likely used both for defense against predators like T. rex and in displays or combat with other Triceratops, similar to how modern deer use antlers.",
      facts: [
        "A Triceratops skull alone could grow over 2 meters long — one of the largest skulls of any land animal ever.",
        "Its frill may have helped regulate body temperature in addition to defense and display.",
        "Triceratops fossils are among the most commonly found dinosaur fossils in North America.",
      ],
    },
    {
      name: "Dodo",
      latin: "Raphus cucullatus",
      image: img("image/extenct/Dodo.jpg"),
      blurb:
        "A flightless bird driven to extinction within a century of humans arriving on its isolated island home — now a symbol of human-caused extinction.",
      status: "Extinct",
      stats: {
        Existed: "Until ~1681",
        Weight: "~10–18 kg",
        Diet: "Herbivore",
        Region: "Mauritius",
      },
      habitat:
        "The dodo lived only on the island of Mauritius in the Indian Ocean, with no natural land predators, which is likely why it evolved to lose the ability to fly.",
      diet: "It fed on fallen fruit, seeds, and nuts on the forest floor, using its large hooked beak to break open tough fruit.",
      behavior:
        "Having evolved without predators, dodos showed little fear of the sailors, rats, and pigs introduced when humans settled Mauritius in the 1600s — a major reason for its rapid disappearance.",
      facts: [
        "The dodo went extinct less than 100 years after its first recorded sighting by humans, around 1598.",
        "Its closest living relative is the Nicobar pigeon.",
        "The phrase 'dead as a dodo' comes directly from how completely and quickly the species vanished.",
      ],
    },
    {
      name: "Northern White Rhino",
      latin: "Ceratotherium simum cottoni",
      image: img("image/extenct/Northern White Rhino.avif"),
      blurb:
        "Down to just two living individuals — a mother and daughter, both female — making natural reproduction for this subspecies impossible.",
      status: "Functionally Extinct",
      stats: {
        Remaining: "2 individuals (both female)",
        Weight: "1,700–2,300 kg",
        Diet: "Herbivore",
        Habitat: "Ol Pejeta Conservancy, Kenya",
      },
      habitat:
        "The last two northern white rhinos, named Najin and Fatu, live under 24-hour armed guard at the Ol Pejeta Conservancy in Kenya. The subspecies once roamed grasslands across Central and East Africa.",
      diet: "Like other white rhinos, they graze on grasses using their wide, square lips — well suited to feeding on the open savanna.",
      behavior:
        "With no living males left after the death of the last male, Sudan, in 2018, neither remaining female can reproduce naturally. Scientists are using stored genetic material and in-vitro fertilization with surrogate southern white rhinos in an attempt to save the subspecies.",
      facts: [
        "Najin and Fatu are mother and daughter, the last of their kind anywhere on Earth.",
        "Poaching for rhino horn, driven by demand in traditional medicine markets, is the main reason for their decline.",
        "Scientists have created lab-grown embryos in hopes of one day producing a new generation through a surrogate rhino.",
      ],
    },
    {
      name: "Snow Leopard",
      latin: "Panthera uncia",
      image: img("image/extenct/Snow Leopard.avif"),
      blurb: "A rare mountain cat famous for its thick fur and long tail.",
      status: "Vulnerable",
      stats: {
        Lifespan: "10–18 years",
        Weight: "22–55 kg",
        Diet: "Carnivore",
        Habitat: "Mountain Ranges",
      },
      habitat:
        "Snow leopards inhabit rocky mountains across Central and South Asia.",
      diet: "They hunt wild sheep, goats, and smaller mammals.",
      behavior: "They are solitary and exceptionally agile climbers.",
      facts: [
        "Their tails help with balance and warmth.",
        "They cannot roar like lions.",
        "Their spotted coats provide excellent camouflage.",
      ],
    },
    {
      name: "Passenger Pigeon",
      latin: "Ectopistes migratorius",
      image: img("image/extenct/Passenger Pigeon.png"),
      blurb:
        "Once the most abundant bird in North America, now completely extinct.",
      status: "Extinct",
      stats: {
        Existed: "Until 1914",
        Weight: "260–340 g",
        Diet: "Herbivore",
        Habitat: "Forests",
      },
      habitat:
        "Passenger pigeons once lived in vast forests across North America, traveling in enormous flocks.",
      diet: "They fed mainly on seeds, nuts, berries, and fruits.",
      behavior:
        "They nested in huge colonies and migrated in massive groups that could darken the sky.",
      facts: [
        "The last known passenger pigeon, Martha, died in 1914.",
        "Billions once existed before overhunting caused their extinction.",
        "They could fly at speeds of around 100 km/h.",
      ],
    },
    {
      name: "Tasmanian Tiger (Thylacine)",
      latin: "Thylacinus cynocephalus",
      image: img("image/extenct/Tasmanian Tiger (Thylacine).jpg"),
      blurb:
        "A striped marsupial predator that disappeared in the 20th century.",
      status: "Extinct",
      stats: {
        Existed: "Until 1936",
        Weight: "15–30 kg",
        Diet: "Carnivore",
        Habitat: "Forests and Grasslands",
      },
      habitat:
        "The thylacine was native to Tasmania, living in forests, woodlands, and open plains.",
      diet: "It hunted birds and small mammals.",
      behavior:
        "Mostly nocturnal and solitary, it relied on stealth to catch prey.",
      facts: [
        "It was not a true tiger despite its stripes.",
        "The last captive thylacine died in 1936.",
        "It is also known as the Tasmanian wolf.",
      ],
    },
    {
      name: "Javan Rhino",
      latin: "Rhinoceros sondaicus",
      image: img("image/extenct/Javan Rhino.jpg"),
      blurb:
        "One of the rarest large mammals on Earth with only a tiny surviving population.",
      status: "Critically Endangered",
      stats: {
        Remaining: "~80 individuals",
        Weight: "900–2300 kg",
        Diet: "Herbivore",
        Habitat: "Tropical Forests",
      },
      habitat:
        "Javan rhinos survive only in a protected national park in Indonesia.",
      diet: "They browse leaves, shoots, and small branches.",
      behavior: "They are shy, solitary animals that avoid human contact.",
      facts: [
        "No Javan rhinos live in captivity.",
        "Habitat loss and poaching nearly caused their extinction.",
        "They are among the rarest rhino species in the world.",
      ],
    },
    {
      name: "Saola",
      latin: "Pseudoryx nghetinhensis",
      image: img("image/extenct/Saola.jpg"),
      blurb:
        "An elusive forest-dwelling mammal often called the 'Asian unicorn.'",
      status: "Critically Endangered",
      stats: {
        Lifespan: "Unknown",
        Weight: "80–100 kg",
        Diet: "Herbivore",
        Habitat: "Mountain Forests",
      },
      habitat:
        "Saolas are found in remote forests along the border of Vietnam and Laos.",
      diet: "They feed on leaves, shrubs, and young plants.",
      behavior:
        "Very little is known because they are rarely seen in the wild.",
      facts: [
        "The species was only discovered by scientists in 1992.",
        "No confirmed saola is kept in captivity.",
        "Habitat destruction is a major threat to its survival.",
      ],
    },
    {
      name: "Yangtze Giant Softshell Turtle",
      latin: "Rafetus swinhoei",
      image: img("image/extenct/Yangtze Giant Softshell Turtle.avif"),
      blurb:
        "One of the world's rarest turtles, with only a handful believed to remain.",
      status: "Critically Endangered",
      stats: {
        Remaining: "Very few individuals",
        Weight: "70–100 kg",
        Diet: "Omnivore",
        Habitat: "Rivers and Lakes",
      },
      habitat: "It inhabits freshwater lakes and rivers in China and Vietnam.",
      diet: "It eats fish, crustaceans, plants, and aquatic animals.",
      behavior:
        "These turtles spend much of their time underwater and surface to breathe.",
      facts: [
        "It is one of the largest freshwater turtles in the world.",
        "Conservation breeding is extremely challenging.",
        "Its future depends on protecting the remaining individuals.",
      ],
    },
  ],
};

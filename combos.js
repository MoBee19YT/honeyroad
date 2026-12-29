/* Every hive combo. One a line: name | bonuses | first-time reward | mutation (number in MUTS) | bees
   A bee is: name, columns right, cells up from the first bee. A * means it has to be gifted. */
const MUTS = ["", "Gather Amount", "Ability Rate", "Convert Amount", "Critical Chance", "Attack", "Movespeed", "Energy", "Instant Conversion"];
const COMBOS = `
Battle Momentum|Haste grants +2% Bee Attack Speed per stack|5 Stinger|0|Hasty 0 0,Ninja 0 1,Lion 0 2
Jugglers|+1 Lob Bounce;Fetch lobs Buzz Bomb|1 Atomic Treat|0|Bomber 0 0,Puppy 0 1,Bomber 0 2
Detonation Team|+1 Max Bomb Combo Stacks|5 Micro-Converter|0|Commander 0 0,Demo 1 -0.5,Bomber 1 0.5
Honey Fountain|Honey Marks lob Honey Gift when first activated|3 Oil|0|Carpenter 0 0,Stubborn 1 0.5,Honey 1 1.5
Colors Of The World Unite|Red and Blue Pulse each lob a Colorless Pulse;+25% Pulse Pollen;+25% Instant Pulse Conversion|1 Super Smoothie|0|Crimson 0 0,Demo 1 -0.5,Lion 1 0.5,Cobalt 2 0
Mythic Trio|+5% Mythic Bee Pollen|1 Super Smoothie|0|Tadpole 0 0,Vector 1 -0.5,Spicy 2 0
Snowball Fighters|+20% chance for Blue Bomb to lob Blue Bomb|3 Blue Extract|0|Bumble 0 0,Frosty 1 0.5,Ninja 2 0
Molotovers|+20% chance for Red Bomb to lob Red Bomb|1 Loaded Dice|0|Rascal 0 0,Demo 1 -0.5,Demon 2 0
Limit Breakers|+1 Max Color Boost Stacks|1 Glitter|0|Diamond 0 0,Windy 0 1,Shy 1 0.5
Locked In|+1 Max Focus Stacks|1 Tropical Drink|0|Looker 0 0,Photon 1 0.5,Precise 2 1
Flow State|+10% Focus Duration|1 Purple Potion|7|Music* 0 0,Commander* 1 -0.5,Looker* 2 -1
Cat Nap|+25% Tabby Bee Pollen;Tabby Love lobs 2 Inspires|1 Night Bell|0|Stubborn* 0 0,Exhausted* 0 1,Tabby* 1 1.5
Malice|+25% Unique Instant Bomb Conversion|10 Stinger|0|Demon 0 0,Vicious 0 1,Demon 1 -0.5
Rare Squad|+20% Rare Bee Pollen|1 Star Jelly|0|Brave 0 0,Cool 1 0.5,Stubborn 2 0,Rad 3 0.5,Looker 4 0
Epic Squad|+20% Epic Bee Pollen|1 Star Jelly|0|Bubble 0 0,Riley 1 0.5,Honey 2 0,Bucko 3 0.5,Fire 4 0
Legendary Squad|+20% Legendary Bee Pollen|1 Star Jelly|0|Music 0 0,Lion 1 0.5,Baby 2 0,Ninja 3 0.5,Carpenter 4 0
Basic Squad|+20% Basic Bee Pollen|1 Star Jelly|0|Basic 0 0,Basic 1 0.5,Basic 2 0,Basic 3 0.5,Basic 4 0
Gummy Force|+5% Honey Per Goo;Bombs lob Globs|3 Glue|0|Commander* 0 0,Precise* 0 1,Bomber* 1 -0.5,Gummy* 1 1.5
The Radicals|+1 Max Red Boost Stacks|3 Red Extract|0|Rad 0 0,Rad 0 1,Rad 0 2,Riley 1 1.5
The Non-Chalanters|+1 Max Blue Boost Stacks|3 Blue Extract|0|Bucko 0 0,Cool 1 -0.5,Cool 1 0.5,Cool 1 1.5
Hot Potato|Popping Fuzz Bombs lob Inferno (up to 10 Fire Bees summoned by this at a time)|3 Red Extract|0|Demon* 0 0,Fire* 0 1,Fuzzy* 1 -0.5,Demon* 1 0.5
Ray Of Light|Beamstorm fully Pollinates hit flowers|2 Glue|0|Fuzzy 0 0,Photon* 0 1,Fuzzy 0 2
The Observed|+10% Critical Power|2 Oil|0|Basic 0 0,Looker 0 1,Looker 1 0.5
The Defenders|+2 Rare Bee Attack|5 Stinger|0|Brave 0 0,Basic 1 -0.5,Brave 1 0.5
Peekaboo|Baby Love lobs Buzz Bomb|5 Field Dice|0|Shocked 0 0,Baby 1 -0.5,Looker 2 -1
Traffic Jam|+1 Max Rage Stacks|50 Strawberry|0|Rage 0 0,Stubborn 1 -0.5,Stubborn 1 0.5
Hot Air Balloon|Balloons over Flames lob 1 Buzz Bomb every 5 seconds;x1.2 Hive Balloon Convert Rate|3 Red Balloon|0|Demon* 0 0,Fire* 0 1,Buoyant 1 1.5,Fire* 2 1
The Infants|+10% Baby Love Duration|1 Star Jelly|0|Puppy* 0 0,Tadpole* 0 1,Baby* 0 2
The Synthesizers|+20% Melody Duration|5 Micro-Converter|0|Digital 0 0,Music 1 -1.5,Music 1 -0.5,Cool 2 -2
Triangle Trap|Enemies caught in a Triangulate are Impaled|10 Stinger|0|Vector 0 0,Vicious 1 0.5,Vector 1 1.5,Vector 2 0
Pyronado|Flames hit by Tornado lob Red Bombs|1 Atomic Treat|0|Demon 0 0,Windy 1 0.5,Fire 1 1.5,Spicy 2 0
Explosively Cool|+10% chance for Blue Boost to lob Buzz Bomb|2 Blue Extract|0|Cool 0 0,Bomber 1 -0.5,Cool 2 0
Call of The Pride|Scratch causes every Lion Bee to lob a Buzz Bomb+|3 Smooth Dice|0|Lion 0 0,Tabby 1 0.5,Lion 2 1
Tis The Season|Festive Gift lobs Snowflakes (during Beesmas Only)|10 Snowflake|0|Frosty* 0 0,Frosty* 1 -0.5,Festive* 1 0.5,Frosty* 2 0
Wish Upon A Star|Melody has a 25% chance to spawn a Shooting Star|1 Glitter|0|Music* 0 0,Music* 0 1,Music* 1 -0.5
Timmy's Wish|Lion Bees have a 10% chance to spawn a Shooting Star when gathering|1 Star Jelly|0|Lion* 0 0,Lion* 1 0.5,Lion* 1 1.5
Wishful Wealth|Honey Gifts spawns a Shooting Star|50 Honeysuckle|0|Honey* 0 0,Honey* 1 0.5,Honey* 2 1
Fervent Wish|+10% Dark Flame Pollen;Dark Flames have a 5% chance to summon a Shooting Star when spawned|1 Caustic Wax|2|Fire* 0 0,Spicy* 0 1,Diamond* 1 -0.5,Spicy* 2 0
Floating Wish|+10% Capacity;Hitting a Balloon with a Tidal Wave spawns a Shooting Star|1 Black Balloon|2|Tadpole* 0 0,Buoyant* 0 2,Bumble* 1 0.5,Shocked* 1 1.5
Leader's Wish|x1.2 Tool Pollen;Every 40th Collector Swing spawns a Shooting Star|3 Glue|0|Carpenter* 0 0,Bucko* 0 1,Commander* 1 1.5,Lion* 2 0,Riley* 2 1
Chubby Cheeks|+25% Capacity|3 Blue Extract|0|Bumble* 0 0,Bumble* 1 -0.5,Bumble* 2 0
Mischief Maker|+1 Lob Bounce;Defeating an enemy on a field lobs a Red Bomb|1 Red Balloon|0|Rascal 0 0,Rascal 0 1,Rascal 1 0.5
Swift Scooper|+10% Collector Speed|3 Oil|0|Hasty 0 0,Hasty 1 -1.5,Hasty 1 -0.5
Crater Conversion|+50% Unique Instant Buzz Bomb Conversion|5 Enzymes|0|Exhausted 0 0,Demo 1 0.5,Exhausted 2 0,Demo 3 0.5
Myth-O-Logy|x1.1 Capacity;Mythic Bees have a 5% chance to lob copies of their ability when spawning an Ability Token|1 Super Smoothie|0|Precise 0 0,Tadpole 0 1,Fuzzy 1 -0.5,Vector 1 1.5,Buoyant 2 0,Spicy 2 1
Traitor|Bubbles have a 10% chance to lob Red Bomb|3 Hard Wax|0|Demon 0 0,Riley 1 -0.5,Bubble 2 -1
Cayennester|x1.1 Red Field Capacity|3 Red Balloon|0|Spicy 0 0,Bumble 0 1,Spicy 0 2
Tough Crowd|Focus has a 20% chance to lob Rage|5 Stinger|0|Looker 0 0,Commander 1 0.5,Rage 2 1
Microboosters|+5% Pollen|3 Field Dice|0|Cool 0 0,Basic 1 -0.5,Rad 2 0
Bumble Buddies|+10% Capacity|3 Pink Balloon|0|Bumble 0 0,Basic 1 0.5,Bumble 2 0
Sillies|+25% Capacity|5 Jelly Beans|0|Rascal 0 0,Basic 1 0.5,Bumble 2 0,Bubble 2 1
TNT Time|+20% Bomb Pollen|3 Oil|0|Bomber 0 0,Bomber 1 -1.5,Demo 1 -0.5
Red Handed|+20% Red Field Capacity|3 Red Extract|0|Bumble 0 0,Shy 0 1,Shy 1 0.5
Big Jug|+20% White Field Capacity|1 Tropical Drink|0|Carpenter 0 0,Bumble 1 0.5,Bomber 2 1
Flower Power|Blooms may summon a Shooting Star. Chance increases with Bloom level.|3 Bloom Shaker|0|Shy* 0 0,Fuzzy* 0 1,Baby* 1 0.5,Fuzzy* 2 0,Shy* 2 1
Teddy Toss|Bear Morph lobs Inspire|10 Jelly Beans|0|Shy* 0 0,Exhausted* 1 -0.5,Bear* 1 0.5,Baby* 2 0
Furry Frenzy|+20% chance for Buzz Bomb to lob Buzz Bomb|1 Bloom Shaker|0|Fuzzy 0 0,Bear 1 0.5,Lion 2 0
Frisbee Team|+20% chance for Blue Boost to lob Buzz Bomb|1 Atomic Treat|0|Bucko 0 0,Commander 1 0.5,Puppy 2 0
Big Snowman|+20% Blue Field Capacity|3 Soft Wax|0|Looker 0 0,Frosty 1 -0.5,Frosty 1 0.5
Hateful Heart|+20% Red Field Capacity|5 Micro-Converter|0|Bumble 0 0,Demon 1 -0.5,Demon 1 0.5
Secret Assault|Ninja Bees have a 50% chance to lob Blue Bomb when gathering|5 Stinger|0|Ninja 0 0,Ninja 0 1,Ninja 1 1.5
Unbelievable Bloat|+20% Capacity|3 Pink Balloon|0|Shocked 0 0,Bumble 1 -0.5,Bumble 1 0.5,Shocked 2 0
Sensei's Speed|+100% Brave Bee Attack Speed;+25% Brave Bee Movespeed;+2 Brave Bee Attack|5 Stinger|0|Brave 0 0,Ninja 1 0.5,Brave 2 0
Unexpected Surprise|+20% Capacity;Bombs have a 0.5% chance to lob Inspire|1 White Balloon|4|Shy* 0 0,Buoyant 1 -0.5,Shocked* 2 0
Inciner-Hate|+20% Unique Instant Conversion|5 Micro-Converter|0|Demon 0 0,Demon 0 1,Photon 0 2
Soda Sippers|+5% Refreshing Nectar|1 Refreshing Vial|3|Bubble 0 0,Stubborn 0 1,Fuzzy 1 -0.5
Pre-Workout|+5% Invigorating Nectar|1 Invigorating Vial|5|Fuzzy 0 0,Rage 1 0.5,Lion 1 1.5
Meal Replacement|+5% Satisfying Nectar|1 Satisfying Vial|3|Rad 0 0,Honey 0 1,Fuzzy 1 1.5
Brilliant Blend|+5% Motivating Nectar|1 Motivating Vial|2|Fuzzy 0 0,Commander 1 -1.5,Diamond 1 -0.5
Sleepy-Time Tea|+5% Comforting Nectar|1 Night Bell|3|Baby 0 0,Exhausted 1 -1.5,Fuzzy 1 -0.5
Nectar Of The Gods|+5% Nectar|1 Nectar Shower Vial|3|Shy* 0 0,Fuzzy* 1 0.5,Shy* 2 0
King Of Fighters|+1 Bee Attack|10 Stinger|5|Brave* 0 0,Rage* 0 1,Lion* 0 2
Red Team Go!|+15% Red Pollen|3 Blue Extract|0|Rad 0 0,Rascal 1 -0.5,Riley 2 0
Blue Team Go!|+15% Blue Pollen|3 Blue Extract|0|Bucko 0 0,Bumble 1 0.5,Cool 2 0
The Undyed|+10% White Pollen|5 Gumdrops|0|Hasty 0 0,Brave 1 -0.5,Bomber 2 0
The Handsome|Honey Gift has a 75% chance to lob Honey Gift|25 Honeysuckle|0|Honey 0 0,Honey 1 -0.5,Honey 2 -1
Red Riches|+10% Red Pollen;+10% Honey From Tokens;Honey Gift lobs Red Boost|3 Red Balloon|3|Diamond 0 0,Diamond 1 0.5,Riley 2 1
Crystal Snowballs|+10% Convert Rate;+10% Blue Pollen;Honey Gift lobs Blue Bomb+|1 Glitter|3|Diamond 0 0,Diamond 0 1,Frosty 1 0.5
Winds Of Wealth|Honey Gift lobs White Boost|1 Glitter|0|Honey* 0 0,Windy* 0 1,Diamond* 0 2
Hot Shot|+5% Critical Power;+15% Unique Instant Red Conversion|3 Red Extract|0|Demon 0 0,Crimson 1 0.5,Precise 2 1
Stuck In Our Ways|Pollen Marks lob Buzz Bomb+ when first activated|1 Glue|0|Stubborn 0 0,Demo 1 -0.5,Stubborn 2 -1
Popular Pupil|+20% Instant Blue Bomb Conversion|3 Blue Extract|0|Cool 0 0,Cool 1 0.5,Cobalt 2 1
My Mixtape|Melody has a 5% chance to lob Inferno|3 Red Balloon|0|Spicy 0 0,Fire 0 1,Music 1 -0.5
Chain Of Stars|Inspire has a 25% chance to spawn a Shooting Star|1 Star Jelly|0|Diamond* 0 0,Basic* 1 0.5,Photon* 2 0,Rad* 3 0.5
Happy Cat|Scratch Pollinates flowers;Scratch lobs Inspire|1 Atomic Treat|0|Tabby* 0 0,Rascal* 1 -0.5,Fuzzy* 1 0.5
Emboldening Song|Melody grants +25% Capacity|5 Whirligig|0|Buoyant 0 0,Bumble 0 1,Music 1 -0.5
Normies|+10% Pollen;+10% Capacity|5 Field Dice|0|Hasty 0 0,Stubborn 0 1,Bomber 0 2,Bumble 0 3,Brave 0 4
Forest Fire|Bear Morphs grant +25% Unique Instant Conversion;Bear Morph grants +25% Flame Pollen|3 Hard Wax|0|Demon 0 0,Bear 1 0.5,Fire 2 0
Hyper Pop|Melody grants +20% Bubble Pollen;Melody spawns 2 Bubbles on the field|5 Pink Balloon|7|Tadpole* 0 0,Stubborn* 0 1,Music* 1 -0.5
Melting Malice|+20% Unique Instant Conversion|3 Hard Wax|0|Demon* 0 0,Demon* 1 -0.5,Demon* 2 0
Red Buds|Blooms lob Red Boost|1 Bloom Shaker|0|Riley 0 0,Rad 0 1,Shy 0 2
Blue Buds|Blooms lob Blue Bomb+|1 Bloom Shaker|0|Bucko 0 0,Bumble 0 1,Shy 0 2
Buzz Buds|Blooms lob Buzz Bomb+|1 Bloom Shaker|0|Shy 0 0,Shocked 1 -1.5,Demo 1 -0.5
Sip Of Life|+5% Honey Per Goo;Bees have a 10% chance to lob Inspire when sipping from Planters|1 Ticket Planter|1|Shy* 0 0,Gummy* 1 -0.5,Shy* 2 0
The Three Kings|+10% Pollen;+10% Capacity|100 Pineapple|0|Lion 0 0,Lion 0 1,Lion 1 0.5
Safari|+10% Pollen|5 Field Dice|0|Hasty 0 0,Looker 1 -0.5,Shocked 2 0,Lion 3 -0.5
Little Legion|+1 Bee Attack|5 Stinger|0|Stubborn 0 0,Brave 1 0.5,Hasty 1 1.5,Bomber 2 0
Epic Winners|Epic Bees have a 5% chance to lob Inspire when gathering|1 Star Jelly|0|Frosty* 0 0,Commander* 1 0.5,Honey* 2 0,Exhausted* 3 0.5,Rage* 4 0
Prairie Dogs|Fetch lobs Focus|1 Atomic Treat|0|Looker 0 0,Commander 0 1,Puppy 0 2
Tri-Top Triad|Triangulates spawn a Shooting Star for every Red or Blue Boost they collect|1 Purple Potion|0|Bucko* 0 0,Vector* 1 0.5,Riley* 2 0
Courage|+4 Brave Bee Attack|5 Stinger|0|Brave 0 0,Brave 1 -0.5,Brave 1 0.5,Brave 2 0
Lucky Stars|+10% Loot Luck|1 Star Jelly|0|Diamond* 0 0,Festive* 1 -0.5,Baby* 1 0.5,Honey* 2 0
Rock Star|Melody grants +25% Super-Crit Power;Melody has a 50% chance to spawn a Shooting Star|1 Star Jelly|4|Buoyant* 0 0,Spicy* 0 1,Vector* 0 2,Music* 1 -0.5,Music* 1 0.5
Baby Hate|Baby Love grants +25% Unique Instant Conversion|5 Stinger|3|Demon 0 0,Baby 1 -0.5,Demon 1 0.5
Melting Point|+20% Unique Instant Conversion|5 Soft Wax|3|Frosty 0 0,Honey 1 -0.5,Demon 2 -1
Evapor-Hate|Blue Boost grants +5% Unique Instant Conversion per Stack|5 Micro-Converter|0|Cool 0 0,Demon 1 0.5,Bucko 2 1
Fusion Bomb|+20% Unique Instant Bomb Conversion;+20% Bomb Pollen|1 Swirled Wax|0|Bubble 0 0,Bomber 1 0.5,Fire 2 0
Lickity Split|+25% Unique Instant Bomb Conversion;Frogs lob Buzz Bomb+ when they lick a Balloon|1 Black Balloon|0|Bomber 0 0,Tadpole 1 -0.5,Demo 2 -1,Buoyant 3 -1.5
Demo Derby|Haste lobs Buzz Bomb|5 Field Dice|0|Demo 0 0,Hasty 1 -1.5,Demo 1 -0.5,Hasty 1 0.5
Distraction|Focus lobs Buzz Bomb|5 Field Dice|0|Demo 0 0,Demo 0 1,Looker 0 2,Looker 1 0.5
Brave Bomber|Brave Bee lobs Buzz Bomb+ when Gathering|5 Field Dice|0|Brave 0 0,Demo 0 1,Demo 1 0.5,Brave 1 1.5
Buzzble Buddies|Bubbles have a 5% chance to lob Buzz Bomb+|5 Field Dice|0|Demo 0 0,Bubble 0 1,Bubble 1 -0.5,Demo 1 0.5
Red Faction|+1 Max Red Boost Stacks|5 Red Extract|0|Precise* 0 0,Riley* 0 1,Rad* 1 1.5
Static Fur|+25% Bee Gather Pollen;+25% Instant Bee Gather Conversion|3 Glue|1|Lion 0 0,Fuzzy 1 0.5,Basic 2 1
Quick Converters|x1.1 Convert Rate|5 Enzymes|3|Brave 0 0,Diamond 0 1,Honey 0 2
Bloat Buddies|+20% Capacity|3 Blue Extract|0|Shocked 0 0,Bumble 1 0.5,Bubble 2 1
Viscous Bee|+1 Blue Bee Attack;Honey Mark lobs Blue Bomb+|10 Stinger|5|Honey 0 0,Vicious 1 -0.5,Honey 2 -1
Money Mark|Pollen Marks lob Honey Gift when first activated|10 Honeysuckle|0|Honey 0 0,Stubborn 0 1,Honey 0 2
Detonation Marks|Marks lob Buzz Bomb when first activated|5 Micro-Converter|0|Demo 0 0,Honey 0 1,Bomber 1 0.5,Carpenter 1 1.5
The Diligent|+50% Unique Instant Bee Gather Conversion|5 Micro-Converter|1|Fuzzy 0 0,Demon 0 1,Vector 0 2
Getting Revenge|+15% White Pollen;+15% Red Pollen;+5% Unique Instant Conversion;-30% Blue Pollen|10 Stinger|0|Precise 0 0,Vector 0 1,Bucko 1 0.5
Chain Of Command|Token Links lob Buzz Bomb|1 Tropical Drink|0|Commander* 0 0,Shocked* 1 -0.5,Commander* 2 -1
Anger Unmanagement|Rage grants +10% Critical Power per stack|5 Stinger|5|Rage 0 0,Looker 0 1,Rage 0 2
The Furious|Rage grants +1% Super Crit Chance per stack|3 Hard Wax|4|Precise* 0 0,Rage* 1 -0.5,Rage* 1 0.5
Candlestack|Bomb Combo grants +10% Flame Pollen per stack|1 Red Balloon|0|Fire 0 0,Fire 0 1,Fire 0 2
Better Off Alone|+5% Pollen;+5% Red Pollen;+5% White Pollen;+5% Blue Pollen;+5% Capacity;+5% Convert Rate;+5% Convert Rate At Hive;+5% Honey At Hive;+5% Honey From Tokens;+5% Unique Instant Conversion|1 Star Jelly|0|Diamond* 0 0,Lion* 1 -0.5,Demon* 2 0
Imploders|+10% Bomb Pollen;+10% Bubble Pollen|5 Field Dice|0|Bubble 0 0,Hasty 1 -0.5,Commander 1 0.5
Tri-Toss|+10% White Pollen;Buzz Bombs collected with Triangulate lob Buzz Bomb+|1 Loaded Dice|0|Demo 0 0,Vector 0 1,Commander 1 0.5
Goo Unit|+5% Honey Per Goo;+5% Honey From Tokens|25 Gumdrops|0|Honey 0 0,Brave 1 0.5,Gummy 2 1
Bounce Brigade|+2 Lob Bounces;+20% Lob Pollen|5 Jelly Beans|0|Buoyant 0 0,Demo 0 1,Bomber 1 -0.5,Precise 1 0.5
Boundary Bouncers|+1 Lob Field Boundary Bounce;+20% Lob Pollen|5 Jelly Beans|0|Rascal 0 0,Carpenter 1 -0.5,Exhausted 2 -1
The Pluckers|+10% Bubble Pollen;Catching a Bloom Petal spawns a Bubble on the field|5 Pink Balloon|0|Shy* 0 0,Tadpole 1 -1.5,Tadpole 1 -0.5,Stubborn* 2 -2
Super Rangers|Photon Bee learns Colorless Pulse;Colorless Pulse lobs Red and Blue Pulse;+25% Instant Pulse Conversion|1 Super Smoothie|0|Crimson* 0 0,Photon* 1 -0.5,Cobalt* 2 0
Big Brothers|+10% Pollen;+10% Bee Attack|5 Stinger|0|Ninja* 0 0,Baby* 1 -0.5,Brave* 2 -1
Feel The Force|+25% Bomb Pollen;+25% Unique Instant Bomb Conversion|5 Micro-Converter|1|Lion 0 0,Bomber 1 0.5,Ninja 1 1.5
The Kindlers|Catching a Bloom Petal has a 50% chance to spawn a Flame on the field|3 Red Balloon|1|Shy* 0 0,Carpenter* 1 -1.5,Fire* 1 -0.5
Rest Azured|+10% Blue Pollen;+10% Blue Bomb Pollen;+10% Bee Energy|1 Night Bell|1|Ninja 0 0,Diamond 0 1,Exhausted 0 2
Spelunky Pup|Puppy Love lobs Treats|1 Atomic Treat|0|Honey 0 0,Puppy 1 0.5,Rascal 2 0
Petals in the Wind|Blooms have a 5%-75% chance to lob White Boost. Chance increases with Bloom Level.|1 Bloom Shaker|0|Fuzzy* 0 0,Shy* 0 1,Windy* 1 1.5
Natural Disaster|Tornado lobs Buzz Bombs+|5 Stinger|0|Demo 0 0,Demon 1 0.5,Windy 1 1.5
Brilliant Bombs|+10% Blue Pollen;+10% Bomb Pollen;Honey Gift lobs Buzz Bomb+|1 Glitter|0|Demo* 0 0,Bucko* 1 -0.5,Diamond* 1 0.5
Flames of Fury|+10% Flame Pollen;Inferno lobs Rage;Rage grants +10% Flame Pollen per stack|3 Red Balloon|4|Spicy* 0 0,Rage* 1 0.5,Spicy* 2 0
Bet It All On Boosts|+3 Max Color Boost Stacks;x0.5 Color Boost duration|1 Atomic Treat|2|Riley* 0 0,Hasty* 1 0.5,Honey* 1 1.5,Bucko* 2 0
Fleeting Focus|+2 Max Focus Stacks;x0.5 Focus Duration|5 Whirligig|2|Baby 0 0,Looker 1 0.5,Hasty 1 1.5
The Sprinters|+2 Max Haste Stacks;x0.5 Haste Duration|5 Whirligig|2|Shy 0 0,Ninja 0 1,Hasty 1 1.5
Tenuous Collaboration|Color Boosts grant +1% Pollen per stack;x0.75 Color Boost Duration|1 Purple Potion|0|Bucko 0 0,Cool 1 -0.5,Rad 1 0.5,Riley 2 0
Boosted Bombs|+10% Bomb Pollen;Buzz Bombs have a 25-75% chance to lob Red or Blue Boost at random. Chance scales with bee lvl.|3 Smooth Dice|2|Bucko 0 0,Demo 1 -0.5,Riley 2 0
Balloon Barrage|+10% Bomb Pollen;+10% Lob Pollen;Hitting a Balloon with a Tidal Wave always lobs a Buzz Bomb+|5 Whirligig|1|Bomber 0 0,Buoyant 1 0.5,Exhausted 2 1
Epic Jugglers|+10% Lob Pollen;+10% Unique Lob Instant Conversion;+100% Epic Bee Ability Rate;Epic Bees lob Abilities instead of making Ability Tokens|1 Loaded Dice|2|Shocked 0 0,Frosty 0 1,Exhausted 0 2,Commander 0 3
Gotta Go Fast|+1% Bee Movespeed;+5% Bee Attack Speed|3 Oil|6|Hasty 0 0,Ninja 1 0.5,Lion 2 1
Blitzkrieg Pop|Haste lobs Buzz Bomb;Haste spawns a Bubble on the Field|1 Black Balloon|6|Demo 0 0,Precise 0 1,Tadpole 1 -0.5,Ninja 1 0.5,Hasty 2 0
Fast Fetchers|+50% Lob Pollen;+25% Lob Speed|3 Oil|6|Hasty 0 0,Puppy 1 -0.5,Demo 2 -1
Tiny Dancers|+50% Lob Pollen;-40% Lob Size|1 Tropical Drink|1|Precise 0 0,Baby 1 -0.5,Bomber 2 -1
Rascal Traps|+1 Lob Field Boundary Bounce;+10% Red Bomb Pollen;Blooms lob Red Bomb|1 Bloom Shaker|0|Rascal 0 0,Shy 0 1,Basic 1 0.5
Bluems|Blooms lob Blue Boost|1 Bloom Shaker|0|Basic 0 0,Cool 1 -0.5,Shy 1 0.5
Honey Buds|+10% Honey From Tokens;Blooms lob Honey Gift|3 Enzymes|0|Shy 0 0,Stubborn 1 -1.5,Honey 1 -0.5
Duping Dippers|Bees lob one of their abilities when sipping from a Planter|1 Caustic Wax|2|Digital 0 0,Basic 1 -0.5,Shy 1 0.5
Cosmic Coconuts|Catching a Coconut has a 50% chance to spawn a Shooting Star|10 Coconut|0|Looker* 0 0,Fuzzy* 0 1,Carpenter* 0 2
Lobbing Links|Token Link lobs Buzz Bomb|5 Whirligig|0|Rage 0 0,Exhausted 1 -1.5,Music 1 -0.5,Shocked 2 0
Blunter Gatherers|+10% Blue Pollen;+10% Bee Gather Pollen;+5% Blue Bee Attack|3 Blue Extract|1|Cool 0 0,Fuzzy 1 0.5,Bubble 2 1
Hive Hustle|x1.2 Convert Rate at Hive|3 Enzymes|3|Honey 0 0,Festive 1 -0.5,Basic 1 0.5
Loose Tooth|+1 Lion Bee Attack;Lion Bee has a tiny chance to lob a Stinger when attacking (increases with bee lvl)|10 Stinger|4|Shocked 0 0,Lion 1 -0.5,Lion 1 0.5
Extra Oomphers|+25% Bomb Pollen|2 Hard Wax|0|Ninja* 0 0,Rascal* 0 1,Frosty* 1 0.5
Liquid Gold|+1 Lob Field Boundary Bounce;Golden Bubbles lob Honey Gift|2 Oil|0|Diamond* 0 0,Tadpole* 1 0.5,Honey* 1 1.5
Leafy Landmines|Leaves lob Buzz Bomb+|3 Jelly Beans|0|Bomber 0 0,Looker 0 1,Rascal 1 0.5
Blue Barrage|+10% Bomb Pollen;+10% Blue Bomb Pollen;Balloons lobs Blue Bomb when hit by a Lob|3 Blue Extract|1|Buoyant 0 0,Demo 0 1,Buoyant 0 2
Instant Gratification|+10% White Pollen;+10% Unique Instant Conversion;+10% Honey From Instant Conversion|1 Caustic Wax|8|Honey* 0 0,Vector* 1 -0.5,Precise* 1 0.5,Demon* 2 0
Pentamarks|+5% Mark Ability Pollen;Catching 5 or more Marks in a Triangulate spawns a Shooting Star|1 Loaded Dice|1|Vector* 0 0,Stubborn* 0 1,Basic* 1 0.5,Hasty* 2 0,Vector* 2 1
Frog's Farewell|+10% Bubble Pollen;+10% Bomb Pollen;Frogs lob Blue Bomb+ when they despawn;Gifted Frogs have a 5% chance to lob Inspire when they despawn|1 Swirled Wax|1|Tadpole 0 0,Tadpole 0 1,Tadpole 1 0.5,Bomber 1 1.5
Greyscale|+10% White Pollen;+10% White Field Capacity;+10% Bomb Pollen|1 Tropical Drink|0|Brave 0 0,Vector 1 -0.5,Shy 2 -1
Bullies|x1.2 Bomb Pollen;+10% Unique Instant Conversion;+10% Bee Attack;-25% Baby Love Duration|5 Stinger|5|Rascal 0 0,Baby 1 0.5,Rascal 2 0
Yellow Magic Orchestra|Melody grants +25% Honey From Tokens;Melody has a 25% chance to lob Honey Gift|3 Enzymes|0|Hasty 0 0,Honey 0 1,Music 1 -0.5
Walk On The Wild Side|x1.2 Capacity;Haste grants x1.05 Pollen per Stack;x0.5 Haste Duration|1 Caustic Wax|0|Vicious* 0 0,Lion* 0 1,Spicy* 0 2,Music* 1 -0.5,Ninja* 1 0.5
Forever Young|Gifted Basic Bees with Ability Rate Mutations lob Inspire when gathering;x0.75 Pollen;x0.75 Inspire Duration;x0.75 Lob Size|1 Swirled Wax|2|Basic* 0 0,Baby* 1 -0.5,Basic* 1 0.5,Diamond* 1 1.5,Basic* 2 0
Boom, Boom, Boom, Boom!!|+10% Bomb Pollen;+10% Unique Instant Bomb Conversion;Bombs lob small copies of themselves|1 Black Balloon|0|Commander* 0 0,Buoyant 1 0.5,Bomber* 2 1,Demo* 3 1.5
Puddle Buddies|+10% Blue Field Capacity;+10% Blue Pollen|3 Blue Extract|0|Bumble 0 0,Bubble 1 -0.5,Tadpole 2 -1,Cool 3 -1.5
Knock On Wood|+10% Bomb Pollen;Catching a Coconut lobs a Buzz Bomb+|10 Coconut|0|Carpenter 0 0,Commander 1 0.5,Basic 1 1.5
Furry Friends|+10% Event Bee Pollen;+10% Capacity|1 Smooth Dice|0|Tabby 0 0,Bear 1 -0.5,Puppy 2 0
Wish Upon a Mark|+10% White Pollen;Standing in a Mark for 5 seconds spawns a Shooting Star|1 Glitter|0|Stubborn* 0 0,Shocked* 0 1,Cool* 0 2,Carpenter* 0 3
Sprout Slayers|+10% Bee Gather Pollen;x2 Damage to Sprouts|3 Magic Bean|1|Looker 0 0,Riley 0 1,Lion 0 2
I Want My Honey And I Want It Now|+10% Honey From Tokens;x1.2 Convert Rate|3 Enzymes|3|Honey* 0 0,Stubborn* 1 -0.5,Diamond* 1 0.5,Gummy* 2 0
Fighter Jet|+10% White Pollen;+10% White Field Capacity;+10% Unique Instant Conversion;Triangulates lob Buzz Bomb+|1 White Balloon|6|Vector* 0 0,Commander* 1 -2.5,Carpenter* 1 -1.5,Precise* 1 -0.5,Vector* 2 0
Trampoline|+1 Lob Field Boundary Bounce;+10% Triangulate Pollen;Lobs bounce off of Triangulates|10 Coconut|0|Vector 0 0,Demo 0 1,Vector 0 2
True Blue|+10% Blue Pollen;+10% Blue Bomb Pollen;+10% Blue Field Capacity|3 Blue Extract|0|Diamond 0 0,Frosty 0 1,Cool 1 -0.5,Bucko 1 0.5,Ninja 2 0,Bubble 2 1
Bubblegum Grenades|+5% Honey Per Goo;Bubbles popped over Goo are empowered. They consume the Goo to collect more pollen, lob a Buzz Bomb+, and deal damage to nearby enemies.|1 Glue|0|Bubble 0 0,Stubborn* 1 -0.5,Gummy 1 0.5,Demo 2 0
Degunkulation|+10% White Pollen;Triangulates consume Goo to gain between x1.1-x2 Pollen|2 Glue|2|Vector* 0 0,Vector* 0 1,Honey* 1 -0.5
On The Mark|Hitting a Mark with a Petal Shuriken, Gummyball, or Tidal Wave lobs Buzz Bomb|3 Glue|0|Carpenter* 0 0,Carpenter* 1 0.5,Fuzzy* 2 1
The Accelerators|Color Boosts grant an additional 10% Pollen of their color per stack;x0.5 Color Boost Duration|1 Purple Potion|0|Rad* 0 0,Hasty* 1 -0.5,Cool* 2 0
Fleeting Tune|Melody grants an additional +50% Critical Power;x0.5 Melody Duration|2 Oil|0|Hasty 0 0,Exhausted 0 1,Music 1 -0.5
The Overclockers|x2 Duped Ability Pollen;+50% Unique Instant Duped Ability Conversion;x0.5 Duped Ability Token Duration|1 Robo Pass|0|Hasty* 0 0,Digital* 0 1,Ninja* 0 2
Aphid Hunters|+5% Bee Attack;x2 Damage to Aphids;Aphids drop a Stinger|5 Stinger|0|Looker 0 0,Lion 0 1,Commander 1 0.5
White Out|+20% Unique Instant Triangulate Conversion;+20% Unique Instant Bomb Conversion;Catching a lobbed Bomb has a 5% chance to lob White Boost|2 Glue|8|Vector 0 0,Fuzzy 1 -0.5,Bomber 2 -1
Out Of Reach|+25% Lob Pollen;Token Link no longer collects Tokens;Token Link lobs Buzz Bomb+ twice|1 Atomic Treat|0|Shocked* 0 0,Exhausted* 0 1,Rage* 1 1.5
Fertile Fields|+1 Max Field Boost Stacks|1 Glitter|1|Basic 0 0,Bear 1 0.5,Festive 2 1,Fuzzy 3 1.5
Double Time|All Ability Tokens have a 10% chance to lob copies of themselves;x0.5 Ability Token Lifespan|5 Jelly Beans|0|Stubborn* 0 0,Looker* 1 -0.5,Digital* 1 0.5
Reaction Time|x1.25 Capacity;x0.5 Ability Token Lifespan|10 Whirligig|0|Looker* 0 0,Stubborn* 1 -0.5,Bucko* 1 0.5,Hasty* 2 0
Shuriken Shards|Popping a Bubble with a Petal Shuriken or Tidal Wave lobs a Blue Bomb|3 Blue Extract|0|Ninja* 0 0,Bubble* 1 0.5,Ninja* 2 1
The Main Event|x1.05 Event Bee Pollen;x1.05 Bee Gather Pollen;x1.05 Capacity;x1.05 Convert Rate|1 Super Smoothie|0|Gummy 0 0,Tabby 0 1,Bear 1 -0.5,Photon 1 1.5,Festive 2 0,Puppy 2 1
Bleached Boosters|x1.05 White Pollen;x1.05 Bomb Pollen;x1.05 Coconut Field Pollen|1 Tropical Drink|0|Lion* 0 0,Bomber* 0 1,Fuzzy* 1 -0.5,Baby* 1 0.5,Carpenter* 2 0
Culling Polygons|+20% Triangulate Pollen;Every Flame or Bubble caught in a Triangulate is consumed to lob a Buzz Bomb+|5 Micro-Converter|7|Spicy 0 0,Vector 1 0.5,Bubble 2 0
Lobflation|+10% Capacity;+25% Lob Size|1 White Balloon|0|Buoyant 0 0,Honey 0 1,Buoyant 1 1.5
Cool Catchers|+1 Lob Bounce;+10% Lob Size;-10% Lob Speed|3 Jelly Beans|0|Puppy 0 0,Cool 1 0.5,Frosty 1 1.5
Dazzling Drain|x1.05 Convert Rate;Diamond Drain lobs 3 Blue Bomb+;Diamond Drain lobs 3 Buzz Bomb+;Diamond Drain lobs 3 Inspires|1 Glitter|0|Buoyant* 0 0,Diamond* 1 -0.5,Vector* 2 -1,Diamond* 3 -1.5
Fleeting Marks|+2 Max Pollen Mark Stacks;+2 Max Honey Mark Stacks;x0.75 Pollen Mark Duration;x0.75 Honey Mark Duration|20 Whirligig|6|Carpenter* 0 0,Precise* 1 -0.5,Hasty* 2 0,Vector* 2 1
`.trim().split('\n').map(l => { const [name, eff, reward, mut, bees] = l.split('|');
  const shape = bees.split(',').map(p => { const [b, x, y] = p.split(' '); return { b: b.replace('*', ''), g: b.endsWith('*'), m: +mut, x: +x, y: +y } });
  return { name, eff: eff.split(';'), bonus: eff.split(';').join(', '), reward, mut: +mut, gifts: shape.filter(q => q.g).length, shape } });
const QUESTS = {'Leafy Landmines':'Dapper Bear','Red Team Go!':'Gifted Riley Bee','Mischief Maker':'Gifted Riley Bee','Explosively Cool':'Gifted Bucko Bee','Blue Team Go!':'Gifted Bucko Bee','The Handsome':'Honey Bee','Goo Unit':'Gummy Bear','Bubblegum Grenades':'Gummy Bear'};
/* combos found, name, extra Lob Pollen, tickets */
const BADGES = [[5,'Cadet',10,5],[20,'Hotshot',20,10],[50,'Ace',30,15],[100,'Master',40,25],[200,'Grandmaster',50,40]];

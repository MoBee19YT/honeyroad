/* Honeyroad gear: every piece of equipment, plus the block models that stand in for it.
   Row: name | honey | shop | materials | stats. Kinds are the headings. */
const GEAR_TEXT = `
#tool Collectors
Scooper|0|Noob Shop||2 pollen from 2 patches every 0.8s
Rake|800|Noob Shop||2 pollen from 3 patches every 0.7s
Clippers|2.2k|Noob Shop||9 pollen from 1 patch every 0.6s
Magnet|5.5k|Noob Shop||2 pollen from 9 patches every 0.8s
Vacuum|14k|Noob Shop||2 pollen from 13 patches every 0.8s
Super-Scooper|40k|Pro Shop||4 pollen from 5 patches every 0.5s
Pulsar|125k|Pro Shop||2 pollen from 29 patches every 1s
Electro-Magnet|300k|Pro Shop||4 pollen from 9 patches every 0.5s
Scissors|850k|Pro Shop||30 pollen from 1 patch every 0.5s
Honey Dipper|1.5m|Pro Shop||2 pollen from 49 patches every 0.9s
Bubble Wand|3.5m|Blue HQ||6 pollen from 16 patches every 0.8s, 240 blue pollen/s
Scythe|3.5m|Red HQ||7 pollen from 7 patches every 0.47s, 238 red pollen/s
Sticker-Seeker|7m||1 Glue, 1 Oil, 5 Soft Wax, 5 Neonberry, 10 Micro-Converter|10 pollen from 13 patches every 1s, unlocks the Sticker-Seeker Quest Machine
Golden Rake|20m|Mountain Top Shop||7 pollen from 26 patches every 0.75s
Spark Staff|60m|Mountain Top Shop||30 pollen from the best 3 of 81 patches every 0.5s
Porcelain Dipper|150m|Mountain Top Shop||3 pollen from 49 patches every 0.7s, pillar of light every 10th scoop
Petal Wand|1.5b|Petal Shop|1 Spirit Petal, 10 Star Jelly, 25 Glitter, 75 Enzymes|6 pollen from 37 patches every 0.7s, Petal Shuriken every 3rd swing
Dark Scythe|2.5t|Red HQ|1500 Red Extract, 150 Stinger, 100 Hard Wax, 50 Caustic Wax, 50 Super Smoothie, 3 Invigorating Vial|13 pollen from 31 to 36 patches every 0.5s, needs 250 Gifted Riley Bee quests
Tide Popper|2.5t|Blue HQ|1500 Blue Extract, 150 Stinger, 150 Tropical Drink, 75 Swirled Wax, 50 Super Smoothie, 3 Comforting Vial|5 pollen from 22 patches every 1s, needs 250 Gifted Bucko Bee quests
Gummyballer|10t|Gummy Bear's Lair|1500 Glue, 2000 Gumdrops, 50 Caustic Wax, 50 Super Smoothie, 5 Turpentine, 3 Satisfying Vial|9 pollen from 29 patches every 1s, endgame white and goo collector
#bag Bags
Pouch|0|Noob Shop||+200 capacity
Jar|650|Noob Shop||+750 capacity
Backpack|5.5k|Noob Shop||+3,500 capacity
Canister|22k|Noob Shop||+30% convert rate
Mega-Jug|50k|Pro Shop||+40% convert rate
Compressor|160k|Pro Shop||+50,000 capacity, +55% convert rate
Elite Barrel|650k|Pro Shop||+70% convert rate
Port-O-Hive|1.25m|Pro Shop||+250,000 capacity, +100% convert rate, +5% instant conversion
Red Port-O-Hive|12.5m|Red HQ|2 Red Extract, 2 Soft Wax|+400,000 capacity, +150% convert rate, +10% instant red conversion, +10% red pollen
Blue Port-O-Hive|12.5m|Blue HQ|2 Blue Extract, 2 Soft Wax|+400,000 capacity, +150% convert rate, +10% instant blue conversion, +10% blue pollen
Porcelain Port-O-Hive|250m|Mountain Top Shop|3 Glitter, 3 Soft Wax, 10 Moon Charm|+600,000 capacity, +250% convert rate, +10% instant conversion, +50% white pollen
Coconut Canister|25b|Coconut Cave|250 Coconut, 150 Tropical Drink, 150 Red Extract, 150 Blue Extract, 2 Refreshing Vial|+1,000,000 capacity, +400% convert rate, +100% white pollen, Inspire Coconuts, Emergency Coconut Shield
#mask Hats and masks
Helmet|30k|Noob Shop|5 Pineapple, 1 Moon Charm|+10% pollen, +25% defense
Strange Goggles|0||1 Micro-Converter|+77 capacity, +7% defense, can no longer be obtained
Propeller Hat|2.5m|Pro Shop|25 Gumdrops, 100 Pineapple, 5 Moon Charm|+15% pollen, +5% bee ability rate, +10% defense, +10 jump power
Beekeeper's Mask|20m|Mountain Top Shop|5 Enzymes, 3 Glue, 1 Glitter|+20% pollen, +20% bee gather pollen, +10% bee ability rate, +25% defense
Honey Mask|100m|Ace Shop|9999 Treat, 50 Oil, 25 Enzymes, 5 Gold Egg|+25% pollen, +25% bee gather pollen, x1.25 capacity, +50% honey from tokens, +30% defense, Coin Scatter
Fire Mask|100m|Red HQ|500 Strawberry, 50 Red Extract, 25 Enzymes, 15 Glue|x1.5 red pollen, +15% instant red conversion, x1.5 capacity, +15% bee attack, +35% defense, Ignite
Bubble Mask|100m|Blue HQ|500 Blueberry, 50 Blue Extract, 25 Oil, 15 Glitter|x1.5 blue pollen, x1.5 capacity, x1.25 bubble pollen, +30% defense, Bubble Bombs
Demon Mask|5b|Lava Obby|500 Stinger, 250 Red Extract, 150 Enzymes, 100 Glue, 1 Invigorating Vial|x1.5 red pollen, +25% pollen, x1.5 capacity, +25% bee attack, +35% defense, Ignite, X-Flame
Diamond Mask|5b|Blue HQ|250 Blue Extract, 150 Oil, 100 Glitter, 5 Diamond Egg, 1 Comforting Vial|x1.5 blue pollen, +25% pollen, x3 capacity, x1.5 bubble pollen, +35% defense, Bubble Bombs, Diamond Drain
Gummy Mask|5b|Gummy Bear's Lair|250 Glue, 100 Enzymes, 100 Oil, 100 Glitter, 1 Satisfying Vial|+75% goo, x1.25 white pollen, +25% pollen, x1.5 capacity, +30% defense, Coin Scatter, Gummy Morph
B.B.M. Mask|0|Beesmas 2018||+75,000 capacity, +25 convert amount, +50% honey from tokens, +1 blue bee attack, can no longer be obtained
Mondo B.B.M. Mask|0|Beesmas 2018||+250,000 capacity, +50 convert amount, +100% honey from tokens, +1 bee attack, can no longer be obtained
#guard Guards
Brave Guard|300k|Pro Shop|3 Stinger|Right shoulder, +15,000 capacity, +5% white pollen, +1 colorless bee attack
Hasty Guard|300k|Pro Shop|5 Moon Charm|Right shoulder, +15,000 capacity, +1% bee movespeed, x1.1 player movespeed
Bomber Guard|300k|Pro Shop|25 Sunflower Seed|Left shoulder
Looker Guard|300k|Pro Shop|25 Sunflower Seed|Left shoulder, +15,000 capacity, +1% critical chance, +25% critical power
Blue Guard|1m|Blue HQ|50 Blueberry, 1 Royal Jelly, 3 Moon Charm|Right shoulder, +25,000 capacity, +15% blue pollen, +5% defense, +1 blue bee attack
Elite Blue Guard|5m|Blue HQ|3 Blue Extract, 50 Blueberry, 5 Royal Jelly, 15 Moon Charm|Right shoulder, +75,000 capacity, +25% blue pollen, +7% defense, +50% critical power, +1 blue bee attack
Bucko Guard|30m|Blue HQ|10 Blue Extract, 100 Blueberry, 5 Glue, 75 Moon Charm|Right shoulder, +150,000 capacity, +35% blue pollen, +10% defense, +75% critical power, +2 blue bee attack
Cobalt Guard|200m|Badge Bearer's Guild|100 Blue Extract, 100 Stinger, 50 Enzymes, 25 Glitter|Right shoulder, +250,000 capacity, +50% blue pollen, +10% defense, +100% critical power, +3 blue bee attack, Haste Pulser
Red Guard|750k|Red HQ|50 Strawberry, 1 Royal Jelly, 1 Stinger|Left shoulder, +25,000 capacity, +15% red pollen, +5% defense, +1 red bee attack
Elite Red Guard|5m|Red HQ|3 Red Extract, 50 Strawberry, 5 Royal Jelly, 5 Stinger|Left shoulder, +75,000 capacity, +25% red pollen, +7% defense, +5% critical chance, +1 red bee attack
Riley Guard|30m|Red HQ|10 Red Extract, 100 Strawberry, 5 Glue, 25 Stinger|Left shoulder, +35% red pollen, +10% defense, +8% critical chance, +2 red bee attack
Crimson Guard|200m|Badge Bearer's Guild|100 Red Extract, 100 Stinger, 50 Oil, 25 Glitter|Left shoulder, +250,000 capacity, +50% red pollen, Focus Pulser
#belt Belts
Belt Pocket|14k|Noob Shop|10 Sunflower Seed|+5,000 capacity, +10 convert amount, +25% loot luck
Belt Bag|440k|Pro Shop|50 Pineapple, 50 Sunflower Seed, 3 Stinger|+25,000 capacity, +20 convert amount, +50% loot luck
Mondo Belt Bag|12.4m|Mountain Top Shop|150 Pineapple, 150 Sunflower Seed, 10 Stinger, 1 Soft Wax|+100,000 capacity, +50 convert amount, +75% loot luck
Honeycomb Belt|75m|Ace Shop|50 Enzymes, 50 Glue, 25 Oil|+150,000 capacity, +25% capacity, +75 convert amount, +100% loot luck, +50% honey from tokens
Petal Belt|15b|Petal Shop|1 Spirit Petal, 25 Star Jelly, 50 Glitter, 100 Glue|+250,000 capacity, +50% capacity, +100 convert amount, +101% loot luck, +75% honey from tokens, Petal Storm
Coconut Belt|7.5t|Coconut Cave|500 Coconut, 1500 Tropical Drink, 200 Purple Potion, 200 Hard Wax, 3 Turpentine, 3 Refreshing Vial|+350,000 capacity, +75% capacity, +120 convert amount, +102% loot luck, +100% honey from tokens, Combo Coconuts
#boots Boots
Basic Boots|4.4k|Noob Shop|3 Sunflower Seed, 3 Blueberry|+4 movespeed, +2 movement collection
Hiking Boots|2.2m|Pro Shop|50 Strawberry, 50 Blueberry|+5 movespeed, +10 jump power, +6 movement collection, +1 bee attack
Beekeeper's Boots|15m|Mountain Top Shop|5 Oil, 3 Red Extract, 3 Blue Extract|+25% bee gather pollen, +6 movespeed, +20 jump power, +10 movement collection, +1 bee attack
Coconut Clogs|10b|Coconut Cave|150 Coconut, 50 Tropical Drink, 100 Glue, 100 Oil, 1 Refreshing Vial|+15% pollen, +25% honey from tokens, +2 bee attack, +7 movespeed, +22 jump power, Coconut Haste
Gummy Boots|100b|Gummy Bear's Lair|500 Glue, 250 Glitter, 250 Red Extract, 250 Blue Extract, 1 Motivating Vial, 1 Satisfying Vial|+25% goo, +20% pollen, +50% honey from tokens, +3 bee attack, +9 movespeed, Coconut Haste, Goo Trail
#glide Gliding tools
Parachute|500k|Pro Shop||Speed 30, float -14
Glider|5m|Mountain Top Shop||Speed 70, float -24
#spray Sprinklers
Basic Sprinkler|1111111|Badge Bearer's Guild||1 sprinkler, radius 7, power 7, every 5s, needs 10 Cadet badges
Silver Soakers|22222222|Badge Bearer's Guild||2 sprinklers, radius 7, power 7, every 4.5s, needs 10 Hotshot badges
Golden Gushers|333333333|Badge Bearer's Guild||3 sprinklers, radius 8, power 8, every 4.5s, needs 10 Ace badges
Diamond Drenchers|4444444444|Badge Bearer's Guild||4 sprinklers, radius 8, power 9, every 4s, needs 10 Master badges
The Supreme Saturator|55555555555|Badge Bearer's Guild||1 sprinkler, radius 16, power 10, every 1s, needs 10 Grandmaster badges
#plant Planters
Paper Planter|25k|Pro Shop|1 Sunflower Seed|Grows in about 1 hour, single use
Plastic Planter|750k|Dapper Bear's Shop|3 Magic Bean, 1 Soft Wax|Grows in about 2 hours
Candy Planter|5m|Dapper Bear's Shop|5 Magic Bean, 30 Gumdrops, 3 Jelly Bean, 5 Soft Wax|
Red Clay Planter|10m|Red HQ|5 Magic Bean, 15 Red Extract, 20 Soft Wax|Grows in about 6 hours, +50% red pollen
Blue Clay Planter|10m|Blue HQ|5 Magic Bean, 15 Blue Extract, 20 Soft Wax|Grows in about 6 hours
Tacky Planter|50m|Dapper Bear's Shop|10 Magic Bean, 1 Purple Potion, 5 Hard Wax, 20 Soft Wax|Grows in about 8 hours
Pesticide Planter|750m|Dapper Bear's Shop|25 Magic Bean, 25 Neonberry, 15 Glue, 3 Caustic Wax, 10 Hard Wax|Grows in about 10 hours
Heat-Treated Planter|750b|Red HQ|75 Magic Bean, 750 Red Extract, 150 Hard Wax, 25 Swirled Wax, 1 Turpentine|Grows in about 12 hours, needs 150 Gifted Riley Bee quests
Hydroponic Planter|750b|Blue HQ|75 Magic Bean, 750 Blue Extract, 500 Soft Wax, 25 Caustic Wax, 1 Turpentine|Grows in about 12 hours, needs 150 Gifted Bucko Bee quests
Petal Planter|5t|Petal Shop|100 Magic Bean, 100 Glitter, 250 Soft Wax, 50 Swirled Wax, 25 Super Smoothie|Grows in about 14 hours
The Planter Of Plenty|100t|Dapper Bear's Shop|500 Magic Bean, 100 Super Smoothie, 100 Swirled Wax, 100 Caustic Wax, 100 Hard Wax, 25 Turpentine|
`;
const MAT = {'Glue':'#f3f0d8','Oil':'#d9a520','Soft Wax':'#f7e3a1','Hard Wax':'#5f8fe0','Caustic Wax':'#7bd44a','Swirled Wax':'#c07bf0','Neonberry':'#6dff5a','Micro-Converter':'#9aa5b1','Spirit Petal':'#ffd9f0','Star Jelly':'#ffe14d','Glitter':'#e9b8ff','Enzymes':'#58c26c','Red Extract':'#ee4a3a','Blue Extract':'#3f93ee','Stinger':'#5a4a42','Super Smoothie':'#ff8f5a','Tropical Drink':'#ffb84a','Gumdrops':'#ff7fd0','Turpentine':'#a7825a','Moon Charm':'#b9c4e8','Coconut':'#7a4a28','Pineapple':'#ffc53a','Strawberry':'#ff5a5a','Blueberry':'#4f7be0','Sunflower Seed':'#d8c49a','Treat':'#d99a4e','Gold Egg':'#ffc53a','Diamond Egg':'#9fe4ff','Royal Jelly':'#fff0a0','Purple Potion':'#9a4fe0','Magic Bean':'#4fd07a','Jelly Bean':'#ff6fa8','Invigorating Vial':'#ee4a3a','Comforting Vial':'#6fb0ff','Satisfying Vial':'#ffe14d','Refreshing Vial':'#7fe0ff','Motivating Vial':'#c07bf0'};

/* gear.webp holds every picture, 12 in a row, in this order. A ~ marks a material. */
const PICTURES = "Scooper|Super-Scooper|Rake|Golden Rake|Clippers|Scissors|Magnet|Electro-Magnet|Vacuum|Pulsar|Honey Dipper|Porcelain Dipper|Bubble Wand|Scythe|Dark Scythe|Sticker-Seeker|Spark Staff|Petal Wand|Tide Popper|Gummyballer|Pouch|Jar|Backpack|Canister|Mega-Jug|Compressor|Elite Barrel|Port-O-Hive|Red Port-O-Hive|Blue Port-O-Hive|Porcelain Port-O-Hive|Coconut Canister|Helmet|Strange Goggles|Propeller Hat|Beekeeper's Mask|Honey Mask|Fire Mask|Bubble Mask|Demon Mask|Diamond Mask|Gummy Mask|B.B.M. Mask|Mondo B.B.M. Mask|Brave Guard|Hasty Guard|Bomber Guard|Looker Guard|Blue Guard|Red Guard|Elite Blue Guard|Elite Red Guard|Bucko Guard|Riley Guard|Cobalt Guard|Crimson Guard|Belt Pocket|Belt Bag|Mondo Belt Bag|Honeycomb Belt|Petal Belt|Coconut Belt|Basic Boots|Hiking Boots|Beekeeper's Boots|Coconut Clogs|Gummy Boots|Parachute|Glider|Basic Sprinkler|Silver Soakers|Golden Gushers|Diamond Drenchers|The Supreme Saturator|Paper Planter|Plastic Planter|Candy Planter|Red Clay Planter|Blue Clay Planter|Tacky Planter|Pesticide Planter|Heat-Treated Planter|Hydroponic Planter|Petal Planter|The Planter Of Plenty|King Beetle Amulet|Moon Amulet|Supreme Ant Amulet|Star Amulet|Supreme Shell Amulet|Diamond Stick Bug Amulet|Supreme Cog Amulet|slot|treat|egg|~Red Extract|~Blue Extract|~Oil|~Enzymes|~Turpentine|~Purple Potion|~Invigorating Vial|~Comforting Vial|~Satisfying Vial|~Refreshing Vial|~Motivating Vial|~Soft Wax|~Hard Wax|~Caustic Wax|~Swirled Wax|~Glue|~Blueberry|~Neonberry|~Strawberry|~Pineapple|~Sunflower Seed|~Coconut|~Stinger|~Gumdrops|~Star Jelly|~Glitter|~Super Smoothie|~Tropical Drink|~Moon Charm|~Royal Jelly|~Treat|~Gold Egg|~Diamond Egg|~Micro-Converter|~Spirit Petal|~Magic Bean|~Jelly Bean|~Honey|~Jelly Beans|~Atomic Treat|~Black Balloon|~Pink Balloon|~Red Balloon|~White Balloon|~Bloom Shaker|~Field Dice|~Smooth Dice|~Loaded Dice|~Honeysuckle|~Whirligig|~Night Bell|~Robo Pass|~Snowflake|~Ticket Planter|~Nectar Shower Vial".split('|');

# Patch notes

## Version 0.5.1

### Install it as an app

- The game can be installed from the website as an app of its own: Install in Chrome's or Edge's address bar, or Add to Home Screen on a phone. It opens full screen, with Gus on its icon.
- Once installed it plays offline too, and it still picks up each new version whenever you're online.

### Shape your own world

- New world now lets you shape the world before it's made, with the World Generator's sliders: Land & sea, Land shape, Rivers and Climate. Left alone, they make the world just as before.
- The settings are saved with the world, so it's made the same way every time you load it, and online friends get the host's world.
- New world and the World Generator have a Settlements group too: Towns (how many places there are), City size (how big cities and large towns grow), Clustering (from evenly spaced to gathered in clumps with open country between) and Country sites (how many farms, bases, airfields, mines, campsites and the like). The seed line says "custom" when a world has settings of its own.
- New world has a Seed box. Leave it empty for a random world, or type a number or any word or phrase: the same seed always makes the same world. The World Generator's seed box takes words too, so a seed tried there makes the same world in the game.
- The World Generator has a Noise view: just the raw maps a world is made from (land and sea, temperature, moisture, biomes, ruggedness, height, where rivers tend to rise, and where towns are likely), drawn in about a second and sharpening as you watch. The sliders change it as you drag them. Switch back to Map for everything that's built.
- The Noise view's Rivers map marks where rivers and streams really rise once you zoom in, its Towns map also shows where places come out smaller (in rugged country, and in biomes with smaller towns), and pointing at the Land map tells you how far above or below the sea it is. Height draws about three times faster zoomed far out.
- The World Generator loads a new seed or new settings without loading the game again, so changes show up sooner, and it fits better on a phone.
- The World Generator's Copy settings copies the seed and every setting as one code, and New world's Paste settings (or pasting into its box) makes that exact world. The World Generator can also set where you start: type X and Z under Spawn, or press Pick and click the map. Gus and Gertie both start there.
- The World Generator no longer slows to a crawl or crashes when you zoom far out. It stays smooth at every zoom, keeps its memory in check however much of the world you look at, and fills in settlements, bases and rivers about half again as fast.

### Territories

- The world is divided into territories now, each made up of many settlements: kingdoms, principalities, duchies, republics, free states, nations, empires, khanates, tribal lands and more, each with a name of its own and a capital.
- Their borders follow the land: coastlines, rivers, lakes and mountain ranges.
- The pause map draws their borders and names over what you've explored, the minimap shows a border you're near, and a banner names the territory you've come into.
- New world and the World Generator have a Territories group: Size (how big territories are on average) and Variety (how much they differ). The World Generator shows them as a layer on the Map, and in the Noise view.
- Fixed the World Generator sometimes showing only sea after an update, when the browser kept an older copy of its map maker.

### Biomes, polished

- Waterfalls drop into a proper plunge pool now, about six blocks deep under the fall and shallower toward the rim, deep enough to dive into.
- Where a river meets a lake it runs down to the lake's level in a steady slope, with no more steps like little weirs.
- The land behind a rocky headland rises into the hills inland, instead of lying flat behind it.
- The pause map marks stone arches, waterfalls and landmarks you've explored, and colours natural shores by kind: sandy shores, shingle, ice shelves, mangroves, red sand, cliffs and headlands, and fjords. Each has an entry in the key. The World Generator's Map has the same, as its Wonders and Coasts layers.
- Out in the far view, the oil fields, peat diggings, research stations, safari lodges, stilt villages and ski slopes look like themselves (the rigs and tanks, the trenches, the radar dome and mast, the tents and waterhole, the huts over the water, the piste and its lift) rather than plain patches of ground.
- Farmland looks like itself in the far view as well: fields show their rows of crops on brown soil, orchards their little trees, with the fences round them, and they turn with the seasons as they do up close. They used to be flat green patches that changed into fields as you reached them.
- The far view matches what's really there in many more places. Airports show their runways and car parks, army bases their parade grounds and yards, quarries their pit, truck stops their forecourt and canopy, the town dump its heaps, and every country site its ground. In towns, lawns, back gardens, car parks, alleys and the big sites' grounds show from afar instead of plain pavement. Open country has its flowers, bushes and boulders, lakes and the sea are the colour they are up close, and the thin pale line where the far view began is gone.
- Ski slopes sit on a mountain now: the piste runs up its face, the mountainside falls away from it on every side and runs into any mountains round it, instead of a wedge of snow that ended in sheer cliffs. They're only built where there's room for that, and never two side by side.
- Big buildings in town (malls, zoos, arenas, schools, factories, superstores and the rest) are no longer planned partly over the sea, which left them with a piece missing, or nearly all of one under the waves.
- Biomes blend into each other now: where two meet, patches of each mix across a wide band instead of meeting at a sharp line or in a speckle of single blocks, and the grass and leaves change colour gradually across it, in the far view too.
- Farms, compounds, bases and other sites out in the country no longer sit in a pit below the hills with cliffs all round them: they're only built where the land round them is low enough to meet them gently.
- Where one kind of ground meets another (grass and sand, sand and red sand, dirt and snow), their colours fade into each other over some fifty blocks instead of stopping at a block's edge.
- Towns, farms and roads cut into hills more gently: the terraces beside a town's edge are lower and climb all the way up instead of ending in a cliff, and roads and railways run through wider cuttings with gentler sides.
- Coasts change gradually as well: a sandy beach gives way to a rocky headland as the land gets rougher, and one kind of shore turns into the next in stretches rather than block by block.
- Dust devils are easy to see now: tall, swirling funnels of dust that lean with the wind.
- A dust devil behind smoke now stays behind it, rather than showing through.
- Towns are built a little more their biome's way: in the desert and the badlands, small shops and eateries are adobe with parapets and log beam ends, squares are more often paved plazas, and there are more rows of shops; in forests, swamps and the cold they're log and plank with false fronts or steep roofs, and the squares are left green; on the moor they're stone.
- This changes how the world is made, so a saved city starts afresh.

### The far view at speed

- Flying fast no longer outruns the distant view. The far rings of the world used to start over every time you'd moved a little, so at a plane's speed they never finished and the land ahead was bare; now each one finishes, is drawn ahead of where you're going, and only works out the land that's new.
- There's always land out to the horizon: a coarse backdrop of the ground, sea, towns and hills is drawn at once wherever the detailed distant view hasn't caught up, when you fly flat out or have just arrived somewhere far away, and the detail fills in over it.
- Arriving near a town you haven't seen no longer hitches the game while its streets are worked out.
- After a long flight the game no longer hitches every second or so, even once you've landed: vehicles passed on the way, and fires left burning behind, kept having the far-off ground under them made again, only for it to be put away again.
- Flying fast is smoother: working out a far-off town's streets, and whether a city has room for an airport, used to freeze the game for up to a sixth of a second each time. Both are now spread over many frames.
- Standing in town no longer hitches every second or so: shop signs and far-off vehicles (a fire engine on its way, a crew's truck at its camp) kept having ground far past your detail distance made again and again.
- Starting a game brings in the world right round you at once rather than a piece a frame.
- The distant view no longer works out land that's over the horizon. With the world curved, most of the Far view is out of sight from the street, and it was all being built anyway. Now it arrives in under half the time when you start a game or land somewhere new, and costs less as you move. What you see is the same.
- The detailed world keeps up with you now. It used to come in one piece a frame however fast you went, which was enough for a sports car and no more: in an airliner about two fifths of the detail distance was missing, in a jet nearly three quarters. Now the game loads as much as each frame has time for, what's ahead of you first, and uses up to four of your computer's cores to draw it. On a slower computer it no longer loads at half speed.
- LOADING SPEED, a new slider under Performance: how much of each frame goes on bringing the world in. Higher fills the world in faster at the cost of frame rate while it does.
- The game's background jobs (new ground, the far view, redrawing what's been smashed, planning towns ahead) now share one allowance of time a frame, so together they can't take a whole frame as they sometimes did in a rampage.
- A highway's billboards are worked out as you come to them, not all at once to the far end of the road, which could freeze the game for a moment out in open country.
- Far-off land fades into haze toward the horizon, so distant towers lift out of it rather than popping up sharp over the edge of the world.

### A sharper picture

- TEXTURE SMOOTHING, a new setting under Performance (Off, Low, High; it starts on Low): distant blocks no longer break into speckle that crawls as you move. Lit windows, brick and leaves far off settle into steady colour, as bright as before. Up close, blocks look exactly as they did.
- ANTI-ALIASING, a new setting under Performance (Off, 2x, 4x): smooths the stair-stepped edges of far towers and rooftops. It changes at once, with no reload.
- RENDER SCALE, a new slider under Performance (50% to 200%): draw the picture with fewer pixels for speed, or more for sharpness.
- Far-off streets are tarmac with their yellow lines now. From up high they used to show as pale strips of haze, turning dark only as the detailed world arrived.
- Far-off buildings are as bright as the real ones. Their lit windows used to be drawn a shade dimmer than the buildings they stand in for, so a tower brightened as you came up to it.
- A far tower's rows of windows melt evenly into its colour with distance instead of flickering.
- Buildings just past the detailed world keep the neon round their roofs and the masts on top, so those no longer pop in.
- The detailed world dissolves in over the far view over a third of a second instead of switching in one frame, and the far view's own levels of detail blend into each other across a band instead of along a line.

### Button prompts

- Walk up to a vehicle you can get into and its button pops up over it with what it does: Drive, Steal, Ride, Fly or Man. It goes the moment you get in or walk away, and shows the button you've bound, on the keyboard or your controller. Each player gets their own, in split screen, player two's window and online.
- Fewer messages under the clock: getting into a vehicle, carjacking, ground pounds and crash landings, hard landings and picking up weapons no longer say so there.

### Your worlds

- Play and Split screen on the title screen now show every world you have, in this browser and saved as files, with how big each one is and when you last played it. Pick one and press the Play beside it (from Split screen, it starts in split screen). The controller's Start button no longer starts the game from the title screen.
- You can keep as many worlds in the browser as you like now. New world (in the list) makes another one and keeps the one you were playing, rather than replacing it.
- New world lets you name the world, and choose whether it's kept in this browser's site data or saved as a file on your computer (where the browser allows it). Its Play button takes you straight into it.
- Delete any world, the one you're playing too (you're asked first, and the world you played most lately loads in its place, or a new one if there are none left). Your current world is named World 1; a world made from a seed typed as words takes those words as its name.
- Under New world, Import and Export: Export saves the world picked in the list as a file; Import opens a save file and adds it to the list (in Chrome and Edge the game keeps saving to that file; elsewhere it's taken in as a world of its own in the browser).
- The picked world's Play sits inside its box, and each world has a small red X to delete it. For a save file, the question that follows offers Delete (from your computer, where the browser allows it) or Forget (off the list, the file kept).
- The game opens straight onto the title screen without building a world first, so it starts quicker. A world is only built when you press its Play (or New world's Play), behind a loading screen.
- A brand-new world is saved as soon as it's made, so reloading the game before you've smashed anything brings back the same world instead of a different one.
- This replaces the menu's New world button and the Browser save / Local save switch.
- Save now is gone from the pause menu: the game keeps saving by itself as you play.
- Save files are packed now, to about a sixth of the size, so a long rampage's world that had grown past 20 MB fits in a few. Saving to and opening a big file is quicker and more reliable, and the game no longer piles up copies of a big world waiting to be written. Older save files still open.

### The map and split-screen menus

- M on the keyboard, or D-pad up on a controller, opens the map straight away. Press it again, or Back, to carry on playing. Both can be changed in Controls.
- The online quick chat no longer has D-pad up: give it a button in Controls if you use it.
- In split screen, Start opens your own pause menu on your own half of the screen, replacing the little Paused card. The other player keeps playing while you're in it.
- Both players can be in their menus at once, and only then does the game pause.
- With Second window, player two's pause menu opens full size in their own window.
- Player two's pause menu has Leave game: player two drops out and player one carries on alone.
- Pressing Esc opens the pause menu straight away, without the short wait it used to have.
- The pause menu has a Testing Environment button in its bottom corner, beside Patch notes, in place of the Workshop line.
- The menus' button prompts say Select for the button that presses what's highlighted, instead of Select on one and Pick on another, and no longer show a Play prompt on the title screen, where Start does nothing.
- Patch notes opened from the title screen stay put: LB / RB (Q / E) no longer jump from there to other screens.

### Hardware acceleration

- If your browser has hardware acceleration turned off, the title screen now says so, with where to turn it back on in Chrome, Edge or Firefox. Without it the game runs very slowly. Dismiss it with the ×.

### Title screen

- The title screen's bottom bar is cleaner: the button prompts, the controller note and the world seed line are gone, and the version in the corner reads GSG v0.5.1.

### Combos and shouts are gone

- The combo system is gone: no combo counter or score multiplier, no milestone names, and no Best combo in the pause menu. Every kill and smash is worth its own points.
- Shouts are gone too, along with their switch in Options: no more SPLAT!, CHOMP! and friends over flattened goblins, and a fully charged stomp just says FULL.

### A quieter feed

- Kills in the feed all read "slain" now (Goblin slain, Civilian slain, Soldier slain and so on), a car blown up reads Car destroyed or Police car destroyed, and a zoo animal reads poached. Buildings vaporised by a nuke or a meltdown no longer give points (they still count as demolished).
- Most of the other feed messages are gone, among them Out of breath, Burning!, the edge of the world, being run down, a car coming for you, and the vehicle messages (siren, cruise, gear, autopilot, anchor, sandbags, reverser, derailed and the like). The controls and sounds are unchanged.
- When player two joins as a goblin, the feed names them properly instead of saying Gertie joined.

### Obituary

- The obituary names the character who's actually being played. Kills by Grizzle and Gnash were put down to Gertie and Gus.
- Causes of death read as one sentence, with the killer worked in: "Nuked by Grizzle" rather than "Nuked by a goblin by Gertie", "Blown up by Gus's grenade", "Stabbed by Snik Mudwhistle (guard)".
- A goblin is credited to the player whose attack killed it, not whoever was standing nearest, and that player gets the points.
- Blown up by your own grenade, mine or nuke? The obituary says so ("Nuked by himself"), PvP or not.
- Goblins hit by trains, boats, planes and tanks no longer die "in a traffic accident".

### The world

- The world is made of continents and oceans now, about half land and half sea. Before, one side of the world was all ocean and the other all land. Now there are big continents and smaller ones, seas and oceans between them, island chains off their coasts and the odd group of islands far out at sea.
- The sea is shallow over the continental shelf near the coast and deep out in the open ocean.
- Continents have bold, solid coastlines, with big peninsulas, bays and gulfs. Island chains off the coasts are made of whole, rounded islands, with the sea bed rising smoothly round each one.
- You now always start on a continent, never on an island off one.
- Where a railway crosses a highway, the highway's crash barriers now open for the track, so trains no longer pass straight through them, and no motorway pillar stands on a line running underneath.
- Where a railway crosses a highway on the highway's own bridge over a river, the rail's steel truss now stops either side of the road instead of standing across the lanes, and a railway passing under a motorway's ramp no longer cuts a hole in the ramp's road.
- The World Generator zooms out more than ten times further, far enough to see whole continents and oceans. Far out it shows just the land, the sea and the capital; settlements, bases and rivers come back as you zoom in, and markers that would pile on top of each other are thinned out.
- The World Generator has Land & sea sliders: how much land there is, how big the continents are, how rough their coastlines, how many ocean channels cut through them and how many island chains lie offshore. The settings go in the page's address, so a world can be shared as you've shaped it. Island size makes the islands in a chain bigger and fewer, with fewer tiny specks between them. The game's own worlds are unchanged.
- This makes a new world, so a saved city starts afresh.
- The World Generator can show the climate over the land, as temperature or moisture: the groundwork for biomes. It doesn't change the game's world yet.

### Biomes

- The wilds between towns now have a climate, and with it twelve biomes: grassland, temperate forest, taiga, tundra, ice fields, desert, badlands, scrubland, savanna, rainforest, swamp and moor. Each region of them is thousands of blocks across, and you always start in grassland.
- Each biome has its own ground (snow, sand over sandstone, red sand over banded clay, mud), its own trees (pines, acacias, jungle giants, drooping swamp trees, cactus and dead trees), its own ponds (frozen in the ice fields, muddy and reedy in the swamp) and its own shade of grass and leaves, in towns too.
- Biomes are seen from afar, and shown on the map and the minimap.
- The World Generator can show the biomes, and has Climate sliders: warmer or colder, wetter or drier, how big the climate regions are and how strongly it gets colder one way and hotter the other.
- The woods round sites in the wilds (campsites, lumber camps, thieves' hideouts, ruins) grow the biome's own trees.
- River banks are the biome's ground, muddy in the swamp.
- The debug menu's Info pane shows the biome you're standing in, apart from the place.
- This makes a new world, so a saved city starts afresh.

### Mountains and lakes

- Out in the wilds the land now rises into hills and mountain ranges, up to about 130 blocks, with bare rock near the top, snow on the peaks (lower the colder it is) and a new Alpine biome up high.
- Towns, farms, sites, roads, railways and rivers all stay on the level: the mountains rise away from them, so towns sit in valleys and rivers run along valley floors.
- Roads and railways cut through the hills and tunnel under the high ground (road tunnels are lined and lit).
- Lakes lie in the low, wet country, frozen over in the ice fields.
- Mountains are seen from afar, and the map and minimap show the hills shaded, with the rock, snow and lakes.
- The World Generator has a Height layer and Land shape sliders: more or fewer mountains, how high they get, how hilly the rest is and how many lakes there are.
- The World Generator shows the ground's height and biome wherever you point, and can lay hill shading and contour lines over any map.
- The World Generator has a 3D view: the middle of the map, just as it's shown, raised up to the ground's height, to turn round and tilt, with a slider for how much to exaggerate the heights.
- The World Generator has River sliders: how many rivers there are, how much they meander, how far they wander and how wide they are. The game's own worlds are unchanged.
- Highways cross the deeper lakes on a deck on pillars, with the water running underneath.
- Railway tunnels are lined and lit, like the road tunnels.
- Fields of big boulders lie at the mountains' feet, and loose scree just below the bare rock.
- Big blasts carve their craters into the hills and mountains as they stand, rather than at street level.
- Towns in rugged country are fewer and smaller.
- The map and minimap shade the land as it really is beside the roads, rivers and towns.
- There are no lakes near the start, as there are no mountains there.
- Planes flying their rounds climb over the hills and mountains.
- Beside towns, farms and sites the land climbs in terraces held up by stone retaining walls, rather than sheer rock faces.
- Sites in the wilds keep away from the most rugged country.
- This makes a new world again, so a saved city starts afresh.

### Landforms

- Deserts are rolling seas of dunes, long sandy ridges with a steep face on the side away from the wind.
- The badlands rise into flat-topped mesas and plateaus with stepped sides of banded clay, and canyons cut down through them. Scrubland has lower plateaus.
- In middling hilly country the land steps up sheer rock cliffs that run on for kilometres.
- The driest, hottest deserts have dead-flat white salt flats.
- Small lakes called tarns lie in bowls high in the mountains, frozen over where it's cold.
- Oases dot the deserts: a pool of water ringed with grass and palm trees, the dunes dying away round it.
- Sinkholes drop straight down toward the caves, with water at the bottom in warm country.
- This makes a new world again, so a saved city starts afresh.

### Weather by region

- Roads no longer snow over like a field. Traffic keeps its wheel ruts clear in every lane, on town streets, crossroads, motorways and country highways, with the snow left along the kerbs, down the middle and on the hard shoulder. In the heaviest snow the ruts pack down grey instead of staying bare.
- Vehicles leave real tracks in the snow near you: tyre lines where the traffic actually drove, including skids across the pavement, tank treads, the Mobile Gear's footprints, and the hippos' own. Falling snow slowly fills them back in. Tracks in snow can be switched off in the picture options.
- Once the city blocks on both sides of a road are destroyed, nobody drives it any more: its ruts fade and the snow builds up there like anywhere else.
- The weather now depends on where you are. Rain falls as snow in the cold north and high in the mountains, the ice fields get blizzards, and the desert stays dry.
- Deserts and badlands get sandstorms: the air turns ochre, dust blows past and you can hardly see.
- The savanna and scrubland have dusty days, with dust devils whirling across the plain.
- The rainforest gets heavier rain, and a humid haze on its drier days. Moors and swamps fog over more often.
- Snow lies by temperature. The tundra and ice fields stay white all year, even on a clear summer day. Cold country keeps its snow far into spring, and it melts fast in warm places.
- Winter only freezes ponds and rivers where it's cold enough, never in the desert, savanna or rainforest.
- In split screen, each player sees the weather where they are.
- Rain, snow, blowing sand and the clouds overhead all drift with the wind now, the same way smoke blows, and turn with it as it slowly shifts.
- Rain and snow blowing in at a slant no longer show up under overhangs, in the lee of walls or indoors: they're kept off anywhere sheltered from the way they're blowing, not just from straight overhead. Rain blowing in through a gap in a roof or an open window still carries on at its angle underneath, and a sandstorm's sand blows in through a broken wall or a door on the windward side. Rain, snow and sand stop at the surface of water instead of carrying on underneath.

### Coasts

- Coasts now match the land behind them. Where the country is rugged, the shore stands up out of the sea as tall rocky headlands.
- Cold shores are shingle: gravel, cobbles and the odd bit of driftwood.
- Frozen shores have an ice shelf you can walk out on, with floes drifting beyond its edge.
- Warm, wet shores grow mangroves, trees standing on arched roots in shallow, muddy water.
- Beaches in the badlands are red sand.
- This makes a new world again, so a saved city starts afresh.

### Living in each biome

- Towns are built for their country. Desert and badlands towns are stucco, sandstone and banded clay with flat roofs. Taiga, tundra and ice-field towns are log and plank cabins with steep roofs for the snow. Moor villages are stone cottages.
- The harsh country has fewer and smaller places: the ice fields, tundra, desert, badlands and rainforest are mostly villages, and there are no cities there.
- Townsfolk and goblins dress for the weather: parkas and fur hoods in the cold, head wraps and robes in the desert, reed hats in the swamp, safari hats on the savanna, flat caps and scarves on the moor.
- Coming into a new biome out in the open puts its name on screen, and a place's banner says which biome it's in.
- Six new sites out in the country, each only in its own biome:
  - oil fields in the desert, with a drilling rig, nodding pumpjacks and storage tanks;
  - peat diggings on the moor;
  - research stations in the ice fields, with a radar dome and a helipad;
  - safari lodges on the savanna, with tents, a watchtower and a waterhole;
  - stilt villages in the swamp, joined by boardwalks;
  - ski slopes in cold mountains, with a chairlift up the piste.
- The other country sites suit the land too: lumber camps are in the forests, more mines and ruins are in the desert, and more cult altars are in the swamp. There are no farms in the ice fields.
- This makes a new world again, so a saved city starts afresh.

### Wonders of the wilds

- Waterfalls pour over the steeper drops in the hills into a pool at the foot.
- Stone arches stand in the desert, badlands and scrub.
- Rugged coasts have sea stacks offshore, and now and then a sea arch you can sail under.
- Cold mountains carry glaciers: ice flowing down below the snow line, with crevasses across it.
- Cold, rugged coasts are fjords: sheer rock walls up to 40 blocks high, with deep water right under them.
- Each biome has its own landmark, far apart and well away from roads: a giant's ribs in the dry country, a great tree in the forests, a great baobab on the savanna, a wandering stone on the tundra, and standing stones elsewhere.
- Where-you-are names a wonder when you're beside it.
- Mountain tarns now show in the far view, at their own height.
- This makes a new world again, so a saved city starts afresh.

### Rivers

- Rivers now start somewhere and go somewhere: each one rises in the hills or mountains, or flows out of a lake, and runs downhill until it reaches the sea or joins a bigger river.
- Smaller, shallower streams branch off the rivers and feed into them.
- Through the hills and mountains, rivers carve valleys for themselves.
- The World Generator has two more River sliders: how far rivers run inland, and how many streams branch off them. It draws streams thinner than rivers.
- Each river has a width of its own, the same all the way down (the Width slider still sets the widest).
- A river passing a lake now runs into it, with no strip of land left between the two, and rises to the lake's level as it reaches it.
- Swamp river banks are muddy along whole stretches rather than in patches.
- The map and minimap no longer draw rivers out across the sea.
- This makes a new world again, so a saved city starts afresh.

### Co-op on two screens

- The Controls screen has a new Players section listing the keyboard and mouse and every controller plugged in, each lighting up as you use it. Give each one to Player 1 or Player 2, so player two can play on the keyboard and player one on a controller, or each player can have a controller of their own however they're numbered. Auto puts it back as it was.
- Player 2 screen: Split screen, as before, or Second window, which gives player two a window of their own to put on a second monitor. In Chrome and Edge it opens full screen on the other monitor by itself, once you've allowed the game to see your screens; in other browsers drag it across and press Full screen.
- With Second window chosen, it opens when you click Split screen, or with Open window. Close it and you're back to split screen.
- Drawing two windows is harder work for the graphics card than split screen.

### Saves

- Your game now carries on just as you left it: your score, goblins slain and everything in This rampage, the time of day, the day and season, and the weather.
- Each player's health and stamina are kept too, and as a goblin your weapons, ammo, grenades and landmines. Left dead, you come back at full health. Player two gets theirs back on joining.
- Left in a car, tank, helicopter, plane, hot-air balloon or Mobile Gear, you're back in it, in the same seat, with the damage it had. Anything that was flying comes back on the ground below. Trains, boats and ships can't be brought back, so you start beside where you were.
- New city starts all of it afresh.

### Playing online

- As a guest, your own shots show the moment you fire: the tracer and the bang no longer wait on the host, and bullet streaks no longer hang in the air.
- Guests now see grenades, shells, rockets and the Nuke Launcher's warhead in flight, instead of a warhead stuck where it was fired.
- As a guest you see your own goblin stealing a vehicle and riding anything open, as everyone else does.

### Gunfire

- The flash of light from a gunshot now comes from the barrel, not from a spot partway along the bullet's streak. That goes for every gun: goblins', Gnash's, vehicles', the Mobile Gear's and the carrier's, and online too.
- Gnash's bullets now start from the tip of the gun in your hands.
- Bullet streaks stay on the muzzle while you fire on the move, instead of starting a little behind it. Gunners' streaks stay on their vehicle's gun too, even in a jet at full speed.

### Knock everything over

- A tower falling into other buildings takes about a third less of each frame's time, so big chain collapses run smoother.
- A building coming down is spread over a few frames instead of landing on one, and several coming down at once take turns, so bringing down a whole block of towers no longer freezes the game for a moment.
- Smashing through town keeps a steadier frame rate: the ground and buildings you've broken catch up over a few frames, nearest you first, and street lamps and benches on their way down no longer make the game redraw every fixture around you.
- The world's blocks are now drawn up on your computer's spare processor cores, alongside the game rather than in the middle of its frames, so smashing buildings and the ground, and new parts of the world coming into view, cost the game far less time.
- By day, when the street lights and neon can't be seen anyway, the world is drawn without working out their light, which makes it quicker still. It's all lit again before dusk, or before a storm darkens the sky.
- Street lamps, traffic lights, signs, flags, billboards, benches, bins and furniture now go over to every attack, not just smashing into them: a bite, roll or dash, Gnash's blades and clubs, bullets, grenades, shells, rockets, fireballs and the Mobile Gear's blade. A bullet stops at the post it hits.

### Water

- Water now pours into holes. Knock out a block under water, or the wall holding it back, and the water flows in and fills the space below, up to its own level. Dig down through the sea bed or a river and the hole floods. It keeps pouring until the space is full, however far the tunnels or caves run, though a small pool only spills what it holds. The sea and rivers never drain.
- Water now has a set amount. Break open an aquarium tank and it drains down to the bottom of the hole while the water runs out across the floor, spreading thin and settling, instead of flooding everything around it up to the tank's waterline.
- Water can be shallow now, from an eighth of a block up, so floods spread out in sheets and puddles rather than solid blocks.
- The sea, rivers and big lakes still never run dry. Dig into a tunnel or cave from the sea bed and it fills right up.
- There's no longer a limit on how much water can pour out of one place.
- Doors swing open to let water through.
- The sides of water show now: shallow water beside deeper water, water at the edge of a spill and water behind glass all draw properly.
- You can swim in spilled water that's deep enough, not just in the sea and rivers.
- Wading through water slows you and goblins down, more the deeper it is.
- Cars slow down in shallow water and get stuck in deep water. Drive into a lake or the sea and the car floats for a few seconds, then sinks nose first to the bottom.
- Spilled water freezes over in winter, even a thin puddle, and thaws again in spring. You can walk on the ice, thin sheets too.
- When winter comes, the ice creeps over the water nearby over the best part of a minute instead of appearing all at once, and the game no longer stalls while it does. Spring melts it the same way.
- Water that's still pouring down doesn't freeze where it hangs in the air: it lands first. Spilled water only freezes once it's settled, a little at a time over half a minute or so, and ice whose water drains away from under it melts and runs off rather than being left hanging.
- Water left lying deep down or high up, like the floor of a crater or a flood up a hill, freezes in winter too, as long as it's open to the sky.
- Bullets break ice, thin sheets too, and grenades bounce off it rather than dropping through.
- No more long stall when winter arrives: the trees losing their leaves, and the ice, are redrawn a little at a time, and each redraw in autumn and winter is about twice as quick again.
- A nuke's ring of rubble buries a thin sheet of water or ice on the ground instead of floating above it, and water beside its crater pours in.
- Water puts out a fire: flood one and it hisses out in a puff of steam.
- Water pouring out from high up shows as a stream all the way down, rather than vanishing and appearing at the bottom.
- Water no longer flickers where it meets weed in an aquarium, glass or a fence.
- Shallow water with a block right over it shows its surface properly.
- The underwater view comes on whenever your eyes are below the water's surface, in shallow water too, and not when they're just above it.
- Dust, smoke, blood, dust devils and shockwave rings under the water look it: the water covers them when you look down at them, and from under the water anything above the surface shows through it.
- Standing in a room as it floods, you float up and swim once it's deep enough, instead of walking along the bottom.
- Goblins caught in a flood swim at the top with their heads out, or wade more slowly where it's shallower, instead of standing underwater.
- A big flood costs far less to draw while it spreads, and the game no longer slows right down in autumn and winter when things are being smashed or water is moving.

### Nukes

- A nuke looks the part now: a blinding flash, a fireball that cools from white to red and rolls up into a mushroom cloud on a stem of dust, a ring of dust racing out along the ground, a white dome round the fireball for a moment and a collar round the stem.
- A nuke fired a long way no longer goes off early in mid-air: it flies on until it hits something.
- The cloud drifts off with the wind and thins away over a minute or so. It's mottled in lighter and darker shades rather than one flat colour.
- The fireball swells and rolls over into the mushroom's ring in one smooth movement, rather than sliding from a ball into a ring.
- The mushroom cloud is see-through at its edges like other smoke, its stem flares out into the cap and turns only slowly, the collar round the stem is mottled, and the ring of dust along the ground keeps billowing out, climbing and drifting rather than sitting still. Dust hangs over the whole blast area too, drifting outward, faster the further out it is. The dust settles on the ground under it, down in the crater too, rather than hanging at one height.
- Water, smoke and dust behind the mushroom cloud and the white dome no longer show through in front of them.
- Smoke from fires shows through the nuke's dust, and the dust through the smoke.
- The smoke rising round the edge of the blast fans out, bends over and drifts away rather than standing in columns.
- All smoke now blows with the wind: burning buildings, campfires and wrecked vehicles too.
- The boom and the shaking reach you at the speed of sound, so from far off you see it well before you hear it.
- At night it lights the whole sky and the ground round it orange.
- The mushroom cloud no longer draws over water it's behind: dust down in a flooded crater stays under the water, and from under the water the cloud shows through its surface.
- The nuke's ring of dust rides over shallow water rather than sinking to the bottom, and water behind it shows through it properly.
- The dust in the mushroom cloud's stem climbs into the cap much more slowly.

### Screen layout

- The Mobile Gear's weapon readouts are narrower and sit just left of the speedometer, rather than stacked above it.
- How much of a settlement you've razed is now a bar curved round the top of the minimap, with the place's name and how much of it is down curved along it (on two lines when the name's long), so the speedometer no longer jumps up to make room for a card. It stays up for 5 seconds after you leave a place, then fades away, unless you walk into another place, which takes over at once.
- Your controls on foot are now listed down the left of the screen, one to a line, where a vehicle's go, and they stay there rather than fading away. In a vehicle its own controls take their place.
- Next and previous weapon are one line in the controls list now, "switch weapon", shown as the scroll wheel or the D-pad's left and right.
- Settings' Display tab has a Hide controls switch, which hides the controls list down the left, on foot and in vehicles.
- The time of day is gone from the card beside the clock, which now shows just the day and season. It's in the debug menu's Info pane instead, as a clock time (and whether time's paused) beside the time of day.

### Profiler

- The debug menu's Overlays have a Profiler: a graph of each frame's time, split by what took it (players, goblins, traffic, the world being built, destruction, drawing, online play), the busiest parts of each, what's being drawn, memory, how many of everything there is, and the last few slow frames with what was happening at the time (a building coming down, a blast, a car going up). It's off until switched on, and hidden in Show / hide until you show it. Beside the CPU's time it shows GPU / wait: the rest of each frame, mostly the graphics card drawing it, so a slow frame with a low CPU time means the graphics card is what's holding it up.

### Drivers

- Everyone at the wheel is dressed as themselves, in their own colours, hats, glasses and the rest, instead of a plain green head, and whoever you haul out or leave in a wreck is dressed the same. Police drivers are in blue, and your own goblin shows at the wheel of whatever you drive.

### Switching weapons

- The weapon bar above your hearts now shows your weapons as a row of little pictures of each one, the one in hand lit up, with landmines and grenades showing how many you have.
- R no longer switches weapons (the mouse wheel does), and the weapon bar no longer lists buttons: just your weapons and grenades.
- Grenades are now a weapon like the others: switch to them and attack to throw one, overarm, with the grenade in your hand until it goes. Stomp no longer throws them. Throw your last and you're back to your next weapon.
- The rounds left in your gun, and the reload prompt, are now in the bottom right corner in big numbers, turning red when the magazine's empty.
- As a goblin, the mouse wheel and the D-pad now go both ways through your weapons: wheel down or D-pad right for the next, wheel up or D-pad left for the one before. Both can be changed in the Controls tab.
- Push to talk no longer has a controller button by default (D-pad left was it): give it one in the Controls tab if you play online with a controller.
- Your weapon in first person no longer shakes as you turn when you're a long way from where you started. Everything close to you is drawn steadier out there too.

### Ruined towns

- A town you've wiped out stays dead. Traffic no longer drives into it: cars on the roads in turn back or head the other way, and none come off the motorway into it. Nobody turns up there, the shops have no staff, nothing's parked, no one's sent out to it, and anyone left wandering about slips away once you're not looking.

### Nuclear meltdown

- Bring down a reactor at a nuclear power station and the siren sounds. A few seconds later the whole place goes up: a blinding flash, a fireball and a shockwave that runs out across the town, flattening it as it goes. The middle is left a scorched crater ringed with rubble, the streets round it are levelled to the ground with a few stumps of wall standing, and further out buildings lose their top floors and the side that faced the blast, and some come down. Fires burn round the edge under a mushroom cloud.
- Anything caught in it is hurt by how close it was: near the middle there's nothing left of anyone, and further out you're knocked about. Cars, gas pumps and mines in the middle are simply gone rather than setting each other off.
- The game keeps running smoothly while it happens, and the crater is saved with the world and seen the same by everyone playing online.
- The Testing Environment has a Big blast button, with a slider for its size, to set one off ahead of you.
- The crater's rim of rubble now sits on the ground, so it no longer hangs in the air on uneven ground or where two craters overlap.
- Across the flattened town grass is burnt to dirt, streets are broken up in patches of rubble, and the buildings it brings down leave heaps of rubble behind.
- The capitol's lawns, stadium pitches, plazas, courts and railways are scarred too: lawns and pitches burnt to dirt, paving and track beds broken up, the rails and sleepers torn up, and rubble left on what's still standing of a stadium's stands.
- Snow melts wherever the blast reaches, off the ground, the rooftops and anyone or anything caught in it. If it's still snowing, fresh snow settles on the crater from bare ground, and the melted snow stays melted in a save and online.
- Seen from far off, a flattened town now looks flattened: the buildings it took are gone or left as low heaps, the ones further out are cut down to what's left of them, the ground is scorched and the trees are gone, rather than the whole town still standing on the horizon.
- Any building brought down or badly smashed, nuke or no nuke, now looks that way from a distance too, even from the furthest edge of the view.

### Nuke Launcher

- A new weapon for goblins, picked in the Loadout: a launcher with a nuclear warhead on the front. It lobs the warhead slowly in a shallow arc, and wherever it lands the same blast as a meltdown goes off, smaller but still enough to flatten a few streets.
- Fire it level and it lands far enough off for you to live through it. Fire it at a wall in front of you and you won't.
- One warhead in the tube and two spares, with a long reload. Once the spares are gone it's empty, unless Infinite ammo is on. The weapon bar shows how many warheads it has left in all, as it does for landmines and grenades.
- The debug menu has a Nuke strength slider to make its blast smaller or bigger, up to twice the size of a meltdown.
- A warhead landing on or beside an aircraft carrier now tears into the ship itself, wherever it was fired from, not just when fired from its own deck. Hit near the middle, the carrier is lost and what's left of it sinks; further off it's holed, and can break up and sink as it does from any other smashing.
- A carrier's deck weapons now fall, wrecked, when the deck under them is blown away, and drop into the sea if there's nothing left below.
- Firing it into the sea no longer freezes the game for a moment: the warhead goes off as it hits the water rather than sinking to the sea bed.
- Smashing a ship's blocks no longer stalls the game for a few seconds the first time.

### Rocket Launcher

- The bazooka is gone, replaced by the Rocket Launcher, an anti-tank launcher with a sight. Fired as it is, its rocket flies straight and bursts on whatever it hits.
- Hold stomp to look down its sight. Keep a vehicle in the middle of it and the launcher growls as it tracks it, then locks on with a steady tone. A rocket fired while locked flies up and homes in on that vehicle, even if you've turned away or it moves.
- A car locked on with the lock button counts too.
- It hits vehicles harder than the bazooka did. A Loadout that had the bazooka switched on now has the Rocket Launcher.
- An enemy firing one at you while you're driving locks on to your vehicle and its rocket chases you.

### Swimming

- You now float at the surface instead of slowly sinking, so there's no need to keep paddling to stay up.
- Hold climb (C, controller LB) to dive, and let go to bob back up. Near a wall it still grabs on and climbs.
- A stroke at the surface throws you up far enough to climb out on to a one-block ledge.
- Gnash and Grizzle can now paddle upward with jump in the water, as Gus and Gertie do.
- Splashes and the wake while swimming are smaller, sized to whoever's swimming, and trail out behind you rather than in front, so they no longer spray across Gnash's and Grizzle's view.

### Mobile Gear on water

- With its boost on, the Mobile Gear skates across water at any speed, throwing up spray. Switch the boost off and it drops in with a splash.
- Skating over bushes and one-block bumps no longer shakes it up and down. It now eases over each step.

### Mobile Gear assault boost

- The assault boost no longer gets stuck in buildings and trees. Going through them at an angle it used to catch on the corners of the hole it made and stop dead; now it smashes straight on through. Boosting upward into a ceiling smashes through that too.
- During an assault boost, hold jump (Space) to climb and boost (C) to dive. Aiming down into a dive works properly now too, rather than sinking slowly.
- When an assault boost ends, the Mobile Gear keeps its speed and slows down over a second or so, rather than stopping almost at once.
- Skating flat out into a solid wall or building now smashes through it, as it was meant to, rather than stopping at it.
- The shoulder cannon no longer swings round to where it last fired when you press its button. It points where you're aiming while it braces.

### Fixes

- The game opens on a loading screen until the title screen is ready, so the pause menu, a blank background or the wrong font no longer flash up first.
- The minimap's arrow now shows which way you're facing while you're in a vehicle.
- The airliners have their windows and coloured stripe back.
- Online, a guest aiming up or down reaches the host again, so their shots go where they're looking rather than straight out level.
- Stadiums can be destroyed now. Smash their stands, the walls and roof behind them and the floodlight masts; the pitch doesn't count.
- Sports arenas count as destroyed once their walls, dome and stands are down, without having to dig up the floor as well.
- Aquariums no longer count their tanks' water, which can't be knocked out, so they no longer need most of their floor torn up before they count as destroyed.
- On the biggest universities, the library no longer runs into the gym and the science block, which left a corner of each cut off and half the science block's dome missing, so neither could ever count as destroyed.
- Where one building overlaps another (an armory's corner turrets over its drill hall), the hidden part no longer counts towards how much of the building is left.

### Lighting

- At night, lights now light up what's around them. Street lamps pool light on the pavement, neon signs throw their own colours across the street, lit windows glow on the walls and rooms beside them, and lamps, TVs and screens light the rooms they're in. Walls block the light, so it stays in the room or the street it's in. Smash a lamp or a sign and its light goes out.
- It's switched on or off with Advanced lighting in Settings' Performance tab. Off, the game looks and runs exactly as before.
- A building that's been destroyed or brought down goes dark: its windows, neon and signs stop glowing, and the pieces of it falling don't glow either.
- In fog, rain and snow at night, lit windows, neon, lamps and the light they cast now show through the murk as a soft glow, some way past where the buildings themselves disappear.
- In thick fog the sky and clouds are now lost in the fog too, so far-off towers no longer stand out as dark shapes against a clear sky.
- The debug menu has a Fog light slider for how strongly lights show through fog.
- Fires and campfires now light up the ground and walls around them at night, dimming as they die down.
- In fog at night, street lamps, lamps, fires and traffic lights now have a soft halo of light in the air around them, as real fog scatters light. The Halos slider in the debug menu sets how strong they are.
- Traffic lights now light the junction under them at night in red, amber or green, changing with the lights.
- Lit windows and neon signs now have a fainter halo in fog too, one for each patch of them rather than every window.
- Everything else that glows gets a halo in fog as well: vehicles' headlights, tail lights, indicators, hazard lights and the flashing light bars on police cars, fire engines and ambulances (the halos flash with them), lit signs, billboards and cinema marquees, level crossing lights, spell orbs, fireballs, explosions, lightning and the flames of jets and balloons.
- Moving cars' headlights now light up the road ahead of them at night.
- Lit signs, billboards, marquees and other glowing things that stay put now light up the ground and walls around them at night, as lamps do.
- Halos no longer show through walls: a lamp, screen or sign indoors, or windows round the far side of a building, get no halo unless you can see them.
- Skyscrapers' lit windows now get halos in fog, a long way off, and bigger patches of windows get brighter halos.
- Smoke and explosion flashes now fade into fog like everything else, instead of showing in front of it.
- Halos now fade in and out smoothly instead of flickering on and off as you look around. The Halo fade slider in the debug menu sets how long they take.
- A car's headlights no longer light the underside of an overpass it's driving over, or the road below it.
- Street lamps and lamps wiped out by a nuke no longer keep lighting the ground or glowing in the fog.
- Falling snow and rain now darken with the time of day instead of staying bright white at night.
- Halos no longer flicker as you turn the camera.
- Every debug menu setting is now remembered from one session to the next, including Stop time, the pause switches, Free cam (and where it was), the Rendering switches and the Interface switches. Turning on a hitbox switch no longer resets the other debug settings.
- The last few halos that still switched off abruptly (a light going dark, or many fading at once) now fade like the rest.
- Lamps and screens just behind a wall no longer get a halo poking through it.
- Cars' headlights now stay on when they stop, at the lights or in traffic, and only parked cars' are off.
- Lights now show through fog twice as strongly by default (Fog light 2×), with fainter halos (Halos 0.25×) that fade over a quarter of a second.
- Fireballs, explosions' flashes and other moving glowing things now light up the ground and walls around them as they go.
- Parked cars' headlights and tail lights now stay dark.
- The debug menu has on/off switches for Fog light and Halos.

### Trees and water in the distance

- Trees, ponds and lakes no longer pop up out of nowhere as you get close. Out past the full-detail city, the distant view now has every tree in its real spot, and up close each one becomes the real tree where it already stood.
- Further off, woods show as clumps of treetops, and ponds, park lakes and the theme park's boating lake show as water.
- Distant trees change colour with the seasons and lose their leaves in winter, like the near ones.
- Out in the countryside the distant view now shows farms' fields and orchards, and the farmhouses, barns and the buildings of country sites (power stations, bases, airports and airfields, mines, quarries, lumber camps, truck stops and the rest), rather than plain grass.

### Crashes

- Vehicles now crash by their weight. A bus ploughs on through a car and shoves it aside, while a car that hits a bus mostly stops dead. Hit a car on its back corner and it spins round; traffic spun out stops steering for a moment, then sets off again.
- Hit hard enough side-on, a tall vehicle such as a van tips over on its side, and is righted a little later.
- Something much heavier can throw a lighter vehicle up over its bonnet. Bicycles and scooters hit at speed throw their riders off and cartwheel away.
- Damage depends on how hard the hit really was, so a gentle nudge does nothing and a big one hurts, more for the lighter of the two.
- Your own car spins when hit too, but you keep steering.
- Walls: a glancing blow turns you off along the wall rather than stopping you, and whether you smash through depends on your weight as well as your speed, so a bus goes through where a car bounces off.
- Gus and Gertie trample cars with their weight: a motorbike spins away, a bus barely moves.
- Trains, planes, boats and ships crash by their weight too. A ship ramming a boat hardly feels it while the boat takes the lot, and a car that hits a train or a plane is knocked back and spun round by it.
- A car wrecked at speed that slides into another car knocks it aside instead of stopping dead, and one spinning as it's wrecked keeps spinning as it slides.

### Bicycles and scooters

- Four light vehicles out in the streets, ridden by goblins going about their day and parked along the kerbs: a bicycle, a kick scooter, the Gobway (a self-balancing two-wheeler) and a motor scooter. Each is ridden its own way.
- Bicycle: hold forward to pedal along easily, or tap right click (controller RT) in a steady rhythm to pedal hard and go much faster. Hard pedalling tires your legs, shown on the bike computer, and they come back as you ease off. Space is the back brake, left click rings the bell.
- Kick scooter: tap forward to kick off, again and again to build speed, then coast. Hold it and you kick every so often. Press and let go of right click to ollie. No display: it's a kick scooter.
- Gobway: lean forward to go and back to slow and reverse. It turns on the spot when standing still. Push it past its top speed and it tips you back and beeps. Its handlebar display shows the battery, your lean and a light that turns yellow when it's pushing back and red when the battery's low (then it goes at half speed).
- Motor scooter: twist and go, quick off the line and easing off near the top. Right click flicks the indicators on toward the way you're steering, and again turns them off. Its round dial has a fuel gauge, and running dry leaves it spluttering along.
- They're light: hit a wall fast and you go over the bars.

### New vehicles

- Supercars: low, wide and very fast. Now and then one turns up in the traffic, tearing along the motorways well over the limit. Get in and it reaches over 60 a second, more than twice a car's top speed, so mind the walls. It steers a little less sharply the faster it goes.
- Forklifts: parked out in a factory's yard by the loading docks, between the lorries. Slow, steered by their back wheels.
- Tractors: parked on farms, one out in front of the barn and often another on the grass by the field, red on some farms and green on others. Get in and trundle off: slow, but they pull away steadily. Also in the debug menu's vehicle list.
- Hovercraft: rides over water just as it does over land, straight off the beach and out to sea, and slides round its turns. Debug menu only, for now.
- Fighter jet: flies like the airliner but far harder and faster, rolling and pulling hard and topping out at nearly twice the speed. Left click (controller RB) holds the cannon, right click (controller RT) fires a missile, homing on whatever you've locked on to with Q (controller R3). Debug menu only, for now.
- Hot-air balloon: Space (controller A) lights the burner and it rises, C (controller LB) vents it and it sinks, and left alone it cools and slowly settles. Moving nudges it gently the way you're looking. You can stand on top of the envelope. Shoot it and the envelope tears and the basket drops. Debug menu only, for now.
- All five are in the debug menu's vehicle list, and solid against every other vehicle like the rest.
- Airliners are bigger, about half as long again, to sit in proportion with the rest of the city's vehicles (about two-thirds of the real thing, as the cars, buses and tanks are). The fighter jet is in the same proportion, a little longer than a tank.

### Airports and airfields

- Airports have been rebuilt, bigger (16 by 8 blocks), and now sit just outside the big cities, one at most to a city, where one of its streets runs out of town straight to the terminal's drop-off road and car park.
- A terminal of six glass halls, each with check-in desks, a security checkpoint with metal detectors and bag scanners, and a departures lounge with its gate desk, coffee bar and seats looking out on the apron. Jet bridges reach out to the airliners parked at the gates. There's a control tower, three hangars, a fuel farm and a cargo shed.
- Security officers stand at each hall's checkpoint. They let you walk through, but hurt one and they all come for you.
- A runway with a parallel taxiway. Two airliners take turns flying: one taxis out, takes off and flies off over the horizon, the other comes in to land and taxis back to its stand, and neither moves while the other is using the runway.
- New: small country airfields out on the plains, with a grass strip, a windsock, a fuel pump, a hangar and a flying club's clubhouse (a desk, sofas, a briefing table and lockers, and a bathroom). Each has three two-seater planes: one flying circuits round the field, one tied down on the apron and one in the hangar.
- Two-seaters can be flown like the airliners: slower and lighter on the controls, they take off in a short run from grass and stall at much lower speeds.
- Every airport and airfield plane shows a pilot in the cockpit while it's flying or taxiing, and has a health bar.

### An aircraft carrier

- An aircraft carrier: 178 blocks long and 40 across its flight deck, about three-quarters the size of a real supercarrier. It gets a sea twice the size of the barge's, which grows away from you if a smaller one is already there.
- Every bit of it is real blocks you can walk through, fight in and smash, while it sails. From the top: the island on the starboard edge, with flight deck control, the flag bridge, the navigation bridge and Pri-Fly, the glassed-in top storey, then a roof with its mast; the flight deck, with the angled landing strip, its arresting wires and the catapult tracks painted on in thin lines like a highway's; the gallery deck under it, with ready rooms, the paraloft, the wardroom, catapult machinery, berths and stores; the hangar, one long bay split in three by open fire doors, with the elevator bays open to the sea; and the lower deck, with the mess deck, the galley, sick bay, the Goblin Intelligence Centre, berthing, the armoury, a glowing reactor room and the stores.
- It's furnished throughout with proper furniture rather than blocks, carried along with it as it sails: two-tier bunks and lockers in the berths, long tables and benches on the mess deck, fridges, ranges and sinks in the galley, beds, monitors and drips in the sick bay, desks and swivel chairs at the Intelligence Centre's screens, gun racks and ammo boxes in the armoury, sofas and tables in the lounges and the wardroom, rows of seats in the ready rooms, flight gear and kit racks in the paraloft, machinery, crates stacked in the stores, tool racks and fuel drums down the hangar's sides, and chairs on the island's bridges. It stays steady as the ship sails. Goblins go round it, but Gus and Gertie knock it flying as they barge through, and stomps, blasts and crashes topple it like any other furniture; smash the deck out from under something and it goes.
- Every doorway has a steel door that swings open as you or a goblin come up to it and closes behind you: each room's door off the corridors, the corridors' doors through the bulkheads, the stern door, the hangar's forward door and the island's door on to the flight deck.
- Swim to the stern and climb out on to the landing under the flight deck's overhang, then go in by the stern door. Stairs run between every deck, fore and aft, up through hatches on to the flight deck, and up through the island to its roof. Goblins chase you through it all, up and down the stairs.
- As Gnash or Grizzle, take the helm on the navigation bridge with F (controller Y) and drive it like a ship:
  - W and S ring the engine telegraph up and down its orders, one a press, with a bell: Back full, Back 1/3, Stop, Ahead 1/3, Ahead 2/3, Ahead full and Flank. It gathers way slowly toward the order, taking about forty seconds to work up to flank, 32 knots, and about thirty to stop again.
  - A and D put the rudder over a little at a time, and it stays where you leave it. The turn builds up slowly and keeps going while the rudder's over. C brings the rudder back amidships. The rudder only bites while it's moving.
  - The display shows the order, the speed in knots and where the rudder is.
  - The camera hangs well back and high, to take in the whole ship. R switches to the view from the bridge, through its windows, and back.
  - The engines keep to the last order when you let go of the helm, so you can set it going and walk about while it sails.
  - Run it into water too shallow for it and it runs aground: it grinds to a stop with a shudder, takes damage by how fast it hit (about a sixteenth of its health at flank), and its engines are rung down to Stop. Ring astern to back off.
  - It rams what it runs into: a boat, or the barge, takes five times the knock, and the carrier hardly feels it.
  - Bite sounds the horn.
- Vehicles can go aboard. Spawn cars, tanks and helicopters from the debug menu while you're on the flight deck and they're parked on it; they ride along as it sails, can be driven about the deck, and fly or drive off its edge into the world. Fly a helicopter over the deck and let it down to land on it. A tank's shells and a helicopter's guns aim where you look from aboard and fly on out over the side. (A Mobile Gear spawned there stands on the deck too, and you can climb into it from the deck; planes and balloons are put out in the world beside it.)
- Gnash's guns and grenades aim properly from aboard.
- Sailors and marines drop their rifles when Gnash or Grizzle kills them (marines drop grenades too), as preppers, militiamen and soldiers do. Before, they dropped nothing.
- Weapons and grenades dropped aboard the carrier or the barge show on the deck where the goblin fell. Before, they were left out of sight, so nothing seemed to drop.
- It has a crew now. Deck crew in coloured jerseys (yellow, green, blue, red, purple, white and brown, with helmets to match) work the flight deck, sailors go about the hangar, the gallery deck and the lower deck, and marines stand watch on the flight deck, the bridge and below. They come out as you get near and stroll between their spots while it's quiet.
- Board it, bring a vehicle in close, or hurt one of them and it goes to general quarters: a klaxon sounds, the deck crew scatter, marines and sailors hunt you through the ship with their rifles (marines throw grenades too), and a sailor runs to each deck weapon and opens up on you. It stands down when you've been well away for half a minute. In Peaceful mode they leave you be.
- Six deck weapons stand on the flight deck's edges, two of each kind, and they fire on whatever comes at the ship: rockets and missiles first, then aircraft, then vehicles, then you on foot (the Sea Sparrow only bothers with vehicles and aircraft). They don't fire at anything on the ship itself.
  - The CIWS (Phalanx) spins up and pours out a fast stream of rounds, and shoots rockets and missiles out of the air. It overheats if you hold it down too long.
  - The Sea Sparrow launcher fires big, slow-turning homing missiles that hit hard, eight to a load. Lock on first.
  - The RAM launcher fires small, quick missiles at whatever's nearest the crosshair, 21 to a load.
  - The Sea Sparrow and RAM launchers have proper models now. The Sea Sparrow is a turntable with two arms holding a pair of white four-cell launcher boxes, and the RAM is a squat launcher with a 21-cell face and seeker pods. The covers on their cells come off one by one as they fire, and they're all back on once it's reloaded.
- Any goblin can take a deck weapon's seat with F (controller Y), crewed or not: whoever was manning it is thrown off, angry, and the ship goes to general quarters. Bite fires.
- Sailors, marines and deck crew are also in the debug menu's goblin list.
- It can be sunk, but only by wrecking its hull: the decks, the island and the flight deck can be smashed to pieces without sinking it. Its health is how much of its hull is left. Cut right through the hull anywhere (even a narrow cut will do, as long as it goes all the way through) and the ship snaps in two there, with a blast all along the break and a long groan of steel. The shorter end breaks off and goes down while the rest stays afloat, and you can do it again and again. The piece that's going stays level for a while, so you can walk across on to it from the rest, or jump or climb on to it, and ride it down until the water reaches you. After a few seconds it drifts away from the rest, and once nobody's on it, its far end tips under and it's gone. Lose too much of the hull altogether and the rest goes down too. Shells, rockets and blasts from outside count by the holes they blow, and the hit itself does nothing, and neither does running aground. (The barge still takes damage from hits as before.)
- Bullets work across its side now: rounds from outside (a helicopter's gun, the Mobile Gear's rifle on its deck, Gnash's rifle from the shore) break its blocks and hit the goblins aboard, and rounds fired from aboard hit what's out in the world past the side.
- The Mobile Gear's Heat Cleaver works on the carrier now: it cuts through its blocks, and through goblins and vehicles aboard, whether you're stood on its deck or swinging at it from alongside.
- A RAM or Sea Sparrow missile you fire from one of its deck weapons can hit the carrier itself now. (The crew's missiles still never touch it.)
- Its deck weapons are targets in their own right, like small vehicles bolted to the deck: lock on to them from a vehicle or the Mobile Gear, and shoot, blast or ram them. Each has its own health; wrecked, it goes up in a blast and smoke, its gunner is thrown off, and it's left a blackened, lopsided wreck that nobody can man.
- Eight fighter jets are parked on the flight deck, along the starboard side and the port bow.
  - Climb into one with F (controller Y) and fly it like any jet.
  - Catapults: taxi on to the start of one of the four tracks (two at the bow, two in the waist) and stop there, and it hooks on. Open the throttle all the way and it holds you for a moment, then flings you down the track and off the bow at flying speed.
  - Landing: press R (the weapon button) to lower the hook (any jet has one, so a jet from the debug menu can land on it too), and come in low and slow over the stern along the angled strip. Catch one of the four wires and you're pulled up in a few lengths. Miss them (or forget the hook) and you'll need full power to go round again before the deck runs out.
  - They ride along with the ship while it sails, and they're carried into the world when you fly off.
- At general quarters, pilots run to the parked jets. Each jet is towed to a free catapult and launched, and it goes after you: cannon passes up close and missiles from further off. After a while, or out of missiles, it flies round behind the stern, lines up on the angled strip, comes down the glide slope with its hook down and catches a wire. Then it's towed back to its spot, and its pilot heads below. A jet that misses the wires goes round and tries again. The carrier's own anti-missile guns leave its jets' missiles alone, and its jets don't run into each other on the deck.
- Out in the world now, not just the Testing Environment: one lies at anchor in open water off each naval base, crewed, armed and with its jets on deck, ready for you to swim out and board. In the Testing Environment it's still in the debug menu's vehicle list, on a sea of its own.
- Each one remembers everything. Leave it (sailed off somewhere, holed, its deck weapons wrecked, its jets moved or shot down, its furniture knocked about, broken in two) and it's just as you left it when you come back, after reloading the game too. Sink it and it's gone for good. Jets its own pilots were flying when you left are back on deck; one you flew off and left somewhere else is gone.
- Online, everyone sees the same carrier, as remembered, including a player who joins later.

### A barge you can walk around (Testing Environment)

- The first step toward an aircraft carrier: a test barge, in the debug menu's vehicle list (Testing Environment only for now). Spawning it lays out a square of deep sea ahead of you, if there isn't one yet, and floats the barge on it.
- It's built of real blocks, like a building, so everything works aboard it while it sails and turns: walking, jumping, climbing, fighting, and smashing holes in its deck. A wheelhouse at the stern has steel stairs up to its roof, a rail runs round the deck, and crates are stacked on the foredeck.
- Swim out and climb aboard up the steps of the swim platform at the stern, or jump down on to the deck from above. Swim away from it and you're back in the open sea.
- As Gnash or Grizzle, stand at the helm inside the wheelhouse's front window and press F (controller Y) to take the controls: it's driven the same way as the aircraft carrier, with the engine telegraph and the rudder, but it's much quicker to speed up, slow down and turn.
- Goblins aboard chase you round the deck as anywhere else, and goblins in the sea swim out to it and climb aboard after you.
- Online co-op: everyone in the game sees the barge (and the aircraft carrier) where the host has it, and can climb aboard, walk about on it, stand at the helm and sail it, smash holes in it and go down with it. On the aircraft carrier everyone sees the deck weapons turn, fire and get wrecked, and can man one; the jets taxi, launch and land; furniture knocked over aboard falls for everyone; and when the carrier breaks in two, everyone sees the same break and the end that sinks. The bridge view at the helm works for everyone too.

### Mobile Gear (Testing Environment)

- A new vehicle to try out in the Testing Environment: the Mobile Gear, an armoured walker eight blocks tall. Pick it from the vehicle buttons in the Testing Environment tab and it's set down in front of you. Only Gnash and Grizzle can pilot it for now.
- Walk up and press F (controller Y) to climb in. Hold F for half a second to climb out, so a stray tap won't throw you out mid-fight.
- It moves where the camera points, with the view from behind and above it so the crosshair sits in the middle of the screen and you can see over its head. On foot it sets off slowly and builds up into a jog, its strides lengthening and its arms swinging, stepping whichever way you're going, backwards and sideways included. Standing still, its legs stay planted as you look around until its body has turned too far on them, then they step round to catch up. Press C (controller B) to switch boost on and it drops into a wide, braced crouch and skates along the ground three times as fast, at no cost. Everything is about a fifth faster than it was.
- Shift (controller X) is a quick boost: a sharp burst in the direction you're holding, or straight back with nothing held, taken in the same braced skating crouch as boosting, then easing off smoothly rather than stopping dead. Each one costs energy.
- Space (controller A) jumps: it dips into a quick crouch, pushes off, tucks its legs up and swings them out beneath it. Holding it flies upward on the thrusters. In the air it leans well into the way it's flying, its legs hang nearly straight, swept back behind it the faster it goes, and its back and calf thrusters tip down to hold it up. With boost on in the air it glides instead of dropping.
- Thrusters run on the energy gauge, a thin bar right across the bottom of the lock box round the crosshair. Empty it and it redlines: the bar flashes red and you can't boost or fly until it recovers. Energy comes back quickly once you stop drawing on it, and faster on the ground.
- It leans into the way it's going, and its thrusters fire from whichever side pushes it there: the back ones going forward, the side ones strafing, the chest ones going backwards. Its legs fold up smoothly as it leaves the ground and its feet stay planted flat, up and down steps too. Skating over a pit, its feet ease over the gap rather than dropping to the bottom. Its thruster flames taper to a point.
- It steps up one-block ledges on foot and two-block ledges while boosting. Run into a wall or a building while boosting and it smashes a hole and carries on; at full boost it ploughs straight through with barely a stumble. Walking into one just stops it. Anything small in its way gets trampled, and a hard landing knocks goblins over.
- It's armed, with a weapon on each trigger. Each has its own load and reloads by itself once it's empty. Just left of the speedometer, each weapon's button, what it has loaded and its name are laid out as they're carried (shoulders above, arms below), in a panel that keeps the same size whatever it says, and up either side of the lock box round the crosshair a tall gauge for each weapon shows how full it is, or how far along its reload is. The gauges and the energy bar are see-through, so they don't hide what you're aiming at:
  - Right click (controller RB): the Rivet Rifle in its right hand. Hold it for a steady stream of rounds. Its rounds chip at walls: about half the time a round breaks the block it hits.
  - Left click (controller LB): the Heat Cleaver on its left arm. It lunges forward (at a locked target if one's close, ending with it in reach), easing smoothly off rather than halting, then swings. The lunge adds to however you're already moving, so walking or boosting you keep going through the attack. It reaches across to its right side, its whole upper body turning with it and its right arm lifting out of the way, the blade ignites from its left hand, a flat blade held level, and it whips the blade from right to left in a wide, level arc round in front of it that cuts down goblins, tears into vehicles and slices clean through walls. The swing follows your aim: locked on to something low, or looking down, it bends forward at the hips and slices downward, so it can reach goblins below it and cut into the ground; aimed high it leans back and slices upward. The blade retracts into its hand as it settles back. It needs a moment to cool between swings.
  - Q (controller LT): the Swarm Pod on its left shoulder. Hold it and the pod locks on to whatever's in the lock box, up to four locks, then let go and a homing missile flies at each. With nothing locked, a tap fires one where you're aiming.
  - E (controller RT): the Breaker Cannon on its right shoulder. On the ground it stops, braces and swings the cannon over its shoulder before firing a heavy shell that blasts a crater. In the air it fires at once and the kick shoves it backwards. It sits up on a post, so firing low it clears the Gear's own chest.
- Lock-on: anything in the box round the crosshair is picked out by itself, and the rifle and blade aim at it, leading a moving target. Middle click (controller R3) holds on to it with a hard lock, and the camera turns to keep it in view while you move round it. Press it again to let go.
- It has 600 health. Wreck it and you're thrown out.
- X (controller L3) is the assault boost. It crouches and glows for a moment with a rising whine, then dashes off fast straight where you're aiming, up or down too, turning only slowly after your aim. Its weapons still fire on the way. It costs a chunk of energy to start and keeps drawing on it, and it smashes straight through walls. Press it again, or pull back, to stop.
- Press it again near the target you're locked on to and it flies at it with a kick instead: not much damage, but it'll nearly always stagger what it hits.
- Staggering: every hit fills a target's impact meter, which drains again once the hits stop. A full meter staggers it for 2 seconds: it can't move or shoot, and takes half again as much damage. Heavy blows (the kick, the Breaker Cannon, the Heat Cleaver) fill it faster. Tanks, helicopters and the Mobile Gear itself can all be staggered.
- Your own impact meter is the thinner bar under the energy bar, with STAGGERED flashing under it while you are. A locked tank or helicopter shows its health and its impact meter under its bracket.
- R (controller D-pad down) uses a repair kit, putting back 35% of its health over a second. Each Mobile Gear carries three, and the controls list on the left says how many are left.
- Co-op: each player can climb into a Mobile Gear of their own, and two of them bump into each other rather than walking through.
- Online: a guest sees the host's Mobile Gears move, stride, fire their thrusters and swing their weapons, and can climb in and pilot one, with its own display.
- Redlined, its thrusters cough and sputter until the energy comes back.
- Its thrusters make a steady roar while they burn, instead of a string of clicks. It's quiet, and swells and dies away with the flames.
- It gets going quicker from a standstill, and no longer gets stuck walking slowly into a step or a ledge (it used to end up wedged in it, and only a jump or a quick boost got it free).
- Its lock-on picks out tanks, helicopters, an aircraft carrier's deck weapons and its jets in the air twice as far off as goblins, and holds a lock on them that far too.
- Pick its loadout in the Testing Environment tab, under "Mobile Gear loadout": each of its four weapon slots has a second choice. The left arm can carry a second Rivet Rifle instead of the Heat Cleaver; the right arm a Scrap Shotgun (a spread of pellets, short-ranged and hard-hitting); the left shoulder a Rocket Volley (a stream of unguided rockets, no locking needed); and the right shoulder a Clod Lobber (shells lobbed high on to whatever you aim at, more of them than the cannon and no bracing). Your choice is remembered, and only Mobile Gears spawned after it carry it.
- Its controls can be rebound in Settings' Controls tab, in their own "Piloting a Mobile Gear" section. The weapon buttons are now named by slot (left arm, right shoulder and so on), since the loadout decides what's in each.
- Mobile Gears aren't kept when you leave the Testing Environment.
- While you're piloting, the controls line for on foot is hidden.
- Getting into any vehicle or gun seat no longer pops up a card of its controls on the right: they're all in the list down the left, including a helicopter's climb and drop, flying a plane, and the fire buttons.
- The Mobile Gear is now solid against boats (it used to walk straight through them) and every other vehicle, and can stand on any of them: a boat, a train, a plane, a tank, another Mobile Gear. Stood on something that moves, it's carried along.
- Its guns now fire from the ends of their barrels wherever the arms happen to be pointing, and the arms swing round smoothly on to what they're aiming at instead of snapping between positions.
- Its thrusters are a little louder.
- Every vehicle can now be driven. Subway trains: climb in at a station and drive one round its loop, forwards or back. A rowboat pulled up on the beach, or a ship in a dry dock, is pushed off into the nearest open water as you climb in.

### Goblin loadout

- Playing as Gnash or Grizzle, the Character tab now shows a Loadout in place of the hippos' abilities: pick which weapons he starts with (club, dagger, handgun, rifle) and how many grenades, from none to 9.
- At first it's as before: just the club and no grenades. He always keeps at least one weapon, and anything else you can still take off the enemies you kill.
- Each player has their own loadout, kept between visits, and in split screen player two picks theirs from their own pause menu. Gnash and Grizzle share it, as they share everything else.
- Changing it while playing re-arms your goblin at once.
- New weapon: the Fireball Spellbook. Cultists carry it now, an open book in one hand, and conjure their fireballs out of the other. Kill one as Gnash or Grizzle and it drops the book; pick it up, or choose it in the Loadout. Once you have the book, cultists drop their ritual dagger instead. Left click (controller RB) conjures a fireball in your free hand for a moment, then hurls it where you're aiming, bending gently after the nearest enemy (or another player, with PvP on). It's slow to come again, about three seconds, and does the same damage as a cultist's.
- An enemy you kill now drops the first weapon it carries that you haven't got yet, rather than nothing once you have its first one.
- Fireballs now burst on a vehicle in their way and damage it, as bullets do, instead of flying straight through.

### New weapons and reloading

- Seven new weapons for Gnash and Grizzle, each in the Loadout and dropped by any enemy that carries one:
  - Katana: a quick, wide cut from high on the right down across to the left, wide enough to catch two goblins side by side.
  - Large Club: heaved up over the shoulder, held at the top for a beat, then slammed into the ground in front of you. Slow, but it hits hard, dents cars badly and shakes the ground.
  - Shotgun: eight pellets a shot, brutal close up and little use far off. The pump racks back and forward after every shot.
  - Assault Rifle: hold the button and it keeps firing. The view climbs a little with each shot, so pull it back down.
  - Sniper Rifle: one heavy round at a time, from much further than anything else, with the bolt worked between shots. Hold right click (controller RT) to look down its scope: the view narrows right in, aiming slows to match, and the round goes exactly where the crosshair is. Fired without the scope, it strays a little off the middle. With the sniper in hand, right click is the scope rather than a grenade.
  - Bazooka: a rocket off the shoulder that bursts on whatever it meets, goblins, vehicles or walls, knocking out a crater. One shot, then a slow reload.
  - Landmines: carried as a pile, like grenades (pick how many in the Loadout, up to 6). Hold them in hand and attack to crouch and press one into the ground just ahead. It arms after a second, blinking red, then goes off under the first enemy, vehicle or player over it, you too once you've stepped off it.
- Landmines can be set off on purpose, armed or not: shoot one, hit it with any attack (a club, a bite, a stomp, a roll), catch it in a blast or a fireball, or drive over it in anything from a car to a tank, a landed helicopter or a Mobile Gear. A mine going off sets off any others in its blast.
- Guns now have magazines and reload. The handgun holds 8, the rifle 5, the shotgun 6, the assault rifle 30, the sniper rifle 5 and the bazooka 1. X (controller D-pad down) reloads; firing the last round, or attacking with it empty, reloads by itself. Switching weapons stops a reload, and each gun keeps what's left in it. The weapon bar shows the rounds left and when it's reloading.
- Reloads are animated in your own view (the magazine dropped out and a new one slapped in, shells pushed in one by one, the rocket slid into the tube) and on your goblin as the others see him.
- Enemies reload too: police officers, militia, preppers, soldiers, sailors and marines stop to change magazines once they've emptied their guns. One that also carries a blade or club drops the reload to fight you if you come close.
- None of the enemies carry the new weapons yet, but any of them can: an assault rifle is fired in bursts of four, a shotgun's pellets and a bazooka's rockets come at you as they do from yours, and one carrying landmines kneels to plant them in your path.
- Melee weapons now each have their own wind-up and follow-through on the enemies who swing them, so a heavy weapon's blow is slower to come and slower to recover from.

### PvP

- A new PvP switch in Settings' Multiplayer tab, off unless you turn it on. With it on, players can fight each other, in split screen or online, whoever they're playing as.
- Lock on to another player as you would a goblin, on foot, from a tank or helicopter, or with a Mobile Gear's lock box, and its missiles home in on them. A player in a vehicle is locked on as the vehicle.
- Every attack lands on other players: bites and uppercuts, stomps, ground pounds, ground spikes, trampling, rolls, dashes, blast dashes and blast long jumps, and Gnash's club, dagger, guns and grenades. A hippo's blows hit another player for about a third of what they do to a goblin, so a fight lasts a while.
- Vehicles too: run another player down in a car or a tank, shoot them with a tank's or helicopter's guns, shells and rockets, or with a Mobile Gear's rifle, blade, missiles and cannon (it tramples them as well).
- A player killed by another is told who did it, the winner scores 500 points, and the obituaries name the killer. You get up again as usual.
- Online, the host's switch decides for everyone. A guest's PvP switch shows the host's choice and can't be changed.

### Vehicle controls

- In every vehicle, its controls are listed down the left side of the screen, one to a line, instead of along the bottom. The controls line for on foot is hidden while you drive.
- Every kind of vehicle has its own set of controls, each with its own section in Controls to rebind: cars and trucks, the forklift, the tractor, the tank, the helicopter, planes, boats and ships, trains and the hot-air balloon, as the Mobile Gear already had. Keys only clash within the same set, so the same key can do different things in different vehicles. Steering and the throttle are still the walking keys and the left stick; Get in / out, Lock on and the online chat keys work everywhere.
- On a controller, the triggers are now an analog throttle and brake in cars: squeeze RT to go, LT to brake and reverse.
- Planes: on the keyboard the throttle is now Left Shift and C (Space is the brakes); on a controller RT and LT. Lock on in a plane is the middle mouse button (R3), so Q and E are free for the rudder.
- Tanks fire with RT on a controller, helicopters fire their gun with RT and rockets with LT, and LB and RB descend and climb.
- The Speedometer switch is now Vehicle instruments.
- The two-seater plane's and the airliner's instruments now have a throttle gauge, like the boats'.
- Every vehicle has instruments of its own in the bottom-right corner in place of the one speedometer: a dashboard with a rev counter for cars, a digital display that shows the lean on motorcycles, a truck dial with an air-pressure gauge, a fan and slip gauge on the hovercraft, the mast height, tilt and tip risk on the forklift, the gear range and implement on the tractor, a turret and hull compass on the tank, an artificial horizon with height and airspeed on the helicopter, round dials in the two-seater, a glass cockpit display in the airliner, an engine telegraph and rudder on boats and ships, oars on the rowing boat, a brake and power lever on trains and the wind at each height in the balloon. The fighter jet's display is drawn over the whole view, like a real head-up display.
- Speeds are in km/h on land and knots on the water and in the air.
- The forklift's forks work. Hold Space to raise them and C to lower them (RB and LB on a controller), and hold Left Shift (X) with either to tilt the mast. Raise them under a crate, a goblin or a light car and it comes up with you. Lower it on to anything, a ledge, a roof or the ground, and it's set down there. Drive at a goblin with the forks up and they spear it. The forklift steers with its back wheels, so it turns almost on the spot with its tail swinging wide, and it beeps when it reverses. Take a sharp turn with a load held high and it tips over on its side, throwing you out; get back in to rock it back on to its wheels.
- Lifting a car on the forklift no longer sends it sliding backwards: the car and the forklift were shoving each other apart every moment. A car on the forks now stays put and the forklift drives off with it.
- The forklift can lift players too. Stand on the forks, as Gus, Gertie, Gnash or Grizzle, while someone raises them and up you go, carried along as it drives. The instruments show who's on board (a hippo weighs more than a car, so mind the tip risk). Step or jump off whenever you like.
- Theme park rides and zoo animals have health bars (Health bars, in Settings' Display tab), like every other vehicle: each coaster car, the Ferris wheel and each of its gondolas, the carousel, and every animal.
- The tractor has a hand throttle: R steps it up through low, middle and high, Left Shift steps it down (D-pad right and down on a controller), and it holds that speed with nothing pressed. Braking knocks it off.
- The tractor carries a plough or a mower on its hitch (right click, or LB, swaps them). Lower it with Space (RB). The plough turns grass to dirt behind you and flings goblins aside; the mower makes short work of any goblin it catches. Both cut down flowers and slow the tractor while they work. An empty hitch lowered on a road scrapes and throws sparks.
- Cars, vans, trucks and motorcycles now slide: where you're going only comes round to where you point as fast as the tyres grip, and they grip less on grass, sand, snow and ice. Steering eases off at speed, so changing lanes on the motorway is steadier. On the keyboard the throttle comes on over a moment rather than all at once.
- Space (RB) is the handbrake. Hold it through a turn above about 25 km/h to drift: sparks fly off the back tyres as a charge builds in three stages, yellow, orange and red, shown round the speedometer. Let go for a boost of half a second, a second and a bit, or two seconds. Lorries, buses, trucks and fire engines are too heavy to drift: they just slide and slow down.
- Right click (LB) is each vehicle's own special: a car flashes its headlights, dazzling goblins in front for a moment; a supercar burns nitro, which drifting fills back up; a motorcycle pulls a wheelie (with the throttle) or a stoppie; a four-wheeler or technical hops when you let go; a van, pickup, news van or motorhome puts its hazard lights on; a truck, lorry or bus works its air brakes; and a police car, ambulance or fire engine turns its siren on, and the traffic pulls over to let you by.
- Supercar launch control: hold the handbrake and the throttle at a standstill, then let the handbrake go for a perfect start.
- Hold C (click the right stick) to look behind you.
- In the air, A and D still turn a car and W and S tip its nose, so you can straighten it up before you land.
- Crash a motorcycle into a wall fast enough and you go flying off it.
- The plane's throttle and the ship's engine order and rudder are now shown on their instruments rather than in the list of controls.
- Planes fly properly in three dimensions now: roll right round, loop, fly upside down and knife-edge. Pull too hard when slow and the wing stalls, the nose drops and a wing goes down with it.
- Two ways to fly, picked under Plane controls in Settings' Controls tab: Mouse-aim (point the camera where you want to go and the plane rolls and pulls itself there, keeping out of stalls and off the ground; W and S are the throttle, A and D roll by hand, hold X to look round without turning) and Direct (W and S pitch, A and D roll, Left Shift and C the throttle, Q and E the rudder; on a controller the left stick, RT and LT the throttle, LB and RB the rudder). Auto picks Mouse-aim on a mouse and Direct on a controller. Let go of the stick in Direct and the wings come level and the plane holds its height.
- Space is the wheel brakes on the ground and the airbrake in the air. R raises and lowers the undercarriage (the jet's R is still its hook). Land with the gear up and you slide in on the belly: you'll walk away, but that plane won't fly again.
- The two-seater rolls quickly and loops easily, and right click turns on a smoke trail for skywriting.
- The airliner is heavy and turns wide. Right click switches on the autopilot, which holds your height and heading (with a chime); touch the stick and it lets go. Pull it too hard and the wings creak, then start to give.
- The fighter jet rolls fast and holds its speed through turns. Hold Left Shift at full throttle for the afterburner, until it overheats; tap A or D twice for a barrel roll; pull hard and the edges of the view grey out.
- Tanks are heavy now: they take a moment to get going and to stop. A and D turn them on their tracks, spinning on the spot when standing still, with the turns widening as they pick up speed.
- Left Shift (controller left stick click) steps the tank's cruise through slow, half and full, and it keeps going at that speed with nothing pressed. S knocks it off.
- The tank's aim spreads while it moves or the turret swings, shown by the crosshair growing, and settles about a second after it stops. A ring round the crosshair fills as the gun reloads.
- R (D-pad right) swaps the tank's shells: HE blows a wide crater, AP punches a narrow tunnel deep through walls and does twice the damage to vehicles.
- Hold right click (LT) for the tank's gunsight: the view from the turret, zoomed in, with range marks. C (LB) is hull lock, holding the turret straight ahead so you can look round without it swinging.
- A tank's hull tilts with the ground it's on, over ramps and rubble.
- Helicopters have weight: they tip into a move before the speed builds, and let go they flare nose-up and settle into a hover.
- R (D-pad right) switches a helicopter to Agile flying: W and S are the collective (climb and sink), A and D the pedals (it turns on the spot, the camera turning with it), and pointing the camera tilts it, so you can strafe sideways and pull pedal turns. R again goes back to Simple.
- Starting a helicopter, the rotor spools up with a rising whine before it'll lift off.
- Brought down to a quarter of its health, a helicopter's engine fails and it autorotates: it sinks, turning slowly, but you can still steer it, and holding Space near the ground flares it into a rough landing you'll survive if you aren't coming down too fast. The instrument shows ENGINE OUT.
- The main rotor is a weapon: brush it against goblins on a roof and it minces them. Clip a wall and it chips blocks out, but it hurts the helicopter too.
- A boat's throttle has notches now: tap W or S to step between astern, stop, slow, half and full (or hold to sweep through them), and it stays where you leave it while you look round. The triggers step it on a controller.
- Boats ride waves that grow with the wind, and lean into their turns. Speedboats and launches plane at speed: the bow lifts, they go faster, and cresting a wave throws them into the air.
- Space drops the anchor: under way, the boat stops hard and swings round on it. The aircraft carrier and the barge have an anchor too.
- The rowboat is rowed: left and right click pull each oar. Both together go straight, one alone turns it, and a steady rhythm goes faster. The pedalo is pedalled with W (faster tapped in rhythm) and steered with A and D.
- Right click is each boat's own special: a speedboat's boost, a launch's or ferry's horn blast that scatters goblins, the sailboat's boom swinging across to knock goblins overboard, the trawler's net hauling in swimming goblins, the tug's push mode for shoving moored boats about, the patrol boat's deck gun and the pedalo's bell.
- There's a wind now, slowly wandering round and stronger in storms. The sailboat goes fastest across it.
- Trains are driven with one lever: tap W for more power and S for more brake (five notches each way, or hold to sweep through them), and it stays where you leave it, so you can look round freely. A train carries its weight: it gathers speed slowly and takes real distance to stop. Space throws the emergency brake.
- The reverser (R) sets forward, neutral or reverse, but only once the train has stopped.
- Every bend has a safe speed, and the instrument shows the next one coming up. Take it too fast and the wheels squeal; far too fast and the train comes off the rails.
- Left click sounds the horn (hold it for a long blast) and right click rings the bell. Subway trains use the same lever.
- The hot-air balloon is steered by the wind now. There are four layers of it, by height (surface, low, middle and high), each blowing its own way and harder the higher you go: climb or sink into the one going where you want. Its instrument shows each layer's direction and which one you're in. The movement keys only trim the drift a little.
- The burner warms the envelope a moment behind, so start a climb early.
- Right click drops a sandbag: the balloon lifts a little, and the bag flattens any goblin it lands on. You have six.
- Left click lets down a rope. Hostile goblins grab it and climb up (three at most), weighing the balloon down, and any that reach the basket tear at it. Pull the rope up to shake off the ones still climbing. Another player can climb the rope too, holding climb.
- The Mobile Gear has its own instrument: a futuristic speed ring, its segments filling with speed, with a tag for what it's doing (walking, skating, in the air, assault boosting, or redlined with its energy gone), its climb rate, its height and a pip for each quick boost its energy will pay for.

### Wrecks keep going

- A vehicle destroyed on the move no longer stops dead. Its wreck skids, slides or falls on the way it was going, and the faster and heavier it was, the further it goes: a bus skids further than a car, a motorbike less.
- Shot down in the air, a helicopter, plane or hot-air balloon arcs down to the ground rather than dropping straight.
- A wreck ploughs through what's in its way, smashing the blocks as it goes. Glass and fences hardly slow it, brick and concrete take more, steel more still, and bedrock stops it flat. A plane brought down at speed into an office block ends up buried halfway into it; a car into a wall pushes in a block or so.
- A wrecked car now leaves its burnt-out shell lying where it ends up for a while, instead of vanishing on the spot.
- A wreck always comes to rest on whatever's under it, and if that's blown away later, down it drops. Anything carried on a wrecked forklift's forks comes down too.
- A train that loses a car grinds to a stop over a longer distance, as befits something that heavy.

### Pilots watch where they're going

- The aircraft carrier's fighter jets look ahead now and pull up or bank away from what's in front of them: the carrier's island, buildings, hills. Pulling away after a pass, they turn toward open sky instead of straight on into whatever's there.
- The military bases' helicopters climb over buildings and hills in their way instead of flying through them.
- They're not perfect: each pilot has their own skill, and now and then one reacts too late or doesn't see it, so you'll still see the odd jet hit the island.

### Map markers

- Mark a spot on the map: click it on the pause menu's Map tab (tap it on a touch screen; on a controller, pan the crosshair over it and press Y). A pin goes there and shows on your minimap too, or, while it's off the minimap's edge, an arrow on the rim points the way with how far it is. Click the pin again to take it away, or somewhere else to move it.
- In split screen each player has a marker of their own, set from their own pause menu and shown on their own minimap, in their own colour. Markers are kept for each world.
- The map is smooth to pan and zoom however much of the world you've explored. Zoomed right out, it can take a moment to fill in the first time.
- Pointing at an entry in the map's key now highlights it at any zoom, not just up close, without slowing the map down.

### Enemy hostility: Pacifist

- A new step at the far left of the Enemy hostility slider: Pacifist. Goblins can't be harmed at all, whatever hits them, and as with Passive nobody reacts to you. Vehicles and buildings still break.

### Debug menu

- Vehicles: pick any vehicle from the list and press Spawn, and one is set down ahead of you, parked and empty, ready to get into. It works in the ordinary game too, not just the Testing Environment: anywhere with a level patch of ground in front of you, and what you spawn stays where you left it.
- Infinite ammo: while it's on, nothing runs out. Guns and vehicle weapons never need reloading, and grenades and landmines are never used up, so a grenade can be thrown even with none left (the Mobile Gear's blade still has to cool between swings).
- Infinite stamina now keeps the Mobile Gear's energy bar full too, so it never redlines.
- Invulnerability now covers whatever you're driving, flying or manning too: a car, tank, helicopter, plane, boat, balloon, Mobile Gear or deck weapon takes no damage while you're in it, and nor does the carrier while you're at its helm (its blocks can still be smashed).
- The vehicle list scrolls all the way to the bottom now. The mouse wheel no longer jumps back as it scrolls, and opening the list scrolls the menu far enough to show all of it, so the last few vehicles (down to the aircraft carrier) can be reached with the mouse, the wheel, the keyboard or a controller.
- Time of day: a slider in the World section that sets the clock to any hour, 00:00 to 23:00. The day carries on from there as usual.
- Pause time of day and Pause weather: switches in the World section that stop the clock (and with it the day and season) or keep the current weather from changing. Online, the host's switches count for everyone.
- The two-seater plane and every kind of boat (rowboat, pedal boat, speedboat, launch, sailboat, fishing boat, tug, ferry, container ship and warship) are now in the vehicle list, here and in the Testing Environment. A boat is put in open water ahead of you; in the Testing Environment a sea is laid out for it.
- On a controller, stepping through the vehicle list keeps the highlighted vehicle in view.
- Opening the menu with ~ and then using a controller, or the other way round, no longer leaves it stuck or open twice: either one opens it, works it and closes it.
- The Info pane now shows the structure or site you're in or on, such as a fast food place and its brand, a park or a military base.
- The menu starts with just the most used switches shown (game speed, the World and Vehicles rows, the Player cheats and the overlays). The rest are still on the Show / hide tab, and anything you've already shown or hidden there stays as you left it.

### Bullets break blocks

- Goblins' rifle and handgun rounds stop at the first block in the way. They used to hit you through a wall if they'd taken aim before you ducked behind it.
- Rounds from guns, the Mobile Gear's rifle, Gnash's rifle and handgun, the helicopter's machine gun and the militia's mounted guns, now break the block they hit about half the time, so sustained fire slowly chews through cover.
- How likely a block is to break now depends on how tough it is: glass, buildings' windows, stained glass, signs, planks and the like break every time they're hit, logs and earth a little more often than not, and brick, concrete and metal still about half the time.

### Less prop pop-in

- Props out in the open (patio tables, beach and harbour gear, the stadium's fittings and the like) are now drawn out to 64 blocks, up from 34, and furniture indoors stays at 34 as before. The distance is now the same in every direction, so things on the diagonal no longer show up later than things straight ahead.
- Props now grow up out of the ground over a moment as they come into range, instead of suddenly appearing.
- New PROPS slider in Settings' Performance tab, under Render distance: set how far props are drawn, from 32 to 192 blocks. Furniture indoors goes about half as far as the setting.

### Weather

- Foggy weather now really closes in. The weather's fog used to shrink with the FAR VIEW setting, so with the view turned up it all but vanished; now fog, rain and snow limit how far you can see by the same number of blocks whatever the setting, with thick fog and blizzards down to about 30 blocks.
- Windy weather is gone.
- Rain streaks now always point the way the rain is moving. They used to lean only with the wind, so running, driving or flying through rain showed upright streaks sliding sideways; now they tip towards you as you go, and stretch out at speed.
- Tanks, helicopters, planes and Mobile Gears now gather snow on top as cars do, as deep as the snow on the ground while they stand out in the open. It blows off a plane in the air or a helicopter going fast.
- The main menu's "New city" button is now "New world".
- The save screens now call a save a world rather than a city: "New file: new world", "Export this world", the world seed under the menu, and the rest.

### Both hands on the gun

- Goblins now hold their guns in both hands. Police raise the handgun out in front of them with their other hand wrapped under the grip, and preppers, militiamen, soldiers, sailors and marines tuck the rifle's stock into the shoulder and hold it by the barrel, turning side-on to aim as a rifleman does. Before, the free hand just hung in the air beside the gun.
- A rifle that isn't being aimed is carried low across the body in both hands, rather than dangling from one.
- Gnash and Grizzle hold the handgun and rifle the same way, as the others see them, and in your own view your other hand now comes in from the bottom left to hold the rifle's barrel or the handgun's grip.

### Who's driving

- Get into a forklift or a tractor and your goblin is sat at the wheel where everyone can see him, the tractor's cab now having windows you can see through. In a pedal boat, a rowboat or a speedboat he sits in it, at a ship's wheel he stands there, and in a hot-air balloon he stands in the basket, looking out over its rim. Before, all of these went off empty as soon as you climbed in.
- In a car, van, truck, bus, supercar, hovercraft or anything else with a roof, your goblin's head now shows at the wheel, as every other driver's does. Before, a car you were driving looked empty.
- Speedboats out on their rounds have a goblin at the wheel.

### Health bars

- With Health bars on (Settings' Display tab), Mobile Gears, hot-air balloons, the barge, the aircraft carrier and its deck weapons, and subway trains now show health bars like every other vehicle; they never had one.
- Anything aboard a ship (goblins, cars, tanks, helicopters, the carrier's jets) now has its health bar over it, rather than out of sight far away.

### Shorter menu text

- The menus, Options and abilities say less: notes that only repeated what a button or switch already says are gone, and the rest are cut down to a few words.

### Settings

- Controls and Options are one Settings screen now, with five tabs: Controls, Gameplay, Performance, Display and Multiplayer. LB / RB (Q / E) step through the tabs.
- Each Settings tab has a Defaults button at the bottom, putting everything in that tab back as it was for a new player (in Controls, the key bindings too).
- Plane controls are under Controls; enemy hostility and day / night speed under Gameplay; render distance, crowds, traffic, fires, goblin pathfinding, Advanced lighting and tracks in snow under Performance; sound, brightness and what's on screen under Display; the Players list (which keyboard or controller is whose), Player 2 screen (split screen or a second window), PvP and online chat and voice under Multiplayer.
- The Co-op button is called Split screen now.
- On the pause menu, Play solo / Split screen and Play online have moved into Settings' Multiplayer tab. The title screen keeps them where they were.
- The Testing Environment and Dev links are only on the pause menu now, not the title screen.
- Abilities and the loadout no longer say On or Off: the greyed-out cards already show it.
- Shouts, Health bars and Reduced motion in the Display tab no longer have a description under them.
- More menu text trimmed: the notes under the Performance tab's settings (all but the Debug menu's), under PvP and under Plane controls, the "Showing what you're using" line in Controls, and "Nothing flattened yet" in This rampage.
- Day / night speed's note just says how long a whole day and night takes, such as 10 minutes or 38 seconds, or ∞ when it's frozen.
- The Character screen is just the cards and the switches: no descriptions under the characters, abilities or weapons, no "Gus can" strip, no +1 / +2 coins on the upgrades, no Abilities or Loadout heading, no "Last one" tag, and no notes about the loadout or player two.
- The character cards are smaller, now that they're just a picture and a name.
- The title screen no longer has the "Playing as" line: pick your character from the pause menu's Character screen once you're playing.
- The pause menu's seed line no longer says that smashed blocks save in the browser.

### Fixes

- Clicking another window or switching tabs no longer pauses the game: it carries on in the background (handy for hosting online with the tab hidden), in the Testing Environment too. Esc still pauses, and a click on the game takes the mouse back.
- Roller coaster cars now glide smoothly up and down the track, tilting to match the slope, instead of jumping a block at a time where it changes height. Anyone riding on top goes up and down smoothly with them.
- Playing online, the buildings the host has destroyed and the vehicles wrecked are now kept up to date for everyone else too.
- The controls listed down the left while driving now match what each vehicle really does. On a controller, the left stick now shows for a boat's or ship's throttle and rudder (the trawler's among them), a tank's tracks, a train's lever, a helicopter in Agile mode and the Gobway, where nothing showed before, and cars list the triggers as throttle and brake. The horn now shows for cars, the forklift, the tractor, the hovercraft and the pedalo, and the kick scooter's brake too. Pressing a stick in now shows as L3 or R3, rather than looking the same as pushing the stick about.
- The chase camera behind a vehicle no longer swings back round behind it on its own. Switch on Camera auto-recenter in the Controls tab to have it back; it now swings round at the same pace whatever the frame rate.
- Goblins riding bicycles, kick scooters, Gobways and motor scooters through town no longer sometimes vanish from them, leaving the vehicle rolling along empty. Motorbike riders and the heads of goblins driving cars had the same trouble.
- The rush of air from sprinting no longer keeps playing after you get into a vehicle while running.
- Cars, lorries and other traffic no longer vanish from under you when you stand on one that's stopped and look the other way.
- The prompt to get into a vehicle no longer stays on screen once you're in.
- Gnash's rifle and handgun now damage every vehicle they hit, the same way: cars, tanks, helicopters, trains, planes, boats, balloons, Mobile Gears and the carrier's deck weapons all take three times what a goblin would. Before, they went straight through most vehicles, did a single point to cars, and only the deck weapons took real harm.
- Bullets from any gun now do more to the carrier's deck weapons: about 25 rounds wreck one (a few more for a Sea Sparrow launcher), where it used to take 40 or more and looked as if they did nothing.
- The minimap no longer draws the grey of the surrounding blocks over big sites that take up several blocks, such as theme parks, which hid most of their buildings.
- Enemy gunfire now hits whatever you're driving. Before, rifles, the militia's machine guns, the helicopters' guns and the cultists' fireballs did nothing at all to a goblin behind the wheel; now the vehicle takes the hit instead.
- Rounds from the fighter jets' cannons, the carrier's CIWS, the militia's machine guns and the helicopters' guns are stopped by walls, one round at a time. Before, some went straight through buildings, and a burst kept coming even after you ducked behind something.
- Invulnerability now covers a train or subway train you're driving, as it does every other vehicle.
- Every vehicle now plays by the same rules. Boats, trains and hot-air balloons gather snow like the rest; bringing down a hot-air balloon (400), a Mobile Gear (2,000) or one of the carrier's deck weapons (300) scores points; a balloon's health shows correctly to everyone playing online; and the smoke and flames off a badly hurt vehicle show for players online too.
- Every vehicle now has the same health wherever it turns up: buses, articulated lorries, fire engines and ambulances take 45, motorhomes 40, police cars 40 and everything else 30. Before, an articulated lorry on the motorway or a police car in the traffic went down as easily as a family car, and the Testing Environment's ambulances and motorhomes did too.
- The Dev tab's Enemies section now has the soldiers who crew the military bases' tanks and helicopters, with every animation the other armed enemies have.
- The aircraft carrier's deck weapons gather snow in a blizzard like every other vehicle (its decks already did).
- Behind the scenes, every kind of enemy now has its own list of the weapons it carries (street goblins a club, police a club and a handgun, thieves and cultists a dagger, preppers, militia and marines a rifle and grenades, sailors and soldiers a rifle), and what they hold, when they shoot, throw or strike, and what they drop all come from it. Nothing changes in play; it just means an enemy can be handed a new weapon in one place. Drawing a gun at range and putting it away for a club or dagger up close, as the police do, now works for any enemy given both.
- Every weapon now works the same whoever carries it, you or the enemy. Rifles hit for a full heart, reach 48 blocks and fire once a second; handguns hit for three quarters of a heart, reach 30 and fire every half second; both chip away at the wall they hit, the enemies' rounds too, so cover doesn't last for ever. Daggers stab for a full heart every half second, clubs hit for half a heart every 1.2 s, and grenades are the same for everyone. Enemy rifles and police handguns hit harder and fire faster than before, while Gnash and Grizzle fire and swing a little slower. Enemies still take a moment to aim and miss more from far off.
- The pause menu's This rampage card counts "Vehicles destroyed" instead of "Cars totaled": every vehicle you wreck now counts, not just cars. Tanks, helicopters, planes, boats, hot-air balloons, Mobile Gears, the carrier's deck weapons, each car of a train you wreck, and a ship you sink.
- Grenades, shells and rockets now hurt zoo animals, the Ferris wheel's rim and the carousel, as stomps already did, and a shell or rocket goes off when it hits an animal.
- Online, a guest playing as Gnash or Grizzle now sees their own gun kick and the bolt, pump or slide worked after each shot, as the host does. An error on the guest's side could stop their weapons working at all.
- A forklift wrecked or cleared away with something on its forks lets go of it: a car lifted on them falls to the ground, rather than hanging in the air.
- Landmines now go off under tanks, helicopters on the ground, Mobile Gears, trains and planes, not just cars.
- The Large Club only slams the ground with its shockwave when you're on the ground; swung in mid-air it's an ordinary blow. Landmines can only be planted standing on the ground.
- The shotgun's pellets spread evenly when you aim steeply up or down, rather than squashing into a flat line.
- Changing the Loadout no longer refills or empties your guns or swaps the weapon in your hand: each gun keeps what's left in its magazine.
- If you'd moved X (or D-pad down) on to another control, the new Reload action no longer takes it as well: it's left unbound for you to set.
- Theme park rides' and zoo animals' health now shows correctly to guests online.
- Big worlds saved into the browser's database could be saved over by an older save finishing late, or not loaded back at all after a save that didn't finish; saves now go one at a time, and loading finds the blocks either way.
- A badly smashed-up world no longer stutters every few seconds as it saves: the game only writes the parts of it that changed since the last save.
- Wind turbines, motorways, bridges, stadiums and other things that aren't buildings no longer have rows of lit windows on them when seen from far off, and neither do windowless buildings such as building sites, car parks and the data centre.
- Online, a guest's Mobile Gear quick boost keeps its thruster flash from the moment it's pressed, instead of the flash cutting out for a moment until the host catches up.
- When the Ferris wheel comes down, its two A-frames topple over with it, instead of being left standing with nothing to hold up.
- Wind turbines no longer fall down by themselves as you arrive: one could be put where a farm's fields were laid, leaving its blades with no tower.
- A wind turbine's blades now come down with it. Topple the tower and they go over with the top of it, then lie flat on the ground where they land; smash just the top and they drop off. They're still lying there when you come back.
- Driving a pickup, van or lorry through a wall now takes out the bottom row of blocks too, instead of leaving a low ledge you then bump up over.
- Drifting slowly into a building no longer lets the side of your car, or a corner swinging round, slide into the wall.
- Dust, smoke puffs, shockwave rings, blast flashes and fireball glows no longer disappear behind water or cut box-shaped holes in it, and flames no longer flicker against water.
- Overlapping smoke, dust, blast flashes, fireball glows and shockwave rings now show through each other in the right order, rather than one always painting over the other.
- Blood and scorch marks on the carrier's decks now go where the carrier goes, instead of staying behind in the sea.
- Hitting the carrier from outside no longer puts a little damage puff in the middle of the island, wherever you hit it.
- A piece of the carrier's island that's knocked off and toppling is now drawn on the ship, falling where it should.
- The Mobile Gear's lock box now sits right on what it's locked on to, even while you or it are moving fast. Before, it trailed a frame behind.
- The Mobile Gear's rifles point at exactly where their rounds go, not just the way you're looking, and the Breaker Cannon swings round on to what it fires at.
- Some cars stayed tipped forwards or backwards for good. A car that had been a Gobway before it came back kept the Gobway's lean; now every car comes back level.
- Drifting or sliding sideways into a wall fast enough now smashes through it, just as driving into it does. Before, only a car's front could break a wall, so a drift just stopped dead against it.
- A goblin that reaches Gus or Gertie while they're in a vehicle now clubs the vehicle instead of doing nothing, the same way its shots already did.

### World Generator

- A map of any world, at the game's address followed by /WorldGen. Type a seed and see its land and sea, every settlement with its name and type, the capital, military bases, naval bases and where aircraft carriers spawn. Zoom in and it fills in what's on every plot. Click a settlement to see what's in it.
- It opens on the world you're playing in this browser, and uses the game's own world generation, so it always matches the version it sits beside.

### Sturdier

- If something goes wrong inside one frame, the game carries on with the next one instead of freezing for good.
- A city that's been smashed up a great deal can be joined online. Joining used to fail once the host's city grew past what the browser would hold for the tab.
- The world has an edge now, 450,000 blocks out in every direction: you're stopped there, out of whatever you were driving. (Things went wrong a little further on.)
- The world is saved at least every five seconds through a long rampage or a fire, rather than waiting for a quiet moment.
- A saved world that can't be read is kept aside, instead of being lost under a new one.
- If the graphics card resets, the game pauses until the picture's back.
- Making a new world in a browser that won't store anything no longer leaves bits of the old world's coasts, railways and airports behind.
- A very long journey no longer slowly uses up memory on furniture and shop signs left far behind.
- Snow lying no longer slows down big collapses.
- The height of the land no longer depends on which direction you first came at it from. Here and there a patch of ground could come out a block or two higher or lower, which online could leave two players with slightly different hills.
- A heavily smashed city uses about a fifth of the memory it did for its smashed blocks: two million of them took a third of a gigabyte, and now take about 60 MB.

## Version 0.4.1

### Saving

- **Your city now keeps saving however big the mess gets.** A browser only lets a website keep about 5 MB, and a long rampage's smashed blocks could outgrow that. When they did, the game quietly stopped saving them, so every time you came back the city was back to how it was the last time it fitted. Now a big city's smashed blocks are kept in the browser's much bigger database instead, and the game says so if a save ever does fail.
- **Save now**, in the pause menu, saves everything straight away and tells you whether it worked. (The game still saves by itself as you play.)
- **Browser save or Local save:** a new switch in the title menu. Browser save is how it's always worked. Local save keeps your city in a file on your computer, so clearing the browser can't lose it, and you can keep as many save files as you like: start a new file from the city you're in or from a brand-new one, open one you saved before, and switch between them from the Local saves card. Your browser save stays as it was, and you can switch back to it any time. The game opens the same file next time; the browser asks once a visit whether the game may keep saving to it (choose "Allow on every visit" to stop it asking). Local save that keeps saving by itself needs Chrome or Edge on a computer.
- **Export and import:** in any browser, Firefox and phones included, the Local saves card can export your city to a save file (it goes in your Downloads) and, where the browser can't do Local save, import one again. The files are the same as Local save's, so a city exported in Firefox opens in Chrome's Local save and the other way round. The game also asks the browser to keep its saves safe when the disk gets low, rather than clearing them.

### Main menu

- The title menu no longer scrolls. Play online, New city's "are you sure?" and Local saves pop out to the left of the menu instead of stretching it, and its buttons shrink to fit shorter windows.
- When a newer version of the game has been put on the website since you opened it, an **Update** button appears on the title screen and at the foot of the pause menu. It saves your city and reloads into the new version, with no need for a hard refresh.
- The foot of the pause menu shows the game's version beside the city's seed, and whether your game's saving in the browser or to a file.

### Options

- **Sound volume** and **Brightness** sliders, in a new Sound & picture section at the top of Options. Brightness goes from 20% to 250% and only changes the game's picture, not the menus or the display, and in split screen it goes for both halves.
- **Hide blood**, under On screen: no blood sprays, splats on the ground or pools.

### Fixes

- Armories' corner turrets were cut off where they stuck out past the edge of their block, and could never count as destroyed. The drill hall is a little smaller now so its turrets fit.
- Office towers, big police stations, the stadium and other big buildings sometimes never counted as destroyed, however much of them was knocked down, because the game overestimated how many blocks they had. It now counts every block.
- Most of the false fronts on a film studio's backlot had no walls, only windows. They have their walls back.
- Loading into a city or the Testing Environment could start with a loud burst of hiss, like breaking glass (in Firefox): the rain and wind sounds started at full volume. They're only started once there's weather to hear now, and fade in properly. Doors you arrive beside no longer all creak open at once either, and a limiter stops any pile-up of sounds coming out as one deafening crack.
- Rubble that had landed on a building's roof came back hanging in mid-air, where the roof used to be, once that building had come down and you'd left the area and returned (or loaded the game). It's now saved as gone with the building. (Rubble already left hanging in a saved city still falls if you knock it.)

## Version 0.4

### Goblins climb vehicles too

- Gnash and Grizzle can now spider-climb vehicles just as Gus and Gertie do: hold climb and walk or jump into a car, a lorry, a train, a boat's hull, a container stack or a plane to grab its side and hang on while it goes, climb up on to the roof, or walk off the roof's edge with climb held to drop on to its side. Holding climb as a train comes by catches hold of it instead of being run down. Your view stays outside the vehicle while you cling to it.

### Grenades break things

- Grenades now blow holes in the world: one going off takes out a shallow crater in the ground and the walls, fences and anything else built within about three blocks of it, the way tank shells and helicopter rockets already did. A building that loses enough of itself comes down. That goes for Gnash's grenades and for the ones preppers and militia lob at you, so cover doesn't last forever.

### Flying planes with WASD

- On the keyboard, planes now fly with WASD like a flight stick: W pushes the nose down and S pulls it up, A and D bank and turn as before, and Space and C open and close the throttle (C with the throttle shut brakes on the runway). On the runway, get up to speed and hold S to take off. Controllers fly just as before, and the prompt when you climb in shows whichever you're using.

### Tidier display

- The goblin count under your score now reads "GOBLINS SLAIN" instead of "FLATTENED".
- The card beside the clock now shows just the day, the time of day and the season, with no symbols. The weather, the moon and where you are have moved to a new info pane under the clock, which you switch on from the debug menu (Overlays, Info pane). It's off to begin with.
- "Sunny" weather is now called "Clear".
- Full screen is a big button now, in the title screen's menu under New city and Options, and in the pause menu's column of buttons above Quit to title.
- The pause menu's This rampage card now counts goblins slain, cars totaled, buildings demolished (each building you bring down counts once) and settlements razed (every building in a town or village brought down). Its wrecked bar is gone; how much of the place you're in is down still shows on the card in the bottom right of the screen, which now says Settlement razed.
- Score numbers, Damage numbers, Shouts and Health bars under On screen in Options now start off, and so does the Debug menu switch. Anything you've already switched on stays on.

### Police handguns for Gnash

- Kill a police officer while playing as a goblin and they drop their handgun. Walk over it to pick it up. It shoots where you look like the rifle, a little weaker and out to 30 blocks rather than 48, but it fires again much sooner. The weapon button now goes club, dagger, handgun, rifle.

### A new look

- The game has a new coat of paint: flat crayon colours, thick ink outlines with hand-drawn corners, and a chunky pixel font (Jersey 10) for titles, buttons and numbers. Anything you read, like descriptions and these notes, keeps the easy-to-read font.
- Button prompts are drawn as the buttons themselves in the new style: crayon-coloured face buttons and paper keycaps.
- A real title screen: the logo top left, and Gus himself stomping along a street in front of a scrolling city while you choose, flattening a goblin with every stomp. It's lit and shaded just like the game. The menu card on the right has Play, Co-op, Play online, New city, Options and Full screen, with the Testing Environment and Dev in a small Workshop line underneath, and a sticker for what's new.
- The enemy hostility slider has moved from the main screen to the top of Options.
- In Options, each slider's name now sits to its left on the same row, with its setting on the right and the description underneath, and all the sliders line up. In a narrow window the name goes back above the slider.
- Picking a character is now "Who's stompin'?": four big cards for Gus, Gertie, Gnash and Grizzle, with a 1P tag on player one's pick and a 2P tag on player two's in co-op. In split-screen co-op each of you picks your own character from your own pause menu's Character screen, and a strip under the cards lists what that character can do with your current ability switches. Picking the other player's character still swaps you over.
- In split-screen co-op each player still has their own pause menu, driven only by their own controller. Player two's is just Resume, Map, Obituary, Character and Controls: what changes the game for both of you (Options, New city, Play online, the Testing Environment, Quit to title) stays in player one's.
- The title screen's menu card no longer shows a scroll bar down its side when the game first opens.
- Each player has their own ability switches. In split-screen co-op player two sets theirs in their own pause menu's Character screen, and they go with you whichever hippo you pick, so Gus and Gertie are still the same as each other: it's the player, not the hippo, who has the moves. Player one keeps the switches they had, and player two starts with a copy of them.
- The ability switches are laid out as basic moves and their upgrades: each basic move (Bite, Stomp, Ground Pound, Dash, Sprint, Jump, Long Jump, Air Dash, Spider Climb) on the left, with the upgrades that improve it trailing off it as yellow tokens, each with a +1 or +2 coin for how many steps up it is (Bite combo, Charge Stomp, Full Charge Stomp, Ground Spike, Rocket Boost and so on). Crash Landing and Fall damage immunity are upgrades to every landing. No more tick boxes: a move that's on is in full colour and one that's off is greyed out, with On or Off in its corner. Click it, or press A on a controller, to switch it. An upgrade whose basic move is off is greyed with a dashed edge and says what it needs; switching it on switches that on too.
- On a controller, A on a character card picks them and takes you back ("Ready!"), and Y jumps down to the ability switches. Screens opened from a menu have a Back button: B or Esc goes back, and LB / RB (Q / E on the keyboard) jump between screens.
- The pause menu is a column of big buttons (Resume, Map, Obituary with its count, Character, Controls, Options, Quit to title) beside a "This rampage" card: goblins slain, your score, your best combo, cars totaled, buildings demolished and settlements razed, with the name of the place you're in and the time of day. Underneath are this game's own controls: switch between solo and co-op, Play online, New city and the Testing Environment.
- Map, Obituary, Character, Controls, Options and Patch notes open in the same card, sliding in from the right, and always start you back on the menu's own buttons when you pause again. B or Esc on the menu itself resumes.
- Quit to title takes you back to the title screen with Gus stomping along; your city, score and everyone in it are kept, so Play carries on where you left off.
- Patch notes and Dev are small tags in the card's corner now. In split-screen co-op the card's corner says 1P MENU (green) or 2P MENU (pink), so you can tell whose menu it is, and player two's menu still leaves out Options, Dev, the Testing Environment, Quit to title and the city controls.
- Options, Controls, the Map, the Obituary and the Patch notes are on paper in the new style. The Dev tools and the Testing Environment keep a dark panel, in the new colours.
- The HUD is redrawn to match: your score big in the top left with the goblins you've slain under it (and a sticker when the police are after you), pixel hearts and the stamina bar in one paper panel at the bottom, the day and season on a paper card beside a new clock disc, a round minimap, and the speedometer in ink and yolk.
- Charging a stomp shows STOMP, then BIG STOMP, then shouts FULL CHARGE! when it's all the way up.
- Combos: every goblin flattened or thing smashed within 3 seconds of the last adds one to your combo, shown under your score with a bar that drains until the next. The combo multiplies your points: +10% for each step from the second, so x11 doubles them and x21 or more triples them (that's as high as it goes). Big combos get a name and a shout: x5 Stompin'!, x10 STOMPTACULAR!, x15 Hippo-critical!, x20 GOBLINGEDDON!, x30 Unstoppable lump!, x50 HIPPOCALYPSE!, x75 Wallow of doom! and x100 Legend of the bog!
- Points float up from wherever you earned them, damage numbers pop off the goblins as you hit them, and a goblin going down gets a shout: SPLAT! for a stomp, CHOMP! for a bite, KABOOM! for an explosion, and so on. Options, under On screen, has a switch each for Damage numbers, Shouts (the goblin-flattening shouts, combo milestones and FULL CHARGE!, which turns into a plain FULL) and Health bars (bars over the goblins, vehicles and other players near you, off to start with). If you'd switched off the old damage numbers and shouts switch, all three start off.
- What you've just wrecked is listed in stickers in the top right, newest on top, with the points it earned (combo included), fading as they get older.
- A Settlement razed card in the bottom right shows how much of the place you're in you've knocked down.
- In split screen and online, each player has their own combo, pop-ups and list of what they've wrecked, from their own hits. The best combo shows in the pause menu's rampage card, and a new city starts it all again.
- A Reduced motion switch in Options, under On screen, stops the wobbling, bobbing and popping of the menus and the display and holds Gus still on the title screen. It's on by itself if your system asks for less motion.
- Sounds for the points as they pop up (rising as your combo climbs) and a fanfare for each combo milestone.
- Arriving somewhere puts its name up on a big sticker. Chat, voice chips, the controls hint, the debug menu and each co-op player's own pause panel are restyled too, and in split screen each half's name is a 1P-green or 2P-pink tag.

### Menus

- In player two's menu, the button that carries on playing says Resume rather than Co-op.
- The pause menu's buttons always fit in the window, at any size and in split screen, and never sit in a box with scroll bars.
- The Map zooms out as far as it takes to see everywhere you've explored at once, however far you've roamed.
- The highlight round the picked character cards, and their 1P and 2P tags, are no longer cut off at the edges.
- The What's new sticker sits under the title menu instead of over the Full screen link, and the controller and city seed notes have moved down on to the ground.
- The pixel-art portraits and hearts are solid at any zoom and on any screen, with no faint lines between their pixels.
- Options, under On screen, has a new Score numbers switch for the points that float up when you flatten or smash something. Your score and the wreck list still count them either way.
- The debug menu has a Combo system switch, under Player, and combos are now off to start with. Switched off, there are no combos at all: your points aren't multiplied, and the combo card, combo milestone shouts and the pause menu's Best combo are all hidden. Online, the host's switch counts for everyone.
- The speedometer only shows while you're in a vehicle, driving or in the gunner's seat.
- Every ability switch now starts on: Ground Spike, Triple jump, Rocket Boost, Roll, Blast Long Jump and Blast Air Dash join the rest. Blast Dash stays off, since it and Roll are one or the other. Switches you'd already set are kept, but those six are switched on once for you.
- The "cars hunting you" sticker under your score is gone. The Police pursuit sticker stays.
- The debug menu no longer has its own Health bars and Damage numbers switches: use the ones in Options, under On screen. Options' Damage numbers now also shows the damage vehicles, trains, boats, rides, tanks, animals and players take, which only the debug menu used to show.
- Shorter, plainer descriptions on the Options switches.

### Goblins

- A new Goblin pathfinding setting in Options, just under Enemy hostility: Advanced (as before: goblins climb walls and buildings, jump gaps and find their way to you wherever you are) or Simple, the older chase, where goblins run straight at you, go round walls and take a building's stairs, but never climb or jump, so up on a roof you're out of their reach. Switching takes effect at once, and any goblin halfway up a wall lets go and drops down unhurt.

### Online co-op

- Voice chat has two switches of its own, shown under it once it's on: My voice (the others hear you) and Others' voice (you hear them), each with its own volume beside it on the same row, and both volumes go up to 200%. Push to talk sits above them. They replace the Listen only switch: untick My voice to just listen. Push to talk only shows while voice chat is on.
- Showing chat now always shows everyone's messages: the switch to hide the other players' messages is gone.
- If you join someone else's game, goblins, cars, other players and everything else moving in the world now glide smoothly instead of jerking from spot to spot when the connection is a bit bumpy. Your game holds a little more in reserve when packets arrive unevenly, and briefly carries things on in the direction they were going if an update is late. Nothing extra is sent over the network, so it's no heavier on the connection.
- If you join someone else's game, you now see your own score numbers, damage numbers and shouts (they never showed up for anyone but the host), and your combo bar drains as it should instead of sitting full.

### The city

- Cinema marquees now say what's on: two lit boards across the middle of the canopy, each showing a different goblin take on a famous film, like Goblin Wars, Jurassic Goblin, The Silence of the Goblins or Goblins of the Caribbean. Each cinema keeps its own bill, and the boards fall off when you knock the canopy down.

## Version 0.3

### Highlights

- Play online: up to four players in one city over the internet. One hosts, and the others pick the game from the Open games list, or type in its room code for a private game. Find it under Play online on the main menu.
- Text chat and opt-in voice chat in online games.
- Two players can share one armed vehicle, one driving and one on the gun.
- Police draw handguns at range, and every goblin attack has a proper wind-up and strike.

### Split-screen co-op menus

- Both players get the full pause menu now. Press Start to pause your own half of the screen, then Y (or click Pause menu) to open the menu as yours. Its corner says whose menu it is, and only that player's controller moves around it.
- Player two's menu leaves out what changes the game for both of you: Game options, the Dev tab, the Testing Environment, and the new city, solo, online and hostility controls. Those stay with player one, and so does the debug menu on Select.
- Picking characters has moved to the Character tab, and the Game tab just says who you're playing as, with a link there.
- Each player can now be any of the four: Gus, Gertie, Gnash or Grizzle. Pick the one the other player has and you swap over, so you can always tell each other apart. Grizzle wears red, Gnash blue.

### Online co-op

- The host's city is the one you play in. Joining builds it in your browser without touching your own city, and leaving takes you back to yours.
- Everything the host's game does shows up for the guest: goblins, traffic, trains, planes, boats, rides, smashed blocks, toppling buildings, fires, dust and sound.
- Your own hippo moves the moment you press, even on a slow connection, and is nudged back into step with the host's game if the two drift apart.
- Bites and stomps land on goblins where you saw them, not where they've moved to since.
- Play Gnash online and you can drive, with the chase camera following you.
- The host can switch to another tab or window and the game carries on for everyone else, so you can also try it out in two tabs of one browser (tick "Two tabs of this browser" in both).
- Drop out and you're put straight back in your place when the connection comes back (within half a minute).
- Each player keeps the abilities switched on in their own browser. The host's hostility setting is the game's, and the world never pauses while you're both in it.
- If you both pick the same hippo, the guest plays the other one, so you can tell each other apart.

### Chat and voice chat online

- Talk to the others in an online game: press Enter, type a message and press Enter again to send it (Esc cancels). Messages show at the bottom left with the sender's name in their colour and fade away after a few seconds. Press Enter again to read back through the recent ones.
- While you're typing, your keys stay in the chat box: Gus or Gertie stands still instead of walking off.
- On a controller, D-pad ↑ brings up a few quick messages ("Over here!", "Help!", "Follow me!" and more): pick one with the D-pad and press A to send it, or B to put the list away.
- Messages are up to 120 characters, and only ever shown as plain text. Typing very fast gets a "slow down" instead.
- Voice chat, for games over the internet: switch it on in Options, under Online chat & voice. It's off until you switch it on, and it's off again every time you start the game. Nothing touches your microphone until then, and your browser asks first.
- Push to talk is the default: hold T (D-pad ← on a controller) to talk. Untick it for an open microphone. Both buttons can be changed in the Controls tab.
- Little chips at the bottom left show who's on voice and light up while they're talking. You can mute any player just for yourself, and set how loud voices are.
- You only hear players who have voice chat switched on, and with yours off nobody sends you any sound at all.
- No microphone? You can still listen. Tick "Listen only" and voice chat never asks for a microphone: you hear everyone who's talking, with their chips lighting up, mute and volume as usual. If your microphone is missing or you don't allow it, voice chat switches to listening only by itself and says "No microphone: listening only".
- Don't want chat? Untick "Show chat" in Options to hide it altogether, or "Other players' messages" to mute what the others type.
- Enter can't be picked for other controls any more, as it opens the chat.

### Open games

- No more reading out room codes: Play online now lists the games being hosted right now under Open games, with who's hosting and how many players are in. Click Join on one to jump in.
- Host a game and it shows up on everyone else's list straight away. It drops off when you stop hosting, and shows as Full once all four seats are taken.
- Want to play with just your friends? Tick "Private game" before or while hosting and your game stays off the list. They can still join with the room code, which works just as before.
- Works with "Two tabs of this browser" too, for trying it out on one computer.

### Goblin attacks

- Every goblin attack now has a proper wind-up and a strike that suits the weapon. Nothing hits any sooner or later than before: you just get a better look at it coming.
- Goblins and police lift their club up behind their heads, pause at the top, then chop it down, turning into the blow.
- Thieves and cultists draw their dagger back to the hip, point first, then thrust it straight in at arm's length.
- Preppers, militiamen and soldiers swing their rifle round so the stock faces forward, then shove it into you with both hands.
- Rifle shots: the rifle is brought up to the shoulder, held on you, then kicks when it fires.
- Grenades are pulled back behind the head and thrown overarm, and cultists raise their fireball high as it grows, then hurl it.
- Gnash and Grizzle swing the same way: a club drawn back and chopped down, a dagger drawn back and thrust, in your own view and as other players see you. Their arm follows through after a grenade throw.
- The Dev tab's Enemies viewer marks each attack's wind-up, strike and follow-through on the timeline.

### Police handguns

- Police now carry a handgun in a holster on their belt. Once they've spotted you, they draw it and shoot from 4 to 30 blocks away, then holster it again. Get in close and they swap back to the club.
- They hold it out in both hands and take aim for a moment first, so you can see the shot coming. When it fires, it kicks their wrists up.
- Police who come out fighting after you carjack their car carry one too, and so do the Testing Environment's police officers.
- With enemy hostility turned down, police keep their guns holstered.
- The Dev tab's Enemies viewer has a new "Draw and fire the handgun" animation for police officers.
- Online, guests see the gun drawn and the holster, and now see every bullet's tracer, the rifles' too.

### Driver and gunner

- Two goblins can now share one armed vehicle. While one player drives, the other walks up and presses the get-in button to take the gunner's seat. Both local and online co-op work.
- Technicals and four-wheelers: the gunner works the machine gun or the rifle, aiming wherever they look while the driver steers. You see them standing at the gun in the truck bed, or sitting behind the rider.
- Tanks and helicopters: the gunner aims the turret, or the helicopter's gun and rockets, with their own view while the driver steers or flies.
- On your own, the weapon button switches between the driver's seat and the gun, so you can man a parked technical's gun yourself. If the driver gets out, the gunner can keep shooting from where the vehicle stopped.
- The gunner's machine gun has a 50-round belt, and the four-wheeler's rifle holds 6 rounds. Both reload by themselves.
- A goblin under your crosshair is now what vehicle guns aim at, rather than the ground behind it, so shots from a gun mounted off to one side don't miss.

### Goblins climbing after you

- Goblins climbing after you follow you round the corner of a building on the wall. They no longer climb all the way to the roof first and then come back down.
- If there's no way round on the wall, a goblin below you climbs back down and runs round to your side when that's quicker than going over the top.
- A goblin on the roof above you climbs down over the edge to get you. It no longer runs off the edge or gets stuck up there.

### Menus

- Press Esc in the pause menu to carry on playing, the same as pressing Play. It captures the mouse again where the browser allows it; if it doesn't, the usual hint asks you to click once. In co-op, Esc resumes just your own hippo. On the "start a new city?" question, Esc answers No first.

### Bug fixes

- Fixed flickering on the striped umbrellas over café tables, on beaches and in parks.
- A collapsing building now falls toward the side where its outer walls were smashed. Staircases, pillars, inside walls and furniture no longer pull it one way or another, and a building whose outer walls are still standing all round comes straight down.

## Version 0.2

Everything since the first release on GitHub.

### Highlights

- A character select on the main menu: play as Gus, Gertie, or Gnash the goblin.
- Every vehicle now collides with every other, and a driven tank smashes straight through walls.
- Enemy hostility is a three-step slider: Passive, Peaceful or Normal.
- Goblins climb walls after Gus, and long falls now hurt them.
- These patch notes are now in the main menu and on their own page on the website.

### Characters

- **Character select:** pick Gus, Gertie or Gnash on the title screen, and the game remembers your choice. Arrow keys and the d-pad move along the cards.
- **Gnash** is the playable goblin, and replaces the old "Play as a goblin" debug switch. In co-op both players are goblins: Gnash and his cousin Grizzle.
- **Gertie** can now be played solo. In co-op, whoever player one picks, player two is the other hippo.
- Gus and Gertie are the same hippo in everything but looks and voice: every move works exactly the same for both.
- Climbing as Gnash no longer lets you see through the wall into the building. The view stays outside on walls, round corners and under ceilings.
- **Gnash can dash:** tap Shift (pad B) to dash. With no direction held he dashes the way he's looking.
- **Gnash's weapons:** besides his club he can carry a dagger (quick stabs) and a rifle (shoots where you aim, with a crosshair). Kill an enemy carrying a weapon you haven't got and they drop it; walk over it to pick it up. R (pad d-pad right) switches weapons, and the bar by your hearts shows what you're carrying. In co-op, the other player sees the weapon in Gnash's hand.
- **Grenades** stack, up to 9. Soldiers, preppers and militia drop them, and Gnash throws one with stomp (right click, RT). Pipe bombs are gone: preppers throw grenades too.
- The controls hint shows Gnash's own moves while you play as him.
- **Mixed co-op:** player two can now be a hippo or a goblin, whoever player one picked. Choose it in the "Co-op, player two" row under the character cards: Gus and Gnash can play together, each with their own moves, camera and controls hint.

### Goblins and enemies

- Goblins chasing Gus up a wall climb after him, and club him once they're level instead of waiting below.
- Falls of more than 6 blocks hurt goblins, a point for every 2 blocks more, so a 16-block drop kills one. Water breaks the fall, and their routes no longer jump down drops that would hurt.
- **Enemy hostility** is now a slider on the main screen and in the quick debug menu. Passive: nobody reacts to you, even when hit. Peaceful: nobody attacks, but people still run. Normal: they come for you. An old Peaceful setting carries over.
- Playing as a goblin no longer calms everyone down. Hostility works just as it does for Gus.
- **Crews:** a base's tanks and helicopters and a militia camp's vehicles now start empty. When the camp is set off, soldiers run out of the barracks and militiamen out of the HQ, climb aboard, and only then do the vehicles start up. Shoot one on the way and its vehicle waits for the next. When a crewed vehicle is destroyed, its crew's bodies are thrown out.

### Vehicles

- **Carjacking:** playing as Gnash, getting into a vehicle that has someone at the controls hauls them out first. A car's door swings open, a motorcycle's rider is shoved off, a tank's crewman is dragged out of the hatch and a helicopter's door slides back. Whoever's thrown out, a driver, a police officer or a soldier, comes back at you or runs for it.
- All vehicles now collide with each other. Tanks no longer drive through a helicopter's tail, trains, planes, boats and rides push tanks and cars out of the way, and driven planes and boats stop or crash when they meet another vehicle.
- A driven tank ramming a wall knocks out a hole as big as its front and keeps going at speed. It also fits under overhangs it can pass beneath.
- Firing with nothing loaded just clicks, and the tank's last shell marker empties while it reloads.
- The vehicle health box and ammo panel now sit just above the hearts.
- The get-out prompt shows Xbox button labels on Xbox controllers.
- Parked motorcycles no longer have a rider, and a ridden one's rider sits properly on it.
- **Planes fly properly:** a driven plane has throttle, banks to turn, pitches up and down, gets its lift from airspeed, and stalls if it flies too slowly.
- **Fire engines** have a working water cannon.
- **Militia camps** have two technicals (pickups with a machine gun and a gunner in the back) and two four-wheelers (a rider and a rifleman behind him). Each carries a driver and a gunner. Once crewed they circle you while the gunner fires. Gnash can carjack them, and the gunner jumps off to fight. The Testing Environment has buttons for both.

### Movement

- Air dash comes back after Gus leaves the water, and can't be used while swimming.
- Holding jump keeps you swimming up.
- **Fighting from a wall:** while spider-climbing a wall or the side of a vehicle, R1 (left click) snaps at goblins the way the hippo's head points: up, along or down. It bites vehicles in reach too, including the one you're clinging to. Gnash swings or shoots whatever he's holding.
- **Kick through a wall:** stomp while spider-climbing smashes a hole in the wall you're on and puts you inside, on the floor behind it. Into solid rock, it kicks out a hollow and you keep climbing, so you can tunnel in.

### World

- The pavement stairwells down to the sewers are gone. The sewers are still under every town street, but the only way in now is to smash through.
- Subway station stairs are built from real stair blocks, so the way down to the platforms is a smooth flight of steps instead of a staircase of plain blocks.

### Menus and debug tools

- A Patch notes tab in the main menu, with a "What's new" line on the title screen, and the same notes on the website at /patch-notes/.
- Earlier versions can be played on the website: each one has a Play button beside its heading in the patch notes. An old version keeps its own saves and settings, apart from the current game's, and a badge at the top links back to the latest.
- A Sound list overlay names every sound as it plays, each by its own name: a tank firing, a dry-fire click, a reload and a helicopter's gun no longer show up as "Stone breaks" after something stony has been smashed.
- In the quick debug menu, pick a slider with A before left and right move it, like the other menus.
- The Testing Environment's spawning menu is its own tab, just right of Game, so the Game tab stays the normal title screen.
- The text above the Enemy hostility slider describes only the step you've picked.
- The quick debug menu has a second tab, Show / hide (LB / RB or Tab), for choosing which switches the first tab lists, with Show all and Hide all at the top. Your choice is remembered.
- The debug switches are only in the quick debug menu now. Game options keeps just the switch that allows it, which also shows or hides the Dev tab.
- Button names on the screen (the controls hint, vehicle prompts, the weapon panel) are drawn as the same button pictures the menus use, for the keyboard, mouse or controller you're on.
- The Dev tab's move preview has a character picker in its top left corner: Gus, Gertie or Gnash. Gnash shows his own moves (walk, dash, run, jump and club swing) on the goblin model, with their timings beside him.
- A new Enemies section in the Dev tab plays each enemy's animations frame by frame: goblins, police officers, civilians, cultists, thieves, preppers and militiamen. Pick the enemy and the animation from the menus in its top left corner. It shows their hits, shots, grenades and fireballs, a timeline marking wind-ups and hits, and a frame data panel with damage, timings and ranges.

### Bug fixes

- In co-op, Gnash's body now turns to face where he's looking, and falls flat when he dies. Before, it always faced the same way.
- Blood splats that overlap no longer flicker.
- Pausing now freezes the whole city: a falling hippo or goblin hangs in mid-air, and cars, fires, rubble and everyone else stop until you resume. Pausing both players in co-op freezes it too.
- The mouse no longer gets stuck moving a cursor during play. If the game loses the mouse (for example by resuming within a second of pressing Esc), a hint asks you to click, and one click takes it back.
- In full screen on Chrome and Edge, tapping Esc now pauses the game without leaving full screen. Hold Esc to exit full screen. Other browsers still leave full screen on Esc, as they don't let games keep that key.

## Version 0.1

Everything from the move to Claude Code on November 2, 2026, up to the first release on GitHub on November 5. Each entry describes where things ended up, so features that were reworked along the way appear once.

**Old saves reset.** World generation changed many times, so cities saved before this update start fresh.

### Highlights

- Gus can spider-climb and ride moving vehicles, including trains, boats, planes and the roller coaster.
- Trains, planes, boats, theme park rides and zoo animals can all be destroyed.
- Cultists, thieves, preppers and militia now defend their sites, and military bases scramble real tanks and helicopters.
- Tanks and helicopters are proper fighting machines, with machine guns, rockets, shells that reload, lock-on and an aim marker that shows where each shot will really land.
- Goblins chase with real routes: they climb, jump gaps, swim and use stairs and doors.
- Almost every building has been resized and furnished room by room, with stairs and bathrooms where they make sense, and outdoor sites are dressed with props.
- Goblin mode lets you drive anything, and the new Testing Environment spawns any structure, vehicle or enemy on demand.
- The game runs much faster, and can be played on the web.

### Enemies and goblins

**Cultists**

- Robed, hooded cultists now gather live at their altars and shuffle around them until disturbed.
- Come within 15 blocks of the altar or hurt one and the whole cult turns on you.
- They conjure fireballs at range and stab with ritual daggers up close.
- Killed cultists stay dead until the cult has had two quiet minutes.

**Compound guards**

- Thieves' hideouts, prepper bunkers and militia camps now have live guards who mill about until you come close or hurt one.
- Thieves stab with daggers.
- Preppers carry rifles and pipe bombs. Militia carry rifles and grenades.
- Tower guards hold their posts.

**Goblin pathfinding**

- Goblins now find real routes to Gus instead of falling apart in big buildings.
- They hop ledges and railings, jump gaps, climb walls in both directions, swim, and use stairs and doors.
- With a clear path, they run straight at where Gus is now rather than where he recently was.
- They leap at Gus when he's on top of a tall vehicle, and still find him when he's sunk.
- They walk around furniture, and shove it over if it holds them up.
- They no longer perch on stair rails, and they swim lower in the water.

### Combat, vehicles and destruction

**Military bases**

- Parked tanks and helicopters are now real vehicles. Entering a base or hitting one sounds the alert.
- Tanks hunt you and fire shells. Helicopters lift off, circle, and strafe with bursts and rockets.
- They're solid. Moving tanks run goblins down and ram cars.
- Destroyed armour stays destroyed in your save. The base stands down 30 seconds after you leave.

**Driving and vehicle combat**

- In goblin mode, press F (Y on a controller) to get in or out of cars, trucks, trains, boats, tanks, helicopters and planes.
- In a tank, bite fires a shell. In a helicopter, bite (left click or RB) fires a machine gun and stomp (right click or RT) fires rockets. In anything else, bite sounds the horn.
- Tank shells, the helicopter gun and rockets have magazines and reload times, and an ammo panel shows what's left, with a reload bar and countdown.
- A driving display shows the vehicle's health, its weapon and a crosshair.
- Lock on (Q, or R3 on a controller) to tanks and helicopters from your own, and the gun aims ahead of a moving target.
- The camera sits higher and further back in tanks and helicopters. The aim marker follows the real path of the shell or rocket and marks where it will go off: faint when it would never land on anything, and orange at the screen edge when the spot is off-screen.
- Tank shells and helicopter rockets blow bigger craters and damage vehicles, which jolt, smoke, burn and show health bars.
- Crashing aircraft blow craters, and stopped helicopters and wrecks drop when the ground under them goes.
- Driven cars climb one-block steps.
- Motorcycles join the traffic and can be ridden in goblin mode.

**Trains**

- Trains now have an engine at each end and reverse smoothly at the end of the line.
- Each car has its own health. Losing one stops the train and scores 500, and destroying them all scores 1000 more. Subway trains can be wrecked too.
- A moving train throws you forward and up instead of nudging you aside.

**Airplanes**

- Land on any airport plane and ride it through taxiing, takeoff, flight and landing.
- Planes have 300 health and score 1000 points. Shot down, one falls and blows a crater.
- A replacement arrives two minutes later, once no one's within 350 blocks.
- Moving planes strike goblins, cars and you. Parked planes no longer clip the terminals.

**Boats**

- Every boat is a new model: pedal boat, rowboat, speedboat, launch, yacht, trawler, tug, ferry, warship and container ship.
- All of them can be stood on, ridden and wrecked. They burn and list when hurt, sink when wrecked, and are replaced later.
- At sea they follow routes on open water. Others are moored at harbours, quays, dry docks, beaches and rigs.
- Jump while swimming beside a boat to climb aboard.

**Theme parks and zoos**

- Coaster cars, the Ferris wheel and the carousel can all be destroyed. Break the track and the coaster derails.
- Zoo animals can be killed. Wrecks and deaths are saved with your world.

**Traffic and crashes**

- Ordinary traffic now runs goblins down, not just police cars.
- Trains, boats and planes crash when they meet.
- A car hitting a wall faster than 13 blocks a second crushes a hole sized by its speed, takes heavy damage and carries on through. Slower bumps still bounce off.

**News crews**

- News crews now drive out from news stations to cover fires, car crashes and killings.

### Movement

- **Riding vehicles:** Drop on to any moving vehicle and you land on it unhurt, unless you fell from a real height. You're carried round bends and stay on the roof going down ramps.
- **Roller coaster:** Gus can now land on and ride coaster cars for whole laps.
- **Climbing vehicles:** Gus can cling to and climb cars, trucks, train cars, ship hulls, container stacks and planes while they move. Climb over the top to ride on the roof, or walk off the roof with climb held to tip on to the side. Hold climb as a vehicle hits you to grab on.
- **Spider climb:** Gus can now climb on to pillars and one-block-deep ledges. He grabs walls at a slant, and holding climb stops a sprint from smashing what he's about to climb.
- **Stairs and ramps:** Gus can walk up stairs. He stays on ramps going down instead of bouncing, and sprinting uphill no longer breaks the ramp's support.

### Buildings and interiors

**Bigger, more recognisable buildings**

- Cities and large towns are about 30% wider.
- Each kind of site has its place: offices downtown, hospitals in the ring, schools and superstores in the suburbs, heavy industry at the edge.
- Shops, restaurants, banks, libraries and discos get their own roof shapes, with bigger signs.
- Landmarks are easier to pick out, like the museum's copper dome, the whale on the aquarium and the train station clock tower.

**Site sizes, in plots**

- **Largest:** Airports are 14 x 6. Theme parks and nuclear plants are 8 x 8.
- **Large:** Quarries are 6 x 6. Zoos are 5 x 5. Hospitals, universities, prisons, factories, studios and power stations run from 3 x 3 to 6 x 6.
- **Medium:** Bases and dumps are 4 x 4. Lumber camps are 4 x 3. Mines and schools are 3 x 3. Museums, aquariums, furniture stores and cathedrals run from 2 x 3 to 4 x 3. Police stations are 2 x 2 with a rooftop helipad.

**Rebuilt and new**

- **Gas stations:** A branded canopy over three pump islands, with a tall price sign.
- **Fire stations:** Red bay fronts, a taller hose tower and a flag.
- **Schools:** A new larger site with a bus lane, clock tower and playing field.
- **Dumps:** Now sit at the end of a real street, with a gate, shed and big mounds.
- **Courthouses:** New, with a metal detector and a full courtroom.
- **The capitol:** Rebuilt inside with a rotunda, Senate and House chambers, courtroom, statuary hall, library and more.

**Furnished rooms**

- Furniture is now made of small, goblin-sized models instead of whole blocks. Knock it over as you go.
- Restaurants, shops, stores, malls, homes, flats, offices, public buildings, hospitals, venues and factories have laid-out rooms.
- Museums have themed galleries, including Egypt, knights and fossils. Sound stages each shoot a different set.
- Street benches, litter bins and beach and dock furniture are now models too.

**Stairs and bathrooms**

- Every multi-storey building that can fit stairs now has them, drawn as real steps with handrails. They can be smashed.
- Buildings that were too cramped have been enlarged so stairs, bathrooms and doors all fit.
- Bathrooms now appear wherever they'd logically be, sized to the floor, with matching walls and swinging doors.
- The university library has a second staircase at its far end.

### Outdoor sites

- Farmer's markets, camps, campsites, the cult altar, building sites, nurseries, trailer parks, cemeteries, mines, quarries, lumber camps, prepper, militia and thieves' compounds, ruins, dumps, parks, plazas, courts, lighthouses, power stations, zoos, theme parks, stadiums, arenas, car parks, bunkers and wrecked cars are all dressed with props.
- Campsites have motorhomes parked on their pitches, and they can be wrecked like any parked car.
- Campfires, the cult altar's included, are real fires now, but they don't spread and only hurt someone standing right on the wood.

### World, roads and coast

**Roads and traffic**

- Highways no longer slice through big buildings, and they join up properly with interchanges in any built-up place.
- Barriers no longer cut across lanes where roads meet, and highways no longer stop dead in the grass.
- Ramps taper to street width and carry their road markings all the way down.
- Streets have solid centre lines that meet cleanly at corners, plus white stop lines. Trees stay off the streets.
- Traffic flows better, with longer green lights, proper following and lanes that merge before end ramps. The worst queues dropped from 12 to 15 cars down to 7 to 10.
- Fixed a jam where long trucks froze at the foot of ramps.

**Coast**

- Beaches and cliffs now blend gradually, and the sea bed is smooth.
- Places by the water become coastal cities, harbor towns, resort towns or fishing villages. Shipping ports belong to coastal cities.
- The kind of place now shows under its name.

**Parody brands**

- About 40 more parody chains, nine new billboards, and about 90 chains with their own goblin take on a logo.

### Looks

- Distant buildings now match their full-detail look, with their real wall, window and roof colours, proper shading, lit windows at night, and grass, rain and snow that follow the seasons and weather.

### Game modes and debug tools

**Testing Environment**

- A new title screen mode with an empty, flat world. Your own city is put aside and restored when you leave.
- Its spawning menu is its own tab, just right of Game, and only there while you're in it. The Game tab stays the usual title screen.
- Spawn any structure, fully furnished, on the nearest clear ground in front of Gus.
- Spawn goblins, cultists, thieves, preppers, militia, police and civilians.
- Spawn every kind of vehicle, hunting Gus or parked: cars, vans, pickups, trucks, semis, buses, fire engines, ambulances, news vans, motorcycles, police cars, tanks and helicopters. Spawned vehicles keep clear of each other.
- A Plane button parks an airliner on the grass ahead of Gus, ready to get in and take straight off.
- A Reset world button starts a fresh empty world.

**Other tools**

- **Play as a goblin:** A first-person debug mode with a club. Other goblins take you for one of their own.
- **Debug menu:** Now has sections and columns, with switches to hide props, fixtures, caves, sewers, subways and each part of the on-screen display.
- **Structures previewer:** Shows each structure fully dressed, with signs, furniture, rides and animals. A new fly mode lets you explore interiors floor by floor. It now finds a real housing estate.
- **Title screen:** Left and right change tab, on a controller and with the arrow keys.

### Performance

- Toppling buildings and everyday frames are much cheaper. On an RTX 4070 Ti SUPER at default settings, standing still went from 207 to 379 fps and toppling from 133 to 278 fps, and the worst toppling frame fell from 189 ms to 18 ms.
- Street goblins and vehicles are now drawn in batches. With 400 goblins on screen, draw calls fell from 8,688 to about 620.
- Distant chunks that have settled are drawn merged in groups, cutting draw calls from 971 to 311 at a detail distance of 512.
- Places ahead are worked out a little each frame, so the worst frame while moving dropped from 80 ms to 22 ms.
- Crowding checks are far cheaper: about 38 ms down to 4 ms a frame with around 630 goblins. The crowd slider now goes up to 3000%.
- Saves are packed much smaller, and the game says so on screen if storage fills up. Old saves still load.
- Goblin route maps take less time per frame while reaching further, and rescan less often. Smoke plumes only thin out when frames are running long.

### Bug fixes

- Gus no longer stomps a pit by himself at startup.
- Rooms stay furnished after the game clears its plot cache.
- Doors and handrails at the far end of big sites are now drawn.
- Rooms with very tall ceilings now show their furniture, and country buildings no longer have grass floors.
- Fixed wide double lines on north-south ramps and faint yellow road dashes.
- Fixed the seasonal tint affecting the wrong textures, including road lines, flowers and crops.
- Theme parks now build whole or not at all, which also fixes a world generation crash when two were close together.
- A crash landing on a coaster car no longer blows a hole in the track.
- A vehicle carrying Gus on its roof no longer disappears as out of sight.
- Signs fall back to near the roof when their usual spot has nothing to hang on, and sit clear of pediments.

## Version 0

The game as it was on November 2, 2026, when it moved to Claude Code, before any of the changes above. It's kept exactly as it was, bugs and all.

### Known bugs

- Gus sometimes stomps by himself as the game starts.

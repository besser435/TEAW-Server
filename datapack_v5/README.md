# Datapack for TEAW v5
For datapack formatting help, see the default Minecraft datapack in the client jar file.

[Datapack Folder Structure](https://minecraft.wiki/w/Data_pack#Folder_structure)

## Player notes
This datapack probably contains errors or missing recipes. Given that there are so many items, its hard to know if we made them all obtainable.
For that reason, players should be encouraged and awarded for finding missing or broken recipes.


## Added features
* Piglins do not get converted to zombified piglins in the overworld, allowing players 
to [barter](https://minecraft.wiki/w/Bartering#Items_bartered) with them.
* Players will drop their head when they die.
* Moss is mineable with a pickaxe and shovel, in addition to the hoe.
* Happy ghasts are faster when a player is on them.
* Create's Mechanical Drills can no longer mine any type of deepslate. This has several intended effects, 
the main one is to prevent mass accumulation of diamonds, while still
allowing other types of drills to work. Diamonds can still be mined for at stone level, but the much lower spawn rate makes it slower to gather them.


## Building the Datapack
Run [build.py](build.py) to create the datapack zip. It runs a bunch of important scripts which are 
required to create a functional datapack.

[make_emi_defaults.py](make_emi_defaults.py) 
takes the custom recipes from the datapack and makes an `emi.json` file. This file should go in the root of the modpack, and tells EMI to use the custom recipes over their defaults. 
The emi.json file isnt the "proper" way to do it, but its easier than a resource pack.
When adding or changing recipes, be sure to update this file in the modpack. Its important!


## FIXME:
* After Create and Minecraft get updated to 26.1, review all recipes to ensure they still work. 
Create mod has copper nuggets for example in some recipe outputs, but now Minecraft has its own copper nuggets. Look out for stuff like that.


## Mod compatibility notes
* The Exposure mod has the inter-planar projector disabled. Ensure this is still valid for v5.
* Create has some nether recipes such as the Blaze burner.
* RS does not implement clearable, so RS blocks on a sublevel will duplicate their upgrades and such. We make a tag that fixes this, it needs the RS jar file
so it knows what blocks to add (would be a pain to do manually).
RS is released under as MIT, so we include the jar in this repo for convenience. 


## Recipes are required for the following
* Recipe and Recipe Overrides are tracked in [this spreadsheet](https://docs.google.com/spreadsheets/d/1WNqKat2F7OxKLJQZ4v9aPr6HE6SyDCJ4IfZWrcafLfY/edit?usp=sharing).
* Nether stuff
* End stuff


## Recipe notes
* The old v4 datapack had some recipes that were not needed due to Create mod alternatives. Ensure that there are no duplicates,
as the custom recipes do not feel as nice.

* In the v4 pack, there were some recipes that had NBT data. Use components instead.
* Follow proper convention. Names such as "minecraft" or "create" will override those defaults. If we want to add a new 
feature in addition to the base behavior, it should be under some "teaw" identifier.
* The TEAW recipes are sorted in separate identifiers such as "teaw_nether_recipe" for nether recipes for example.
* Get creative with recipes. Do not just use boring shaped crafting, for everything. Use things like smelting, stonecutting, and smithing.
* Items that can technically be found but are super rare, such as Swift Sneak books, should be craftable. This is so players don't have to spend days
searching already looted structures for something.


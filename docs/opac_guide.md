# Open Parties And Claims Guide for TEAW 5
<sub>Updated 2027-1-1</sub>

<!-- Take screenshots of menus with /tp {username} -8893 64 -2834 90 0 and then don't move the mouse-->



## Table of Contents
* [Preface](#preface)
* [Intro](#intro)
* [Parties](#parties)
  * [Party Details](#party-details)
  * [Party Ranks](#party-ranks)   
  * [Party Chat](#party-chat)
* [Claims](#claims)
  * [Claim Details](#claim-details)  
  * [Claim Configs](#claim-configs) 
  * [Sub-configs](#sub-configs) 
  * [Groups](#groups) 
  * [Sub-config & Group Details](#sub-config--group-details)
  * [Create Machinery & Claims](#create-machinery--claims)
  * [Aeronautics Vehicles](#aeronautics-vehicles)  
  * [Misc. Protection Notes](#Misc-Protection-Notes)   
  * [Operating a Shop With Create's Table Cloths](#Operating-a-Shop-With-Creates-Table-Cloths) 

## Preface
On TEAW 5, we use the OPAC mod for managing claims and groups of players. 
If you played on v4, then you were familiar with Towny. OPAC is replacing Towny for many reasons,
the main one being mod compatibility. We also like how OPAC integrates well with Xaero's World Map. Since OPAC is extremely powerful, this guide will help to walk you
through its usage. Its pretty long, so take advantage of the Table of Contents above! Please note that our version of OPAC
has heavy changes to the config, so it might work differently than how you would expect if you have previous experience with OPAC. 
You can view the official guide on the [OPAC Mod Page](https://modrinth.com/mod/open-parties-and-claims).

If you notice an error in this guide or would like to suggest an improvement, please let us know, we will make it worth your while. 



## Intro
Before you can claim land, you must first understand the architecture of OPAC. Its organized into a system
of parties, which are groups of players. Being in a party lets you claim land and ally with other parties. Parties are essentially what used to be towns in Towny. By allying with other parties, you can create a group of players (what used to be a nation in Towny). 

Before we get started, open your keybinds page in the game and bind the "Open Parties and Claims Menu" to
a key of your choosing. Once pressed, you will be met with the following screen (shown below). Its your
main hub for managing parties, claims, configs, groups, ranks, and more.

![OPAC Main Menu](./imgs/1.png)
<sub>Figure 1: OPAC Main Menu</sub>




## Parties
Create a party by clicking on the `Create` button in the main OPAC menu (if not in a party already). Here you can give it a name, such as
the name of your geographical area or group name. You can also invite or kick people from the party and assign them ranks.

> [!IMPORTANT]
> Please change your party name to something creative! Perhaps the name of the place you occupy, or something else.
> You can change it in the party menu by clicking on the pencil icon. The default name is just `{your username}'s party`, and that's really boring!


![Party Menu](./imgs/2.png)
<sub>Figure 2: Party Menu</sub>

### Party Details
* 8 people can be in a party at a time
* Parties can ally with 8 other parties
* Parties get deleted if nobody in the party logs in for 6 months
* Party owned claims expire if nobody in the party logs in for 6 months (they remain, but can be over-claimed by anyone. Game Masters may delete expired claims periodically)

### Party Ranks
Ranks let you assign a few key roles to people in your party. Click on a player in the party screen to set their rank.

* `ADMIN`: has near total access to the party and its options. Admins can claim, change config settings, and add or remove players.
They cannot disband or transfer party ownership.
* `MODERATOR`: has basic member management perms. They can invite or kick lower ranking players.
* `CLAIMER`: as the name states, they can claim and unclaim chunks for the party. 
* `MEMBER`: the default. You can give this to a player with a higher rank to take away their permissions for example.

### Party Chat
If you only want members of your party to see a chat message, use the command `/opm {message}`. Alternatively, you can use the `/pc` command to toggle the party chat
state so you don't need to use `/opm` every time (this functionality is added by the TEAW Utils mod and might not work perfectly).



## Claims
Claims are owned by the party, and as such, are technically owned by the party leader. Each claim protects protects a chunk, and can be configured to allow for certain permissions. 
Before you can start claiming, you need to put down an anchor claim first. This serves as the central claim point. You can only claim within a certain distance of the anchor claim.

> [!WARNING]
> Anchor claims cannot be moved once placed down. You will need to unclaim and reclaim everything if you need to move it. Make sure to place it in the right spot the first time!

> [!TIP]
> You can use the World Map to claim large areas at a time by right-clicking and dragging. 

### Claim Details
* A party starts with 256 claims
* Each additional party member grants an additional 64 claims. This means a full party can claim 704 chunks (256 + (7*64)).
* Each party gets 1 anchor claim, with a range of 13 chunks (in one direction).
    * That means every claim of the party must be within 13 chunks of the anchor.

### Claim Configs
Claims are highly configurable via the `My Player Config` screen (shown below). You can grant, revoke, and toggle all sorts of settings! The default config is called `main`, and has what we think are reasonable defaults. Some options you are not able to change.

> [!TIP]
> We highly encourage you to change your claim color to one of your liking. Search for "color" in the config and set it to whatever fits you!

![Player Claims Config Menu](./imgs/3.png)
<sub>Figure 3: Player Claims Config Menu</sub>

### Sub-configs
Sub-configs let you have different settings for different groups of claims, it essentially lets you make plots. You can change the active
sub-config from the main OPAC menu, or the Player Config screen. 

Say for example you want to have a monster spawner plot. Create a new profile, claim with that profile, and adjust its settings to let monsters spawn.

Just don't forget to select the right config when claiming, or you may have to start over!

### Groups
The Player Groups menu (shown below) lets you fine tune permissions even more. You can create groups of players, name those groups, and then use that group name as permission group
for some config options. If this is overwhelming you can probably just ignore this for now, its only for very granular control over permissions.

![Player Groups Menu](./imgs/4.png)
<sub>Figure 4: Player Groups Menu</sub>

### Sub-config & Group Details
* Players can have 4 different sub-configs (this means 5 different plot types essentially)
* Players can have 4 different groups

### Create Machinery & Claims
If you were here for the the first year or two of TEAW v4, you know that certain Create blocks did not play well with Towny's protections.
OPAC is much better in this regard in that it mostly just works, but its not perfect. 

Deployers, harvesters, ploughs, cart contraptions, and mechanical pistons generally work fine inside of claims, 
except for <ins>**one block inward from the chunk boundary on a claim border.**</ins> In other words, if your Create device is in your claim, 
but *right next* to the wilderness or another claim, it will not work.

This is due to how OPAC handles grief protection and is a feature, not a bug™. If you run into this, the easiest fix is to extend your claim
by one chunk, or to move the device that isn't working one block inwards.


### Aeronautics Vehicles
You cannot claim or protect sub-levels/Aeronautics vehicles currently. We had considered the [Create Aeronautics: Claims](https://modrinth.com/mod/aeroclaims) mod, but decided against it
for the reasons listed below. If there is demand for it, we may add the mod in a future update.

* Only party owners could enable claims on ships
* Party owners would own any claimed ship
* Its kind of janky

An assembled or docked ship can still be interacted with when inside of a claim by people who do not have permissions in that claim. 
People can disassemble ships with physics assemblers when they do not have permission in a claim to do so, but cannot re-assemble a ship.
To protect your ship, we suggest complete disassembly, or parking the ship inside of a sealed hangar. 


### Misc. Protection Notes
There are a few items that can be interacted with in a claim regardless of if a player has permission or not:

* Gravestones can always be broken
* Create's Table Cloths can be right clicked to get a shopping list
  * This has the side effect that decorative table cloths (ones that are not set up as shops) are not protected. Displayed items can be stolen. 
  Use Display Cases instead if you want to show off an item but keep it protected. 


### Operating a Shop With Create's Table Cloths
Since people generally cannot break Create packages or take them from Depots and such, you need to break the packages with a Mechanical Saw,
and drop the sold items on the ground for your customer to pick up (pictured below). This is less than ideal, but it works.

You must also use a Blaze Burner as the shop keeper (pictured below). This is because normal Shop Keeper mobs have right click protections, 
so players would not be able to give them their shopping list. Blaze Burners have the required claim exemption.

Keep in mind that by default, anyone in your party can take the payments from the Stock Ticker. If you want to limit who has access, create a custom claim config so that only trusted
players can withdraw the payment.

![Recommended Shop Setup](./imgs/5.png)
<sub>Figure 5: Recommended Shop Setup (note the Blaze Keeper and the Package Saw)</sub>

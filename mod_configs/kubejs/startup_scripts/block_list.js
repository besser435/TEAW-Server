//priority: 100

/*
If true, this will disable recipe hiding so that we can verify recipes are disabled.
If true, prints the entire blocklist after processing to the console.
*/
global.DEV_MODE = false; 

/*
Place item IDs and tags here to disable recipes, hide items in recipe viewers,
and to prevent players from obtaining them (if the inventory events are enabled).

This file must load before the others. Make sure its name is first alphabetically.
*/
global.RAW_BLOCKED_ITEMS = [
    // Minecraft
    'minecraft:end_crystal',
    'minecraft:totem_of_undying',   // Evokers shouldn't spawn, but just in case

    // Exposure
    'exposure:interplanar_projector',

    // Iron Chests
    'ironchest:crystal_chest',
    'ironchest:trapped_crystal_chest',
    'ironchest:diamond_to_crystal_chest_upgrade',

    'ironchest:obsidian_chest', // Blast resistance is still broken in 1.21.1, so no point to have them. Re-enable in 26.1+ versions.
    'ironchest:trapped_obsidian_chest',
    'ironchest:diamond_to_obsidian_chest_upgrade',

    // my friend tom
    'toms_storage:inventory_proxy',     // Use the Create Connected one in case we remove tom
    'toms_storage:filing_cabinet',      // Chunk ban waiting to happen with Create Contraptions
    'toms_storage:wireless_terminal',   // Use Adv. Wireless Terminal
    'toms_storage:open_crate',          // Storage Interface and a Create funnel

    // Refined Storage - Has since been removed from the pack, but we might add it in the future so this is still here.
    // RS interfaces
    '#refinedstorage:constructors',
    '#refinedstorage:destructors',
    'refinedstorage:storage_monitor',
    '#refinedstorage:network_transmitters',
    '#refinedstorage:network_receivers',
    '#refinedstorage:disk_interfaces',
    'refinedstorage:wrench',    // Use Create wrench instead

    // RS Controllers
    // Using RS without power, so they are not needed
    '#refinedstorage:controllers',
    '#refinedstorage:creative_controllers',

    // RS autocrafting
    '#refinedstorage:autocrafters',
    '#refinedstorage:autocrafter_managers',
    '#refinedstorage:autocrafting_monitors',
    'refinedstorage:wireless_autocrafting_monitor',
    'refinedstorage:creative_wireless_autocrafting_monitor',
    'refinedstorage:pattern',
    'refinedstorage:autocrafting_upgrade',

    // RS disks
    '#refinedstorage:pattern_grids',
    'refinedstorage:disk_drive',
    'refinedstorage:portable_grid',
    'refinedstorage:creative_portable_grid',

    // RS Storage blocks
    'refinedstorage:1k_storage_block',
    'refinedstorage:4k_storage_block',
    'refinedstorage:16k_storage_block',
    'refinedstorage:64k_storage_block',
    'refinedstorage:creative_storage_block',

    'refinedstorage:64b_fluid_storage_block',
    'refinedstorage:256b_fluid_storage_block',
    'refinedstorage:1024b_fluid_storage_block',
    'refinedstorage:4096b_fluid_storage_block',
    'refinedstorage:creative_fluid_storage_block',

    // RS storage components
    'refinedstorage:1k_storage_part',
    'refinedstorage:4k_storage_part',
    'refinedstorage:16k_storage_part',
    'refinedstorage:64k_storage_part',
    'refinedstorage:storage_housing',

    'refinedstorage:64b_fluid_storage_part',
    'refinedstorage:256b_fluid_storage_part',
    'refinedstorage:1024b_fluid_storage_part',
    'refinedstorage:4096b_fluid_storage_part',

    // RS disks
    '#refinedstorage:storage_disks',
    'refinedstorage:creative_storage_disk',

    '#refinedstorage:fluid_storage_disks',
    'refinedstorage:creative_fluid_storage_disk',

    // RS upgrades
    'refinedstorage:fortune_1_upgrade',
    'refinedstorage:fortune_2_upgrade',
    'refinedstorage:fortune_3_upgrade',
    'refinedstorage:silk_touch_upgrade'
];

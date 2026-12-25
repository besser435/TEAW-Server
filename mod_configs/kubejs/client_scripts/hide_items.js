// TODO: should probably just make a validated list instead of checking each time.
// Would run faster, and then we don't need the try catch block everywhere. 
RecipeViewerEvents.removeEntries('item', event => {
    let toHide = global.RAW_BLOCKED_ITEMS.filter(entry => {
        if (entry.startsWith('#')) return true;
        return Item.exists(entry);
    });

    event.remove(toHide);
});


// -- This is for the creative tab, where items will still show up. --
// -- This lets people know in their test worlds to not use the disabled items. --
ItemEvents.modifyTooltips(event => {
    global.RAW_BLOCKED_ITEMS.forEach(entry => {
        if (!entry.startsWith('#') && !Item.exists(entry)) return;

        event.modify(entry, tooltip => {
            tooltip.add(
                Text.of('Item disabled on the TEAW Server.')
                    .color(0xFF5555)
            );
        });
    });

    if (global.DEV_MODE) {
        console.info(`Registered disabled item tooltips for ${global.RAW_BLOCKED_ITEMS.length} entries`);
    }
});



// RecipeViewerEvents.addInformation('item', event => {
// 	event.add('playerplushies:player_plushie', [
// 		'plushies :3'
// 	])
// })

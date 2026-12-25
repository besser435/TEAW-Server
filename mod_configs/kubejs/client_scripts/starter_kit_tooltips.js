// Serilum's Starter Kit mod is configured to give users a mechanical saw to cut through
// the map's extremely dense forest. This is a tooltip that only applies to that saw to explain its purpose.

ItemEvents.modifyTooltips(event => {
    event.modify('create:mechanical_saw', tooltip => {
        tooltip.dynamic('teaw_starter_forest_saw')
    })
})

ItemEvents.dynamicTooltips('teaw_starter_forest_saw', event => {
    if (event.item.customData.getBoolean('teaw_starter_forest_saw')) {
        event.add(
            Text.of('Great for carving through dense forest...').color(0xAA00AA).italic()
        )
    }
})
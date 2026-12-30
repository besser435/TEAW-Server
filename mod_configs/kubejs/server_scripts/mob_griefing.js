// When gamerule mobGriefing is false, villagers and piglins cannot breed and barter,
// as picking up items is technically mobGriefing.
// This fixes that by letting them grief.

const $EntityMobGriefingEvent = Java.loadClass('net.neoforged.neoforge.event.entity.EntityMobGriefingEvent')

NativeEvents.onEvent($EntityMobGriefingEvent, event => {
    let entity = event.entity
    if (!entity) return
    
    if (entity.type == 'minecraft:villager' || entity.type == 'minecraft:piglin') {
        event.setCanGrief(true)
    }
})
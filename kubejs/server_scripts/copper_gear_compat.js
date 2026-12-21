// Remove Caverns & Chasms copper armor and tool recipes so Better Copper's
// ingot-based copper gear is used as the single balanced copper gear set (#21).
ServerEvents.recipes(event => {
  const ccCopperGear = /^caverns_and_chasms:(waxed_)?(exposed_|weathered_|oxidized_)?copper_(helmet|chestplate|leggings|boots|sword|pickaxe|axe|shovel|hoe)$/

  event.remove({ output: ccCopperGear })
})

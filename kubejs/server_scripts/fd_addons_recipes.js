ServerEvents.recipes(event => {
  event.shaped(
    Item.of('hearthandharvest:cotton_candy'),
    [
      ' S ',
      'SCS',
      ' P '
    ],
    {
      C: 'rusticdelight:cotton_boll',
      P: 'minecraft:stick',
      S: 'minecraft:sugar'
    }
  );
  event.shaped(
    Item.of('hearthandharvest:cotton_bale'),
    [
      'CCC',
      'CCC',
      'CCC'
    ],
    {
      C: 'rusticdelight:cotton_boll'
    }
  );
  event.replaceInput(
    { input: 'hearthandharvest:peanut' },
    'hearthandharvest:peanut',
    'vintagedelight:peanut'
  );
  event.replaceInput(
    { input: 'hearthandharvest:roasted_peanuts' },
    'hearthandharvest:roasted_peanuts',
    'vintagedelight:roasted_peanut'
  );
  event.replaceOutput(
    { input: 'hearthandharvest:cotton' },
    'hearthandharvest:cotton',
    'rusticdelight:cotton_boll'
  );
  event.replaceInput(
    { input: 'hearthandharvest:cherry' },
    'hearthandharvest:cherry',
    'environmental:cherries'
  );
  event.replaceInput(
    { input: '#forge:fruits/cherry' },
    '#forge:fruits/cherry',
    'environmental:cherries'
  );
  event.custom({
    type: 'farmersdelight:cooking',
    cookingtime: 200,
    experience: 1.0,
    ingredients: [
      {
        item: 'environmental:cherries'
      },
      {
        item: 'environmental:cherries'
      },
      {
        item: 'minecraft:sugar'
      }
    ],
    recipe_book_tab: 'drinks',
    result: {
      item: 'hearthandharvest:cherry_juice'
    }
  });
  event.custom({
    type: 'brewinandchewin:fermenting',
    experience: 1.0,
    fermentingtime: 9600,
    ingredients:[
      {
        item: "environmental:cherries"
      },
      {
        item: "environmental:cherries"
      },
      {
        item: "minecraft:sugar"
      },
      []
    ],
    basefluid: {
      count: 500,
      fluid: "minecraft:water"
    },
    result: {
      count: 500,
      fluid: "hearthandharvest:cherry_wine"
    }
  });
  event.remove({id: 'hearthandharvest:string_from_cotton'});
  event.remove({id: 'hearthandharvest:cotton_candy'});
  event.remove({id: 'hearthandharvest:cotton_bale'});
  event.remove({output: 'rusticdelight:cotton_boll_crate'});
  event.remove({id: 'farmersdelight:cooking/cherry_juice'});
  event.remove({id: 'hearthandharvest:integration/brewinandchewin/fermenting/cherry_wine'});
})  

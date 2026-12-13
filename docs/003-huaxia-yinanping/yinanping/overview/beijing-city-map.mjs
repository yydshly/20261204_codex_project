// Wall corridors simplified from the georeferenced 1947 map. The surviving
// sections use the positions in the Beijing heritage register, not the two gate names.
const northwest=[116.349,39.943], northBend=[116.371,39.947],
  northeast=[116.427,39.949], eastBend=[116.431,39.944],
  southeast=[116.4291,39.90014], southwest=[116.35,39.899];

export const walls={
  palaceCenter:[116.390,39.918],
  qianmen:[116.3913,39.8993],
  yongding:[116.39311,39.87106],
  xizhi:[116.350,39.939],
  dongzhi:[116.431,39.94],
  desheng:[116.3733,39.94838],
  fucheng:[116.35,39.923],
  guangan:[116.344,39.885],
  guangqu:[116.440,39.886],
  xuanwu:[116.371,39.899],
  eastTower:southeast,
  eastPark:[116.419,39.8999],
  westPark:[116.3499,39.901],
};

const south=[southwest,walls.xuanwu,walls.qianmen,[116.4125,39.8998],southeast];
const inner=[northwest,northBend,walls.desheng,northeast,eastBend,walls.dongzhi,[116.432,39.91],southeast,
  ...south.slice(0,-1).reverse(),walls.fucheng,walls.xizhi,northwest];
const outer=[southwest,[116.341,39.898],walls.guangan,[116.344,39.870],walls.yongding,
  [116.437,39.872],[116.440,39.878],walls.guangqu,[116.439,39.900],southeast];
const boundary=(...paths)=>({paths,open:true});
const region=(...paths)=>({paths});

export const cityLayers={
  inner:boundary(inner),
  outer:boundary(outer),
  axis:boundary([[116.392,39.942],walls.palaceCenter,walls.qianmen,walls.yongding]),
  palace:region([[116.3848,39.923],[116.3948,39.923],[116.3948,39.9124],[116.3848,39.9124]]),
  westProposal:region([[116.318,39.903],[116.319,39.927],[116.334,39.930],[116.347,39.925],
    [116.347,39.906],[116.338,39.900],[116.324,39.900]]),
  center:boundary([[116.355,39.9082],[116.3913,39.9087],[116.419,39.909]]),
  walk:boundary(inner,outer),
  gaps:boundary([[116.344,39.9368],[116.355,39.9368]],[[116.398,39.868],[116.398,39.874]]),
  southWork:boundary([[116.347,39.909],[116.3478,39.898],[116.361,39.897],...south.slice(1,-1).map(([lon,lat])=>[lon,lat-.002])]),
  ringWork:boundary([[116.423,39.903],[116.432,39.907],eastBend,[116.429,39.949],
    [116.374,39.95],[116.350,39.947],[116.347,39.94],[116.347,39.91]]),
  survivors:boundary([[116.4127,39.8998],[116.4267,39.90005],southeast,[116.4291,39.90248]],
    [[116.3499,39.9001],[116.3499,39.9019]]),
};

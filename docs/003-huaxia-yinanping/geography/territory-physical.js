(() => {
  const qinling = [
    [104.72,34.05],[105.67,34.15],[106.57,34.08],[107.04,34.11],
    [107.76,33.95],[108.62,33.94],[109.19,33.89],[110.15,34.01],
    [111.23,33.72],[112.38,33.15],[113.37,32.55]
  ];
  const rivers = window.GEO_BASE.rivers.filter(river => river.name === "Huai");
  const waterways = window.GEO_CHAPTERS;
  const canal = (id, prefix) => waterways.find(chapter => chapter.id === id).afterLines.map(({name, points}, index) => ({
    coordinates: points, label: index === 0 ? prefix : "", kind: "canal",
    note: name + "。地图按遗址与城市的地理位置连线，供阅读漕运走向。"
  }));
  const suiCanal = canal("sui-canal", "隋唐大运河（节点）");
  const yuanCanal = canal("yuan-canal", "元代运河（节点）");
  const southernCanal = suiCanal[0].coordinates.filter(([lon]) => lon >= 119.14);
  yuanCanal.push({ coordinates: southernCanal, label: "", kind: "canal" });

  window.TERRITORY_CANALS = {
    "sui-reunion": suiCanal, "tang-west": suiCanal, "five-dynasties-923": suiCanal,
    "song-jin": suiCanal, "yuan-unification": yuanCanal, "yuan-ming": yuanCanal, "ming-qing": yuanCanal
  };
  window.TERRITORY_PHYSICAL = {
    rain: {
      lines: window.TERRITORY_RAIN_400.map((coordinates, index) => ({
        coordinates, kind: "rain", label: index === 0 ? "400 毫米线" : ""
      })),
      note: "400 毫米线为 1981—2010 年平均降水的现代参照。"
    },
    rivers: {
      lines: [{coordinates: qinling, label: "秦岭—桐柏山（山脉方向）", kind: "ridge"},
        ...rivers.map((river, index) => ({coordinates: river.path, label: index === 0 ? "淮河（现代河道）" : "", kind: "river"}))],
      note: "秦岭为山脊方向示意，淮河取现代河道。"
    },
    passes: { note: "关隘和山脉标注为方位参照。" }
  };
})();

// Drawings share the 96 × 64 coordinate system. Details indicate the form without copying inscriptions.
(() => {
  const rim = (pattern, edge = "") =>
    '<path d="M48 7c13-2 25 9 26 23 1 15-9 26-24 27S23 48 22 33 33 8 48 7Z"/>' +
    '<circle class="form-detail" cx="48" cy="32" r="20"/>' + edge + pattern;
  const cash = (hole, strokes, border = "") =>
    '<circle cx="48" cy="32" r="25"/><circle class="form-detail" cx="48" cy="32" r="21"/>' +
    '<path class="form-cutout" d="' + hole + '"/>' + border + '<path class="form-detail" d="' + strokes + '"/>';
  const phone = content =>
    '<rect x="31" y="5" width="34" height="54" rx="5"/><rect class="form-light" x="35" y="13" width="26" height="37" rx="2"/>' +
    '<path class="form-detail" d="M44 9h8m-8 45h8"/>' + content;
  const banknote = centre =>
    '<rect x="9" y="14" width="78" height="37" rx="2"/><rect class="form-detail" x="13" y="18" width="70" height="29" rx="1"/>' +
    '<path class="form-detail" d="M17 22h10m-10 3h6m52-3h5m-5 3h5m-63 17h10m48 0h5m-21-18h11m-11 17h11"/>' + centre;
  const metal = path => '<path d="' + path + '"/>';
  const seals = '<path class="form-red" d="M56 16h8v8h-8zm-9 27h9v8h-9z"/>';
  const ledgerLines = '<path class="form-detail" d="M21 25h20m-20 7h20m-20 7h20m14-14h20m-20 7h20m-20 7h20m-47-18v23m34-23v23"/>';
  const document = (shape, design) => '<path d="' + shape + '"/>' + design;
  const accountRows = '<path class="form-detail" d="M23 32h50m-50 7h50m-50 7h50m13-14v14m28-14v14"/>';

  window.MONEY_SHAPES = {
    "grain-rations": '<path d="M15 35c5 27 60 27 66 0Z"/><ellipse class="form-light" cx="48" cy="35" rx="33" ry="8"/>' +
      '<path class="form-detail" d="M30 35q3-6 7-6m1 9q3-6 7-6m3 4q3-6 7-6m3 8q3-6 7-6m-14 8q3-6 6-6"/>' +
      '<path class="form-detail" d="M54 27q6-11 16-19m-10 12q8 0 11-6m-15 10q-3-6 3-11m-7 15q-5-5-2-11"/>',
    "barley-stalks": '<path class="form-detail" d="M42 58q1-27-12-49m17 48Q55 28 65 9M43 47q11-10 20-10m-18 7q-18-8-24-17"/>' +
      '<path d="M30 13q-9-1-8-9 8 1 10 7 3-8 8-7 2 6-7 13-9 1-13-5 6-2 11 2 4 1 9-5-1 10-6 12-8 0-12-5 5-1 10 3 4 2 9-4 0 6-6 11-8 1-12-5 5 0 10 3Z"/>' +
      '<path d="M64 12q-5-6-1-9 6 3 4 8 6-6 10-4-1 6-9 8-6-1-7-6 4 2 5 5 6 1 10-3-1 7-10 9-6-2-7-6 5 1 6 5 5 0 9-3-1 8-10 9-6-1-7-6 4 3 6 5Z"/>',
    "uruk-tablet": '<path d="m28 9 35-2 9 5 4 33-4 9-38 3-12-6-3-32Z"/>' +
      '<path class="form-detail" d="m26 25 44-3m-42 15 45-3M45 12l4 39m12-39 4 9M30 17l3 4 4-5m-7 13 4 3 4-4m17 0 4 4 4-5m-30 15 3 4 4-5m14 1 4 4 4-5m5 0 4 4"/>',
    "loan-tablet": '<path d="M23 13q8-7 18-6l28 2q7 4 6 13l-1 27q-5 7-15 8l-34-2q-5-5-5-14l1-20Z"/>' +
      '<path class="form-detail" d="m27 20 38-2m-37 11 42-3m-40 11 37-2m-38 12 38-2m-34-28 2 4 4-4m7 8 2 4 4-4m-15 8 2 4 4-4m10 9 2 4 4-4"/>',
    "cowrie-pair": '<path class="form-detail" d="M19 35 75 24"/><g transform="rotate(-22 33 33)"><ellipse cx="33" cy="33" rx="13" ry="20"/>' +
      '<path class="form-shadow" d="M32 18q8 15 1 29-3-13-1-29Z"/><path class="form-detail" d="m28 24 7 2m-7 3 8 2m-8 3 8 2m-8 3 7 2"/></g>' +
      '<g transform="rotate(-19 61 30)"><ellipse cx="61" cy="30" rx="11" ry="17"/><path class="form-shadow" d="M61 17q5 13 0 26-3-12 0-26Z"/><path class="form-detail" d="m57 24 7 2m-7 3 7 2m-7 3 7 2"/></g>',
    "jade-blade": '<path d="m13 45 16-8 2 3L68 12q2 6 7 9l6 2-7 12-41 14-13 7-7-7Z"/>' +
      '<path class="form-detail" d="M35 44 71 29m-46 15-5 3 5 4 5-3-2-4"/><circle class="form-cutout" cx="21" cy="49" r="1.8"/>',
    "rough-silver": metal("m12 37 13-14 15 1 9 11-5 10-22 5-11-6Zm37 7 13-15 15 2 7 8-5 10-20 4Z") +
      '<path class="form-detail" d="m15 38 17 3 13-6m9 8 18 2 9-6M46 18v11m-11-8h22m-18 0-4 7h8Zm14 0-4 7h8Z"/>',
    "weighed-gold": metal("m19 32 17-13 20 4 15 14-7 8-34 5-12-8Zm54 11 8-7 6 2 3 6-8 6-9-4Z") +
      '<path class="form-detail" d="m19 33 14 6 21-2 12-5m-22 9 5 3m3-3 5 3m3-5 5 3"/>',
    "ying-yuan": metal("m18 20 19-3 9 2 29-4 4 35-22 3-15-1-19 3-3-12Z") +
      '<path class="form-detail" d="m27 21 4 31m13-33 3 32m14-33 3 32m-43-23 55-6m-54 16 54-6m-53 13 54-5m-49-14 4 3-3 4m18-10 5 3-4 3m17 3 4 2-3 4m-26 3 4 2-3 3"/>',
    "electrum": '<path d="M32 11q13-7 28-3l11 10 4 20-9 13-15 5-16-3-12-11-2-13Z"/>' +
      '<path class="form-shadow" d="m52 15 12 4 4 14-6 11-10-8-3-11Z"/><path class="form-detail" d="M51 21q-12-5-17 7l-4 7 6 3 4-3 4 6 6-5m-13-7 3-1m16-10 8 17m-3-17 5 13"/>',
    "knife-and-spade": '<path d="M31 14a5 5 0 1 1 7 5l-2 13Q28 45 14 54l-4-4q13-17 19-28l3-5a5 5 0 0 1-1-3Z"/>' +
      '<circle class="form-cutout" cx="36" cy="14" r="2.2"/><path class="form-detail" d="M15 48q14-16 17-27"/>' +
      '<path d="M62 9h12l1 12 10 6 3 27-14-3-6-9-5 10-15 3 4-27 10-7Z"/><path class="form-detail" d="M68 13v8m-9 8 18 1m-16 4v12m15-13v12"/>',
    "silver-spade": '<path d="m40 6 15 1 2 17 15 8 4 24-15-4-12-10-9 10-17 4 3-23 13-9Z"/>' +
      '<path class="form-cutout" d="m43 9 9 1 1 12-10-1Z"/><path class="form-detail" d="M25 36q23-12 49 0M36 39v11m26-11v10m-14-15v7"/>',
    "banliang": cash("M42 26h12v12H42Z", "M28 30h11m-10-4h8m-6 0v13m4-10v10m23-15h8m-7 3h8v11h-8Zm0 6h8"),
    "wuzhu": cash("M40 25h16v14H40Z", "M28 26h7m-6 4h8m-9 5h8m-4-9v13m28-13h7m-8 5h8m-8 7h9m-4-12v12"),
    "roman-as": rim('<path class="form-detail" d="M31 40h30l7-9m-35 8 5-9 10 2v-9h5v8l9 1 5 3m-31 9h23m-26 3h24"/>'),
    "athens-owl": rim('<path class="form-light" d="M39 41q-5-18 9-20 14 2 9 20l-6 7h-6Z"/><circle class="form-shadow" cx="44" cy="26" r="4"/><circle class="form-shadow" cx="53" cy="26" r="4"/><path class="form-detail" d="m46 32 2 4 2-4m-10 5 7 8m9-7-5 7m-13 3h20m3-22 4-8m-5 4 4 1"/>'),
    "kaiyuan": cash("M42 26h12v12H42Z", "M44 17h8m-11 4h13m-8-4v8m4-8v8m-7 18h9m-9 5h10m-11 2h12M29 28h9m-8 4v8m6-8v8m20-10h9m-7 4h7m-6 3h5"),
    "liang-iron": cash("M41 25h14v14H41Z", "M45 17h6m-7 4h8m-9 22h9m-8 4h7M28 34h7m25-5 7 9",
      '<path class="form-detail" d="m30 19 2 2m29-3 2 1M31 45l2 2m28 0 2-2M25 25l1 1m43 11 1 1"/>'),
    "wado": cash("M43 27h10v10H43Z", "M44 17h8m-4 0v7m-4-3h8m-7 21h7v6h-7zM31 27l6 4-6 4m28-6h6v7h-6z"),
    "tax-silver-disc": '<path d="M16 35c-1-12 17-23 34-23s31 8 31 20-14 21-33 22S17 47 16 35Z"/>' +
      '<path class="form-detail" d="M22 38c6 9 40 12 53-1M30 26h33m-29 5h23m-31 6h34m-23-13v15m11-16v15m9-13v12"/>',
    "solidus": rim('<path class="form-light" d="m35 46 5-8 5-3-1-9 7-7 8 4 3 6-4 5v5l5 7Zm9-21 13-6 4 5-13 4Z"/>'),
    "folded-silk": '<path d="m10 42 19-20 34-9 18 7 7 17-22 15-45 5Z"/><path class="form-light" d="m10 42 43-7 28-15 7 8-29 17-41 9Z"/>' +
      '<path class="form-detail" d="m24 39 9-9 25-7m4 23 23-13m-64 8 14-2m-9 15 15-2m26 0 20-14m-71 6 6 6m-1-6 6 5"/>',
    "coin-string": '<path class="form-detail" d="M26 41c-13-19 18-31 36-28 15 1 20 12 18 20l-4 8"/> ' +
      '<g transform="rotate(-24 48 37)"><ellipse cx="38" cy="36" rx="13" ry="19"/><ellipse cx="48" cy="36" rx="13" ry="19"/><ellipse cx="58" cy="36" rx="13" ry="19"/><path class="form-cutout" d="M52 32h10v9H52Z"/><path class="form-detail" d="M55 25h5m-5 21h6"/></g>',
    "flying-money": document("m18 17 20-7 16 7 19-6 4 31-21 10-17-7-20 7Z",
      '<path class="form-detail form-dashed" d="m39 12 1 32m15-25 2 29"/><path class="form-detail" d="m25 25 10-4m-10 10 9-3m28-4 9-3m-9 8 9-3"/><path class="form-red" d="M54 31a6 6 0 0 0 1 12Zm2 0a6 6 0 0 1 1 12Z"/>'),
    "gotland-cut": metal("m21 23 13-11 16 2 8 9-17 26-16-5-6-10Zm36 16 13-14 8 4 5 12-4 11-15 1Z") +
      '<path class="form-detail" d="m26 24 9-7 13 2m-22 9 14 14m-4-22 11 11m19 5 7 11m-9-5 9-5"/>',
    "song-cash": cash("M43 27h10v10H43Z", "M44 17h8m-7 4 6 3m-7 18h8m-9 7h10M29 30h9m-8 4h8m-5 2v4m22-10h11m-6 0v9"),
    "sichuan-iron": cash("M39 24h18v16H39Z", "M43 16h10m-7 2v5m-5 21h12m-6 0v5M28 24l8 10-8 5m33-13h6m-6 12h6",
      '<path class="form-dashed form-detail" d="M48 13a19 19 0 1 1 0 38 19 19 0 1 1 0-38Z"/>'),
    "song-notes": document("M27 6h40l1 53-39-1Z",
      '<rect class="form-detail" x="32" y="11" width="30" height="42" rx="1"/><path class="form-detail" d="M35 21h24m-24 24h24m-20-20v15m8-15v15m8-15v15m-18-9h20m-20 5h20"/><path class="form-red" d="M48 39h10v8H48Z"/>'),
    "silver-penny": rim('<path class="form-detail" d="M31 32h34M48 15v34m-14-19h29m-13-12v29m6-7 3 4m-23-2-3 3m3-29-3 4m26-4 4 4"/>'),
    "waisted-silver": metal("m11 20 16-8 15 8 13 1 15-8 15 8-1 26-16 6-15-7-12-1-15 8-15-8Z") +
      '<path class="form-detail" d="m18 25 12-5 12 5m13 1 16-6 9 5M18 43l10 4 12-6m16 0 13 5 10-4"/><path class="form-shadow" d="M43 28h11v11H43Z"/>',
    "florin": rim('<path class="form-light" d="M48 17q-8 9-3 16-8-12-13-6-4 5 7 11l6-3-1 7-5 2q4 6 9 2 5 4 9-2l-5-2-1-7 6 3q11-6 7-11-5-6-13 6 5-7-3-16Z"/>'),
    "yuan-note": document("m27 5 42 1v50l-40 3Z",
      '<path class="form-detail" d="M32 11h31v41H33Zm4 9h24m-23 7h21m-21 5h21m-21 5h21m-21 4h10"/>' + seals),
    "ming-note": document("M26 4h44l1 55H25Z",
      '<rect class="form-detail" x="30" y="8" width="36" height="47" rx="1"/><path class="form-detail" d="M35 18h25m-24 9h24m-23 2v13m5-13v13m5-13v13m5-13v13m5-13v13m-22 6h24"/>'),
    "merchant-bill": document("m14 19 62-9 7 32-8 9-61 4Z",
      '<path class="form-detail" d="m22 28 37-6m-37 13 47-7m-47 14 35-5m7 2q7-7 9-2t-7 9m10-3v7l7-8"/>'),
    "qing-cash": cash("M40 24h16v16H40Z", "M46 15h7m-4-2v9m-5 21h9m-10 5h12M28 29h10m-10 5h10m-7 4h4m24-9h9m-8 4h7m-7 5h7"),
    "sycee": '<path d="M12 30q9-17 21-14 15 11 30-1 13-3 22 15l-5 15-12 5H28l-12-6Z"/>' +
      '<path class="form-light" d="M16 29q9-12 18-8 14 7 29-1 12-4 18 9-10 10-33 11-24-1-32-11Z"/><path class="form-detail" d="M28 42q18 6 37 0m-30-15 11 1m-2 5 11-1"/>',
    "koban": '<path d="M48 4q17 1 19 24 1 28-18 32-20-2-20-29Q29 7 48 4Z"/>' +
      '<path class="form-detail" d="M34 21h28m-29 4h31m-31 5h31m-31 5h31m-30 5h29m-26 4h23M44 18l4-7 4 7m-11-3 7 2 7-2m-11 36 4-7 4 7m-11-3 7 2 7-2"/>',
    "eight-reales": rim('<path class="form-light" d="M37 22h22v16q-1 9-11 12-10-3-11-12Z"/><path class="form-detail" d="M48 23v24m-10-13h20m-28-9v17m36-17v17"/>'),
    "merchant-silver": '<path d="m10 34 8-12 16-5 12 11 14-4 12-8 11 10 3 11-10 9-55 1Z"/>' +
      '<path class="form-light" d="m15 32 10-9 11-2 11 11 15-4 10-8 6 8-7 8-46 3Z"/><path class="form-detail" d="m32 28 7 5m16-1 7 3m-34 7 37 1"/>',
    "swedish-plate": '<path class="form-shadow" d="m12 17 65-7 8 7 3 36-71 7-5-6Z"/><path d="m9 12 69-6 5 42-70 7Z"/>' +
      '<g class="form-light"><circle cx="20" cy="21" r="5"/><circle cx="68" cy="17" r="5"/><circle cx="23" cy="44" r="5"/><circle cx="71" cy="39" r="5"/><circle cx="46" cy="30" r="8"/></g>' +
      '<path class="form-detail" d="m41 32 4-6 6 5m-11 2 12-1m-32-13v4m48-8v4m-45 23v4m48-9v4"/>',
    "bank-note": document("m10 13 74 1-1 37-72 1Z",
      '<path class="form-detail" d="M15 19h63m-61 6h44m-45 5h60m-60 5h48m-48 5h59m-57 5h33"/><ellipse class="form-red" cx="70" cy="42" rx="7" ry="6"/>'),
    "open-ledger": '<path class="form-shadow" d="M12 13q19-5 36 3 17-8 36-3v36q-18-1-36 8-17-8-36-8Z"/>' +
      '<path d="M15 10q18-3 33 6 15-9 33-6v35q-17-1-33 8-16-9-33-8Z"/><path class="form-detail" d="M48 16v36"/>' + ledgerLines,
    "sycee-tael": '<path d="M13 35q10-14 24-14l11 4 14-5q12 0 21 14l-8 10-20 7H39l-16-5Z"/>' +
      '<path class="form-light" d="m17 34 16-10 15 4 17-4 13 9-12 8-32 4Z"/><path class="form-detail" d="M38 32h17m-14 5h11m-24 8 15 3m13-1 15-5"/>',
    "silver-dollar": rim('<path class="form-light" d="m34 46 5-8 5-3-1-8 6-9 9 3 4 8-5 4 1 6 6 7Z"/><path class="form-detail" d="M34 18l-3 4m29 18 4 3"/>'),
    "draft": document("M28 6h37l3 51-38 1Z",
      '<path class="form-detail" d="M33 12h27v40H34Zm7 4v16m7-13v20m7-23v20m-13 7v5m12-5v5"/><path class="form-detail form-dashed" d="M28 35h39"/><path class="form-red" d="M54 26a8 8 0 0 0 0 16Zm2 0a8 8 0 0 1 0 16Z"/>'),
    "shop-note": document("M30 5h38v53l-40-1Z",
      '<path class="form-detail" d="M35 10h28v43H35Zm6 5h15m-14 5v15m6-14v13m7-13v14"/><rect class="form-red" x="42" y="37" width="14" height="13"/><path class="form-light" d="M46 40h6v7h-6Z"/>'),
    "bank-cheque": document("M7 17h82v32H7Z",
      '<path class="form-detail form-dashed" d="M26 17v32"/><path class="form-detail" d="M12 24h9m-9 7h9m-9 7h9m12-14h21m-21 8h33m-33 8h19m11 2h20m-19-2q7-8 9-4t9-3"/><rect class="form-detail" x="71" y="23" width="12" height="9" rx="1"/>'),
    "gold-bar": metal("m23 18 43-1 14 24-20 8-44-6Z") +
      '<path class="form-light" d="m23 18 43-1 8 16-44 3Z"/><path class="form-detail" d="m30 36-6 9m50-12-4 12M36 25h22m-18 4h15"/>',
    "standard-silver": rim('<path class="form-detail" d="M39 44q-10-5-9-16m9 16-2-9m20 9q10-5 9-16m-9 16 2-9"/><path class="form-light" d="M41 27h14v13H41Zm5-6h4l4 6H42Z"/>'),
    "fabi-note": banknote('<ellipse class="form-light" cx="43" cy="32" rx="12" ry="10"/><path class="form-detail" d="m36 38 4-5 2-6 5 1 1 5 3 5m-28-8h6"/>'),
    "early-rmb": banknote('<path class="form-light" d="m30 38 7-10 7 5 7-9 12 14Zm17-7 4 4 9-8m-25 9h26"/><circle class="form-red" cx="69" cy="30" r="3"/>'),
    "rmb": banknote('<ellipse class="form-light" cx="63" cy="32" rx="11" ry="10"/><path class="form-detail" d="m59 38 2-5-1-5 5-4 4 5-3 5 3 4M25 31h7m-7 6h12m5-13v16"/>'),
    "silver-certificate": banknote('<ellipse class="form-light" cx="48" cy="32" rx="10" ry="11"/><path class="form-detail" d="m40 38 4-4v-6l6-3 3 4-2 5 4 4"/><circle cx="68" cy="32" r="5" fill="#809ca4"/>'),
    "us-silver": rim('<path class="form-light" d="m37 43 5-7-2-5 1-6 5-7 9 3 5 10-4 3 2 5 5 4Z"/><path class="form-detail" d="M35 18l-2 3m-2 4 1 3m26 15 3 3"/>'),
    "clad-quarter": '<ellipse class="form-shadow" cx="48" cy="41" rx="31" ry="14"/><ellipse class="form-light" cx="48" cy="36" rx="31" ry="15"/>' +
      '<ellipse class="form-detail" cx="48" cy="35" rx="25" ry="10"/><path class="form-detail" d="m26 48 1 4m6-2 1 4m6-3 1 4m7-4v4m7-4v4m7-5v4m6-6v4m-33-17h23m-18-5h13m-13 9h13"/>',
    "payroll-ledger": '<rect x="16" y="13" width="64" height="39" rx="3"/><rect class="form-light" x="22" y="19" width="52" height="9" rx="1"/>' +
      '<path class="form-detail" d="M27 23h20m13 0h9"/>' + accountRows,
    "chip-card": '<rect x="12" y="13" width="72" height="40" rx="5"/><rect class="form-gold" x="21" y="24" width="15" height="11" rx="2"/>' +
      '<path class="form-detail" d="M27 24v11m4-11v11m-10-6h15m28-6q4 4 0 8m4-11q7 7 0 14m4-17q10 10 0 20m-49 8h29m13 0h9"/>',
    "qr-phone": phone('<path class="form-detail" d="M39 25v-6h5m8 0h5v6m0 10v6h-5m-8 0h-5v-6m2-7h13"/><path class="form-shadow" d="M43 23h4v4h-4Zm6 0h4v4h-4Zm-6 8h4v4h-4Zm7 0h4v4h-4Z"/>'),
    "renminbi-wallet": phone('<path class="form-shadow" d="M38 28h20v12H38Zm1-2 16-4 1 4"/><path class="form-cutout" d="M53 32h5v4h-5Z"/><path class="form-detail" d="m43 30 3 4 3-4m-3 4v4m-3-3h6"/>'),
    "sand-dollar": phone('<circle class="form-detail" cx="48" cy="30" r="10"/><path class="form-gold" d="m48 22 2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z"/><path class="form-detail" d="M40 43q3 3 6 0t6 0 5 0"/>'),
    "bitcoin-token": rim('<path class="form-light" d="m48 18 13 14-13 13-13-13Z"/><path class="form-detail" d="m40 32 8-7 8 7-8 7Zm3 1h10"/>'),
    "usdc": '<circle cx="48" cy="32" r="23"/><circle class="form-detail form-dashed" cx="48" cy="32" r="18"/><path class="form-detail" d="M55 23q-9-5-14 1-5 5 7 8t5 9q-5 4-13-1m8-23v30"/>' +
      '<circle class="form-light" cx="48" cy="9" r="2.8"/><circle class="form-light" cx="23" cy="33" r="2.8"/><circle class="form-light" cx="73" cy="33" r="2.8"/><circle class="form-light" cx="48" cy="55" r="2.8"/>'
  };
})();

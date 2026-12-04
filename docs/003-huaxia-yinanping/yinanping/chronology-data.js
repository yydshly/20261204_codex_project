(() => {
  "use strict";

  const {
    HISTORY_PARTS: parts,
    HISTORY_RESEARCH: research,
    HISTORY_CULTURE: culture,
    HISTORY_PERSPECTIVES: perspectives,
    HISTORY_EVIDENCE: evidence,
    HISTORY_ENVIRONMENT: environment,
    HISTORY_GUIDED: guided,
    HUAXIA_GUIDES: guides,
    HUAXIA_RECENT: recent,
    HUAXIA_THREADS: threads,
    HUAXIA_STORY_INDEX: storyIndex,
    HUAXIA_CIVILIAN_INDEX: civilianIndex,
    HUAXIA_EMOTION_LEGACY_SOURCES: emotionLegacySources,
  } = window;

  const sources = new Map(Object.entries(Object.assign(
    {},
    ...[...parts, ...research, ...culture, ...perspectives, ...evidence, ...environment, ...guided]
      .map(part => part.sources),
    recent.sources,
    ...threads.map(thread => thread.sources),
    emotionLegacySources,
  )));
  const eras = [
    ...research.flatMap(part => part.prelude ? [part.prelude] : []),
    ...parts.flatMap(part => part.eras),
  ];
  const chapters = research.flatMap(part => part.chapters);
  const comparisons = research.flatMap(part => part.comparisons || []);
  const cases = perspectives.flatMap(part => part.cases);
  const notes = evidence.flatMap(part => part.notes);
  const environments = environment.flatMap(part => part.records);
  const cultureEras = culture.flatMap(part => part.eras);
  const practicalGuides = guided.flatMap(part => part.cards);
  const regionalChapters = threads.flatMap(thread => thread.chapters.map(chapter => ({ ...chapter, thread })));
  const categories = {
    history: "史事与人物",
    research: "深读专题",
    parallel: "并行年代",
    perspective: "多视角案例",
    evidence: "史料补证",
    culture: "文化与日常",
    environment: "环境与治理",
    practical: "制度导读",
    featured: "人物专篇",
    thread: "地方与人物专题",
  };
  const groups = [
    { title: "史事、人物与时代深读", kinds: ["history", "research", "featured"] },
    { title: "并存政权与人物处境", kinds: ["parallel", "perspective", "evidence"] },
    { title: "地方、将臣与普通人的故事", kinds: ["thread"] },
    { title: "制度、日常生活与环境", kinds: ["practical", "culture", "environment"] },
  ];

  function paragraph(title, text, keys = []) {
    return { title, text, keys };
  }

  function withSources(title, section) {
    return paragraph(title, section.text, section.sources);
  }

  function normalize(item, kind, era, url, options) {
    return {
      id: item.id,
      title: item.title,
      date: item.date || item.period || era.period,
      era,
      kind,
      url,
      ...options,
    };
  }

  function storyRecord(story, era, url = "../index.html#moment/" + story.id) {
    return normalize(story, "history", era, url, {
      label: story.type,
      lead: story.lead,
      keys: story.sources,
      tags: story.tags,
      ...storyIndex[story.id],
      sections: [paragraph("经过", story.story), paragraph("历史影响", story.value)],
    });
  }

  function chapterRecord(chapter, era) {
    return normalize(chapter, "research", era, "../index.html#chapter/" + chapter.id, {
      lead: chapter.lead,
      people: chapter.people.map(person => person.name),
      sections: [
        ...chapter.phases.map(phase => withSources(phase.date + " · " + phase.title, phase)),
        ...chapter.people.map(person => withSources(person.name, person)),
        withSources("当时的社会与生活", chapter.society),
        withSources("史料依据", chapter.evidence),
      ],
    });
  }

  function perspectiveRecord(item, era) {
    return normalize(item, "perspective", era, "../index.html#perspective/" + item.id, {
      lead: item.summary,
      viewpoints: item.voices.map(voice => voice.role),
      sections: [
        ...item.voices.map(voice => withSources(voice.role, voice)),
        ...item.effects.map(effect => withSources(effect.date + " · " + effect.title, effect)),
        paragraph("证据所及", item.boundary),
      ],
    });
  }

  function evidenceRecord(item, era) {
    return normalize(item, "evidence", era, "../index.html#perspective/" + item.id, {
      lead: item.gap,
      sections: [
        ...item.findings.map(finding => withSources(finding.heading, finding)),
        paragraph("还有哪些问题", item.remaining),
      ],
    });
  }

  function cultureRecord(item, era) {
    return normalize(item, "culture", era, "../index.html#culture/" + item.id, {
      lead: item.what,
      label: item.kind,
      tags: [item.place],
      places: [item.place],
      keys: item.sources,
      sections: [paragraph("看见了什么", item.value), paragraph("证据所及", item.limits)],
    });
  }

  function environmentRecord(item, era) {
    return normalize(item, "environment", era, "../index.html#environment/" + item.id, {
      lead: item.place,
      tags: item.themes,
      places: [item.place],
      sections: [
        withSources("环境", item.condition),
        withSources("影响", item.impact),
        withSources("应对", item.response),
        withSources("后续", item.legacy),
        paragraph("证据所及", item.limits),
      ],
    });
  }

  function guideRecord(item, era) {
    return normalize(item, "practical", era, "../index.html#reading/" + item.id, {
      relatedEras: item.eras,
      lead: item.summary,
      tags: [item.topic],
      sections: [
        ...item.steps.map(step => paragraph(step.title, step.detail || step.brief, step.sources)),
        paragraph("证据所及", item.limits),
      ],
    });
  }

  function comparisonRecord(item, era) {
    return normalize(item, "parallel", era, "../index.html#parallel/" + item.id, {
      date: item.range.join("—") + "年",
      lead: item.note,
      keys: item.sources,
      sections: item.rows.map(row => paragraph(row.name, row.years.join("—") + "年")),
    });
  }

  function threadRecord(chapter, era) {
    const civilian = chapter.civilian || civilianIndex?.[chapter.id];
    return normalize(chapter, "thread", era, "", {
      thread: chapter.thread.id,
      year: chapter.year,
      lead: chapter.brief,
      tags: [chapter.thread.title],
      places: [...new Set([...(chapter.places || []), chapter.thread.region].filter(Boolean))],
      people: chapter.people || [],
      viewpoints: chapter.viewpoints || [],
      refs: chapter.refs || [],
      guard: chapter.guard,
      values: (chapter.values || []).map(value => withSources(value.title, value)),
      memory: chapter.memory && withSources(chapter.memory.label, chapter.memory),
      civilian: civilian && {
        ...withSources(civilian.name, civilian),
        year: civilian.year ?? chapter.year,
        date: civilian.date || chapter.date,
      },
      sections: chapter.sections.map(section => withSources(section.title, section)),
    });
  }

  function coreRecords(era) {
    const upcoming = new Map();
    const unmatched = [];
    const anchors = new Set(era.entries.map(story => story.id));
    for (const chapter of chapters.filter(item => item.era === era.id)) {
      const record = chapterRecord(chapter, era);
      if (anchors.has(chapter.before)) {
        const bucket = upcoming.get(chapter.before) || [];
        bucket.push(record);
        upcoming.set(chapter.before, bucket);
      } else {
        unmatched.push(record);
      }
    }
    const records = [
      ...era.entries.flatMap(story => [...(upcoming.get(story.id) || []), storyRecord(story, era)]),
      ...unmatched,
    ];
    if (era.id === "modern") {
      for (const story of recent.stories) {
        const after = records.findIndex(record => record.id === story.after);
        records.splice(after < 0 ? records.length : after + 1, 0, storyRecord(story, era, ""));
      }
    }
    return records;
  }

  const recordsByEra = new Map(eras.map(era => {
    const periodCases = cases.filter(item => item.era === era.id);
    const caseIds = new Set(periodCases.map(item => item.id));
    const archive = cultureEras.find(item => item.id === era.id);
    return [era.id, [
      ...coreRecords(era),
      ...comparisons.filter(item => item.era === era.id).map(item => comparisonRecord(item, era)),
      ...periodCases.map(item => perspectiveRecord(item, era)),
      ...notes.filter(item => caseIds.has(item.caseId)).map(item => evidenceRecord(item, era)),
      ...regionalChapters.filter(item => item.era === era.id).map(item => threadRecord(item, era)),
      ...practicalGuides.filter(item => (item.era || item.eras?.[0]) === era.id).map(item => guideRecord(item, era)),
      ...(archive?.items || []).map(item => cultureRecord(item, era)),
      ...environments.filter(item => item.era === era.id).map(item => environmentRecord(item, era)),
    ]];
  }));

  window.HUAXIA_CHRONOLOGY = {
    eras, recordsByEra, groups, sources, categories, threads, through: recent.through, guides: Object.assign({}, ...guides),
  };
})();

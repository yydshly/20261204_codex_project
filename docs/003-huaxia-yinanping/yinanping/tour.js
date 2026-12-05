(() => {
  const byYear = (a, b) => a.year - b.year || a.story_id.localeCompare(b.story_id);

  function buildTour(definition, stories, archive) {
    const catalog = new Map(archive.map(story => [story.record, story]));
    const ordered = [...stories].sort((a, b) => a.order - b.order).map(story => {
      const { quote, visit } = catalog.get(story.story_id) || {};
      return { ...story, quote, visit, layer: story.event_place.off_map ? "edge" : "map" };
    });
    return definition.chapters.map(chapter => {
      const entries = chapter.id === "prologue" || chapter.id === "epilogue"
        ? [...ordered].sort(byYear) : ordered.filter(story => story.chapter_id === chapter.id);
      return { ...chapter, entries, holds: chapter.stops ? entries.filter(story => story.stop) : [] };
    });
  }

  if (typeof module === "object" && module.exports) {
    module.exports = { buildTour };
    return;
  }

  window.HUAXIA_BUILD_TOUR = buildTour;
})();

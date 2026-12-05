function normalizeAddress(address, includeFragment = true) {
  const url = new URL(address);
  if (!includeFragment) url.hash = "";
  return url.href;
}

function hasSession(address) {
  const url = new URL(address);
  const parameter = /^(?:jsessionid|phpsessid|session(?:_?id|_?key|_?token)?|login(?:_?token|_?id)?|access_token)$/i;
  return [...url.searchParams.keys()].some(key => parameter.test(key)) ||
    /(?:^|[;/])(?:jsessionid|phpsessid|session)(?:[=/;]|$)/i.test(url.pathname.replace(/%3b/gi, ";").replace(/%3d/gi, "=")) ||
    /(?:^|\/)(?:login|sign-in|signin)(?:\/|[.]|$)/i.test(url.pathname);
}

function storySourceKeys({ emotion, chapter, record }) {
  return new Set([
    ...emotion.sources,
    ...emotion.legacy.sources,
    emotion.quote?.source,
    emotion.rehabilitated?.source,
    ...emotion.visit.map(place => place.source),
    ...(chapter?.sections || record.sections).flatMap(section => section.sources || []),
    ...(chapter?.values || record.values || []).flatMap(value => value.sources || []),
    ...(chapter?.memory?.sources || record.memory?.sources || []),
  ].filter(Boolean));
}

module.exports = { hasSession, normalizeAddress, storySourceKeys };

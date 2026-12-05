export async function request(name, format = "json") {
  const response = await fetch(name);
  if (!response.ok) throw new Error("无法读取 " + name);
  return response[format]();
}

export async function readArchive() {
  const markup = await request("index.html", "text");
  const index = new DOMParser().parseFromString(markup, "text/html");
  window.HUAXIA_THREADS = [];
  window.HUAXIA_EMOTION_STORIES = [];
  window.HUAXIA_ADD_EMOTION_THREAD = thread => {
    window.HUAXIA_THREADS.push(thread);
    for (const chapter of thread.chapters) window.HUAXIA_EMOTION_STORIES.push({ ...chapter.emotion, record: chapter.id });
  };
  const paths = [...index.querySelectorAll("head script[src]")].map(script => script.getAttribute("src"))
    .filter(src => /^threads\/emotions?-[a-z0-9-]+\.js$/u.test(src) && src !== "threads/emotion-journeys.js");
  await Promise.all(paths.map(src => new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.async = false;
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error("无法读取故事资料 " + src));
    document.head.append(script);
  })));
  return window.HUAXIA_EMOTION_STORIES;
}

export function voicePlayer(onEnd,onError,media=new Audio(),{stream=false}={}) {
  const files=new Map();
  let current=null, version=0;
  let rangeSupport, preload;
  const trackUrl=track=>new URL((track.directory || "voice")+"/"+track.file,import.meta.url).href;

  // Keep seeking available on static servers that do not serve byte ranges.
  function blobUrl(track) {
    if(!files.has(track.file)){
      const fetching=fetch(trackUrl(track)).then(async response=>{
        if(!response.ok)throw new Error("语音未载入："+track.chapter);
        return URL.createObjectURL(await response.blob());
      }).catch(error=>{
        files.delete(track.file);
        throw error;
      });
      files.set(track.file,fetching);
    }
    return files.get(track.file);
  }

  function supportsRanges(url) {
    if(!stream)return Promise.resolve(false);
    if(!rangeSupport) {
      rangeSupport=fetch(url,{headers:{Range:"bytes=0-0"}}).then(response=>{
        response.body?.cancel().catch(()=>{});
        return response.status===206;
      }).catch(()=>{rangeSupport=null;return false;});
    }
    return rangeSupport;
  }

  function clearPreload() {
    if(!preload)return;
    preload.removeAttribute("src");
    preload.load();
    preload=null;
  }

  async function warm(track) {
    if(!track)return;
    const url=trackUrl(track);
    if(!await supportsRanges(url)) {
      await blobUrl(track);
      return;
    }
    if(media.src===url || preload?.src===url)return;
    clearPreload();
    preload=new Audio();
    preload.preload="metadata";
    preload.src=url;
  }

  function ready() {
    if(media.readyState>=1)return Promise.resolve();
    return new Promise((resolve,reject)=>{
      const timer=setTimeout(fail,15000);
      function clear() {
        clearTimeout(timer);
        media.removeEventListener("loadedmetadata",done);
        media.removeEventListener("error",fail);
      }
      function done(){clear();resolve();}
      function fail(){clear();reject(new Error("音轨无法读取"));}
      media.addEventListener("loadedmetadata",done);
      media.addEventListener("error",fail);
    });
  }

  async function start(track,milliseconds) {
    const request=++version;
    media.pause();
    try{
      const direct=trackUrl(track);
      const url=await supportsRanges(direct) ? direct : await blobUrl(track);
      if(request!==version)return false;
      if(media.src!==url){
        media.src=url;
        media.load();
      }
      await ready();
      if(request!==version)return false;
      current=track;
      media.currentTime=Math.max(0,Math.min(milliseconds/1000,media.duration-.08));
      await media.play();
      if(request===version && preload?.src===direct)clearPreload();
      return request===version;
    }catch(error){
      if(request!==version)return false;
      throw error;
    }
  }

  media.preload="auto";
  media.addEventListener("ended",()=>{if(current)onEnd(current);});
  media.addEventListener("error",()=>{if(current)onError();});
  return {
    warm,start,
    pause(){version++;media.pause();},
    time:()=>current?current.start+Math.min(media.currentTime*1000,current.duration-1):0,
  };
}

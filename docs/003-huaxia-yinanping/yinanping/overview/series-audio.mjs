export function voicePlayer(onEnd,onError) {
  const media=new Audio();
  const files=new Map();
  let current=null, version=0;

  // Loading a chapter to a Blob also permits seeking on local static servers
  // that serve an entire MP3 instead of supporting a Range request.
  function warm(track) {
    if(!track)return Promise.resolve();
    if(!files.has(track.file)){
      const fetching=fetch(new URL((track.directory || "voice")+"/"+track.file,import.meta.url)).then(async response=>{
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
      const url=await warm(track);
      if(request!==version)return false;
      if(media.src!==url)media.src=url;
      await ready();
      if(request!==version)return false;
      current=track;
      media.currentTime=Math.max(0,Math.min(milliseconds/1000,media.duration-.08));
      await media.play();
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

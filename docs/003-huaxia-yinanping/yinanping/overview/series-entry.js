// Deferred scripts load the 015 globals in order before starting the player.
import("./series-player.mjs").catch(error=>{
  document.querySelector("#loading").textContent="舆图载入失败，请刷新页面重试。";
  console.error(error);
});

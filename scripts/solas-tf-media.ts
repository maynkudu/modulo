/** Uses the installed font and the same outline fitting as the live specimen. */
export function createSolasTFMediaDocument(clock: string, fontCss: string) {
  return `<!doctype html><html lang="en"><meta charset="utf-8"><title>Solas TF specimen</title>
<style>${fontCss}
*{box-sizing:border-box}html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#171713;color:#ede8dc}
main{height:100%;padding:48px;display:grid;grid-template-rows:1fr 1fr;gap:32px}svg{width:100%;height:100%;min-height:0}text{font-family:"Solas TF";font-size:1000px;fill:currentColor;font-feature-settings:"calt" 1,"kern" 1}
</style><body><main><svg><text x="0" y="0">solas*</text></svg><svg><text id="wordmark" x="0" y="0">may*nkudu</text></svg></main>
<script>${clock}</script><script>
function fit(){for(const svg of document.querySelectorAll('svg')){const b=svg.querySelector('text').getBBox();svg.setAttribute('viewBox',[b.x-40,b.y-40,b.width+80,b.height+80].join(' '));}}
document.fonts.load('100px "Solas TF"').then(()=>{fit();document.body.dataset.ready='true';});
window.addEventListener('modulo-media-time',event=>{const rhythm=50+50*Math.cos(event.detail*Math.PI/2);document.getElementById('wordmark').style.fontVariationSettings='"RHYT" '+rhythm;fit();});
</script></body></html>`;
}

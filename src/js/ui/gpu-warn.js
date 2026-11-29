// ---------- Hardware acceleration is off ----------
// With the browser's graphics acceleration turned off (or the graphics card blocked by it), WebGL still works but is
// drawn by the processor instead (SwiftShader in Chrome and Edge, llvmpipe on Linux, Microsoft Basic Render Driver on
// Windows), at a few frames a second. The game can't turn it back on, so the title screen says how, until it's
// dismissed. Two signs, either one enough: the renderer's name, and the browser refusing a context that asks to fail
// on a big performance hit (the one sign left where a browser hides the renderer's name).
const GPUW={key:'gsg-gpuwarn-off'};
function gpuSoftName(){
  try{const gl=renderer.getContext();if(!gl||!gl.getParameter)return '';
    const ext=gl.getExtension&&gl.getExtension('WEBGL_debug_renderer_info');
    return String(gl.getParameter(ext?ext.UNMASKED_RENDERER_WEBGL:gl.RENDERER)||'');}catch(e){return '';}
}
function gpuIsSoft(name){
  if(/swiftshader|llvmpipe|softpipe|lavapipe|basic render|software/i.test(name))return true;
  // (a context of its own for the second sign, let go of straight away so it doesn't count against the browser's limit)
  try{const c=document.createElement('canvas');if(!c.getContext)return false;
    if(!c.getContext('webgl',{failIfMajorPerformanceCaveat:true})){
      const plain=c.getContext('webgl');if(!plain)return false;
      const l=plain.getExtension&&plain.getExtension('WEBGL_lose_context');if(l)l.loseContext();return true;}
  }catch(e){}
  return false;
}
// (where the switch is, by browser: Edge says "Edg/", and Chrome's path does for the rest of Chromium)
function gpuHowTo(){
  const ua=navigator.userAgent||'';
  if(/Firefox\//.test(ua))return 'In Settings › General › Performance, untick Use recommended performance settings, tick Use hardware acceleration, then restart Firefox.';
  if(/Edg\//.test(ua))return 'Turn on Use graphics acceleration in Settings › System and performance, then restart Edge.';
  return 'Turn on Use graphics acceleration in Settings › System, then restart your browser.';
}
function gpuWarnInit(){
  const box=document.getElementById('gpuWarn');if(!box||typeof navigator==='undefined')return;
  const name=gpuSoftName();
  let off='';try{off=localStorage.getItem(GPUW.key)||'';}catch(e){}
  if(off&&off===(name||'?'))return;   // (dismissed on this same renderer: a new one asks again)
  if(!gpuIsSoft(name))return;
  document.getElementById('gpuWarnHow').textContent=gpuHowTo();
  box.hidden=false;
}
document.getElementById('gpuWarnX').addEventListener('click',()=>{document.getElementById('gpuWarn').hidden=true;
  try{localStorage.setItem(GPUW.key,gpuSoftName()||'?');}catch(e){}});
gpuWarnInit();

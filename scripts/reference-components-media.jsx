import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ReferenceReplyBar } from '../src/registry/morphing-reply-bar/ReferenceReplyBar';
import { PullToSearch } from '../src/registry/pull-to-search/PullToSearch';
import { SeanRevised } from '../src/registry/pull-theme-changer/SeanRevised';
import { KitesmotionRipplePreview } from '../src/registry/ripple-transition/kitesmotion-ripple-preview';
import { rippleImages } from '../src/registry/ripple-transition/images';
import {ParticleCanvas,settingsApi} from '../src/registry/particle-reveal/recovered/runtime.mjs';

export function ReferenceComponentsCapture({name}) {
  const stage = useRef(null);
  const fired = useRef(new Set());
  const [values] = useState(()=>({...settingsApi.e.defaults,duration:5,loop:false}));
  const [moment] = useState(()=>({hold:false,clock:0}));
  useEffect(()=>{
    if(name!=='particle-reveal')document.fonts.ready.then(()=>{document.body.dataset.ready='true';});
    function advance(event) {
      const seconds=event.detail;
      const once=(id,time,selector)=>{if(seconds<time||fired.current.has(id))return;fired.current.add(id);flushSync(()=>stage.current?.querySelector(selector)?.click());};
      if(name==='morphing-reply-bar') {once('like',.3,'[aria-label="Like"]');once('emoji',1,'[aria-label="Choose emoji"]');once('choose',1.8,'[data-emoji]');once('close',3.4,'[aria-label="Close reply and keep draft"]');once('unlike',4,'[aria-label="Unlike"]');}
      if(name==='pull-to-search') {if(seconds>=.6&&!fired.current.has('open')){fired.current.add('open');flushSync(()=>stage.current?.querySelector('input')?.focus());}once('close',3.3,'[aria-label="Close search"]');}
      if(name==='pull-theme-changer') {once('dawn',.5,'[data-theme-current] [aria-label="Dawn"]');once('day',1.5,'[data-theme-current] [aria-label="Day"]');once('dusk',2.5,'[data-theme-current] [aria-label="Dusk"]');once('night',3.5,'[data-theme-current] [aria-label="Night"]');}
      if(name==='ripple-transition') {once('second',.7,'[aria-label*="Show next photo"]');once('third',2,'[aria-label*="Show next photo"]');once('first',3.3,'[aria-label*="Show next photo"]');}
    }
    window.addEventListener('modulo-media-time',advance);
    return()=>window.removeEventListener('modulo-media-time',advance);
  },[name]);
  return <section ref={stage} className={'reference-media reference-media-'+name}>
    {name==='morphing-reply-bar'&&<div style={{width:572}}><ReferenceReplyBar /></div>}
    {name==='pull-to-search'&&<PullToSearch />}
    {name==='pull-theme-changer'&&<div style={{width:720,transform:'scale(.94)',transformOrigin:'center'}}><SeanRevised /></div>}
    {name==='ripple-transition'&&<KitesmotionRipplePreview images={rippleImages} showControls={false} />}
    {name==='particle-reveal'&&<div style={{width:400,aspectRatio:.67}}><ParticleCanvas source={values} moment={moment} onReady={()=>{window.dispatchEvent(new Event('prototype:replay'));document.body.dataset.ready='true';}} /></div>}
  </section>;
}

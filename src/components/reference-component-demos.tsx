"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ReferenceReplyBar } from "@/registry/morphing-reply-bar/ReferenceReplyBar";
import { PullToSearch } from "@/registry/pull-to-search/PullToSearch";
import { ParticleReveal, particleDefaults } from "@/registry/particle-reveal/ParticleReveal";
import { KitesmotionRipplePreview, type RippleController } from "@/registry/ripple-transition/kitesmotion-ripple-preview";
import { rippleImages } from "@/registry/ripple-transition/images";
import { SeanRevised } from "@/registry/pull-theme-changer/SeanRevised";
import { DemoPanel, DemoRange, DemoSurface, DemoToggle, type DemoMenuEntry } from "./demo-controls";
import { PreviewButton } from "./preview-controls";
import styles from "./reference-component-demos.module.css";

function subscribeMotion(notify:()=>void){const media=matchMedia('(prefers-reduced-motion: reduce)');media.addEventListener('change',notify);return()=>media.removeEventListener('change',notify);}
const readMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const serverMotion=()=>false;

export function MorphingReplyBarDemo() {
  const [status,setStatus] = useState("");
  return <section className={`${styles.surface} ${styles.reply}`} aria-label="Morphing reply bar preview">
    <div className={styles.replyStage}><ReferenceReplyBar onSubmit={text=>setStatus(`Saved in this preview: ${text}`)} />
      {status && <p className={styles.replyStatus} role="status">{status}</p>}
    </div>
  </section>;
}

export function PullToSearchDemo() {
  const [status,setStatus] = useState("");
  return <section className={`${styles.surface} ${styles.search}`} aria-label="Pull to search preview">
    <div className={styles.searchStage}><PullToSearch onSearch={query=>setStatus(query?`Showing results for ${query}`:"Showing all components")} onSelectItem={item=>setStatus(`${item.title} selected in this preview`)} />
      {status && <p className={styles.searchStatus} role="status">{status}</p>}
    </div>
  </section>;
}

export function ParticleRevealDemo() {
  const [settings,setSettings]=useState(particleDefaults);
  const [playback,setPlayback]=useState({progress:0,playing:true});
  const [command,setCommand]=useState<{revision:number;playing?:boolean;progress?:number}>({revision:0});
  const [replay,setReplay]=useState(0),[image,setImage]=useState<string>(),[error,setError]=useState('');
  const [manualReduced,setManualReduced]=useState(false);
  const systemReduced=useSyncExternalStore(subscribeMotion,readMotion,serverMotion);
  const reduced=manualReduced||systemReduced;
  const generation=useRef(0);
  useEffect(()=>()=>{generation.current++;},[]);
  function reset(){generation.current++;setSettings(particleDefaults);setManualReduced(false);setImage(undefined);setError('');setCommand(v=>({revision:v.revision+1,playing:true,progress:0}));setReplay(v=>v+1);}
  async function upload(file:File|undefined){
    if(!file)return;
    const token=++generation.current;
    if(!file.type.startsWith('image/')){setError('Choose an image file.');return;}
    if(file.size>20*1024*1024){setError('Choose an image smaller than 20 MB.');return;}
    try{
      const source=await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>typeof reader.result==='string'?resolve(reader.result):reject();reader.onerror=reject;reader.readAsDataURL(file);});
      if(token!==generation.current)return;
      setError('');setImage(source);
    }catch{if(token===generation.current)setError('This image could not be opened. Try another image.');}
  }
  const menu:DemoMenuEntry[]=[{kind:'action',label:'Reset preview',onClick:reset}];
  return <div className={styles.showcase}>
    <DemoSurface className={styles.imageStage} label="Particle reveal preview" menu={menu}>
      <ParticleReveal command={command} settings={settings} reduced={reduced} image={image} replay={replay} onState={setPlayback} onError={()=>setError('This image could not be opened. Try another image.')}/>
    </DemoSurface>
    <DemoPanel menu={menu} onReplay={()=>setReplay(v=>v+1)} onReset={reset} replayDisabled={reduced}>
      <PreviewButton disabled={reduced} onClick={()=>setCommand(v=>({revision:v.revision+1,playing:!playback.playing}))}>{playback.playing?'Pause':'Play'}</PreviewButton>
      <DemoRange label="Reveal position" disabled={reduced} value={playback.progress} min={0} max={1} step={.001} format={v=>`${Math.round(v*100)}%`} onValueChange={progress=>{setPlayback({progress,playing:false});setCommand(v=>({revision:v.revision+1,progress,playing:false}));}}/>
      <DemoRange label="Density" value={settings.density} min={.1} max={1} step={.01} onValueChange={density=>setSettings(v=>({...v,density}))}/>
      <DemoRange label="Fall speed" value={settings.speed} min={.3} max={3} step={.01} onValueChange={speed=>setSettings(v=>({...v,speed}))}/>
      <DemoRange label="Glow" value={settings.glow} min={0} max={3} step={.01} onValueChange={glow=>setSettings(v=>({...v,glow}))}/>
      <DemoRange label="Depth" value={settings.depth} min={0} max={1.5} step={.01} onValueChange={depth=>setSettings(v=>({...v,depth}))}/>
      <DemoRange label="Contours first" value={settings.contours} min={0} max={1} step={.01} onValueChange={contours=>setSettings(v=>({...v,contours}))}/>
      <label className={styles.upload}>Upload image<input type="file" aria-label="Upload image" accept="image/*" onChange={event=>{void upload(event.currentTarget.files?.[0]);event.currentTarget.value='';}}/></label>
      {image && <PreviewButton onClick={()=>{generation.current++;setImage(undefined);setError('');}}>Use sample image</PreviewButton>}
      <DemoToggle label="Reduced motion" checked={reduced} disabled={systemReduced} onCheckedChange={setManualReduced}/>
      {error && <p role="alert" className={styles.error}>{error}</p>}
    </DemoPanel>
  </div>;
}

const initialRipple={strength:25,density:20,duration:.45,softness:100};
const initialOrigin={x:.8,y:.75};
export function RippleTransitionDemo() {
  const [settings,setSettings]=useState(initialRipple),[instance,setInstance]=useState(0);
  const [origin,setOrigin]=useState(initialOrigin);
  const [status,setStatus]=useState({phase:'loading',index:0,target:0,error:''});
  const controller=useRef<RippleController|null>(null);
  const ready=useCallback((value:RippleController|null)=>{controller.current=value;},[]);
  const reduced=useSyncExternalStore(subscribeMotion,readMotion,serverMotion);
  const reset=()=>{setSettings(initialRipple);setOrigin(initialOrigin);setInstance(v=>v+1);};
  const menu:DemoMenuEntry[]=[{kind:'action',label:'Reset preview',onClick:reset}];
  return <div className={styles.showcase}>
    <DemoSurface className={styles.rippleStage} label="Ripple transition preview" menu={menu}>
      <KitesmotionRipplePreview key={instance} images={rippleImages} showControls={false} settings={settings} origin={origin} onOriginChange={setOrigin} onReady={ready} onStatus={setStatus}/>
    </DemoSurface>
    <DemoPanel menu={menu} onReplay={()=>controller.current?.replay()} onReset={reset} replayDisabled={reduced||status.phase==='loading'}>
      <DemoRange label="Origin X" value={origin.x} min={0} max={1} step={.01} format={v=>`${Math.round(v*100)}%`} onValueChange={x=>setOrigin(v=>({...v,x}))}/>
      <DemoRange label="Origin Y" value={origin.y} min={0} max={1} step={.01} format={v=>`${Math.round(v*100)}%`} onValueChange={y=>setOrigin(v=>({...v,y}))}/>
      <DemoRange label="Strength" value={settings.strength} min={0} max={44} onValueChange={strength=>setSettings(v=>({...v,strength}))}/>
      <DemoRange label="Density" value={settings.density} min={8} max={32} step={.5} onValueChange={density=>setSettings(v=>({...v,density}))}/>
      <DemoRange label="Duration" value={settings.duration} min={.35} max={1.5} step={.05} format={v=>`${v.toFixed(2)}s`} onValueChange={duration=>setSettings(v=>({...v,duration}))}/>
      <DemoRange label="Softness" value={settings.softness} min={0} max={100} onValueChange={softness=>setSettings(v=>({...v,softness}))}/>
      <div className={styles.actions}><PreviewButton onClick={()=>controller.current?.navigate(-1)}>Previous</PreviewButton><PreviewButton onClick={()=>controller.current?.navigate(1)}>Next</PreviewButton></div>
      <p className={styles.photoStatus} role="status">{status.error||`${status.index+1} of ${rippleImages.length}`}</p>
    </DemoPanel>
  </div>;
}

export function PullThemeChangerDemo() {
  return <section className={`${styles.surface} ${styles.theme}`} aria-label="Pull theme changer preview"><SeanRevised /></section>;
}

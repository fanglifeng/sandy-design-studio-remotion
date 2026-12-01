import {AbsoluteFill, Img, Interactive, Sequence, interpolate, Easing, staticFile, useCurrentFrame} from 'remotion';
import {Audio, Video} from '@remotion/media';
const clamp = {extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const smooth = {...clamp,easing:Easing.bezier(.2,.75,.2,1)};
const services=['Brand Identity','Brand Strategy','Brand Story','Graphic Design','Video Production','Video Editing','Content Strategy','Platform Branding','Growth Marketing','Video Editing','Graphic Design','Video Production','Brand Identity','Brand Strategy'];

const Opening=()=>{
 const f=useCurrentFrame();
 const words=['Creativity','is','like','a','game,'];
 const x=[175,325,356,420,443];
 return <AbsoluteFill>{words.map((w,i)=> <div key={w} style={{position:'absolute',left:x[i],top:188,fontSize:36,letterSpacing:-1.8,opacity:interpolate(f,[i*6+2,i*6+8,72+i*5,80+i*5],[0,1,1,0],clamp),translate:`0 ${interpolate(f,[i*6,i*6+10],[12,0],smooth)}px`,color:f>30&&f<40&&i===0?'#9dd7f5':'white'}}>{w}</div>)}</AbsoluteFill>;
};
const Tools=()=>{
 const f=useCurrentFrame();
 const symbols=['✎','⌖','➤','▧','◈','⌕','T','■','▲','↶','✥','▣'];
 return <AbsoluteFill>
 <Interactive.Div name="Like" style={{position:'absolute',left:344,top:188,fontSize:36,letterSpacing:-1.5}}>like</Interactive.Div>
 {Array.from({length:7},(_,i)=>{const row=i<4?-1:1;const xx=i<4?222+i*38:355+(i-4)*38;const phase=Math.floor(f/9);return <div key={i} style={{position:'absolute',left:xx,top:198+row*43,fontSize:26,opacity:interpolate(f,[0,8,88,97],[0,1,1,0],clamp),translate:`${Math.sin(f/15+i)*9}px ${Math.sin(f/11+i)*4}px`}}>{symbols[(phase+i*2)%symbols.length]}</div>})}
 </AbsoluteFill>;
};
const Play=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill><div style={{position:'absolute',top:188,left:interpolate(f,[20,42],[160,273],smooth),fontSize:36,letterSpacing:-1.7,whiteSpace:'nowrap'}}>
 <span style={{opacity:interpolate(f,[20,33],[1,0],clamp),display:f>34?'none':'inline'}}>and yes, we </span><span style={{opacity:interpolate(f,[31,43],[1,0],clamp),display:f>44?'none':'inline'}}>like </span>to play.</div></AbsoluteFill>;
};
const Services=()=>{
 const f=useCurrentFrame();
 const position=interpolate(f,[0,16,31,48,64,80,94,111,124,137],[0,0,1,2,2,3,5,8,10,12],smooth);
 return <AbsoluteFill>
 <Interactive.Div name="To play anchor" style={{position:'absolute',left:102,top:188,fontSize:36,letterSpacing:-1.8,opacity:interpolate(f,[0,8,133,143],[0,1,1,0],clamp)}}>to play</Interactive.Div>
 <div style={{position:'absolute',left:242,top:193,fontSize:38,opacity:interpolate(f,[0,8],[0,1],clamp)}}>•</div>
 <div style={{position:'absolute',left:282,top:185,opacity:interpolate(f,[0,10,137,145],[0,1,1,0],clamp)}}>{services.map((s,i)=>{const d=i-position; return <div key={i} style={{position:'absolute',left:-Math.min(55,Math.abs(d)*8),top:d*43,fontSize:46,fontWeight:300,letterSpacing:-2,whiteSpace:'nowrap',opacity:Math.max(.12,1-Math.abs(d)*.13),transform:`rotate(${Math.max(-17,Math.min(17,d*5))}deg)`,transformOrigin:'0% 50%'}}>{s}</div>})}</div>
 </AbsoluteFill>;
};
const Carousel=()=>{
 const f=useCurrentFrame();
 // Eight separated planes: 45-degree spacing, narrower than their ring chord.
 const rotation=interpolate(f,[0,120],[25,-215]);
 const assets=[0,1,2,3,4,5,0,3];
 return <AbsoluteFill style={{translate:`0 ${interpolate(f,[0,12,116,127],[330,0,0,-360],smooth)}px`}}>
 {assets.map((asset,i)=>{
  const angle=(i*45+rotation)*Math.PI/180;
  const z=Math.cos(angle)*220;
  const scale=1400/(1400-z);
  return <div key={i} style={{position:'absolute',left:368+Math.sin(angle)*220*scale,top:207,
    width:124,height:174,marginLeft:-62,marginTop:-87,zIndex:Math.round(z+220),
    transform:`scale(${scale}) perspective(1400px) rotateY(${i*45+rotation}deg)`,
    borderRadius:12,overflow:'hidden',background:'#111',backfaceVisibility:'visible'}}>
    <Video muted loop objectFit="cover" src={staticFile(`card-videos/${asset}.mp4`)} style={{width:'100%',height:'100%'}} />
  </div>;
 })}
 </AbsoluteFill>;
};
const Logo=()=>{
 const f=useCurrentFrame();
 const settle=interpolate(f,[45,64],[0,1],smooth);
 const angle=interpolate(f,[0,48],[0,430],smooth)*Math.PI/180;
 const target=[[-31,-22],[37,-22],[0,34]];
 return <AbsoluteFill>
 <div style={{position:'absolute',left:interpolate(f,[44,65],[368,252],smooth),top:207}}>{target.map(([x,y],i)=>{const a=angle+i*Math.PI*2/3;const px=Math.cos(a)*65*(1-settle)+x*settle;const py=Math.sin(a)*65*(1-settle)+y*settle;return <div key={i} style={{position:'absolute',left:px-26,top:py-26,width:52,height:52,borderRadius:'50%',background:i===1?'white':'transparent',border:i===0?'6px solid white':i===2?'15px solid white':undefined,boxSizing:'border-box'}}/>})}</div>
 <div style={{position:'absolute',left:339,top:177,width:211,opacity:interpolate(f,[55,67],[0,1],clamp),clipPath:`inset(0 ${interpolate(f,[54,69],[100,0],smooth)}% 0 0)`}}>
 <svg width="211" height="70" viewBox="0 0 211 70" fill="none" stroke="white" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round"><path d="M49 8H18Q-1 10 14 22L44 43Q61 57 40 60H8"/><path d="M79 59V29C79 0 124 0 129 29C135 55 117 60 99 60H79"/><path d="M200 8H170Q151 10 165 22L195 43Q212 57 192 60H160"/></svg>
 <div style={{fontSize:10,letterSpacing:4.1,marginTop:2,whiteSpace:'nowrap'}}>SANDYDESIGNSTUDIO</div>
 </div></AbsoluteFill>;
};
export const Film=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:'black',color:'white',fontFamily:'Arial, Helvetica, sans-serif',overflow:'hidden'}}>
 <Img src={staticFile('background.png')} style={{width:'100%',height:'100%',position:'absolute',opacity:f>=533&&f<557?0:1}}/>
 <Sequence name="01 — Creativity is like a game" durationInFrames={99}><Opening/></Sequence>
 <Sequence name="02 — Design tools" from={76} durationInFrames={101}><Tools/></Sequence>
 <Sequence name="03 — And yes we like to play" from={176} durationInFrames={60}><Play/></Sequence>
 <Sequence name="04 — Service wheel" from={234} durationInFrames={145}><Services/></Sequence>
 <Sequence name="05 — Portfolio carousel" from={371} durationInFrames={128}><Carousel/></Sequence>
 <Sequence name="06 — SDS logo" from={499} durationInFrames={130}><Logo/></Sequence>
 <Audio src={staticFile('reference-audio.m4a')} />
 </AbsoluteFill>;
};

(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=class{constructor(e){this.yt=e,this.name=`youtube`}firstFrameReady(){this.yt.game.firstFrameReady()}gameReady(){this.yt.game.gameReady()}loadData(){return this.yt.game.loadData()}saveData(e){return this.yt.game.saveData(e)}onPause(e){this.yt.system.onPause(e)}onResume(e){this.yt.system.onResume(e)}isAudioEnabled(){return this.yt.system.isAudioEnabled()}onAudioEnabledChange(e){this.yt.system.onAudioEnabledChange(e)}getLanguage(){return this.yt.system.getLanguage()}sendScore(e){this.yt.engagement.sendScore({value:Math.floor(e)}).catch(()=>{})}async requestRewardedAd(e){try{return await this.yt.ads.requestRewardedAd(e)}catch{return!1}}async requestInterstitialAd(){try{await this.yt.ads.requestInterstitialAd()}catch{}}logError(){this.yt.health.logError()}},t=`ballclash-save-v1`,n=class{constructor(){this.name=`local`,this.pauseCbs=[],this.resumeCbs=[],this.audioCbs=[],this.audio=!0,this.adResult=!0,this.adCalls={rewarded:0,interstitial:0},this.saves=0}firstFrameReady(){}gameReady(){}async loadData(){try{return localStorage.getItem(t)??``}catch{return``}}async saveData(e){this.saves++;try{localStorage.setItem(t,e)}catch{}}onPause(e){this.pauseCbs.push(e)}onResume(e){this.resumeCbs.push(e)}isAudioEnabled(){return this.audio}onAudioEnabledChange(e){this.audioCbs.push(e)}debugPause(){this.pauseCbs.forEach(e=>e())}debugResume(){this.resumeCbs.forEach(e=>e())}debugAudio(e){this.audio=e,this.audioCbs.forEach(t=>t(e))}async getLanguage(){return`en`}sendScore(){}async requestRewardedAd(){if(this.adCalls.rewarded++,await new Promise(e=>setTimeout(e,400)),this.adResult===`throw`)throw Error(`ad failed`);return this.adResult}async requestInterstitialAd(){this.adCalls.interstitial++}logError(){}},r=`wins`,i=class{constructor(e){this.b=e,this.name=`playgama`,this.ok=!1,this.key=t,this.init=e.initialize().then(()=>(this.ok=!0,!0),()=>!1)}firstFrameReady(){}setLoadingProgress(e){this.init.then(()=>{try{this.b.setGameLoadingProgress(Math.round(e*100))}catch{}})}gameReady(){this.init.then(()=>{this.b.platform.sendMessage(`game_ready`).catch(()=>{})})}async loadData(){await this.init;let e=await this.b.storage.get(this.key,!1);return typeof e==`string`?e:e&&typeof e==`object`?JSON.stringify(e):``}async saveData(e){await this.init,await this.b.storage.set(this.key,e)}onPause(e){this.init.then(()=>this.b.platform.on(this.b.EVENT_NAME.PAUSE_STATE_CHANGED,t=>{t&&e()}))}onResume(e){this.init.then(()=>this.b.platform.on(this.b.EVENT_NAME.PAUSE_STATE_CHANGED,t=>{t||e()}))}isAudioEnabled(){try{return!this.ok||this.b.platform.isAudioEnabled!==!1}catch{return!0}}onAudioEnabledChange(e){this.init.then(()=>{e(this.b.platform.isAudioEnabled!==!1),this.b.platform.on(this.b.EVENT_NAME.AUDIO_STATE_CHANGED,t=>e(!!t))})}async getLanguage(){return await this.init,(this.b.platform.language||`en`).slice(0,2)}sendScore(e){this.init.then(()=>{this.b.leaderboards.type!==`not_available`&&this.b.leaderboards.setScore(r,Math.floor(e)).catch(()=>{})})}ad(e){let t=this.b.advertisement,n=this.b.EVENT_NAME,r=e===`rewarded`?n.REWARDED_STATE_CHANGED:n.INTERSTITIAL_STATE_CHANGED;return new Promise(n=>{let i=!1,a=!1,o=e=>{e===`rewarded`&&(i=!0),(e===`closed`||e===`failed`)&&s()},s=()=>{if(!a){a=!0;try{t.off(r,o)}catch{}n(i)}};t.on(r,o),setTimeout(s,12e4);try{e===`rewarded`?t.showRewarded():t.showInterstitial()}catch{s()}})}async requestRewardedAd(){return await this.init,!this.ok||!this.b.advertisement.isRewardedSupported?!1:this.ad(`rewarded`)}async requestInterstitialAd(){this.ok&&this.b.advertisement.isInterstitialSupported&&await this.ad(`interstitial`)}logError(){}};function a(){if(window.bridge&&typeof window.bridge.initialize==`function`)return new i(window.bridge);let t=window.ytgame;return t&&t.IN_PLAYABLES_ENV?new e(t):new n}var o=new URL(`bee_1-Dw1dcv3d.mp3`,import.meta.url).href,s=new URL(`bee_2-D5HIT7In.mp3`,import.meta.url).href,c=new URL(`beep_1-J1FlaLOI.mp3`,import.meta.url).href,l=new URL(`boing_1-BjW71jQv.mp3`,import.meta.url).href,u=new URL(`boom_1-DT5x_vEQ.mp3`,import.meta.url).href,d=new URL(`boom_2-BCC6sa1h.mp3`,import.meta.url).href,f=new URL(`cannon_1-DgZkVfHD.mp3`,import.meta.url).href,p=new URL(`cannon_2-CuCHg5Z0.mp3`,import.meta.url).href,m=new URL(`cannon_3-C3jbMuGr.mp3`,import.meta.url).href,h=new URL(`cannon_4-Bl8ScJ26.mp3`,import.meta.url).href,g=new URL(`coin_1-BPOOar7-.mp3`,import.meta.url).href,_=new URL(`crack_1-CfV_vzqD.mp3`,import.meta.url).href,v=new URL(`crack_2-gQzfrteD.mp3`,import.meta.url).href,y=new URL(`dice_1-BXzLtrJe.mp3`,import.meta.url).href,b=new URL(`dice_2-DFxciZsq.mp3`,import.meta.url).href,x=new URL(`fail_1-DDkFQ7pU.mp3`,import.meta.url).href,S=new URL(`glass_1-BujwA8P3.mp3`,import.meta.url).href,C=new URL(`ko_1-BOJ2ZYHB.mp3`,import.meta.url).href,w=new URL(`ko_2-Bf0gZSJ0.mp3`,import.meta.url).href,T=new URL(`ko_3-qUOC_u42.mp3`,import.meta.url).href,E=new URL(`laser_1-7mq3guau.mp3`,import.meta.url).href,D=new URL(`laser_2-DE9Z2ytp.mp3`,import.meta.url).href,O=new URL(`pop_1-DCneWoeT.mp3`,import.meta.url).href,k=new URL(`pop_2-BZgGMwUr.mp3`,import.meta.url).href,A=new URL(`pop_3-C5taor_y.mp3`,import.meta.url).href,j=new URL(`punch_1-BNRunUSV.mp3`,import.meta.url).href,ee=new URL(`punch_2-DL67J168.mp3`,import.meta.url).href,M=new URL(`punch_3-OaGjqhSC.mp3`,import.meta.url).href,te=new URL(`punch_4-BtkNbEf5.mp3`,import.meta.url).href,ne=new URL(`punch_5-CKFFTt18.mp3`,import.meta.url).href,re=new URL(`punch_6-C1Fb3EIk.mp3`,import.meta.url).href,ie=new URL(`punch_7-B2Pya29i.mp3`,import.meta.url).href,ae=new URL(`punch_8-DHVRxh0v.mp3`,import.meta.url).href,oe=new URL(`punch_heavy_1-DfB5X4gA.mp3`,import.meta.url).href,se=new URL(`punch_heavy_2-DmULVVy_.mp3`,import.meta.url).href,ce=new URL(`punch_heavy_3-C_HfJ6a-.mp3`,import.meta.url).href,le=new URL(`punch_heavy_4-DrPoptQk.mp3`,import.meta.url).href,ue=new URL(`reward_1-ZJWPQnI8.mp3`,import.meta.url).href,de=new URL(`slot_1-DdDR1tAQ.mp3`,import.meta.url).href,fe=new URL(`thud_1-v1PGdT4i.mp3`,import.meta.url).href,pe=new URL(`thud_2-CCJU74bM.mp3`,import.meta.url).href,me=new URL(`thud_3-C3I3WYPn.mp3`,import.meta.url).href,he=new URL(`thud_heavy_1-CEzMvhGQ.mp3`,import.meta.url).href,ge=new URL(`thud_heavy_2-DF_RRFpk.mp3`,import.meta.url).href,_e=new URL(`thud_heavy_3-DsgT2jKq.mp3`,import.meta.url).href,ve=new URL(`thud_heavy_4-Xz_gw8W_.mp3`,import.meta.url).href,ye=new URL(`thud_heavy_5-CxLAidbD.mp3`,import.meta.url).href,be=new URL(`thud_heavy_6-hK93UmRk.mp3`,import.meta.url).href,xe=new URL(`thud_heavy_7-DNdgpmj6.mp3`,import.meta.url).href,Se=new URL(`ui_deny_1-Bf9noFjB.mp3`,import.meta.url).href,Ce=new URL(`ui_select_1-0_h-10E0.mp3`,import.meta.url).href,we=new URL(`whistle_1-D1S00kpM.mp3`,import.meta.url).href,Te=new URL(`whoosh_1-ChYHDRU7.mp3`,import.meta.url).href,N=new URL(`whoosh_2-DWZAKyjS.mp3`,import.meta.url).href,Ee=new URL(`whoosh_3-DU6LNtIy.mp3`,import.meta.url).href,De=new URL(`whoosh_4-BiJKDr31.mp3`,import.meta.url).href,Oe=new URL(`whoosh_5-DXQaXlvY.mp3`,import.meta.url).href,P=new URL(`whoosh_6-CWuLyKHx.mp3`,import.meta.url).href,ke=new URL(`whoosh_7-BfsAN381.mp3`,import.meta.url).href,F=new URL(`whoosh_8-CdiLjM3F.mp3`,import.meta.url).href,I=new URL(`zap_1-B3F39fwp.mp3`,import.meta.url).href,Ae=new URL(`muzyka_1-CiF3wrwd.mp3`,import.meta.url).href,je=Object.assign({"../assets/sfx/bee_1.mp3":o,"../assets/sfx/bee_2.mp3":s,"../assets/sfx/beep_1.mp3":c,"../assets/sfx/boing_1.mp3":l,"../assets/sfx/boom_1.mp3":u,"../assets/sfx/boom_2.mp3":d,"../assets/sfx/cannon_1.mp3":f,"../assets/sfx/cannon_2.mp3":p,"../assets/sfx/cannon_3.mp3":m,"../assets/sfx/cannon_4.mp3":h,"../assets/sfx/coin_1.mp3":g,"../assets/sfx/crack_1.mp3":_,"../assets/sfx/crack_2.mp3":v,"../assets/sfx/dice_1.mp3":y,"../assets/sfx/dice_2.mp3":b,"../assets/sfx/fail_1.mp3":x,"../assets/sfx/glass_1.mp3":S,"../assets/sfx/ko_1.mp3":C,"../assets/sfx/ko_2.mp3":w,"../assets/sfx/ko_3.mp3":T,"../assets/sfx/laser_1.mp3":E,"../assets/sfx/laser_2.mp3":D,"../assets/sfx/pop_1.mp3":O,"../assets/sfx/pop_2.mp3":k,"../assets/sfx/pop_3.mp3":A,"../assets/sfx/punch_1.mp3":j,"../assets/sfx/punch_2.mp3":ee,"../assets/sfx/punch_3.mp3":M,"../assets/sfx/punch_4.mp3":te,"../assets/sfx/punch_5.mp3":ne,"../assets/sfx/punch_6.mp3":re,"../assets/sfx/punch_7.mp3":ie,"../assets/sfx/punch_8.mp3":ae,"../assets/sfx/punch_heavy_1.mp3":oe,"../assets/sfx/punch_heavy_2.mp3":se,"../assets/sfx/punch_heavy_3.mp3":ce,"../assets/sfx/punch_heavy_4.mp3":le,"../assets/sfx/reward_1.mp3":ue,"../assets/sfx/slot_1.mp3":de,"../assets/sfx/thud_1.mp3":fe,"../assets/sfx/thud_2.mp3":pe,"../assets/sfx/thud_3.mp3":me,"../assets/sfx/thud_heavy_1.mp3":he,"../assets/sfx/thud_heavy_2.mp3":ge,"../assets/sfx/thud_heavy_3.mp3":_e,"../assets/sfx/thud_heavy_4.mp3":ve,"../assets/sfx/thud_heavy_5.mp3":ye,"../assets/sfx/thud_heavy_6.mp3":be,"../assets/sfx/thud_heavy_7.mp3":xe,"../assets/sfx/ui_deny_1.mp3":Se,"../assets/sfx/ui_select_1.mp3":Ce,"../assets/sfx/whistle_1.mp3":we,"../assets/sfx/whoosh_1.mp3":Te,"../assets/sfx/whoosh_2.mp3":N,"../assets/sfx/whoosh_3.mp3":Ee,"../assets/sfx/whoosh_4.mp3":De,"../assets/sfx/whoosh_5.mp3":Oe,"../assets/sfx/whoosh_6.mp3":P,"../assets/sfx/whoosh_7.mp3":ke,"../assets/sfx/whoosh_8.mp3":F,"../assets/sfx/zap_1.mp3":I}),Me={loopStart:.25,loopLen:130.1695,vol:.4,fadeIn:1.5},Ne={punch:{vol:.85,pitch:.08,minGap:.03,maxVoices:4},punch_heavy:{vol:.9,pitch:.06,minGap:.05,maxVoices:2},grab:{vol:.5,pitch:.08,minGap:.1,maxVoices:1},thud:{vol:.7,pitch:.1,minGap:.07,maxVoices:3},thud_heavy:{vol:.9,pitch:.06,minGap:.12,maxVoices:2},whoosh:{vol:.6,pitch:.1,minGap:.03,maxVoices:3},bat_hit:{vol:.95,pitch:.06,minGap:.04,maxVoices:3},zap:{vol:.55,pitch:.08,minGap:.06,maxVoices:2},cannon:{vol:.85,pitch:.05,minGap:.05,maxVoices:3},beep:{vol:.35,pitch:0,minGap:.04,maxVoices:4},boom:{vol:1,pitch:.05,minGap:.08,maxVoices:3},crack:{vol:.8,pitch:.08,minGap:.08,maxVoices:2},ko:{vol:.9,pitch:.04,minGap:.5,maxVoices:1},coin:{vol:.45,pitch:.04,minGap:.1,maxVoices:2},reward:{vol:.6,pitch:0,minGap:.4,maxVoices:1},ui_select:{vol:.45,pitch:.03,minGap:.05,maxVoices:2},ui_deny:{vol:.5,pitch:0,minGap:.15,maxVoices:1},boing:{vol:.5,pitch:.12,minGap:.06,maxVoices:3},glass:{vol:.7,pitch:.1,minGap:.2,maxVoices:2},slot:{vol:.55,pitch:0,minGap:.5,maxVoices:1},whistle:{vol:.55,pitch:0,minGap:.5,maxVoices:1},pop:{vol:.5,pitch:.05,minGap:.05,maxVoices:2},fail:{vol:.6,pitch:0,minGap:1,maxVoices:1},laser:{vol:.42,pitch:.1,minGap:.08,maxVoices:2},dice:{vol:.6,pitch:.08,minGap:.12,maxVoices:2},bee:{vol:.32,pitch:.15,minGap:.25,maxVoices:2}},Pe=e=>e.split(`/`).pop().replace(/\.mp3$/,``).replace(/_\d+$/,``),Fe=class{constructor(){this.ctx=null,this.master=null,this.enabled=!0,this.muted=!1,this.paused=!1,this.hidden=document.hidden,this.music=null,this.musicBuf=null,this.musicLoading=!1,this.musicTries=0,this.musicWanted=!1,this.buffers=new Map,this.last=new Map,this.voices=new Map,this.loading=null}preload(){if(this.loading)return this.loading;let e=window.OfflineAudioContext??window.webkitOfflineAudioContext,t=e?new e(1,1,44100):this.ctx;return t?(this.loading=Promise.all(Object.entries(je).map(async([e,n])=>{try{let r=await(await fetch(n)).arrayBuffer(),i=await t.decodeAudioData(r),a=Pe(e);this.buffers.has(a)||this.buffers.set(a,[]),this.buffers.get(a).push(i)}catch{}})).then(()=>{}),this.loading):Promise.resolve()}startMusic(){this.musicWanted=!0,this.loadMusic()}async loadMusic(){if(!(!this.musicWanted||this.musicBuf||this.musicLoading||this.musicTries>=3||!this.enabled||this.muted)){this.musicLoading=!0,this.musicTries++;try{let e=await(await fetch(Ae)).arrayBuffer(),t=window.OfflineAudioContext??window.webkitOfflineAudioContext,n=this.ctx;if(t)try{n=new t(2,1,32e3)}catch{n=new t(2,1,44100)}n&&(this.musicBuf=await n.decodeAudioData(e))}catch{}this.musicLoading=!1,this.playMusic()}}playMusic(){let e=this.ctx;if(!e||!this.musicBuf||this.music||!this.on)return;let t=e.createBufferSource(),n=e.createGain();t.buffer=this.musicBuf,t.loop=!0,t.loopStart=Me.loopStart,t.loopEnd=Me.loopStart+Me.loopLen,n.gain.setValueAtTime(0,e.currentTime),n.gain.linearRampToValueAtTime(Me.vol,e.currentTime+Me.fadeIn),t.connect(n).connect(e.destination),t.start(0,Me.loopStart),this.music={src:t,gain:n}}unlock(){if(!this.ctx){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;t.onstatechange=()=>{t.state===`suspended`&&this.on?t.resume().catch(()=>{}):t.state===`running`&&!this.on&&t.suspend().catch(()=>{})};let n=this.ctx.createDynamicsCompressor();n.threshold.value=-10,n.knee.value=8,n.ratio.value=6,n.attack.value=.003,n.release.value=.15,this.master=this.ctx.createGain(),this.master.connect(n).connect(this.ctx.destination),this.apply(),this.preload()}this.ctx.state!==`running`&&this.on&&this.ctx.resume().catch(()=>{}),this.playMusic()}setEnabled(e){this.enabled=e,this.apply()}setPaused(e){this.paused=e,this.apply()}setMuted(e){this.muted=e,this.apply()}setHidden(e){this.hidden=e,this.apply()}get on(){return this.enabled&&!this.muted&&!this.paused&&!this.hidden}apply(){if(this.loadMusic(),!this.ctx||!this.master)return;let e=this.on;this.master.gain.value=e?.9:0,e?this.ctx.resume().catch(()=>{}):this.ctx.suspend().catch(()=>{}),this.playMusic()}play(e,t=1,n=1,r=0){let i=this.ctx;if(!i||!this.master||!this.on||i.state!==`running`)return;let a=this.buffers.get(e);if(!a||!a.length)return;let o=Ne[e],s=i.currentTime;if(s-(this.last.get(e)??-9)<o.minGap||(this.voices.get(e)??0)>=o.maxVoices)return;this.last.set(e,s);let c=i.createBufferSource();c.buffer=a[Math.random()*a.length|0],c.playbackRate.value=n*(1+(Math.random()*2-1)*o.pitch);let l=i.createGain(),u=s+r;l.gain.setValueAtTime(0,u),l.gain.linearRampToValueAtTime(o.vol*t*(.92+Math.random()*.08),u+.004),c.connect(l).connect(this.master),this.voices.set(e,(this.voices.get(e)??0)+1),c.onended=()=>this.voices.set(e,Math.max(0,(this.voices.get(e)??1)-1)),c.start(u)}punch(e=1){this.play(`punch`,Math.min(1.2,e)),e>1.05&&this.play(`punch_heavy`,.8)}grab(){this.play(`punch`,.7),this.play(`whoosh`,.5)}impact(e){let t=Math.min(1,e);t>.55?this.play(`thud_heavy`,.6+t*.4):this.play(`thud`,.35+t*.9)}whoosh(){this.play(`whoosh`)}batHit(e=!1){this.play(`bat_hit`,e?1.1:.95),this.play(`zap`,.7),e&&this.play(`punch_heavy`,.7)}zap(){this.play(`zap`)}cannon(){this.play(`cannon`)}beep(e=1){this.play(`beep`,1,e)}boom(){this.play(`boom`)}crack(){this.play(`crack`)}ko(){this.play(`ko`)}coin(){this.play(`coin`)}fanfare(){this.play(`reward`)}uiSelect(){this.play(`ui_select`)}uiDeny(){this.play(`ui_deny`)}bounce(e=1){this.play(`boing`,.7+e*.3),this.play(`punch`,.45)}glass(){this.play(`glass`)}slot(){this.play(`slot`)}whistle(){this.play(`whistle`)}pop(){this.play(`pop`)}fail(){this.play(`fail`)}laser(){this.play(`laser`)}dice(){this.play(`dice`)}bee(){this.play(`bee`)}},Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge=1e3,Ke=1001,qe=1002,Je=1003,Ye=1004,Xe=1005,Ze=1006,Qe=1007,$e=1008,et=1009,tt=1010,nt=1011,rt=1012,it=1013,at=1014,ot=1015,st=1016,ct=1017,lt=1018,ut=1020,dt=35902,ft=35899,pt=1021,mt=1022,ht=1023,gt=1026,_t=1027,vt=1028,yt=1029,bt=1030,xt=1031,St=1033,Ct=33776,wt=33777,Tt=33778,Et=33779,Dt=35840,Ot=35841,kt=35842,At=35843,jt=36196,Mt=37492,Nt=37496,Pt=37488,Ft=37489,It=37490,Lt=37491,Rt=37808,zt=37809,Bt=37810,Vt=37811,Ht=37812,Ut=37813,Wt=37814,Gt=37815,Kt=37816,qt=37817,Jt=37818,Yt=37819,Xt=37820,Zt=37821,Qt=36492,$t=36494,en=36495,tn=36283,nn=36284,rn=36285,an=36286,on=2300,sn=2301,cn=2302,ln=2303,un=2400,dn=2401,fn=2402,pn=3200,mn=`srgb`,hn=`srgb-linear`,gn=`linear`,_n=`srgb`,vn=7680,yn=35044,bn=35048,xn=2e3;function Sn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Cn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function wn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Tn(){let e=wn(`canvas`);return e.style.display=`block`,e}var En={};function Dn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function On(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=On(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=On(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function kn(...e){let t=e.join(` `);t in En||(En[t]=!0,L(...e))}function An(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var jn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Mn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Nn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Pn=1234567,Fn=Math.PI/180,In=180/Math.PI;function Ln(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Nn[e&255]+Nn[e>>8&255]+Nn[e>>16&255]+Nn[e>>24&255]+`-`+Nn[t&255]+Nn[t>>8&255]+`-`+Nn[t>>16&15|64]+Nn[t>>24&255]+`-`+Nn[n&63|128]+Nn[n>>8&255]+`-`+Nn[n>>16&255]+Nn[n>>24&255]+Nn[r&255]+Nn[r>>8&255]+Nn[r>>16&255]+Nn[r>>24&255]).toLowerCase()}function Rn(e,t,n){return Math.max(t,Math.min(n,e))}function zn(e,t){return(e%t+t)%t}function Bn(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Vn(e,t,n){return e===t?0:(n-e)/(t-e)}function Hn(e,t,n){return(1-n)*e+n*t}function Un(e,t,n,r){return Hn(e,t,1-Math.exp(-n*r))}function Wn(e,t=1){return t-Math.abs(zn(e,t*2)-t)}function Gn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Kn(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function qn(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Jn(e,t){return e+Math.random()*(t-e)}function Yn(e){return e*(.5-Math.random())}function Xn(e){e!==void 0&&(Pn=e);let t=Pn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zn(e){return e*Fn}function Qn(e){return e*In}function $n(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function er(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function tr(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function nr(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function rr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ir(e,t){if(t.constructor===Float32Array)return e;let n=rr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ar(e,t){if(t.constructor===Float32Array)return e;let n=rr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var or={DEG2RAD:Fn,RAD2DEG:In,generateUUID:Ln,clamp:Rn,euclideanModulo:zn,mapLinear:Bn,inverseLerp:Vn,lerp:Hn,damp:Un,pingpong:Wn,smoothstep:Gn,smootherstep:Kn,randInt:qn,randFloat:Jn,randFloatSpread:Yn,seededRandom:Xn,degToRad:Zn,radToDeg:Qn,isPowerOfTwo:$n,ceilPowerOfTwo:er,floorPowerOfTwo:tr,setQuaternionFromProperEuler:nr,normalize:ar,denormalize:ir};He=Symbol.iterator;var z=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rn(this.x,e.x,t.x),this.y=Rn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rn(this.x,e,t),this.y=Rn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[He](){yield this.x,yield this.y}};Ie=z,Ie.prototype.isVector2=!0;var sr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};Ue=Symbol.iterator;var B=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rn(this.x,e.x,t.x),this.y=Rn(this.y,e.y,t.y),this.z=Rn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rn(this.x,e,t),this.y=Rn(this.y,e,t),this.z=Rn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cr.copy(this).projectOnVector(e),this.sub(cr)}reflect(e){return this.sub(cr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Ue](){yield this.x,yield this.y,yield this.z}};Le=B,Le.prototype.isVector3=!0;var cr=new B,lr=new sr,V=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return kn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ur.makeScale(e,t)),this}rotate(e){return kn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ur.makeRotation(-e)),this}translate(e,t){return kn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ur.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Re=V,Re.prototype.isMatrix3=!0;var ur=new V,dr=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fr=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pr(){let e={enabled:!0,workingColorSpace:hn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=hr(e.r),e.g=hr(e.g),e.b=hr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=gr(e.r),e.g=gr(e.g),e.b=gr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[hn]:{primaries:t,whitePoint:r,transfer:gn,toXYZ:dr,fromXYZ:fr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:r,transfer:_n,toXYZ:dr,fromXYZ:fr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),e}var mr=pr();function hr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function gr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var _r,vr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_r===void 0&&(_r=wn(`canvas`)),_r.width=e.width,_r.height=e.height;let t=_r.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=_r}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=wn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=hr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(hr(t[e]/255)*255):t[e]=hr(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},yr=0,br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(xr(r[t].image)):e.push(xr(r[t]))}else e=xr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function xr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?vr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var Sr=0,Cr=new B,wr=class e extends Mn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Ke,i=Ke,a=Ze,o=$e,s=ht,c=et,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=Ln(),this.name=``,this.source=new br(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cr).x}get height(){return this.source.getSize(Cr).y}get depth(){return this.source.getSize(Cr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ge:e.x-=Math.floor(e.x);break;case Ke:e.x=e.x<0?0:1;break;case qe:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Ge:e.y-=Math.floor(e.y);break;case Ke:e.y=e.y<0?0:1;break;case qe:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wr.DEFAULT_IMAGE=null,wr.DEFAULT_MAPPING=300,wr.DEFAULT_ANISOTROPY=1,We=Symbol.iterator;var Tr=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rn(this.x,e.x,t.x),this.y=Rn(this.y,e.y,t.y),this.z=Rn(this.z,e.z,t.z),this.w=Rn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rn(this.x,e,t),this.y=Rn(this.y,e,t),this.z=Rn(this.z,e,t),this.w=Rn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[We](){yield this.x,yield this.y,yield this.z,yield this.w}};ze=Tr,ze.prototype.isVector4=!0;var Er=class extends Mn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tr(0,0,e,t),this.scissorTest=!1,this.viewport=new Tr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new wr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new br(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Dr=class extends Er{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Or=class extends wr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Je,this.minFilter=Je,this.wrapR=Ke,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},kr=class extends wr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Je,this.minFilter=Je,this.wrapR=Ke,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ar=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/jr.setFromMatrixColumn(e,0).length(),i=1/jr.setFromMatrixColumn(e,1).length(),a=1/jr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nr,e,Pr)}lookAt(e,t,n){let r=this.elements;return Lr.subVectors(e,t),Lr.lengthSq()===0&&(Lr.z=1),Lr.normalize(),Fr.crossVectors(n,Lr),Fr.lengthSq()===0&&(Math.abs(n.z)===1?Lr.x+=1e-4:Lr.z+=1e-4,Lr.normalize(),Fr.crossVectors(n,Lr)),Fr.normalize(),Ir.crossVectors(Lr,Fr),r[0]=Fr.x,r[4]=Ir.x,r[8]=Lr.x,r[1]=Fr.y,r[5]=Ir.y,r[9]=Lr.y,r[2]=Fr.z,r[6]=Ir.z,r[10]=Lr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=jr.set(r[0],r[1],r[2]).length(),o=jr.set(r[4],r[5],r[6]).length(),s=jr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Mr.copy(this);let c=1/a,l=1/o,u=1/s;return Mr.elements[0]*=c,Mr.elements[1]*=c,Mr.elements[2]*=c,Mr.elements[4]*=l,Mr.elements[5]*=l,Mr.elements[6]*=l,Mr.elements[8]*=u,Mr.elements[9]*=u,Mr.elements[10]*=u,t.setFromRotationMatrix(Mr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Be=Ar,Be.prototype.isMatrix4=!0;var jr=new B,Mr=new Ar,Nr=new B(0,0,0),Pr=new B(1,1,1),Fr=new B,Ir=new B,Lr=new B,Rr=new Ar,zr=new sr,Br=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Rn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Rn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Rn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zr.setFromEuler(this),this.setFromQuaternion(zr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Br.DEFAULT_ORDER=`XYZ`;var Vr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Hr=0,Ur=new B,Wr=new sr,Gr=new Ar,Kr=new B,qr=new B,Jr=new B,Yr=new sr,Xr=new B(1,0,0),Zr=new B(0,1,0),Qr=new B(0,0,1),$r={type:`added`},ei={type:`removed`},ti={type:`childadded`,child:null},ni={type:`childremoved`,child:null},ri=class e extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hr++}),this.uuid=Ln(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new Br,r=new sr,i=new B(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ar},normalMatrix:{value:new V}}),this.matrix=new Ar,this.matrixWorld=new Ar,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(e,t){return Wr.setFromAxisAngle(e,t),this.quaternion.premultiply(Wr),this}rotateX(e){return this.rotateOnAxis(Xr,e)}rotateY(e){return this.rotateOnAxis(Zr,e)}rotateZ(e){return this.rotateOnAxis(Qr,e)}translateOnAxis(e,t){return Ur.copy(e).applyQuaternion(this.quaternion),this.position.add(Ur.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xr,e)}translateY(e){return this.translateOnAxis(Zr,e)}translateZ(e){return this.translateOnAxis(Qr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Kr.copy(e):Kr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gr.lookAt(qr,Kr,this.up):Gr.lookAt(Kr,qr,this.up),this.quaternion.setFromRotationMatrix(Gr),r&&(Gr.extractRotation(r.matrixWorld),Wr.setFromRotationMatrix(Gr),this.quaternion.premultiply(Wr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($r),ti.child=e,this.dispatchEvent(ti),ti.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($r),ti.child=e,this.dispatchEvent(ti),ti.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,e,Jr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,Yr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ri.DEFAULT_UP=new B(0,1,0),ri.DEFAULT_MATRIX_AUTO_UPDATE=!0,ri.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=class extends ri{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ai={type:`move`},oi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ai)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},si={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ci={h:0,s:0,l:0},li={h:0,s:0,l:0};function ui(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var H=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mr.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mr.workingColorSpace){return this.r=e,this.g=t,this.b=n,mr.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mr.workingColorSpace){if(e=zn(e,1),t=Rn(t,0,1),n=Rn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ui(i,r,e+1/3),this.g=ui(i,r,e),this.b=ui(i,r,e-1/3)}return mr.colorSpaceToWorking(this,r),this}setStyle(e,t=mn){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let n=si[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return mr.workingToColorSpace(di.copy(this),e),Math.round(Rn(di.r*255,0,255))*65536+Math.round(Rn(di.g*255,0,255))*256+Math.round(Rn(di.b*255,0,255))}getHexString(e=mn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mr.workingColorSpace){mr.workingToColorSpace(di.copy(this),t);let n=di.r,r=di.g,i=di.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=mr.workingColorSpace){return mr.workingToColorSpace(di.copy(this),t),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=mn){mr.workingToColorSpace(di.copy(this),e);let t=di.r,n=di.g,r=di.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(li);let n=Hn(ci.h,li.h,t),r=Hn(ci.s,li.s,t),i=Hn(ci.l,li.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new H;H.NAMES=si;var fi=class extends ri{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Br,this.environmentIntensity=1,this.environmentRotation=new Br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new B,mi=new B,hi=new B,gi=new B,_i=new B,vi=new B,yi=new B,bi=new B,xi=new B,Si=new B,Ci=new Tr,wi=new Tr,Ti=new Tr,Ei=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pi.subVectors(e,t),r.cross(pi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){pi.subVectors(r,t),mi.subVectors(n,t),hi.subVectors(e,t);let a=pi.dot(pi),o=pi.dot(mi),s=pi.dot(hi),c=mi.dot(mi),l=mi.dot(hi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gi)!==null&&gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,gi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,gi.x),s.addScaledVector(a,gi.y),s.addScaledVector(o,gi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ci.setScalar(0),wi.setScalar(0),Ti.setScalar(0),Ci.fromBufferAttribute(e,t),wi.fromBufferAttribute(e,n),Ti.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ci,i.x),a.addScaledVector(wi,i.y),a.addScaledVector(Ti,i.z),a}static isFrontFacing(e,t,n,r){return pi.subVectors(n,t),mi.subVectors(e,t),pi.cross(mi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),pi.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;_i.subVectors(r,n),vi.subVectors(i,n),bi.subVectors(e,n);let s=_i.dot(bi),c=vi.dot(bi);if(s<=0&&c<=0)return t.copy(n);xi.subVectors(e,r);let l=_i.dot(xi),u=vi.dot(xi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(_i,a);Si.subVectors(e,i);let f=_i.dot(Si),p=vi.dot(Si);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(vi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return yi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(yi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(_i,a).addScaledVector(vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Di=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ki):ki.fromBufferAttribute(r,t),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Ai.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Ai.copy(e.boundingBox)),Ai.applyMatrix4(e.matrixWorld),this.union(Ai)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Li),Ri.subVectors(this.max,Li),ji.subVectors(e.a,Li),Mi.subVectors(e.b,Li),Ni.subVectors(e.c,Li),Pi.subVectors(Mi,ji),Fi.subVectors(Ni,Mi),Ii.subVectors(ji,Ni);let t=[0,-Pi.z,Pi.y,0,-Fi.z,Fi.y,0,-Ii.z,Ii.y,Pi.z,0,-Pi.x,Fi.z,0,-Fi.x,Ii.z,0,-Ii.x,-Pi.y,Pi.x,0,-Fi.y,Fi.x,0,-Ii.y,Ii.x,0];return!Vi(t,ji,Mi,Ni,Ri)||(t=[1,0,0,0,1,0,0,0,1],!Vi(t,ji,Mi,Ni,Ri))?!1:(zi.crossVectors(Pi,Fi),t=[zi.x,zi.y,zi.z],Vi(t,ji,Mi,Ni,Ri))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new B,new B,new B,new B,new B,new B,new B,new B],ki=new B,Ai=new Di,ji=new B,Mi=new B,Ni=new B,Pi=new B,Fi=new B,Ii=new B,Li=new B,Ri=new B,zi=new B,Bi=new B;function Vi(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Bi.fromArray(e,a);let o=i.x*Math.abs(Bi.x)+i.y*Math.abs(Bi.y)+i.z*Math.abs(Bi.z),s=t.dot(Bi),c=n.dot(Bi),l=r.dot(Bi);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Hi=new B,Ui=new z,Wi=0,Gi=class extends Mn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wi++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yn,this.updateRanges=[],this.gpuType=ot,this.version=0,this._normalizationScale=e===void 0?void 0:rr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ui.fromBufferAttribute(this,t),Ui.applyMatrix3(e),this.setXY(t,Ui.x,Ui.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Hi.fromBufferAttribute(this,t),Hi.applyMatrix3(e),this.setXYZ(t,Hi.x,Hi.y,Hi.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Hi.fromBufferAttribute(this,t),Hi.applyMatrix4(e),this.setXYZ(t,Hi.x,Hi.y,Hi.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hi.fromBufferAttribute(this,t),Hi.applyNormalMatrix(e),this.setXYZ(t,Hi.x,Hi.y,Hi.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hi.fromBufferAttribute(this,t),Hi.transformDirection(e),this.setXYZ(t,Hi.x,Hi.y,Hi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ir(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ar(e,this.array):Math.round(e*t)}},Ki=class extends Gi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},qi=class extends Gi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ji=class extends Gi{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yi=new Di,Xi=new B,Zi=new B,Qi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Yi.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xi.subVectors(e,this.center);let t=Xi.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Xi,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zi.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xi.copy(e.center).add(Zi)),this.expandByPoint(Xi.copy(e.center).sub(Zi))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$i=0,ea=new Ar,ta=new ri,na=new B,ra=new Di,ia=new Di,aa=new B,oa=class e extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$i++}),this.uuid=Ln(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Sn(e)?qi:Ki)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ea.makeRotationFromQuaternion(e),this.applyMatrix4(ea),this}rotateX(e){return ea.makeRotationX(e),this.applyMatrix4(ea),this}rotateY(e){return ea.makeRotationY(e),this.applyMatrix4(ea),this}rotateZ(e){return ea.makeRotationZ(e),this.applyMatrix4(ea),this}translate(e,t,n){return ea.makeTranslation(e,t,n),this.applyMatrix4(ea),this}scale(e,t,n){return ea.makeScale(e,t,n),this.applyMatrix4(ea),this}lookAt(e){return ta.lookAt(e),ta.updateMatrix(),this.applyMatrix4(ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(na).negate(),this.translate(na.x,na.y,na.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ji(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ra.setFromBufferAttribute(n),this.morphTargetsRelative?(aa.addVectors(this.boundingBox.min,ra.min),this.boundingBox.expandByPoint(aa),aa.addVectors(this.boundingBox.max,ra.max),this.boundingBox.expandByPoint(aa)):(this.boundingBox.expandByPoint(ra.min),this.boundingBox.expandByPoint(ra.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(ra.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ia.setFromBufferAttribute(n),this.morphTargetsRelative?(aa.addVectors(ra.min,ia.min),ra.expandByPoint(aa),aa.addVectors(ra.max,ia.max),ra.expandByPoint(aa)):(ra.expandByPoint(ia.min),ra.expandByPoint(ia.max))}ra.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)aa.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(aa));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)aa.fromBufferAttribute(a,t),o&&(na.fromBufferAttribute(e,t),aa.add(na)),r=Math.max(r,n.distanceToSquared(aa))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Gi(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Gi(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)aa.fromBufferAttribute(e,t),aa.normalize(),e.setXYZ(t,aa.x,aa.y,aa.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Gi(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},sa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yn,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ca(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ca(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ca(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Ln()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var la=new B,ua=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:rr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)la.fromBufferAttribute(this,t),la.applyMatrix4(e),this.setXYZ(t,la.x,la.y,la.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)la.fromBufferAttribute(this,t),la.applyNormalMatrix(e),this.setXYZ(t,la.x,la.y,la.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)la.fromBufferAttribute(this,t),la.transformDirection(e),this.setXYZ(t,la.x,la.y,la.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Dn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Gi(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Dn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?ir(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ar(e,this.data.array):Math.round(e*t)}},da=new B,fa=new B,pa=new V,ma=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=da.subVectors(n,t).cross(fa.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(da),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pa.getNormalMatrix(e),r=this.coplanarPoint(da).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ha=0,ga=class extends Mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ha++}),this.uuid=Ln(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new H(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vn,this.stencilZFail=vn,this.stencilZPass=vn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new H().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ma().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},_a=class extends ga{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new H(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},va,ya=new B,ba=new B,xa=new B,Sa=new z,Ca=new z,wa=new Ar,Ta=new B,Ea=new B,Da=new B,Oa=new z,ka=new z,Aa=new z,ja=class extends ri{constructor(e=new _a){if(super(),this.isSprite=!0,this.type=`Sprite`,va===void 0){va=new oa;let e=new sa(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);va.setIndex([0,1,2,0,2,3]),va.setAttribute(`position`,new ua(e,3,0,!1)),va.setAttribute(`uv`,new ua(e,2,3,!1))}this.geometry=va,this.material=e,this.center=new z(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&R(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ba.setFromMatrixScale(this.matrixWorld),wa.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ba.multiplyScalar(-xa.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Ma(Ta.set(-.5,-.5,0),xa,a,ba,r,i),Ma(Ea.set(.5,-.5,0),xa,a,ba,r,i),Ma(Da.set(.5,.5,0),xa,a,ba,r,i),Oa.set(0,0),ka.set(1,0),Aa.set(1,1);let o=e.ray.intersectTriangle(Ta,Ea,Da,!1,ya);if(o===null&&(Ma(Ea.set(-.5,.5,0),xa,a,ba,r,i),ka.set(0,1),o=e.ray.intersectTriangle(Ta,Da,Ea,!1,ya),o===null))return;let s=e.ray.origin.distanceTo(ya);s<e.near||s>e.far||t.push({distance:s,point:ya.clone(),uv:Ei.getInterpolation(ya,Ta,Ea,Da,Oa,ka,Aa,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ma(e,t,n,r,i,a){Sa.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Ca.copy(Sa):(Ca.x=a*Sa.x-i*Sa.y,Ca.y=i*Sa.x+a*Sa.y),e.copy(t),e.x+=Ca.x,e.y+=Ca.y,e.applyMatrix4(wa)}var Na=new B,Pa=new B,Fa=new B,Ia=new B,La=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Na)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Na.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Na.copy(this.origin).addScaledVector(this.direction,t),Na.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Pa.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),Ia.copy(this.origin).sub(Pa);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Fa),o=Ia.dot(this.direction),s=-Ia.dot(Fa),c=Ia.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Pa).addScaledVector(Fa,d),f}intersectSphere(e,t){if(e.radius<0)return null;Na.subVectors(e.center,this.origin);let n=Na.dot(this.direction),r=Na.dot(Na)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Na)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,le=ee-ne*M,ue=ce*se-le*oe,de=ie*le-ae*ce,fe=oe*ae-se*ie;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=re*(ue*D+de*A+fe*M);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ra=class extends ga{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new H(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Br,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},za=new Ar,Ba=new La,Va=new Qi,Ha=new B,Ua=new B,Wa=new B,Ga=new B,Ka=new B,qa=new B,Ja=new B,Ya=new B,Xa=class extends ri{constructor(e=new oa,t=new Ra){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){qa.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ka.fromBufferAttribute(s,e),a?qa.addScaledVector(Ka,r):qa.addScaledVector(Ka.sub(t),r))}t.add(qa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(i),Ba.copy(e.ray).recast(e.near),Va.containsPoint(Ba.origin)===!1&&(Ba.intersectSphere(Va,Ha)===null||Ba.origin.distanceToSquared(Ha)>(e.far-e.near)**2)||(za.copy(i).invert(),Ba.copy(e.ray).applyMatrix4(za),(n.boundingBox===null||Ba.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ba)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Qa(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Qa(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Qa(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Qa(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Za(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ya.copy(s),Ya.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ya);return l<n.near||l>n.far?null:{distance:l,point:Ya.clone(),object:e}}function Qa(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ua),e.getVertexPosition(c,Wa),e.getVertexPosition(l,Ga);let u=Za(e,t,n,r,Ua,Wa,Ga,Ja);if(u){let e=new B;Ei.getBarycoord(Ja,Ua,Wa,Ga,e),i&&(u.uv=Ei.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=Ei.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=Ei.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};Ei.getNormal(Ua,Wa,Ga,t.normal),u.face=t,u.barycoord=e}return u}var $a=class extends wr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Je,l=Je,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},eo=class extends Gi{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},to=new Qi,no=new z(.5,.5),ro=new B,io=class{constructor(e=new ma,t=new ma,n=new ma,r=new ma,i=new ma,a=new ma){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),to.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),to.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(to)}intersectsSprite(e){return to.center.set(0,0,0),to.radius=.7071067811865476+no.distanceTo(e.center),to.applyMatrix4(e.matrixWorld),this.intersectsSphere(to)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ro.x=r.normal.x>0?e.max.x:e.min.x,ro.y=r.normal.y>0?e.max.y:e.min.y,ro.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ao=new Ar,oo=class e{constructor(){this.coordinateSystem=xn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ao.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new io),n[e].setFromProjectionMatrix(ao,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new io),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},so=class extends wr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},co=class extends wr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lo=class extends wr{constructor(e,t,n=at,r,i,a,o=Je,s=Je,c,l=gt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},uo=class extends lo{constructor(e,t=at,n=301,r,i,a=Je,o=Je,s,c=gt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fo=class extends wr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},po=class e extends oa{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ji(c,3)),this.setAttribute(`normal`,new Ji(l,3)),this.setAttribute(`uv`,new Ji(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},mo=class e extends oa{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Ji(a,3)),this.setAttribute(`normal`,new Ji(o,3)),this.setAttribute(`uv`,new Ji(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ho=class e extends oa{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Ji(u,3)),this.setAttribute(`normal`,new Ji(d,3)),this.setAttribute(`uv`,new Ji(f,2));function _(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},go=class e extends ho{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_o=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new Ar;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Rn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Rn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},vo=class extends _o{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},yo=class extends vo{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function bo(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var xo=new B,So=new B,Co=new bo,wo=new bo,To=new bo,Eo=class extends _o{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(So.subVectors(r[0],r[1]).add(r[0]),c=So);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(xo.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=xo),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Co.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),wo.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),To.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Co.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),wo.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),To.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Co.calc(s),wo.calc(s),To.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Do(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Oo(e,t){let n=1-e;return n*n*t}function ko(e,t){return 2*(1-e)*e*t}function Ao(e,t){return e*e*t}function jo(e,t,n,r){return Oo(e,t)+ko(e,n)+Ao(e,r)}function Mo(e,t){let n=1-e;return n*n*n*t}function No(e,t){let n=1-e;return 3*n*n*e*t}function Po(e,t){return 3*(1-e)*e*e*t}function Fo(e,t){return e*e*e*t}function Io(e,t,n,r,i){return Mo(e,t)+No(e,n)+Po(e,r)+Fo(e,i)}var Lo=class extends _o{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Io(e,r.x,i.x,a.x,o.x),Io(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ro=class extends _o{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Io(e,r.x,i.x,a.x,o.x),Io(e,r.y,i.y,a.y,o.y),Io(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zo=class extends _o{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends _o{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends _o{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(jo(e,r.x,i.x,a.x),jo(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends _o{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(jo(e,r.x,i.x,a.x),jo(e,r.y,i.y,a.y),jo(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends _o{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Do(o,s.x,c.x,l.x,u.x),Do(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},Wo=Object.freeze({__proto__:null,ArcCurve:yo,CatmullRomCurve3:Eo,CubicBezierCurve:Lo,CubicBezierCurve3:Ro,EllipseCurve:vo,LineCurve:zo,LineCurve3:Bo,QuadraticBezierCurve:Vo,QuadraticBezierCurve3:Ho,SplineCurve:Uo}),Go=class extends _o{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Wo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Wo[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ko=class extends Go{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new zo(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Vo(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Lo(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Uo([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new vo(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qo=class extends Ko{constructor(e){super(e),this.uuid=Ln(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Ko().fromJSON(n))}return this}};function Jo(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=Yo(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=ns(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Zo(a,o,n,s,c,l,0),o}function Yo(e,t,n,r,i){let a;if(i===Es(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Cs(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Cs(i/r|0,e[i],e[i+1],a);return a&&hs(a,a.next)&&(ws(a),a=a.next),a}function Xo(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(hs(n,n.next)||ms(n.prev,n,n.next)===0)){if(ws(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Zo(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ss(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?$o(e,r,i,a):Qo(e))t.push(c.i,e.i,l.i),ws(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=es(Xo(e),t),Zo(e,t,n,r,i,a,2)):o===2&&ts(e,t,n,r,i,a):Zo(Xo(e),t,n,r,i,a,1);break}}}function Qo(e){let t=e.prev,n=e,r=e.next;if(ms(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&fs(i,s,a,c,o,l,m.x,m.y)&&ms(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function $o(e,t,n,r){let i=e.prev,a=e,o=e.next;if(ms(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ls(p,m,t,n,r),v=ls(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&fs(s,u,c,d,l,f,y.x,y.y)&&ms(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&fs(s,u,c,d,l,f,b.x,b.y)&&ms(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&fs(s,u,c,d,l,f,y.x,y.y)&&ms(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&fs(s,u,c,d,l,f,b.x,b.y)&&ms(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function es(e,t){let n=e;do{let r=n.prev,i=n.next.next;!hs(r,i)&&gs(r,n,n.next,i)&&bs(r,i)&&bs(i,r)&&(t.push(r.i,n.i,i.i),ws(n),ws(n.next),n=e=i),n=n.next}while(n!==e);return Xo(n)}function ts(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&ps(o,e)){let s=Ss(o,e);o=Xo(o,o.next),s=Xo(s,s.next),Zo(o,t,n,r,i,a,0),Zo(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ns(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=Yo(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(us(o))}i.sort(rs);for(let e=0;e<i.length;e++)n=is(i[e],n);return n}function rs(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function is(e,t){let n=as(e,t);if(!n)return t;let r=Ss(n,e);return Xo(r,r.next),Xo(n,n.next)}function as(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(hs(e,n))return n;do{if(hs(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&ds(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);bs(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&os(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function os(e,t){return ms(e.prev,e,t.prev)<0&&ms(t.next,e,e.next)<0}function ss(e,t,n,r){let i=e;do i.z===0&&(i.z=ls(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,cs(i)}function cs(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ls(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function us(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function ds(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function fs(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&ds(e,t,n,r,i,a,o,s)}function ps(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ys(e,t)&&(bs(e,t)&&bs(t,e)&&xs(e,t)&&(ms(e.prev,e,t.prev)||ms(e,t.prev,t))||hs(e,t)&&ms(e.prev,e,e.next)>0&&ms(t.prev,t,t.next)>0)}function ms(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function hs(e,t){return e.x===t.x&&e.y===t.y}function gs(e,t,n,r){let i=vs(ms(e,t,n)),a=vs(ms(e,t,r)),o=vs(ms(n,r,e)),s=vs(ms(n,r,t));return!!(i!==a&&o!==s||i===0&&_s(e,n,t)||a===0&&_s(e,r,t)||o===0&&_s(n,e,r)||s===0&&_s(n,t,r))}function _s(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function vs(e){return e>0?1:e<0?-1:0}function ys(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&gs(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function bs(e,t){return ms(e.prev,e,e.next)<0?ms(e,t,e.next)>=0&&ms(e,e.prev,t)>=0:ms(e,t,e.prev)<0||ms(e,e.next,t)<0}function xs(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Ss(e,t){let n=Ts(e.i,e.x,e.y),r=Ts(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Cs(e,t,n,r){let i=Ts(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function ws(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ts(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Es(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Ds=class{static triangulate(e,t,n=2){return Jo(e,t,n)}},Os=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ks(e),As(n,e);let a=e.length;t.forEach(ks);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,As(n,t[e]);let o=Ds.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ks(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function As(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var js=class e extends oa{constructor(e=new qo([new z(.5,.5),new z(-.5,.5),new z(-.5,-.5),new z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Ji(r,3)),this.setAttribute(`uv`,new Ji(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Ms:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new B,b=new B,x=new B}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Os.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Os.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||R(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new z(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new z(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=Os.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ce(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ce(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=Os.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ce(x.x,x.y,x.z)):ce(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ce(x.x,x.y,x.z)):ce(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ce(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ce(i.x,i.y+g[s-1].y,g[s-1].x+n):ce(i.x,i.y,c+n)}}}ae(),oe();function ae(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=ne[e];le(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=ne[e];le(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];le(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];le(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function oe(){let e=r.length/3,t=0;se(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];se(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function se(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ue(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ce(e,t,n){a.push(e),a.push(t),a.push(n)}function le(e,t,i){de(e),de(t),de(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);fe(o[0]),fe(o[1]),fe(o[2])}function ue(e,t,i,a){de(e),de(t),de(a),de(t),de(i),de(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);fe(s[0]),fe(s[1]),fe(s[3]),fe(s[1]),fe(s[2]),fe(s[3])}function de(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function fe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Ns(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Wo[i.type]().fromJSON(i)),new e(r,t.options)}},Ms={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new z(a,o),new z(s,c),new z(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new z(o,1-c),new z(l,1-d),new z(f,1-m),new z(h,1-_)]:[new z(s,1-c),new z(u,1-d),new z(p,1-m),new z(g,1-_)]}};function Ns(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Ps=class e extends oa{constructor(e=[new z(0,-.5),new z(.5,0),new z(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Rn(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new B,d=new z,f=new B,p=new B,m=new B,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Ji(a,3)),this.setAttribute(`uv`,new Ji(o,2)),this.setAttribute(`normal`,new Ji(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Fs=class e extends oa{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ji(p,3)),this.setAttribute(`normal`,new Ji(m,3)),this.setAttribute(`uv`,new Ji(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Is=class e extends oa{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ji(p,3)),this.setAttribute(`normal`,new Ji(m,3)),this.setAttribute(`uv`,new Ji(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ls=class e extends oa{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Ji(c,3)),this.setAttribute(`normal`,new Ji(l,3)),this.setAttribute(`uv`,new Ji(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Rs(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Bs(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Bs(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function zs(e){let t={};for(let n=0;n<e.length;n++){let r=Rs(e[n]);for(let e in r)t[e]=r[e]}return t}function Bs(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Vs(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Hs(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mr.workingColorSpace}var Us={clone:Rs,merge:zs},Ws=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gs=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ks=class extends ga{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ws,this.fragmentShader=Gs,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=Vs(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new H().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Tr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ar().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qs=class extends Ks{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Js=class extends ga{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new H(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new H(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Br,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ys=class extends ga{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xs=class extends ga{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zs(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Qs(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var $s=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ec=class extends $s{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:un,endingEnd:un}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dn:i=e,o=2*t-n;break;case fn:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dn:a=e,s=2*n-t;break;case fn:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},tc=class extends $s{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},nc=class extends $s{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rc=class extends $s{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=oc(n,t,g,y,r);i[p]=ic(x,o,_,b,m)}return i}};function ic(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function ac(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function oc(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ic(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=ac(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var sc=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Zs(t,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zs(e.times,Array),values:Zs(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Qs(e.settings)&&(n.settings={inTangents:Zs(e.settings.inTangents,Array),outTangents:Zs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case on:t=this.InterpolantFactoryMethodDiscrete;break;case sn:t=this.InterpolantFactoryMethodLinear;break;case cn:t=this.InterpolantFactoryMethodSmooth;break;case ln:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return on;case this.InterpolantFactoryMethodLinear:return sn;case this.InterpolantFactoryMethodSmooth:return cn;case this.InterpolantFactoryMethodBezier:return ln}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Qs(this.settings)&&(cc(this.settings.inTangents,e),cc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Qs(this.settings)&&(lc(this.settings.inTangents,e),lc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Cn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===cn,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Qs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function cc(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function lc(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}sc.prototype.ValueTypeName=``,sc.prototype.TimeBufferType=Float32Array,sc.prototype.ValueBufferType=Float32Array,sc.prototype.DefaultInterpolation=sn;var uc=class extends sc{constructor(e,t,n){super(e,t,n)}};uc.prototype.ValueTypeName=`bool`,uc.prototype.ValueBufferType=Array,uc.prototype.DefaultInterpolation=on,uc.prototype.InterpolantFactoryMethodLinear=void 0,uc.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends sc{constructor(e,t,n,r){super(e,t,n,r)}};dc.prototype.ValueTypeName=`color`;var fc=class extends sc{constructor(e,t,n,r){super(e,t,n,r)}};fc.prototype.ValueTypeName=`number`;var pc=class extends $s{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)sr.slerpFlat(i,0,a,c-o,a,c,s);return i}},mc=class extends sc{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}};mc.prototype.ValueTypeName=`quaternion`,mc.prototype.InterpolantFactoryMethodSmooth=void 0;var hc=class extends sc{constructor(e,t,n){super(e,t,n)}};hc.prototype.ValueTypeName=`string`,hc.prototype.ValueBufferType=Array,hc.prototype.DefaultInterpolation=on,hc.prototype.InterpolantFactoryMethodLinear=void 0,hc.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends sc{constructor(e,t,n,r){super(e,t,n,r)}};gc.prototype.ValueTypeName=`vector`;var _c=class extends ri{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new H(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vc=class extends _c{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.groundColor=new H(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},yc=new Ar,bc=new B,xc=new B,Sc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=et,this.map=null,this.mapPass=null,this.matrix=new Ar,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new io,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new Tr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(bc),xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yc,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cc=new B,wc=new sr,Tc=new B,Ec=class extends ri{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ar,this.projectionMatrix=new Ar,this.projectionMatrixInverse=new Ar,this.coordinateSystem=xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cc,wc,Tc),Tc.x===1&&Tc.y===1&&Tc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,wc,Tc.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Cc,wc,Tc),Tc.x===1&&Tc.y===1&&Tc.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cc,wc,Tc.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Dc=new B,Oc=new z,kc=new z,Ac=class extends Ec{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=In*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return In*2*Math.atan(Math.tan(Fn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Dc.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dc.x,Dc.y).multiplyScalar(-e/Dc.z),Dc.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dc.x,Dc.y).multiplyScalar(-e/Dc.z)}getViewSize(e,t){return this.getViewBounds(e,Oc,kc),t.subVectors(kc,Oc)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jc=class extends Ec{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mc=class extends Sc{constructor(){super(new jc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nc=class extends _c{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.shadow=new Mc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Pc=class extends oa{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Fc=-90,Ic=1,Lc=class extends ri{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ac(Fc,Ic,e,t);r.layers=this.layers,this.add(r);let i=new Ac(Fc,Ic,e,t);i.layers=this.layers,this.add(i);let a=new Ac(Fc,Ic,e,t);a.layers=this.layers,this.add(a);let o=new Ac(Fc,Ic,e,t);o.layers=this.layers,this.add(o);let s=new Ac(Fc,Ic,e,t);s.layers=this.layers,this.add(s);let c=new Ac(Fc,Ic,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Rc=class extends Ac{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},zc=`\\[\\]\\.:\\/`,Bc=RegExp(`[\\[\\]\\.:\\/]`,`g`),Vc=`[^\\[\\]\\.:\\/]`,Hc=`[^`+zc.replace(`\\.`,``)+`]`,Uc=`((?:WC+[\\/:])*)`.replace(`WC`,Vc),Wc=`(WCOD+)?`.replace(`WCOD`,Hc),Gc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Vc),Kc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Vc),qc=RegExp(`^`+Uc+Wc+Gc+Kc+`$`),Jc=[`material`,`materials`,`bones`,`map`],Yc=class{constructor(e,t,n){let r=n||Xc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Xc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Bc,``)}static parseTrackName(e){let t=qc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Jc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xc.Composite=Yc,Xc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Xc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Xc.prototype.GetterByBindingType=[Xc.prototype._getValue_direct,Xc.prototype._getValue_array,Xc.prototype._getValue_arrayElement,Xc.prototype._getValue_toArray],Xc.prototype.SetterByBindingTypeAndVersioning=[[Xc.prototype._setValue_direct,Xc.prototype._setValue_direct_setNeedsUpdate,Xc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xc.prototype._setValue_array,Xc.prototype._setValue_array_setNeedsUpdate,Xc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xc.prototype._setValue_arrayElement,Xc.prototype._setValue_arrayElement_setNeedsUpdate,Xc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xc.prototype._setValue_fromArray,Xc.prototype._setValue_fromArray_setNeedsUpdate,Xc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],Ve=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},Ve.prototype.isMatrix2=!0;function Zc(e,t,n,r){let i=Qc(r);switch(n){case pt:return e*t;case vt:case yt:return e*t/i.components*i.byteLength;case bt:case xt:return e*t*2/i.components*i.byteLength;case mt:return e*t*3/i.components*i.byteLength;case ht:case St:return e*t*4/i.components*i.byteLength;case Ct:case wt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tt:case Et:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ot:case At:return Math.max(e,16)*Math.max(t,8)/4;case Dt:case kt:return Math.max(e,8)*Math.max(t,8)/2;case jt:case Mt:case Pt:case Ft:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Nt:case It:case Lt:case Rt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case zt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Bt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Vt:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ht:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ut:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Wt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Gt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Kt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case qt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Jt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Yt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Xt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Zt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Qt:case $t:case en:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tn:case nn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case rn:case an:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Qc(e){switch(e){case et:case tt:return{byteLength:1,components:1};case rt:case nt:case st:return{byteLength:2,components:1};case ct:case lt:return{byteLength:2,components:4};case at:case it:case ot:return{byteLength:4,components:1};case dt:case ft:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function $c(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function el(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var U={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},W={common:{diffuse:{value:new H(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new H(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new H(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new H(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},tl={basic:{uniforms:zs([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:U.meshbasic_vert,fragmentShader:U.meshbasic_frag},lambert:{uniforms:zs([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},envMapIntensity:{value:1}}]),vertexShader:U.meshlambert_vert,fragmentShader:U.meshlambert_frag},phong:{uniforms:zs([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new H(0)},specular:{value:new H(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:U.meshphong_vert,fragmentShader:U.meshphong_frag},standard:{uniforms:zs([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new H(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag},toon:{uniforms:zs([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new H(0)}}]),vertexShader:U.meshtoon_vert,fragmentShader:U.meshtoon_frag},matcap:{uniforms:zs([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:U.meshmatcap_vert,fragmentShader:U.meshmatcap_frag},points:{uniforms:zs([W.points,W.fog]),vertexShader:U.points_vert,fragmentShader:U.points_frag},dashed:{uniforms:zs([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:U.linedashed_vert,fragmentShader:U.linedashed_frag},depth:{uniforms:zs([W.common,W.displacementmap]),vertexShader:U.depth_vert,fragmentShader:U.depth_frag},normal:{uniforms:zs([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:U.meshnormal_vert,fragmentShader:U.meshnormal_frag},sprite:{uniforms:zs([W.sprite,W.fog]),vertexShader:U.sprite_vert,fragmentShader:U.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:U.background_vert,fragmentShader:U.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:U.backgroundCube_vert,fragmentShader:U.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:U.cube_vert,fragmentShader:U.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:U.equirect_vert,fragmentShader:U.equirect_frag},distance:{uniforms:zs([W.common,W.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:U.distance_vert,fragmentShader:U.distance_frag},shadow:{uniforms:zs([W.lights,W.fog,{color:{value:new H(0)},opacity:{value:1}}]),vertexShader:U.shadow_vert,fragmentShader:U.shadow_frag}};tl.physical={uniforms:zs([tl.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new H(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new H(0)},specularColor:{value:new H(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:U.meshphysical_vert,fragmentShader:U.meshphysical_frag};var nl={r:0,b:0,g:0},rl=new Ar,il=new V;il.set(-1,0,0,0,1,0,0,0,1);function al(e,t,n,r,i,a){let o=new H(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Xa(new po(1,1,1),new Ks({name:`BackgroundCubeMaterial`,uniforms:Rs(tl.backgroundCube.uniforms),vertexShader:tl.backgroundCube.vertexShader,fragmentShader:tl.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(rl.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(il),l.material.toneMapped=mr.getTransfer(i.colorSpace)!==_n,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Xa(new Fs(2,2),new Ks({name:`BackgroundMaterial`,uniforms:Rs(tl.background.uniforms),vertexShader:tl.background.vertexShader,fragmentShader:tl.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=mr.getTransfer(i.colorSpace)!==_n,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(nl,Hs(e)),n.buffers.color.setClear(nl.r,nl.g,nl.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ol(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function sl(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function cl(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(L(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ll(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ma,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ul=class extends Dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new so(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new po(5,5,5),i=new Ks({name:`CubemapFromEquirect`,uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Xa(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ze),new Lc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},dl=256,fl=3,pl=20,ml=256,hl=16,gl=3,_l=new B,vl=new H,yl=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Lc(1,10,null),this._boxMesh=new Xa(new po(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_l}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vl));let h=new Lc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=El(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dl,tr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?dl:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=bl(e,!1,!1),n=Math.log2(e)-fl;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=El()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tl()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sl(),this._integrationMaterial=Cl());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hl);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gl)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ml*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wl());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function bl(e,t,n){return new ul(e,{minFilter:$e,generateMipmaps:t,type:st,colorSpace:hn,depthBuffer:n})}function xl(e,t,n){return new Ks({name:e,uniforms:t,vertexShader:U.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Sl(){return xl(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ml}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cl(){return xl(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hl}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wl(){return xl(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pl}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Tl(){return xl(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function El(){return xl(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Dl(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new ul(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new yl(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new yl(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Ol(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&kn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function kl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?qi:Ki)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Al(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function jl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ml(e,t,n){let r=new WeakMap,i=new Tr;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Or(h,p,m,u);g.type=ot,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new z(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Nl(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Pl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Fl(e,t,n,r,i,a){let o=new Dr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new oa;u.setAttribute(`position`,new Ji([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ji([0,2,0,0,2,0],2));let d=new qs({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Xa(u,d),p=new jc(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Dr(t,n,{type:st,depthBuffer:!1,stencilBuffer:!1}),c=new Dr(t,n,{type:st,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new lo(t,n),a===!0&&(l.format=_t,l.type=ut)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},mr.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Pl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Il=new wr,Ll=new lo(1,1),Rl=new uo(1),zl=new Or,Bl=new kr,Vl=new so,Hl=[],Ul=[],Wl=new Float32Array(16),Gl=new Float32Array(9),Kl=new Float32Array(4);function ql(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Hl[i];if(a===void 0&&(a=new Float32Array(i),Hl[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Jl(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Yl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Xl(e,t){let n=Ul[t];n===void 0&&(n=new Int32Array(t),Ul[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Zl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ql(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jl(n,t))return;e.uniform2fv(this.addr,t),Yl(n,t)}}function $l(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Jl(n,t))return;e.uniform3fv(this.addr,t),Yl(n,t)}}function eu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jl(n,t))return;e.uniform4fv(this.addr,t),Yl(n,t)}}function tu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Jl(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Yl(n,t)}else{if(Jl(n,r))return;Kl.set(r),e.uniformMatrix2fv(this.addr,!1,Kl),Yl(n,r)}}function nu(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Jl(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Yl(n,t)}else{if(Jl(n,r))return;Gl.set(r),e.uniformMatrix3fv(this.addr,!1,Gl),Yl(n,r)}}function ru(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Jl(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Yl(n,t)}else{if(Jl(n,r))return;Wl.set(r),e.uniformMatrix4fv(this.addr,!1,Wl),Yl(n,r)}}function iu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function au(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jl(n,t))return;e.uniform2iv(this.addr,t),Yl(n,t)}}function ou(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Jl(n,t))return;e.uniform3iv(this.addr,t),Yl(n,t)}}function su(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jl(n,t))return;e.uniform4iv(this.addr,t),Yl(n,t)}}function cu(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function lu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Jl(n,t))return;e.uniform2uiv(this.addr,t),Yl(n,t)}}function uu(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Jl(n,t))return;e.uniform3uiv(this.addr,t),Yl(n,t)}}function du(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Jl(n,t))return;e.uniform4uiv(this.addr,t),Yl(n,t)}}function fu(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function pu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?fu(Ll):Il,n.setTexture2D(t||a,i)}function mu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Bl,i)}function hu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?fu(Rl):Vl,n.setTextureCube(t||a,i)}function gu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||zl,i)}function _u(e){switch(e){case 5126:return Zl;case 35664:return Ql;case 35665:return $l;case 35666:return eu;case 35674:return tu;case 35675:return nu;case 35676:return ru;case 5124:case 35670:return iu;case 35667:case 35671:return au;case 35668:case 35672:return ou;case 35669:case 35673:return su;case 5125:return cu;case 36294:return lu;case 36295:return uu;case 36296:return du;case 35678:case 36198:case 36298:case 36306:case 35682:return pu;case 35679:case 36299:case 36307:return mu;case 35680:case 36300:case 36308:case 36293:return hu;case 36289:case 36303:case 36311:case 36292:return gu}}function vu(e,t){e.uniform1fv(this.addr,t)}function yu(e,t){let n=ql(t,this.size,2);e.uniform2fv(this.addr,n)}function bu(e,t){let n=ql(t,this.size,3);e.uniform3fv(this.addr,n)}function xu(e,t){let n=ql(t,this.size,4);e.uniform4fv(this.addr,n)}function Su(e,t){let n=ql(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Cu(e,t){let n=ql(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function wu(e,t){let n=ql(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Tu(e,t){e.uniform1iv(this.addr,t)}function Eu(e,t){e.uniform2iv(this.addr,t)}function Du(e,t){e.uniform3iv(this.addr,t)}function Ou(e,t){e.uniform4iv(this.addr,t)}function ku(e,t){e.uniform1uiv(this.addr,t)}function Au(e,t){e.uniform2uiv(this.addr,t)}function ju(e,t){e.uniform3uiv(this.addr,t)}function Mu(e,t){e.uniform4uiv(this.addr,t)}function Nu(e,t,n){let r=this.cache,i=t.length,a=Xl(n,i);Jl(r,a)||(e.uniform1iv(this.addr,a),Yl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?fu(Ll):Il;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Pu(e,t,n){let r=this.cache,i=t.length,a=Xl(n,i);Jl(r,a)||(e.uniform1iv(this.addr,a),Yl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Bl,a[e])}function Fu(e,t,n){let r=this.cache,i=t.length,a=Xl(n,i);Jl(r,a)||(e.uniform1iv(this.addr,a),Yl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?fu(Rl):Vl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Iu(e,t,n){let r=this.cache,i=t.length,a=Xl(n,i);Jl(r,a)||(e.uniform1iv(this.addr,a),Yl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||zl,a[e])}function Lu(e){switch(e){case 5126:return vu;case 35664:return yu;case 35665:return bu;case 35666:return xu;case 35674:return Su;case 35675:return Cu;case 35676:return wu;case 5124:case 35670:return Tu;case 35667:case 35671:return Eu;case 35668:case 35672:return Du;case 35669:case 35673:return Ou;case 5125:return ku;case 36294:return Au;case 36295:return ju;case 36296:return Mu;case 35678:case 36198:case 36298:case 36306:case 35682:return Nu;case 35679:case 36299:case 36307:return Pu;case 35680:case 36300:case 36308:case 36293:return Fu;case 36289:case 36303:case 36311:case 36292:return Iu}}var Ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_u(t.type)}},zu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lu(t.type)}},Bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function Hu(e,t){e.seq.push(t),e.map[t.id]=t}function Uu(e,t,n){let r=e.name,i=r.length;for(Vu.lastIndex=0;;){let a=Vu.exec(r),o=Vu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Hu(n,l===void 0?new Ru(s,e,t):new zu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Bu(s),Hu(n,e)),n=e}}}var Wu=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Uu(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Gu(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ku=37297,qu=0;function Ju(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Yu=new V;function Xu(e){mr._getMatrix(Yu,mr.workingColorSpace,e);let t=`mat3( ${Yu.elements.map(e=>e.toFixed(4))} )`;switch(mr.getTransfer(e)){case gn:return[t,`LinearTransferOETF`];case _n:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Zu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ju(e.getShaderSource(t),r)}return i}function Qu(e,t){let n=Xu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var $u={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function ed(e,t){let n=$u[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var td=new B;function nd(){return mr.getLuminanceCoefficients(td),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${td.x.toFixed(4)}, ${td.y.toFixed(4)}, ${td.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function rd(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(od).join(`
`)}function id(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ad(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function od(e){return e!==``}function sd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ld=/^[ \t]*#include +<([\w\d./]+)>/gm;function ud(e){return e.replace(ld,dd)}function dd(e,t){let n=U[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ud(n)}var fd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pd(e){return e.replace(fd,md)}function md(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function hd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var gd={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function _d(e){return gd[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var vd={302:`ENVMAP_MODE_REFRACTION`};function yd(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:vd[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var bd={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function xd(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:bd[e.combine]||`ENVMAP_BLENDING_NONE`}function Sd(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=_d(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=yd(n),d=xd(n),f=rd(n),p=id(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(od).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(od).join(`
`),g.length>0&&(g+=`
`)):(h=[hd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(od).join(`
`),g=[hd(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:U.tonemapping_pars_fragment,n.toneMapping===0?``:ed(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,U.colorspace_pars_fragment,Qu(`linearToOutputTexel`,n.outputColorSpace),nd(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(od).join(`
`)),o=ud(o),o=sd(o,n),o=cd(o,n),s=ud(s),s=sd(s,n),s=cd(s,n),o=pd(o),s=pd(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Gu(i,i.VERTEX_SHADER,v),x=Gu(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Zu(i,b,`vertex`),n=Zu(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Wu(i,m),w=ad(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ku)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=qu++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Cd=0,wd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Td(e),t.set(e,n)),n}},Td=class{constructor(e){this.id=Cd++,this.code=e,this.usedTimes=0}};function Ed(e){return e===1030||e===37490||e===36285}function Dd(e,t,n,r,i,a){let o=new Vr,s=new wd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=tl[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!b,ie=re&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,N=ve&&!!i.iridescenceMap,Ee=ve&&!!i.iridescenceThicknessMap,De=ye&&!!i.sheenColorMap,Oe=ye&&!!i.sheenRoughnessMap,P=!!i.specularMap,ke=!!i.specularColorMap,F=!!i.specularIntensityMap,I=be&&!!i.transmissionMap,Ae=be&&!!i.thicknessMap,je=!!i.gradientMap,Me=!!i.alphaMap,Ne=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let Le=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:mr.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?Le.length-1:null,envMapSize:ie?Le[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&Ed(i.normalMap.format),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:N,iridescenceThicknessMap:Ee,sheen:ye,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:P,specularColorMap:ke,specularIntensityMap:F,transmission:be,transmissionMap:I,thicknessMap:Ae,gradientMap:je,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ne,alphaHash:Pe,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:N&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&p(i.sheenRoughnessMap.channel),specularMapUv:P&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:F&&p(i.specularIntensityMap.channel),transmissionMapUv:I&&p(i.transmissionMap.channel),thicknessMapUv:Ae&&p(i.thicknessMap.channel),alphaMapUv:Me&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||pe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Me),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&mr.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&mr.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=tl[t];n=Us.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Sd(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Od(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function kd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ad(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function jd(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||kd),r.length>1&&r.sort(t||Ad),i.length>1&&i.sort(t||Ad)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Md(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new jd,e.set(t,[i])):n>=r.length?(i=new jd,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Nd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new H};break;case`SpotLight`:n={position:new B,direction:new B,color:new H,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new H,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new H,groundColor:new H};break;case`RectAreaLight`:n={color:new H,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function Pd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Fd=0;function Id(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ld(e){let t=new Nd,n=Pd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new Ar,o=new Ar;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Id);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Fd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Rd(e){let t=new Ld(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function zd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Rd(e),t.set(n,[a])):r>=i.length?(a=new Rd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Bd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vd=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Hd=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Ud=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Wd=new Ar,Gd=new B,Kd=new B;function qd(e,t,n){let r=new io,i=new z,a=new z,o=new Tr,s=new Ys,c=new Xs,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Ks({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:Bd,fragmentShader:Vd}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new oa;m.setAttribute(`position`,new Gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Xa(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){L(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Dr(i.x,i.y,{format:bt,type:st,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new lo(i.x,i.y,ot),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=gt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Je,d.map.depthTexture.magFilter=Je}else l.isPointLight?(d.map=new ul(i.x),d.map.depthTexture=new uo(i.x,at)):(d.map=new Dr(i.x,i.y),d.map.depthTexture=new lo(i.x,i.y,at)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=gt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ze,d.map.depthTexture.magFilter=Ze):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Je,d.map.depthTexture.magFilter=Je);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Gd.setFromMatrixPosition(l.matrixWorld),e.position.copy(Gd),Kd.copy(e.position),Kd.add(Hd[t]),e.up.copy(Ud[t]),e.lookAt(Kd),e.updateMatrixWorld(),n.makeTranslation(-Gd.x,-Gd.y,-Gd.z),Wd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Wd,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Dr(i.x,i.y,{format:bt,type:st}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Jd(e,t){function n(){let t=!1,n=new Tr,r=null,i=new Tr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?de(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=jn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?de(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new H(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),M=te>=1);let re=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new Tr().fromArray(ae),ce=new Tr().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),de(e.DEPTH_TEST),o.setFunc(3),be(!1),xe(1),de(e.CULL_FACE),ve(0);function de(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function fe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function pe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function me(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function he(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ge={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ge[103]=e.MIN,ge[104]=e.MAX;let _e={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ve(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(fe(e.BLEND),g=!1);else if(g===!1&&(de(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(ge[n],ge[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(_e[r],_e[i],_e[o],_e[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ye(t,n){t.side===2?fe(e.CULL_FACE):de(e.CULL_FACE);let r=t.side===1;n&&(r=!r),be(r),t.blending===1&&t.transparent===!1?ve(0):ve(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?de(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function xe(t){t===0?fe(e.CULL_FACE):(de(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function Se(t){t!==k&&(M&&e.lineWidth(t),k=t)}function Ce(t,n,r){t?(de(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):fe(e.POLYGON_OFFSET_FILL)}function we(t){t?de(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function Te(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)}function N(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function Ee(){let t=ie[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function P(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function F(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function I(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ae(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function je(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Me(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Ne(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function Le(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},re=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new H(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:de,disable:fe,bindFramebuffer:pe,drawBuffers:me,useProgram:he,setBlending:ve,setMaterial:ye,setFlipSided:be,setCullFace:xe,setLineWidth:Se,setPolygonOffset:Ce,setScissorTest:we,activeTexture:Te,bindTexture:N,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Me,texImage3D:Ne,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Ae,texStorage3D:je,texSubImage2D:P,texSubImage3D:ke,compressedTexSubImage2D:F,compressedTexSubImage3D:I,scissor:Ie,viewport:Le,reset:Be}}function Yd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new z,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):wn(`canvas`)}function v(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gn:mr.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&xe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[Ge]:e.REPEAT,[Ke]:e.CLAMP_TO_EDGE,[qe]:e.MIRRORED_REPEAT},oe={[Je]:e.NEAREST,[Ye]:e.NEAREST_MIPMAP_NEAREST,[Xe]:e.NEAREST_MIPMAP_LINEAR,[Ze]:e.LINEAR,[Qe]:e.LINEAR_MIPMAP_NEAREST,[$e]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function le(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ue(e,t,n){return Math.floor(Math.floor(e/n)/t)}function de(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ue(n.start,r.width,4),c=ue(t.start,r.width,4);n.start<=i+1&&a===c&&ue(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function fe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=le(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=mr.getPrimaries(mr.workingColorSpace),r=o.colorSpace===``?null:mr.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=Se(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===_t,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&de(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Zc(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Zc(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Ce(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function pe(t,o,s){if(o.image.length!==6)return;let c=le(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=mr.getPrimaries(mr.workingColorSpace),r=o.colorSpace===``?null:mr.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Se(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);ce(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===_t,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(mr.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Xd(e,t){function n(n,r=``){let i,a=mr.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Zd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qd=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ks({vertexShader:Zd,fragmentShader:Qd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xa(new Fs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ef=class extends Mn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new $d,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new z,C=null,w=null,T=new Ac;T.viewport=new Tr;let E=new Ac;E.viewport=new Tr;let D=[T,E],O=new Rc,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new oi,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new oi,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new oi,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?_t:gt,a=_.stencil?ut:at);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Dr(d.textureWidth,d.textureHeight,{format:ht,type:et,depthTexture:new lo(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Dr(f.framebufferWidth,f.framebufferHeight,{format:ht,type:et,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=In*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null;function ie(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Ac,o.layers.enable(n),o.viewport=new Tr,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new fo,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ae=new $c;ae.setAnimationLoop(ie),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},tf=new Ar,nf=new V;nf.set(-1,0,0,0,1,0,0,0,1);function rf(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Hs(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(tf.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(nf),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function af(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var of=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sf=null;function cf(){return sf===null&&(sf=new $a(of,16,16,bt,st),sf.name=`DFG_LUT`,sf.minFilter=Ze,sf.magFilter=Ze,sf.wrapS=Ke,sf.wrapT=Ke,sf.generateMipmaps=!1,sf.needsUpdate=!0),sf}var lf=class{constructor(e={}){let{canvas:t=Tn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=et}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([St,xt,yt]),g=new Set([et,at,rt,ut,ct,lt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=mn;let j=0,ee=0,M=null,te=-1,ne=null,re=new Tr,ie=new Tr,ae=null,oe=new H(0),se=0,ce=t.width,le=t.height,ue=1,de=null,fe=null,pe=new Tr(0,0,ce,le),me=new Tr(0,0,ce,le),he=!1,ge=new io,_e=new oo,ve=!1,ye=!1,be=new Ar,xe=new B,Se=new Tr,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Te(){return M===null?ue:1}let N=n;function Ee(e,n){return t.getContext(e,n)}let De,Oe,P,ke,F,I,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ye,!1),t.addEventListener(`webglcontextrestored`,Xe,!1),t.addEventListener(`webglcontextcreationerror`,Ze,!1),N===null){let t=`webgl2`;if(N=Ee(t,e),N===null)throw Ee(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}qe()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ye,!1),t.removeEventListener(`webglcontextrestored`,Xe,!1),t.removeEventListener(`webglcontextcreationerror`,Ze,!1),R(`WebGLRenderer: `+e.message),e}function qe(){De=new Ol(N),De.init(),We=new Xd(N,De),Oe=new cl(N,De,e,We),P=new Jd(N,De),Oe.reversedDepthBuffer&&d&&P.buffers.depth.setReversed(!0),O=N.createFramebuffer(),k=N.createFramebuffer(),A=N.createFramebuffer(),ke=new jl(N),F=new Od,I=new Yd(N,De,P,F,Oe,We,ke),Ae=new Dl(T),je=new el(N),Ge=new ol(N,je),Me=new kl(N,je,ke,Ge),Ne=new Nl(N,Me,je,Ge,ke),Ve=new Ml(N,Oe,I),Re=new ll(F),Pe=new Dd(T,Ae,De,Oe,Ge,Re),Fe=new rf(T,F),Ie=new Md,Le=new zd(De),Be=new al(T,Ae,P,Ne,p,s),ze=new qd(T,Ne,Oe),Ke=new af(N,ke,Oe,P),He=new sl(N,De,ke),Ue=new Al(N,De,ke),ke.programs=Pe.programs,T.capabilities=Oe,T.extensions=De,T.properties=F,T.renderLists=Ie,T.shadowMap=ze,T.state=P,T.info=ke}m!==1009&&(w=new Fl(m,t.width,t.height,o,r,i));let Je=new ef(T,N);this.xr=Je,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=De.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=De.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(e){e!==void 0&&(ue=e,this.setSize(ce,le,!1))},this.getSize=function(e){return e.set(ce,le)},this.setSize=function(e,n,r=!0){Je.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,le=n,t.width=Math.floor(e*ue),t.height=Math.floor(n*ue),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*ue,le*ue).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,le=n,ue=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),P.viewport(re.copy(pe).multiplyScalar(Te()).round())},this.getScissor=function(e){return e.copy(me)},this.setScissor=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),P.scissor(ie.copy(me).multiplyScalar(Te()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(e){P.setScissorTest(he=e)},this.setOpaqueSort=function(e){de=e},this.setTransparentSort=function(e){fe=e},this.getClearColor=function(e){return e.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Be.getClearColor(),r=Be.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,N.clearBufferuiv(N.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,N.clearBufferiv(N.COLOR,0,v))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ye,!1),t.removeEventListener(`webglcontextrestored`,Xe,!1),t.removeEventListener(`webglcontextcreationerror`,Ze,!1),Be.dispose(),Ie.dispose(),Le.dispose(),I.dispose(),F.dispose(),Ae.dispose(),Ne.dispose(),Me.dispose(),Ge.dispose(),Ke.dispose(),Pe.dispose(),Je.dispose(),Je.removeEventListener(`sessionstart`,ft),Je.removeEventListener(`sessionend`,pt),mt.stop()};function Ye(e){e.preventDefault(),Dn(`WebGLRenderer: Context Lost.`),E=!0}function Xe(){Dn(`WebGLRenderer: Context Restored.`),E=!1;let e=ke.autoReset,t=ze.enabled,n=ze.autoUpdate,r=ze.needsUpdate,i=ze.type;qe(),ke.autoReset=e,ze.enabled=t,ze.autoUpdate=n,ze.needsUpdate=r,ze.type=i}function Ze(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Qe(e){let t=e.target;t.removeEventListener(`dispose`,Qe),tt(t)}function tt(e){nt(e),F.remove(e)}function nt(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){Pe.releaseProgram(e)}),e.isShaderMaterial&&Pe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ot(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Me.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ge.setup(i,r,s,n,c);let h,g=He;if(c!==null&&(h=je.get(c),g=Ue,g.setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Te()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(De.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?je.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function it(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ve===!0&&Re.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Le.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ye=this.localClippingEnabled,ve=Re.init(this.clippingPlanes,ye),ve===!0&&Re.setGlobalState(this.clippingPlanes,t),D!==null&&ze.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];it(o,n,t,e),r.add(o)}else it(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}De.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ot=null;function dt(e){ot&&ot(e)}function ft(){mt.stop()}function pt(){mt.start()}let mt=new $c;mt.setAnimationLoop(dt),typeof self<`u`&&mt.setContext(self),this.setAnimationLoop=function(e){ot=e,Je.setAnimationLoop(e),e===null?mt.stop():mt.start()},Je.addEventListener(`sessionstart`,ft),Je.addEventListener(`sessionend`,pt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Je.enabled===!0&&Je.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Je.enabled===!0&&Je.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Je.cameraAutoUpdate===!0&&Je.updateCamera(t),t=Je.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Le.get(e,C.length),x.init(t),x.state.textureUnits=I.getTextureUnits(),C.push(x),be.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?_e.setFromArrayCamera(t):ge.setFromProjectionMatrix(be,xn,t.reversedDepth),ye=this.localClippingEnabled,ve=Re.init(this.clippingPlanes,ye),b=Ie.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Je.enabled===!0&&Je.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&ht(e,t,-1/0,T.sortObjects)}ht(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(de,fe),we=Je.enabled===!1||Je.isPresenting===!1||Je.hasDepthSensing()===!1,we&&Be.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ve===!0&&Re.beginShadows();let i=x.state.shadowsArray;if(ze.render(i,e,t),ve===!0&&Re.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_t(n,r,e,i[t]);we&&Be.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gt(b,e,n,n.viewport)}}else r.length>0&&_t(n,r,e,t),we&&Be.render(e),gt(b,e,t)}M!==null&&ee===0&&(I.updateMultisampleRenderTarget(M),I.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ge.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],I.setTextureUnits(x.state.textureUnits),ve===!0&&Re.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function ht(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(be);let i=Ne.update(e),a=e.material;a.visible&&b.push(e,i,a,n,Se.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?_e:ge;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ne.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Se.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(be)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,Se.z,s,t)}}else a.visible&&b.push(e,i,a,n,Se.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ht(i[e],t,n,r)}function gt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ve===!0&&Re.setGlobalState(T.clippingPlanes,n),r&&P.viewport(re.copy(r)),i.length>0&&vt(i,t,n),a.length>0&&vt(a,t,n),o.length>0&&vt(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function _t(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=De.has(`EXT_color_buffer_half_float`)||De.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Dr(1,1,{generateMipmaps:!0,type:e?st:et,minFilter:$e,samples:Math.max(4,Oe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mr.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),se=T.getClearAlpha(),se<1&&T.setClearColor(0xffffff,.5),T.clear(),we&&Be.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ve===!0&&Re.setGlobalState(T.clippingPlanes,r),vt(e,n,r),I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a),De.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(I.updateMultisampleRenderTarget(a),I.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function vt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bt(o,t,n,s,l,c)}}function bt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function Ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wt(e,t,n){t.isScene!==!0&&(t=Ce);let r=F.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Pe.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Pe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ae.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Qe),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Dt(e,s),d}else s.uniforms=Pe.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Pe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Re.uniform),Dt(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ct(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tt(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Wu.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Dt(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ot(e,t,n,r,i){t.isScene!==!0&&(t=Ce),I.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:mr.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ae.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),b=x.state.lights;if(ve===!0&&(ye===!0||e!==ne)){let t=e===ne&&r.id===te;Re.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Re.numPlanes||v.numIntersection!==Re.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ct(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?Tt(r,t,i,s,h):wt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(P.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(N,`projectionMatrix`,e.projectionMatrix),A.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(N,xe.setFromMatrixPosition(e.matrixWorld)),Oe.logarithmicDepthBuffer&&A.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(N,`sunShadowMap`,b.state.sunShadowMap,I),b.state.directionalShadowMap.length>0&&A.setValue(N,`directionalShadowMap`,b.state.directionalShadowMap,I),b.state.spotShadowMap.length>0&&A.setValue(N,`spotShadowMap`,b.state.spotShadowMap,I),b.state.pointShadowMap.length>0&&A.setValue(N,`pointShadowMap`,b.state.pointShadowMap,I)),i.isSkinnedMesh){A.setOptional(N,i,`bindMatrix`),A.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(N,`boneTexture`,e.boneTexture,I))}i.isBatchedMesh&&(A.setOptional(N,i,`batchingTexture`),A.setValue(N,`batchingTexture`,i._matricesTexture,I),A.setOptional(N,i,`batchingIdTexture`),A.setValue(N,`batchingIdTexture`,i._indirectTexture,I),A.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(N,`batchingColorTexture`,i._colorsTexture,I));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Ve.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=cf()),O){if(A.setValue(N,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&kt(j,k),a&&r.fog===!0&&Fe.refreshFogUniforms(j,a),Fe.refreshMaterialUniforms(j,r,ue,le,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Wu.upload(N,Et(v),j,I)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Wu.upload(N,Et(v),j,I),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(N,`center`,i.center),A.setValue(N,`modelViewMatrix`,i.modelViewMatrix),A.setValue(N,`normalMatrix`,i.normalMatrix),A.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ke.update(n,w),Ke.bind(n,w)}}return w}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,P.viewport(re),P.scissor(ie),P.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)I.setupRenderTarget(e);else if(o.__hasExternalTextures)I.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);I.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&I.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(pe).multiplyScalar(ue).floor(),ie.copy(me).multiplyScalar(ue).floor(),ae=he;if(n!==0&&(r=O),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(re),P.scissor(ie),P.setScissorTest(ae),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}te=-1};function jt(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Oe.textureFormatReadable(e.format),t.__typeReadable=Oe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=jt(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,We.convert(c),We.convert(l),a)}finally{let e=M===null?null:F.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let d=jt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,We.convert(l),We.convert(u),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let p=M===null?null:F.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,p);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await An(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,f),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(f),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;I.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=We.convert(t.format),_=We.convert(t.type),v;t.isData3DTexture?(I.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(I.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(I.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,k),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&I.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?I.setTextureCube(e,0):e.isData3DTexture?I.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?I.setTexture2DArray(e,0):I.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,P.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mr._getDrawingBufferColorSpace(e),t.unpackColorSpace=mr._getUnpackColorSpace()}},uf=new B;function df(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;uf.copy(t),uf[r]=0,uf.normalize();let l=.5*o/(o+s),u=1-uf.angleTo(e)/c;return Math.sign(uf[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ff=class e extends po{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new B,c=new B,l=new B(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new B,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=df(m,c,`z`,`y`,i,n),f[a+1]=1-df(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-df(m,c,`z`,`y`,i,n),f[a+1]=1-df(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-df(m,c,`x`,`z`,i,e),f[a+1]=df(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-df(m,c,`x`,`z`,i,e),f[a+1]=1-df(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-df(m,c,`x`,`y`,i,e),f[a+1]=1-df(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=df(m,c,`x`,`y`,i,e),f[a+1]=1-df(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function pf(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.arcTo(t+r,n,t+r,n+i,a),e.arcTo(t+r,n+i,t,n+i,a),e.arcTo(t,n+i,t,n,a),e.arcTo(t,n,t+r,n,a),e.closePath()}function mf(e){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#f3f6fb`,n.fillRect(0,0,128,128),n.strokeStyle=`#c9d3e2`,n.lineWidth=8,n.strokeRect(4,4,120,120);let r={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};n.fillStyle=`#141820`;for(let[t,i]of r[e])n.beginPath(),n.arc(64+t*32,64+i*32,11,0,Math.PI*2),n.fill();let i=new co(t);return i.colorSpace=mn,i}function hf(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);if(n.fillStyle=`#16120f`,n.strokeStyle=`#16120f`,n.lineCap=`round`,e===`cool`)pf(n,40,92,78,40,14),n.fill(),pf(n,138,92,78,40,14),n.fill(),n.fillRect(110,100,36,10),n.fillStyle=`rgba(255,255,255,0.35)`,n.fillRect(56,100,16,8),n.fillRect(154,100,16,8),n.lineWidth=9,n.beginPath(),n.moveTo(98,176),n.quadraticCurveTo(128,196,166,170),n.stroke();else{for(let e of[92,164])n.beginPath(),n.ellipse(e,110,12,20,0,0,Math.PI*2),n.fill();n.lineWidth=10,n.beginPath(),e===`grin`?(n.moveTo(78,160),n.quadraticCurveTo(128,220,178,160),n.closePath(),n.fill(),n.fillStyle=`#fff`,n.fillRect(96,164,64,12)):(n.arc(128,140,50,.22*Math.PI,.78*Math.PI),n.stroke())}let r=new co(t);return r.colorSpace=mn,r}function gf(e){let t=document.createElement(`canvas`);t.width=512,t.height=256;let n=t.getContext(`2d`),r=e*9301+49297,i=()=>(r=(r*9301+49297)%233280)/233280;for(let e=0;e<26;e++){let e=90+i()*330,t=150-Math.sin((e-90)/330*Math.PI)*(40+i()*50)+i()*30,r=30+i()*55,a=n.createRadialGradient(e,t,0,e,t,r);a.addColorStop(0,`rgba(255,255,255,0.95)`),a.addColorStop(.6,`rgba(255,255,255,0.75)`),a.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=a,n.beginPath(),n.arc(e,t,r,0,Math.PI*2),n.fill()}let a=n.createLinearGradient(0,120,0,220);a.addColorStop(0,`rgba(200,225,250,0)`),a.addColorStop(1,`rgba(170,205,240,0.55)`),n.globalCompositeOperation=`source-atop`,n.fillStyle=a,n.fillRect(0,0,512,256);let o=new co(t);return o.colorSpace=mn,o}function _f(){let e=document.createElement(`canvas`);e.width=4,e.height=512;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,512);n.addColorStop(0,`#1f7fe6`),n.addColorStop(.45,`#4aa6f5`),n.addColorStop(.72,`#a9dcff`),n.addColorStop(.78,`#d8f0ff`),n.addColorStop(.8,`#5c9de6`),n.addColorStop(1,`#2f6fc9`),t.fillStyle=n,t.fillRect(0,0,4,512);let r=new co(e);return r.colorSpace=mn,r}var vf=.72,yf=new Map;function bf(e,t=.62){let n=e+t,r=yf.get(n);return r||(r=new Js({color:e,roughness:t,metalness:0}),yf.set(n,r)),r}var xf=new Map;function Sf(e,t,n,r){let i=`${e},${t},${n},${r}`,a=xf.get(i);return a||(a=new ff(e*vf,t*vf,n*vf,3,r*vf),xf.set(i,a)),a}var Cf=new Map;function wf(e){let t=Cf.get(e);return t||(t=new Js({map:hf(e),transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2}),Cf.set(e,t)),t}var Tf=class{constructor(e){this.root=new ii,this.body=new ii,this.lArm=new ii,this.rArm=new ii,this.lLeg=new ii,this.rLeg=new ii,this.head=new ii,this.t=Math.random()*10,this.emoteT=0,this.emoteKind=null,this.root.add(this.body);let t=new Xa(new mo(1.25*vf,24),new Ra({color:665680,transparent:!0,opacity:.28,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.01,t.scale.set(1.4,.8,1),this.root.add(t),e&&this.setOutfit(e)}setOutfit(e){let t=this.body;t.clear(),this.lArm.clear(),this.rArm.clear(),this.lLeg.clear(),this.rLeg.clear(),this.head.clear();let n=(e,t,n,r,i=.06)=>new Xa(Sf(e,t,n,i),r),r=bf(e.skin,.55);for(let[r,i]of[[this.lLeg,-.5],[this.rLeg,.5]]){r.position.set(i*vf,2*vf,0);let a=n(1,2,1,bf(e.pants));a.position.y=-1*vf;let o=n(1.02,.35,1.06,bf(e.shoes??`#2b2b33`),.08);o.position.set(0,-1.825*vf,.02*vf),r.add(a,o),t.add(r)}let i=n(2,2,1,bf(e.shirt));if(i.position.set(0,3*vf,0),t.add(i),e.shirtDetail){let r=n(1.1,.9,.05,bf(e.shirtDetail,.5),.02);r.position.set(0,3.15*vf,.51*vf),t.add(r)}for(let[i,a]of[[this.lArm,-1.5],[this.rArm,1.5]]){i.position.set(a*vf,3.85*vf,0);let o=n(1,1,1,bf(e.sleeves??e.shirt));o.position.y=-.4*vf;let s=n(.98,1.1,.98,e.sleeves&&e.sleeves!==e.skin?bf(e.sleeves):r);s.position.y=-1.4*vf,i.add(o,s),t.add(i)}this.head.position.set(0,4.62*vf,0),this.head.add(n(1.25,1.22,1.22,r,.3));let a=new Xa(new Fs(1.2*vf,1.2*vf),wf(e.face));if(a.position.z=.615*vf,this.head.add(a),e.hair&&e.hairStyle!==`none`){let t=bf(e.hair,.8),r=(e,t,n,r,i=0)=>{e.position.set(t*vf,n*vf,r*vf),e.rotation.z=i,this.head.add(e)};switch(e.hairStyle){case`cap`:r(n(1.32,.5,1.3,t,.2),0,.5,-.02),r(n(1.2,.12,.7,t,.05),0,.32,.8);break;case`spiky`:r(n(1.34,.42,1.3,t,.15),0,.5,-.03);for(let e=0;e<5;e++)r(new Xa(new go(.28*vf,.6*vf,4),t),-.48+e*.24,.85,-.1+e%2*.15,(e-2)*-.25);break;case`long`:r(n(1.36,.45,1.34,t,.2),0,.48,-.03),r(n(1.4,1.7,.4,t,.15),0,-.25,-.5),r(n(.3,1.2,1.1,t,.1),-.66,-.05,-.05),r(n(.3,1.2,1.1,t,.1),.66,-.05,-.05);break;case`bun`:r(n(1.34,.42,1.3,t,.18),0,.5,-.03),r(n(.7,.6,.7,t,.3),0,.95,-.25);break;default:r(n(1.34,.45,1.32,t,.2),0,.48,-.03),r(n(1.34,.9,.35,t,.15),0,.1,-.52),r(n(1.1,.22,.2,t,.08),.08,.33,.62,-.12)}}t.add(this.head)}emote(e){this.emoteKind=e,this.emoteT=e===`dance`?3:1.8}update(e,t=0){this.t+=e;let n=this.t,r=-.05-Math.sin(n*1.6)*.03,i=.05+Math.sin(n*1.6)*.03,a=Math.sin(n*1.1)*.05,o=-Math.sin(n*1.1)*.05,s=0,c=0,l=0,u=0,d=0;if(t>0&&(r-=t*2.6,i+=t*2.6,s=Math.abs(Math.sin(n*9))*.25*t),this.emoteT>0)switch(this.emoteT-=e,this.emoteKind){case`wave`:i=2.6+Math.sin(n*12)*.35;break;case`cheer`:r=-2.7,i=2.7,s=Math.abs(Math.sin(n*9))*.3;break;case`sad`:l=.45,r=.1,i=-.1,a=.2,o=.2;break;case`dance`:c=Math.sin(n*6)*.5,r=-1.4+Math.sin(n*12)*.8,i=1.4+Math.sin(n*12+1)*.8,s=Math.abs(Math.sin(n*6))*.2,u=Math.sin(n*12)*.4,d=-u}this.lArm.rotation.set(a,0,r),this.rArm.rotation.set(o,0,i),this.lLeg.rotation.x=u,this.rLeg.rotation.x=d,this.body.position.y=s,this.body.rotation.y=c,this.head.rotation.set(l,Math.sin(n*.7)*.18,0)}},Ef={skin:`#f2c79b`,shirt:`#2f6fe0`,pants:`#1d2a44`,hair:`#5a3418`,hairStyle:`short`,face:`smile`,shirtDetail:`#ffd23a`,shoes:`#f1f1f1`},Df=[`#f2c79b`,`#a86f45`,`#c98f5e`,`#8d5a3b`,`#f7d6b8`,`#e8b48a`],Of=[`#e8323a`,`#2f6fe0`,`#2bb24c`,`#ffcf2a`,`#8a2be8`,`#ff7a1a`,`#1fb5c4`,`#2a2a33`,`#f4f4f4`,`#ff5aa8`],kf=[`#1d2a44`,`#3a3a46`,`#2b4f8a`,`#5a3a22`,`#1a1a1f`,`#4a5a2a`],Af=[`#5a3418`,`#121216`,`#d9a441`,`#8a3a1a`,`#f0e2c0`,`#2b1a10`],jf=[`short`,`spiky`,`cap`,`long`,`bun`,`none`,`short`,`spiky`],Mf=[`smile`,`grin`,`cool`,`smile`];function Nf(e=Math.random){let t=t=>t[Math.floor(e()*t.length)],n=t(Of);return{skin:t(Df),shirt:n,sleeves:e()<.35?n:void 0,pants:t(kf),shoes:e()<.5?`#f1f1f1`:`#2b2b33`,hair:t(Af),hairStyle:t(jf),face:t(Mf),shirtDetail:e()<.5?t(Of):void 0}}var Pf=[`hoverboard`,`cloud`,`shark`,`rocket`,`ufo`,`dragon`],Ff={hoverboard:{name:`Hoverboard`,price:800,currency:`coins`,color:`#1fb5c4`},cloud:{name:`Cloud`,price:1500,currency:`coins`,color:`#ffffff`},shark:{name:`Shark`,price:120,currency:`gems`,color:`#3a7bd5`},rocket:{name:`Rocket`,price:180,currency:`gems`,color:`#e8323a`},ufo:{name:`UFO`,price:260,currency:`gems`,color:`#8be04a`},dragon:{name:`Fire Dragon`,price:400,currency:`gems`,color:`#ff5a1f`}},If=(e,t={})=>new Js({color:e,roughness:.5,...t}),Lf=e=>new Ra({color:e}),Rf=e=>new qo(e.map(([e,t])=>new z(e,t))),zf=(e,t,n=.02)=>{let r=new js(e,{depth:t,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:2,curveSegments:12});return r.translate(0,0,-t/2),r},Bf=zf(Rf([[0,.3],[.2,.3],[.4,0],[.2,-.3],[0,-.3],[.2,0]]),.03),Vf=zf(Rf([[.06,.42],[-.2,-.04],[-.02,-.04],[-.1,-.46],[.2,.06],[.03,.06],[.18,.42]]),.06),Hf=(()=>{let e=new qo;return e.moveTo(-.34,-.05),e.quadraticCurveTo(-.3,.4,-.44,.72),e.quadraticCurveTo(.12,.55,.34,-.05),e.closePath(),zf(e,.07,.035)})(),Uf=(()=>{let e=new qo;return e.moveTo(.42,0),e.quadraticCurveTo(.5,.9,-.1,1.5),e.quadraticCurveTo(-.28,1.12,-.5,1.16),e.quadraticCurveTo(-.42,.78,-.72,.68),e.quadraticCurveTo(-.5,.36,-.6,0),e.closePath(),zf(e,.03,.02)})(),Wf=[];function Gf(e=!1){let t=Wf[+e];if(t)return t;let n=document.createElement(`canvas`);n.width=4,n.height=64;let r=n.getContext(`2d`),i=e?r.createLinearGradient(0,64,0,0):r.createLinearGradient(0,0,0,64);return i.addColorStop(0,`#000`),i.addColorStop(.45,`#555`),i.addColorStop(.9,`#fff`),i.addColorStop(1,`#fff`),r.fillStyle=i,r.fillRect(0,0,4,64),Wf[+e]=new co(n)}function Kf(e){let t=new ii,n=new ii;t.add(n);let r=.5,i=Math.random()*6,a=[],o=[],s=(e,t,r=0,i=0,a=0,o=0,s=0,c=0)=>{let l=new Xa(e,t);return l.position.set(r,i,a),l.rotation.set(o,s,c),n.add(l),l},c=(e,t,n,r,i,a,c=0,l=0,u=.95,d=!1)=>{let f=s(new go(e,t,22,1,!0),new Ra({color:n,alphaMap:Gf(d),transparent:!0,opacity:u,depthWrite:!1,side:d?0:2}),r,i,a,c,0,l);return f.userData.flame=!0,o.push(f),f};switch(e){case`hoverboard`:{let e=If(`#1b2640`,{metalness:.6,roughness:.3});s(new ff(2.7,.2,1.1,4,.1),If(`#12c8d8`,{metalness:.25,roughness:.25}),0,.45),s(new ff(2.3,.1,.86,3,.05),e,0,.53);for(let e of[-.62,0,.62])s(Bf,If(`#ffd21a`,{emissive:new H(`#ff9a00`),emissiveIntensity:.5}),e-.1,.585,0,-Math.PI/2);s(new ff(2.76,.07,1.16,3,.03),Lf(`#3dfff2`),0,.36);for(let t of[-.85,.85])s(new ho(.34,.24,.24,22),e,t,.24),s(new Ls(.26,.05,10,26),Lf(`#3dfff2`),t,.13,0,Math.PI/2),c(.3,.95,`#14d8ff`,t,-.32,0,Math.PI);r=.58;break}case`cloud`:{let e=If(`#ffffff`,{roughness:.85,emissive:new H(`#5aa8ff`),emissiveIntensity:.16});for(let[t,n,r,i]of[[0,.38,.05,.68],[-.68,.3,.12,.5],[.7,.32,.05,.54],[.28,.62,-.2,.5],[-.35,.58,.15,.45],[-1.12,.2,.05,.32],[1.18,.22,.02,.34],[.35,.2,.5,.36],[-.3,.16,.5,.34]])s(new Is(i,24,18),e,t,n,r);for(let[e,t]of[[-.45,.9],[.5,.7]]){let n=s(Vf,Lf(`#ffd21a`),e,-.38,.2);n.scale.setScalar(t),o.push(n)}r=.85;break}case`shark`:{let e=If(`#1f6fe8`,{roughness:.28}),t=If(`#ffffff`,{roughness:.35}),i=If(`#ffffff`,{roughness:.2});s(new Is(.6,32,22),e,0,.5).scale.set(2.3,.72,.92),s(new Is(.58,32,20),t,.06,.4,.02).scale.set(2.15,.56,.9),s(Hf,e,-.4,.82,-.3).scale.set(1,1.05,1);for(let t of[1,-1])s(Hf,e,.1,.36,t*.46,t*1.9).scale.set(.8,.85,1);let o=new ii;o.position.set(-1.3,.55,0);for(let t of[1,-1]){let n=new Xa(Hf,e);n.position.set(-.12,0,0),n.rotation.z=t>0?.45:Math.PI-.95,n.scale.set(.75,t>0?1.05:.8,1),o.add(n)}n.add(o),a.push(o);for(let e of[1,-1]){s(new Is(.13,18,14),i,1,.66,e*.36),s(new Is(.075,14,10),If(`#0a0f1e`,{roughness:.1}),1.07,.67,e*.45),s(new po(.28,.05,.05),If(`#0d3a8a`),1,.8,e*.4,0,0,-.35);for(let t=0;t<3;t++)s(new po(.035,.2,.03),If(`#0d3a8a`),.5-t*.12,.52,e*.53,0,0,.2)}s(new Is(.3,22,14),If(`#a80a2a`,{roughness:.6}),1.06,.33,0).scale.set(1,.5,1.25);for(let e=0;e<7;e++){let t=-1.1+e*.37;s(new go(.05,.13,4),i,1.06+Math.cos(t)*.29,.39,Math.sin(t)*.37,Math.PI)}r=.85;break}case`rocket`:{let e=If(`#ffffff`,{roughness:.22,metalness:.1}),t=If(`#f01828`,{roughness:.25}),n=If(`#8fa0c0`,{metalness:.8,roughness:.25}),i=[[0,1],[.16,.92],[.31,.7],[.41,.38],[.46,0],[.47,-.5],[.43,-1],[.34,-1.3]].map(([e,t])=>new z(e,t)).reverse();s(new Ps(i,36),e,.35,.5,0,0,0,-Math.PI/2),s(new Ps(i.slice(-4).map(e=>new z(e.x*1.03,e.y*1.02)),36),t,.35,.5,0,0,0,-Math.PI/2);for(let e of[.15,-.72])s(new ho(.485,.485,.12,36),t,e,.5,0,0,0,Math.PI/2);s(new ho(.4,.28,.26,28),n,-1.02,.5,0,0,0,Math.PI/2);for(let e of[.5,2.6,4.71]){let n=s(Hf,t,-.78,.5+Math.sin(e)*.42,Math.cos(e)*.42);n.rotation.set(Math.PI/2-e,0,0),n.scale.set(1.05,.95,1.4)}for(let e of[.42,-.05,-.45])s(new Ls(.15,.045,12,28),n,e,.56,.44),s(new Is(.14,18,14),If(`#14b8ff`,{roughness:.05,emissive:new H(`#0090ff`),emissiveIntensity:.5}),e,.56,.4).scale.z=.5;c(.34,1.35,`#ff7a0a`,-1.78,.5,0,0,Math.PI/2),c(.2,.85,`#fff07a`,-1.52,.5,0,0,Math.PI/2),r=.95;break}case`ufo`:{let e=If(`#a8b8d8`,{metalness:.75,roughness:.22}),t=If(`#2a3a63`,{metalness:.6,roughness:.3});s(new Ps([[0,.2],[.55,.2],[.72,.15],[1.18,.03],[1.3,-.03],[1.18,-.1],[.7,-.22],[.42,-.3],[0,-.3]].map(([e,t])=>new z(e,t)).reverse(),48),e,0,.5),s(new ho(.74,.82,.07,44),t,0,.66),s(new Ls(1.26,.055,12,60),Lf(`#6dff2a`),0,.47,0,Math.PI/2),s(new Ls(.44,.06,12,40),Lf(`#6dff2a`),0,.2,0,Math.PI/2),s(new Is(.72,36,20,0,Math.PI*2,0,Math.PI*.5),new Js({color:`#5affc8`,transparent:!0,opacity:.3,roughness:.05,metalness:.1,depthWrite:!1,side:2}),0,.68).scale.y=.95;for(let e=0;e<10;e++)s(new Is(.085,14,10),Lf(e%2?`#6dff2a`:`#ffd21a`),+Math.cos(e/10*6.283),.585,+Math.sin(e/10*6.283));c(.8,1.25,`#4dff1a`,0,-.36,0,0,0,.8,!0),r=.72;break}case`dragon`:{let e=If(`#f0281a`,{roughness:.32}),t=If(`#ffc21a`,{metalness:.4,roughness:.25,emissive:new H(`#ff8a00`),emissiveIntensity:.25}),i=If(`#ff8a1a`,{side:2,roughness:.4,emissive:new H(`#ff3a00`),emissiveIntensity:.25});s(new Is(.6,30,20),e,0,.55).scale.set(1.7,.74,.92),s(new Is(.56,28,16),t,.05,.46,0).scale.set(1.5,.64,.86);for(let t=0;t<4;t++)s(new Is(.36-t*.03,20,14),e,.72+t*.17,.66+t*.13,0);s(new ff(.62,.5,.58,4,.18),e,1.34,1.1),s(new ff(.5,.24,.44,4,.1),e,1.72,1.1),s(new ff(.44,.13,.38,3,.05),e,1.68,.88,0,0,0,-.18);for(let t=0;t<6;t++)s(new Is(.31-t*.04,18,12),e,-.85-t*.2,.56+Math.sin(t*.75)*.14,Math.sin(t*.8)*.14);s(new go(.17,.42,4),t,-2.06,.5,-.1,0,0,Math.PI/2+.2);for(let e=0;e<6;e++)s(new go(.09,.26,4),t,.95-e*.33,1.02-Math.max(0,e-1)*.03+(e===0?.14:0),0);for(let e of[-1,1]){s(new go(.09,.46,10),t,1.14,1.46,e*.17,0,0,.55),s(new Is(.1,16,12),Lf(`#fff02a`),1.5,1.22,e*.25),s(new Is(.045,10,8),If(`#14060a`),1.57,1.22,e*.31);for(let t=0;t<3;t++)s(new go(.035,.1,5),If(`#ffffff`),1.62+t*.12,.98,e*.16,Math.PI);let r=new Xa(Uf,i);r.rotation.x=e*1.2,r.position.set(0,.8,e*.42),r.scale.z=e,a.push(r),n.add(r)}c(.22,.95,`#ff6a0a`,2.42,1,0,0,-Math.PI/2),c(.12,.6,`#fff07a`,2.25,1,0,0,-Math.PI/2),r=.95;break}}n.traverse(e=>{e.castShadow=!1});let l=e===`dragon`?1.08:e===`rocket`?1.2:1.35;return t.scale.setScalar(l),r*=l,{root:t,standY:r,update(r){i+=r,n.position.y=Math.sin(i*2.2)*.12;for(let e of o)e.scale.setScalar(.85+Math.sin(i*18)*.15);e===`ufo`&&(n.rotation.y+=r*.6),e===`shark`&&(a[0].rotation.y=Math.sin(i*6)*.4),e===`dragon`&&a.forEach((e,t)=>e.rotation.x=(t?-1:1)*(1.2+Math.sin(i*7)*.35)),t.userData.bob=n.position.y*l}}}var qf=Math.PI*2,Jf=(e,t)=>Math.atan2(t.y-e.y,t.x-e.x);function Yf(e,t,n,r,i=r){let a=`__t_`+t;return e.st[a]=(e.st[a]??r-i)+n,e.st[a]>=r&&(e.st[a]-=r,!0)}var Xf=(e,t,n)=>e.ents.filter(e=>e.owner===t&&e.kind===n&&!e.dead),Zf=(e,t)=>e.nearestEnemy(t.x,t.y,t.side),Qf=(e,t=1.2)=>(e.rand()*2-1)*(5-t);function $f(e,t,n,r,i,a,o,s,c=.35){let l=e.spawn({kind:n,owner:t,r:c,life:1e9,angle:i});return l.tick=(e,n,i)=>{t.dead?n.dead=!0:(n.angle+=s()*i,n.x=t.x+Math.cos(n.angle)*r,n.y=t.y+Math.sin(n.angle)*r,e.touchEnemies(n,n.r,o,n=>{e.damage(n,a,t),e.knock(n,t.x,t.y,3)}))},l}var ep={shackles:{bumpBase(){return 4},tick(e,t,n){if(!Yf(t,`shackles`,n,2.1,1))return;let r=Xf(e,t,`trap`);r.length>=3&&(r[0].dead=!0);let i=e.spawn({kind:`trap`,owner:t,x:t.x,y:t.y,r:1,life:14,n:1});i.tick=(e,n)=>{n.n<=0||n.maxLife-n.life<.6||e.touchEnemies(n,n.r*.8,9,r=>{n.n=0,n.life=1.4,r.heldT=1.4,r.x=n.x,r.y=n.y,e.damage(r,4,t),e.events.push({t:`sfx`,id:`grab`});let i=e.spawn({kind:`chain`,owner:t,x:n.x,y:n.y,r:1.1,life:1.4});i.tick=(e,n)=>{r.dead||(n.x=r.x,n.y=r.y),e.touchEnemies(n,.2,.3,n=>e.damage(n,1,t))}})}}},beam:{tick(e,t,n){let r=t.st;if(r.beamT=(r.beamT??0)+n,r.beamT<3){t.glow=r.beamT/3;return}if(t.glow=1,!Zf(e,t))return;r.beamT=-1.6;let i=e.spawn({kind:`beam`,owner:t,life:1.6,r:.3});i.tick=(e,n)=>{let r=e.nearestEnemy(t.x,t.y,t.side);!r||t.dead?n.dead=!0:(n.ax=t.x,n.ay=t.y,n.bx=r.x,n.by=r.y,n.x=(t.x+r.x)/2,n.y=(t.y+r.y)/2,e.touchSegment(n,.3,.13,n=>e.damage(n,1,t)))},e.events.push({t:`sfx`,id:`laser`})}},chess:{tick(e,t,n){let r=t.st;if(r.chessT=(r.chessT??0)+n,r.phase===`dash`){if(Math.hypot(t.x,t.y)<.35||r.chessT>1.2){t.x=0,t.y=0,r.phase=`strike`,r.chessT=0,t.heldT=1.1;let n=Math.floor(e.rand()*3);e.spawn({kind:`chessBoard`,owner:t,x:0,y:0,life:1.4,n});let i=[];n!==1&&i.push([0,0],[Math.PI/2,0]),n!==0&&i.push([Math.PI/4,0],[-Math.PI/4,0]);for(let[n]of i){let r=7.5,i=e.spawn({kind:`chessStrike`,owner:t,x:0,y:0,life:.9,angle:n,ax:-Math.cos(n)*r,ay:-Math.sin(n)*r,bx:Math.cos(n)*r,by:Math.sin(n)*r});i.tick=(e,n)=>{n.maxLife-n.life>.35&&e.touchSegment(n,.45,9,n=>e.damage(n,9,t))}}e.events.push({t:`sfx`,id:`whoosh`})}else{let e=Math.atan2(-t.y,-t.x);t.vx=Math.cos(e)*rp,t.vy=Math.sin(e)*rp,t.dashT=.1,t.dashMul=2.2}}else if(r.phase===`strike`){if(r.chessT>1.1){r.phase=`roll`,r.chessT=0;let n=e.rand()*qf;t.vx=Math.cos(n)*rp,t.vy=Math.sin(n)*rp}}else r.chessT>3.6&&(r.phase=`dash`,r.chessT=0)}},glass:{onHurt(e,t){if(t.dead||e.time<(t.st.glassCd??0))return;t.st.glassCd=e.time+.7;let n=e.rand()*qf;for(let r=0;r<8;r++){let i=n+r/8*qf;e.shoot(t,`shard`,t.x+Math.cos(i)*3,t.y+Math.sin(i)*3,11,5,{r:.2,life:1.2})}e.events.push({t:`sfx`,id:`glass`})}},harpoon:{tick(e,t,n){if(!Yf(t,`harpoon`,n,3.4,1.4))return;let r=Zf(e,t);r&&e.shoot(t,`harpoon`,r.x,r.y,14,6,{r:.3,life:1.4,onHit:n=>{let r=e.spawn({kind:`harpoon`,owner:t,life:1.1,r:.3,n:1});r.tick=(e,r)=>{n.dead||t.dead?r.dead=!0:(r.x=n.x,r.y=n.y,r.ax=t.x,r.ay=t.y,r.bx=n.x,r.by=n.y,r.angle=Math.atan2(n.y-t.y,n.x-t.x),e.knock(n,n.x+(n.x-t.x),n.y+(n.y-t.y),.9),e.touchEnemies(r,.1,.3,n=>e.damage(n,2,t)))}}})}},hive:{tick(e,t,n){if(!Yf(t,`hive`,n,2,.8)||Xf(e,t,`bee`).length>=5)return;let r=e.rand()*qf;e.events.push({t:`sfx`,id:`bee`});let i=e.spawn({kind:`bee`,owner:t,x:t.x,y:t.y,vx:Math.cos(r)*6,vy:Math.sin(r)*6,r:.22,life:6});i.tick=(e,n,r)=>{let i=e.nearestEnemy(n.x,n.y,n.side);if(i){let e=Math.atan2(i.y-n.y,i.x-n.x),t=Math.atan2(n.vy,n.vx),a=e-t;for(;a>Math.PI;)a-=qf;for(;a<-Math.PI;)a+=qf;t+=Math.max(-4*r,Math.min(4*r,a)),n.vx=Math.cos(t)*6.5,n.vy=Math.sin(t)*6.5}n.x+=n.vx*r,n.y+=n.vy*r,n.x=Math.max(-4.8,Math.min(4.8,n.x)),n.y=Math.max(-4.8,Math.min(4.8,n.y)),n.angle=Math.atan2(n.vy,n.vx),e.touchEnemies(n,n.r,1,r=>{e.damage(r,2,t),e.poison(r,1,3),n.dead=!0})}}},potion:{tick(e,t,n){if(!Yf(t,`potion`,n,2.8,1))return;let r=Zf(e,t);if(!r)return;let i=Math.floor(e.rand()*4),a=r.x+r.vx*.5,o=r.y+r.vy*.5,s=t.x,c=t.y,l=e.spawn({kind:`potionFlask`,owner:t,life:.6,n:i,r:.25});l.tick=(e,n)=>{let r=1-n.life/n.maxLife;if(n.x=s+(a-s)*r,n.y=c+(o-c)*r,n.angle+=.3,n.life<.02){let n=e.spawn({kind:`potionZone`,owner:t,x:Math.max(-4,Math.min(4,a)),y:Math.max(-4,Math.min(4,o)),r:1.4,life:3,n:i,color:[`#5dff3a`,`#ff7a1a`,`#5ad2ff`,`#ff6ad5`][i]});n.tick=(e,n)=>{i===3?!t.dead&&(t.x-n.x)**2+(t.y-n.y)**2<(n.r+t.r)**2&&e.time>(n.cd.get(-1)??0)&&(n.cd.set(-1,e.time+.5),e.heal(t,3)):e.touchEnemies(n,n.r,.5,n=>{i===0&&(e.damage(n,1,t),e.poison(n,1,1)),i===1&&e.damage(n,2,t),i===2&&(n.slowT=.6,e.damage(n,1,t))})}}}}},verity:{init(e,t){t.badge=`Lv1`},onHurt(e,t){t.dead||t.level>=5||e.rand()<.3&&(t.level++,t.dmgMul=1+(t.level-1)*.35,t.badge=`Lv`+t.level,e.events.push({t:`text`,x:t.x,y:t.y,s:`LEVEL UP!`,color:`#ffe24a`}))},bumpBase(e,t){return 3+t.level}},apple:{tick(e,t,n){if(!Yf(t,`apple`,n,1.5,.8))return;let r=Zf(e,t);r&&e.shoot(t,`apple`,r.x,r.y,10,5,{r:.3,life:2,onWall:n=>{let r=e.spawn({kind:`appleGround`,owner:t,x:n.x*.92,y:n.y*.92,r:.32,life:8});return r.tick=(e,n)=>{!t.dead&&(t.x-n.x)**2+(t.y-n.y)**2<(t.r+n.r)**2&&(e.heal(t,8),n.dead=!0)},!0}})}},bomb:{tick(e,t,n){if(!Yf(t,`bomb`,n,2.3,1.2))return;let r=e.spawn({kind:`bomb`,owner:t,x:t.x,y:t.y,r:.38,life:1.9,n:3});r.tick=(e,n)=>{let r=Math.ceil(n.life/(n.maxLife/3));if(r!==n.n&&(n.n=r,e.events.push({t:`sfx`,id:`beep`})),n.life<=.02){e.events.push({t:`boom`,x:n.x,y:n.y,r:2.2,color:`#ff8a2a`}),e.events.push({t:`sfx`,id:`boom`});for(let r of e.enemies(t.side))(r.x-n.x)**2+(r.y-n.y)**2<(2.1+r.r)**2&&(e.damage(r,9,t),e.knock(r,n.x,n.y,9))}}}},cactus:{tick(e,t,n){if(!Yf(t,`cactus`,n,1.6,.8))return;let r=Zf(e,t);r&&e.shoot(t,`cactus`,r.x,r.y,8.5,5,{r:.36,bounces:4,life:4,spread:.5})}},cannon:{onWall(e,t,n,r){if(e.time<(t.st.cannonCd??0))return;t.st.cannonCd=e.time+1.2;let i=e.wallThing(t,`turret`,n,r,.45,12,99,()=>{},3);i.tick=(e,n,r)=>{n.n+=r;let i=e.nearestEnemy(n.x,n.y,n.side);i&&(n.angle=Jf(n,i)),n.n>=2.4&&i&&(n.n=0,e.shoot(t,`cannonball`,i.x,i.y,12,5,{r:.24,life:1.5,from:{x:n.x+Math.cos(n.angle)*.6,y:n.y+Math.sin(n.angle)*.6}}),e.events.push({t:`sfx`,id:`cannon`}))}}},conductor:{onWall(e,t,n,r){let i=t.st.lastWall;if(t.st.lastWall={x:n,y:r},!i||Math.hypot(i.x-n,i.y-r)<3)return;let a=Xf(e,t,`track`);a.length>=3&&(a[0].dead=!0),e.spawn({kind:`track`,owner:t,x:(i.x+n)/2,y:(i.y+r)/2,ax:i.x,ay:i.y,bx:n,by:r,life:10,angle:Math.atan2(r-i.y,n-i.x)})},tick(e,t,n){if(!Yf(t,`train`,n,1.7,1.7))return;let r=Xf(e,t,`track`);if(!r.length)return;let i=r[Math.floor(e.rand()*r.length)],a=e.spawn({kind:`train`,owner:t,x:i.ax,y:i.ay,r:.9,life:.8,angle:i.angle,ax:i.ax,ay:i.ay,bx:i.bx,by:i.by});a.tick=(e,n)=>{let r=1-n.life/n.maxLife;n.x=n.ax+(n.bx-n.ax)*r,n.y=n.ay+(n.by-n.ay)*r,e.touchEnemies(n,n.r,1,r=>{e.damage(r,12,t),e.knock(r,n.x,n.y,10)})},e.events.push({t:`sfx`,id:`whoosh`})}},dice:{tick(e,t,n){if(!Yf(t,`dice`,n,1.5,.8))return;let r=Xf(e,t,`die`);r.length>=5&&(r[0].dead=!0),e.events.push({t:`sfx`,id:`dice`});let i=e.spawn({kind:`die`,owner:t,x:t.x,y:t.y,r:.36,life:5,n:1+Math.floor(e.rand()*6),angle:e.rand()*qf});i.tick=(e,n,r)=>{n.cd.set(-1,(n.cd.get(-1)??0)+r),(n.cd.get(-1)??0)>1&&(n.cd.set(-1,0),n.n=1+Math.floor(e.rand()*6),n.angle=e.rand()*qf),n.maxLife-n.life<.3||e.touchEnemies(n,n.r,9,r=>{e.damage(r,n.n*1.8,t),n.dead=!0})}}},fibonacci:{init(e,t){t.st.fib=[2,3],t.badge=`2`},bumpBase(e,t){let n=t.st.fib,r=n[0];return n.push(Math.min(21,n[n.length-1]+n[n.length-2])),n.shift(),t.badge=String(n[0]),r+2}},icecone:{tick(e,t,n){if(!Yf(t,`icecone`,n,3.2,1.3))return;let r=e.spawn({kind:`coneBomb`,owner:t,x:t.x,y:t.y,r:.36,life:1.2});r.tick=(e,n)=>{if(n.life>.02)return;let r=e.rand()*qf;for(let i=0;i<7;i++){let a=r+i/7*qf;e.shoot(t,`icespike`,n.x+Math.cos(a)*3,n.y+Math.sin(a)*3,10,3,{r:.2,life:1,from:{x:n.x,y:n.y}})}e.events.push({t:`sfx`,id:`crack`})}}},laser:{onWall(e,t,n,r){let i=t.st.lastWall;if(t.st.lastWall={x:n,y:r},!i||Math.hypot(i.x-n,i.y-r)<1.4)return;let a=Xf(e,t,`laser`);a.length>=5&&(a[0].dead=!0);let o=e.spawn({kind:`laser`,owner:t,x:(i.x+n)/2,y:(i.y+r)/2,ax:i.x,ay:i.y,bx:n,by:r,life:5,angle:Math.atan2(r-i.y,n-i.x)});o.tick=(e,n)=>e.touchSegment(n,.12,.6,n=>e.damage(n,2,t)),e.events.push({t:`sfx`,id:`laser`})}},spear:{init(e,t){let n=e.spawn({kind:`spear`,owner:t,life:1e9,r:.3});n.tick=(e,n)=>{if(t.dead){n.dead=!0;return}let r=Math.atan2(t.vy,t.vx);n.angle=r,n.x=t.x+Math.cos(r)*(t.r+.75),n.y=t.y+Math.sin(r)*(t.r+.75),e.touchEnemies(n,n.r,.8,n=>{e.damage(n,9,t),e.knock(n,t.x,t.y,8)})}},tick(e,t,n){Yf(t,`spear`,n,3,2)&&(t.dashT=.5,t.dashMul=2.1,e.events.push({t:`sfx`,id:`whoosh`}))}},wdc:{init(e,t){t.st.wdc=5,t.badge=`5`},tick(e,t,n){Yf(t,`wdc`,n,.9)&&(t.st.wdc=1+Math.floor(e.rand()*9),t.badge=String(t.st.wdc))},bumpBase(e,t){return Math.round(t.st.wdc*2.4)}},acid:{tick(e,t,n){if(!Yf(t,`acid`,n,1.6,.6))return;let r=Xf(e,t,`puddle`);r.length>=5&&(r[0].dead=!0),e.zone(t,`puddle`,t.x,t.y,.95,4.5,.6,n=>{e.damage(n,1,t),e.poison(n,1,2)})}},axe:{init(e,t){$f(e,t,`axe`,t.r+1.05,0,7,.45,()=>3.5+6*(1-t.hp/t.maxHp),.5)}},bigspike:{onWall(e,t,n,r){e.wallThing(t,`spike`,n,r,.6,12,.6,n=>{e.damage(n,5,t)},8)}},blade:{init(e,t){t.st.blades=0,ep.blade.tick(e,t,99)},tick(e,t,n){if(t.st.bladeT=(t.st.bladeT??0)+n,t.st.bladeT<3.2&&t.st.blades>0||(t.st.bladeT=0,t.st.blades>=6))return;t.st.blades++;for(let n of Xf(e,t,`blade`))n.dead=!0;let r=t.st.blades;for(let n=0;n<r;n++)$f(e,t,`blade`,t.r+.55,n/r*qf,3,.4,()=>5.2,.3)}},bow:{tick(e,t,n){if(t.st.bowT=(t.st.bowT??0)+n,t.glow=Math.min(1,t.st.bowT/2),t.st.bowT<2)return;let r=Zf(e,t);r&&(t.st.bowT=0,e.shoot(t,`arrow`,r.x,r.y,16,6,{r:.2,bounces:2,life:2.5}),e.events.push({t:`sfx`,id:`whoosh`}))}},burst:{tick(e,t,n){if(Yf(t,`burst`,n,2.6,1.5)){let n=Zf(e,t);if(n){let e=Jf(t,n);t.vx=Math.cos(e)*rp,t.vy=Math.sin(e)*rp}t.dashT=.55,t.dashMul=2.6,e.events.push({t:`sfx`,id:`whoosh`})}t.glow=+(t.dashT>0)},onBump(e,t){return t.dashT>0?7:0}},cell:{tick(e,t,n){t.mini||(t.r=Math.min(1.2,t.r+n*.025))},bumpBase(){return 6},onDeath(e,t){if(!t.mini){for(let n=0;n<3;n++){let r=e.addUnit(t.side,[`cell`],t.x+Math.cos(n*2.1)*.5,t.y+Math.sin(n*2.1)*.5,22,.5,!0),i=e.rand()*qf;r.vx=Math.cos(i)*rp,r.vy=Math.sin(i)*rp,r.speedMul=1.15}e.events.push({t:`text`,x:t.x,y:t.y,s:`SPLIT!`,color:`#9dff8a`})}}},charge:{tick(e,t){t.glow=Math.min(1,(e.time-t.lastBump)/6)},bumpBase(e,t){return Math.round(2+Math.min(22,(e.time-t.lastBump)*3.5))}},electric:{onBump(e,t,n){return n.freezeT=1.2,e.events.push({t:`sfx`,id:`zap`}),6}},electroking:{onWall(e,t,n,r){if(e.time<(t.st.ekCd??0))return;t.st.ekCd=e.time+.5;let i=Xf(e,t,`node`);i.length>=4&&(i[0].dead=!0),e.spawn({kind:`node`,owner:t,x:n,y:r,r:.3,life:9});for(let n of Xf(e,t,`lightning`))n.dead=!0;let a=Xf(e,t,`node`);for(let n=1;n<a.length;n++){let r=a[n-1],i=a[n],o=e.spawn({kind:`lightning`,owner:t,x:(r.x+i.x)/2,y:(r.y+i.y)/2,ax:r.x,ay:r.y,bx:i.x,by:i.y,life:Math.min(r.life,i.life)});o.tick=(e,n)=>e.touchSegment(n,.15,.55,n=>e.damage(n,2,t))}e.events.push({t:`sfx`,id:`zap`})}},frost:{tick(e,t,n){Yf(t,`frost`,n,.28)&&e.zone(t,`frost`,t.x,t.y,.7,3,.5,n=>{n.slowT=.5,e.damage(n,1,t)})}},hook:{tick(e,t,n){if(!Yf(t,`hook`,n,2.6,1.4))return;let r=Zf(e,t);r&&e.shoot(t,`hook`,r.x,r.y,13,4,{r:.28,life:1.5,onHit:n=>{n.spinT=1.2;for(let r=1;r<=5;r++)e.spawn({kind:`warn`,owner:t,life:r*.22,r:0}).tick=(e,r)=>{r.life<.01&&!n.dead&&e.damage(n,1,t)}}})}},machinegun:{tick(e,t,n){if(!Yf(t,`mg`,n,.25))return;let r=Zf(e,t);r&&e.shoot(t,`bullet`,r.x,r.y,16,1,{r:.14,life:1.2,spread:.12})}},poisonspike:{onWall(e,t,n,r){e.wallThing(t,`poisonSpike`,n,r,.6,12,.8,n=>{e.damage(n,2,t),e.poison(n,1.5,3)},8)}},range:{init(e,t){let n=e.spawn({kind:`ring`,owner:t,life:1e9,r:1.6});n.tick=(e,n)=>{t.dead?n.dead=!0:(n.x=t.x,n.y=t.y,n.r=2+.9*(.5+.5*Math.sin(e.time*2.2)),e.touchEnemies(n,n.r-.3,.3,n=>e.damage(n,2,t)))}}},ray:{onWall(e,t,n,r){if(e.time<(t.st.rayCd??0))return;t.st.rayCd=e.time+1.5;let i=e.wallThing(t,`rayTurret`,n,r,.4,10,99,()=>{},3);i.tick=(e,n,r)=>{n.n+=r;let i=e.nearestEnemy(n.x,n.y,n.side);i&&(n.angle=Jf(n,i)),n.n>=1.5&&i&&(n.n=0,e.shoot(t,`raybolt`,i.x,i.y,18,3,{r:.16,life:1,from:{x:n.x+Math.cos(n.angle)*.6,y:n.y+Math.sin(n.angle)*.6}}))}}},reforge:{onWall(e,t){if(e.time<(t.st.rfCd??0))return;t.st.rfCd=e.time+1;let n=Xf(e,t,`helper`)[0];n?n.n<6&&(n.n++,n.r=.38+n.n*.03):(n=e.spawn({kind:`helper`,owner:t,x:t.x,y:t.y,r:.38,life:1e9,n:1}),n.tick=(e,n,r)=>{if(t.dead){n.dead=!0;return}let i=e.nearestEnemy(n.x,n.y,n.side);if(i){let e=Jf(n,i);n.vx+=Math.cos(e)*14*r,n.vy+=Math.sin(e)*14*r;let t=Math.hypot(n.vx,n.vy);t>5&&(n.vx*=5/t,n.vy*=5/t)}n.x+=n.vx*r,n.y+=n.vy*r,n.x=Math.max(-5+n.r,Math.min(5-n.r,n.x)),n.y=Math.max(-5+n.r,Math.min(5-n.r,n.y)),n.angle+=r*8,e.touchEnemies(n,n.r,.9,r=>{e.damage(r,2+Math.ceil(n.n/2),t),e.knock(r,n.x,n.y,3),n.vx*=-.6,n.vy*=-.6})})}},snake:{tick(e,t,n){let r=t.st;r.path=r.path??[];let i=r.path;if(i.unshift({x:t.x,y:t.y}),i.length>400&&i.pop(),Yf(t,`snake`,n,1.2,1.2)&&Xf(e,t,`tail`).length<10){let n=Xf(e,t,`tail`).length+1,r=e.spawn({kind:`tail`,owner:t,r:.42,life:1e9,n});r.tick=(e,n)=>{if(t.dead){n.dead=!0;return}let r=t.r+.1+n.n*.78,a=0,o=i[0];for(let e=1;e<i.length&&(a+=Math.hypot(i[e].x-i[e-1].x,i[e].y-i[e-1].y),o=i[e],!(a>=r));e++);n.x=o.x,n.y=o.y,e.touchEnemies(n,n.r,.5,r=>{e.damage(r,4,t),e.knock(r,n.x,n.y,7)})}}}},spider:{onWall(e,t,n,r){e.wallThing(t,`web`,n,r,1.1,8,.5,n=>{e.damage(n,3,t),n.slowT=.8},6)}},thief:{tick(e,t,n){t.st.thiefT=(t.st.thiefT??0)+n;let r=Math.max(.35,1.3*(.3+.7*(t.hp/t.maxHp)));if(t.st.thiefT<r)return;t.st.thiefT=0;let i=Zf(e,t);i&&e.shoot(t,`knife`,i.x,i.y,15,3,{r:.2,life:1.4})}},vampire:{onBump(e,t,n){if(t.st.__latchUntil&&e.time<t.st.__latchUntil)return 0;t.st.__latchUntil=e.time+2.5,t.st.__latched=!0;let r=Math.hypot(t.x-n.x,t.y-n.y)||1,i=(t.x-n.x)/r*(t.r+n.r+.06),a=(t.y-n.y)/r*(t.r+n.r+.06),o=e.spawn({kind:`chain`,owner:t,life:1.2,r:.1,n:2});return o.tick=(e,r)=>{if(t.dead||n.dead)r.dead=!0,t.st.__latched=!1;else if(t.x=n.x+i,t.y=n.y+a,r.x=t.x,r.y=t.y,r.cd.set(-1,(r.cd.get(-1)??0)+1/120),(r.cd.get(-1)??0)>=.3&&(r.cd.set(-1,0),e.damage(n,2,t),e.heal(t,2)),r.life<.02){t.st.__latched=!1;let e=Math.atan2(a,i);t.vx=Math.cos(e)*rp,t.vy=Math.sin(e)*rp}},0}},virus:{onBump(e,t,n){return e.poison(n,2,4),0}},zone:{tick(e,t,n){if(!Yf(t,`zone`,n,3.6,1))return;let r=Zf(e,t),i=r&&e.rand()<.6?Math.max(-3,Math.min(3,r.x)):Qf(e,2),a=r&&e.rand()<.6?Math.max(-3,Math.min(3,r.y)):Qf(e,2);e.spawn({kind:`warn`,owner:t,x:i,y:a,r:1.9,life:.6});let o=e.spawn({kind:`zone`,owner:t,x:i,y:a,r:1.9,life:4.6});o.tick=(e,n)=>{n.maxLife-n.life>.6&&e.touchEnemies(n,n.r-.3,.4,n=>e.damage(n,2,t))}}}},tp=ep,np=.85,rp=6.4,ip=1.4,ap=1/120;function op(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var sp=e=>({x:e===0?-2.8:2.8,y:0}),cp=class{constructor(e,t=Math.random()*1e9|0){this.units=[],this.ents=[],this.events=[],this.time=0,this.over=!1,this.winner=-1,this.overtime=!1,this.nextId=1,this.hk=``,this.he=null,this.acc=0,this.bumpCd=new Map,this.rand=op(t),e.forEach((e,t)=>{let n=t,r=sp(n),i=e.balls.length>1?200:100,a=this.addUnit(n,e.balls,r.x,r.y,i,np,!1);a.vx=Math.cos(e.aim)*rp,a.vy=Math.sin(e.aim)*rp});for(let e of[...this.units])for(let t of e.balls)tp[t].init?.(this,e)}addUnit(e,t,n,r,i,a,o){let s={id:this.nextId++,side:e,balls:t,x:n,y:r,vx:rp,vy:0,kx:0,ky:0,r:a,hp:i,maxHp:i,dead:!1,mini:o,speedMul:1,dmgMul:1,level:1,slowT:0,freezeT:0,heldT:0,spinT:0,dashT:0,dashMul:1,poison:[],st:{},badge:``,glow:0,hitFlash:0,lastBump:0};return this.units.push(s),s}spawn(e){let t={id:this.nextId++,side:e.owner.side,x:e.owner.x,y:e.owner.y,vx:0,vy:0,r:.3,life:5,maxLife:0,angle:0,n:0,ax:0,ay:0,bx:0,by:0,color:`#fff`,dead:!1,cd:new Map,...e};return t.maxLife||(t.maxLife=t.life),this.ents.push(t),t}alive(e){return this.units.filter(t=>!t.dead&&(e===void 0||t.side===e))}enemies(e){return this.units.filter(t=>!t.dead&&t.side!==e)}nearestEnemy(e,t,n){let r=null,i=1/0;for(let a of this.units){if(a.dead||a.side===n)continue;let o=(a.x-e)**2+(a.y-t)**2;o<i&&(i=o,r=a)}return r}main(e){return this.units.find(t=>t.side===e&&!t.mini)}damage(e,t,n,r={}){if(e.dead||t<=0||this.over)return;let i=t*(n?n.dmgMul:1)*ip,a=Math.max(1,Math.round(i));e.hp-=i,a>=3&&(e.hitFlash=.08);let o=this.he,s=n?.x??e.x,c=n?.y??e.y;if(o&&(s=o.x,c=o.y,(o.ax||o.ay||o.bx||o.by)&&([s,c]=up(e.x,e.y,o.ax,o.ay,o.bx,o.by))),this.events.push({t:`dmg`,x:e.x,y:e.y,v:a,side:e.side,unit:e,src:n,kind:this.hk,ent:o?.id??0,n:o?.n??0,hx:s,hy:c}),!r.noReact)for(let t of e.balls)tp[t].onHurt?.(this,e,a,n);e.hp<=0&&this.kill(e)}heal(e,t){if(e.dead||t<=0)return;let n=Math.min(Math.round(t),e.maxHp-e.hp);n<=0||(e.hp+=n,this.events.push({t:`heal`,x:e.x,y:e.y,v:n,side:e.side}))}poison(e,t,n){e.poison.push({dps:t,t:n,acc:0})}knock(e,t,n,r){let i=e.x-t,a=e.y-n,o=Math.hypot(i,a)||1;e.kx+=i/o*r,e.ky+=a/o*r}kill(e){if(!e.dead){e.hp=0,e.dead=!0,this.events.push({t:`death`,unit:e}),this.events.push({t:`boom`,x:e.x,y:e.y,r:e.r*2.4,color:`#ffb02e`});for(let t of e.balls)tp[t].onDeath?.(this,e);for(let t of this.ents)t.owner===e&&t.kind!==`trap`&&(t.life=Math.min(t.life,.4))}}touchEnemies(e,t,n,r){for(let i of this.units){if(i.dead||i.side===e.side||(i.x-e.x)**2+(i.y-e.y)**2>(t+i.r)**2)continue;let a=e.cd.get(i.id)??0;this.time<a||(e.cd.set(i.id,this.time+n),this.hk=e.kind,this.he=e,r(i),this.hk=``,this.he=null)}}touchSegment(e,t,n,r){for(let i of this.units){if(i.dead||i.side===e.side||dp(i.x,i.y,e.ax,e.ay,e.bx,e.by)>t+i.r)continue;let a=e.cd.get(i.id)??0;this.time<a||(e.cd.set(i.id,this.time+n),this.hk=e.kind,this.he=e,r(i),this.hk=``,this.he=null)}}shoot(e,t,n,r,i,a,o={}){let s=o.from?.x??e.x,c=o.from?.y??e.y,l=Math.atan2(r-c,n-s)+(o.spread?(this.rand()-.5)*o.spread:0),u=this.spawn({kind:t,owner:e,x:s,y:c,vx:Math.cos(l)*i,vy:Math.sin(l)*i,r:o.r??.22,life:o.life??3,angle:l,n:o.bounces??0});return u.tick=(t,n,r)=>{n.x+=n.vx*r,n.y+=n.vy*r,n.angle=Math.atan2(n.vy,n.vx);let i=5-n.r,s=!1;if(n.x<-i&&(n.x=-i,n.vx=Math.abs(n.vx),s=!0),n.x>i&&(n.x=i,n.vx=-Math.abs(n.vx),s=!0),n.y<-i&&(n.y=-i,n.vy=Math.abs(n.vy),s=!0),n.y>i&&(n.y=i,n.vy=-Math.abs(n.vy),s=!0),s){if(o.onWall&&o.onWall(n)){n.dead=!0;return}if(n.n>0)n.n--;else{n.dead=!0;return}}t.touchEnemies(n,n.r,.5,r=>{t.damage(r,a,e),o.onHit?.(r,n),o.pierce||(n.dead=!0)})},u}zone(e,t,n,r,i,a,o,s,c=`#fff`){let l=this.spawn({kind:t,owner:e,x:n,y:r,r:i,life:a,color:c});return l.tick=(e,t)=>e.touchEnemies(t,t.r,o,e=>s(e,t)),l}wallThing(e,t,n,r,i,a,o,s,c){let l=this.ents.filter(n=>n.kind===t&&n.owner===e&&!n.dead);l.length>=c&&(l[0].dead=!0);let u=this.zone(e,t,n,r,i,a,o,s);return u.angle=Math.atan2(-r,-n),u.angle=Math.abs(n)>=4.99?n>0?Math.PI:0:r>0?-Math.PI/2:Math.PI/2,u}step(e){if(!this.over)for(this.acc+=Math.min(e,.1);this.acc>=ap&&!this.over;)this.acc-=ap,this.tick(ap)}tick(e){this.time+=e,!this.overtime&&this.time>=25&&(this.overtime=!0,this.events.push({t:`overtime`}));let t=this.overtime?1+Math.min(.6,(this.time-25)*.04):1;for(let n of this.units){if(n.dead)continue;for(let t of n.balls)tp[t].tick?.(this,n,e);if(n.dead)continue;if(n.slowT=Math.max(0,n.slowT-e),n.freezeT=Math.max(0,n.freezeT-e),n.heldT=Math.max(0,n.heldT-e),n.dashT=Math.max(0,n.dashT-e),n.hitFlash=Math.max(0,n.hitFlash-e),n.spinT>0){n.spinT-=e;let t=Math.atan2(n.vy,n.vx)+e*11;n.vx=Math.cos(t)*rp,n.vy=Math.sin(t)*rp}for(let t of n.poison)if(t.t-=e,t.acc+=t.dps*e,t.acc>=1){let e=Math.floor(t.acc);t.acc-=e,this.hk=`poison`,this.damage(n,e,null,{noReact:!0}),this.hk=``}if(n.poison=n.poison.filter(e=>e.t>0),this.overtime&&!n.dead&&(n.st.__ot=(n.st.__ot??0)+e*(1+(this.time-25)*.15),n.st.__ot>=1&&(--n.st.__ot,this.hk=`overtime`,this.damage(n,1,null,{noReact:!0}),this.hk=``)),n.dead)continue;let r=n.freezeT>0||n.heldT>0||n.st.__latched?0:n.speedMul*(n.slowT>0?.45:1)*(n.dashT>0?n.dashMul:1)*t;n.x+=(n.vx*r+n.kx)*e,n.y+=(n.vy*r+n.ky)*e;let i=.04**e;n.kx*=i,n.ky*=i;let a=5-n.r,o=0,s=0,c=!1;if(n.x<-a&&(n.x=-a,n.vx=Math.abs(n.vx),n.kx=Math.abs(n.kx)*.5,o=-5,s=n.y,c=!0),n.x>a&&(n.x=a,n.vx=-Math.abs(n.vx),n.kx=-Math.abs(n.kx)*.5,o=5,s=n.y,c=!0),n.y<-a&&(n.y=-a,n.vy=Math.abs(n.vy),n.ky=Math.abs(n.ky)*.5,o=n.x,s=-5,c=!0),n.y>a&&(n.y=a,n.vy=-Math.abs(n.vy),n.ky=-Math.abs(n.ky)*.5,o=n.x,s=5,c=!0),c&&r>0){this.events.push({t:`wall`,x:o,y:s,unit:n});for(let e of n.balls)tp[e].onWall?.(this,n,o,s)}}let n=this.units;for(let e=0;e<n.length;e++){let t=n[e];if(!t.dead)for(let r=e+1;r<n.length;r++){let e=n[r];if(e.dead)continue;let i=e.x-t.x,a=e.y-t.y,o=t.r+e.r,s=i*i+a*a;if(s>=o*o||s===0)continue;let c=Math.sqrt(s),l=i/c,u=a/c,d=o-c;t.x-=l*d/2,t.y-=u*d/2,e.x+=l*d/2,e.y+=u*d/2;let f=(t.vx-e.vx)*l+(t.vy-e.vy)*u;f<=0&&t.side===e.side||(f>0&&(t.vx-=f*l,t.vy-=f*u,e.vx+=f*l,e.vy+=f*u,lp(t),lp(e)),t.side!==e.side&&this.bump(t,e,(t.x+e.x)/2,(t.y+e.y)/2))}}for(let t of this.ents)t.dead||(t.life-=e,t.life<=0?t.dead=!0:t.tick?.(this,t,e));this.ents=this.ents.filter(e=>!e.dead);let r=this.units.some(e=>!e.dead&&e.side===0),i=this.units.some(e=>!e.dead&&e.side===1);r&&i||(this.over=!0,this.winner=r?0:i?1:this.rand()<.5?0:1)}bump(e,t,n,r){let i=e.id<t.id?`${e.id}-${t.id}`:`${t.id}-${e.id}`,a=this.bumpCd;if((a.get(i)??0)>this.time)return;a.set(i,this.time+.25),this.events.push({t:`bump`,x:n,y:r,a:e,b:t});let o=this.bumpDamage(e,t),s=this.bumpDamage(t,e);e.lastBump=t.lastBump=this.time,this.hk=`bump`,o>0&&this.damage(t,o,e),s>0&&this.damage(e,s,t),this.hk=``}bumpDamage(e,t){let n=4;for(let r of e.balls){let i=tp[r].bumpBase?.(this,e,t);i!==void 0&&(n=Math.max(n,i))}let r=0;for(let n of e.balls)r+=tp[n].onBump?.(this,e,t)??0;return n+r}drain(){let e=this.events;return this.events=[],e}};function lp(e){let t=Math.hypot(e.vx,e.vy)||1;e.vx=e.vx/t*rp,e.vy=e.vy/t*rp}function up(e,t,n,r,i,a){let o=i-n,s=a-r,c=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/(o*o+s*s||1)));return[n+o*c,r+s*c]}function dp(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s||1,l=Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c));return Math.hypot(n+o*l-e,r+s*l-t)}var fp=.75,pp=1.15,mp=5+fp,hp=class{constructor(e){this.scene=new fi,this.camera=new Ac(30,1,.5,400),this.arena=new ii,this.field=new ii,this.flyerSlots=[new ii,new ii],this.W=1,this.H=1,this.tmp=new B,this.shake=0,this.zoom={x:0,y:0,t:1},this.ppu=30,this.camBase=new B,this.portrait=!1,this.textBase=14,this.mode=`battle`,this.onLayout=()=>{},this.renderer=new lf({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,2)),this.renderer.outputColorSpace=mn;let t=this.scene;t.background=_f(),t.add(new vc(0xe6f4ff,6128312,1.9));let n=new Nc(0xffffff,2.1);n.position.set(5,12,10),t.add(n);for(let e=0;e<9;e++){let n=new ja(new _a({map:gf(e+3),depthWrite:!1,transparent:!0,opacity:.95})),r=18+e%3*9;n.scale.set(r,r/2,1),n.position.set(-60+e*15+e%2*6,-6+e%4*7,-70-e%3*15),t.add(n)}let r=new Xa(new po(120,1.2,9),new Js({color:`#86aee6`,roughness:.8}));r.position.set(0,-.6,.5);let i=new Xa(new po(120,.18,.25),new Js({color:`#eef5ff`,roughness:.5}));i.position.set(0,-.05,5);let a=new Xa(new po(120,1.6,8.6),new Js({color:`#3f6fb8`,roughness:.9}));a.position.set(0,-2,.4),t.add(r,i,a),this.pedestal=new Xa(new ff(3.2,1,1.4,3,.12),new Js({color:`#5f86c4`,roughness:.6})),t.add(this.pedestal),this.buildArena(),t.add(this.arena),this.arena.add(this.field),this.avatars=[new Tf,new Tf];for(let e=0;e<2;e++)t.add(this.flyerSlots[e]),this.flyerSlots[e].add(this.avatars[e].root)}buildArena(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`),n=t.createRadialGradient(128,128,20,128,128,180);n.addColorStop(0,`#17385a`),n.addColorStop(1,`#0b2440`),t.fillStyle=n,t.fillRect(0,0,256,256);let r=new co(e);r.colorSpace=mn;let i=new Xa(new Fs(10,10),new Js({map:r,roughness:.95}));this.arena.add(i);let a=new Js({color:`#102b4a`,roughness:.7}),o=new Js({color:`#08182c`,roughness:.7}),s=10+fp*2,c=(e,t,n,r)=>{let i=new Xa(new ff(e,t,pp,3,.12),a);i.position.set(n,r,pp/2-.1),this.arena.add(i)};c(s,fp,0,5+fp/2),c(s,fp,0,-5-fp/2),c(fp,10,-5-fp/2,0),c(fp,10,5+fp/2,0);let l=new Js({color:`#27548c`,roughness:.55}),u=.16;for(let[e,t,n,r]of[[10.32,u,0,5.08],[10.32,u,0,-5-u/2],[u,10,-5-u/2,0],[u,10,5.08,0]]){let i=new Xa(new po(e,t,.05),l);i.position.set(n,r,1.0799999999999998),this.arena.add(i)}let d=new Xa(new ff(s+.5,s+.5,.6,3,.2),o);d.position.z=-.35,this.arena.add(d)}setFighter(e,t,n){let r=this.flyerSlots[e];this.avatars[e].setOutfit(t);for(let t of[...r.children])t!==this.avatars[e].root&&r.remove(t);let i=n?Kf(n):null;i&&r.add(i.root),this.avatars[e].root.position.y=i?i.standY:0,r.userData.flyer=i}punch(e,t){this.zoom={x:e,y:t,t:0}}kick(e=.25){this.shake=Math.max(this.shake,e)}toScreen(e,t,n,r=this.field){let i=this.tmp.set(e,t,n);return r.updateWorldMatrix(!0,!1),i.applyMatrix4(r.matrixWorld).project(this.camera),{x:(i.x*.5+.5)*this.W,y:(-i.y*.5+.5)*this.H}}layout(){let e=this.W=innerWidth,t=this.H=innerHeight;this.renderer.setSize(e,t,!1);let n=this.camera;n.aspect=e/t;let r=this.portrait=e/t<.9,i=r?14*Math.min(e/390,t/760):14*Math.min(e/900,t/500);i=or.clamp(i,r?12.5:13,24),this.textBase=i,document.documentElement.style.setProperty(`--t`,i.toFixed(2)+`px`),document.body.classList.toggle(`portrait`,r);let[a,o]=this.flyerSlots,s,c,l,u,d,f,p=this.mode===`lobby`;r&&p?(s=4.9+mp,a.position.set(0,0,2.6),o.position.set(3.3,0,2.2),a.rotation.y=0,this.pedestal.visible=!0,this.pedestal.scale.set(1,4.9,1),this.pedestal.position.set(0,2.45,-.4),c=mp+.5,l=-1.2,u=s+mp+.3,d=i*11.2,f=i*9.6):r?(s=4.9+mp,a.position.set(-3.3,0,2.2),o.position.set(3.3,0,2.2),a.rotation.y=.35,o.rotation.y=-.35,this.pedestal.visible=!0,this.pedestal.scale.set(1,4.9,1),this.pedestal.position.set(0,2.45,-.4),c=mp+.5,l=-1.6,u=s+mp+.3,d=i*6.4,f=i*1.2):(s=mp+.05,a.position.set(-(mp+2.6),0,1.2),o.position.set(mp+2.6,0,1.2),a.rotation.y=.45,o.rotation.y=-.45,this.pedestal.visible=!1,c=mp+4.4,l=-1.4,u=s+mp+.4,d=i*2.9,f=t*.03),this.arena.position.set(0,s,0);let m=Math.tan(or.degToRad(n.fov/2)),h=(u-l)/Math.max(.3,1-(d+f)/t),g=Math.max(h,c*2/n.aspect),_=g/2/m,v=g-h,y=l-f/t*g-v*(r?.35:.5)+g/2;this.camBase.set(0,y,_),n.position.copy(this.camBase),n.lookAt(0,y,0),n.updateProjectionMatrix(),n.updateMatrixWorld(),this.arena.updateMatrixWorld(!0);let b=this.toScreen(-5,5,0),x=this.toScreen(5,-5,0),S=this.ppu=(x.x-b.x)/10,C=document.documentElement.style;C.setProperty(`--ax`,b.x+`px`),C.setProperty(`--ay`,b.y+`px`),C.setProperty(`--aw`,x.x-b.x+`px`),C.setProperty(`--ah`,x.y-b.y+`px`),C.setProperty(`--ppu`,S+`px`),this.onLayout({x:b.x,y:b.y,w:x.x-b.x,h:x.y-b.y,ppu:S})}update(e,t=[0,0]){this.avatars[0].update(e,t[0]),this.avatars[1].update(e,t[1]),this.flyerSlots.forEach((t,n)=>{let r=t.userData.flyer;r&&(r.update(e),this.avatars[n].root.position.y=r.standY+(r.root.userData.bob??0))}),this.camera.position.copy(this.camBase);let n=this.zoom;if(n.t<1){n.t=Math.min(1,n.t+e/.75);let t=n.t<.12?n.t/.12:(1-(n.t-.12)/.88)**2;this.camera.position.x+=n.x*.07*t,this.camera.position.y+=n.y*.07*t,this.camera.position.z*=1-.065*t}if(this.shake>0){this.shake=Math.max(0,this.shake-e*1.6);let t=this.shake*this.shake;this.camera.position.x+=(Math.random()-.5)*t*1.2,this.camera.position.y+=(Math.random()-.5)*t*1.2}}headScreen(e){let t=this.avatars[e];return this.toScreen(0,4.35,0,t.root)}render(){this.renderer.render(this.scene,this.camera)}},gp=new Map;function _p(e,t,n,r,i=!1){let a=gp.get(e);if(a)return a;let o=document.createElement(`canvas`);o.width=t,o.height=n;let s=o.getContext(`2d`);s.lineCap=`round`,s.lineJoin=`round`,r(s,t,n);let c=new co(o);return c.colorSpace=mn,c.anisotropy=4,i&&(c.wrapS=Ge),gp.set(e,c),c}var vp=(e,t=6,n=`rgba(10,14,22,0.85)`)=>{e.strokeStyle=n,e.lineWidth=t,e.stroke()},yp={knife:()=>_p(`knife`,256,64,e=>{e.beginPath(),e.moveTo(252,32),e.lineTo(206,10),e.lineTo(104,12),e.lineTo(98,32),e.closePath(),e.fillStyle=`#ffffff`,e.fill(),e.beginPath(),e.moveTo(252,32),e.lineTo(206,54),e.lineTo(104,52),e.lineTo(98,32),e.closePath(),e.fillStyle=`#8fa3cc`,e.fill(),e.beginPath(),e.moveTo(252,32),e.lineTo(206,10),e.lineTo(200,32),e.closePath(),e.fillStyle=`#d4e0ff`,e.fill(),e.beginPath(),e.moveTo(252,32),e.lineTo(206,10),e.lineTo(104,12),e.lineTo(98,32),e.lineTo(104,52),e.lineTo(206,54),e.closePath(),vp(e,4,`#1a2240`),e.fillStyle=`#ffd23a`,pf(e,86,6,16,52,5),e.fill(),vp(e,4,`#5a3a00`);let t=e.createLinearGradient(0,18,0,46);t.addColorStop(0,`#c2763a`),t.addColorStop(1,`#5a2a10`),e.fillStyle=t,pf(e,8,19,78,26,11),e.fill(),vp(e,4,`#2a1004`)}),arrow:()=>_p(`arrow`,256,64,e=>{e.strokeStyle=`#6a4a22`,e.lineWidth=10,e.beginPath(),e.moveTo(30,32),e.lineTo(200,32),e.stroke(),e.fillStyle=`#e8e8ee`,e.beginPath(),e.moveTo(252,32),e.lineTo(196,8),e.lineTo(208,32),e.lineTo(196,56),e.closePath(),e.fill(),vp(e,4),e.fillStyle=`#e8323a`;for(let t of[-1,1])e.beginPath(),e.moveTo(60,32),e.lineTo(18,32+t*26),e.lineTo(6,32+t*26),e.lineTo(40,32),e.closePath(),e.fill()}),bullet:()=>_p(`bullet`,128,48,e=>{let t=e.createLinearGradient(0,0,128,0);t.addColorStop(0,`rgba(255,200,60,0)`),t.addColorStop(.6,`#ffcf3a`),t.addColorStop(1,`#fff6c8`),e.fillStyle=t,pf(e,4,12,120,24,12),e.fill()}),apple:()=>_p(`apple`,128,128,e=>{let t=e.createRadialGradient(50,52,6,64,70,50);t.addColorStop(0,`#ff7a6a`),t.addColorStop(.5,`#e8262a`),t.addColorStop(1,`#8a0a0c`),e.fillStyle=t,e.beginPath(),e.ellipse(46,72,34,42,0,0,Math.PI*2),e.ellipse(82,72,34,42,0,0,Math.PI*2),e.fill(),e.strokeStyle=`#5a3418`,e.lineWidth=7,e.beginPath(),e.moveTo(64,36),e.quadraticCurveTo(66,20,74,12),e.stroke(),e.fillStyle=`#4fc93a`,e.beginPath(),e.ellipse(84,24,18,9,-.5,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(255,255,255,0.6)`,e.beginPath(),e.ellipse(40,56,8,14,-.4,0,Math.PI*2),e.fill()}),cactus:()=>_p(`cactus`,128,128,e=>{let t=e.createRadialGradient(54,52,6,64,64,46);t.addColorStop(0,`#b8ff6a`),t.addColorStop(1,`#2f7a0b`),e.fillStyle=t,e.beginPath(),e.arc(64,64,40,0,Math.PI*2),e.fill(),vp(e,4,`#1c4a06`),e.strokeStyle=`rgba(20,70,10,0.6)`,e.lineWidth=4;for(let t of[-.6,0,.6])e.beginPath(),e.ellipse(64,64,40*Math.abs(Math.cos(t+1.57))+6,40,0,0,Math.PI*2),e.stroke();e.strokeStyle=`#fffbe0`,e.lineWidth=3;for(let t=0;t<14;t++){let n=t/14*6.283;e.beginPath(),e.moveTo(64+Math.cos(n)*38,64+Math.sin(n)*38),e.lineTo(64+Math.cos(n)*54,64+Math.sin(n)*54),e.stroke()}e.fillStyle=`#ff5aa8`,e.beginPath(),e.arc(64,30,9,0,Math.PI*2),e.fill()}),bee:()=>_p(`bee`,128,128,e=>{e.fillStyle=`rgba(230,245,255,0.85)`,e.beginPath(),e.ellipse(52,34,18,26,-.6,0,Math.PI*2),e.ellipse(76,34,18,26,.6,0,Math.PI*2),e.fill(),e.save(),e.beginPath(),e.ellipse(64,72,40,28,0,0,Math.PI*2),e.clip(),e.fillStyle=`#ffc21a`,e.fillRect(0,0,128,128),e.fillStyle=`#1a1206`;for(let t of[44,72])e.fillRect(t,40,12,70);e.restore(),e.beginPath(),e.ellipse(64,72,40,28,0,0,Math.PI*2),vp(e,5),e.fillStyle=`#1a1206`,e.beginPath(),e.moveTo(104,72),e.lineTo(124,66),e.lineTo(124,78),e.closePath(),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.arc(34,66,7,0,Math.PI*2),e.fill(),e.fillStyle=`#000`,e.beginPath(),e.arc(32,66,3.5,0,Math.PI*2),e.fill()}),shard:()=>_p(`shard`,128,64,e=>{e.beginPath(),e.moveTo(126,32),e.lineTo(30,6),e.lineTo(4,40),e.lineTo(40,58),e.closePath();let t=e.createLinearGradient(0,0,128,64);t.addColorStop(0,`#e8fbff`),t.addColorStop(1,`#7fd6f5`),e.fillStyle=t,e.fill(),vp(e,3,`#ffffff`)}),icespike:()=>_p(`icespike`,128,48,e=>{e.beginPath(),e.moveTo(126,24),e.lineTo(10,4),e.lineTo(2,24),e.lineTo(10,44),e.closePath();let t=e.createLinearGradient(0,0,128,0);t.addColorStop(0,`#5ad2ff`),t.addColorStop(1,`#ffffff`),e.fillStyle=t,e.fill(),vp(e,3,`#1f8ac2`)}),raybolt:()=>_p(`raybolt`,128,48,e=>{let t=e.createLinearGradient(0,0,128,0);t.addColorStop(0,`rgba(255,46,99,0)`),t.addColorStop(.5,`#ff2e63`),t.addColorStop(1,`#ffe0ea`),e.fillStyle=t,pf(e,4,14,120,20,10),e.fill()}),harpoon:()=>_p(`harpoon`,256,64,e=>{e.strokeStyle=`#d8dde6`,e.lineWidth=8,e.beginPath(),e.moveTo(10,32),e.lineTo(200,32),e.stroke(),e.fillStyle=`#e9fffb`,e.beginPath(),e.moveTo(254,32),e.lineTo(196,6),e.lineTo(212,32),e.lineTo(196,58),e.closePath(),e.fill(),vp(e,4),e.strokeStyle=`#1aa6a6`,e.lineWidth=6,e.beginPath(),e.moveTo(180,32),e.lineTo(160,12),e.moveTo(180,32),e.lineTo(160,52),e.stroke()}),rope:()=>_p(`rope`,128,16,e=>{e.fillStyle=`#c8a46a`,e.fillRect(0,4,128,8),e.strokeStyle=`#7a5a2a`,e.lineWidth=2;for(let t=0;t<128;t+=10)e.beginPath(),e.moveTo(t,4),e.lineTo(t+6,12),e.stroke()},!0),hook:()=>_p(`hook`,128,128,e=>{e.strokeStyle=`#d8dde6`,e.lineWidth=14,e.beginPath(),e.moveTo(40,14),e.lineTo(40,70),e.arc(64,70,24,Math.PI,.1,!0),e.stroke(),e.strokeStyle=`#2c2f36`,e.lineWidth=4,e.stroke(),e.fillStyle=`#ffd23a`,e.beginPath(),e.arc(40,14,10,0,Math.PI*2),e.fill(),vp(e,3),e.fillStyle=`#d8dde6`,e.beginPath(),e.moveTo(88,64),e.lineTo(100,48),e.lineTo(82,54),e.closePath(),e.fill()}),flask:e=>_p(`flask`+e,128,128,t=>{let n=[`#5dff3a`,`#ff7a1a`,`#5ad2ff`,`#ff6ad5`][e];t.fillStyle=`rgba(230,240,255,0.9)`,t.beginPath(),t.arc(64,78,38,0,Math.PI*2),t.fill(),t.fillRect(50,14,28,40),t.fillStyle=n,t.beginPath(),t.arc(64,82,32,0,Math.PI*2),t.fill(),t.fillStyle=`#8a5a2a`,pf(t,46,6,36,16,5),t.fill(),t.fillStyle=`rgba(255,255,255,0.7)`,t.beginPath(),t.ellipse(48,70,7,14,-.4,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(64,78,38,0,Math.PI*2),vp(t,4)}),puddle:()=>_p(`puddle`,256,256,e=>{let t=(t,n=0,r=0)=>{let i=Array.from({length:12},(e,i)=>{let a=i/12*6.283,o=(100+Math.sin(a*2+.6)*9+Math.sin(a*3+1)*11)*t;return[128+n+Math.cos(a)*o,128+r+Math.sin(a)*o]});e.beginPath();for(let t=0;t<=12;t++){let n=i[t%12],r=i[(t+1)%12],a=(n[0]+r[0])/2,o=(n[1]+r[1])/2;t?e.quadraticCurveTo(n[0],n[1],a,o):e.moveTo(a,o)}e.closePath()};e.shadowColor=`#7dff1f`,e.shadowBlur=22,t(1),e.fillStyle=`#1f8a0a`,e.fill();for(let[t,n,r]of[[34,70,10],[222,196,13],[206,46,8],[58,214,7]])e.beginPath(),e.arc(t,n,r,0,7),e.fillStyle=`#3fc414`,e.fill();e.shadowBlur=0,t(.93);let n=e.createRadialGradient(104,96,8,128,128,104);n.addColorStop(0,`#d6ff4a`),n.addColorStop(.45,`#8dff1f`),n.addColorStop(1,`#37c40a`),e.fillStyle=n,e.fill(),e.strokeStyle=`rgba(240,255,170,.85)`,e.lineWidth=7,e.beginPath(),e.arc(122,122,70,3.5,4.5),e.stroke(),e.beginPath(),e.arc(122,122,70,4.75,4.95),e.stroke();for(let[t,n,r]of[[150,100,14],[104,150,18],[164,160,10],[128,190,8],[84,108,8]])e.beginPath(),e.arc(t,n,r,0,7),e.fillStyle=`rgba(40,160,10,.55)`,e.fill(),e.strokeStyle=`rgba(225,255,140,.9)`,e.lineWidth=3,e.stroke(),e.beginPath(),e.arc(t-r*.3,n-r*.35,r*.28,0,7),e.fillStyle=`#fff`,e.fill()}),frost:(e=0)=>_p(`frost`+e,256,256,t=>{let n=71+e*131,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff,i=t.createRadialGradient(128,128,4,128,128,120);i.addColorStop(0,`rgba(90,200,255,.75)`),i.addColorStop(.6,`rgba(40,150,255,.35)`),i.addColorStop(1,`rgba(40,150,255,0)`),t.fillStyle=i,t.fillRect(0,0,256,256);for(let e=0;e<13;e++){let n=e/13*6.283+(r()-.5)*.4,i=58+r()*60,a=11+r()*12,o=[128+Math.cos(n)*i,128+Math.sin(n)*i],s=i*.55,c=-Math.sin(n)*a,l=Math.cos(n)*a,u=[128+Math.cos(n)*s+c,128+Math.sin(n)*s+l],d=[128+Math.cos(n)*s-c,128+Math.sin(n)*s-l];for(let[e,n]of[[u,`#bdf1ff`],[d,`#4fb8f5`]])t.beginPath(),t.moveTo(128,128),t.lineTo(e[0],e[1]),t.lineTo(o[0],o[1]),t.closePath(),t.fillStyle=n,t.globalAlpha=.82,t.fill();t.globalAlpha=1,t.strokeStyle=`#ffffff`,t.lineWidth=2.5,t.beginPath(),t.moveTo(128,128),t.lineTo(o[0],o[1]),t.stroke()}t.fillStyle=`#ffffff`;for(let e=0;e<12;e++){let e=r()*6.283,n=40+r()*76;t.beginPath(),t.arc(128+Math.cos(e)*n,128+Math.sin(e)*n,1.5+r()*2.5,0,7),t.fill()}}),web:()=>_p(`web`,256,256,e=>{e.strokeStyle=`rgba(255,255,255,0.95)`,e.lineWidth=4;for(let t=0;t<9;t++){let n=t/9*6.283;e.beginPath(),e.moveTo(128,128),e.lineTo(128+Math.cos(n)*124,128+Math.sin(n)*124),e.stroke()}for(let t of[30,62,94,120]){e.beginPath();for(let n=0;n<=9;n++){let r=n/9*6.283,i=(n-.5)/9*6.283,a=128+Math.cos(r)*t,o=128+Math.sin(r)*t;n?e.quadraticCurveTo(128+Math.cos(i)*t*.82,128+Math.sin(i)*t*.82,a,o):e.moveTo(a,o)}e.stroke()}}),zone:()=>_p(`zone`,256,256,e=>{let t=e.createRadialGradient(128,128,20,128,128,126);t.addColorStop(0,`rgba(255,40,40,0.25)`),t.addColorStop(.85,`rgba(255,40,40,0.5)`),t.addColorStop(1,`rgba(255,40,40,0)`),e.fillStyle=t,e.beginPath(),e.arc(128,128,126,0,Math.PI*2),e.fill(),e.strokeStyle=`#ff3b3b`,e.lineWidth=8,e.beginPath(),e.arc(128,128,112,0,Math.PI*2),e.stroke()}),warn:()=>_p(`warn`,256,256,e=>{e.strokeStyle=`#ff3b3b`,e.lineWidth=10,e.setLineDash([22,16]),e.beginPath(),e.arc(128,128,112,0,Math.PI*2),e.stroke()}),potionZone:e=>_p(`pz`+e,256,256,t=>{let n=[[93,255,58],[255,122,26],[90,210,255],[255,106,213]][e],r=t.createRadialGradient(128,128,10,128,128,126);r.addColorStop(0,`rgba(${n},0.75)`),r.addColorStop(.8,`rgba(${n},0.5)`),r.addColorStop(1,`rgba(${n},0)`),t.fillStyle=r,t.beginPath(),t.arc(128,128,126,0,Math.PI*2),t.fill(),t.fillStyle=`rgba(255,255,255,0.7)`;for(let e=0;e<9;e++){let n=e*2.4,r=30+e*37%70;t.beginPath(),t.arc(128+Math.cos(n)*r,128+Math.sin(n)*r,6+e%3*3,0,Math.PI*2),t.fill()}}),coneBomb:()=>_p(`coneBomb`,128,128,e=>{e.fillStyle=`#e0a050`,e.beginPath(),e.moveTo(40,60),e.lineTo(88,60),e.lineTo(64,124),e.closePath(),e.fill(),vp(e,4,`#7a4a1a`),e.strokeStyle=`rgba(122,74,26,0.6)`,e.lineWidth=3;for(let t of[52,64,76])e.beginPath(),e.moveTo(t,62),e.lineTo(64+(t-64)*.2,118),e.stroke();let t=e.createRadialGradient(54,36,4,64,48,34);t.addColorStop(0,`#ffffff`),t.addColorStop(1,`#5ad2ff`),e.fillStyle=t,e.beginPath(),e.arc(64,50,30,0,Math.PI*2),e.fill(),vp(e,4,`#1f8ac2`)}),trap:()=>_p(`trap`,512,512,e=>{for(let t of[0,1,2]){e.shadowColor=`#ff1f48`,e.shadowBlur=t===0?52:t===1?14:0;for(let n=0;n<18;n++){let r=n/18*6.283,i=n%2;e.save(),e.translate(256+Math.cos(r)*200,256+Math.sin(r)*200),e.rotate(r+Math.PI/2),e.strokeStyle=t===0?`#ff1f48`:t===1?`#ff8fa6`:`#fff0f3`,e.lineWidth=[22,14,7][t],i?(e.beginPath(),e.moveTo(-34,0),e.lineTo(34,0),e.stroke()):(pf(e,-44,-21,88,42,20),e.stroke()),e.restore()}}}),spike:e=>_p(`spike2`+e,256,256,t=>{for(let[n,r,i]of[[58,150,40],[198,144,40],[128,226,50]]){t.shadowColor=e?`#c43dff`:`#2dff55`,t.shadowBlur=14,t.beginPath(),t.moveTo(0,n-i),t.lineTo(r,n),t.lineTo(0,n+i),t.closePath(),t.fillStyle=e?`#8a1fd0`:`#17a83a`,t.fill(),t.shadowBlur=0,t.beginPath(),t.moveTo(0,n-i),t.lineTo(r,n),t.lineTo(0,n-i*.15),t.closePath();let a=t.createLinearGradient(0,0,r,0);if(a.addColorStop(0,e?`#b03dff`:`#2fd44a`),a.addColorStop(1,e?`#f0b8ff`:`#d4ffb0`),t.fillStyle=a,t.fill(),t.beginPath(),t.moveTo(0,n+i),t.lineTo(r,n),t.lineTo(0,n+i*.4),t.closePath(),t.fillStyle=e?`#4a0a86`:`#0a6a24`,t.fill(),t.beginPath(),t.moveTo(0,n-i),t.lineTo(r,n),t.lineTo(0,n+i),t.closePath(),vp(t,5,e?`#2a0640`:`#053a16`),e){let e=t.createRadialGradient(r-20,n-4,1,r-16,n,15);e.addColorStop(0,`#f4ffc0`),e.addColorStop(1,`#5ae60a`),t.fillStyle=e,t.beginPath(),t.arc(r-16,n,13,0,7),t.fill()}}}),track:()=>_p(`track`,128,128,e=>{e.fillStyle=`#b8823c`;for(let t=6;t<128;t+=32)pf(e,t,8,18,112,3),e.fill(),e.strokeStyle=`#6a4a1a`,e.lineWidth=3,e.stroke();e.fillStyle=`#c9ced8`,e.fillRect(0,30,128,10),e.fillRect(0,88,128,10),e.fillStyle=`#6a7180`,e.fillRect(0,38,128,3),e.fillRect(0,96,128,3)},!0),train:()=>_p(`train`,512,256,e=>{let t=(t,n,r,i,a)=>{let o=e.createLinearGradient(0,t,0,n);return o.addColorStop(0,r),o.addColorStop(.35,i),o.addColorStop(1,a),o};e.shadowColor=`#ff5a14`,e.shadowBlur=18,e.fillStyle=`#10141f`,pf(e,20,28,440,200,26),e.fill(),e.shadowBlur=0,e.fillStyle=t(40,216,`#ff6a5a`,`#e81c2a`,`#7a0612`),pf(e,26,36,150,184,20),e.fill(),vp(e,8,`#14060a`),e.fillStyle=t(60,196,`#d8ecff`,`#7ab8ff`,`#1f5ad0`),pf(e,50,60,100,136,14),e.fill(),vp(e,6,`#14060a`),e.fillStyle=t(52,204,`#9aa8c8`,`#3a455e`,`#0d111c`),pf(e,176,52,232,152,34),e.fill(),vp(e,8,`#06080e`),e.fillStyle=t(52,204,`#fff2a0`,`#ffc21a`,`#a86400`);for(let t of[214,284,354])e.fillRect(t,54,16,148);e.fillStyle=t(44,212,`#ff7a6a`,`#e81c2a`,`#7a0612`),e.beginPath(),e.moveTo(404,44),e.lineTo(470,92),e.lineTo(470,164),e.lineTo(404,212),e.closePath(),e.fill(),vp(e,8,`#14060a`);let n=e.createRadialGradient(318,120,4,322,128,30);n.addColorStop(0,`#000000`),n.addColorStop(.6,`#1a2030`),n.addColorStop(1,`#b8c6e6`),e.fillStyle=n,e.beginPath(),e.arc(322,128,30,0,7),e.fill(),vp(e,5,`#06080e`);let r=e.createRadialGradient(474,128,2,474,128,36);r.addColorStop(0,`#ffffff`),r.addColorStop(.35,`#ffe24a`),r.addColorStop(1,`rgba(255,160,0,0)`),e.fillStyle=r,e.fillRect(436,90,76,76)}),turret:e=>_p(`turret`+e,256,256,t=>{let n=(e,n,r,i,a)=>{let o=t.createLinearGradient(0,e,0,n);return o.addColorStop(0,r),o.addColorStop(.4,i),o.addColorStop(1,a),o};t.shadowColor=e?`#ff1f5a`:`#ff7a14`,t.shadowBlur=16,t.fillStyle=n(60,196,`#8ea0c4`,`#4a5878`,`#1c2436`),t.beginPath();for(let e=0;e<8;e++){let n=e/8*6.283+.39;t.lineTo(92+Math.cos(n)*72,128+Math.sin(n)*72)}t.closePath(),t.fill(),t.shadowBlur=0,vp(t,7,`#0d1322`),t.fillStyle=n(100,156,e?`#ffffff`:`#9aa8c4`,e?`#ffc0d2`:`#55637f`,e?`#d8517c`:`#1f2738`),pf(t,96,100,132,56,12),t.fill(),vp(t,7,`#0d1322`);for(let n of[150,178])t.fillStyle=e?`#ff2e63`:`#ff7a14`,t.fillRect(n,104,11,48);t.fillStyle=n(92,164,`#ffffff`,`#c3cee4`,`#56658a`),pf(t,216,92,28,72,9),t.fill(),vp(t,7,`#0d1322`);let r=t.createRadialGradient(82,116,4,90,128,44);r.addColorStop(0,`#fff6d0`),r.addColorStop(.35,e?`#ff5a8a`:`#ffa62e`),r.addColorStop(1,e?`#a80a3a`:`#c43a00`),t.fillStyle=r,t.beginPath(),t.arc(90,128,40,0,7),t.fill(),vp(t,7,`#0d1322`),t.fillStyle=`rgba(255,255,255,.85)`,t.beginPath(),t.ellipse(78,110,14,8,-.6,0,7),t.fill()}),helper:()=>_p(`helper`,128,128,e=>{let t=e.createRadialGradient(50,48,6,64,64,54);t.addColorStop(0,`#fff3a0`),t.addColorStop(1,`#c98a00`),e.fillStyle=t,e.beginPath(),e.arc(64,64,52,0,Math.PI*2),e.fill(),vp(e,5,`#5a3a00`),e.save(),e.translate(64,64),e.rotate(-.6),e.fillStyle=`#6a4a22`,pf(e,-6,-10,12,46,4),e.fill(),e.fillStyle=`#c9ced8`,pf(e,-26,-32,52,24,6),e.fill(),vp(e,4),e.restore()}),blade:()=>_p(`blade`,128,128,e=>{e.translate(64,64);for(let t=0;t<4;t++){e.rotate(Math.PI/2),e.beginPath(),e.moveTo(0,-8),e.quadraticCurveTo(30,-30,58,-6),e.lineTo(10,8),e.closePath();let t=e.createLinearGradient(0,-30,0,10);t.addColorStop(0,`#ffffff`),t.addColorStop(1,`#8a96b0`),e.fillStyle=t,e.fill(),vp(e,3,`#1e2638`)}e.fillStyle=`#5a6b8a`,e.beginPath(),e.arc(0,0,12,0,Math.PI*2),e.fill(),vp(e,3)}),axe:()=>_p(`axe`,256,256,e=>{let t=e.createLinearGradient(112,0,142,0);t.addColorStop(0,`#d08a4a`),t.addColorStop(1,`#5a2e12`),e.fillStyle=t,pf(e,114,14,26,230,11),e.fill(),vp(e,5,`#2a1406`),e.fillStyle=`#8a2a1a`;for(let t of[176,196,216])e.fillRect(116,t,22,9);let n=()=>{e.beginPath(),e.moveTo(134,30),e.quadraticCurveTo(232,14,244,130),e.quadraticCurveTo(192,96,134,106),e.closePath()};n();let r=e.createLinearGradient(134,0,244,60);r.addColorStop(0,`#6f82ac`),r.addColorStop(.6,`#c4d2f0`),r.addColorStop(1,`#ffffff`),e.fillStyle=r,e.fill(),e.save(),n(),e.clip(),e.strokeStyle=`#ffffff`,e.lineWidth=22,e.beginPath(),e.moveTo(150,26),e.quadraticCurveTo(236,14,246,132),e.stroke(),e.restore(),n(),vp(e,6,`#141c30`),e.beginPath(),e.moveTo(118,34),e.lineTo(78,46),e.lineTo(78,90),e.lineTo(118,102),e.closePath(),e.fillStyle=`#8798be`,e.fill(),vp(e,5,`#141c30`),e.fillStyle=`#ffc62e`,pf(e,108,28,38,80,8),e.fill(),vp(e,5,`#5a3a00`)}),spear:()=>_p(`spear`,256,64,e=>{e.fillStyle=`#7a5230`,pf(e,4,26,190,12,6),e.fill(),vp(e,3),e.beginPath(),e.moveTo(254,32),e.lineTo(190,12),e.lineTo(200,32),e.lineTo(190,52),e.closePath(),e.fillStyle=`#e9f2c4`,e.fill(),vp(e,4,`#143d14`),e.fillStyle=`#e8323a`,e.beginPath(),e.moveTo(184,32),e.lineTo(168,14),e.lineTo(172,32),e.lineTo(168,50),e.closePath(),e.fill()}),ring:()=>_p(`ring`,256,256,e=>{e.strokeStyle=`rgba(255,214,60,0.95)`,e.lineWidth=6,e.beginPath(),e.arc(128,128,120,0,Math.PI*2),e.stroke();let t=e.createRadialGradient(128,128,80,128,128,124);t.addColorStop(0,`rgba(255,214,60,0)`),t.addColorStop(1,`rgba(255,214,60,0.28)`),e.fillStyle=t,e.beginPath(),e.arc(128,128,124,0,Math.PI*2),e.fill()}),post:()=>_p(`post`,128,128,e=>{let t=e.createRadialGradient(64,64,10,64,64,62);t.addColorStop(0,`rgba(224,70,255,1)`),t.addColorStop(1,`rgba(160,20,255,0)`),e.fillStyle=t,e.fillRect(0,0,128,128),e.fillStyle=`#8d7ac8`,pf(e,36,38,56,56,8),e.fill();let n=e.createLinearGradient(36,34,92,88);n.addColorStop(0,`#ffffff`),n.addColorStop(1,`#d9c8ff`),e.fillStyle=n,pf(e,36,34,56,50,8),e.fill(),vp(e,4,`#3a0f6a`),e.fillStyle=`#ff5cf4`,pf(e,52,48,24,22,5),e.fill()}),node:()=>_p(`node`,64,64,e=>{let t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,`#ffffff`),t.addColorStop(.3,`#ffe24a`),t.addColorStop(1,`rgba(255,200,0,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)}),bolt:e=>_p(`bolt`+e,256,64,t=>{let n=e*7+3,r=()=>(n=(n*9301+49297)%233280)/233280;t.shadowColor=`#ffe24a`,t.shadowBlur=10;for(let[i,a]of[[10,`rgba(255,220,60,0.6)`],[4,`#fffbe0`]]){n=e*7+3,t.strokeStyle=a,t.lineWidth=i,t.beginPath(),t.moveTo(0,32);for(let e=16;e<=256;e+=16)t.lineTo(e,32+(r()-.5)*36);t.stroke()}},!0),chess:()=>_p(`chess`,256,256,e=>{for(let t=0;t<8;t++)for(let n=0;n<8;n++)e.fillStyle=(n+t)%2?`#1a1d24`:`#f2f2f2`,e.fillRect(n*32,t*32,32,32)}),glowDot:()=>_p(`glowDot`,64,64,e=>{let t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.4,`rgba(255,255,255,0.5)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,64,64)}),confetti:()=>_p(`confetti`,32,16,e=>{e.fillStyle=`#fff`,e.fillRect(0,0,32,16)}),pixel:()=>_p(`pixel`,16,16,e=>{e.fillStyle=`#fff`,e.fillRect(0,0,16,16)})},bp=`shackles.beam.chess.glass.harpoon.hive.potion.verity.apple.bomb.cactus.cannon.conductor.dice.fibonacci.icecone.laser.spear.wdc.acid.axe.bigspike.blade.bow.burst.cell.charge.electric.electroking.frost.hook.machinegun.poisonspike.range.ray.reforge.snake.spider.thief.vampire.virus.zone`.split(`.`),G=(e,t,n,r,i,a,o)=>({id:e,name:t,rarity:n,desc:r,base:i,dark:a,accent:o}),K=Object.fromEntries([G(`shackles`,`Shackles Ball`,`Mythic`,`Lays traps that hold enemies.`,`#d81c3c`,`#5c0616`,`#ffffff`),G(`beam`,`Beam Ball`,`Legendary`,`Charges up a tracking beam.`,`#19c7c9`,`#0a5c66`,`#e9ffff`),G(`chess`,`Chess Ball`,`Legendary`,`Strikes along chess paths.`,`#f4f4f4`,`#9a9a9a`,`#111111`),G(`glass`,`Glass Ball`,`Legendary`,`Shatters into sharp shards.`,`#c8f4ff`,`#5fb3d1`,`#ffffff`),G(`harpoon`,`Harpoon Ball`,`Legendary`,`Harpoons and drags enemies.`,`#1aa6a6`,`#0b4f55`,`#e8fff8`),G(`hive`,`Hive Ball`,`Legendary`,`Homing bees poison enemies.`,`#ffc21a`,`#a86a00`,`#4a2a00`),G(`potion`,`Potion Ball`,`Legendary`,`Throws random potions.`,`#b02cff`,`#4b0a80`,`#7dff6a`),G(`verity`,`Lucky Ball`,`Legendary`,`Chance to level up when hurt.`,`#f6ef2a`,`#a59a00`,`#1c1a00`),G(`apple`,`Apple Ball`,`Epic`,`Apples heal you, hurt foes.`,`#e8262a`,`#7d0a0c`,`#4fc93a`),G(`bomb`,`Bomb Ball`,`Epic`,`Drops bombs that blast foes.`,`#3b2a7a`,`#140b33`,`#ffffff`),G(`cactus`,`Cactus Ball`,`Epic`,`Throws cacti that bounce.`,`#7ccd2e`,`#2f6b0b`,`#f5ffd0`),G(`cannon`,`Cannon Ball`,`Epic`,`Wall hits build turrets.`,`#ff5a1f`,`#8a2200`,`#fff1c2`),G(`conductor`,`Train Ball`,`Epic`,`Wall hits lay track for a train.`,`#3a3f4a`,`#15181e`,`#e8323a`),G(`dice`,`Dice Ball`,`Epic`,`Damage = the number rolled.`,`#e8343a`,`#8f1018`,`#ffffff`),G(`fibonacci`,`Fibonacci Ball`,`Epic`,`Damage grows by Fibonacci.`,`#1c2f8a`,`#0a1240`,`#ffd24a`),G(`icecone`,`Ice Cone Ball`,`Epic`,`Bombs burst into ice spikes.`,`#7fe3ff`,`#1f8ac2`,`#ffffff`),G(`laser`,`Laser Ball`,`Epic`,`Wall hits leave a laser.`,`#8a2be8`,`#3f0a7a`,`#ff5cf4`),G(`spear`,`Spear Ball`,`Epic`,`Charges with a spear.`,`#3c8f3a`,`#143d14`,`#e9f2c4`),G(`wdc`,`Digit Ball`,`Epic`,`Its number decides the hit.`,`#2253ff`,`#0a1f80`,`#ffffff`),G(`acid`,`Acid Ball`,`Rare`,`Spits poison acid puddles.`,`#66e01e`,`#2a6a05`,`#d9ff6a`),G(`axe`,`Axe Ball`,`Rare`,`Spinning axe, faster at low HP.`,`#8d6a4a`,`#3d2a18`,`#d8dde6`),G(`bigspike`,`Big Spike Ball`,`Rare`,`Wall spikes hurt enemies.`,`#2fbf4a`,`#0d5a1c`,`#e8ffe8`),G(`blade`,`Blade Ball`,`Rare`,`Orbiting blades that multiply.`,`#5a6b8a`,`#1e2638`,`#dfe8ff`),G(`bow`,`Bow Ball`,`Rare`,`Charges, then fires arrows.`,`#b8823c`,`#5a3a10`,`#fff4d6`),G(`burst`,`Burst Ball`,`Rare`,`Dashes hit much harder.`,`#ff8a1a`,`#9a3a00`,`#fff4c0`),G(`cell`,`Cell Ball`,`Rare`,`Grows, then splits on death.`,`#8fe08a`,`#2f7a2c`,`#e8ffe0`),G(`charge`,`Charge Ball`,`Rare`,`Waits longer, hits harder.`,`#21c2b0`,`#08584f`,`#ffffff`),G(`electric`,`Electric Ball`,`Rare`,`Bumps shock and freeze foes.`,`#2a8cff`,`#0a3a8a`,`#fff36a`),G(`electroking`,`Storm King`,`Rare`,`Wall hits build a shock grid.`,`#1b1f6a`,`#080a2a`,`#ffd84a`),G(`frost`,`Frost Ball`,`Rare`,`Leaves frost that freezes.`,`#8fd8ff`,`#2f86c9`,`#ffffff`),G(`hook`,`Hook Ball`,`Rare`,`Hooks and spins enemies.`,`#7a7f8a`,`#2c2f36`,`#ffd23a`),G(`machinegun`,`Machine Gun Ball`,`Rare`,`Keeps firing at the enemy.`,`#4a5a2a`,`#1c240c`,`#ffcf3a`),G(`poisonspike`,`Poison Spike Ball`,`Rare`,`Wall spikes that poison.`,`#a43bd6`,`#4a0f6a`,`#8cff4a`),G(`range`,`Range Ball`,`Rare`,`Its field hurts nearby foes.`,`#ffd21a`,`#a37a00`,`#fff8c8`),G(`ray`,`Ray Ball`,`Rare`,`Wall hits spawn laser turrets.`,`#ff2e63`,`#7a0a26`,`#ffe0ea`),G(`reforge`,`Hammer Ball`,`Rare`,`Wall hits summon a helper.`,`#ffcf2a`,`#9a6e00`,`#5a3a1a`),G(`snake`,`Snake Ball`,`Rare`,`Growing tail knocks back.`,`#eeeeea`,`#9a9a92`,`#3a3a3a`),G(`spider`,`Spider Ball`,`Rare`,`Wall hits leave sticky webs.`,`#f4f4f6`,`#a9adb8`,`#d9161f`),G(`thief`,`Thief Ball`,`Rare`,`Throws knives, faster at low HP.`,`#6a5ac8`,`#261c6a`,`#e8e8ff`),G(`vampire`,`Vampire Ball`,`Rare`,`Latches on and drains HP.`,`#e01b2c`,`#7a0610`,`#ffffff`),G(`virus`,`Virus Ball`,`Rare`,`Touching it poisons foes.`,`#3fd14a`,`#0f6a18`,`#c8ff3a`),G(`zone`,`Zone Ball`,`Rare`,`Red zones hurt foes inside.`,`#ff3b3b`,`#8a0a0a`,`#ffe0e0`)].map(e=>[e.id,e])),xp={Rare:`#3aa0ff`,Epic:`#b54cff`,Legendary:`#ffa51f`,Mythic:`#ff2e4d`},Sp=e=>bp.filter(t=>K[t].rarity===e),Cp=Math.PI*2,wp=.78;function Tp(e){let t=e.replace(`#`,``);t.length===3&&(t=t.split(``).map(e=>e+e).join(``));let n=parseInt(t,16);return[n>>16&255,n>>8&255,n&255]}function Ep(e,t,n){let r=Tp(e),i=Tp(t);return`#`+r.map((e,t)=>Math.round(e+(i[t]-e)*n).toString(16).padStart(2,`0`)).join(``)}var Dp=(e,t)=>Ep(e,`#ffffff`,t),Op=(e,t)=>Ep(e,`#000000`,t);function kp(e,t){let[n,r,i]=Tp(e);return`rgba(${n},${r},${i},${t})`}var Ap=e=>t=>{t.beginPath(),e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.closePath()},jp=e=>t=>{t.beginPath(),e.forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n))},q=(e,t,n)=>r=>{r.beginPath(),r.arc(e,t,n,0,Cp)},Mp=(e,t,n,r,i=0)=>a=>{a.beginPath(),a.ellipse(e,t,n,r,i,0,Cp)},Np=(e,t,n,r,i,a=!1)=>o=>{o.beginPath(),o.arc(e,t,n,r,i,a)};function Pp(e,t,n,r,i,a){let o=Math.min(a,r/2,i/2);e.beginPath(),e.moveTo(t+o,n),e.arcTo(t+r,n,t+r,n+i,o),e.arcTo(t+r,n+i,t,n+i,o),e.arcTo(t,n+i,t,n,o),e.arcTo(t,n,t+r,n,o),e.closePath()}var Fp=(e,t,n,r,i)=>a=>Pp(a,e,t,n,r,i),Ip=(e,t,n,r)=>i=>{i.save(),i.translate(e,t),i.rotate(n),r(i),i.restore()},Lp=e=>e.map(([e,t])=>[-e,t]);function J(e,t,n,r=.14){e.strokeStyle=n;for(let n of t)n.bare||(n.p(e),n.fill&&(e.lineWidth=r,e.stroke()),n.stroke&&(e.lineWidth=(n.lw??.1)+r,e.stroke()));for(let n of t)n.p(e),n.fill&&(e.fillStyle=n.fill,e.fill()),n.stroke&&(e.strokeStyle=n.stroke,e.lineWidth=n.lw??.1,e.stroke()),n.deco&&(e.save(),n.p(e),e.clip(),n.deco(e),e.restore())}var Rp=[[.08,-.86],[-.38,.1],[-.02,.1],[-.18,.84],[.4,-.16],[.05,-.16],[.36,-.86]],zp=(e,t,n=0,r=0)=>e.map(([e,i])=>[e*t+n,i*t+r]);function Bp(e,t,n){let r=[[-.45,.25,-.2],[.45,.25,-.2],[0,.31,-.8]],i=.36+n,a=[{p:Fp(-.72,i,1.44,.2,.08),fill:e}];for(let[o,s,c]of r)a.push({p:Ap([[o-s,i+.02],[o,c+n],[o+s,i+.02]]),fill:e}),a.push({p:Ap([[o,i+.02],[o,c+n],[o+s,i+.02]]),fill:t,bare:!0});return a.push({p:Fp(-.72,i,1.44,.2,.08),fill:e,bare:!0}),a}var Vp={shackles:(e,t)=>{e.rotate(-Math.PI/4);let n=n=>{e.save(),e.translate(n,0),Pp(e,-.54,-.27,1.08,.54,.27),e.strokeStyle=t.dark,e.lineWidth=.32,e.stroke(),e.strokeStyle=t.accent,e.lineWidth=.18,e.stroke(),e.restore()};n(-.31),n(.31),e.save(),e.beginPath(),e.rect(-.2,0,.6,.7),e.clip(),n(-.31),e.restore()},beam:(e,t,n)=>{J(e,[{p:Np(-.14,0,.62,.78,Cp-.78),stroke:t.accent,lw:.24},{p:jp([[-.14,0],[.84,0]]),stroke:t.accent,lw:.17},{p:q(-.14,0,.22),fill:t.accent}],t.dark,.14),e.shadowColor=`#ffffff`,e.shadowBlur=n*.2,q(-.14,0,.11)(e),e.fillStyle=`#ffffff`,e.fill()},chess:(e,t)=>{e.beginPath(),e.arc(0,0,1,0,Cp),e.clip(),e.fillStyle=t.accent;for(let t=-2;t<2;t++)for(let n=-2;n<2;n++)((t+n)%2+2)%2==1&&e.fillRect(t*.5,n*.5,.5,.5)},glass:(e,t)=>{let n=-.52,r=-.14,i=[[-.44,n],[.44,n],[.86,r],[0,.86],[-.86,r]],a=e.createLinearGradient(0,n,0,.86);a.addColorStop(0,`#f4fdff`),a.addColorStop(1,`#8fd6ee`),J(e,[{p:Ap(i),fill:a},{p:Ap([[-.86,r],[-.44,n],[-.3,r]]),fill:`#ffffff`,bare:!0},{p:Ap([[0,n],[.3,r],[.44,n]]),fill:`#ffffff`,bare:!0},{p:Ap([[-.3,r],[.3,r],[0,.86]]),fill:`rgba(255,255,255,0.75)`,bare:!0},{p:jp([[-.86,r],[-.44,n],[-.3,r],[0,n],[.3,r],[.44,n],[.86,r]]),stroke:t.dark,lw:.06,bare:!0},{p:jp([[-.86,r],[.86,r]]),stroke:t.dark,lw:.06,bare:!0},{p:jp([[-.3,r],[0,.86],[.3,r]]),stroke:t.dark,lw:.06,bare:!0}],Op(t.dark,.25),.14)},harpoon:(e,t)=>{e.rotate(.12),J(e,[{p:q(0,.68,.15),stroke:t.accent,lw:.11},{p:jp([[0,.52],[0,-.4]]),stroke:t.accent,lw:.2},{p:Ap([[0,-.95],[.42,-.26],[.16,-.38],[.11,-.2],[-.11,-.2],[-.16,-.38],[-.42,-.26]]),fill:t.accent}],t.dark,.14)},hive:(e,t)=>{let n=.33,r=(e,t)=>r=>{r.beginPath();for(let i=0;i<6;i++){let a=-Math.PI/2+i*Math.PI/3,o=e+Math.cos(a)*n,s=t+Math.sin(a)*n;i?r.lineTo(o,s):r.moveTo(o,s)}r.closePath()},i=[[0,0,`#ff9a00`]];for(let e=0;e<6;e++){let t=e*Math.PI/3;i.push([Math.cos(t)*n*Math.sqrt(3),Math.sin(t)*n*Math.sqrt(3),e%2?`#ffe36a`:`#ffb21a`])}for(let[t,n,a]of i)r(t,n)(e),e.fillStyle=a,e.fill();e.strokeStyle=t.accent,e.lineWidth=.09;for(let[t,n]of i)r(t,n)(e),e.stroke()},potion:(e,t)=>{let n=.24,r=.56,i=.17,a=n-Math.sqrt(r*r-i*i),o=e=>{e.beginPath(),e.moveTo(-.17,-.66),e.lineTo(-.17,a),e.arc(0,n,r,Math.atan2(a-n,-.17),Math.atan2(a-n,i),!0),e.lineTo(i,-.66),e.closePath()};J(e,[{p:o,fill:`rgba(255,255,255,0.28)`,deco:e=>{e.beginPath(),e.moveTo(-.7,.08),e.quadraticCurveTo(-.35,-.04,0,.08),e.quadraticCurveTo(.35,.2,.7,.08),e.lineTo(.7,.9),e.lineTo(-.7,.9),e.closePath(),e.fillStyle=t.accent,e.fill(),e.fillStyle=Dp(t.accent,.55);for(let[t,n,r]of[[-.18,.4,.08],[.16,.28,.06],[.06,.55,.05]])e.beginPath(),e.arc(t,n,r,0,Cp),e.fill()}},{p:o,stroke:`#ffffff`,lw:.09,bare:!0},{p:Fp(-.27,-.74,.54,.14,.06),fill:`#ffffff`},{p:Fp(-.14,-.92,.28,.2,.05),fill:`#c98a4a`}],t.dark,.14)},verity:(e,t)=>{let n=e=>t=>{t.save(),t.rotate(e*Math.PI/2+Math.PI/4),t.beginPath(),t.moveTo(0,-.04),t.bezierCurveTo(.5,-.24,.42,-.78,.14,-.74),t.quadraticCurveTo(.04,-.72,0,-.6),t.quadraticCurveTo(-.04,-.72,-.14,-.74),t.bezierCurveTo(-.42,-.78,-.5,-.24,0,-.04),t.closePath(),t.restore()};J(e,[{p:jp([[.02,.1],[.1,.5],[.3,.78]]),stroke:`#12862b`,lw:.12},...[0,1,2,3].map(e=>({p:n(e),fill:`#22b53e`})),...[0,1,2,3].map(e=>({p:jp([[0,0],[Math.sin(e*Math.PI/2+Math.PI/4)*.46,-Math.cos(e*Math.PI/2+Math.PI/4)*.46]]),stroke:`#8dff8a`,lw:.05,bare:!0}))],t.accent,.12)},apple:(e,t)=>{J(e,[{p:jp([[0,-.34],[.08,-.72]]),stroke:`#6b3a12`,lw:.11},{p:Mp(.33,-.6,.24,.11,-.5),fill:t.accent},{p:e=>{e.beginPath(),e.moveTo(0,-.34),e.bezierCurveTo(.3,-.6,.78,-.48,.72,.04),e.bezierCurveTo(.68,.5,.36,.8,.15,.72),e.bezierCurveTo(.07,.69,-.07,.69,-.15,.72),e.bezierCurveTo(-.36,.8,-.68,.5,-.72,.04),e.bezierCurveTo(-.78,-.48,-.3,-.6,0,-.34),e.closePath()},fill:`#ffffff`},{p:Mp(-.36,-.12,.09,.18,.4),fill:kp(t.base,.22),bare:!0}],t.dark,.14)},bomb:(e,t)=>{let n=[];n.push([-.62,-.2],[-.1,.02]);for(let e=0;e<=12;e++){let t=e/12,r=t*Math.PI;n.push([-.1-(1-Math.cos(r))*.26,.02+Math.sin(r)*.3-t*.22])}let r=n,i=Lp(n);J(e,[{p:Ap(r),fill:t.accent},{p:Ap(i),fill:t.accent},{p:Np(0,.84,.3,-2.3,-.84),stroke:t.accent,lw:.1},{p:q(-.3,.1,.09),fill:t.dark,bare:!0},{p:q(.3,.1,.09),fill:t.dark,bare:!0}],t.dark,.1)},cactus:(e,t)=>{e.strokeStyle=kp(t.dark,.75),e.lineWidth=.08,e.beginPath(),e.moveTo(0,-.88),e.lineTo(0,.88),e.stroke(),e.beginPath(),e.ellipse(0,0,.46,.9,0,0,Cp),e.stroke(),e.beginPath(),e.ellipse(0,0,.86,.94,0,-Math.PI*.36,Math.PI*.36),e.stroke(),e.beginPath(),e.ellipse(0,0,.86,.94,0,Math.PI*.64,Math.PI*1.36),e.stroke(),e.strokeStyle=t.accent,e.lineWidth=.06;for(let[t,n]of[[0,-.2],[0,.3],[0,.72],[-.44,-.2],[-.44,.3],[.44,-.2],[.44,.3],[-.8,.06],[.8,.06]])for(let r of[-.6,0,.6])e.beginPath(),e.moveTo(t,n),e.lineTo(t+Math.sin(r)*.11,n-Math.cos(r)*.11),e.stroke();let n=-.66,r=[];for(let e=0;e<5;e++){let t=-Math.PI/2+e*Cp/5;r.push({p:q(Math.cos(t)*.13,n+Math.sin(t)*.13,.12),fill:`#ff4fa8`})}r.push({p:q(0,n,.08),fill:`#ffe14a`,bare:!0}),J(e,r,t.dark,.1)},cannon:(e,t)=>{let n=t.accent,r=Op(t.dark,.3);e.save(),e.translate(.02,-.08),e.rotate(-.5),J(e,[{p:q(-.62,0,.12),fill:n},{p:Ap([[-.55,-.3],[.52,-.22],[.52,.22],[-.55,.3]]),fill:n,deco:e=>{e.fillStyle=kp(t.dark,.35),e.fillRect(-.3,-.4,.09,.8),e.fillRect(.12,-.4,.09,.8)}},{p:Fp(.46,-.3,.2,.6,.06),fill:n},{p:Mp(.66,0,.07,.19),fill:`#2a0e00`,bare:!0}],r,.13),e.restore();let i=-.12,a=.38;J(e,[{p:q(i,a,.34),fill:`#5a1d00`},{p:q(i,a,.27),stroke:n,lw:.07,bare:!0},...[0,1,2].map(e=>({p:jp([[i+Math.cos(e*Math.PI/3)*.27,a+Math.sin(e*Math.PI/3)*.27],[i-Math.cos(e*Math.PI/3)*.27,a-Math.sin(e*Math.PI/3)*.27]]),stroke:n,lw:.06,bare:!0})),{p:q(i,a,.08),fill:n,bare:!0}],r,.13)},conductor:(e,t)=>{let n=`#d9dee8`,r=[];for(let e=0;e<8;e++){let t=e*Cp/8+Math.PI/8;r.push({p:jp([[Math.cos(t)*.2,Math.sin(t)*.2],[Math.cos(t)*.62,Math.sin(t)*.62]]),stroke:n,lw:.09,bare:!0})}J(e,[{p:q(0,0,.86),stroke:t.accent,lw:.11},{p:q(0,0,.68),stroke:n,lw:.15},...r,{p:e=>{e.beginPath(),e.arc(0,0,.62,Math.PI/2-.85,Math.PI/2+.85),e.closePath()},fill:n,bare:!0},{p:q(0,0,.27),fill:t.accent},{p:q(0,0,.27),stroke:`#ffffff`,lw:.07,bare:!0},{p:q(0,-0,.08),fill:`#ffffff`,bare:!0}],t.dark,.1)},dice:(e,t)=>{let n=Ep(t.base,t.dark,.3),r=(r,i,a,o,s)=>{J(e,[{p:Ip(r,i,o,Fp(-a/2,-a/2,a,a,a*.22)),fill:t.accent},...s.map(([e,t])=>({p:Ip(r,i,o,q(e*a*.27,t*a*.27,a*.105)),fill:n,bare:!0}))],t.dark,.12)};r(-.34,-.2,.74,-.35,[[-1,-1],[0,0],[1,1]]),r(.38,.22,.7,.42,[[-1,-1],[1,-1],[-1,1],[1,1]])},fibonacci:(e,t)=>{J(e,[{p:Mp(0,0,.5,.38),stroke:t.accent,lw:.16},{p:jp([[0,-.84],[0,.84]]),stroke:t.accent,lw:.18},{p:jp([[-.16,-.84],[.16,-.84]]),stroke:t.accent,lw:.11},{p:jp([[-.16,.84],[.16,.84]]),stroke:t.accent,lw:.11}],Op(t.dark,.2),.14)},icecone:(e,t)=>{let n=Op(t.dark,.45),r=`#2a6fff`;J(e,[{p:Ap([[-.42,-.08],[.42,-.08],[0,.92]]),fill:`#f2b55c`,deco:e=>{e.strokeStyle=`#b5711f`,e.lineWidth=.05;for(let t=-4;t<=4;t++)e.beginPath(),e.moveTo(t*.2-.6,-.1),e.lineTo(t*.2+.6,1),e.moveTo(t*.2+.6,-.1),e.lineTo(t*.2-.6,1),e.stroke()}},{p:q(0,-.36,.44),fill:r},{p:q(-.32,-.08,.15),fill:r},{p:q(0,-.04,.15),fill:r},{p:q(.32,-.08,.15),fill:r},{p:Mp(-.16,-.54,.13,.08,-.5),fill:`rgba(255,255,255,0.85)`,bare:!0}],n,.14)},laser:(e,t,n)=>{(e=>{e.beginPath();for(let t=0;t<=70;t++){let n=t/70,r=n*Math.PI*3.4,i=.12+n*.76,a=Math.cos(r)*i,o=Math.sin(r)*i;t===0?e.moveTo(a,o):e.lineTo(a,o)}})(e),e.strokeStyle=t.dark,e.lineWidth=.24,e.stroke(),e.shadowColor=t.accent,e.shadowBlur=n*.22,e.strokeStyle=t.accent,e.lineWidth=.14,e.stroke(),e.shadowBlur=0,e.strokeStyle=`#ffe6fd`,e.lineWidth=.05,e.stroke()},spear:(e,t)=>{e.rotate(Math.PI/4);let n=Op(t.base,.35);J(e,[{p:jp([[0,.9],[0,-.3]]),stroke:t.accent,lw:.17},{p:Ap([[0,-.96],[.3,-.5],[.09,-.26],[-.09,-.26],[-.3,-.5]]),fill:t.accent},{p:jp([[0,-.88],[0,-.36]]),stroke:kp(t.dark,.4),lw:.05,bare:!0},{p:Fp(-.14,-.3,.28,.12,.03),fill:n,bare:!0},{p:Fp(-.12,.14,.24,.18,.03),fill:n,bare:!0}],t.dark,.14)},wdc:(e,t)=>{let n=.66;e.fillStyle=kp(t.dark,.35);for(let t=0;t<3;t++)for(let r=0;r<3;r++)(t+r)%2==0&&e.fillRect(-.66+t*2*n/3,-.66+r*2*n/3,2*n/3,2*n/3);Pp(e,-.66,-.66,2*n,2*n,.1),e.strokeStyle=t.accent,e.lineWidth=.07,e.stroke(),e.lineJoin=`miter`,J(e,[{p:jp([[-.36,-.44],[.38,-.44],[-.04,.5]]),stroke:t.accent,lw:.25}],t.dark,.16)},acid:(e,t)=>{J(e,[{p:e=>{e.beginPath(),e.moveTo(0,-.88),e.bezierCurveTo(.1,-.7,.36,-.44,.36,-.18),e.bezierCurveTo(.36,.04,.2,.18,0,.18),e.bezierCurveTo(-.2,.18,-.36,.04,-.36,-.18),e.bezierCurveTo(-.36,-.44,-.1,-.7,0,-.88),e.closePath()},fill:t.accent},{p:e=>{e.beginPath(),e.moveTo(-.66,.56),e.bezierCurveTo(-.66,.36,-.3,.4,-.1,.38),e.bezierCurveTo(.2,.35,.68,.36,.66,.56),e.bezierCurveTo(.64,.76,.2,.74,0,.76),e.bezierCurveTo(-.3,.78,-.66,.74,-.66,.56),e.closePath()},fill:t.accent},{p:q(.56,-.38,.13),fill:t.accent},{p:q(-.58,-.12,.1),fill:t.accent},{p:Mp(-.13,-.24,.07,.15,.3),fill:`rgba(255,255,255,0.85)`,bare:!0}],t.dark,.14)},axe:(e,t)=>{e.translate(.16,.02),e.rotate(.55),J(e,[{p:jp([[0,.86],[0,-.7]]),stroke:`#f0d29a`,lw:.17},{p:e=>{e.beginPath(),e.moveTo(.14,-.72),e.lineTo(.14,-.42),e.lineTo(-.2,-.36),e.lineTo(-.5,-.06),e.quadraticCurveTo(-.86,-.4,-.5,-.76),e.lineTo(-.2,-.64),e.closePath()},fill:t.accent},{p:e=>{e.beginPath(),e.moveTo(-.5,-.06),e.quadraticCurveTo(-.86,-.4,-.5,-.76)},stroke:`#ffffff`,lw:.07,bare:!0}],Op(t.dark,.2),.14)},bigspike:(e,t)=>{J(e,Bp(t.accent,`#b5e6c0`,0),Op(t.dark,.2),.14)},blade:(e,t)=>{e.rotate(Math.PI/4);let n=`#ffcf3a`;J(e,[{p:Ap([[0,-.94],[.12,-.78],[.12,.24],[-.12,.24],[-.12,-.78]]),fill:t.accent},{p:Fp(-.36,.22,.72,.13,.05),fill:n},{p:Fp(-.065,.34,.13,.4,.04),fill:`#3a2a1a`},{p:q(0,.8,.1),fill:n},{p:jp([[0,-.78],[0,.16]]),stroke:kp(t.dark,.45),lw:.045,bare:!0}],Op(t.dark,.2),.13)},bow:(e,t)=>{e.rotate(Math.PI/4),J(e,[{p:jp([[-.7,.3],[0,.6],[.7,.3]]),stroke:t.accent,lw:.05},{p:e=>{e.beginPath(),e.moveTo(-.7,.3),e.quadraticCurveTo(0,-.86,.7,.3)},stroke:`#4a2a08`,lw:.14},{p:jp([[0,.74],[0,-.62]]),stroke:t.accent,lw:.08},{p:Ap([[0,-.94],[.16,-.6],[-.16,-.6]]),fill:`#e8edf5`},{p:Ap([[0,.5],[.15,.66],[.15,.86],[0,.72]]),fill:`#e8323a`},{p:Ap([[0,.5],[-.15,.66],[-.15,.86],[0,.72]]),fill:`#e8323a`}],Op(t.dark,.3),.12)},burst:(e,t)=>{let n=[];for(let e=0;e<16;e++){let t=-Math.PI/2+e*Math.PI/8,r=e%2?.26:e%4==0?.9:.55;n.push([Math.cos(t)*r,Math.sin(t)*r])}J(e,[{p:Ap(n),fill:t.accent},{p:q(0,0,.2),fill:`#ffffff`,bare:!0}],t.dark,.14)},cell:(e,t)=>{J(e,[{p:q(0,0,.8),stroke:t.accent,lw:.1},{p:Mp(-.4,.3,.13,.08,.6),fill:`#4fae4a`,bare:!0},{p:Mp(.42,.38,.11,.07,-.4),fill:`#4fae4a`,bare:!0},{p:Mp(-.36,-.42,.1,.07,-.7),fill:`#4fae4a`,bare:!0},{p:q(.08,-.04,.36),fill:`#3c9a38`},{p:q(.16,-.12,.13),fill:t.accent,bare:!0}],t.dark,.12)},charge:(e,t)=>{let n=[0,1,2,3].map(e=>{let n=e*Math.PI/2;return{p:jp([[Math.cos(n)*.56,Math.sin(n)*.56],[Math.cos(n)*.92,Math.sin(n)*.92]]),stroke:t.accent,lw:.11}});J(e,[{p:q(0,0,.72),stroke:t.accent,lw:.12},{p:q(0,0,.42),stroke:t.accent,lw:.12},{p:q(0,0,.15),fill:t.accent},...n],t.dark,.12)},electric:(e,t,n)=>{Ap(zp(Rp,1.05))(e),e.strokeStyle=t.dark,e.lineWidth=.16,e.stroke(),e.shadowColor=t.accent,e.shadowBlur=n*.18,e.fillStyle=t.accent,e.fill(),e.shadowBlur=0,Ap(zp(Rp,.45,-.06,-.06))(e),e.fillStyle=`rgba(255,255,255,0.7)`,e.fill()},electroking:(e,t)=>{let n=t.accent;J(e,[{p:Ap([[-.74,.42],[-.74,-.24],[-.38,.06],[0,-.52],[.38,.06],[.74,-.24],[.74,.42]]),fill:n},{p:Fp(-.78,.38,1.56,.2,.06),fill:n},{p:q(-.74,-.32,.1),fill:n},{p:q(0,-.6200000000000001,.11),fill:n},{p:q(.74,-.32,.1),fill:n},{p:Ap(zp(Rp,.38,0,.1)),fill:t.base,bare:!0},{p:Fp(-.78,.38,1.56,.2,.06),fill:Op(n,.12),bare:!0}],Op(t.dark,.2),.13)},frost:(e,t)=>{let n=[];for(let e=0;e<6;e++){let r=e*Math.PI/3,i=(e,t)=>[e*Math.cos(r)-t*Math.sin(r),e*Math.sin(r)+t*Math.cos(r)];n.push({p:jp([i(0,0),i(0,-.86)]),stroke:t.accent,lw:.13}),n.push({p:jp([i(-.24,-.72),i(0,-.5),i(.24,-.72)]),stroke:t.accent,lw:.11})}J(e,n,t.dark,.13)},hook:(e,t)=>{e.translate(.12,0),J(e,[{p:q(.15,-.66,.16),stroke:t.accent,lw:.1},{p:e=>{e.beginPath(),e.moveTo(.15,-.5),e.lineTo(.15,.24),e.arc(-.16,.24,.31,0,Math.PI,!1),e.lineTo(-.47,.02)},stroke:t.accent,lw:.17},{p:Ap([[-.47,-.22],[-.62,.06],[-.37,.06]]),fill:t.accent}],Op(t.dark,.3),.13)},machinegun:(e,t)=>{let n=t.accent,r=[];for(let e of[-.4,0,.4]){let t=e===0?-.08:.04;r.push({p:n=>{n.beginPath(),n.moveTo(e-.14,t-.06),n.bezierCurveTo(e-.14,t-.42,e-.04,t-.6,e,t-.64),n.bezierCurveTo(e+.04,t-.6,e+.14,t-.42,e+.14,t-.06),n.closePath()},fill:`#e0782c`}),r.push({p:Fp(e-.14,t-.08,.28,.58,.03),fill:n}),r.push({p:Fp(e-.165,t+.46,.33,.1,.03),fill:Op(n,.15)})}J(e,r,Op(t.dark,.2),.12)},poisonspike:(e,t)=>{let n=Bp(t.accent,`#4fc21e`,-.08);n.push({p:e=>{e.beginPath(),e.moveTo(0,.5),e.bezierCurveTo(.06,.6,.13,.66,.13,.74),e.arc(0,.74,.13,0,Math.PI,!1),e.bezierCurveTo(-.13,.66,-.06,.6,0,.5),e.closePath()},fill:t.accent}),J(e,n,Op(t.dark,.25),.14)},range:(e,t)=>{J(e,[{p:q(0,0,.78),fill:kp(t.accent,.3),bare:!0},{p:q(0,0,.78),stroke:t.accent,lw:.11},{p:q(0,0,.13),fill:t.accent}],kp(t.dark,.85),.12)},ray:(e,t,n)=>{e.translate(-.02,-.06);let r=-Math.PI/4,i=-.26,a=.42,o=e=>[i+Math.cos(r)*e,a+Math.sin(r)*e],s=Op(t.dark,.2);jp([o(.55),o(1.18)])(e),e.shadowColor=`#ff6a9a`,e.shadowBlur=n*.25,e.strokeStyle=`#ff9ab8`,e.lineWidth=.32,e.stroke(),e.shadowBlur=0,e.strokeStyle=`#ffffff`,e.lineWidth=.15,e.stroke();let[c,l]=o(1.18),u=[];for(let e=0;e<8;e++){let t=e*Math.PI/4+Math.PI/4,n=e%2?.07:.2;u.push([c+Math.cos(t)*n,l+Math.sin(t)*n])}Ap(u)(e),e.fillStyle=`#ffffff`,e.fill(),J(e,[{p:jp([o(0),o(.62)]),stroke:t.accent,lw:.22},{p:Np(i,a,.36,Math.PI,Cp),fill:t.accent},{p:Ap([[-.68,.7],[.16,.7],[.04,a],[-.56,a]]),fill:t.accent},{p:q(i,.38,.1),fill:t.base,bare:!0}],s,.14)},reforge:(e,t)=>{e.rotate(Math.PI/4);let n=`#3b4252`;J(e,[{p:jp([[0,.88],[0,-.4]]),stroke:t.accent,lw:.18},{p:Fp(-.5,-.76,1,.4,.06),fill:n},{p:Fp(-.6,-.8,.18,.48,.05),fill:n},{p:Fp(-.42,-.72,.84,.1,.04),fill:`#6c7890`,bare:!0}],Op(t.dark,.45),.1)},snake:(e,t)=>{let n=`#ffd21a`,r=e=>Ip(e*.38,-.22,-e*.42,e=>{e.beginPath(),e.moveTo(-.3,0),e.quadraticCurveTo(0,-.34,.3,0),e.quadraticCurveTo(0,.34,-.3,0),e.closePath()}),i=`#e0202a`;J(e,[{p:jp([[0,.34],[0,.64],[-.17,.84]]),stroke:i,lw:.09},{p:jp([[0,.64],[.17,.84]]),stroke:i,lw:.09}],`#7a0a10`,.06),J(e,[{p:r(-1),fill:n},{p:r(1),fill:n},{p:Mp(-.38,-.22,.05,.15,.42),fill:`#111111`,bare:!0},{p:Mp(.38,-.22,.05,.15,-.42),fill:`#111111`,bare:!0},{p:Np(0,-.5,.86,.37*Math.PI,.63*Math.PI),stroke:t.accent,lw:.06,bare:!0},{p:q(-.1,.12,.035),fill:t.accent,bare:!0},{p:q(.1,.12,.035),fill:t.accent,bare:!0}],t.accent,.12)},spider:(e,t)=>{e.strokeStyle=t.accent,e.lineWidth=.085;for(let t=0;t<8;t++){let n=t/8*Cp;e.beginPath(),e.moveTo(0,0),e.lineTo(Math.cos(n)*.95,Math.sin(n)*.95),e.stroke()}for(let t of[.32,.6,.88]){e.beginPath();for(let n=0;n<=8;n++){let r=n/8*Cp,i=Math.cos(r)*t,a=Math.sin(r)*t;if(n===0)e.moveTo(i,a);else{let r=(n-.5)/8*Cp;e.quadraticCurveTo(Math.cos(r)*t*.8,Math.sin(r)*t*.8,i,a)}}e.stroke()}e.fillStyle=t.accent,e.beginPath(),e.arc(0,0,.13,0,Cp),e.fill()},thief:(e,t)=>{let n=`#ffcf3a`,r=e=>[{p:Ip(0,0,e,Ap([[0,-.92],[.12,-.72],[.1,.16],[-.1,.16],[-.12,-.72]])),fill:t.accent},{p:Ip(0,0,e,Fp(-.26,.14,.52,.11,.04)),fill:n},{p:Ip(0,0,e,Fp(-.055,.24,.11,.36,.03)),fill:`#3a2a6a`},{p:Ip(0,0,e,q(0,.66,.08)),fill:n}],i=Op(t.dark,.3);J(e,r(-.62),i,.12),J(e,r(.62),i,.12)},vampire:(e,t)=>{J(e,[{p:e=>{e.beginPath();for(let t of[1,-1])e.moveTo(t*.06,-.12),e.quadraticCurveTo(t*.45,-.46,t*.9,-.3),e.quadraticCurveTo(t*.72,-.12,t*.64,.06),e.quadraticCurveTo(t*.5,-.06,t*.36,.08),e.quadraticCurveTo(t*.22,-.02,t*.06,.24),e.closePath()},fill:t.accent},{p:Mp(0,.04,.15,.27),fill:t.accent},{p:q(0,-.22,.14),fill:t.accent},{p:Ap([[-.13,-.26],[-.13,-.48],[-.02,-.33]]),fill:t.accent},{p:Ap([[.13,-.26],[.13,-.48],[.02,-.33]]),fill:t.accent},{p:q(-.055,-.22,.03),fill:t.base,bare:!0},{p:q(.055,-.22,.03),fill:t.base,bare:!0}],t.dark,.12)},virus:(e,t)=>{let n=[];for(let e=0;e<8;e++){let r=e*Cp/8+.2;n.push({p:jp([[Math.cos(r)*.4,Math.sin(r)*.4],[Math.cos(r)*.74,Math.sin(r)*.74]]),stroke:t.accent,lw:.09}),n.push({p:q(Math.cos(r)*.79,Math.sin(r)*.79,.11),fill:t.accent})}n.push({p:q(0,0,.5),fill:t.accent});let r=Ep(t.accent,t.base,.55);n.push({p:q(-.16,-.12,.11),fill:r,bare:!0}),n.push({p:q(.18,.12,.13),fill:r,bare:!0}),n.push({p:q(.16,-.22,.06),fill:r,bare:!0}),J(e,n,t.dark,.12)},zone:(e,t)=>{let n=.62,r=.16,i=[{p:Fp(-.62,-.62,2*n,2*n,.04),fill:kp(t.accent,.22),bare:!0}];for(let[e,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])i.push({p:jp([[e*n,r*.32],[e*n,r*n],[e*.32,r*n]]),stroke:t.accent,lw:.13});for(let[e,a,o,s]of[[-.16,-.62,r,-.62],[-.16,n,r,n],[-.62,-.16,-.62,r],[n,-.16,n,r]])i.push({p:jp([[e,a],[o,s]]),stroke:t.accent,lw:.13});J(e,i,t.dark,.12)}};function Hp(e,t,n,r,i){e.save(),e.translate(n,r),e.scale(i,i),e.lineCap=`round`,e.lineJoin=`round`,Vp[t](e,K[t],i),e.restore()}function Up(e,t,n,r,i){let a=K[t];switch(e.save(),e.translate(n,r),e.scale(i,i),e.lineCap=`round`,e.lineJoin=`round`,t){case`vampire`:{let t=e=>Ap([[e*.8,-.5],[e*.2,-.88],[e*.74,-1.3]]),n=e=>Ap([[e*.68,-.68],[e*.4,-.86],[e*.67,-1.12]]);J(e,[{p:t(-1),fill:a.base},{p:t(1),fill:a.base},{p:n(-1),fill:`#ff9aa4`,bare:!0},{p:n(1),fill:`#ff9aa4`,bare:!0}],Op(a.dark,.3),.07);break}case`bomb`:{jp([[0,-.98],[.06,-1.12],[.24,-1.18],[.38,-1.12]])(e),e.strokeStyle=`#2a2230`,e.lineWidth=.13,e.stroke(),e.strokeStyle=`#d9c7a0`,e.lineWidth=.07,e.stroke(),J(e,[{p:Fp(-.22,-1.08,.44,.26,.06),fill:`#8a8fb3`},{p:Fp(-.16,-1.04,.1,.18,.03),fill:`#c3c7e0`,bare:!0}],`#1a1430`,.07);let t=[];for(let e=0;e<16;e++){let n=e*Math.PI/8,r=e%2?.06:.17;t.push([.4+Math.cos(n)*r,-1.13+Math.sin(n)*r])}J(e,[{p:Ap(t),fill:`#ffb21a`},{p:q(.4,-1.13,.06),fill:`#fff6a0`,bare:!0}],`#c2410c`,.04);break}case`apple`:J(e,[{p:jp([[0,-.85],[.06,-1.18]]),stroke:`#6b3a12`,lw:.1},{p:Mp(.32,-1.08,.27,.12,-.45),fill:a.accent},{p:jp([[.1,-.98],[.52,-1.18]]),stroke:Op(a.accent,.3),lw:.03,bare:!0}],`#1f5a10`,.06);break;case`cactus`:{let t=[];for(let e=0;e<16;e++){let n=e/16*Cp+.1,r=1.17,i=.07,o=[Math.cos(n-i)*.92,Math.sin(n-i)*.92],s=[Math.cos(n)*r,Math.sin(n)*r],c=[Math.cos(n+i)*.92,Math.sin(n+i)*.92];t.push({p:Ap([o,s,c]),fill:a.accent})}J(e,t,Op(a.dark,.2),.05);break}case`shackles`:case`beam`:case`chess`:case`glass`:case`harpoon`:case`hive`:case`potion`:case`verity`:case`cannon`:case`conductor`:case`dice`:case`fibonacci`:case`icecone`:case`laser`:case`spear`:case`wdc`:case`acid`:case`axe`:case`bigspike`:case`blade`:case`bow`:case`burst`:case`cell`:case`charge`:case`electric`:case`electroking`:case`frost`:case`hook`:case`machinegun`:case`poisonspike`:case`range`:case`ray`:case`reforge`:case`snake`:case`spider`:case`thief`:case`virus`:case`zone`:break;default:throw Error(`unknown ball ${String(t)}`)}e.restore()}function Wp(e){return e===`vampire`?.07:e===`bomb`||e===`apple`?.05:0}var Gp=new Map;function Kp(e,t=160){let n=`${e}:${t}`,r=Gp.get(n);if(r)return r;let i=K[e],a=document.createElement(`canvas`);a.width=a.height=t;let o=a.getContext(`2d`),s=t*.4,c=t/2,l=t/2+Wp(e)*t;Up(o,e,c,l,s);let u=o.createRadialGradient(c-s*.35,l-s*.4,s*.1,c,l,s);u.addColorStop(0,Dp(i.base,.35)),u.addColorStop(.55,i.base),u.addColorStop(1,i.dark),o.fillStyle=u,o.beginPath(),o.arc(c,l,s,0,Cp),o.fill(),o.save(),o.beginPath(),o.arc(c,l,s,0,Cp),o.clip(),Hp(o,e,c,l,s*(e===`chess`?1:wp));let d=o.createRadialGradient(c-s*.2,l-s*.25,s*.55,c,l,s*1.05);d.addColorStop(0,`rgba(0,0,0,0)`),d.addColorStop(1,kp(i.dark,.55)),o.fillStyle=d,o.fillRect(c-s,l-s,s*2,s*2);let f=Dp(i.base,.45);o.globalCompositeOperation=`lighter`;let p=o.createRadialGradient(c-s*.22,l-s*.24,s*.86,c-s*.1,l-s*.1,s*1.14);p.addColorStop(0,kp(f,0)),p.addColorStop(.75,kp(f,.55)),p.addColorStop(1,kp(f,.95)),o.fillStyle=p,o.fillRect(c-s,l-s,s*2,s*2);let m=o.createRadialGradient(c,l+s*1.05,0,c,l+s*1.05,s*.8);m.addColorStop(0,kp(f,.4)),m.addColorStop(1,kp(f,0)),o.fillStyle=m,o.fillRect(c-s,l,s*2,s),o.globalCompositeOperation=`source-over`;let h=o.createRadialGradient(c-s*.38,l-s*.48,0,c-s*.38,l-s*.48,s*.62);h.addColorStop(0,`rgba(255,255,255,0.6)`),h.addColorStop(1,`rgba(255,255,255,0)`),o.fillStyle=h,o.fillRect(c-s,l-s,s*2,s*2),o.save(),o.translate(c-s*.42,l-s*.58),o.rotate(-.62),o.scale(1,.48);let g=o.createRadialGradient(0,0,s*.08,0,0,s*.3);g.addColorStop(0,`rgba(255,255,255,1)`),g.addColorStop(.7,`rgba(255,255,255,0.9)`),g.addColorStop(1,`rgba(255,255,255,0)`),o.fillStyle=g,o.beginPath(),o.arc(0,0,s*.3,0,Cp),o.fill(),o.restore(),o.restore(),o.beginPath(),o.arc(c,l,s-Math.max(.5,s*.015),0,Cp),o.strokeStyle=Op(i.dark,.45),o.lineWidth=Math.max(1,s*.05),o.stroke();let _=a.toDataURL();return Gp.set(n,_),_}var qp=new Map;function Jp(e){let t=qp.get(e);if(t)return t;let n=K[e],r=document.createElement(`canvas`);r.width=1024,r.height=512;let i=r.getContext(`2d`);if(i.fillStyle=n.base,i.fillRect(0,0,r.width,r.height),e===`chess`){i.fillStyle=n.accent;for(let e=0;e<8;e++)for(let t=0;t<4;t++)(e+t)%2==1&&i.fillRect(e*128,t*128,128,128)}else Yp(i,e,n.base);return qp.set(e,r),r}function Yp(e,t,n){let r=document.createElement(`canvas`);r.width=r.height=512,Hp(r.getContext(`2d`),t,256,256,256*wp),Xp(e,r,n)}function Xp(e,t,n){let r=1024,i=t.width,a=t.getContext(`2d`).getImageData(0,0,i,i).data,o=e.getImageData(0,0,r,512),s=o.data,[c,l,u]=Tp(n);for(let e=0;e<512;e++){let t=(e+.5)/512*Math.PI,n=Math.sin(t),o=Math.cos(t);for(let t=0;t<r/2;t++){let d=(t+.5)/r*Cp;if(Math.sin(d)*n<=0)continue;let f=(-Math.cos(d)*n+1)/2*i-.5,p=(1-o)/2*i-.5,m=Math.max(0,Math.min(i-2,Math.floor(f))),h=Math.max(0,Math.min(i-2,Math.floor(p))),g=Math.min(1,Math.max(0,f-m)),_=Math.min(1,Math.max(0,p-h)),v=(h*i+m)*4,y=v+4,b=v+i*4,x=b+4,S=(1-g)*(1-_),C=g*(1-_),w=(1-g)*_,T=g*_,E=a[v+3]*S,D=a[y+3]*C,O=a[b+3]*w,k=a[x+3]*T,A=E+D+O+k;if(A<=0)continue;let j=1-A/255,ee=(e*r+t)*4;for(let e=0;e<3;e++){let t=(a[v+e]*E+a[y+e]*D+a[b+e]*O+a[x+e]*k)/255;s[ee+e]=t+(e===0?c:e===1?l:u)*j}s[ee+3]=255}}e.putImageData(o,0,0)}var Zp=new Map;function Qp(e){let t=e.join(`+`),n=Zp.get(t);if(n)return n;let r;if(e.length===1)r=Jp(e[0]);else{let[t,n]=[K[e[0]],K[e[1]]];r=document.createElement(`canvas`),r.width=1024,r.height=512;let i=r.getContext(`2d`);i.fillStyle=t.base,i.fillRect(0,0,512,512),i.fillStyle=n.base,i.fillRect(512,0,512,512);let a=document.createElement(`canvas`);a.width=a.height=512;let o=a.getContext(`2d`);o.fillStyle=t.base,o.fillRect(0,0,256,512),o.fillStyle=n.base,o.fillRect(256,0,256,512),o.save(),o.beginPath(),o.rect(0,0,256,512),o.clip(),Hp(o,t.id,148.48,256,97.28),o.restore(),o.save(),o.beginPath(),o.rect(256,0,256,512),o.clip(),Hp(o,n.id,363.52,256,97.28),o.restore(),o.fillStyle=`#ffffff`,o.fillRect(250,0,12,512),Xp(i,a,t.base)}let i=new co(r);return i.colorSpace=mn,i.anisotropy=4,Zp.set(t,i),i}function $p(e,t=``){return!e||!e.length?`<span class="q ${t}">?</span>`:e.length===1?`<img class="${t}" src="${Kp(e[0],160)}" alt="">`:`<span class="fz ${t}"><img src="${Kp(e[0],128)}" alt=""><b>+</b><img src="${Kp(e[1],128)}" alt=""></span>`}var em=256,tm=8,nm=4,Y={glow:0,flash:1,streak:2,smokeA:3,smokeB:4,smokeC:5,ring:6,sphere:7,flame:8,shard:9,glint:10,orb:11,rect:12,curl:13,arc:14,drop:15,snow:16,slash:17,crown:18,bubble:19,leaf:20,star:21,plus:22,chunk:23,cube:24,link:25,needle:26,strand:27,sigil:28,lens:29,embers:30,crack:31},rm=new Uint8Array(512);{let e=1234567,t=Array.from({length:256},(e,t)=>t);for(let n=255;n>0;n--){e=e*16807%0x7fffffff;let r=e%(n+1);[t[n],t[r]]=[t[r],t[n]]}for(let e=0;e<512;e++)rm[e]=t[e&255]}var im=(e,t)=>rm[rm[e&255]+(t&255)]/255;function am(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=im(n,r)+(im(n+1,r)-im(n,r))*o;return c+(im(n,r+1)+(im(n+1,r+1)-im(n,r+1))*o-c)*s}function om(e,t,n=4){let r=.5,i=0,a=0;for(let o=0;o<n;o++)i+=am(e,t)*r,a+=r,e=e*2.03+17.1,t=t*2.03+9.7,r*=.5;return i/a}var sm=e=>e<0?0:e>1?1:e,cm=(e,t,n)=>{let r=sm((n-e)/(t-e));return r*r*(3-2*r)},lm=(e,t,n)=>am(Math.cos(e)*t+n+40,Math.sin(e)*t+n*1.7+40),um=e=>()=>(e=e*16807%0x7fffffff)/0x7fffffff,dm=e=>{let t=um(e),n=[[0,0,.5],...Array.from({length:13},()=>{let e=t()*6.283,n=.22+t()*.32;return[Math.cos(e)*n,Math.sin(e)*n,.2+t()*.17]})];return(t,r,i)=>{let a=t+(om(t*3.2+e,r*3.2,3)-.5)*.3,o=r+(om(t*3.2,r*3.2+e,3)-.5)*.3,s=-1,c=.6,l=0;for(let[e,t,r]of n){let n=(a-e)/r,i=(o-t)/r,u=n*n+i*i;if(l=Math.max(l,cm(1.12,.5,Math.sqrt(u))),u>=1)continue;let d=Math.sqrt(1-u)*r;d>s&&(s=d,c=.62-n*.2-i*.3+Math.sqrt(1-u)*.14)}return[sm(c*(.9+om(t*5+e,r*5,2)*.2)),l*cm(.99,.8,i)*.96]}},fm={glow:(e,t,n)=>[1,Math.max(0,Math.exp(-n*n*4.6)*.75+Math.exp(-n*n*22)*.25-.011)*cm(1,.8,n)],flash:(e,t,n,r)=>{let i=.2+1.53*(lm(r,3.1,3)*.6+lm(r,9,11)*.4)**2.1;return[1,sm(sm(1-n/Math.min(1,i))**1.25*1.25+Math.exp(-n*n*16)*1.1+Math.exp(-n*n*5)*.28)*cm(1,.85,n)]},smokeA:dm(431),smokeB:dm(2177),smokeC:dm(63101),ring:(e,t,n,r)=>{let i=.88+(lm(r,3.5,5)-.5)*.022+(lm(r,14,2)-.5)*.012,a=Math.max(0,cm(.28,.75,lm(r,1.7,8))*1.15+(lm(r,12,4)-.5)*.35),o=n-i,s=Math.exp(-(o*o)/26e-5),c=o<0?Math.exp(o*11)*.34:Math.exp(-o*34)*.4;return[1,sm(s*a*1.1+c*a)*cm(1,.96,n)]},sphere:(e,t,n)=>{let r=n-.8;return[1,r<0?sm((n/.8)**5*.95+.06):Math.exp(-r*17)*.95*cm(1,.9,n)]},flame:(e,t,n)=>{let r=(1-t)/2,i=.62*sm(1-r)**.8*cm(0,.22,r)+.02,a=(om(r*2.4,3.3,3)-.5)*.9*r,o=om(e*3+7,t*2.2+2,4),s=Math.abs(e-a)/i;return[.65+.35*cm(.9,0,s),cm(1.05,.25,s+(o-.5)*1.1)*cm(1,.9,n)]},crown:(e,t,n,r)=>{let i=lm(r,6.5,2),a=lm(r,15,31),o=.62+.36*i,s=.42+.16*a,c=cm(s,s+.08,n)*cm(o,o-.1,n);return[.75+.25*a,sm(c*cm(.38,.6,i*.6+a*.4)*1.25)]},lens:(e,t,n)=>{let r=Math.exp(-Math.abs(t)*46)*sm(1-Math.abs(e))**1.8,i=Math.exp(-Math.abs(e)*60)*sm(1-Math.abs(t)*1.5)**2.2;return[1,sm(r*.95+i*.8+Math.exp(-n*n*34)*1.1+Math.exp(-n*n*7)*.16)]}},pm=Math.PI*2;function mm(e,t,n){e.beginPath(),t.forEach(([t,n],r)=>r?e.lineTo(t,n):e.moveTo(t,n)),e.closePath(),e.fillStyle=n,e.fill()}var hm={streak:[e=>{let t=e.createLinearGradient(14,0,242,0);t.addColorStop(0,`rgba(255,255,255,0)`),t.addColorStop(.72,`rgba(255,255,255,.95)`),t.addColorStop(1,`#fff`),e.fillStyle=t,e.beginPath(),e.moveTo(14,128),e.quadraticCurveTo(180,112,228,116),e.arc(230,128,12,-Math.PI/2,Math.PI/2),e.quadraticCurveTo(180,144,14,128),e.fill()},11,.6],shard:[e=>{mm(e,[[128,18],[196,120],[150,236],[78,168]],`#ffffff`),mm(e,[[128,18],[150,236],[78,168]],`#b9b9b9`),mm(e,[[128,18],[196,120],[142,130]],`#f2f2f2`),mm(e,[[142,130],[150,236],[78,168]],`#8d8d8d`)},0,0],glint:[e=>{e.fillStyle=`#fff`,e.beginPath(),e.moveTo(128,8);for(let[t,n,r,i]of[[138,118,248,128],[138,138,128,248],[118,138,8,128],[118,118,128,8]])e.quadraticCurveTo(t,n,r,i);e.fill()},14,.7],orb:[e=>{let t=e.createRadialGradient(112,108,6,128,128,84);t.addColorStop(0,`#ffffff`),t.addColorStop(.75,`#d8d8d8`),t.addColorStop(1,`#a8a8a8`),e.fillStyle=t,e.beginPath(),e.arc(128,128,82,0,pm),e.fill()},18,.55],rect:[e=>{let t=e.createLinearGradient(40,60,216,196);t.addColorStop(0,`#fff`),t.addColorStop(.5,`#d4d4d4`),t.addColorStop(1,`#fff`),e.fillStyle=t,e.fillRect(28,72,200,112)},0,0],curl:[e=>{e.lineWidth=26,e.strokeStyle=`#fff`,e.beginPath(),e.moveTo(24,128);for(let t=0;t<=40;t++)e.lineTo(24+t*5.2,128+Math.sin(t*.52)*44);e.stroke(),e.lineWidth=9,e.strokeStyle=`#a5a5a5`,e.beginPath();for(let t=0;t<=40;t++){let n=24+t*5.2,r=138+Math.sin(t*.52)*44;t?e.lineTo(n,r):e.moveTo(n,r)}e.stroke()},0,0],arc:[e=>{let t=um(9173),n=(r,i,a,o,s,c)=>{let l=c?11:5,u=r,d=i;e.strokeStyle=`#fff`;for(let f=1;f<=l;f++){let p=f/l,m=(t()-.5)*o*.2*Math.sin(p*Math.PI),h=r+Math.cos(a)*o*p-Math.sin(a)*m,g=i+Math.sin(a)*o*p+Math.cos(a)*m;e.lineWidth=s*(c?1:1-p*.7),e.beginPath(),e.moveTo(u,d),e.lineTo(h,g),e.stroke(),u=h,d=g,c&&(f===3||f===5||f===8)&&n(u,d,a+(f%2?.75:-.75),o*.3,s*.55,0)}};n(14,128,0,228,8,1)},10,.85],drop:[e=>{let t=e.createRadialGradient(104,110,8,128,140,92);t.addColorStop(0,`#fff`),t.addColorStop(.35,`#cfcfcf`),t.addColorStop(1,`#8f8f8f`),e.fillStyle=t,e.beginPath(),e.moveTo(128,22),e.bezierCurveTo(150,80,204,108,204,158),e.arc(128,158,76,0,Math.PI),e.bezierCurveTo(52,108,106,80,128,22),e.fill(),e.fillStyle=`#fff`,e.beginPath(),e.ellipse(100,146,11,22,.4,0,pm),e.fill()},0,0],snow:[e=>{e.strokeStyle=`#fff`,e.lineWidth=12;for(let t=0;t<6;t++)e.save(),e.translate(128,128),e.rotate(t/6*pm),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-104),e.moveTo(0,-56),e.lineTo(26,-82),e.moveTo(0,-56),e.lineTo(-26,-82),e.moveTo(0,-30),e.lineTo(18,-48),e.moveTo(0,-30),e.lineTo(-18,-48),e.stroke(),e.restore()},9,.5],slash:[e=>{let t=e.createRadialGradient(70,128,70,70,128,168);t.addColorStop(0,`rgba(255,255,255,0)`),t.addColorStop(.62,`rgba(255,255,255,.35)`),t.addColorStop(.95,`#fff`),e.fillStyle=t,e.beginPath(),e.arc(70,128,166,-.86,.86),e.quadraticCurveTo(150,128,70+Math.cos(-.86)*166,128+Math.sin(-.86)*166),e.fill()},9,.6],bubble:[e=>{let t=e.createRadialGradient(128,128,40,128,128,96);t.addColorStop(0,`rgba(255,255,255,.06)`),t.addColorStop(.8,`rgba(255,255,255,.28)`),t.addColorStop(1,`rgba(255,255,255,.95)`),e.fillStyle=t,e.beginPath(),e.arc(128,128,96,0,pm),e.fill(),e.strokeStyle=`#fff`,e.lineWidth=12,e.beginPath(),e.arc(128,128,70,Math.PI*1.08,Math.PI*1.45),e.stroke()},6,.3],leaf:[e=>{e.beginPath(),e.moveTo(16,128),e.bezierCurveTo(60,62,150,46,240,128),e.fillStyle=`#f0f0f0`,e.fill(),e.beginPath(),e.moveTo(16,128),e.bezierCurveTo(60,194,150,210,240,128),e.fillStyle=`#9a9a9a`,e.fill(),e.strokeStyle=`#c8c8c8`,e.lineWidth=6,e.beginPath(),e.moveTo(16,128),e.lineTo(226,128);for(let t of[70,110,150])e.moveTo(t,128),e.lineTo(t+34,94),e.moveTo(t,128),e.lineTo(t+34,162);e.stroke()},0,0],star:[e=>{let t=(e,t)=>[128+Math.sin(e/10*pm)*t,132-Math.cos(e/10*pm)*t];mm(e,Array.from({length:10},(e,n)=>t(n,n%2?46:108)),`#ffffff`);for(let n=0;n<10;n+=2)mm(e,[t(n,108),t(n+1,46),[128,132]],`#bdbdbd`)},10,.45],plus:[e=>{e.fillStyle=`#fff`,e.beginPath(),e.roundRect(92,30,72,196,22),e.roundRect(30,92,196,72,22),e.fill(),e.fillStyle=`#c9c9c9`,e.fillRect(104,150,48,60)},12,.6],chunk:[e=>{mm(e,[[60,70],[150,26],[224,96],[206,190],[110,232],[34,158]],`#9a9a9a`),mm(e,[[60,70],[150,26],[224,96],[130,120]],`#ffffff`),mm(e,[[60,70],[130,120],[110,232],[34,158]],`#c4c4c4`),mm(e,[[130,120],[224,96],[206,190]],`#7c7c7c`)},0,0],cube:[e=>{mm(e,[[128,24],[222,76],[128,128],[34,76]],`#ffffff`),mm(e,[[34,76],[128,128],[128,232],[34,180]],`#c2c2c2`),mm(e,[[222,76],[128,128],[128,232],[222,180]],`#8c8c8c`),e.fillStyle=`#3a3a3a`;for(let[t,n,r,i]of[[128,76,20,12],[64,130,10,15],[98,178,10,15]])e.beginPath(),e.ellipse(t,n,r,i,0,0,pm),e.fill()},0,0],link:[e=>{e.lineWidth=34,e.strokeStyle=`#bdbdbd`,e.beginPath(),e.roundRect(34,76,188,104,50),e.stroke(),e.lineWidth=13,e.strokeStyle=`#fff`,e.beginPath(),e.roundRect(34,76,188,104,50),e.stroke()},12,.7],needle:[e=>{mm(e,[[14,128],[90,112],[242,128],[90,144]],`#ffffff`),mm(e,[[14,128],[90,144],[242,128]],`#9c9c9c`)},0,0],strand:[e=>{e.strokeStyle=`#fff`,e.lineWidth=7;for(let[t,n,r]of[[60,20,90],[128,200,120],[190,90,210]])e.beginPath(),e.moveTo(16,t),e.quadraticCurveTo(128,n,240,r),e.stroke()},4,.3],sigil:[e=>{e.strokeStyle=`#fff`,e.lineWidth=5;let t=t=>{for(let n=0;n<5;n++)e.beginPath(),e.moveTo(128+t*16,120+n*9),e.quadraticCurveTo(128+t*(62+n*4),112+n*4,128+t*(116-n*13),74+n*18),e.stroke()};t(1),t(-1),e.beginPath(),e.moveTo(128,66),e.lineTo(144,118),e.lineTo(128,196),e.lineTo(112,118),e.closePath(),e.stroke(),e.lineWidth=3,e.beginPath(),e.arc(128,128,104,.15*pm,.35*pm),e.stroke(),e.beginPath(),e.arc(128,128,104,.62*pm,.88*pm),e.stroke()},8,.9],embers:[e=>{let t=um(5);e.fillStyle=`#fff`;for(let n=0;n<26;n++){let n=t()*pm,r=Math.sqrt(t())*108,i=1.5+t()*5;e.beginPath(),e.arc(128+Math.cos(n)*r,128+Math.sin(n)*r,i,0,pm),e.fill()}},7,.9],crack:[e=>{let t=um(41273);e.strokeStyle=`#fff`;let n=(r,i,a,o,s,c)=>{let l=4+c*2;for(let u=0;u<l;u++){let d=a+(t()-.5)*1.1,f=o/l*(.6+t()*.8),p=r+Math.cos(d)*f,m=i+Math.sin(d)*f;e.lineWidth=Math.max(1,s*(1-u/l)),e.beginPath(),e.moveTo(r,i),e.lineTo(p,m),e.stroke(),r=p,i=m,c&&t()<.6&&n(r,i,a+(t()<.5?.8:-.8),o*.36,s*.5,c-1)}};for(let e=0;e<8;e++)n(128,128,e/8*pm+t()*.5,112,4.5,2)},5,.6]};function gm(e,t,n){let r=e,i=new Float32Array(e.length),a=n*2+1;for(let e=0;e<6;e++){let o=e%2?t:1,s=e%2?1:t;for(let e=0;e<t;e++){let c=e*s,l=0;for(let e=0;e<=n;e++)l+=r[c+e*o];for(let e=0;e<t;e++)i[c+e*o]=l/a,e+n+1<t&&(l+=r[c+(e+n+1)*o]),e-n>=0&&(l-=r[c+(e-n)*o])}[r,i]=[i,r]}return r}var _m=null,vm=null,ym=(e,t,n)=>(((3-Math.floor(e/tm))*em+(255-n))*em*tm+e%tm*em+t)*2;function bm(){return _m||(vm=new Uint8Array(em*tm*em*nm*2),_m=new $a(vm,em*tm,em*nm,bt,et),_m.magFilter=Ze,_m.minFilter=$e,_m.generateMipmaps=!0,_m.unpackAlignment=1,_m)}var xm=null,Sm=()=>xm??(xm=Cm());async function Cm(){let e=bm(),t=vm,n=performance.now(),r=async()=>{performance.now()-n>10&&(await new Promise(e=>setTimeout(e)),n=performance.now())},i=(e,n,r,i,a)=>{let o=ym(e,n,r);t[o]=i*255,t[o+1]=a*255},a=em/2;for(let[e,t]of Object.entries(fm)){let n=new Float32Array(16384),o=new Float32Array(16384);for(let e=0;e<a;e++)for(let r=0;r<a;r++){let i=(r+.5)/a*2-1,s=(e+.5)/a*2-1,[c,l]=t(i,s,Math.hypot(i,s),Math.atan2(s,i));n[e*a+r]=c,o[e*a+r]=sm(l)}for(let t=0;t<em;t++)for(let r=0;r<em;r++){let s=Math.max(0,Math.min(126.999,r/2-.25)),c=Math.max(0,Math.min(126.999,t/2-.25)),l=Math.floor(s),u=Math.floor(c),d=s-l,f=c-u,p=u*a+l,m=e=>(e[p]*(1-d)+e[p+1]*d)*(1-f)+(e[p+a]*(1-d)+e[p+a+1]*d)*f,h=r<2||t<2||r>253||t>253;i(Y[e],r,t,m(n),h?0:m(o))}await r()}let o=document.createElement(`canvas`);o.width=o.height=em;let s=o.getContext(`2d`,{willReadFrequently:!0});for(let[e,[t,n,a]]of Object.entries(hm)){s.clearRect(0,0,em,em),s.save(),s.lineCap=`round`,s.lineJoin=`round`,t(s),s.restore();let o=s.getImageData(0,0,em,em).data,c=new Float32Array(em*em);for(let e=0;e<c.length;e++)c[e]=o[e*4+3]/255;let l=n?gm(c.slice(),em,n):null;for(let t=0;t<em;t++)for(let n=0;n<em;n++){let r=t*em+n,s=n<2||t<2||n>253||t>253;i(Y[e],n,t,c[r]>.02?o[r*4]/255:1,s?0:l?sm(c[r]+l[r]*a*(1-c[r])):c[r])}await r()}e.needsUpdate=!0}var wm=new Map;function Tm(e){let t=wm.get(e);if(!t){let n=e.length===4?`#`+e[1]+e[1]+e[2]+e[2]+e[3]+e[3]:e,r=parseInt(n.slice(1,7),16);wm.set(e,t=[(r>>16&255)/255,(r>>8&255)/255,(r&255)/255])}return t}var Em=`
attribute vec4 aA; attribute vec4 aB; attribute vec4 aC;
varying vec2 vUv; varying vec4 vC; varying float vAdd; varying float vHot;
void main() {
  float c = cos(aA.w), s = sin(aA.w);
  vec2 p = position.xy * aB.xy;
  vec4 mv = modelViewMatrix * vec4(aA.xy + vec2(c * p.x - s * p.y, s * p.x + c * p.y), aA.z, 1.0);
  float cell = floor(aB.z); vHot = fract(aB.z) * 1.02;
  vUv = (vec2(mod(cell, 8.0), 3.0 - floor(cell / 8.0)) + uv) / vec2(8.0, 4.0);
  vC = aC; vAdd = aB.w;
  gl_Position = projectionMatrix * mv;
}`,Dm=`
uniform sampler2D map;
varying vec2 vUv; varying vec4 vC; varying float vAdd; varying float vHot;
void main() {
  vec2 t = texture2D(map, vUv).rg;
  float a = t.g * vC.a;
  vec3 c = mix(vC.rgb * t.r, vec3(1.0), vHot * smoothstep(0.45, 1.0, t.g));
  gl_FragColor = vec4(c * a, a * (1.0 - vAdd));
}`,Om={transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:205},km=class{constructor(e=900){this.max=e,this.live=[],this.pool=[],this.quality=1;let t=new Fs(1,1),n=this.geo=new Pc;n.index=t.index,n.setAttribute(`position`,t.attributes.position),n.setAttribute(`uv`,t.attributes.uv);let r=()=>{let t=new eo(new Float32Array(e*4),4);return t.setUsage(bn),t};n.setAttribute(`aA`,this.A=r()),n.setAttribute(`aB`,this.B=r()),n.setAttribute(`aC`,this.C=r()),n.instanceCount=0,this.mesh=new Xa(n,new Ks({vertexShader:Em,fragmentShader:Dm,uniforms:{map:{value:bm()}},...Om})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}get count(){return this.live.length}n(e){let t=e*this.quality;return Math.floor(t)+ +(Math.random()<t%1)}add(e){if(this.live.length>=this.max)return;let t=this.pool.pop()??{};t.t=-(e.delay??0),t.life=e.life,t.x=e.x,t.y=e.y,t.z=e.z??.7,t.vx=e.vx??0,t.vy=e.vy??0,t.vz=e.vz??0,t.s0=e.size,t.s1=e.to??e.size,t.ratio=e.ratio??1,t.rot=e.rot??0,t.spin=e.spin??0,t.drag=e.drag??1,t.grav=e.grav??0,t.cell=e.cell+Math.min(.97,e.hot??0),t.c0=Tm(e.color),t.c1=e.color1?Tm(e.color1):t.c0,t.alpha=e.alpha??1,t.add=e.add??1,t.fadeIn=e.fadeIn??0,t.fade=e.fade??1,t.align=e.align??0,t.flip=e.flip??0,this.live.push(t)}update(e){let t=this.A.array,n=this.B.array,r=this.C.array,i=this.live,a=0,o=0;for(let s=0;s<i.length;s++){let c=i[s];if(c.t+=e,c.t>=c.life){this.pool.push(c);continue}if(i[a++]=c,c.t<0)continue;if(c.vy-=c.grav*e,c.drag<1){let t=c.drag**+e;c.vx*=t,c.vy*=t,c.vz*=t}c.x+=c.vx*e,c.y+=c.vy*e,c.z+=c.vz*e,c.rot+=c.spin*e;let l=c.t/c.life,u=1-(1-l)*(1-l)*(1-l),d=c.s0+(c.s1-c.s0)*u,f=d*c.ratio,p=c.rot;if(c.align){let e=Math.hypot(c.vx,c.vy);p=Math.atan2(c.vy,c.vx),d*=1+e*c.align}c.flip&&(f*=Math.cos(c.t*c.flip+c.rot*3));let m=o*4;t[m]=c.x,t[m+1]=c.y,t[m+2]=c.z,t[m+3]=p,n[m]=d,n[m+1]=f,n[m+2]=c.cell,n[m+3]=c.add,r[m]=c.c0[0]+(c.c1[0]-c.c0[0])*l,r[m+1]=c.c0[1]+(c.c1[1]-c.c0[1])*l,r[m+2]=c.c0[2]+(c.c1[2]-c.c0[2])*l,r[m+3]=c.alpha*(c.fadeIn&&l<c.fadeIn?l/c.fadeIn:1)*(c.fade===1?1-l:(1-l)**c.fade),o++}i.length=a,this.geo.instanceCount=o,this.mesh.visible=o>0;for(let e of[this.A,this.B,this.C])e.clearUpdateRanges(),e.addUpdateRange(0,o*4),e.needsUpdate=!0}clear(){this.pool.push(...this.live),this.live.length=0,this.geo.instanceCount=0,this.mesh.visible=!1}},Am=20,jm=`
attribute vec4 color4; attribute float hot;
varying vec2 vUv; varying vec4 vC; varying float vHot;
void main() { vUv = uv; vC = color4; vHot = hot; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,Mm=`
uniform float uT;
varying vec2 vUv; varying vec4 vC; varying float vHot;
float h(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
void main() {
  float u = vUv.x, d = abs(vUv.y * 2.0 - 1.0);
  // the edge tears into licks towards the tail
  float nn = n(vec2(u * 5.0 - mod(uT, 40.0) * 5.0, vUv.y * 5.0));
  float body = smoothstep(1.0, 0.1, d + (nn - 0.35) * (0.35 + u * 1.3));
  float core = smoothstep(0.4, 0.0, d) * (1.0 - u) * (1.0 - u);
  float a = (body * 0.75 + core * 0.5) * pow(max(0.0, 1.0 - u), 1.25) * vC.a;
  vec3 c = mix(vC.rgb, vec3(1.0), core * vHot);
  gl_FragColor = vec4(c * a, a * 0.12);
}`,Nm=class{constructor(e=40){this.max=e,this.list=[],this.geo=new oa;let t=e*Am*2,n=e=>{let n=new Gi(new Float32Array(t*e),e);return n.setUsage(bn),n};this.geo.setAttribute(`position`,this.pos=n(3)),this.geo.setAttribute(`uv`,this.uv=n(2)),this.geo.setAttribute(`color4`,this.col=n(4)),this.geo.setAttribute(`hot`,this.hot=n(1));let r=[];for(let t=0;t<e;t++)for(let e=0;e<19;e++){let n=(t*Am+e)*2;r.push(n,n+1,n+2,n+1,n+3,n+2)}this.geo.setIndex(r),this.mat=new Ks({vertexShader:jm,fragmentShader:Mm,uniforms:{uT:{value:0}},side:2,...Om}),this.mesh=new Xa(this.geo,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3}make(e){if(this.list.length>=this.max)return null;let t={x:[],y:[],t:[],z:e.z??.55,width:e.width,life:e.life,color:Tm(e.color),alpha:e.alpha??1,dead:!1,hot:e.hot??.8};return this.list.push(t),t}push(e,t,n){let r=e.x.length,i=.06+e.life*.5;r>1&&Math.hypot(t-e.x[1],n-e.y[1])<i?(e.x[0]=t,e.y[0]=n,e.t[0]=0):(e.x.unshift(t),e.y.unshift(n),e.t.unshift(0),r>=Am&&(e.x.pop(),e.y.pop(),e.t.pop()))}update(e){this.mat.uniforms.uT.value+=e;let t=this.pos.array,n=this.uv.array,r=this.col.array,i=this.hot.array;this.list=this.list.filter(t=>{for(let n=0;n<t.t.length;n++)t.t[n]+=e;for(;t.t.length>1&&t.t[t.t.length-1]>t.life;)t.x.pop(),t.y.pop(),t.t.pop();return!(t.dead&&(t.t.length<2||t.t[0]>t.life))});let a=0;for(let e of this.list){let o=e.x.length;if(!(o<2)){for(let s=0;s<Am;s++){let c=Math.min(s,o-1),l=Math.max(0,c-1),u=Math.min(o-1,c+1),d=e.x[l]-e.x[u],f=e.y[l]-e.y[u],p=Math.hypot(d,f)||1;d/=p,f/=p;let m=Math.min(1,Math.max(e.t[c]/e.life,+(c===o-1))),h=e.width/2*(1-m*.55),g=(a*Am+s)*2;for(let a=0;a<2;a++){let o=a?1:-1,s=g+a;t[s*3]=e.x[c]-f*h*o,t[s*3+1]=e.y[c]+d*h*o,t[s*3+2]=e.z,n[s*2]=m,n[s*2+1]=a,r[s*4]=e.color[0],r[s*4+1]=e.color[1],r[s*4+2]=e.color[2],r[s*4+3]=e.alpha,i[s]=e.hot}}a++}}this.geo.setDrawRange(0,a*19*6),this.mesh.visible=a>0;let o=a*Am*2;for(let e of[this.pos,this.uv,this.col,this.hot])e.clearUpdateRanges(),e.addUpdateRange(0,o*e.itemSize),e.needsUpdate=!0}clear(){this.list=[],this.geo.setDrawRange(0,0),this.mesh.visible=!1}},Pm=Math.PI*2,X=(e=1,t)=>t===void 0?Math.random()*e:e+Math.random()*(t-e),Fm=e=>e[Math.floor(Math.random()*e.length)],Im=.66,Lm=1.95,Rm=.05,zm=[Y.smokeA,Y.smokeB,Y.smokeC],Bm={shackles:`#ff1f48`,beam:`#14f0ea`,chess:`#ffffff`,glass:`#5ae4ff`,harpoon:`#12e0d0`,hive:`#ffb300`,potion:`#b42cff`,bomb:`#8a4dff`,cactus:`#8dff1f`,conductor:`#ff4a1f`,fibonacci:`#ffc21a`,icecone:`#3fd4ff`,laser:`#c22bff`,spear:`#6dff2e`,wdc:`#2f6bff`,axe:`#ff9a2e`,bigspike:`#2dff55`,blade:`#5f9bff`,bow:`#ffa62e`,cell:`#6dff5a`,charge:`#12ffd8`,electric:`#2fa4ff`,electroking:`#ffd21a`,frost:`#4fc3ff`,hook:`#ffcb1f`,machinegun:`#ffc21a`,poisonspike:`#c43dff`,snake:`#ffffff`,spider:`#ff2438`,thief:`#7a5cff`,reforge:`#ffc21a`},Vm=e=>Bm[e]??K[e].base,Hm={knife:[`#8ea6ff`,.24,.15],arrow:[`#ffb83a`,.3,.2],bullet:[`#ffb81a`,.18,.09],raybolt:[`#ff1f5a`,.36,.15],cannonball:[`#ff6a14`,.6,.2],shard:[`#3fdcff`,.24,.13],icespike:[`#4fcfff`,.26,.14],harpoon:[`#14f5e0`,.36,.2],hook:[`#ffc81f`,.4,.18],apple:[`#ff1f2e`,.5,.18],cactus:[`#7dff1f`,.55,.18],bee:[`#ffc21a`,.22,.34],blade:[`#a9c8ff`,.5,.13],axe:[`#ffd9a0`,.95,.12],helper:[`#ffc21a`,.6,.18],potionFlask:[`#ffffff`,.4,.16]},Um=[`#56ff1f`,`#ff5a14`,`#3fc6ff`,`#ff4fc8`],Wm=class{constructor(){this.p=new km(1200),this.t=new Nm(40),this.queue=[],this.slow=1}update(e){this.slow=Math.min(1,this.slow+e*1.5);let t=e*this.slow;if(this.queue.length){for(let e of this.queue)e.t-=t;let e=this.queue.filter(e=>e.t<=0);this.queue=this.queue.filter(e=>e.t>0);for(let t of e)t.f()}this.p.update(t),this.t.update(t)}later(e,t){this.queue.push({t:e,f:t})}slowmo(e){this.slow=e}clear(){this.queue=[],this.slow=1,this.p.clear(),this.t.clear()}add(e){this.p.add(e)}flash(e,t,n,r,i={}){this.p.add({x:e,y:t,z:Im,cell:Y.glow,size:n*1.5,to:n*1.9,life:.2,color:r,alpha:.8,...i}),this.p.add({x:e,y:t,z:Im,cell:Y.flash,size:n*.75,to:n*1.25,rot:X(Pm),life:.15,color:r,hot:.95,fade:.8,...i})}ring(e,t,n,r,i=.35,a={}){this.p.add({x:e,y:t,z:Im,cell:Y.ring,size:n*.2,to:n,rot:X(Pm),life:i,color:r,hot:.7,fade:.9,...a})}wave(e,t,n,r,i=.35,a={}){this.p.add({x:e,y:t,z:.1,cell:Y.sphere,size:n*.15,to:n,life:i,color:r,hot:.2,fade:.8,...a})}sparks(e,t,n,r,i={}){for(let a=this.p.n(n);a>0;a--){let n=(i.dir??0)+(X()-.5)*(i.spread??Pm),o=(i.speed??9)*X(.35,1);this.p.add({x:e,y:t,z:i.z??(a%3?Im:Lm),vx:Math.cos(n)*o,vy:Math.sin(n)*o,cell:Y.streak,size:(i.size??.42)*X(.6,1.2),ratio:.55,align:.07,life:(i.life??.34)*X(.6,1.3),drag:i.drag??.04,grav:i.grav??0,color:Fm(r),hot:.8})}}chips(e,t,n,r,i,a={}){for(let o=this.p.n(n);o>0;o--){let n=(a.dir??0)+(X()-.5)*(a.spread??Pm),s=(a.speed??6)*X(.35,1);this.p.add({x:e,y:t,z:a.z??(o%4?.76:Lm),vx:Math.cos(n)*s,vy:Math.sin(n)*s,cell:r,size:(a.size??.34)*X(.6,1.25),ratio:a.ratio??1,rot:X(Pm),spin:(X()-.5)*(a.spin??16),life:(a.life??.6)*X(.7,1.25),drag:a.drag??.2,grav:a.grav??9,color:Fm(i),add:a.add??0,fade:.45,flip:a.flip,delay:a.delay})}}smoke(e,t,n,r,i,a={}){for(let o=this.p.n(n);o>0;o--){let n=(a.dir??0)+(X()-.5)*(a.spread??Pm),o=(a.speed??2)*X(.3,1),s=a.off??.2;this.p.add({x:e+Math.cos(n)*s*X(),y:t+Math.sin(n)*s*X(),z:a.z??.62,vx:Math.cos(n)*o,vy:Math.sin(n)*o+(a.rise??.5),cell:Fm(zm),size:(a.size??.6)*X(.75,1.25),to:(a.to??1.3)*X(.8,1.2),rot:X(Pm),spin:(X()-.5)*1.6,life:(a.life??.6)*X(.7,1.25),drag:.06,color:r,color1:i,alpha:a.alpha??.75,add:a.add??.1,fadeIn:.08,fade:1.1,delay:a.delay?X(a.delay):0})}}glints(e,t,n,r,i={}){for(let a=this.p.n(n);a>0;a--){let n=X(Pm),a=(i.r??.9)*Math.sqrt(X());this.p.add({x:e+Math.cos(n)*a,y:t+Math.sin(n)*a,z:Lm,vy:i.rise??0,cell:i.cell??Y.glint,size:(i.size??.5)*X(.6,1.2),to:.05,rot:i.cell?X(-.4,.4):0,life:(i.life??.4)*X(.7,1.3),color:r,hot:.85,fadeIn:.25,delay:X(i.delay??.1)})}}arcs(e,t,n,r,i,a={}){for(let o=this.p.n(n);o>0;o--){let n=X(Pm),o=a.r??.5;this.p.add({x:e+Math.cos(n)*o,y:t+Math.sin(n)*o,z:a.z??Im,cell:Y.arc,size:i*X(.7,1.2),rot:n+X(-.6,.6),life:(a.life??.16)*X(.7,1.3),color:Fm(r),hot:.9,fade:.5,delay:X(a.delay??.06)})}}pierce(e,t,n,r,i){this.p.add({x:e,y:t,z:Im,cell:Y.ring,size:i*.35,to:i*1.15,ratio:.38,rot:n+Math.PI/2,life:.26,color:r,hot:.8}),this.p.add({x:e,y:t,z:Im,cell:Y.lens,size:i*1.5,to:i*2.1,ratio:.6,rot:n,life:.17,color:r,hot:.9})}blast(e,t,n,r={hot:`#ffd21a`,mid:`#ff6a0a`,dark:`#4a1e2e`,ash:`#c8200a`}){this.flash(e,t,n*1.25,r.mid,{life:.24}),this.wave(e,t,n*2.5,r.mid,.34,{z:.5}),this.ring(e,t,n*2.9,r.hot,.45),this.p.add({x:e,y:t,z:Im,cell:Y.crown,size:n*.8,to:n*2.3,rot:X(Pm),life:.3,color:r.hot,color1:r.mid,hot:.4}),this.smoke(e,t,9,r.hot,r.ash,{size:n*.5,to:n*1.15,speed:n*2.6,life:.45,add:.7,off:n*.3,alpha:.85});for(let i=this.p.n(7);i>0;i--){let i=X(Pm);this.p.add({x:e+Math.cos(i)*n*.45,y:t+Math.sin(i)*n*.45,z:Im,vx:Math.cos(i)*n*1.6,vy:Math.sin(i)*n*1.6,cell:Y.flame,size:n*.8,to:n*.3,rot:i-Math.PI/2,life:X(.2,.38),color:r.hot,color1:r.mid,hot:.5,add:.85})}this.sparks(e,t,22,[r.hot,r.mid,`#ffffff`],{speed:n*8,size:.5,life:.45}),this.chips(e,t,6,Y.chunk,[r.dark,`#2a2436`],{speed:n*4.5,size:.24})}bump(e,t,n){this.flash(e,t,1.15,`#ffb01f`),this.ring(e,t,2.3,`#ffffff`,.28),this.sparks(e,t,13,[`#ffffff`,`#ffd21a`,`#ff8a1f`],{speed:12,size:.46});for(let r of[1,-1])this.sparks(e,t,4,[`#ffffff`,`#ffe27a`],{dir:n+Math.PI/2*r,spread:.5,speed:17,size:.5})}touch(e,t,n,r,i){let a=Vm(e),o=Math.min(1.7,.6+i/16);switch(e){case`electric`:this.arcs(t,n,9,[`#2fa4ff`,`#9fe8ff`,`#fff36a`],1.7,{r:.7,life:.24,delay:.16}),this.flash(t,n,1.9,`#2f9cff`);break;case`charge`:this.flash(t,n,1.5*o,a),this.wave(t,n,4.4*o,a,.36),this.p.add({x:t,y:n,z:Im,cell:Y.crown,size:.8,to:3*o,rot:X(Pm),life:.3,color:a,hot:.5}),this.sparks(t,n,16*o,[a,`#ffffff`],{speed:17,size:.6});break;case`burst`:this.blast(t,n,.85*o);break;case`verity`:this.chips(t,n,5*o,Y.star,[`#ffe81f`,`#ffb81a`],{speed:7,size:.42,add:.35,grav:5});break;case`fibonacci`:for(let e=0;e<13;e++){let i=e*2.39996+r,a=.2*Math.sqrt(e+1)*o;this.p.add({x:t+Math.cos(i)*a,y:n+Math.sin(i)*a,z:Im,vx:Math.cos(i)*3.4,vy:Math.sin(i)*3.4,drag:.05,cell:Y.orb,size:.12+e*.022,to:.03,life:.5,color:e%2?`#ffc21a`:`#3a6bff`,hot:.6,delay:e*.012,add:.7})}break;case`wdc`:this.chips(t,n,8*o,Y.rect,[`#2f6bff`,`#ffffff`,`#8ab0ff`],{ratio:1.78,speed:8,size:.24,spin:6,add:.5,grav:3}),this.ring(t,n,2.9*o,`#2f6bff`,.36);break;case`vampire`:this.chips(t,n,9,Y.drop,[`#ff1230`,`#c4001c`],{speed:6,size:.26,spin:2}),this.flash(t,n,1.3,`#ff1230`);break;case`virus`:this.chips(t,n,8,Y.drop,[`#4dff3a`,`#1fae2c`],{speed:6,size:.24,spin:3}),this.smoke(t,n,4,`#7dff2e`,`#0f7a2a`,{size:.5,to:1.3});break;case`cell`:this.chips(t,n,6,Y.bubble,[`#8dff6a`,`#dcffb0`],{speed:4,size:.4,grav:-1,spin:1,add:.5});break;case`snake`:this.sparks(t,n,8,[`#ffffff`,`#ffe9a0`],{speed:10})}}hit(e,t,n,r,i,a){let o=Math.min(1.6,.7+i/18);switch(e){case`knife`:this.pierce(t,n,r,`#a8bcff`,.9),this.sparks(t,n,8,[`#ffffff`,`#a8bcff`],{dir:r+Math.PI,spread:1.7,speed:11}),this.glints(t,n,2,`#dfe6ff`,{r:.4});break;case`blade`:this.p.add({x:t-Math.cos(r)*.35,y:n-Math.sin(r)*.35,z:Lm,cell:Y.slash,size:1.1,to:1.6,rot:r+X(-.5,.5),life:.16,color:`#9cc0ff`,hot:.9,fade:.8}),this.sparks(t,n,7,[`#ffffff`,`#9cc0ff`],{dir:r+1.4,spread:1.1,speed:13});break;case`axe`:this.p.add({x:t-Math.cos(r)*.6,y:n-Math.sin(r)*.6,z:Lm,cell:Y.slash,size:1.9,to:2.8,rot:r,life:.2,color:`#ffdca0`,hot:.9,fade:.8}),this.flash(t,n,1.2,`#ff9a2e`),this.ring(t,n,2.6,`#ffffff`,.28),this.sparks(t,n,15,[`#ffffff`,`#ffc24a`,`#ff7a1a`],{dir:r,spread:2.2,speed:15,grav:8});break;case`arrow`:this.pierce(t,n,r,`#ffb83a`,1.2),this.sparks(t,n,9,[`#ffd87a`,`#ffffff`],{dir:r,spread:.9,speed:13}),this.chips(t,n,4,Y.needle,[`#8a5a22`,`#e8323a`],{size:.4,ratio:.6});break;case`spear`:this.pierce(t,n,r,`#8dff3a`,1.9),this.flash(t,n,1.4,`#6dff2e`),this.sparks(t,n,18,[`#c8ff5a`,`#ffffff`,`#5aff2e`],{dir:r,spread:1,speed:18,size:.6}),this.chips(t,n,5,Y.leaf,[`#3dd42a`,`#1f8a1f`],{size:.34,ratio:.6});break;case`harpoon`:if(a===1){this.sparks(t,n,4,[`#14f5e0`,`#ffffff`],{speed:7,size:.3});break}this.pierce(t,n,r,`#14f5e0`,1.7),this.sparks(t,n,12,[`#14f5e0`,`#ffffff`],{dir:r,spread:1.4,speed:14}),this.chips(t,n,6,Y.drop,[`#14d8d0`,`#7ffff2`],{size:.2,speed:7,add:.4});break;case`hook`:this.flash(t,n,1.2,`#ffc81f`),this.ring(t,n,2.4,`#ffe27a`,.3),this.chips(t,n,5,Y.link,[`#ffd23a`,`#c9ced8`],{size:.36,ratio:.8,add:.15}),this.sparks(t,n,9,[`#ffe27a`,`#ffffff`],{speed:12});break;case`bullet`:this.flash(t,n,.55,`#ffb81a`,{life:.1}),this.sparks(t,n,4,[`#ffe27a`,`#ff9a1a`],{dir:r+Math.PI,spread:1.8,speed:10,size:.3,life:.2});break;case`raybolt`:this.flash(t,n,.95,`#ff1f5a`,{life:.13}),this.arcs(t,n,3,[`#ff4f86`,`#ffb0cb`],.9,{r:.3}),this.sparks(t,n,7,[`#ff1f5a`,`#ffd0e0`],{dir:r+Math.PI,spread:2.2,speed:12,size:.36});break;case`cannonball`:this.blast(t,n,.75);break;case`apple`:this.flash(t,n,.95,`#ff2a2a`),this.chips(t,n,11,Y.drop,[`#ff1f2e`,`#ff6a4a`,`#ffe9b0`],{dir:r+Math.PI,spread:3,speed:8,size:.24,spin:3}),this.chips(t,n,3,Y.leaf,[`#4fd42a`],{size:.34,ratio:.6,grav:4}),this.p.add({x:t,y:n,z:Im,cell:Y.crown,size:.5,to:1.5,rot:X(Pm),life:.22,color:`#ff2a2a`,add:.5});break;case`cactus`:this.flash(t,n,.9,`#7dff1f`),this.chips(t,n,13,Y.needle,[`#e6ffb0`,`#8dff2e`,`#4fae14`],{speed:12,size:.42,ratio:.5,spin:2,grav:5,life:.42}),this.chips(t,n,3,Y.drop,[`#6fd41f`],{size:.22});break;case`bee`:this.p.add({x:t,y:n,z:Lm,cell:Y.glint,size:1.1,to:.3,rot:X(Pm),life:.2,color:`#ffd21a`,hot:.8}),this.chips(t,n,6,Y.drop,[`#ffb300`,`#ffd84a`],{speed:5,size:.2,spin:2,add:.2}),this.smoke(t,n,2,`#8dff2e`,`#1f9a2a`,{size:.35,to:.9});break;case`shard`:this.flash(t,n,.7,`#3fdcff`,{life:.12}),this.chips(t,n,6,Y.shard,[`#e9fcff`,`#8fe8ff`,`#3fc8f0`],{dir:r+Math.PI,spread:2.6,speed:9,size:.28,add:.3}),this.glints(t,n,1,`#ffffff`,{r:.2});break;case`icespike`:this.flash(t,n,.7,`#4fcfff`,{life:.12}),this.chips(t,n,5,Y.shard,[`#ffffff`,`#8fe4ff`],{speed:7,size:.26,add:.2}),this.chips(t,n,2,Y.snow,[`#ffffff`,`#bff0ff`],{speed:3,size:.36,grav:1,spin:3,add:.7}),this.smoke(t,n,2,`#c4f4ff`,`#3fb4f0`,{size:.35,to:.9,alpha:.5});break;case`train`:this.blast(t,n,1.25,{hot:`#ffc21a`,mid:`#ff4a14`,dark:`#2a2436`,ash:`#c8200a`}),this.chips(t,n,6,Y.chunk,[`#c98a3a`,`#3a3f4a`],{dir:r,spread:2,speed:14,size:.4});break;case`spike`:this.flash(t,n,.9,`#2dff55`,{life:.14}),this.chips(t,n,6,Y.shard,[`#4dff5a`,`#17a83a`,`#c8ffb0`],{dir:r,spread:1.8,speed:8,size:.3}),this.sparks(t,n,6,[`#b0ff9a`,`#2dff55`],{dir:r,spread:1.6,speed:11});break;case`poisonSpike`:this.flash(t,n,.9,`#b62eff`,{life:.14}),this.chips(t,n,6,Y.drop,[`#c43dff`,`#8cff2e`],{dir:r,spread:2,speed:7,size:.24,spin:3}),this.smoke(t,n,3,`#c45aff`,`#4a0f8a`,{size:.4,to:1.1});break;case`die`:{let e=.55+a*.17;this.flash(t,n,1.1*e,a>4?`#ffc21a`:`#ff3a3a`),this.ring(t,n,2.2*e,`#ffffff`,.3),this.chips(t,n,4+a,Y.cube,[`#ffffff`,`#ffe9e0`],{speed:5+a*1.3,size:.36,spin:12}),this.sparks(t,n,4+a*2,[`#ff3a3a`,`#ffffff`,`#ffc21a`],{speed:9+a*1.5}),a===6&&(this.chips(t,n,6,Y.star,[`#ffe81f`,`#ffb81a`],{speed:8,size:.46,grav:5,add:.35}),this.wave(t,n,4.2,`#ffb81a`,.35));break}case`trap`:case`chain`:{let r=e===`trap`?1:.5;this.flash(t,n,1.2*r+.2,`#ff1f48`),this.chips(t,n,8*r,Y.link,[`#ff3b5c`,`#ffb0c0`],{speed:7,size:.38,ratio:.8,add:.5}),this.sparks(t,n,10*r,[`#ff3b5c`,`#ffffff`],{speed:11}),r===1&&this.wave(t,n,4,`#ff1f48`,.4);break}case`lightning`:case`node`:this.arcs(t,n,4,[`#ffd21a`,`#fff6a0`],1.3,{r:.5}),this.flash(t,n,.9,`#ffc21a`,{life:.12}),this.sparks(t,n,6,[`#ffe24a`,`#ffffff`],{speed:12,size:.36});break;case`laser`:this.flash(t,n,.8,`#d42bff`,{life:.14}),this.sparks(t,n,8,[`#ff5cf4`,`#ffffff`,`#b02bff`],{speed:11,size:.4}),this.p.add({x:t,y:n,z:Im,cell:Y.embers,size:.6,to:1.5,rot:X(Pm),life:.35,color:`#ff6cf4`,hot:.5});break;case`beam`:this.flash(t,n,.85,`#14f0ea`,{life:.09}),this.sparks(t,n,5,[`#5afff6`,`#ffffff`],{dir:r+Math.PI,spread:2.6,speed:13,size:.36,life:.22}),this.chips(t,n,1.5,Y.drop,[`#14f0ea`],{dir:r+Math.PI,spread:2,speed:7,size:.18,add:.6});break;case`chessStrike`:this.flash(t,n,1.9,`#ff1a1a`),this.p.add({x:t,y:n,z:Im,cell:Y.lens,size:4.4,to:5.4,ratio:1,rot:X()<.5?0:Math.PI/4,life:.24,color:`#ff2a2a`,hot:.8}),this.chips(t,n,12,Y.rect,[`#ffffff`,`#1a1d24`,`#ff2a2a`],{ratio:1.78,speed:10,size:.34,spin:10}),this.sparks(t,n,12,[`#ff3a3a`,`#ffffff`],{speed:14});break;case`potionZone`:if(a===1){this.flash(t,n,.9,`#ff5a14`,{life:.15});for(let e=this.p.n(4);e>0;e--)this.p.add({x:t+X(-.4,.4),y:n+X(-.3,.3),z:Im,vy:X(1.5,3),cell:Y.flame,size:.8,to:.25,rot:X(-.3,.3),life:.35,color:`#ffc21a`,color1:`#ff3a0a`,hot:.4,add:.8})}else a===2?this.chips(t,n,4,Y.snow,[`#ffffff`,`#7fdcff`],{speed:3,size:.4,grav:1,spin:3,add:.6}):this.chips(t,n,4,Y.bubble,[`#8dff3a`,`#d4ff8a`],{speed:2.4,size:.4,grav:-2,spin:1,add:.5});break;case`ring`:this.sparks(t,n,6,[`#ffc81f`,`#fff3a0`],{dir:r+Math.PI/2,spread:1,speed:12,size:.4}),this.glints(t,n,2,`#ffe27a`,{r:.4}),this.p.add({x:t,y:n,z:Im,cell:Y.slash,size:1.4,to:1.7,rot:r,life:.16,color:`#ffc81f`,hot:.6});break;case`zone`:this.p.add({x:t,y:n,z:Im,cell:Y.embers,size:.8,to:1.8,rot:X(Pm),life:.35,color:`#ff2a2a`,hot:.4}),this.sparks(t,n,5,[`#ff2a2a`,`#ffb0a0`],{speed:8,size:.34});break;case`tail`:this.flash(t,n,1,`#ffe9b0`,{life:.14}),this.ring(t,n,2,`#ffffff`,.26),this.chips(t,n,5,Y.chunk,[`#ffffff`,`#e4dcc0`],{dir:r,spread:1.8,speed:8,size:.22});break;case`web`:this.chips(t,n,4,Y.strand,[`#ffffff`,`#dfe6ff`],{speed:4,size:.7,grav:3,spin:5,add:.3}),this.flash(t,n,.7,`#ff2438`,{life:.12});break;case`puddle`:this.chips(t,n,5,Y.drop,[`#8dff1f`,`#4fd40a`],{speed:5,size:.22,spin:2,add:.15}),this.chips(t,n,2,Y.bubble,[`#c8ff5a`],{speed:2,size:.34,grav:-2,spin:1,add:.5});break;case`frost`:this.chips(t,n,3,Y.snow,[`#ffffff`,`#8fe4ff`],{speed:3,size:.34,grav:1,spin:3,add:.6}),this.glints(t,n,1,`#ffffff`,{r:.6});break;case`helper`:this.flash(t,n,1,`#ffb81a`),this.sparks(t,n,11,[`#ffc81f`,`#ffffff`,`#ff8a1a`],{speed:11,grav:10}),this.chips(t,n,2,Y.star,[`#ffe24a`],{speed:5,size:.4,add:.3});break;case`poison`:this.chips(t,n,2.5,Y.bubble,[`#7dff2e`,`#c8ff6a`],{speed:1.6,size:.34,grav:-2.5,spin:1,add:.5,z:Lm});break;case`overtime`:this.sparks(t,n,3,[`#ff3a1a`,`#ffb01a`],{speed:5,size:.3});break;case`bump`:break;default:this.flash(t,n,.8*o,`#ffb01f`),this.sparks(t,n,7,[`#ffffff`,`#ffc24a`],{speed:10})}}spawn(e){let{x:t,y:n}=e,r=e.angle;switch(e.kind){case`knife`:this.glints(t,n,1,`#dfe6ff`,{r:.3,delay:0}),this.sparks(t,n,4,[`#a8bcff`],{dir:r,spread:.6,speed:12,size:.36});break;case`arrow`:this.ring(t,n,2.6,`#ffc24a`,.3,{ratio:.5,rot:r+Math.PI/2}),this.sparks(t,n,9,[`#ffd87a`,`#ffffff`],{dir:r,spread:.7,speed:15});break;case`bullet`:{let e=t+Math.cos(r)*.95,i=n+Math.sin(r)*.95;this.p.add({x:e,y:i,z:Im,cell:Y.flame,size:.75,to:.4,rot:r-Math.PI/2,life:.09,color:`#ffc21a`,hot:.8}),this.p.add({x:e,y:i,z:Im,cell:Y.glow,size:1.2,life:.09,color:`#ff9a1a`}),this.chips(t,n,.6,Y.rect,[`#ffc24a`],{dir:r+2,spread:.8,speed:5,size:.14,ratio:.8});break}case`raybolt`:this.flash(t,n,.9,`#ff1f5a`,{life:.12}),this.sparks(t,n,5,[`#ff4f86`],{dir:r,spread:.8,speed:13});break;case`cannonball`:this.flash(t,n,1.1,`#ff7a14`,{life:.14}),this.smoke(t,n,5,`#ffd24a`,`#ff4a14`,{dir:r,spread:.9,speed:5,size:.45,to:1.1,add:.55,life:.4}),this.sparks(t,n,9,[`#ffc24a`,`#ff6a14`],{dir:r,spread:.8,speed:15});break;case`shard`:this.chips(t,n,1,Y.shard,[`#8fe8ff`],{dir:r,spread:.6,speed:6,size:.22,add:.3});break;case`icespike`:this.smoke(t,n,1,`#c4f4ff`,`#3fb4f0`,{dir:r,spread:.5,speed:4,size:.4,to:1,alpha:.5});break;case`harpoon`:e.n!==1&&(this.flash(t,n,1.1,`#14f5e0`,{life:.14}),this.sparks(t,n,8,[`#14f5e0`,`#ffffff`],{dir:r,spread:.6,speed:15}));break;case`hook`:this.sparks(t,n,7,[`#ffc81f`,`#ffffff`],{dir:r,spread:.8,speed:12}),this.chips(t,n,2,Y.link,[`#c9ced8`],{size:.3,ratio:.8});break;case`apple`:this.smoke(t,n,2,`#ff5a4a`,`#ff1a2e`,{size:.35,to:.9,add:.8,alpha:.5}),this.chips(t,n,2,Y.leaf,[`#4fd42a`],{size:.3,ratio:.6,grav:4});break;case`appleGround`:this.chips(t,n,5,Y.drop,[`#ff1f2e`],{speed:5,size:.2,spin:2}),this.ring(t,n,1.6,`#4dff5a`,.4);break;case`cactus`:this.chips(t,n,5,Y.needle,[`#c8ff6a`],{speed:9,size:.34,ratio:.5,life:.35});break;case`bee`:this.wave(t,n,2.6,`#ffb300`,.3),this.chips(t,n,5,Y.drop,[`#ffb300`,`#ffd84a`],{speed:5,size:.2,spin:2});break;case`potionFlask`:this.smoke(t,n,2,Um[e.n],Um[e.n],{size:.35,to:.9,alpha:.6,add:.4});break;case`potionZone`:{let r=Um[e.n];this.wave(t,n,e.r*2.6,r,.42,{z:.3,alpha:1.3}),this.flash(t,n,1.5,r),this.chips(t,n,8,Y.shard,[`#ffffff`,`#dff4ff`],{speed:8,size:.24,add:.3}),this.chips(t,n,12,Y.drop,[r],{speed:9,size:.26,spin:3,add:.3}),this.smoke(t,n,5,r,r,{size:.7,to:1.9,alpha:.55,add:.45,speed:3});break}case`puddle`:this.chips(t,n,5,Y.drop,[`#8dff1f`,`#4fd40a`],{speed:5,size:.2,spin:2}),this.wave(t,n,2.4,`#7dff1f`,.3,{alpha:.7});break;case`frost`:this.p.add({x:t,y:n,z:Rm,cell:Y.snow,size:.2,to:1,rot:X(Pm),life:.35,color:`#bff0ff`,alpha:.8});break;case`web`:{let e=t+Math.cos(r)*.3,i=n+Math.sin(r)*.3;this.chips(e,i,5,Y.strand,[`#ffffff`],{dir:r,spread:2.4,speed:6,size:.7,add:.3}),this.p.add({x:e,y:i,z:.1,cell:Y.ring,size:.4,to:2.6,life:.28,color:`#ffffff`,alpha:.9});break}case`spike`:case`poisonSpike`:{let i=e.kind===`spike`?[`#4dff5a`,`#17a83a`]:[`#c43dff`,`#7a1fb0`];this.chips(t,n,5,Y.chunk,[...i,`#4a5f82`],{dir:r,spread:2.2,speed:6,size:.2}),this.flash(t+Math.cos(r)*.3,n+Math.sin(r)*.3,.8,i[0],{life:.16});break}case`die`:this.smoke(t,n,4,`#ffffff`,`#ff5a4a`,{size:.4,to:1,speed:3,alpha:.5,z:.2,add:.6,life:.4}),this.ring(t,n,2,`#ff5a4a`,.3,{z:.1}),this.glints(t,n,2,`#ffffff`,{r:.6});break;case`bomb`:this.smoke(t,n,4,`#b08aff`,`#3a1f7a`,{size:.4,to:1.1,alpha:.6,z:.2}),this.ring(t,n,2,`#9a5aff`,.3,{z:.1});break;case`coneBomb`:this.smoke(t,n,4,`#e4faff`,`#4fc3ff`,{size:.4,to:1.1,alpha:.6,z:.2});break;case`trap`:this.wave(t,n,e.r*2.7,`#ff1f48`,.45,{alpha:1}),this.chips(t,n,5,Y.link,[`#ff3b5c`],{speed:5,size:.32,ratio:.8,add:.4});break;case`chain`:this.flash(t,n,1.2,e.n===2?`#ff1230`:`#ff1f48`,{life:.16});break;case`laser`:for(let[t,n]of[[e.ax,e.ay],[e.bx,e.by]])this.flash(t*.97,n*.97,.8,`#d42bff`,{life:.18});this.sparks(e.bx*.97,e.by*.97,8,[`#ff7cf8`,`#ffffff`],{dir:Math.atan2(e.ay-e.by,e.ax-e.bx),spread:1.6,speed:11});break;case`beam`:{let t=e.owner;this.flash(t.x,t.y,2.1,`#14f0ea`,{life:.22}),this.wave(t.x,t.y,4.6,`#14f0ea`,.4),this.ring(t.x,t.y,4,`#b0fffb`,.4),this.sparks(t.x,t.y,16,[`#5afff6`,`#ffffff`],{speed:14});break}case`chessBoard`:this.ring(0,0,11,`#ffffff`,.45),this.flash(0,0,2.4,`#ffffff`),this.chips(0,0,14,Y.rect,[`#ffffff`,`#1a1d24`],{ratio:1.78,speed:11,size:.34,spin:8});break;case`node`:this.arcs(t,n,4,[`#ffd21a`,`#fff6a0`],1.2,{r:.4}),this.flash(t,n,.9,`#ffc21a`,{life:.16});break;case`lightning`:this.arcs((e.ax+e.bx)/2,(e.ay+e.by)/2,2,[`#ffe24a`],1.4,{r:.6});break;case`turret`:case`rayTurret`:{let r=e.kind===`turret`?`#ff7a14`:`#ff1f5a`;this.flash(t,n,1,r,{life:.18}),this.smoke(t,n,4,`#b8c4dc`,`#3a4a66`,{size:.4,to:1,dir:Math.atan2(-n,-t),spread:2.4,speed:3}),this.sparks(t,n,8,[r,`#ffffff`],{dir:Math.atan2(-n,-t),spread:2.4,speed:9,grav:8});break}case`track`:for(let[t,n]of[[e.ax,e.ay],[e.bx,e.by]])this.smoke(t*.95,n*.95,2,`#ffe0a0`,`#ff9a2e`,{size:.4,to:1,z:.2,add:.5,alpha:.5});for(let t=1;t<7;t++)this.sparks(e.ax+(e.bx-e.ax)*t/7,e.ay+(e.by-e.ay)*t/7,1,[`#ffb84a`],{speed:5,size:.3});break;case`train`:this.flash(t*.95,n*.95,1.4,`#ffb01a`,{life:.2}),this.smoke(t*.95,n*.95,6,`#ffffff`,`#6f9be8`,{dir:r,spread:1.6,speed:5,size:.6,to:1.6});break;case`zone`:this.wave(t,n,e.r*2.6,`#ff1f1f`,.55,{alpha:1}),this.ring(t,n,e.r*2.6,`#ff6a5a`,.5,{z:.1});break;case`ring`:this.wave(t,n,5,`#ffc21a`,.45);break;case`blade`:case`axe`:case`spear`:case`helper`:this.glints(t,n,3,`#ffffff`,{r:.4}),this.ring(t,n,1.6,e.kind===`helper`?`#ffc21a`:`#ffffff`,.3);break;case`tail`:this.ring(t,n,1.7,`#ffffff`,.3,{z:.2})}}live(e,t,n){let r=e=>Math.random()<e*t*this.p.quality,i=()=>{let t=X();return[e.ax+(e.bx-e.ax)*t,e.ay+(e.by-e.ay)*t]},{x:a,y:o}=e;switch(e.kind){case`cannonball`:r(45)&&this.smoke(a,o,1,`#ffc23a`,`#ff3a14`,{size:.34,to:.8,speed:.6,life:.34,add:.6});break;case`harpoon`:e.n!==1&&r(30)&&this.chips(a,o,1,Y.bubble,[`#7ffff2`],{speed:1.5,size:.22,grav:-1,spin:1,add:.6});break;case`bee`:r(9)&&this.p.add({x:a,y:o,z:Im,vy:-.8,cell:Y.orb,size:.13,to:.03,life:.5,color:`#ffc21a`,hot:.5});break;case`bomb`:r(40+60*(1-e.life/e.maxLife))&&this.sparks(a+.14,o+.62,1,[`#ffe24a`,`#ff8a1a`,`#ffffff`],{dir:1.57,spread:2.4,speed:4.5,size:.26,life:.28,z:1.2}),r(14)&&this.smoke(a+.14,o+.66,1,`#c8b8e8`,`#4a3a6a`,{size:.18,to:.5,speed:.4,rise:1.2,alpha:.5});break;case`coneBomb`:r(26)&&this.smoke(a,o,1,`#e4faff`,`#4fc3ff`,{size:.3,to:.8,speed:1.2,rise:-.4,alpha:.5,off:.4});break;case`trap`:if(e.n>0&&r(9)){let t=X(Pm);this.p.add({x:a+Math.cos(t)*e.r*.85,y:o+Math.sin(t)*e.r*.85,z:n,vy:X(.5,1.3),cell:Y.orb,size:.12,to:.03,life:.6,color:`#ff3b5c`,hot:.6})}break;case`chain`:r(24)&&this.sparks(a,o,1,e.n===2?[`#ff1230`]:[`#ff5a7a`,`#ffffff`],{speed:5,size:.28}),e.n===2&&r(16)&&this.chips(a,o,1,Y.drop,[`#ff1230`],{speed:3,size:.18,spin:1});break;case`laser`:if(r(13)){let[e,t]=i();this.p.add({x:e,y:t,z:.2,vx:X(-.8,.8),vy:X(-.8,.8),cell:Y.orb,size:.13,to:.02,life:.45,color:`#ff6cf6`,hot:.6})}break;case`beam`:if(r(60)){let[t,n]=i(),r=Math.atan2(e.by-e.ay,e.bx-e.ax);this.sparks(t,n,1,[`#5afff6`,`#ffffff`],{dir:r,spread:1.3,speed:9,size:.34,life:.22})}r(30)&&this.arcs(e.ax,e.ay,1,[`#5afff6`],1.2,{r:.8});break;case`lightning`:if(r(7)){let[e,t]=i();this.arcs(e,t,1,[`#ffe24a`],.7,{r:.2})}break;case`node`:r(5)&&this.arcs(a,o,1,[`#ffe24a`],.8,{r:.25});break;case`chessStrike`:if(e.maxLife-e.life>.35&&r(40)){let[e,t]=i();this.sparks(Math.max(-5,Math.min(5,e)),Math.max(-5,Math.min(5,t)),1,[`#ff3a3a`,`#ffffff`],{speed:7,size:.34})}break;case`puddle`:r(3.2)&&this.p.add({x:a+X(-.6,.6),y:o+X(-.6,.6),z:.1,vy:.5,cell:Y.bubble,size:.08,to:.3,life:.6,color:`#c8ff3a`,add:.5,fade:.3});break;case`frost`:r(1.6)&&this.p.add({x:a+X(-.5,.5),y:o+X(-.5,.5),z:.2,vy:.5,cell:Y.glint,size:.28,to:.04,life:.5,color:`#bff0ff`,hot:.7,fadeIn:.3});break;case`zone`:if(r(15)){let t=X(Pm),n=e.r*Math.sqrt(X())*.9;this.p.add({x:a+Math.cos(t)*n,y:o+Math.sin(t)*n,z:.15,vy:X(.8,2),cell:Y.orb,size:.15,to:.03,life:.7,color:`#ff2a1a`,hot:.4})}break;case`potionZone`:{if(!r(20))break;let t=X(Pm),n=e.r*Math.sqrt(X())*.95,i=a+Math.cos(t)*n,s=o+Math.sin(t)*n,c=Um[e.n];e.n===1?this.p.add({x:i,y:s,z:.2,vy:X(1,2.4),cell:Y.flame,size:.55,to:.2,rot:X(-.3,.3),life:.45,color:`#ffc21a`,color1:`#ff3a0a`,hot:.3,add:.8,fadeIn:.2}):e.n===2?this.p.add({x:i,y:s,z:.2,vy:X(-1,-.3),vx:X(-.4,.4),spin:X(-2,2),cell:Y.snow,size:.32,to:.2,rot:X(Pm),life:.8,color:`#bff0ff`,fadeIn:.2}):e.n===3?this.p.add({x:i,y:s,z:.2,vy:X(.8,1.8),cell:Y.plus,size:.34,to:.16,life:.7,color:`#ff6ad0`,hot:.3,fadeIn:.2}):this.p.add({x:i,y:s,z:.2,vy:X(.4,1.2),vx:X(-.4,.4),cell:X()<.5?Y.orb:Y.bubble,size:.1,to:.34,life:.8,color:c,add:.6,fade:.4});break}case`train`:{let t=e.angle,n=a-Math.cos(t)*.5,i=o-Math.sin(t)*.5;r(70)&&this.smoke(n,i,1,`#ffffff`,`#6f9be8`,{size:.45,to:1.15,speed:1,life:.5,alpha:.6}),r(90)&&this.sparks(a,o,1,[`#ffc21a`,`#ff6a14`,`#ffffff`],{dir:t+Math.PI,spread:1.2,speed:11,size:.4});break}case`ring`:if(r(16)){let t=X(Pm);this.p.add({x:a+Math.cos(t)*e.r,y:o+Math.sin(t)*e.r,z:.2,vx:-Math.sin(t)*2,vy:Math.cos(t)*2,cell:Y.orb,size:.14,to:.02,life:.4,color:`#ffd21a`,hot:.6})}break;case`appleGround`:r(5)&&this.p.add({x:a+X(-.3,.3),y:o,z:.4,vy:1.2,cell:Y.plus,size:.24,to:.1,life:.6,color:`#4dff5a`,fadeIn:.2});break;case`potionFlask`:r(40)&&this.p.add({x:a,y:o,z:n,vy:-.6,cell:Y.orb,size:.16,to:.04,life:.35,color:Um[e.n],hot:.3})}}gone(e,t){let{x:n,y:r}=e;switch(Math.atan2(e.vy,e.vx),e.kind){case`knife`:case`arrow`:case`harpoon`:case`hook`:if(e.kind===`harpoon`&&e.n===1)break;this.sparks(n,r,7,[`#ffffff`,`#ffc24a`],{speed:9,size:.36}),this.flash(n,r,.5,`#ffc24a`,{life:.1}),this.chips(n,r,2,Y.needle,[`#c9d4ea`,`#8a5a22`],{size:.34,ratio:.6});break;case`bullet`:this.sparks(n,r,2,[`#ffc24a`],{speed:7,size:.26,life:.18});break;case`raybolt`:this.sparks(n,r,5,[`#ff1f5a`,`#ffd0e0`],{speed:9,size:.3}),this.flash(n,r,.5,`#ff1f5a`,{life:.1});break;case`cannonball`:this.blast(n,r,.55);break;case`shard`:this.chips(n,r,3,Y.shard,[`#e9fcff`,`#8fe8ff`],{speed:5,size:.2,add:.3}),this.glints(n,r,.7,`#ffffff`,{r:.1});break;case`icespike`:this.chips(n,r,3,Y.shard,[`#ffffff`,`#8fe4ff`],{speed:5,size:.2,add:.2});break;case`cactus`:this.chips(n,r,10,Y.needle,[`#c8ff6a`,`#4fae14`],{speed:9,size:.36,ratio:.5,life:.4});break;case`appleGround`:t||this.chips(n,r,4,Y.leaf,[`#4fd42a`],{size:.3,ratio:.6,grav:4});break;case`die`:this.smoke(n,r,2,`#ffffff`,`#ff6a5a`,{size:.35,to:.8,alpha:.5}),this.chips(n,r,3,Y.cube,[`#ffffff`],{speed:4,size:.26});break;case`bee`:this.smoke(n,r,1,`#ffd84a`,`#a86a00`,{size:.3,to:.7,alpha:.6});break;case`coneBomb`:this.flash(n,r,1.5,`#4fcfff`),this.wave(n,r,3.4,`#4fcfff`,.34),this.ring(n,r,3.6,`#ffffff`,.36),this.smoke(n,r,6,`#ecfcff`,`#3fb4f0`,{size:.6,to:1.6,speed:4,alpha:.7}),this.chips(n,r,9,Y.snow,[`#ffffff`,`#8fe4ff`],{speed:7,size:.4,grav:2,spin:4,add:.6}),this.chips(n,r,6,Y.chunk,[`#e0a050`],{speed:6,size:.2});break;case`laser`:case`lightning`:{let t=e.kind===`laser`?[`#ff6cf6`,`#c22bff`]:[`#ffe24a`];for(let n=1;n<6;n++)this.sparks(e.ax+(e.bx-e.ax)*n/6,e.ay+(e.by-e.ay)*n/6,1,t,{speed:3,size:.26});break}case`turret`:case`rayTurret`:case`spike`:case`poisonSpike`:this.smoke(n*.96,r*.96,2,`#8a9ab8`,`#2a3650`,{size:.35,to:.8,alpha:.6});break;case`trap`:t||this.chips(n,r,8,Y.link,[`#ff3b5c`],{speed:6,size:.34,ratio:.8,add:.4});break;case`apple`:this.chips(n,r,4,Y.drop,[`#ff1f2e`],{speed:5,size:.2,spin:2})}}wall(e,t,n){let r=Vm(n.balls[0]);Math.atan2(-t,-e);let i=Math.abs(e)>=4.99,a=i?Math.PI/2:0,o=i?e>0?Math.PI:0:t>0?-Math.PI/2:Math.PI/2;this.p.add({x:e,y:t,z:1.1,cell:Y.glow,size:2.8,to:4.2,ratio:.16,rot:a,life:.3,color:r,hot:.6}),this.p.add({x:e,y:t,z:.4,cell:Y.glow,size:1.7,life:.2,color:r,alpha:.55});for(let n of[1,-1])this.sparks(e,t,3,[r,`#ffffff`],{dir:a+(n<0?Math.PI:0),spread:.7,speed:9,size:.34,z:1.2});this.sparks(e,t,3,[`#ffffff`,r],{dir:o,spread:2,speed:5,size:.26,z:1.2})}heal(e,t,n){for(let r=this.p.n(2+Math.min(6,n*.6));r>0;r--)this.p.add({x:e+X(-.8,.8),y:t+X(-.7,.3),z:Lm,vy:X(1.4,3),cell:Y.plus,size:X(.28,.46),to:.12,life:X(.45,.8),color:`#3dff5a`,hot:.35,fadeIn:.15,delay:X(.12)});this.p.add({x:e,y:t,z:.3,cell:Y.sphere,size:2.9,to:1.7,life:.35,color:`#2dff4d`,alpha:.8})}levelUp(e,t){this.flash(e,t,2,`#ffd21a`,{life:.3}),this.ring(e,t,4.2,`#ffe24a`,.5),this.ring(e,t,3,`#ffffff`,.4,{delay:.1}),this.p.add({x:e,y:t+1.1,z:Im,cell:Y.lens,size:5,ratio:1.1,rot:Math.PI/2,life:.4,color:`#ffd21a`,hot:.8});for(let n=this.p.n(12);n>0;n--)this.p.add({x:e+X(-.9,.9),y:t+X(-.8,.5),z:Lm,vy:X(2,5),drag:.2,cell:n%2?Y.star:Y.glint,size:X(.3,.55),to:.08,spin:X(-3,3),life:X(.5,.9),color:`#ffe81f`,hot:.5,delay:X(.2),add:.7})}split(e,t){this.wave(e,t,4.4,`#5aff4a`,.4),this.chips(e,t,14,Y.drop,[`#8dff6a`,`#3dd42a`],{speed:9,size:.3,spin:3}),this.chips(e,t,8,Y.bubble,[`#c8ffa0`],{speed:5,size:.5,grav:-1,spin:1,add:.5}),this.smoke(e,t,6,`#8dff5a`,`#1f8a2a`,{size:.7,to:1.8,speed:4})}dashStart(e,t,n,r){this.ring(e,t,3.2,r,.32,{ratio:.5,rot:n+Math.PI/2}),this.flash(e,t,1.6,r,{life:.18}),this.smoke(e,t,4,r,r,{dir:n+Math.PI,spread:1.4,speed:5,size:.5,to:1.3,alpha:.5,add:.9}),this.sparks(e,t,11,[r,`#ffffff`],{dir:n+Math.PI,spread:1.1,speed:14,size:.5})}triumph(e,t,n){this.add({x:e*.5,y:t*.5,z:Rm,cell:Y.glow,size:13,to:16,life:.9,color:`#ffa81a`,alpha:.5}),this.flash(e,t,n*3,`#ffc21a`,{life:.35}),this.ring(e,t,n*7.5,`#ffe27a`,.5),this.add({x:e,y:t,z:Im,cell:Y.crown,size:n*1.6,to:n*5.2,rot:X(Pm),life:.45,color:`#fff0a0`,color1:`#ff9a0a`,hot:.5});for(let r of[.6,.6+Math.PI/2])this.add({x:e,y:t,z:Im,cell:Y.lens,size:n*11,to:n*13,ratio:1.5,rot:r,life:.6,color:`#ffc21a`,hot:.97});this.add({x:e,y:t,z:Im,cell:Y.flash,size:n*4.5,to:n*6,rot:X(Pm),life:.45,color:`#ffd84a`,hot:.97}),this.add({x:e,y:t+n*1.6,z:.56,cell:Y.lens,size:n*8,ratio:1.2,rot:Math.PI/2,life:.6,color:`#ffd21a`,hot:.8}),this.chips(e,t,16,Y.star,[`#ffe01f`,`#ffb81a`,`#ffffff`],{dir:Math.PI/2,spread:2.4,speed:13,size:.5,grav:13,life:1.1,add:.35}),this.sparks(e,t,26,[`#ffffff`,`#ffd21a`,`#ff9a1a`],{speed:19,size:.6,life:.5})}party(){let e=[`#ff2e88`,`#18c6ff`,`#ffe01f`,`#4dff3a`,`#a83aff`,`#ff8a1a`];for(let t=this.p.n(90);t>0;t--)this.p.add({x:X(-5,5),y:X(5.2,6.5),z:t%4?.4:2,vx:X(-1.4,1.4),vy:X(-7,-2.5),drag:.5,grav:2.2,cell:t%6?Y.rect:Y.curl,size:t%6?X(.24,.4):X(.45,.7),rot:X(Pm),spin:X(-5,5),flip:X(6,14),life:X(1.6,2.6),color:e[t%e.length],add:0,fade:.25,delay:X(.7)})}winner(e,t,n,r){let i=e=>Math.random()<e*r*this.p.quality;if(i(26)){let r=X(Pm);this.p.add({x:e+Math.cos(r)*n*1.1,y:t+Math.sin(r)*n*1.1,z:X()<.5?Im:Lm,vy:X(1.2,3.4),vx:Math.cos(r)*.8,cell:X()<.45?Y.star:Y.glint,size:X(.25,.5),to:.05,spin:X(-3,3),life:X(.6,1.1),color:X()<.7?`#ffd21a`:`#ffffff`,hot:.5,fadeIn:.15,add:.75})}if(i(9)){let r=X(Pm);this.p.add({x:e+Math.cos(r)*n,y:t+Math.sin(r)*n,z:.56,vx:Math.cos(r)*1.6,vy:Math.sin(r)*1.6+1.4,cell:Y.flame,size:n*1.1,to:n*.3,rot:r-Math.PI/2,life:.4,color:`#ffd21a`,color1:`#ff7a0a`,hot:.4,add:.85,fadeIn:.2})}}},Gm=`
float h1(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }
float f2(vec2 p) { return n2(p) * 0.55 + n2(p * 2.1 + 7.3) * 0.3 + n2(p * 4.3 + 3.1) * 0.15; }`,Km=`
float n3(vec3 p) { float i = floor(p.z), f = fract(p.z); f = f * f * (3.0 - 2.0 * f); return mix(n2(p.xy + i * 17.13), n2(p.xy + (i + 1.0) * 17.13), f); }`,qm=`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,Jm=e=>new B(...Tm(e)),Ym=new Fs(1,1),Xm=Ym,Zm={laser:`
    float p = pow(n2(vec2(x * 1.7 - uT * 7.0, 3.0)), 2.5);
    float core = smoothstep(0.17, 0.09, d);
    float halo = pow(1.0 - d, 3.6) * (0.85 + 0.75 * p);
    a = core * 0.95 + halo;
    w = smoothstep(0.14, 0.02, d) * (0.62 + 0.38 * p);`,beam:`
    float e = f2(vec2(x * 2.2 - uT * 15.0, y * 2.5));
    float dd = d + (e - 0.5) * 0.34;
    float s = smoothstep(0.11, 0.0, abs(y - sin(x * 3.4 - uT * 24.0) * 0.4)) + smoothstep(0.11, 0.0, abs(y + sin(x * 3.4 - uT * 24.0) * 0.4));
    float core = smoothstep(0.34, 0.1, dd);
    a = core + pow(1.0 - d, 2.4) * 0.85 + s * 0.6 * (1.0 - d);
    w = smoothstep(0.26, 0.0, dd) + s * 0.4;`,bolt:`
    float q = floor(uT * 17.0);
    float win = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
    float o1 = (n2(vec2(x * 1.9, q * 3.7)) - 0.5) * 0.9 + (n2(vec2(x * 6.5, q * 9.1)) - 0.5) * 0.45;
    float o2 = (n2(vec2(x * 2.6 + 40.0, q * 5.3)) - 0.5) * 1.35 + (n2(vec2(x * 8.0, q * 2.1)) - 0.5) * 0.4;
    float d1 = abs(y - o1 * win), d2 = abs(y - o2 * win);
    float fl = 0.65 + 0.35 * h1(vec2(q, 2.0));
    a = (smoothstep(0.12, 0.03, d1) + 0.05 / (d1 + 0.045) * 0.75 + smoothstep(0.06, 0.0, d2) * 0.75 + 0.014 / (d2 + 0.04)) * fl * smoothstep(1.0, 0.55, d);
    w = smoothstep(0.09, 0.0, d1);`,strike:`
    float run = fract(x * 0.6 - uT * 3.0);
    float cut = smoothstep(0.0, 0.25, run) * smoothstep(1.0, 0.75, run);
    float core = smoothstep(0.24, 0.12, d);
    a = core * (0.75 + 0.25 * cut) + pow(1.0 - d, 2.6) * 0.8;
    w = smoothstep(0.16, 0.0, d) * (0.4 + 0.6 * cut);`},Qm=class{constructor(e,t,n){this.width=n,this.u={uC:{value:Jm(t)},uT:{value:Math.random()*10},uA:{value:1},uL:{value:1}};let r=new Ks({uniforms:this.u,vertexShader:qm,...Om,fragmentShader:`uniform vec3 uC; uniform float uT, uA, uL; varying vec2 vUv; ${Gm}
        void main() {
          float x = vUv.x * uL, y = vUv.y * 2.0 - 1.0, d = abs(y), a = 0.0, w = 0.0;
          ${Zm[e]}
          a *= smoothstep(1.0, 0.8, d) * smoothstep(0.0, 0.06, x) * smoothstep(0.0, 0.06, uL - x) * uA;
          vec3 c = mix(uC, vec3(1.0), clamp(w, 0.0, 1.0));
          gl_FragColor = vec4(c * a, clamp(a, 0.0, 1.0) * 0.25);
        }`});this.mesh=new Xa(Xm,r),this.mesh.scale.set(1,n,1),this.mesh.renderOrder=2}set(e,t,n,r,i,a,o,s=1){let c=Math.max(.01,Math.hypot(n-e,r-t));this.mesh.position.set((e+n)/2,(t+r)/2,i),this.mesh.rotation.z=Math.atan2(r-t,n-e),this.mesh.scale.set(c,this.width*s,1),this.u.uL.value=c,this.u.uA.value=a,this.u.uT.value=o%60}},$m=class{constructor(e,t={}){this.u={uC:{value:Jm(e)},uC2:{value:Jm(t.color2??e)},uT:{value:0},uA:{value:1},uF:{value:t.fill??.5},uW:{value:t.wobble??.05},uR:{value:1},uD:{value:t.dash??0},uN:{value:t.line??1}},this.mesh=new Xa(Xm,new Ks({uniforms:this.u,vertexShader:qm,...Om,fragmentShader:`uniform vec3 uC, uC2; uniform float uT, uA, uF, uW, uR, uD, uN; varying vec2 vUv; ${Gm}
        void main() {
          vec2 p = (vUv * 2.0 - 1.0) * 1.3; float r = length(p); if (r > 1.3) discard;
          vec2 q = p / max(r, 0.001);
          float wob = (n2(q * 2.2 + uT * 0.9 + 20.0) - 0.5) * 2.0;
          float R = 1.0 + uW * wob;
          float d = (r - R) * uR;
          float b = 0.45 + 0.9 * pow(n2(q * 1.5 + vec2(uT * 0.7, -uT * 0.5) + 9.0), 1.6);
          float dash = uD > 0.0 ? smoothstep(-0.2, 0.2, sin(atan(p.y, p.x) * uD + uT * 4.0)) : 1.0;
          float line = exp(-d * d * 700.0) * (0.55 + b * 0.6) * dash;
          float halo = exp(-abs(d) * (d > 0.0 ? 15.0 : 8.0)) * 0.6 * b;
          float d2 = (length(p + vec2(sin(uT * 1.3), cos(uT * 1.1)) * 0.045) - R * 0.955) * uR;
          line += exp(-d2 * d2 * 1500.0) * 0.5 * dash;
          line *= uN; halo *= uN;
          float m = f2(p * 2.4 + vec2(uT * 0.35, -uT * 0.22));
          float fill = r < R ? (0.22 + 0.5 * smoothstep(0.35, 0.8, m) + pow(r / R, 5.0) * 0.45) * uF : 0.0;
          float a = line + halo + fill;
          vec3 c = mix(mix(uC2, uC, clamp(line + halo + r * 0.6, 0.0, 1.0)), vec3(1.0), clamp(line - 0.45, 0.0, 0.8));
          a *= uA;
          gl_FragColor = vec4(c * a, clamp(fill * uA * 0.22, 0.0, 1.0));
        }`})),this.mesh.renderOrder=1}set(e,t,n,r,i,a){this.mesh.position.set(e,t,n),this.mesh.scale.setScalar(r*2.6),this.u.uT.value=a%90,this.u.uA.value=i,this.u.uR.value=r}},eh=class{constructor(){this.u={uC:{value:Jm(`#ffffff`)},uC2:{value:Jm(`#ffffff`)},uT:{value:Math.random()*9},uA:{value:0},uS:{value:1},uD:{value:new z}},this.mesh=new Xa(Xm,new Ks({uniforms:this.u,vertexShader:qm,...Om,fragmentShader:`uniform vec3 uC, uC2; uniform float uT, uA, uS; uniform vec2 uD; varying vec2 vUv; ${Gm} ${Km}
        void main() {
          vec2 p = (vUv * 2.0 - 1.0) * 1.9; float r = length(p); if (r > 1.9) discard;
          vec2 q = p / max(r, 0.001);
          // tongues of flame run outwards and get blown back when the ball dashes
          float lean = 1.0 + dot(q, uD);
          float n = n3(vec3(q * 2.3 * uS, r * 1.9 - uT * 3.2)) * 0.62 + n3(vec3(q * 5.0 * uS + 9.0, r * 3.6 - uT * 5.5)) * 0.38;
          float reach = (0.1 + 0.95 * smoothstep(0.22, 0.85, n)) * lean;
          float k = (r - 0.92) / max(0.05, reach);
          float f = smoothstep(1.0, 0.45, k) * smoothstep(0.1, 0.42, n + 0.35 * (1.0 - k));
          float glow = exp(-max(0.0, r - 0.95) * 4.2) * 0.35 * smoothstep(1.9, 1.5, r);
          float a = (f * 0.95 + glow) * uA;
          vec3 c = mix(uC2, uC, smoothstep(0.9, 0.1, k));
          c = mix(c, vec3(1.0), smoothstep(0.35, 0.0, k) * 0.45);
          gl_FragColor = vec4(c * a, f * uA * 0.3);
        }`})),this.mesh.renderOrder=1}set(e,t,n,r,i,a=0,o=0,s=1){if(this.mesh.visible=t>.01,!this.mesh.visible)return;this.mesh.scale.setScalar(e*3.8);let c=Tm(n),l=Tm(r);this.u.uC.value.set(...c),this.u.uC2.value.set(...l),this.u.uA.value=t,this.u.uT.value=i%50,this.u.uS.value=s,this.u.uD.value.set(a,o)}};function th(e,t,n){let r=new Js({map:e,roughness:.24,metalness:.05});return r.fx={uRim:{value:new H(t).multiplyScalar(n)},uFlash:{value:0},uTint:{value:new Tr(0,0,0,0)}},r.onBeforeCompile=e=>{Object.assign(e.uniforms,r.fx),e.fragmentShader=`uniform vec3 uRim; uniform float uFlash; uniform vec4 uTint;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
      float fr = 1.0 - clamp(dot(normalize(vViewPosition), normalize(vNormal)), 0.0, 1.0);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, uTint.rgb * (0.35 + gl_FragColor.rgb), uTint.a * (0.45 + 0.55 * fr));
      gl_FragColor.rgb += uRim * pow(fr, 2.4);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0), clamp(uFlash * (0.82 + 0.5 * fr), 0.0, 1.0));`)},r.customProgramCacheKey=()=>`bcball`,r}var nh=[`classic`,`confetti`,`pixel`,`electric`,`ice`,`void`],rh=Math.PI*2,Z=(e,t)=>e+Math.random()*(t-e),ih=.06,ah=.66;function oh(e,t,n,r,i,a={}){let o=a.shell??1,s=a.flash??1;e.add({x:t*.4,y:n*.4,z:ih,cell:Y.glow,size:15,to:17,life:.55,color:r,alpha:.62}),e.add({x:t,y:n,z:ah,cell:Y.glow,size:6.5*s,to:8.5*s,life:.4,color:r,alpha:1}),e.add({x:t,y:n,z:ah,cell:Y.flash,size:3.6*s,to:6.8*s,rot:Z(0,rh),life:.24,color:i,hot:.97,fade:.7}),e.add({x:t,y:n,z:ah,cell:Y.flash,size:2.4*s,to:4.6*s,rot:Z(0,rh),life:.34,color:r,hot:.97,fade:.7,delay:.03}),e.add({x:t,y:n,z:ah,cell:Y.lens,size:10*s,to:13*s,ratio:.7,life:.3,color:i,hot:.95}),e.add({x:t,y:n,z:.6,cell:Y.sphere,size:1.2,to:7*o,life:.42,color:r,hot:.35,fade:1}),e.add({x:t,y:n,z:.6,cell:Y.sphere,size:.6,to:3.6*o,life:.26,color:i,hot:.7,fade:.8,delay:.03}),a.ring!==!1&&e.ring(t,n,9.4*o,i,.46,{fade:1.3})}var sh=(e,t,n,r,i,a=15)=>e.chips(t,n,a,Y.chunk,[r,r,i],{speed:12,size:.52,grav:13,life:1,spin:18,drag:.35}),ch={classic:{name:`Classic Boom`,price:0,currency:`coins`,glow:`#ff6a0a`,play(e,t,n,r,i){oh(e,t,n,`#ff6a0a`,`#ffc21a`),e.add({x:t,y:n,z:ah,cell:Y.crown,size:1.6,to:6.2,rot:Z(0,rh),life:.42,color:`#ffd84a`,color1:`#ff5a0a`,hot:.5}),e.smoke(t,n,15,`#ffc21f`,`#ff6a0a`,{size:1.1,to:2.6,speed:6.5,life:.55,off:.8,alpha:.9,add:.85,rise:1.1,delay:.08});for(let r=e.p.n(13);r>0;r--){let r=Z(0,rh),i=Z(3,8);e.add({x:t+Math.cos(r)*.7,y:n+Math.sin(r)*.7,z:ah,vx:Math.cos(r)*i,vy:Math.sin(r)*i,drag:.04,cell:Y.flame,size:Z(1.4,2.4),to:.6,rot:r-Math.PI/2,life:Z(.3,.6),color:`#ffd21a`,color1:`#ff3a0a`,hot:.5,add:.8})}e.sparks(t,n,44,[`#ffffff`,`#ffd21a`,`#ff8a1a`],{speed:24,size:.75,life:.6}),e.sparks(t,n,22,[`#ffc21a`,`#ff6a14`],{speed:12,size:.4,life:1.1,grav:13,drag:.4}),sh(e,t,n,r,i);for(let[r,i]of[[.16,1.5],[.3,1.9]])e.later(r,()=>{let r=Z(0,rh);e.blast(t+Math.cos(r)*i,n+Math.sin(r)*i,.8)})}},confetti:{name:`Confetti Pop`,price:900,currency:`coins`,glow:`#ff3a9a`,play(e,t,n,r,i){let a=[`#ff2e88`,`#18c6ff`,`#ffe01f`,`#4dff3a`,`#a83aff`,`#ff8a1a`,`#ffffff`];oh(e,t,n,`#ff2e9a`,`#ffd21a`,{shell:.85}),e.smoke(t,n,6,`#ff9ad0`,`#b03aff`,{size:.9,to:2.2,speed:5,life:.6,alpha:.5,add:.45});for(let r=e.p.n(480);r>0;r--){let i=Z(0,rh),o=3+45*Math.sqrt(Math.random()),s=r%5==0;e.add({x:t,y:n,z:Z(.3,2.1),vx:Math.cos(i)*o,vy:Math.sin(i)*o+2,drag:.012,grav:Z(1.6,3.6),cell:s?Y.curl:Y.rect,size:s?Z(.5,.8):Z(.24,.42),rot:Z(0,rh),spin:Z(-5,5),flip:Z(6,15),life:Z(1.7,2.9),color:a[r%a.length],add:0,fade:.25})}e.chips(t,n,9,Y.star,[`#ffe01f`,`#ff2e88`,`#18c6ff`],{speed:13,size:.62,grav:7,life:.9,add:.3}),e.sparks(t,n,26,[`#ffffff`,`#ffe01f`,`#ff5aa8`],{speed:20,size:.55}),sh(e,t,n,r,i,7)}},pixel:{name:`Pixel Break`,price:1400,currency:`coins`,glow:`#2dff3a`,play(e,t,n,r,i){oh(e,t,n,`#17e02e`,`#b0ff4a`,{shell:.8,flash:.85,ring:!1});for(let a=-3;a<=3;a++)for(let o=-3;o<=3;o++){if(a*a+o*o>11||Math.random()>e.p.quality+.15)continue;let s=Math.hypot(a,o)||1,c=Z(3,13);e.add({x:t+a*.25,y:n+o*.25,z:Z(.7,1.6),vx:a/s*c+Z(-1,1),vy:o/s*c+Z(0,4),drag:.25,grav:12,cell:Y.rect,ratio:1.78,size:Z(.36,.56),to:.3,rot:0,spin:0,life:Z(.8,1.4),color:(a+o)%3?r:a?i:`#ffffff`,add:0,fade:.3})}for(let r=e.p.n(40);r>0;r--){let r=Math.round(Z(0,8))*(rh/8),i=Z(5,19);e.add({x:t,y:n,z:ah,vx:Math.cos(r)*i+Z(-2,2),vy:Math.sin(r)*i+Z(-2,2),drag:.03,cell:Y.rect,ratio:1.78,size:Z(.12,.28),to:.05,life:Z(.4,.9),color:Math.random()<.6?`#3dff4a`:`#c8ff5a`,hot:.3,add:.9})}for(let[r,i]of[[0,1],[.09,.66]])e.later(r,()=>{for(let r=0;r<4;r++){let a=r*rh/4;e.add({x:t,y:n,z:ah,vx:Math.cos(a)*9*i,vy:Math.sin(a)*9*i,drag:.05,cell:Y.streak,size:.6,to:6.6*i,ratio:.2,rot:a+Math.PI/2,life:.4,color:`#8dff5a`,hot:.8})}});e.smoke(t,n,6,`#3dff4a`,`#0a4a2a`,{size:.8,to:2,speed:4,life:.6,alpha:.6,add:.25})}},electric:{name:`Thunder`,price:90,currency:`gems`,glow:`#1f9cff`,play(e,t,n,r,i){oh(e,t,n,`#1f8cff`,`#8fe8ff`);let a=(r,i)=>{for(let a=e.p.n(i);a>0;a--){let o=a/i*rh+Z(-.3,.3);e.add({x:t+Math.cos(o)*r,y:n+Math.sin(o)*r,z:ah,cell:Y.arc,size:Z(2,3.1),rot:o+Z(-.35,.35),life:Z(.1,.2),color:Math.random()<.7?`#5ac8ff`:`#fff27a`,hot:.95,fade:.4})}};for(let r of[0,.25])e.add({x:t+r,y:(n+5.4)/2,z:1.2,cell:Y.arc,size:Math.max(2,5.8-n),ratio:.5,rot:Math.PI/2,life:.22,color:`#b0ecff`,hot:.97,fade:.4});a(1.1,11),e.later(.1,()=>a(2.2,11)),e.later(.22,()=>a(3,9)),e.later(.38,()=>a(1.8,6)),e.later(.55,()=>a(2.6,4)),e.sparks(t,n,50,[`#ffffff`,`#5ac8ff`,`#fff27a`],{speed:27,size:.6,life:.45}),e.sparks(t,n,18,[`#8fe8ff`],{speed:10,size:.32,life:1,grav:12,drag:.4}),e.smoke(t,n,9,`#3a9cff`,`#141a4a`,{size:.9,to:2.4,speed:5,life:.8,alpha:.75,add:.2}),e.add({x:t,y:n,z:ih,cell:Y.crack,size:4.6,rot:Z(0,rh),life:1.1,color:`#3ab4ff`,hot:.6,fade:1.4}),sh(e,t,n,r,i,10)}},ice:{name:`Frozen Shatter`,price:140,currency:`gems`,glow:`#3fd0ff`,play(e,t,n,r,i){oh(e,t,n,`#1fb4ff`,`#c4f6ff`,{flash:.9}),e.add({x:t,y:n,z:ih,cell:Y.crack,size:6.4,rot:Z(0,rh),life:1.5,color:`#8fe8ff`,hot:.5,fade:.9}),e.add({x:t,y:n,z:ah,cell:Y.crown,size:1.5,to:5.6,rot:Z(0,rh),life:.45,color:`#e4fbff`,color1:`#2fb4ff`,hot:.4,add:.7});for(let r=e.p.n(17);r>0;r--){let i=r/17*rh+Z(-.15,.15),a=Z(9,21);e.add({x:t+Math.cos(i)*.6,y:n+Math.sin(i)*.6,z:Z(.7,1.5),vx:Math.cos(i)*a,vy:Math.sin(i)*a,drag:.02,grav:2,cell:Y.shard,size:Z(.4,.62),ratio:2.1,rot:i-Math.PI/2,life:Z(.6,1.1),color:r%3?`#9fecff`:`#ffffff`,add:.18,fade:.35})}e.chips(t,n,30,Y.shard,[`#ffffff`,`#8fe8ff`,`#3fc0f5`],{speed:12,size:.4,grav:11,life:1.1,spin:16,add:.15,drag:.35}),e.chips(t,n,13,Y.snow,[`#ffffff`,`#bff2ff`],{speed:8,size:.6,grav:1.2,life:1.5,spin:3,add:.6,drag:.1}),e.smoke(t,n,12,`#dffaff`,`#2f9cf0`,{size:.9,to:2.8,speed:6,life:1,alpha:.6,add:.25,rise:-.3}),e.glints(t,n,13,`#ffffff`,{r:3,size:.85,life:.6,delay:.7}),sh(e,t,n,r,i,6)}},void:{name:`Black Hole`,price:260,currency:`gems`,glow:`#a82bff`,play(e,t,n,r,i){for(let r=e.p.n(42);r>0;r--){let i=Z(0,rh),a=Z(2.4,5);e.add({x:t+Math.cos(i)*a,y:n+Math.sin(i)*a,z:ah,vx:-Math.cos(i)*a*2.9-Math.sin(i)*3.4,vy:-Math.sin(i)*a*2.9+Math.cos(i)*3.4,cell:Y.streak,size:Z(.4,.8),ratio:.5,align:.06,life:.33,color:r%3?`#b43aff`:`#ff3ad0`,hot:.6,fadeIn:.3,fade:.3})}e.add({x:t,y:n,z:ah,cell:Y.sphere,size:6.5,to:1.1,life:.34,color:`#a82bff`,hot:.3,fadeIn:.3,fade:.2}),e.add({x:t,y:n,z:ah,cell:Y.orb,size:.6,to:2.5,life:.42,color:`#12001f`,add:0,fade:.15}),e.add({x:t,y:n,z:.68,cell:Y.ring,size:1.6,to:2.9,rot:0,spin:9,life:.42,color:`#ff5af0`,hot:.8,fade:.2}),e.chips(t,n,8,Y.chunk,[r,i],{speed:5,size:.4,grav:0,life:.32,spin:20}),e.later(.32,()=>{oh(e,t,n,`#9a1fff`,`#ff4ae0`,{shell:1.1}),e.add({x:t,y:n+.1,z:ah,cell:Y.sigil,size:2.6,to:6.2,life:.95,color:`#e07aff`,hot:.7,fade:.9}),e.add({x:t,y:n,z:ah,cell:Y.crown,size:1.6,to:6.4,rot:Z(0,rh),life:.45,color:`#ff6af0`,color1:`#6a14ff`,hot:.4}),e.smoke(t,n,15,`#a83aff`,`#14032e`,{size:1.1,to:3,speed:6.5,life:1.1,alpha:.95,add:.08,delay:.08}),e.sparks(t,n,46,[`#ffffff`,`#e07aff`,`#ff4ae0`],{speed:25,size:.7,life:.6}),e.add({x:t,y:n,z:ah,cell:Y.embers,size:2,to:7.5,rot:Z(0,rh),spin:.6,life:1.2,color:`#d05aff`,hot:.7}),sh(e,t,n,r,i,12)})}}},lh=.03,uh=np;function dh(e,t,n,r={}){return new Xa(new Fs(t,n),new Ra({map:e,color:r.color??`#ffffff`,transparent:!0,opacity:r.opacity??1,depthWrite:!1,blending:r.additive?2:1}))}var fh=e=>e.material,ph=new Set([`laser`,`beam`,`electric`,`electroking`,`ray`,`shackles`,`zone`,`range`,`charge`,`potion`]),mh=class{constructor(e,t,n){this.stage=e,this.worldUi=t,this.sfx=n,this.battle=null,this.units=new Map,this.ents=new Map,this.fx=new Wm,this.knock=null,this.explosions=[`classic`,`classic`],this.t=0,this.dieGeo=new ff(.72,.72,.72,3,.12),this.dieMats=[1,2,3,4,5,6].map(e=>new Js({map:mf(e),roughness:.4})),this.onHit=()=>{},this.ema=16,e.field.add(this.fx.t.mesh,this.fx.p.mesh),vh.add(this.dieGeo);let r=new ii;r.add(...[`laser`,`beam`,`bolt`,`strike`].map(e=>new Qm(e,`#ffffff`,1).mesh),new $m(`#ffffff`).mesh,new eh().mesh,new Xa(Ym,th(yp.pixel(),`#ffffff`,1)),dh(yp.pixel(),1,1),dh(yp.pixel(),1,1,{additive:!0})),r.visible=!1,e.field.add(r),e.renderer.compileAsync(e.scene,e.camera)}attach(e,t){this.clear(),this.battle=e,this.explosions=t;for(let t of e.units)this.addUnit(t)}clear(){for(let e of this.units.values())this.stage.field.remove(e.root),_h(e.root),e.label.remove();for(let[e,t]of this.ents)this.dropEnt(e,t);this.units.clear(),this.ents.clear(),this.knock=null,this.fx.clear(),this.worldUi.querySelectorAll(`.pop`).forEach(e=>e.remove()),this.battle=null}get attached(){return this.battle}addUnit(e){let t=new ii,n=Qp(e.balls),r=Vm(e.balls[0]),i=e.balls.some(e=>ph.has(e)),a=th(n,e.balls.length>1?Vm(e.balls[i&&!ph.has(e.balls[0])?1:0]):r,i?2.2:.85),o=new Xa(new Is(1,40,28),a),s=new ii,c=new ii;if(c.add(o),s.add(c),t.add(s),e.balls.includes(`vampire`))for(let e of[-1,1]){let t=new Xa(new go(.26,.6,4),new Js({color:`#c9142a`,roughness:.4}));t.rotation.z=-e*.5,t.position.set(e*.56,1,.1),c.add(t)}let l=new Xa(new mo(1.05,24),new Ra({color:`#0b1220`,transparent:!0,opacity:.35,depthWrite:!1}));l.position.set(.14,-.14,-.98),t.add(l);let u=new eh;u.mesh.position.z=-.45,t.add(u.mesh);let d=dh(yp.glowDot(),4.4,4.4,{additive:!0,opacity:i?.42:.2,color:r});d.position.z=-.5,t.add(d);let f=new Xa(new Is(1.12,24,16),new Js({color:`#8fe4ff`,transparent:!0,opacity:0,roughness:.1,depthWrite:!1}));t.add(f),this.stage.field.add(t);let p=document.createElement(`div`);p.className=`hp`,p.innerHTML=`<span class="v"></span><span class="badge"></span>`,this.worldUi.appendChild(p);let m={u:e,root:t,sq:s,inner:c,sphere:o,mat:a,aura:u,halo:d,ice:f,label:p,hpEl:p.querySelector(`.v`),badgeEl:p.querySelector(`.badge`),shownHp:-1,dying:0,color:r,trail:this.fx.t.make({width:e.r*1.35,life:.3,color:e.balls.length>1?Vm(e.balls[1]):r,alpha:.5,z:.14}),s:0,sv:0,sa:0,flash:0,dashing:!1,lastVx:e.vx,lastVy:e.vy};return this.units.set(e.id,m),m}makeEnt(e){let t=(e,t)=>{t.position.set(e.x,e.y,uh),t.rotation.z=e.angle},n=(e,t,n=1)=>{let r=fh(t);r.opacity=n*Math.min(1,e.life/.35,(e.maxLife-e.life)/.12+.2)},r=(e,t,r,i,a,o=0)=>{let s=new ii,c=dh(e,1,t,{color:r,additive:i});return s.add(c),{obj:s,up:(t,r)=>{let i=Math.hypot(t.bx-t.ax,t.by-t.ay);r.position.set((t.ax+t.bx)/2,(t.ay+t.by)/2,a),r.rotation.z=Math.atan2(t.by-t.ay,t.bx-t.ax),c.scale.x=Math.max(.01,i),o&&e&&(e.repeat.x=i*o),n(t,c)}}},i=(e,t=.12,n=.35)=>Math.min(1,e.life/n,(e.maxLife-e.life)/t);switch(e.kind){case`knife`:return{obj:dh(yp.knife(),1.15,.3),up:t};case`arrow`:return{obj:dh(yp.arrow(),1.4,.36),up:t};case`bullet`:return{obj:dh(yp.bullet(),.62,.26,{additive:!0}),up:t};case`apple`:return{obj:dh(yp.apple(),.86,.86),up:(e,t,n)=>{t.position.set(e.x,e.y,uh),t.rotation.z=n*8}};case`appleGround`:return{obj:dh(yp.apple(),.78,.78),up:(e,t,r)=>{t.position.set(e.x,e.y,.3),t.scale.setScalar(1+Math.sin(r*5)*.06),n(e,t)}};case`cactus`:return{obj:dh(yp.cactus(),1.05,1.05),up:(e,t,n)=>{t.position.set(e.x,e.y,uh),t.rotation.z=n*6}};case`bee`:return{obj:dh(yp.bee(),.8,.8),up:(e,t,n)=>{t.position.set(e.x,e.y,uh+Math.sin(n*30)*.05),t.rotation.z=e.angle+Math.PI}};case`shard`:return{obj:dh(yp.shard(),.72,.36),up:t};case`icespike`:return{obj:dh(yp.icespike(),.85,.32),up:t};case`cannonball`:return{obj:new Xa(new Is(.26,16,12),new Js({color:`#1c1f26`,roughness:.3,metalness:.5})),up:(e,t)=>t.position.set(e.x,e.y,uh)};case`raybolt`:return{obj:dh(yp.raybolt(),1.15,.42,{additive:!0}),up:t};case`harpoon`:if(e.n===1){let e=yp.rope().clone();return e.needsUpdate=!0,r(e,.12,`#ffffff`,!1,uh-.1,3)}return{obj:dh(yp.harpoon(),1.5,.38),up:t};case`hook`:return{obj:dh(yp.hook(),.9,.9),up:(e,t,n)=>{t.position.set(e.x,e.y,uh),t.rotation.z=n*14}};case`potionFlask`:return{obj:dh(yp.flask(e.n),.8,.8),up:(e,t)=>{let n=1-e.life/e.maxLife;t.position.set(e.x,e.y,uh+Math.sin(n*Math.PI)*1.4),t.rotation.z=e.angle}};case`puddle`:return{obj:dh(yp.puddle(),e.r*2.5,e.r*2.5),up:(e,t,r)=>{let i=Math.min(1,(e.maxLife-e.life)/.22);t.position.set(e.x,e.y,lh),t.rotation.z=e.id*1.7,t.scale.set(i*(1+Math.sin(r*3+e.id)*.03),i*(1+Math.cos(r*3.4+e.id)*.03),1),n(e,t,1)}};case`frost`:return{obj:dh(yp.frost(e.id%3),e.r*2.7,e.r*2.7),up:(e,t)=>{let r=Math.min(1,(e.maxLife-e.life)/.16);t.position.set(e.x,e.y,.04),t.rotation.z=e.id*2.1,t.scale.setScalar(.4+.6*r),n(e,t,.95)}};case`web`:return{obj:dh(yp.web(),e.r*2.2,e.r*2.2),up:(e,t)=>{t.position.set(e.x+Math.cos(e.angle)*e.r*.5,e.y+Math.sin(e.angle)*e.r*.5,.06),n(e,t,.95)}};case`zone`:{let e=new $m(`#ff1f1f`,{fill:.75,wobble:.05,color2:`#8a0010`});return{obj:e.mesh,up:(t,n,r)=>{let a=i(t,.25,.3);e.set(t.x,t.y,.05,t.r*(.9+.1*a),a*(.85+Math.sin(r*9)*.15),r)}}}case`warn`:{if(!(e.r>0))return{obj:new ii};let t=new $m(`#ff3a1f`,{fill:.15,wobble:.01,dash:16});return{obj:t.mesh,up:(e,n,r)=>{let i=1-e.life/e.maxLife;t.set(e.x,e.y,.06,e.r*(1.5-.5*i),.6+Math.sin(r*34)*.4,r)}}}case`potionZone`:{let t=new $m(Um[e.n],{fill:.6,wobble:.035});return{obj:t.mesh,up:(e,n,r)=>{let a=i(e,.2,.4);t.set(e.x,e.y,.05,e.r*Math.min(1,.6+.4*a),a,r)}}}case`die`:{let t=[0,1,2,3,4,5].map(t=>this.dieMats[(e.n+t)%6]);t[4]=this.dieMats[e.n-1];let n=new Xa(this.dieGeo,t),r=e.n;return{obj:n,up:(e,t)=>{let n=t;e.n!==r&&(r=e.n,n.material[4]=this.dieMats[e.n-1],t.rotation.set(.25,-.2,e.angle)),t.position.set(e.x,e.y,.38);let i=e.maxLife-e.life;t.scale.setScalar(Math.min(1,i/.12)*Math.min(1,e.life/.25)*(1+Math.max(0,.15-i)*3))}}}case`bomb`:{let e=new ii,t=new Xa(new Is(.42,20,14),new Js({color:`#171236`,roughness:.22,metalness:.2,emissive:new H(`#ff2200`),emissiveIntensity:0})),n=new Xa(new ho(.06,.06,.3,8),new Js({color:`#c9b07a`}));n.position.set(.1,.45,.1);let r=dh(yp.glowDot(),.5,.5,{additive:!0,color:`#ffcf3a`});return r.position.set(.12,.62,.15),e.add(t,n,r),{obj:e,up:(e,n,i)=>{n.position.set(e.x,e.y,.45);let a=1-e.life/e.maxLife;n.scale.setScalar(1+Math.max(0,Math.sin(i*(8+a*30)))*.12*a),t.material.emissiveIntensity=Math.max(0,Math.sin(i*(8+a*30)))*(.35+a*1.5),r.scale.setScalar(.7+Math.random()*.5)}}}case`coneBomb`:return{obj:dh(yp.coneBomb(),.8,.8),up:(e,t,n)=>{t.position.set(e.x,e.y,.4),t.rotation.z=Math.sin(n*25)*.2}};case`trap`:{let e=new ii,t=new $m(`#ff1f48`,{fill:1.05,wobble:.015,color2:`#b00028`,line:.7}),n=dh(yp.trap(),2.62,2.62);return n.renderOrder=2,e.add(t.mesh,n),{obj:e,up:(e,r,i)=>{let a=e.maxLife-e.life,o=e.n>0,s=o?Math.min(1,a/.6):Math.min(1,e.life/.4);r.position.set(e.x,e.y,.05),t.set(0,0,0,e.r*.98,s*(o?.8+Math.sin(i*5+e.id)*.2:1.3),i),n.rotation.z=i*(o?.6:7),n.scale.setScalar(e.r*(o?1.25-.25*s:.82+.1*Math.sin(i*40))),fh(n).opacity=s}}}case`chain`:{let t=e.n===2,n=new ii,r=new $m(t?`#ff1230`:`#ff1f48`,{fill:0,wobble:.09,line:t?1:.7});n.add(r.mesh);let i=t?null:dh(yp.trap(),2.6,2.6);return i&&n.add(i),{obj:n,up:(e,n,a)=>{let o=Math.min(1,e.life/.3);n.position.set(e.x,e.y,np+.05),r.set(0,0,0,(t?1.02:1.1)+Math.sin(a*16)*.05,o,a),i&&(i.rotation.z=-a*3,fh(i).opacity=o)}}}case`spike`:case`poisonSpike`:{let t=dh(yp.spike(e.kind===`poisonSpike`),1.35,1.35);return t.geometry.translate(.67,0,0),{obj:t,up:(e,t)=>{t.position.set(e.x,e.y,.2),t.rotation.z=e.angle;let r=e.maxLife-e.life;t.scale.set(Math.min(1,r/.15),1,1),n(e,t)}}}case`track`:{let e=yp.track().clone();return e.needsUpdate=!0,r(e,.9,`#ffffff`,!1,.04,1.2)}case`train`:return{obj:dh(yp.train(),2.2,1.1),up:(e,t)=>{t.position.set(e.x,e.y,.5),t.rotation.z=e.angle}};case`node`:return{obj:dh(yp.node(),1.1,1.1,{additive:!0}),up:(e,t,r)=>{t.position.set(e.x,e.y,.3),t.rotation.z=r*3,t.scale.setScalar(.9+Math.sin(r*20)*.18),n(e,t)}};case`lightning`:{let e=new Qm(`bolt`,`#ffc21a`,1.5);return{obj:e.mesh,up:(t,n,r)=>e.set(t.ax,t.ay,t.bx,t.by,.15,i(t,.08),r+t.id)}}case`beam`:{let e=new Qm(`beam`,`#14e8e8`,2.1);return{obj:e.mesh,up:(t,n,r)=>{let a=i(t,.1,.18);e.set(t.ax,t.ay,t.bx,t.by,uh-.1,a,r,.3+.7*a+Math.sin(r*46)*.07)}}}case`chessStrike`:{let e=new Qm(`strike`,`#ff1a1a`,1.5);return{obj:e.mesh,up:(t,n,r)=>{let i=t.maxLife-t.life,a=i>.35;e.set(t.ax,t.ay,t.bx,t.by,.09,a?Math.min(1,t.life/.25)*1.15:.35+Math.sin(r*50)*.2,r,a?1+Math.max(0,.5-i)*4:.32)}}}case`laser`:{let e=new ii,t=new Qm(`laser`,`#cf1fff`,1.75),n=[0,1].map(()=>{let e=dh(yp.post(),.78,.78);return e.renderOrder=3,e});return e.add(t.mesh,...n),{obj:e,up:(e,r,i)=>{let a=Math.min(1,(e.maxLife-e.life)/.09),o=Math.min(1,e.life/.4),s=e.ax+(e.bx-e.ax)*a,c=e.ay+(e.by-e.ay)*a;t.set(e.ax,e.ay,s,c,.08,o,i+e.id,1+Math.max(0,.35-(e.maxLife-e.life))*3),n[0].position.set(e.ax*.975,e.ay*.975,.12),n[1].position.set(s*.975,c*.975,.12),n.forEach(e=>{fh(e).opacity=o})}}}case`turret`:case`rayTurret`:return{obj:dh(yp.turret(e.kind===`rayTurret`),1.4,1.4),up:(e,t)=>{t.position.set(Math.max(-4.6,Math.min(4.6,e.x)),Math.max(-4.6,Math.min(4.6,e.y)),.3),t.rotation.z=e.angle;let r=e.maxLife-e.life;t.scale.setScalar(Math.min(1,r/.2)),n(e,t)}};case`helper`:return{obj:dh(yp.helper(),1,1),up:(e,t)=>{t.position.set(e.x,e.y,.6),t.rotation.z=e.angle,t.scale.setScalar(e.r*2.4)}};case`blade`:return{obj:dh(yp.blade(),1,1),up:(e,t)=>{t.position.set(e.x,e.y,.6),t.rotation.z=e.angle*3}};case`axe`:return{obj:dh(yp.axe(),1.65,1.65),up:(e,t)=>{t.position.set(e.x,e.y,.6),t.rotation.z=e.angle-Math.PI/2}};case`tail`:return{obj:new Xa(new Is(e.r,20,14),new Js({color:`#eeeeea`,roughness:.35})),up:(e,t)=>{t.position.set(e.x,e.y,e.r)}};case`spear`:return{obj:dh(yp.spear(),2.2,.55),up:(e,t)=>{t.position.set(e.x-Math.cos(e.angle)*.55,e.y-Math.sin(e.angle)*.55,.7),t.rotation.z=e.angle}};case`ring`:{let e=new $m(`#ffc21a`,{fill:.22,wobble:.03,color2:`#ffb300`});return{obj:e.mesh,up:(t,n,r)=>e.set(t.x,t.y,.05,t.r,1,r)}}case`chessBoard`:return{obj:dh(yp.chess(),10,10),up:(e,t)=>{t.position.set(0,0,.012);let n=e.maxLife-e.life;fh(t).opacity=Math.min(.92,n/.12,e.life/.3),t.scale.setScalar(.5+.5*Math.min(1,1-(1-Math.min(1,n/.18))**3))}};default:return{obj:new ii}}}update(e){this.t+=e;let t=this.battle;if(t){this.handle(t.drain());for(let n of t.units){let t=this.units.get(n.id);t||(t=this.addUnit(n)),this.syncUnit(t,e)}let n=new Set;for(let r of t.ents){n.add(r.id);let i=this.ents.get(r.id);if(!i){let e=Hm[r.kind];i={e:r,...this.makeEnt(r),trail:e?this.fx.t.make({color:r.kind===`potionFlask`?Um[r.n]:e[0],width:e[1],life:e[2],z:.6}):null,hit:!1,z:uh},this.ents.set(r.id,i),this.stage.field.add(i.obj),t.time>0&&this.fx.spawn(r)}i.up?.(r,i.obj,this.t),i.trail&&this.fx.t.push(i.trail,i.obj.position.x,i.obj.position.y+(r.kind===`potionFlask`?i.obj.position.z*.12:0)),t.time>0&&!t.over&&this.fx.live(r,e,.2)}for(let[e,t]of this.ents)n.has(e)||(t.hit&&gh.has(t.e.kind)||this.fx.gone(t.e,t.e.life<=0),this.dropEnt(e,t));if(t.over&&t.winner!==-1&&this.knock){let n=this.knock.t;this.knock.t+=e;let r=[...this.units.values()].filter(e=>!e.u.dead);if(n<.7&&this.knock.t>=.7){for(let e of r)this.fx.triumph(e.u.x,e.u.y,e.u.r),this.punch(e,Math.PI/2,.3);t.winner===0&&this.fx.party()}if(this.knock.t>.45)for(let t of r)this.fx.winner(t.u.x,t.u.y,t.u.r,e)}}this.fx.update(e)}dropEnt(e,t){this.stage.field.remove(t.obj),t.trail&&(t.trail.dead=!0),_h(t.obj),this.ents.delete(e)}syncUnit(e,t){let n=e.u;if(n.dead){e.label.style.display=`none`,e.trail&&(e.trail.dead=!0,e.trail=null),e.dying+=t;let r=e.dying/hh;e.root.visible=r<1,r<1&&(e.mat.fx.uFlash.value=.35+r,e.sq.scale.setScalar(n.r*(1+.32*r*r)),e.root.position.set(n.x+(Math.random()-.5)*.14,n.y+(Math.random()-.5)*.14,n.r),e.aura.set(n.r*1.2,1,`#ffffff`,e.color,this.t*2),fh(e.halo).opacity=1);return}e.root.visible=!0,e.root.position.set(n.x,n.y,n.r);let r=this.t+n.id*3.7,i=n.r/np;e.sv+=(-e.s*720-e.sv*19)*t,e.s=Math.max(-.2,Math.min(.34,e.s+e.sv*t));let a=n.dashT>0,o=Math.atan2(n.vy,n.vx);a&&!e.dashing&&this.fx.dashStart(n.x,n.y,o,e.color),e.dashing=a;let s=a&&Math.abs(e.s)<.06?-.13:e.s;a&&Math.abs(e.s)<.06&&(e.sa=o),e.sq.rotation.z=e.sa,e.sq.scale.set(n.r*(1-s),n.r*(1+s*.55),n.r),e.inner.rotation.z=-e.sa+Math.sin(r*2.5)*.08+(n.spinT>0?this.t*14:0),e.flash=Math.max(0,e.flash-t*7.5),e.mat.fx.uFlash.value=e.flash;let c=n.poison.length>0,l=n.freezeT>0,u=n.slowT>0,d=!!this.battle?.over&&!!this.knock,f=e.mat.fx.uTint.value;if(l?f.set(.25,.8,1.5,.6):c?f.set(.2,1.3,.12,.5):u?f.set(.35,.95,1.4,.4):f.w=0,d?e.aura.set(n.r,Math.min(1,this.knock.t*1.6),`#ffd21a`,`#ff8a0a`,r):l?(e.aura.set(n.r,1,`#8fe8ff`,`#1f7aff`,r*2.6,0,0,2.2),Math.random()<26*t&&this.fx.arcs(n.x,n.y,1,[`#8fe8ff`,`#fff27a`],1.2*i,{r:n.r*.95,z:1.8,life:.12})):c?e.aura.set(n.r,1,`#8dff2a`,`#0fae1f`,r):a?e.aura.set(n.r,1,e.color,e.color,r*2.4,-Math.cos(o)*.95,-Math.sin(o)*.95):e.aura.set(n.r,n.glow>.04?.25+n.glow*.75:0,e.color,e.color,r*(1+n.glow)),n.glow>.35&&!a&&Math.random()<n.glow*16*t){let t=Math.random()*6.283,r=n.r+.9;this.fx.add({x:n.x+Math.cos(t)*r,y:n.y+Math.sin(t)*r,z:.66,vx:-Math.cos(t)*3.6+n.vx*.8,vy:-Math.sin(t)*3.6+n.vy*.8,cell:Y.streak,size:.4,align:.05,ratio:.5,life:.26,color:e.color,hot:.6,fadeIn:.3,fade:.4})}fh(e.halo).color.setRGB(...Tm(d?`#ffb81a`:l?`#3fb4ff`:c?`#4dff1f`:e.color),mn),e.halo.scale.setScalar(i*(1+n.glow*.35+e.flash*.3+Math.sin(r*7)*.03)),e.ice.visible=l||u,e.ice.visible&&(e.ice.material.opacity=l?.4:.2),e.trail&&(this.fx.t.push(e.trail,n.x,n.y),e.trail.width=n.r*(a?2.1:1.35),e.trail.alpha=l||n.heldT>0?0:a?1:.5),a&&Math.random()<50*t&&this.fx.sparks(n.x,n.y,1,[e.color,`#ffffff`],{dir:o+Math.PI,spread:1.2,speed:10,size:.4});let p=this.stage.toScreen(n.x,n.y,n.r);e.label.style.display=``,e.label.style.transform=`translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px) translate(-50%, -50%)`,e.label.classList.toggle(`mini`,n.mini);let m=Math.max(0,Math.ceil(n.hp));m!==e.shownHp&&(e.shownHp=m,e.hpEl.textContent=String(m)),e.badgeEl.textContent!==n.badge&&(e.badgeEl.textContent=n.badge)}punch(e,t,n){e&&(n>.05&&(e.sa=t),e.sv=Math.max(e.sv,n*34))}handle(e){let t=!1;for(let n of e)switch(n.t){case`dmg`:{this.popup(`-`+n.v,n.x,n.y,`dmg`,void 0,n.v),this.onHit(n.side,n.v);let e=this.units.get(n.unit.id),t=n.unit.r,r=Math.hypot(n.x-n.hx,n.y-n.hy)>.05?Math.atan2(n.y-n.hy,n.x-n.hx):Math.random()*6.283,i=n.x-Math.cos(r)*t,a=n.y-Math.sin(r)*t,o=n.ent?this.ents.get(n.ent):void 0;if(o&&(o.hit=!0),n.kind===`bump`){if(n.src)for(let e of n.src.balls)this.fx.touch(e,i,a,r,n.v)}else this.fx.hit(n.kind,i,a,r,n.v,n.n);e&&(e.flash=Math.max(e.flash,n.kind===`poison`||n.kind===`overtime`?.25:Math.min(1.05,.45+n.v*.1)),n.v>=2&&n.kind!==`poison`&&this.punch(e,r,Math.min(.3,.07+n.v*.016)),n.v>=3&&e.hpEl.animate([{transform:`scale(${Math.min(1.55,1.2+n.v*.02)})`,color:`#ff5a4a`},{transform:`scale(1)`,color:`#ffffff`}],{duration:200,easing:`ease-out`})),n.v>=8&&this.stage.kick(Math.min(.42,.2+n.v*.01));break}case`heal`:this.popup(`+`+n.v,n.x,n.y,`heal`),this.fx.heal(n.x,n.y,n.v);break;case`text`:this.popup(n.s,n.x,n.y,`txt`,n.color),n.s.startsWith(`LEVEL`)?this.fx.levelUp(n.x,n.y):n.s.startsWith(`SPLIT`)&&this.fx.split(n.x,n.y);break;case`bump`:{this.sfx.bounce();let e=Math.atan2(n.b.y-n.a.y,n.b.x-n.a.x);this.fx.bump(n.x,n.y,e),this.punch(this.units.get(n.a.id),e,.2),this.punch(this.units.get(n.b.id),e,.2);break}case`wall`:this.sfx.impact(.25),this.fx.wall(n.x,n.y,n.unit),this.punch(this.units.get(n.unit.id),Math.abs(n.x)>=4.99?0:Math.PI/2,.15);break;case`boom`:if(t){t=!1;break}this.fx.blast(n.x,n.y,n.r*.85),this.stage.kick(.35);break;case`death`:{t=!0;let e=n.unit,r=this.explosions[e.side]??`classic`,i=K[e.balls[0]],a=!!this.battle?.over||!this.battle?.alive(e.side).length;this.fx.later(hh,()=>{ch[r].play(this.fx,e.x,e.y,i.base,i.dark),this.sfx.boom(),this.stage.kick(a?.85:.6),a&&(this.stage.punch(e.x,e.y),this.fx.slowmo(.3))}),a&&(this.knock={x:e.x,y:e.y,t:0}),this.sfx.ko();break}case`sfx`:n.id===`boom`?this.sfx.boom():n.id===`cannon`?this.sfx.cannon():n.id===`crack`?this.sfx.crack():n.id===`glass`?this.sfx.glass():n.id===`laser`?this.sfx.laser():n.id===`dice`?this.sfx.dice():n.id===`bee`?this.sfx.bee():n.id===`whoosh`?this.sfx.whoosh():n.id===`beep`?this.sfx.beep(1.2):n.id===`grab`?this.sfx.grab():n.id===`zap`?this.sfx.zap():n.id===`coin`&&this.sfx.coin()}}popup(e,t,n,r,i,a=0){let o=this.stage.toScreen(t,n,np),s=document.createElement(`div`);s.className=`pop `+r+(a>=10?` big`:a===1?` tiny`:``),s.textContent=e,i&&(s.style.color=i);let c=this.stage.ppu;s.style.left=o.x+(Math.random()-.5)*c*1.7+`px`,s.style.top=o.y-c*(.95+Math.random()*.35)+`px`,this.worldUi.appendChild(s),setTimeout(()=>s.remove(),r===`txt`?1300:900)}measure(e){this.ema+=(Math.min(60,e)-this.ema)*.03;let t=this.fx.p;this.ema>23&&t.quality>.35?(t.quality=Math.max(.35,t.quality-.2),this.ema=18):this.ema<17.5&&t.quality<1&&(t.quality=Math.min(1,t.quality+6e-4))}},hh=.11,gh=new Set([`knife`,`arrow`,`bullet`,`apple`,`cactus`,`bee`,`shard`,`icespike`,`cannonball`,`raybolt`,`harpoon`,`hook`,`die`]);function _h(e){e.traverse(e=>{let t=e;if(t.isMesh&&!t.userData.keep){vh.has(t.geometry)||t.geometry.dispose();for(let e of Array.isArray(t.material)?[]:[t.material])e.dispose()}})}var vh=new Set([Ym]),yh=null,bh=new Map;function xh(e){yh=e}function Sh(e,t,n,r,i=!1,a=!1){if(!yh)return``;let o=new Dr(t,t,{colorSpace:i?``:mn,samples:i?0:4}),s=yh.getRenderTarget(),c=yh.getClearAlpha();yh.setRenderTarget(o),yh.setClearColor(0,0),yh.clear(),yh.render(n,r);let l=new Uint8Array(t*t*4);if(yh.readRenderTargetPixels(o,0,0,t,t,l),yh.setRenderTarget(s),yh.setClearAlpha(c),o.dispose(),i)for(let e=0;e<l.length;e+=4){let n=e/4,r=n%t/t*2-1,i=Math.floor(n/t)/t*2-1,a=Math.max(l[e],l[e+1],l[e+2],l[e+3]);if(a)for(let t=0;t<3;t++)l[e+t]=Math.min(255,l[e+t]*255/a);l[e+3]=a*Math.min(1,Math.max(0,(1-Math.hypot(r,i))/.22))}let u=document.createElement(`canvas`);u.width=u.height=t;let d=u.getContext(`2d`),f=d.createImageData(t,t);for(let e=0;e<t;e++)f.data.set(l.subarray((t-1-e)*t*4,(t-e)*t*4),e*t*4);d.putImageData(f,0,0);let p=(a?Ch(u,l,t):u).toDataURL();return bh.set(e,p),p}function Ch(e,t,n){let r=n,i=0,a=n,o=0;for(let e=0;e<n;e++)for(let s=0;s<n;s++)t[((n-1-e)*n+s)*4+3]>12&&(r=Math.min(r,s),i=Math.max(i,s),a=Math.min(a,e),o=Math.max(o,e));let s=document.createElement(`canvas`),c=s.width=s.height=n/2,l=s.getContext(`2d`),u=i-r+1,d=o-a+1,f=c*.97/Math.max(u,d);return l.imageSmoothingQuality=`high`,l.drawImage(e,r,a,u,d,(c-u*f)/2,(c-d*f)/2,u*f,d*f),s}function wh(e){let t=`fly:`+e,n=bh.get(t);if(n)return n;let r=new fi;r.add(new vc(0xffffff,3828432,1.7));let i=new Nc(0xffffff,2.6);i.position.set(-3,5,6);let a=new Nc(`#7fd0ff`,3);a.position.set(4,2,-5),r.add(i,a);let o=Kf(e);o.root.rotation.set(0,e===`dragon`?-.75:e===`rocket`?-.6:-.5,e===`rocket`?.55:e===`dragon`?.3:0),r.add(o.root),o.root.updateMatrixWorld(!0);let s=new Di;o.root.traverse(e=>{let t=e;t.isMesh&&s.expandByObject(t)});let c=s.getCenter(new B),l=s.getSize(new B),u=new Ac(24,1,.1,60);return u.position.copy(c).add(new B(0,e===`dragon`?.95:.34,1).normalize().multiplyScalar(Math.max(l.x,l.y*1.15)*.5/Math.tan(or.degToRad(12))+l.z*.3)),u.lookAt(c),Sh(t,512,r,u,!1,!0)}var Th={classic:.2,confetti:.3,pixel:.22,electric:.13,ice:.2,void:.5},Eh=null;function Dh(e){let t=`boom:`+e,n=bh.get(t);if(n)return n;Eh??(Eh=new Wm),Eh.clear(),ch[e].play(Eh,0,0,ch[e].glow,ch[e].glow);for(let t=0;t<Th[e];t+=1/60)Eh.update(1/60);let r=new fi;r.add(Eh.t.mesh,Eh.p.mesh);let i=new jc(-3.3,3.3,3.3,-3.3,.1,50);return i.position.z=10,Sh(t,224,r,i,!0)}var Oh={gold:[`#ffb31a`,`#fff0a0`],rare:[`#1f8cff`,`#a0dcff`],epic:[`#a62cff`,`#f0a8ff`],legendary:[`#ff8a0a`,`#ffe27a`],mythic:[`#ff1f48`,`#ffb0a0`]};function kh(e,t){let n=`burst:${e}:${t}`,r=bh.get(n);if(r)return r;let[i,a]=Oh[e]??Oh.gold;Eh??(Eh=new Wm),Eh.clear();let o=(e,t)=>e+Math.random()*(t-e),s=e=>Eh.add({x:0,y:0,life:1,...e});if(t){s({cell:Y.crown,size:5.4,rot:1,color:i,alpha:.4}),s({cell:Y.lens,size:7.2,ratio:.8,color:a,alpha:.8,hot:.8});for(let e=0;e<26;e++){let t=o(0,6.28),n=o(1.4,3.4);s({x:Math.cos(t)*n,y:Math.sin(t)*n,cell:e%3?Y.orb:Y.glint,size:e%3?o(.05,.14):o(.25,.6),color:e%2?a:i,hot:.7})}for(let e=0;e<16;e++){let e=o(0,6.28),t=o(1.8,2.9);s({x:Math.cos(e)*t,y:Math.sin(e)*t,cell:Y.streak,size:o(.5,1.1),ratio:.3,rot:e,color:a,hot:.6,alpha:.8})}}else{s({cell:Y.glow,size:7.2,color:i,alpha:.95});for(let e=0;e<4;e++)s({cell:Y.flash,size:o(6.2,7.4),rot:e*1.7,color:e%2?a:i,alpha:.5,hot:.4})}Eh.update(.001);let c=new fi;c.add(Eh.p.mesh);let l=new jc(-3.7,3.7,3.7,-3.7,.1,50);return l.position.z=10,Sh(n,384,c,l,!0)}var Ah=e=>`<div class="lightburst"><img src="${kh(e,0)}" alt=""><img src="${kh(e,1)}" alt=""></div>`,jh=new URL(`coin-RqWGStvK.webp`,import.meta.url).href,Mh=new URL(`crown-C3VEPoyK.webp`,import.meta.url).href,Nh=new URL(`emote-MTsRrRH5.webp`,import.meta.url).href,Ph=new URL(`gem-aImQG9bS.webp`,import.meta.url).href,Fh=new URL(`gift-DvNpWxms.webp`,import.meta.url).href,Ih=new URL(`inventory-Ah5Bf5h5.webp`,import.meta.url).href,Lh=new URL(`machineCoins-HJPjwDr6.webp`,import.meta.url).href,Rh=new URL(`machineGems-CEaW_p9r.webp`,import.meta.url).href,zh=new URL(`quest-DAc1Rxpk.webp`,import.meta.url).href,Bh=new URL(`store-D_6dirao.webp`,import.meta.url).href,Vh=Object.assign({"../assets/icons/coin.webp":jh,"../assets/icons/crown.webp":Mh,"../assets/icons/emote.webp":Nh,"../assets/icons/gem.webp":Ph,"../assets/icons/gift.webp":Fh,"../assets/icons/inventory.webp":Ih,"../assets/icons/machineCoins.webp":Lh,"../assets/icons/machineGems.webp":Rh,"../assets/icons/quest.webp":zh,"../assets/icons/store.webp":Bh}),Hh=e=>Vh[`../assets/icons/${e}.webp`]??``,Uh=e=>`<svg viewBox="0 0 32 32"><image href="${Hh(e)}" width="32" height="32"/></svg>`,Wh=[],Gh=()=>{for(let e of Object.values(Vh)){let t=new Image;t.src=e,Wh.push(t)}},Q={coin:Uh(`coin`),gem:Uh(`gem`),heart:`<svg viewBox="0 0 32 29"><path d="M16 28.5 13.7 26.4C5.5 19 0 14 0 8 0 3.5 3.5 0 8 0c2.6 0 5 1.2 6.5 3.1h3C19 1.2 21.4 0 24 0c4.5 0 8 3.5 8 8 0 6-5.5 11-13.7 18.4z" fill="#e8202f"/><path d="M8 3.5c-2.4 0-4.4 2-4.4 4.6" stroke="#ff8f97" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,sticker:`<svg viewBox="0 0 40 40"><path d="M8 6h18l8 8v14a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><circle cx="14" cy="18" r="2.2" fill="#fff"/><circle cx="24" cy="18" r="2.2" fill="#fff"/><path d="M12 24c4 4 10 4 14 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,store:Uh(`store`),inventory:Uh(`inventory`),emote:Uh(`emote`),quest:Uh(`quest`),gift:Uh(`gift`),refresh:`<svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,crown:Uh(`crown`),lock:`<svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="12" rx="3" fill="#c9ced8" stroke="#2a3346" stroke-width="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#2a3346" stroke-width="2.4" fill="none"/></svg>`,play:`<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="#fff"/></svg>`,soundOn:`<svg viewBox="0 0 40 40"><path d="M5 15h7l9-8v26l-9-8H5z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M27 14c3.4 3.4 3.4 8.6 0 12M32 9c6.4 6.2 6.4 15.8 0 22" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"/></svg>`,soundOff:`<svg viewBox="0 0 40 40"><path d="M5 15h7l9-8v26l-9-8H5z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M27.5 15l9 10M36.5 15l-9 10" stroke="#ff3b4e" stroke-width="4.2" stroke-linecap="round"/></svg>`,ad:`<svg viewBox="0 0 24 24"><path d="M7 4.2 19.4 12 7 19.8z" fill="#fff" stroke="#0d1b33" stroke-width="5.4" stroke-linejoin="round" paint-order="stroke"/></svg>`,close:`<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/></svg>`,sound:`<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#fff"/><path d="M16 8c2 2 2 6 0 8" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,clock:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#fff" stroke="#2a3346" stroke-width="2"/><path d="M12 7v5l3 3" stroke="#2a3346" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>`,hand:`<svg viewBox="0 0 48 56"><path d="M18 4c3 0 5 2 5 5v15l2-1c3-1 5 0 6 2l1 1c3-1 5 0 6 2 3-1 6 1 6 4v8c0 9-6 16-15 16h-3c-6 0-10-3-13-8L4 33c-2-3 0-6 3-6 2 0 4 1 5 3l1 2V9c0-3 2-5 5-5z" fill="#fff" stroke="#1a1d24" stroke-width="3" stroke-linejoin="round"/></svg>`,star:`<svg viewBox="0 0 24 24"><path d="M12 2l3 7 7 .6-5.4 4.6L18.2 21 12 17.3 5.8 21l1.6-6.8L2 9.6 9 9z" fill="#ffd23a" stroke="#a86a00" stroke-width="1.5" stroke-linejoin="round"/></svg>`},Kh=e=>`<span class="cur">${Q.coin}<b>${e}</b></span>`,qh=e=>`<span class="cur">${Q.gem}<b>${e}</b></span>`,Jh=(e,t=3)=>Array.from({length:t},(t,n)=>`<i class="heart${n<e?``:` lost`}">${Q.heart}</i>`).join(``),Yh=e=>e>=1e4?(e/1e3).toFixed(e>=1e5?0:1).replace(`.0`,``)+`K`:e.toLocaleString(`en-US`);function Xh(e){let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstElementChild}var $=(e,t)=>e.querySelector(t);function Zh(e,t,n={}){let r=Xh(`<div class="mback"><div class="win ${n.cls??``}">
    <div class="win-head"><div class="win-title lg">${t}</div><div class="win-extra">${n.header??``}</div>${n.noClose?``:`<button class="x">${Q.close}</button>`}</div>
    <div class="win-body"></div></div></div>`);e.appendChild(r),requestAnimationFrame(()=>r.classList.add(`in`));let i={root:r,body:$(r,`.win-body`),close(){r.classList.remove(`in`),setTimeout(()=>r.remove(),180),n.onClose?.()}};return r.querySelector(`.x`)?.addEventListener(`click`,()=>i.close()),r.addEventListener(`pointerdown`,e=>{e.target===r&&!n.noClose&&i.close()}),i}function Qh(e,t,n=`ok`){let r=Xh(`<div class="toast ${n} md">${t}</div>`);e.appendChild(r),setTimeout(()=>r.classList.add(`out`),1700),setTimeout(()=>r.remove(),2100)}function $h(e){e=Math.max(0,Math.ceil(e));let t=Math.floor(e/3600),n=Math.floor(e%3600/60),r=e%60;return t?`${t}h ${String(n).padStart(2,`0`)}m`:`${n}:${String(r).padStart(2,`0`)}`}var eg=()=>new Date().toISOString().slice(0,10);function tg(){return{v:1,coins:600,gems:0,level:1,xp:0,balls:{dice:1,laser:1,frost:1},explosions:[`classic`],flyers:[],equipped:{explosion:`classic`,flyer:null},stats:{matches:0,wins:0,streak:0,bestStreak:0},quests:{day:``,list:[]},shop:{day:``,items:[],bought:[],freePull:!1,adGems:0,adPull:!1},online:{day:``,seconds:0,claimed:[]},bundle:{id:`hellShackles`,ads:0,done:!1},boostUntil:0,tutorial:0,mode:`classic`,levelClaimed:1,muted:!1}}var ng={classic:1,confetti:1,pixel:1,electric:1,ice:1,void:1},rg={hoverboard:1,cloud:1,shark:1,rocket:1,ufo:1,dragon:1};function ig(e){if(!e)return null;try{let t=JSON.parse(e);if(!t||t.v!==1)return null;let n={...tg(),...t},r=tg();for(let e of[`balls`,`equipped`,`stats`,`quests`,`shop`,`online`,`bundle`])!n[e]||typeof n[e]!=`object`?Object.assign(n,{[e]:r[e]}):e!==`balls`&&Object.assign(n,{[e]:{...r[e],...n[e]}});for(let e of[`coins`,`gems`,`level`,`xp`,`boostUntil`,`tutorial`])Number.isFinite(n[e])||(n[e]=r[e]);Array.isArray(n.explosions)||(n.explosions=r.explosions),Array.isArray(n.flyers)||(n.flyers=r.flyers),n.explosions=n.explosions.filter(e=>e in ng),n.explosions.includes(`classic`)||n.explosions.unshift(`classic`),n.explosions.includes(n.equipped.explosion)||(n.equipped.explosion=`classic`),n.flyers=n.flyers.filter(e=>e in rg),n.equipped.flyer&&!n.flyers.includes(n.equipped.flyer)&&(n.equipped.flyer=null),n.mode!==`fusion`&&(n.mode=`classic`),n.muted=n.muted===!0;for(let e of Object.keys(n.balls))bp.includes(e)||delete n.balls[e];return n}catch{return null}}var ag=e=>Object.values(e.balls).filter(e=>(e??0)>0).length,og=e=>40+(e-1)*20,sg={price:600,odds:{Rare:.79,Epic:.19,Legendary:.02,Mythic:0}},cg={price:60,price10:540,odds:{Rare:.58,Epic:.33,Legendary:.09,Mythic:0}};function lg(e){let t={2:{kind:`coins`,n:200},3:{kind:`pull`},4:{kind:`gems`,n:30},5:{kind:`explosion`,id:`confetti`},6:{kind:`ball`,id:`frost`},7:{kind:`coins`,n:400},8:{kind:`flyer`,id:`hoverboard`},9:{kind:`gems`,n:60},10:{kind:`ball`,id:`harpoon`},12:{kind:`flyer`,id:`cloud`},15:{kind:`ball`,id:`chess`},20:{kind:`flyer`,id:`shark`}};return t[e]?t[e]:e%3==0?{kind:`gems`,n:40}:{kind:`coins`,n:150+e*25}}function ug(e,t=Math.random()){let n=0;for(let r of[`Mythic`,`Legendary`,`Epic`,`Rare`])if(n+=e[r],t<n)return r;return`Rare`}var dg=e=>e[Math.floor(Math.random()*e.length)],fg=e=>dg(Sp(ug(e))),pg={Rare:.6,Epic:.28,Legendary:.105,Mythic:.015};function mg(e=3,t=[]){let n=[],r=0;for(;n.length<e&&r++<200;){let e=fg(pg);!n.includes(e)&&!t.includes(e)&&n.push(e)}return n}function hg(e,t){let n=e.balls[t]??0;return e.balls[t]=n+1,n===0}function gg(e,t){switch(t.kind){case`coins`:return e.coins+=t.n,{};case`gems`:return e.gems+=t.n,{};case`ball`:return{isNew:hg(e,t.id)};case`explosion`:return e.explosions.includes(t.id)?(e.coins+=300,{}):(e.explosions.push(t.id),{isNew:!0});case`flyer`:return e.flyers.includes(t.id)?(e.coins+=300,{}):(e.flyers.push(t.id),{isNew:!0});case`pull`:return{}}}function _g(e,t){return t.kind===`pull`?{kind:`ball`,id:fg(cg.odds)}:vg(e,t)?{kind:`coins`,n:300}:t}var vg=(e,t)=>t.kind===`explosion`&&e.explosions.includes(t.id)||t.kind===`flyer`&&e.flyers.includes(t.id);function yg(e){switch(e.kind){case`coins`:return`${e.n} Coins`;case`gems`:return`${e.n} Gems`;case`ball`:return K[e.id].name;case`explosion`:return ch[e.id].name;case`flyer`:return Ff[e.id].name;case`pull`:return`Free Ball Pull`}}var bg={Rare:`Epic`,Epic:`Legendary`,Legendary:`Mythic`};function xg(e,t){return Sp(t).reduce((t,n)=>t+Math.max(0,(e.balls[n]??0)-1),0)}function Sg(e,t){let n=bg[t];if(!n||xg(e,t)<10)return null;let r=10;for(let n of Sp(t))for(;r>0&&(e.balls[n]??0)>1;)--e.balls[n],r--;let i=dg(Sp(n));return hg(e,i),i}function Cg(e){let[t,n]=e.split(`:`);if(t===`ball`&&bp.includes(n)){let t=K[n].rarity;return{key:e,reward:{kind:`ball`,id:n},price:t===`Rare`?1200:t===`Epic`?240:480,currency:t===`Rare`?`coins`:`gems`}}if(t===`explosion`&&nh.includes(n)){let t=ch[n];return{key:e,reward:{kind:`explosion`,id:n},price:t.price,currency:t.currency}}if(t===`flyer`&&Pf.includes(n)){let t=Ff[n];return{key:e,reward:{kind:`flyer`,id:n},price:t.price,currency:t.currency}}return null}function wg(e){let t=eg();if(e.shop.day!==t){let n=new Set;n.add(`ball:`+dg(Sp(`Rare`))),n.add(`ball:`+dg(Sp(`Epic`))),n.add(`explosion:`+dg(nh.filter(e=>e!==`classic`))),n.add(`ball:`+dg(Sp(Math.random()<.5?`Epic`:`Legendary`))),e.shop={day:t,items:[...n].slice(0,4),bought:[],freePull:!1,adGems:0,adPull:!1}}e.quests.day!==t&&(e.quests={day:t,list:[`play`,`win`,`fusionWin`,`allBalls`,`gacha`].map(e=>({id:e,progress:0,claimed:!1}))}),e.online.day!==t&&(e.online={day:t,seconds:0,claimed:[]})}var Tg={play:{text:`Play 5 matches`,goal:5,reward:100},win:{text:`Win 3 matches`,goal:3,reward:100},fusionWin:{text:`Win a Fusion match`,goal:1,reward:100},allBalls:{text:`Pick from All Balls`,goal:1,reward:100},gacha:{text:`Open a Ball Machine`,goal:1,reward:100}};function Eg(e,t,n=1){let r=e.quests.list.find(e=>e.id===t);r&&!r.claimed&&(r.progress=Math.min(Tg[t].goal,r.progress+n))}var Dg=e=>e.quests.list.filter(e=>!e.claimed&&e.progress>=Tg[e.id].goal).length,Og=[{min:5,coins:50},{min:10,coins:100},{min:20,coins:100},{min:30,coins:150}];function kg(e){for(let t=0;t<Og.length;t++)if(!e.online.claimed.includes(t))return{i:t,...Og[t],ready:e.online.seconds>=Og[t].min*60};return null}var Ag={id:`hellShackles`,name:`Iron Trap`,ads:6,rewards:[{kind:`ball`,id:`shackles`},{kind:`explosion`,id:`void`},{kind:`flyer`,id:`dragon`}]},jg=e=>e.boostUntil>Date.now(),Mg=class{constructor(e,t,n,r,i,a){this.platform=e,this.sfx=t,this.stage=n,this.view=r,this.hud=i,this.layer=a,this.save=tg(),this.paused=!1,this.adOpen=!1,this.listeners=new Set,this.saveTimer=0,this.loadOk=!1,this.lastRewardedAt=-1e9,this.matchesSinceAd=0}async load(){try{let e=ig(await this.platform.loadData());e&&(this.save=e),this.loadOk=!0}catch{this.loadOk=!1}wg(this.save)}changed(){wg(this.save);for(let e of this.listeners)e();this.loadOk&&(clearTimeout(this.saveTimer),this.saveTimer=window.setTimeout(()=>this.platform.saveData(JSON.stringify(this.save)).catch(()=>{}),400))}onChange(e){return this.listeners.add(e),()=>this.listeners.delete(e)}spend(e,t){return this.save[e]<t?(this.sfx.uiDeny(),Qh(this.layer,e===`coins`?`Not enough coins!`:`Not enough gems!`,`bad`),!1):(this.save[e]-=t,this.changed(),!0)}async rewarded(e){if(this.adOpen)return!1;this.hold(!0);let t=!1;try{t=await this.platform.requestRewardedAd(e)}catch{t=!1}return this.hold(!1),t?this.lastRewardedAt=performance.now():Qh(this.layer,`No reward. Try again later!`,`bad`),t}async betweenMatches(){if(this.matchesSinceAd++,!(this.save.stats.matches<2)&&!(performance.now()-this.lastRewardedAt<6e4)&&!(this.matchesSinceAd<1)){this.matchesSinceAd=0,this.hold(!0);try{await this.platform.requestInterstitialAd()}catch{}this.hold(!1)}}hold(e){this.adOpen=e,this.sfx.setPaused(e||this.paused)}},Ng=class{constructor(e,t){this.app=e,this.onPlay=t,this.hand=null,this.root=Xh(`<div class="lobby">
      <div class="topbar">
        <div class="lvl"><div class="lv-n md"></div><div class="lv-bar"><i></i></div><div class="lv-t xs"></div></div>
        <div class="boost sm"></div>
      </div>
      <div class="side left">
        <button class="sbtn store">${Q.store}<span class="xs">Store</span></button>
        <button class="sbtn inv">${Q.inventory}<span class="xs">Inventory</span></button>
        <button class="sbtn emotes">${Q.emote}<span class="xs">Emotes</span></button>
      </div>
      <div class="side right">
        <button class="sbtn quests">${Q.quest}<span class="xs">Quests</span><b class="dot"></b></button>
        <button class="sbtn online">${Q.gift}<span class="xs ot"></span><b class="dot"></b></button>
        <button class="sbtn boostbtn">${Q.coin}<span class="xs">x2 Coins</span></button>
      </div>
      <div class="playzone">
        <div class="modes"><button class="mode classic sm" data-m="classic">1v1 Classic</button><button class="mode fusion sm" data-m="fusion">1v1 Fusion</button></div>
        <div class="winrow sm">Win ${Kh(100)}</div>
        <button class="btn green play xl">Play</button>
        <button class="lvreward xs"></button>
      </div>
      <div class="wallet"><div class="money md">${Q.coin}<b class="c"></b></div><button class="money md getgems">${Q.gem}<b class="g"></b><span class="plus">+</span></button></div>
    </div>`),e.hud.appendChild(this.root);let n=e.save;$(this.root,`.play`).addEventListener(`click`,()=>{e.sfx.uiSelect(),this.onPlay(n.mode)}),this.root.querySelectorAll(`.mode`).forEach(t=>t.addEventListener(`click`,()=>{n.mode=t.dataset.m,e.sfx.uiSelect(),e.changed()})),$(this.root,`.store`).addEventListener(`click`,()=>this.store()),$(this.root,`.inv`).addEventListener(`click`,()=>this.inventory()),$(this.root,`.emotes`).addEventListener(`click`,()=>this.emotes()),$(this.root,`.quests`).addEventListener(`click`,()=>this.quests()),$(this.root,`.online`).addEventListener(`click`,()=>this.onlineReward()),$(this.root,`.boostbtn`).addEventListener(`click`,()=>this.boost()),$(this.root,`.getgems`).addEventListener(`click`,()=>this.store(`events`)),$(this.root,`.lvreward`).addEventListener(`click`,()=>this.levelInfo()),this.off=e.onChange(()=>this.refresh()),this.refresh(),n.tutorial===0&&(this.hand=Xh(`<div class="tut playtut"><div class="tut-hand tap">${Q.hand}</div></div>`),$(this.root,`.playzone`).appendChild(this.hand))}refresh(){let e=this.app.save;$(this.root,`.c`).textContent=Yh(e.coins),$(this.root,`.g`).textContent=Yh(e.gems),$(this.root,`.lv-n`).textContent=`Lv `+e.level,$(this.root,`.lv-bar i`).style.width=e.xp/og(e.level)*100+`%`,$(this.root,`.lv-t`).textContent=`${e.xp}/${og(e.level)}`,this.root.querySelectorAll(`.mode`).forEach(t=>t.classList.toggle(`on`,t.dataset.m===e.mode)),$(this.root,`.quests .dot`).classList.toggle(`on`,Dg(e)>0);let t=lg(e.level+1);$(this.root,`.lvreward`).innerHTML=`Lv ${e.level+1} Reward: <b>${yg(t)}</b>`,this.tickTimers()}tickTimers(){let e=this.app.save,t=kg(e),n=$(this.root,`.online`);n.style.display=t?``:`none`,t&&($(n,`.ot`).textContent=t.ready?`Claim!`:$h(t.min*60-e.online.seconds),$(n,`.dot`).classList.toggle(`on`,t.ready));let r=$(this.root,`.boost`);r.innerHTML=jg(e)?`${Q.coin}<b>x2 Coins</b> ${$h((e.boostUntil-Date.now())/1e3)}`:``,r.style.display=jg(e)?``:`none`}destroy(){this.off(),this.root.remove()}head(){let e=this.app.save;return`<div class="whead-cur">${Kh(Yh(e.coins))}${qh(Yh(e.gems))}</div>`}store(e=`balls`){let t=this.app;t.sfx.uiSelect();let n=Zh(t.layer,`Store`,{cls:`store`,header:this.head()}),r=t.onChange(()=>{let e=n.root.querySelector(`.win-extra`);e&&(e.innerHTML=this.head())}),i=Xh(`<div class="tabs">
      <button class="tab t-events" data-t="events">${Q.gift}<span class="sm">Events</span></button>
      <button class="tab t-balls" data-t="balls"><img src="${Kp(`vampire`,64)}" alt=""><span class="sm">Balls</span></button>
      <button class="tab t-expl" data-t="explosions"><img src="${Dh(`classic`)}" alt=""><span class="sm">Explosions</span></button>
      <button class="tab t-fly" data-t="flyers"><img src="${wh(`rocket`)}" alt=""><span class="sm">Flyers</span></button></div>`),a=Xh(`<div class="page"></div>`);n.body.append(i,a);let o=e=>{i.querySelectorAll(`.tab`).forEach(t=>t.classList.toggle(`on`,t.dataset.t===e)),a.innerHTML=``,e===`events`&&this.pageEvents(a),e===`balls`&&this.pageGacha(a),e===`explosions`&&this.pageExplosions(a),e===`flyers`&&this.pageFlyers(a)};i.querySelectorAll(`.tab`).forEach(e=>e.addEventListener(`click`,()=>{t.sfx.uiSelect(),o(e.dataset.t)})),o(e);let s=n.close;n.close=()=>{r(),s()}}pageEvents(e){let t=this.app,n=t.save,r=new Date(new Date().toISOString().slice(0,10)+`T00:00:00Z`).getTime()+864e5-Date.now(),i=n.shop.items.map(e=>Cg(e)).filter(Boolean);e.innerHTML=`<div class="sec"><div class="sec-h"><span class="md">Daily Store</span><span class="xs">Refreshes in ${$h(r/1e3)}</span></div>
      <div class="daily">${i.map(e=>{let t=n.shop.bought.includes(e.key)||vg(n,e.reward);return`<div class="ditem ${Fg(e.reward)} ${t?`bought`:``}">${Ig(e.reward)}<div class="xs dn">${yg(e.reward)}</div>
          <button class="btn ${e.currency===`gems`?`green`:`gold`} sm buy" data-k="${e.key}" ${t?`disabled`:``}>${t?`Owned`:(e.currency===`gems`?Q.gem:Q.coin)+Yh(e.price)}</button></div>`}).join(``)}</div></div>
      <div class="bundle"><div class="b-tag xs">LIMITED-TIME BUNDLE</div><div class="b-name lg">${Ag.name}</div><div class="xs">Ball + Explosion + Flyer</div>
        <div class="b-items">${Ag.rewards.map(e=>Ig(e)).join(``)}</div>
        <button class="btn green md bbuy" ${n.bundle.done?`disabled`:``}>${n.bundle.done?`Owned`:`${Q.ad} Watch ${Ag.ads-n.bundle.ads} more`}</button>
        <div class="b-prog"><i style="width:${n.bundle.ads/Ag.ads*100}%"></i></div></div>
      <div class="sec"><div class="sec-h"><span class="md">Free Gems</span><span class="xs">${5-n.shop.adGems} left today</span></div>
        <button class="btn blue md adgems" ${n.shop.adGems>=5?`disabled`:``}>${Q.ad} Get ${qh(20)}</button></div>`,e.querySelectorAll(`.buy`).forEach(r=>r.addEventListener(`click`,()=>{let i=Cg(r.dataset.k);if(i.currency===`ads`||!t.spend(i.currency,i.price))return;n.shop.bought.push(i.key);let a=gg(n,i.reward);t.changed(),t.sfx.coin(),this.rewardPopup(i.reward,a.isNew),this.pageEvents(e)})),$(e,`.bbuy`).addEventListener(`click`,async()=>{if(!n.bundle.done&&await t.rewarded(`bundle`)){if(n.bundle.ads++,n.bundle.ads>=Ag.ads){n.bundle.done=!0;for(let e of Ag.rewards)gg(n,e);this.bundlePopup()}t.changed(),this.pageEvents(e)}}),$(e,`.adgems`).addEventListener(`click`,async()=>{n.shop.adGems>=5||!await t.rewarded(`gems`)||(n.shop.adGems++,n.gems+=20,t.sfx.coin(),t.changed(),this.pageEvents(e))})}pageGacha(e){let t=this.app,n=t.save,r=e=>[`Rare`,`Epic`,`Legendary`].map(t=>`<div class="odd"><span style="color:${xp[t]}">${t}:</span><b>${(e[t]*100).toFixed(2)}%</b></div>`).join(``),i=e=>e.slice(0,6).map(e=>`<div class="pv r-${K[e].rarity.toLowerCase()}"><img src="${Kp(e,64)}" alt=""><span>${K[e].name.replace(` Ball`,``)}</span></div>`).join(``);e.innerHTML=`<div class="gachas">
      <div class="gacha coins"><div class="g-h sm">${Q.coin} Coin Ball Machine</div><div class="g-top"><img class="machine" src="${Hh(`machineCoins`)}" alt=""><div class="odds xs">${r(sg.odds)}</div></div>
        <div class="g-prev xs">${i(Sp(`Rare`))}</div>
        <div class="g-btns"><button class="btn gold sm c1">Open 1<br>${Kh(sg.price)}</button></div></div>
      <div class="gacha gems"><div class="g-h sm">${Q.gem} Gem Ball Machine</div><div class="g-top"><img class="machine" src="${Hh(`machineGems`)}" alt=""><div class="odds xs">${r(cg.odds)}</div></div>
        <div class="g-prev xs">${i([...Sp(`Legendary`),...Sp(`Epic`)])}</div>
        <div class="g-btns"><button class="btn blue sm g1">Open 1<br>${qh(cg.price)}</button><button class="btn blue sm g10">Open 10<br>${qh(cg.price10)}</button></div>
        <button class="btn green sm gad" ${n.shop.adPull?`disabled`:``}>${Q.ad} Free pull ${n.shop.adPull?`(tomorrow)`:`(1/day)`}</button></div>
    </div>`;let a=r=>{Eg(n,`gacha`),t.changed(),this.gachaAnim(r,()=>this.pageGacha(e))};$(e,`.c1`).addEventListener(`click`,()=>{t.spend(`coins`,sg.price)&&a([fg(sg.odds)])}),$(e,`.g1`).addEventListener(`click`,()=>{t.spend(`gems`,cg.price)&&a([fg(cg.odds)])}),$(e,`.g10`).addEventListener(`click`,()=>{t.spend(`gems`,cg.price10)&&a(Array.from({length:10},()=>fg(cg.odds)))}),$(e,`.gad`).addEventListener(`click`,async()=>{!n.shop.adPull&&await t.rewarded(`pull`)&&(n.shop.adPull=!0,a([fg(cg.odds)]))})}gachaAnim(e,t){let n=this.app,r=n.save,i=e.map(e=>({id:e,isNew:gg(r,{kind:`ball`,id:e}).isNew}));n.changed();let a=Xh(`<div class="gacha-anim"><div class="tape"><div class="strip"></div><div class="marker"></div></div><button class="btn blue md skip">Skip</button></div>`);n.layer.appendChild(a);let o=$(a,`.strip`),s=Array.from({length:40},()=>bp[Math.floor(Math.random()*bp.length)]);s[35]=e[0],o.innerHTML=s.map(e=>`<div class="cell r-${K[e].rarity.toLowerCase()}"><img src="${Kp(e,96)}" alt=""></div>`).join(``);let c=!1,l=()=>{c||(c=!0,a.remove(),this.revealCards(i,t))};requestAnimationFrame(()=>{let e=o.firstElementChild.offsetWidth+8,t=35*e-$(a,`.tape`).offsetWidth/2+e/2;o.style.transition=`transform 3.2s cubic-bezier(.12,.75,.12,1)`,o.style.transform=`translateX(${-t}px)`,n.sfx.slot();let r=0,i=setInterval(()=>{c||r++>8?clearInterval(i):n.sfx.slot()},380)}),setTimeout(l,3500),$(a,`.skip`).addEventListener(`click`,l)}revealCards(e,t){let n=this.app,r=e.reduce((e,t)=>Pg(K[t.id].rarity)>Pg(K[e.id].rarity)?t:e,e[0]),i=e.length===1,a=Xh(`<div class="reveal-card ${i?`one`:`many`}">
      ${i?`<div class="rc-big r-${K[r.id].rarity.toLowerCase()}">${Ah(K[r.id].rarity.toLowerCase())}<img src="${Kp(r.id,256)}" alt="">
        <div class="rc-name xl">${K[r.id].name}</div><div class="rc-rar lg" style="color:${xp[K[r.id].rarity]}">${K[r.id].rarity}</div>
        <div class="md">${K[r.id].desc}</div>${r.isNew?`<div class="new sm">NEW!</div>`:`<div class="dup xs">Duplicate: use it for Fusion upgrades</div>`}</div>`:`<div class="rc-grid">${e.map(e=>`<div class="rc-mini r-${K[e.id].rarity.toLowerCase()}"><img src="${Kp(e.id,128)}" alt=""><span class="xs">${K[e.id].name}</span>${e.isNew?`<b class="new xs">NEW</b>`:``}</div>`).join(``)}</div>`}
      <button class="btn green md ok">Awesome!</button></div>`);n.layer.appendChild(a),n.sfx.fanfare(),$(a,`.ok`).addEventListener(`click`,()=>{n.sfx.uiSelect(),a.remove(),t()})}pageExplosions(e){let t=this.app,n=t.save;e.innerHTML=`<div class="cosm">${nh.map(e=>{let t=ch[e],r=n.explosions.includes(e),i=n.equipped.explosion===e;return`<div class="citem ${i?`eq`:``}" style="--rc:${t.glow}"><img class="fthumb" src="${Dh(e)}" alt=""><div class="sm">${t.name}</div>
        <button class="btn ${r?i?`gray`:`blue`:t.currency===`gems`?`green`:`gold`} sm" data-id="${e}" ${i?`disabled`:``}>${i?`Equipped`:r?`Equip`:(t.currency===`gems`?Q.gem:Q.coin)+Yh(t.price)}</button></div>`}).join(``)}</div>`,e.querySelectorAll(`[data-id]`).forEach(r=>r.addEventListener(`click`,()=>{let i=r.dataset.id,a=ch[i];if(!n.explosions.includes(i)){if(!t.spend(a.currency,a.price))return;n.explosions.push(i),t.sfx.coin()}n.equipped.explosion=i,t.changed(),this.pageExplosions(e)}))}pageFlyers(e){let t=this.app,n=t.save;e.innerHTML=`<div class="cosm">${Pf.map(e=>{let t=Ff[e],r=n.flyers.includes(e),i=n.equipped.flyer===e;return`<div class="citem ${i?`eq`:``}"><img class="fthumb" src="${wh(e)}" alt=""><div class="sm">${t.name}</div>
        <button class="btn ${r?i?`gray`:`blue`:t.currency===`gems`?`green`:`gold`} sm" data-id="${e}">${i?`Unequip`:r?`Equip`:(t.currency===`gems`?Q.gem:Q.coin)+Yh(t.price)}</button></div>`}).join(``)}</div>`,e.querySelectorAll(`[data-id]`).forEach(r=>r.addEventListener(`click`,()=>{let i=r.dataset.id,a=Ff[i];if(n.equipped.flyer===i)n.equipped.flyer=null;else{if(!n.flyers.includes(i)){if(!t.spend(a.currency,a.price))return;n.flyers.push(i),t.sfx.coin()}n.equipped.flyer=i}t.changed(),t.stage.setFighter(0,Ef,n.equipped.flyer),this.pageFlyers(e)}))}inventory(e=`balls`){let t=this.app,n=t.save;t.sfx.uiSelect();let r=Zh(t.layer,`Inventory`,{cls:`inv`,header:`<span class="xs">${ag(n)}/${bp.length} balls</span>`}),i=Xh(`<div class="tabs">
      <button class="tab t-balls" data-t="balls"><img src="${Kp(`vampire`,64)}" alt=""><span class="sm">Balls</span></button>
      <button class="tab t-expl" data-t="explosions"><img src="${Dh(`classic`)}" alt=""><span class="sm">Explosions</span></button>
      <button class="tab t-fly" data-t="flyers"><img src="${wh(`rocket`)}" alt=""><span class="sm">Flyers</span></button>
      <button class="tab t-fus" data-t="fusion">${Q.refresh}<span class="sm">Fusion</span></button></div>`),a=Xh(`<div class="page"></div>`);r.body.append(i,a);let o=e=>{if(i.querySelectorAll(`.tab`).forEach(t=>t.classList.toggle(`on`,t.dataset.t===e)),e===`balls`){let e=[...bp].sort((e,t)=>Pg(K[t].rarity)-Pg(K[e].rarity)||+((n.balls[t]??0)>0)-((n.balls[e]??0)>0));a.innerHTML=`<div class="bgrid">${e.map(e=>{let t=n.balls[e]??0;return`<button class="bcell r-${K[e].rarity.toLowerCase()} ${t?``:`locked`}" data-id="${e}"><img src="${Kp(e,96)}" alt="">${t>1?`<b class="cnt xs">x${t}</b>`:``}${t?``:`<i class="lk">${Q.lock}</i>`}<span class="xs">${K[e].name.replace(` Ball`,``)}</span></button>`}).join(``)}</div><div class="bdetail"></div>`,a.querySelectorAll(`.bcell`).forEach(e=>e.addEventListener(`click`,()=>{let r=e.dataset.id;t.sfx.uiSelect(),$(a,`.bdetail`).innerHTML=`<img src="${Kp(r,128)}" alt=""><div><div class="md">${K[r].name}</div><div class="sm" style="color:${xp[K[r].rarity]}">${K[r].rarity}</div><div class="sm">${K[r].desc}</div><div class="xs">Owned: ${n.balls[r]??0}</div></div>`}))}else e===`explosions`?this.pageExplosions(a):e===`flyers`?this.pageFlyers(a):(a.innerHTML=`<div class="fus-info sm">You need 10 spare balls of the same rarity to fuse them into one ball of the next rarity. Your first copy of each ball is kept.</div>
          <div class="fus">${[`Rare`,`Epic`,`Legendary`].map(e=>{let t=xg(n,e),r=bg[e];return`<div class="frow"><span class="sm" style="color:${xp[e]}">10 ${e}</span><span class="arr">${Q.play}</span><span class="sm" style="color:${xp[r]}">1 ${r}</span>
              <div class="fbar"><i style="width:${Math.min(100,t/10*100)}%"></i><b class="xs">${t}/10</b></div>
              <button class="btn ${t>=10?`green`:`gray`} sm" data-r="${e}" ${t>=10?``:`disabled`}>Upgrade</button></div>`}).join(``)}</div>`,a.querySelectorAll(`[data-r]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Sg(n,e.dataset.r);r?(t.changed(),this.revealCards([{id:r,isNew:(n.balls[r]??0)===1}],()=>o(`fusion`))):Qh(t.layer,`You need 10 items of the same quality to fusion`,`bad`)})))};i.querySelectorAll(`.tab`).forEach(e=>e.addEventListener(`click`,()=>{t.sfx.uiSelect(),o(e.dataset.t)})),o(e)}emotes(){let e=this.app;e.sfx.uiSelect();let t=Zh(e.layer,`Emotes`,{cls:`small`});t.body.innerHTML=`<div class="emote-list">${[`wave`,`dance`,`cheer`,`sad`].map(e=>`<button class="btn blue md" data-e="${e}">${e[0].toUpperCase()+e.slice(1)}</button>`).join(``)}</div>`,t.body.querySelectorAll(`[data-e]`).forEach(n=>n.addEventListener(`click`,()=>{e.stage.avatars[0].emote(n.dataset.e),e.sfx.uiSelect(),t.close()}))}quests(){let e=this.app,t=e.save;e.sfx.uiSelect();let n=Zh(e.layer,`Daily Quests`,{cls:`small`}),r=()=>{n.body.innerHTML=`<div class="qlist">${t.quests.list.map(e=>{let t=Tg[e.id],n=e.progress>=t.goal;return`<div class="qrow ${e.claimed?`done`:``}"><div class="sm qt">${t.text}</div><div class="qbar"><i style="width:${e.progress/t.goal*100}%"></i><b class="xs">${e.progress}/${t.goal}</b></div>
          <button class="btn ${n&&!e.claimed?`green`:`gray`} sm" data-q="${e.id}" ${n&&!e.claimed?``:`disabled`}>${e.claimed?`Done`:Kh(t.reward)}</button></div>`}).join(``)}</div>`,n.body.querySelectorAll(`[data-q]`).forEach(n=>n.addEventListener(`click`,()=>{let i=t.quests.list.find(e=>e.id===n.dataset.q);i.claimed=!0,t.coins+=Tg[i.id].reward,e.sfx.coin(),e.changed(),r()}))};r()}onlineReward(){let e=this.app,t=e.save,n=kg(t);n&&(n.ready?(t.online.claimed.push(n.i),t.coins+=n.coins,e.sfx.coin(),e.changed(),Qh(e.layer,`+${n.coins} coins for playing!`)):Qh(e.layer,`Play ${$h(n.min*60-t.online.seconds)} more for ${n.coins} coins`))}async boost(){let e=this.app,t=e.save;e.sfx.uiSelect();let n=Zh(e.layer,`x2 Coins`,{cls:`small`});n.body.innerHTML=`<div class="boostwin"><div class="big-coin">${Q.coin}<b class="xl">x2</b></div><div class="sm">Double coins from every match for 10 minutes.</div>
      ${jg(t)?`<div class="sm">Active: ${$h((t.boostUntil-Date.now())/1e3)} left</div>`:``}
      <button class="btn green md go">${Q.ad} Watch Ad (+10 min)</button></div>`,$(n.body,`.go`).addEventListener(`click`,async()=>{await e.rewarded(`boost`)&&(t.boostUntil=Math.min(Math.max(t.boostUntil,Date.now())+6e5,Date.now()+36e5),e.changed(),e.sfx.fanfare(),n.close())})}levelInfo(){let e=this.app,t=e.save;e.sfx.uiSelect();let n=Zh(e.layer,`Level Rewards`,{cls:`small`});n.body.innerHTML=`<div class="lvlist">${Array.from({length:8},(e,n)=>t.level+1+n).map(e=>`<div class="lvrow"><b class="sm">Lv ${e}</b>${Ig(lg(e))}<span class="sm">${yg(lg(e))}</span></div>`).join(``)}</div>
      <div class="xs" style="opacity:.8;margin-top:.6em">Win matches to earn XP: win +30, loss +12.</div>`}bundlePopup(){let e=Xh(`<div class="reveal-card one"><div class="rc-big set r-legendary">${Ah(`legendary`)}<div class="b-items">${Ag.rewards.map(e=>Ig(e,!0)).join(``)}</div><div class="rc-name lg">${Ag.name}</div><div class="md">${Ag.rewards.map(yg).join(` + `)}</div></div><button class="btn green md ok">Nice!</button></div>`);this.app.layer.appendChild(e),this.app.sfx.fanfare(),$(e,`.ok`).addEventListener(`click`,()=>e.remove())}rewardPopup(e,t){let n=this.app,r=Xh(`<div class="reveal-card one"><div class="rc-big set">${Ah(e.kind===`ball`?K[e.id].rarity.toLowerCase():`epic`)}${Ig(e,!0)}<div class="rc-name lg">${yg(e)}</div>${t?`<div class="new sm">NEW!</div>`:``}</div><button class="btn green md ok">Nice!</button></div>`);n.layer.appendChild(r),n.sfx.fanfare(),$(r,`.ok`).addEventListener(`click`,()=>r.remove())}hideHand(){this.hand?.remove(),this.hand=null}},Pg=e=>[`Rare`,`Epic`,`Legendary`,`Mythic`].indexOf(e),Fg=e=>`r-`+(e.kind===`ball`?K[e.id].rarity.toLowerCase():e.kind===`explosion`||e.kind===`flyer`?`epic`:`rare`);function Ig(e,t=!1){let n=t?`rt big`:`rt`;switch(e.kind){case`ball`:return`<img class="${n} r-${K[e.id].rarity.toLowerCase()}" src="${Kp(e.id,128)}" alt="">`;case`coins`:return`<span class="${n} ic">${Q.coin}</span>`;case`gems`:return`<span class="${n} ic">${Q.gem}</span>`;case`explosion`:return`<img class="${n}" src="${Dh(e.id)}" alt="">`;case`flyer`:return`<img class="${n}" src="${wh(e.id)}" alt="">`;case`pull`:return`<span class="${n} ic">${Q.gift}</span>`}}var Lg=[`Ball`,`Bouncy`,`Super`,`Pro`,`Mega`,`Tiny`,`Epic`,`Cool`,`Lucky`,`Speedy`,`Mighty`,`Fluffy`,`Ninja`,`Pixel`,`Turbo`,`Happy`,`Crazy`,`Silent`],Rg=[`Gamer`,`Kid`,`Master`,`King`,`Queen`,`Wizard`,`Fox`,`Panda`,`Tiger`,`Dino`,`Boss`,`Star`,`Hero`,`Cat`,`Shark`,`Rocket`,`Noodle`,`Bean`];function zg(e,t){let n=Math.random,r=e=>e[Math.floor(n()*e.length)],i=``;do{let e=n();i=e<.4?`${r(Lg)}${r(Rg)}${Math.floor(n()*900+100)}`:e<.7?`${r(Rg).toLowerCase()}_${r(Lg).toLowerCase()}${Math.floor(n()*99)}`:`x${r(Lg)}${r(Rg)}x`}while(i.length>12);let a=Math.max(1,e+Math.floor(n()*5)-2);return{name:i,outfit:Bg(),flyer:!t&&n()<Math.min(.7,e*.08)?r(Pf):null,explosion:!t&&n()<Math.min(.6,e*.07)?r(nh):`classic`,skill:t?0:Math.min(.85,.25+e*.05),level:a}}function Bg(){for(let e=0;;e++){let t=Nf();if(e>30||t.hairStyle!==Ef.hairStyle&&t.shirt!==Ef.shirt)return t}}var Vg={beam:69,ray:65,wdc:64,laser:63,glass:62,apple:61,cactus:61,shackles:59,cell:58,charge:56,hook:56,hive:56,fibonacci:56,potion:55,bomb:54,poisonspike:54,vampire:54,virus:54,machinegun:53,verity:52,electroking:51,electric:50,icecone:50,chess:50,spider:49,thief:48,reforge:47,frost:47,harpoon:47,bow:45,axe:44,bigspike:44,cannon:42,dice:40,spear:40,blade:40,burst:38,conductor:37,snake:37,acid:34,range:33,zone:30},Hg=e=>Vg[e]??50;function Ug(e,t,n=!1){let r=[...e].sort((e,t)=>Hg(t)-Hg(e));return n?r[r.length-1]:Math.random()<t?r[0]:e[Math.floor(Math.random()*e.length)]}function Wg(e,t,n,r,i){let a=Math.atan2(r-t,n-e),o=(1-i)*1.6+.25;return a+(Math.random()-.5)*o*2}var Gg=[`wow`,`sleepy`,`happy`,`lol`,`sick`,`devil`],Kg=new Map;function qg(e,t=128){let n=Kg.get(e);if(n)return n;let r=document.createElement(`canvas`);r.width=r.height=t;let i=r.getContext(`2d`);i.scale(t/128,t/128);let a=e===`sick`?[`#b8f06a`,`#5aa82a`]:e===`devil`?[`#c58cff`,`#7a3ad1`]:[`#ffe45a`,`#f0a81a`];if(e===`devil`){i.fillStyle=`#7a3ad1`;for(let e of[-1,1])i.beginPath(),i.moveTo(64+e*30,30),i.lineTo(64+e*52,4),i.lineTo(64+e*46,40),i.closePath(),i.fill()}let o=i.createRadialGradient(48,44,8,64,66,60);o.addColorStop(0,a[0]),o.addColorStop(1,a[1]),i.fillStyle=o,i.beginPath(),i.arc(64,66,54,0,Math.PI*2),i.fill(),i.strokeStyle=`rgba(0,0,0,0.25)`,i.lineWidth=3,i.stroke(),i.fillStyle=`#3a2408`,i.strokeStyle=`#3a2408`,i.lineCap=`round`,i.lineWidth=6;let s=(e,t,n=7,r=10)=>{i.beginPath(),i.ellipse(e,t,n,r,0,0,Math.PI*2),i.fill()};switch(e){case`wow`:s(44,56),s(84,56),i.beginPath(),i.ellipse(64,92,12,15,0,0,Math.PI*2),i.fill(),i.beginPath(),i.moveTo(32,34),i.lineTo(52,30),i.moveTo(96,34),i.lineTo(76,30),i.stroke();break;case`sleepy`:i.beginPath(),i.arc(46,60,9,.1,Math.PI-.1),i.stroke(),i.beginPath(),i.arc(82,60,9,.1,Math.PI-.1),i.stroke(),i.beginPath(),i.ellipse(64,92,8,6,0,0,Math.PI*2),i.fill(),i.fillStyle=`#5ad2ff`,i.font=`700 26px sans-serif`,i.fillText(`z`,92,30),i.font=`700 18px sans-serif`,i.fillText(`z`,108,16);break;case`happy`:s(46,56),s(82,56),i.beginPath(),i.arc(64,74,26,.15*Math.PI,.85*Math.PI),i.stroke();break;case`lol`:i.beginPath(),i.arc(46,58,10,Math.PI+.3,-.3),i.stroke(),i.beginPath(),i.arc(82,58,10,Math.PI+.3,-.3),i.stroke(),i.beginPath(),i.moveTo(36,78),i.quadraticCurveTo(64,120,92,78),i.closePath(),i.fill(),i.fillStyle=`#ff6a7a`,i.beginPath(),i.ellipse(64,100,12,6,0,0,Math.PI*2),i.fill(),i.fillStyle=`#5ad2ff`;for(let e of[-1,1])i.beginPath(),i.moveTo(64+e*22,64),i.quadraticCurveTo(64+e*50,70,64+e*46,96),i.quadraticCurveTo(64+e*34,80,64+e*22,64),i.fill();break;case`sick`:i.beginPath(),i.moveTo(36,50),i.lineTo(54,58),i.lineTo(36,66),i.stroke(),i.beginPath(),i.moveTo(92,50),i.lineTo(74,58),i.lineTo(92,66),i.stroke(),i.beginPath(),i.moveTo(42,94);for(let e=0;e<=6;e++)i.lineTo(42+e*7.5,e%2?86:96);i.stroke();break;case`devil`:i.beginPath(),i.moveTo(34,46),i.lineTo(56,58),i.stroke(),i.beginPath(),i.moveTo(94,46),i.lineTo(72,58),i.stroke(),s(48,64,6,8),s(80,64,6,8),i.beginPath(),i.moveTo(40,84),i.quadraticCurveTo(64,108,88,84),i.stroke()}let c=r.toDataURL();return Kg.set(e,c),c}var Jg=class{constructor(e,t){this.app=e,this.mode=t,this.hearts=[3,3],this.balls=[null,null],this.battle=null,this.timers=[],this.frameHooks=new Set,this.usedAnyBall=!1,this.usedHeartAd=!1,this.heartAdFails=0,this.rerolls=0,this.aim=[0,Math.PI],this.stickerT=0,this.cheer=[0,0],this.ended=!1,this.phase=`intro`,this.avHeartEls=[],this.rerollAdUsed=!1,this.tutorial=e.save.tutorial===0,this.bot=zg(e.save.level,this.tutorial),this.ui=Xh(`<div class="match">
      <div class="pcard left"></div><div class="pcard right"></div>
      <div class="over-arena"></div>
      <div class="banner lg"></div>
      <button class="sticker-btn">${Q.sticker}</button>
      <div class="sticker-panel"><div class="sp-head sm">Stickers<span class="sp-x">${Q.close}</span></div><div class="sp-grid">${Gg.map(e=>`<button data-s="${e}"><img src="${qg(e)}" alt=""></button>`).join(``)}</div></div>
    </div>`),this.over=$(this.ui,`.over-arena`),e.hud.appendChild(this.ui);let n=$(this.ui,`.sticker-panel`);$(this.ui,`.sticker-btn`).addEventListener(`click`,()=>{e.sfx.uiSelect(),n.classList.toggle(`open`)}),$(this.ui,`.sp-x`).addEventListener(`click`,()=>n.classList.remove(`open`)),n.querySelectorAll(`[data-s]`).forEach(e=>e.addEventListener(`click`,()=>{this.sticker(0,e.dataset.s),n.classList.remove(`open`)})),this.app.view.onHit=(e,t)=>{t>=6&&this.stickerT<=0&&Math.random()<.25&&(this.stickerT=6,this.sticker(1,e===1?Math.random()<.5?`sick`:`wow`:Math.random()<.5?`lol`:`devil`))}}sleep(e){return new Promise(t=>this.timers.push({t:e,done:t}))}update(e){if(this.ended)return;for(let t of this.timers)t.t-=e;let t=this.timers.filter(e=>e.t<=0);this.timers=this.timers.filter(e=>e.t>0),t.forEach(e=>e.done());for(let t of this.frameHooks)t(e);this.battle&&!this.battle.over&&this.phase===`fight`&&this.battle.step(e),this.stickerT-=e,this.cheer=[Math.max(0,this.cheer[0]-e*.5),Math.max(0,this.cheer[1]-e*.5)],this.placeWorldUi()}get cheerLevels(){return this.cheer}card(e){let t=$(this.ui,e===0?`.pcard.left`:`.pcard.right`),n=e===0?`You`:this.bot.name,r=$g(e===0?Ef:this.bot.outfit),i=this.balls[e];t.innerHTML=`<div class="row">${e===0?`<img class="face" src="${r}">`:``}<div class="who"><div class="pname sm">${n}</div><div class="hearts">${Jh(this.hearts[e])}</div></div>${e===1?`<img class="face" src="${r}">`:``}</div>
      <div class="bname sm">${i?Yg(i):``}</div>
      <div class="bicon">${$p(i)}</div>`}refreshHud(){this.card(0),this.card(1),this.avHearts()}avHearts(){if(!this.avHeartEls.length)for(let e=0;e<2;e++){let e=Xh(`<div class="avhearts"></div>`);this.ui.appendChild(e),this.avHeartEls.push(e)}this.avHeartEls.forEach((e,t)=>e.innerHTML=Jh(this.hearts[t]))}placeWorldUi(){this.avHeartEls.forEach((e,t)=>{let n=this.app.stage.headScreen(t);e.style.transform=`translate(${n.x.toFixed(1)}px, ${n.y.toFixed(1)}px) translate(-50%, -100%)`})}flashBanner(e,t){this.banner(e);let n=$(this.ui,`.banner`),r=n.innerHTML;setTimeout(()=>{n.innerHTML===r&&this.banner(``)},t)}banner(e){let t=$(this.ui,`.banner`);t.innerHTML=e,t.classList.toggle(`show`,!!e)}sticker(e,t){let n=this.app.stage.headScreen(e),r=Xh(`<img class="sticker-pop" src="${qg(t)}" alt="">`);r.style.left=n.x+`px`,r.style.top=n.y+`px`,this.ui.appendChild(r),this.app.sfx.pop(),setTimeout(()=>r.remove(),1800)}async run(){let e=this.app,t=e.stage;t.setFighter(0,Ef,e.save.equipped.flyer),t.setFighter(1,this.bot.outfit,this.bot.flyer),t.avatars[1].root.visible=!1,this.ui.classList.add(`searching`),await this.searching(),t.avatars[1].root.visible=!0,t.avatars[1].emote(`wave`),this.ui.classList.remove(`searching`),this.refreshHud(),await this.versus();let n=0;for(;this.hearts[0]>0&&this.hearts[1]>0;){n++,this.balls=[null,null],this.refreshHud(),await this.pickPhase(n),await this.reveal(),await this.aimPhase();let e=await this.fight();await this.roundEnd(e)}return this.finish(this.hearts[0]>0)}async searching(){let e=Xh(`<div class="searchbox"><div class="spinner"></div><div class="md">Finding opponent...</div></div>`);this.over.appendChild(e),await this.sleep(this.tutorial?1:1.2+Math.random()*1.4),e.remove()}async versus(){let e=this.app,t=Xh(`<div class="versus">
      <div class="vs-side l"><img src="${$g(Ef)}"><div class="vs-name sm">You</div><div class="xs lvl">Lv ${e.save.level}</div></div>
      <div class="vs-mid"><div class="vs xl">VS</div><div class="vs-n xl">3</div></div>
      <div class="vs-side r"><img src="${$g(this.bot.outfit)}"><div class="vs-name sm">${this.bot.name}</div><div class="xs lvl">Lv ${this.bot.level}</div></div>
    </div>`);this.over.appendChild(t);for(let n of[3,2,1])$(t,`.vs-n`).textContent=String(n),$(t,`.vs-n`).classList.remove(`bump`),$(t,`.vs-n`).offsetWidth,$(t,`.vs-n`).classList.add(`bump`),e.sfx.beep(n===1?1.25:1),await this.sleep(.8);t.remove()}async pickPhase(e){let t=this.app;this.phase=`pick`,t.view.clear();let n=this.mode===`fusion`,r=n?42:25,i=r,a=Xh(`<div class="picker ${n?`fusion`:``}"></div>`);this.over.appendChild(a);let o=this.tutorial?[[`zone`,`range`,`acid`]]:n?[mg(3),mg(3)]:[mg(3)],s=this.tutorial,c=o.map(e=>Ug(e,this.bot.skill,s));n&&c[0]===c[1]&&(c[1]=o[1].find(e=>e!==c[0])??c[1]);let l=[mg(3)];n&&l.push(mg(3,l[0])),this.tutorial&&e===1&&(l=[[`laser`,`dice`,`vampire`]]);let u=[],d,f=new Promise(e=>d=e),p=null,m=()=>{let o=Math.min(u.length,l.length-1),s=e=>l[e].map((t,r)=>{let i=n&&e===1&&u.length===0,a=u[e]===t;return i?`<div class="card hidden"><div class="cimg"><span class="qq">?</span></div></div>`:`<button class="card r-${K[t].rarity.toLowerCase()} ${a?`sel`:``}" data-r="${e}" data-i="${r}">
          <div class="cname xs">${K[t].name}</div><div class="cimg"><img src="${Kp(t,192)}" alt=""></div>
          <div class="crar xs">${K[t].rarity}</div><div class="cdesc xs">${K[t].desc}</div></button>`}).join(``),c=3*(this.rerolls+1),f=!this.usedAnyBall&&Object.values(t.save.balls).some(e=>(e??0)>0);a.innerHTML=`<div class="ptitle">${n?`PICK YOUR FUSION`:`CHOOSE YOUR BALL`} - <span class="cd">${Math.ceil(i)}</span></div>
        ${n?`<div class="prog"><i style="width:`+i/r*100+`%"></i></div>`:``}
        <div class="cards">${s(0)}</div>
        ${n?`<div class="plus md">+</div><div class="cards">${s(1)}</div>`:``}
        <div class="pbtns">
          ${f?`<div class="pb"><span class="free sm">Free</span><button class="btn lav md any">All Balls</button></div>`:``}
          <div class="pb"><span class="cost sm">${Q.gem}${c}</span><button class="btn blue md reroll">${Q.refresh}Reroll</button></div>
          ${this.rerollAdUsed?``:`<div class="pb"><span class="free sm">Free</span><button class="btn green md adreroll">${Q.ad}Reroll</button></div>`}
          ${n?`<div class="pb"><span class="free sm">&nbsp;</span><button class="btn gold md confirm" ${u.length<2?`disabled`:``}>Confirm</button></div>`:``}
        </div>`,a.querySelectorAll(`.card[data-r]`).forEach(e=>e.addEventListener(`click`,()=>{let r=Number(e.dataset.r),i=l[r][Number(e.dataset.i)];if(t.sfx.uiSelect(),!n)u[0]=i,d();else{if(r===0)u[0]=i,u[1]===i&&(u.length=1);else if(u.length>=1){if(i===u[0])return;u[1]=i}m()}})),a.querySelector(`.any`)?.addEventListener(`click`,()=>this.anyBall(a,e=>{if(this.usedAnyBall=!0,Eg(t.save,`allBalls`),t.changed(),!n){u[0]=e,d();return}let r=Math.min(u.length,1);u[r]=e,l[r].includes(e)||(l[r][0]=e),m()},n?u[0]:void 0)),a.querySelector(`.reroll`)?.addEventListener(`click`,()=>{t.spend(`gems`,c)&&(this.rerolls++,t.sfx.whoosh(),l[o]=mg(3,[...u,...l[1-o]??[]]),u.length=Math.min(u.length,o),m())}),a.querySelector(`.adreroll`)?.addEventListener(`click`,async()=>{await t.rewarded(`reroll`)&&(this.rerollAdUsed=!0,t.sfx.whoosh(),l[o]=mg(3,[...u,...l[1-o]??[]]),u.length=Math.min(u.length,o),m())}),a.querySelector(`.confirm`)?.addEventListener(`click`,()=>{u.length===2&&(t.sfx.uiSelect(),d())}),this.tutorial&&e===1&&!p&&(p=Xh(`<div class="tut"><div class="tut-text md">Pick a ball!</div><div class="tut-hand">${Q.hand}</div></div>`),a.appendChild(p)),p&&!a.contains(p)&&a.appendChild(p)};this.rerollAdUsed=!1,m();let h=e=>{i-=e;let t=a.querySelector(`.cd`);t&&(t.textContent=String(Math.max(0,Math.ceil(i))));let o=a.querySelector(`.prog i`);o&&(o.style.width=Math.max(0,i/r*100)+`%`),i<=0&&(u[0]||(u[0]=l[0][0]),n&&!u[1]&&(u[1]=l[1].find(e=>e!==u[0])??l[1][0]),d())};this.frameHooks.add(h),await f,this.frameHooks.delete(h),a.remove(),this.balls=[u.slice(0,n?2:1),c],this.card(0)}anyBall(e,t,n){let r=this.app,i=bp.filter(e=>(r.save.balls[e]??0)>0&&e!==n),a=null,o=Xh(`<div class="anyball"><div class="ab-title md">Select Any Ball</div><div class="ab-grid">${i.map(e=>`<button class="abi r-${K[e].rarity.toLowerCase()}" data-id="${e}"><img src="${Kp(e,96)}" alt=""><span class="xs">${K[e].name.replace(` Ball`,``)}</span></button>`).join(``)}</div>
      <div class="ab-btns"><button class="btn red md no">NO</button><button class="btn gray md yes" disabled>YES</button></div></div>`);e.appendChild(o),o.querySelectorAll(`.abi`).forEach(e=>e.addEventListener(`click`,()=>{a=e.dataset.id,o.querySelectorAll(`.abi`).forEach(t=>t.classList.toggle(`sel`,t===e));let t=$(o,`.yes`);t.disabled=!1,t.classList.replace(`gray`,`green`),r.sfx.uiSelect()})),$(o,`.no`).addEventListener(`click`,()=>o.remove()),$(o,`.yes`).addEventListener(`click`,()=>{a&&(o.remove(),t(a))})}async reveal(){this.refreshHud();let e=this.balls[1],t=Xh(`<div class="reveal">
      <div class="rv-who"><div class="rv-name md">${this.bot.name}</div><div class="hearts">${Jh(this.hearts[1])}</div></div>
      <img class="rv-face" src="${$g(this.bot.outfit)}">
      <div class="rv-ball md">${Yg(e)}</div>
      <div class="rv-icon">${$p(e)}</div></div>`);this.over.appendChild(t),this.app.sfx.whoosh(),await this.sleep(this.tutorial?1.4:1.8),t.remove()}async aimPhase(){let e=this.app;this.phase=`aim`;let t=new cp([{balls:this.balls[0],aim:0},{balls:this.balls[1],aim:Math.PI}]);this.battle=t,e.view.attach(t,[e.save.equipped.explosion,this.bot.explosion]);let n=sp(0),r=sp(1);this.aim=[this.tutorial?0:Math.random()*6.28,Wg(r.x,r.y,n.x,n.y,this.bot.skill)];let i=30,a=!1,o=1.5+Math.random()*4,s=!1,c=Xh(`<div class="aimbox"><button class="btn gold md lock">Lock Aim</button></div>`),l=[0,1].map(e=>Xh(`<svg class="aim-arrow ${e?`foe`:``}" viewBox="0 0 100 40"><path d="M0 20h12M20 20h12M40 20h14" stroke="#fff" stroke-width="7"/><path d="M58 4l30 16-30 16z" fill="#fff"/></svg>`));l.forEach(e=>this.ui.appendChild(e)),this.over.appendChild(c);let u=null;this.tutorial&&(u=Xh(`<div class="tut aimtut"><div class="tut-text md">Drag to aim!</div><div class="tut-hand drag">${Q.hand}</div></div>`),this.ui.appendChild(u));let d=t=>{if(a)return;let r=e.stage.toScreen(n.x,n.y,.85);Math.hypot(t.clientX-r.x,t.clientY-r.y)<8||(this.aim[0]=Math.atan2(-(t.clientY-r.y),t.clientX-r.x),u?.remove(),u=null)},f=!1,p=e=>{e.target.closest?.(`button, .sticker-panel`)||(f=!0,d(e))},m=e=>{f&&d(e)},h=()=>{f=!1};addEventListener(`pointerdown`,p),addEventListener(`pointermove`,m),addEventListener(`pointerup`,h);let g,_=new Promise(e=>g=e),v=()=>{a||(a=!0,e.sfx.uiSelect(),c.classList.add(`locked`),u?.remove())};$(c,`.lock`).addEventListener(`click`,v);let y=c=>{i-=c,!s&&30-i>=o&&(s=!0),i<=0&&v(),this.banner(a&&!s?`<span class="long">WAITING FOR OPPONENT - ${Math.max(0,Math.ceil(i))}</span>`:`ADJUST YOUR AIM - ${Math.max(0,Math.ceil(i))}`),[0,1].forEach(t=>{let i=t?r:n,a=e.stage.toScreen(i.x,i.y,.85),o=l[t];o.style.left=a.x+`px`,o.style.top=a.y+`px`,o.style.transform=`rotate(${-this.aim[t]}rad) translateX(calc(var(--ppu) * 1.0))`,o.style.opacity=t===1&&!s?`0.55`:`1`}),t.units.forEach(e=>{let t=this.aim[e.side];e.vx=Math.cos(t)*rp,e.vy=Math.sin(t)*rp}),a&&s&&g()};this.frameHooks.add(y),await _,this.frameHooks.delete(y),removeEventListener(`pointerdown`,p),removeEventListener(`pointermove`,m),removeEventListener(`pointerup`,h),await this.sleep(.4),l.forEach(e=>e.remove()),c.remove(),this.banner(``),t.units.forEach(e=>{let t=this.aim[e.side];e.vx=Math.cos(t)*rp,e.vy=Math.sin(t)*rp})}async fight(){let e=this.battle;this.phase=`fight`,this.flashBanner(`<span class="fight-txt">FIGHT!</span>`,900),this.app.sfx.whistle();let t=null;this.tutorial&&(t=Xh(`<div class="tut fighttut"><div class="tut-text md">Your ball fights by itself!</div></div>`),this.ui.appendChild(t),setTimeout(()=>t?.remove(),3200));let n=!1;for(;!e.over;)await this.sleep(.1),e.overtime&&!n&&(n=!0,this.flashBanner(`<span class="ot">OVERTIME!</span>`,1400));return t?.remove(),e.winner}async roundEnd(e){let t=this.app,n=+(e===0);await this.sleep(1.1),this.cheer[e]=1,t.stage.avatars[n].emote(`sad`),this.hearts[n]--,this.refreshHud(),(this.avHeartEls[n]?.querySelectorAll(`.heart`)[this.hearts[n]])?.classList.add(`breaking`),this.banner(e===0?`<span class="won">ROUND WON!</span>`:`<span class="lost">ROUND LOST</span>`),e===0?t.sfx.fanfare():t.sfx.uiDeny(),await this.sleep(1.8),this.banner(``),n===0&&!this.usedHeartAd&&this.hearts[0]>0&&!this.tutorial&&await this.offer(`Get your heart back?`,`${Q.heart}`,`Watch Ad`)&&(await t.rewarded(`heart`)?(this.usedHeartAd=!0,this.hearts[0]++,this.refreshHud(),t.sfx.fanfare()):++this.heartAdFails>=2&&(this.usedHeartAd=!0)),t.view.clear(),this.battle=null}offer(e,t,n){return new Promise(r=>{let i=Xh(`<div class="offer"><div class="of-icon">${t}</div><div class="md">${e}</div>
        <div class="of-btns"><button class="btn gray md no">No thanks</button><button class="btn green md yes">${Q.ad}${n}</button></div><div class="of-bar"><i></i></div></div>`);this.over.appendChild(i);let a=6,o=e=>{a-=e,$(i,`.of-bar i`).style.width=a/6*100+`%`,a<=0&&s(!1)},s=e=>{this.frameHooks.delete(o),i.remove(),r(e)};this.frameHooks.add(o),$(i,`.no`).addEventListener(`click`,()=>s(!1)),$(i,`.yes`).addEventListener(`click`,()=>s(!0))})}async finish(e){let t=this.app,n=t.save;this.phase=`end`;let r=jg(n)?2:1,i=(e?100:20)*r,a=e?30:12;n.coins+=i,n.stats.matches++,e?(n.stats.wins++,n.stats.streak++,n.stats.bestStreak=Math.max(n.stats.bestStreak,n.stats.streak)):n.stats.streak=0,Eg(n,`play`),e&&Eg(n,`win`),e&&this.mode===`fusion`&&Eg(n,`fusionWin`);let o=n.level,s=n.xp;n.xp+=a;let c=[];for(;n.xp>=og(n.level);){n.xp-=og(n.level),n.level++;let e=lg(n.level),t=_g(n,e),r=gg(n,t).isNew;c.push({promised:e,got:t,isNew:r}),n.levelClaimed=n.level}this.tutorial&&(n.tutorial=1),t.changed(),t.platform.sendScore(n.stats.wins),e?(t.stage.avatars[0].emote(`cheer`),this.cheer[0]=1,t.sfx.fanfare()):(t.stage.avatars[0].emote(`sad`),t.sfx.fail());let l=Xh(`<div class="result ${e?`res-win`:`res-lose`}">
      ${e?`${Ah(`gold`)}<div class="crown">${Q.crown}</div>`:``}
      ${Xg(e?`VICTORY!`:`DEFEAT`,`res-title`)}
      <div class="res-coins lg">${Kh(`+`+i)}${r>1?`<span class="x2 sm">x2 BOOST</span>`:``}</div>
      <div class="res-xp"><div class="sm lvtxt">Lv ${o}</div><div class="xpbar"><i></i></div><div class="sm xptxt">${s}/${og(o)}</div></div>
      <div class="res-btns">
        <button class="btn green md dbl">${Q.ad}x2 Coins</button>
        <button class="btn blue md cont">Continue</button>
      </div></div>`);e&&l.appendChild(Zg()),this.over.appendChild(l);let u=$(l,`.xpbar i`),d=$(l,`.xptxt`),f=$(l,`.lvtxt`),p=o,m=s,h=a;for(u.style.width=m/og(p)*100+`%`,await this.sleep(.5);h>0;){let e=Math.min(h,og(p)-m,2);m+=e,h-=e,m>=og(p)&&(m=0,p++,f.textContent=`Lv `+p,t.sfx.fanfare()),u.style.width=m/og(p)*100+`%`,d.textContent=`${m}/${og(p)}`,await this.sleep(.03)}for(let e of c)await this.levelUpPopup(e.got,e.promised.kind===`pull`,e.isNew);return await new Promise(e=>{$(l,`.dbl`).addEventListener(`click`,async()=>{let e=$(l,`.dbl`);!e.disabled&&await t.rewarded(`double`)&&(n.coins+=i,i*=2,$(l,`.res-coins`).innerHTML=Kh(`+`+Yh(i)),e.disabled=!0,t.sfx.coin(),t.changed())}),$(l,`.cont`).addEventListener(`click`,()=>{t.sfx.uiSelect(),e()})}),l.remove(),{won:e,coins:i}}levelUpPopup(e,t,n){return new Promise(r=>{let i=e.kind===`ball`?`<img src="${Kp(e.id,160)}">`:e.kind===`gems`?Q.gem:e.kind===`coins`?Q.coin:Ig(e),a=Xh(`<div class="levelup">${Xg(`LEVEL UP!`,`lu-title`)}<div class="lu-lv lg">Level ${this.app.save.level}</div>
        <div class="lu-icon">${Ah(e.kind===`ball`?K[e.id].rarity.toLowerCase():`gold`)}${i}</div>${t?`<div class="sm lu-pull">Free Ball Pull:</div>`:``}<div class="md">${yg(e)}${n&&e.kind===`ball`?` <b class="lu-new">NEW!</b>`:``}</div>
        <button class="btn gold md ok">Claim</button></div>`);this.over.appendChild(a),$(a,`.ok`).addEventListener(`click`,()=>{this.app.sfx.coin(),a.remove(),r()})})}destroy(){this.ended=!0,this.app.view.clear(),this.app.view.onHit=()=>{},this.ui.remove(),this.app.stage.avatars[1].root.visible=!1}},Yg=e=>e.length===1?K[e[0]].name:e.map(e=>K[e].name.replace(` Ball`,``)).join(` + `),Xg=(e,t)=>`<div class="bigt xl ${t}" data-t="${e}"><span>${e}</span></div>`;function Zg(){let e=Xh(`<div class="confetti"></div>`),t=[`#ff4a8a`,`#3ad1ff`,`#ffe24a`,`#6aff5a`,`#b06aff`,`#ff8a2a`];for(let n=0;n<60;n++){let r=document.createElement(`i`);r.style.left=Math.random()*100+`%`,r.style.background=t[n%t.length],r.style.animationDelay=Math.random()*1.2+`s`,r.style.animationDuration=1.8+Math.random()*1.6+`s`,e.appendChild(r)}return e}var Qg=new Map;function $g(e){let t=JSON.stringify(e),n=Qg.get(t);if(n)return n;let r=document.createElement(`canvas`);r.width=r.height=128;let i=r.getContext(`2d`),a=i.createLinearGradient(0,0,0,128);if(a.addColorStop(0,`#3a4a66`),a.addColorStop(1,`#1e2638`),i.fillStyle=a,i.fillRect(0,0,128,128),i.fillStyle=e.shirt,i.beginPath(),i.roundRect(14,100,100,40,10),i.fill(),i.fillStyle=e.skin,i.beginPath(),i.roundRect(30,28,68,66,18),i.fill(),e.hair&&e.hairStyle!==`none`){if(i.fillStyle=e.hair,e.hairStyle===`cap`)i.beginPath(),i.roundRect(26,18,76,24,10),i.fill(),i.fillRect(50,36,56,8);else if(e.hairStyle===`long`)i.beginPath(),i.roundRect(24,16,80,26,12),i.fill(),i.fillRect(22,30,12,60),i.fillRect(94,30,12,60);else if(e.hairStyle===`bun`)i.beginPath(),i.roundRect(26,18,76,22,10),i.fill(),i.beginPath(),i.arc(64,12,12,0,7),i.fill();else if(i.beginPath(),i.roundRect(26,16,76,28,12),i.fill(),e.hairStyle===`spiky`)for(let e=0;e<5;e++)i.beginPath(),i.moveTo(28+e*16,20),i.lineTo(36+e*16,2),i.lineTo(44+e*16,20),i.fill()}i.fillStyle=`#16120f`,e.face===`cool`?(i.fillRect(38,54,22,12),i.fillRect(68,54,22,12),i.fillRect(58,56,12,4)):(i.beginPath(),i.ellipse(52,60,4,7,0,0,7),i.fill(),i.beginPath(),i.ellipse(76,60,4,7,0,0,7),i.fill()),i.strokeStyle=`#16120f`,i.lineWidth=4,i.beginPath(),e.face===`grin`?(i.moveTo(48,74),i.quadraticCurveTo(64,92,80,74),i.closePath(),i.fillStyle=`#16120f`,i.fill()):(i.arc(64,68,14,.25*Math.PI,.75*Math.PI),i.stroke());let o=r.toDataURL();return Qg.set(t,o),o}var e_=a(),t_=new URLSearchParams(location.search).has(`dev`)||location.hash.includes(`dev`),n_=document.getElementById(`scene`),r_=document.getElementById(`world-ui`),i_=document.getElementById(`hud`),a_=document.getElementById(`layer`),o_=new Fe,s_=new hp(n_);xh(s_.renderer);var c_=new mh(s_,r_,o_),l_=new Mg(e_,o_,s_,c_,i_,a_);s_.layout(),addEventListener(`resize`,()=>s_.layout()),s_.render(),e_.firstFrameReady();var u_=null,d_=null,f_=null,p_=0;function m_(){let[e,t]=mg(2);f_=new cp([{balls:[e],aim:Math.random()*6.28},{balls:[t],aim:Math.random()*6.28}]),c_.attach(f_,[`classic`,`classic`]),p_=0}function h_(){s_.mode=`lobby`,s_.layout(),s_.setFighter(0,Ef,l_.save.equipped.flyer),s_.avatars[1].root.visible=!1,document.body.classList.add(`in-lobby`),u_=new Ng(l_,e=>g_(e)),m_()}async function g_(e){u_?.destroy(),u_=null,f_=null,c_.clear(),document.body.classList.remove(`in-lobby`),s_.mode=`battle`,s_.layout(),d_=new Jg(l_,e),await d_.run(),d_.destroy(),d_=null,await l_.betweenMatches(),h_()}var __=performance.now(),v_=0;function y_(e){d_?.update(e),f_&&(f_.step(e),f_.over&&(p_+=e)>2&&m_()),c_.update(e),s_.update(e,d_?d_.cheerLevels:[0,0]),v_+=e,v_>=1&&(--v_,l_.save.online.seconds++,u_?.tickTimers(),l_.save.online.seconds%15==0&&l_.changed())}function b_(e){requestAnimationFrame(b_);let t=e-__,n=Math.min(.05,t/1e3);__=e,l_.paused||l_.adOpen||(c_.measure(t),y_(n),s_.render())}o_.setEnabled(e_.isAudioEnabled()),e_.onAudioEnabledChange(e=>o_.setEnabled(e)),e_.onPause(()=>{l_.paused=!0,o_.setPaused(!0)}),e_.onResume(()=>{l_.paused=!1,o_.setPaused(l_.adOpen),__=performance.now()}),document.addEventListener(`visibilitychange`,()=>o_.setHidden(document.hidden));var x_=()=>o_.unlock();addEventListener(`pointerdown`,x_),addEventListener(`keydown`,x_),o_.preload();var S_=Xh(`<button class="sound-btn"></button>`);function C_(){o_.setMuted(l_.save.muted),S_.innerHTML=l_.save.muted?Q.soundOff:Q.soundOn,S_.setAttribute(`aria-label`,l_.save.muted?`Sound off`:`Sound on`)}S_.addEventListener(`click`,()=>{l_.save.muted=!l_.save.muted,C_(),l_.changed()}),(async()=>{e_.setLoadingProgress?.(.2),Gh(),await Promise.all([l_.load(),Sm()]),e_.setLoadingProgress?.(.9),C_(),i_.appendChild(S_),h_(),e_.setLoadingProgress?.(1),requestAnimationFrame(b_),w_()})();function w_(){let e=!1,t=()=>{if(e)return;e=!0;let t=document.getElementById(`boot`);t&&(t.classList.add(`out`),setTimeout(()=>t.remove(),480)),e_.gameReady(),o_.startMusic()},n=performance.now(),r=()=>{if(e)return;let i=window.__bmSplashT;i!==void 0&&i>=2.2||performance.now()-n>5e3||!document.getElementById(`boot`)?t():requestAnimationFrame(r)};requestAnimationFrame(r),document.getElementById(`boot`)?.addEventListener(`pointerdown`,t,{once:!0}),setTimeout(t,5200)}t_&&addEventListener(`keydown`,e=>{if(e.key===`c`&&(l_.save.coins+=1e4,l_.changed()),e.key===`g`&&(l_.save.gems+=1e3,l_.changed()),e.key===`b`){for(let e of bp)l_.save.balls[e]=(l_.save.balls[e]??0)+3;l_.changed()}e.key===`r`&&(l_.save=tg(),l_.changed(),location.reload())}),window.__bc={app:l_,stage:s_,view:c_,async advance(e){for(let t=0;t<Math.round(e*60);t++){y_(1/60);for(let e=0;e<8;e++)await Promise.resolve()}s_.render()},async auto(e,t=400){for(let n=0;n<t;n++){if(e&&document.querySelector(e))return`stop`;let t=document.querySelector(`.card[data-r="1"]:not(.sel)`);t&&!document.querySelector(`.card[data-r="1"].sel`)?t.click():document.querySelector(`.card[data-r="0"].sel`)||document.querySelector(`.card[data-r="0"]`)?.click(),document.querySelector(`.picker .confirm:not([disabled])`)?.click(),document.querySelector(`.aimbox:not(.locked) .lock`)?.click(),document.querySelector(`.offer .no`)?.click(),document.querySelector(`.levelup .ok`)?.click(),await this.advance(.5)}return`timeout`},duel(e,t){f_=new cp([{balls:e,aim:.7},{balls:t,aim:3.6}],7),c_.attach(f_,[`classic`,`classic`]),p_=-1e9},audit(){let e=[];return document.querySelectorAll(`#hud *, #layer *`).forEach(t=>{if(!t.childNodes.length||![...t.childNodes].some(e=>e.nodeType===3&&e.textContent.trim()))return;let n=t.getBoundingClientRect();if(!n.width||getComputedStyle(t).visibility===`hidden`||t.closest(`[style*="display: none"]`))return;let r=parseFloat(getComputedStyle(t).fontSize),i=t.textContent.trim().slice(0,24);(n.left<-1||n.right>innerWidth+1||n.top<-1||n.bottom>innerHeight+1)&&e.push(`off-screen: `+i),t.scrollWidth>t.clientWidth+2&&getComputedStyle(t).textOverflow!==`ellipsis`&&e.push(`clipped: `+i),r<10&&e.push(`tiny `+r.toFixed(1)+`px: `+i)}),e},get match(){return d_},get lobby(){return u_}};
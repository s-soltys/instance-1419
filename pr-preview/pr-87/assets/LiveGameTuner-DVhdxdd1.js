import{c as Lr,p as Ci,s as Jo,a as _o,r as ei,m as $r,S as Er,b as Rr,d as Dr,e as Fr,F as qr}from"./index-CY1lJNSC.js";import{b as Or,a as Br,c as Wr,d as Hr}from"./feedbackExporter-BVQbY2de.js";import{T as Gr,b as He}from"./optics-C_4c8vKR.js";import{n as Mt,g as A,q as Io,r as Co,H as Pt,J as _t,m as zs,M as U,u as ot,l as Be,F as ze,P as W,a as ke,s as Pa,o as Ie,z as Nr,K as Ur,G as O,f as Q,U as Ze,X as ce,Y as Pe,Z as Vr,e as ue,D as Ti,R as Ai,c as To,L as tt,d as zi,C as Xe,k as at,_ as Ls,$ as Ao,V as st,a0 as Ee,W as zo,a1 as jr,A as Lo,a2 as Li,a3 as Is,S as qt,h as $o,a4 as Yr,a5 as Xr,a6 as mt,a7 as Me,a8 as te,a9 as j,aa as rs,ab as hs,ac as wt,x as Zr,I as ro,ad as Kr,B as Qr,ae as $i,E as ti,b as Jr,v as Ei,N as en,af as Eo,ag as Ro,ah as no,ai as tn,O as Ri,aj as sn,ak as an,al as si,am as na,an as on,ao as rn,ap as nn,aq as ai,i as la,ar as ln,p as cn,as as dn,at as hn}from"./three-DsbHGyOb.js";import{m as Do,R as pn,a as mn}from"./RoundedBoxGeometry-CuqfGsU6.js";import{d as un}from"./instrumentFrames-skZGiyd6.js";import"./inkjs-e9SinVU-.js";const jt="129,211,255",At="255,202,127",fn={wave_shaper:{name:"Phosphor persistence",summary:"A scanning point leaves a fading exposure along your waveform. Its core warms as the traces agree.",draw(t,e,a,s,o,i=0,r=0,n){if(!n||!r)return;t.save(),t.beginPath(),t.rect(a,0,o,2*s),t.clip();const d=e*.32%1*1.2;for(let l=0;l<=56;l++){const c=d-l/280;if(c<0||c>=1)continue;const h=Math.floor(c*r)*2,p=n[h+1]+(n[h+3]-n[h+1])*(c*r%1),u=a+o*c;He(t,u,p,11,12,jt,.26*(1-l/56)**2),l||(He(t,u,p,3,29,At,.3+i*.55),He(t,u,p,32,4,At,.56))}t.restore()}},light_dispersion:{name:"Diffracted wavefronts",summary:"Thin bowed fronts radiate from the optic and open with the live spectrum.",draw(t,e,a,s,o,i=0,r=0){t.save(),t.translate(a,s),t.rotate(i),t.globalCompositeOperation="lighter";for(let n=0;n<4;n++){const d=(e*.21+n/4)%1,l=o*(.15+d*.66),c=l*Math.sin(r);if(c<1)continue;const h=t.createLinearGradient(0,-c,0,c);h.addColorStop(0,"#84dbff00"),h.addColorStop(.24,"#84dbff77"),h.addColorStop(.56,"#f3ffff30"),h.addColorStop(.8,"#ffce8f80"),h.addColorStop(1,"#ffce8f00"),t.strokeStyle=h,t.globalAlpha=Math.sin(Math.PI*d),t.lineWidth=1.2,t.beginPath(),t.arc(0,0,l,-r,r),t.stroke(),He(t,l,0,12,c,jt,.12)}t.restore()}},spectral_prism:{name:"Spectral halation",summary:"Each spectral line exposes the glass at its shifted wavelength. Matching lines share a warm glint.",draw(t,e,a,s,o,i=0,r=0){t.save();const n=i>560?At:jt,d=s+o*(.5+.31*Math.sin(e*1.65+i*.035));He(t,a,s+o/2,15,o*.7,n,.47),He(t,a,d,r?33:18,3,r?At:n,r?.94:.62),He(t,a,d,5,o*.34,n,.54),t.restore()}},michelson_fringe:{name:"Coherence envelope",summary:"Two grazing reflections on the plate converge as the delay settles and visibility rises.",draw(t,e,a,s,o,i=0,r=0){t.save(),t.translate(a,s),t.rotate(-.63+.04*Math.sin(e*.56));for(const n of[-1,1]){const d=n*o*.38*Math.tanh(r*5),l=n>0?jt:At,c=o*(.06+.2*(1-i));for(const h of[-1,1]){const p=h*Math.sqrt(o*o-d*d)*.76;He(t,d,p,c,o*.26,l,.32),He(t,d,p,2,o*.24,l,.45)}}t.restore()}},polarization_filter:{name:"Nicol striations",summary:"Fine parallel reflections turn with the analyzer and catch the light along opposite edges.",draw(t,e,a,s,o,i=0,r=0){t.save(),t.translate(a,s),t.rotate(i);for(const n of[-1,1]){const d=n>0?jt:At;for(let l=-10;l<=10;l++){const c=l*.046*o,h=Math.sqrt((o*.82)**2-c*c),p=.5+.45*Math.sin(e*.85+i*4+l*.46);He(t,n*h,c,o*(.13+p*.08),1.55,d,(.29+r*.23)*p*(1-(l/11)**2))}He(t,n*o*.83,0,o*.15,o*.41,d,.18)}t.restore()}},lens_focus:{name:"Split caustics",summary:"Twin arcs on the active glass sharpen into one fine edge as focus improves.",draw(t,e,a,s,o,i=0,r=0){t.save(),t.translate(a,s),t.globalCompositeOperation="lighter",t.globalAlpha=.85;for(const n of[-.85,2.45]){t.save(),t.rotate(n);const d=i+(o-i)*.68;for(const l of[-1,1]){const c=d+l*(o-i)*r*.13,h=l>0?At:jt,p=.24*Math.sin(e*.8),u=t.createLinearGradient(0,-c*.45,0,c*.45);u.addColorStop(0,"rgba("+h+",0)"),u.addColorStop(.5+p,"rgba("+h+",.7)"),u.addColorStop(1,"rgba("+h+",0)"),t.strokeStyle=u,t.lineWidth=1,t.beginPath(),t.arc(0,0,c,-.5,.5),t.stroke(),He(t,c*Math.cos(p),c*Math.sin(p),8,29,h,.3)}t.restore()}t.restore()}},gravity_slingshot:{name:"Coronal streamers",summary:"Curved filaments drift from each star. More massive wells sustain longer streamers.",draw(t,e,a,s,o,i=0,r=0){t.save(),t.translate(a,s),t.rotate(r*2.4+e*.065),t.globalCompositeOperation="lighter";const n=o*(1.7+i*3),d=t.createLinearGradient(o*.5,0,n,0);d.addColorStop(0,"#ffbe6e00"),d.addColorStop(.38,"#ffda965e"),d.addColorStop(1,"#93d7ff00"),t.strokeStyle=d,t.lineWidth=.85;for(let l=0;l<9;l++){t.rotate(Gr/9);const c=.26*Math.sin(e*.59+l*4.7);t.globalAlpha=.65+.3*Math.cos(l*3.1+e*.57),t.beginPath();for(let h=-2;h<=2;h++)t.moveTo(o*.53,h*o*.075),t.bezierCurveTo(o,o*c,o*1.25,h*o*.1,n,o*(c+h*.24));t.stroke()}t.restore()}}},{PI:oi,sin:vt,cos:Xs}=Math,Yt="#78ceff",Xt="#ffb867";function zt(t,e,a){t.save(),t.translate(e,a),t.globalCompositeOperation="lighter",t.lineCap="round"}function gt(t,e,a,s,o,i,r){t.save(),t.translate(e,a),t.scale(s,o);const n=t.createRadialGradient(0,0,0,0,0,1);n.addColorStop(0,i),n.addColorStop(.33,i+"7a"),n.addColorStop(1,i+"00"),t.fillStyle=n,t.globalAlpha=r,t.fillRect(-1,-1,2,2),t.restore()}const vn={exoplanet_transit:{name:"Chromosphere",summary:"Fine loops of plasma lift off the stellar limb and dim with each dip in the light curve.",draw(t,e,a,s,o,i=0){zt(t,a,s);for(let r=0;r<13;r++){t.rotate(2.4);const n=o*(.038+.095*(.5+.5*Xs(r*19+e*.46))),d=n*vt(r*3+e*.62)*.52;gt(t,0,-o,n*2.8,n*.72,Xt,.43*(1-.5*i));for(let l=1;l<=6;l++){const c=n*(.56+.14*l);t.strokeStyle=l===4?"#ffdb91":"#ff8244",t.globalAlpha=(.12+.15*(l===4?1:0))*(1-i*.5),t.lineWidth=l===2?3:.8,t.beginPath(),t.moveTo(-n*.7,-o+1),t.bezierCurveTo(d-c,-o-c,d+c,-o-c,n*.6,-o+1),t.stroke()}}t.restore()}},binary_mass_scale:{name:"Doppler wakes",summary:"Each body leaves a tapered exposure along its orbit, shifting from blue to amber as it turns.",draw(t,e,a,s,o,i=0,r=1){zt(t,a,s),t.scale(1,r);for(let n=0;n<32;n++){const d=n/32,l=i-d*1.42,c=.5+.5*Xs(l);for(let p=0;p<2;p++)t.strokeStyle=p?Yt:Xt,t.globalAlpha=(p?c:1-c)*.38*(1-d),t.lineWidth=2+9*(1-d),t.beginPath(),t.arc(0,0,o,l-.045,l),t.stroke();const h=o+vt(n*42+e*.6)*(4+d*5);t.globalAlpha=.8*(1-d),t.fillStyle="#d7eaff",t.fillRect(h*Xs(l),h*vt(l),1.3,1.3)}t.restore()}},einstein_cross:{name:"Counter-images",summary:"Paired slivers of light stretch around the lens and contract as the source resolves.",draw(t,e,a,s,o,i=0,r=0){zt(t,a,s),t.rotate(r),t.scale(1,.78);const n=o*(1.29-.65*i);for(let d=0;d<4;d++){t.rotate(oi/2);const l=.16*vt(e*.45+d%2),c=n*(d%2?.54:.69);for(let h=-11;h<=11;h++){const p=h/11,u=l+p*.43;t.globalAlpha=(1-p*p)*.52*(1-i),t.strokeStyle=d%2?Xt:Yt,t.lineWidth=1+(1-p*p)*2.6,t.beginPath(),t.arc(0,0,c,u,u+.04),t.stroke(),t.lineWidth=.75,t.beginPath(),t.arc(0,0,c-5-2*Xs(4*p),u,u+.04),t.stroke()}}t.restore()}},pulsar_echo:{name:"Jet knots",summary:"A train of compressed blue-white pulses travels out along the sweeping beam.",draw(t,e,a,s,o,i=o,r=0){zt(t,a,s),t.scale(1,i/o),t.rotate(r);for(let n=0;n<4;n++){const d=(e*.77+n*.25)%1,l=o*(.1+.83*d),c=vt(oi*d);gt(t,l,0,o*.16,5+d*9,Yt,c*.7),gt(t,l,0,3,3+d*o*.09,"#c6eeff",c*.82)}t.restore()}},constellation_recall:{name:"Woven starlight",summary:"The atlas develops a pair of fine luminous strands around each revealed link.",draw(t,e,a,s,o,i=0,r=0,n){if(n){zt(t,a,s);for(let d=2;d<i*2;d+=2){const l=n[d]-n[d-2],c=n[d+1]-n[d-1],h=Math.hypot(l,c);t.save(),t.translate(n[d-2]-a,n[d-1]-s),t.rotate(Math.atan2(c,l));const p=d<r*2?Xt:Yt,u=Math.min(h*.12,o*.065);gt(t,h*.5,0,h*.52,u,p,.23),t.strokeStyle=p;for(const m of[-1,1]){t.globalAlpha=.52,t.lineWidth=.9;const f=m*u*(.72+.26*vt(e*1.3+d));t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(h*.34,f,h*.66,-f,h,0),t.stroke()}t.restore()}t.restore()}}},blink_spotter:{name:"Exposure spikes",summary:"Each observed epoch blooms along a fixed diffraction axis as the comparator advances.",draw(t,e,a,s,o,i=0,r=0){zt(t,a,s),t.rotate(-.27);const n=Math.exp(-r*4.5),d=Math.min(94,o*.36)*(.8+n*.4),l=i===0?Xt:i===1?"#dbf0ff":Yt;gt(t,0,0,d,8,l,.23+n*.25),gt(t,0,0,d*1.25,1.6,l,.68+.08*vt(e*2)),gt(t,0,0,1.3,d*.82,l,.53),t.restore()}},radio_triangulation:{name:"Correlation fringes",summary:"Broad interference bands sharpen into a compact fringe pattern as the dishes converge.",draw(t,e,a,s,o,i=0,r=0){zt(t,a,s),t.rotate(i);const n=o*(.061-.033*r),d=(1-r)*.65*vt(e*2);for(let l=-6;l<=6;l++){const c=(l+d)/7;gt(t,n*(l+d),0,n*.37,o*.24*(1-c*c),l===0?Xt:Yt,(.23+r*.33)*(1-c*c))}t.restore()}}},Lt="#ffcb82",vs="#9decff",Wa=Math.PI*2;function ii(t,e,a,s,o){const i=t.createRadialGradient(e,a,0,e,a,s);i.addColorStop(0,o),i.addColorStop(.15,o+"88"),i.addColorStop(.45,o+"26"),i.addColorStop(1,o+"00"),t.fillStyle=i,t.fillRect(e-s,a-s,2*s,2*s)}const gn={coronagraph_mask:{name:"Diamond limb",summary:"The bright edge faces the star. As the stop covers it, scattered beads settle into a fine corona.",draw(t,e,a,s,o,i=0,r=0){t.save(),t.translate(a,s),t.globalCompositeOperation="lighter";const n=Math.hypot(i,r)/o,d=Math.atan2(r,i);for(let l=0;l<68;l++){const c=l*Wa/68,h=Math.pow((1+Math.cos(c-d))/2,12),p=.18+Math.min(1,n)*h*.8;t.globalAlpha=p*(.7+.28*Math.sin(l*43.1+e*1.6));const u=o*(.13+.16*Math.pow(Math.cos(l*8.3),8));ii(t,Math.cos(c)*(o+1),Math.sin(c)*(o+1),u,Lt)}t.restore()}},exposure_stacker:{name:"Photon accumulation",summary:"Fine grain builds at fixed sites on the sensor while the shutter is open, resolving into a stable exposure.",draw(t,e,a,s,o,i=0,r=0){if(!(r<.01)){t.save(),t.globalCompositeOperation="lighter";for(let n=1;n<=235;n++){const d=o*Math.sqrt(n/236),l=n*2.4+Math.sin(n*17),c=a+d*Math.cos(l),h=s+d*Math.sin(l),p=(e*.48+n*.618)%1,u=Math.exp(-p*18)*(1-i);t.globalAlpha=r*(.26*i+.84*u),u>.15&&ii(t,c,h,5,n%3?vs:Lt),t.fillStyle=n%3?vs:Lt,t.fillRect(c,h,1.15,1.15)}t.restore()}}},cepheid_ladder:{name:"Breathing photosphere",summary:"Gold filaments rise with the measured pulse. Both halves of the photometer carry the same texture at their own scale.",draw(t,e,a,s,o,i=0){t.save(),t.translate(a,s),t.globalCompositeOperation="lighter",t.strokeStyle=Lt;for(let r=0;r<94;r++){const n=r*Wa/94,d=.5+.32*Math.sin(n*7+e*.6)+.18*Math.sin(n*19-e),l=o*(.13+d*(.14+.3*i));t.globalAlpha=(.18+.4*i)*d,t.lineWidth=Math.max(.7,o*.025),t.save(),t.rotate(n),t.beginPath(),t.moveTo(o*.96,0),t.quadraticCurveTo(o+l,o*.04,o+l*.66,o*.13),t.stroke(),t.restore()}t.restore()}},horizon_seam_stitcher:{name:"Contact fringes",summary:"Thin bands of reflected light move along the plate edge with rotation and merge as the two fields register.",draw(t,e,a,s,o,i=0,r=0){t.save(),t.translate(a,s),t.rotate(i+.04*Math.sin(e*.7)),t.globalCompositeOperation="lighter";const n=1-r;for(const d of[-1,1]){t.rotate(Math.PI);for(let l=0;l<5;l++){const c=(.018+l*.036*n)*o,h=t.createLinearGradient(-o*.7,0,o*.7,0),p=l%2?vs:Lt;h.addColorStop(0,p+"00"),h.addColorStop(.5+d*.15,p),h.addColorStop(1,p+"00"),t.strokeStyle=h,t.globalAlpha=(.58-l*.09)*(l?n:1),t.lineWidth=l?1:2,t.beginPath(),t.ellipse(0,c*.45,o*.99,o-c*1.45,0,Math.PI,Wa),t.stroke()}}t.restore()}},multiband_loupe:{name:"Slitless spectrum",summary:"Each source inside the loupe casts a short spectrum with emission lines that change with the selected band.",draw(t,e,a,s,o,i=0,r=1){t.save(),t.translate(a,s),t.rotate(-.27),t.globalCompositeOperation="lighter";const n=i<0?"#ff9665":i>0?vs:Lt,d=o*.63*r;for(let l=1;l<50;l++){const c=l/50,h=l===21+i*5||l===25+i*5||l===39-i*3;t.globalAlpha=Math.sin(c*Math.PI)*(h?.86:.22),t.fillStyle=n;const p=h?2.7:1.2;t.fillRect(4+d*c,-p,d/50,p*2)}t.restore()}},parallax_depth:{name:"Split diffraction",summary:"Opposing amber and blue diffraction spikes follow the telescope baseline equally on every star, keeping distances hidden.",draw(t,e,a,s,o,i=0,r=0){t.save(),t.translate(a,s),t.rotate(Math.atan2(r,i)),t.globalCompositeOperation="lighter";const n=Math.hypot(i,r);t.globalAlpha=.34+.34*n;for(const d of[vs,Lt]){const l=o*(2+2.5*n),c=t.createLinearGradient(0,0,l,0);c.addColorStop(0,d),c.addColorStop(1,d+"00"),t.fillStyle=c,t.beginPath(),t.moveTo(0,-1.65),t.lineTo(l,0),t.lineTo(0,1.65),t.fill(),t.rotate(Math.PI)}t.restore()}}},Fo={...fn,...vn,...gn},Di=[{id:"zeiss",label:"✦ Zeiss Optical Glass",shortDesc:"Anamorphic highlight flare, filmic clarity & subtle optical micro-grain."},{id:"cyanotype",label:"✦ Prussian Cyanotype",shortDesc:"Real-time GPU Sobel ink blueprint lines over textured Prussian drafting paper."},{id:"infrared",label:"✦ JWST Thermal IR",shortDesc:"Spitzer/Webb blackbody false-color colormap: indigo, crimson, solar gold & pearl."},{id:"prism_chromatic",label:"✦ 6-Band Cauchy Prism",shortDesc:"Physical 6-wavelength radial dispersion splitting starlight across every facet."},{id:"oneiric_dream",label:"✦ Oneiric Dream Haze",shortDesc:"Breathing organic silk drift & amethyst-gold dream aura bridging optics and sleep."},{id:"chagall_gouache",label:"✦ Chagall Cobalt Gouache",shortDesc:"Velvet ultramarine impasto brushstrokes & luminous cadmium-gold starlight echoing the dream paintings."},{id:"spice_mirage",label:"✦ Desert Spice Mirage",shortDesc:"Warm amber thermal convection heat-shimmer, velvety sandstone bronze grading & sparkling suspended spice motes."}],Fi=[{id:"fullbleed",badge:"L0",label:"Full-Bleed Zeiss",shortDesc:"Current borderless sky-first reticle with floating top/bottom whisper HUD."},{id:"brass_ocular",badge:"L2",label:"Brass Ocular Eyepiece",shortDesc:"Circular machined 180-tick refractor eyepiece framing the live optics with illuminated perimeter pass-lock arc."},{id:"blueprint_plate",badge:"L3",label:"Darkroom Plate Grid",shortDesc:"Palomar glass photographic plate border with astrometric RA/Dec rulers, vernier ticks & corner film notches."},{id:"telemetry_arc",badge:"L5",label:"Curved Telemetry Arc",shortDesc:"Twin curved brass-and-cyan cockpit arcs flanking the live viewport with Warmth/Clarity on left and Pass Lock on right."},{id:"polar_radar",badge:"L12",label:"Polar Astrometric Radar",shortDesc:"Slow-sweeping amber-and-teal radial azimuth phase scanner with 12 bearing callouts and pulsing harmonic echoes."},{id:"synesthesia_ring",badge:"L13",label:"Synesthetic Aurora Ring",shortDesc:"Living 72-bar harmonic spectrum & dream-aurora crown breathing around live optics and crystallizing at lock."},{id:"monolith_slit",badge:"L14",label:"Monolith Basalt Aperture",shortDesc:"Brutalist dark basalt proscenium pillars with glowing bronze solar calibration slits & drifting amber spice motes."}];function yn(t){const e=Fo[t];return[{key:"0",badge:"0",dimension:"2D LIVE",name:"Current Build",summary:"Approved playable view with its production instrument frame."},{key:"detail",badge:"A",dimension:"2D LIVE",name:e.name,summary:e.summary}]}const bn=[{id:"wave_shaper",code:"WAV-01",title:"Carina Wave Tuner",group:"wave_spectrum",vaultConcepts:[{key:"c",badge:"C",dimension:"3D WEBGL",name:"3D Fourier Spectral Mountain Waterfall",summary:"Sculpted 3D frequency-ridge terrain hovering over a calibrated brass compass ring, locking peaks into crisp ridges."},{key:"d",badge:"D",dimension:"2D LAB",name:"2D Chladni Harmonic Nodal Plate",summary:"Acoustic Chladni sand-on-obsidian nodal plate crystallizing into symmetrical star geometry as frequency & phase lock."}]},{id:"light_dispersion",code:"DSP-05",title:"Chromatic Light Disperser",group:"wave_spectrum"},{id:"spectral_prism",code:"PRM-09",title:"Spectral Prism Mixer",group:"wave_spectrum"},{id:"michelson_fringe",code:"INT-18",title:"Michelson Fringe Tuner",group:"wave_spectrum",vaultConcepts:[{key:"d",badge:"D",dimension:"2D LAB",name:"2D Copperplate Moiré Interference Plate",summary:"Fine engraved concentric Moiré rings sharpening out of turbulent phase noise into luminous white-light fringes."}]},{id:"polarization_filter",code:"POL-12",title:"Cosmic Polarization Filter",group:"wave_spectrum",vaultConcepts:[{key:"c",badge:"C",dimension:"3D WEBGL",name:"3D Magnetized Horsehead Dust Veil",summary:"Layered 3D magnetically aligned dust ribbons fading transparent under Malus law to reveal hidden stars behind."},{key:"d",badge:"D",dimension:"2D LAB",name:"2D Photoelastic Soap-Film Stress Map",summary:"Iridescent birefringent stress contours draining cleanly to velvet-black space when the crossed analyzer locks."}]},{id:"lens_focus",code:"LNS-04",title:"Gravitational Lens Focus",group:"gravity_orbits"},{id:"gravity_slingshot",code:"ORB-07",title:"Gravity Slingshot",group:"gravity_orbits",vaultConcepts:[{key:"b",badge:"B",dimension:"3D WEBGL",name:"3D Warped Gravity-Well Funnel & Geodesic",summary:"Sculpted 3D Roche potential funnel plunging around twin stars as the golden ballistic ribbon whips through the gate."}]},{id:"exoplanet_transit",code:"TRN-08",title:"Exoplanet Transit Lab",group:"gravity_orbits"},{id:"binary_mass_scale",code:"BIN-14",title:"Binary Star Mass Scale",group:"gravity_orbits"},{id:"einstein_cross",code:"MIR-20",title:"Einstein Cross Mirage",group:"gravity_orbits"},{id:"pulsar_echo",code:"PLS-03",title:"Pulsar Beacon Timing",group:"gravity_orbits",vaultConcepts:[{key:"c",badge:"C",dimension:"3D WEBGL",name:"3D Joy-Division Stacked Pulse Ridges",summary:"Stacked 3D synchrotron pulse-profile mountain ridges snapping into razor central phase alignment."}]},{id:"constellation_recall",code:"CON-02",title:"Stellar Constellation",group:"deep_sky_optics"},{id:"blink_spotter",code:"BLK-06",title:"Star Trajectory Predictor",group:"deep_sky_optics"},{id:"radio_triangulation",code:"TRI-10",title:"Radio Dish Array",group:"deep_sky_optics"},{id:"coronagraph_mask",code:"COR-11",title:"Solar Coronagraph Mask",group:"deep_sky_optics",vaultConcepts:[{key:"b",badge:"B",dimension:"3D WEBGL",name:"3D Volumetric Star Corona & Floating Occulter",summary:"Blazing 3D solar corona physically eclipsed by a floating obsidian Lyot disk, revealing faint orbiting worlds behind."}]},{id:"exposure_stacker",code:"EXP-13",title:"Long-Exposure Stacker",group:"deep_sky_optics"},{id:"cepheid_ladder",code:"CEP-15",title:"Cepheid Distance Ladder",group:"horizon_survey"},{id:"horizon_seam_stitcher",code:"SEM-17",title:"Horizon Seam Stitcher",group:"horizon_survey"},{id:"multiband_loupe",code:"BND-19",title:"Spectral Band Loupe",group:"horizon_survey",vaultConcepts:[{key:"c",badge:"C",dimension:"3D WEBGL",name:"3D Volumetric Pillar Tomographic Slicer",summary:"Sweeping glowing spectral scan plane cutting cleanly through a sculpted 3D Pillar of Creation column."}]},{id:"parallax_depth",code:"PRX-21",title:"Orbital Parallax Depth",group:"horizon_survey"}],$s=bn.map(t=>({...t,choices:yn(t.id)}));function ps(t){return $s.find(e=>e.id===t)??$s[0]}function xn(t){const e=[...t].sort((d,l)=>d.createdAtIso.localeCompare(l.createdAtIso));if(e.length===0)return`# Instance-1419 · Director Review Queue

No recorded items yet.`;const a=e.filter(d=>d.directorReview?.kind==="decision"),s=e.filter(d=>d.directorReview?.kind==="vault_park"),o=e.filter(d=>d.directorReview?.kind==="vault_assign"),i=e.filter(d=>!d.directorReview||d.directorReview.kind==="note"),r=["# Instance-1419 · Director Studio Implementation Prompt","",`Apply the ${e.length} recorded review item${e.length===1?"":"s"} below (${a.length} decision${a.length===1?"":"s"}, ${s.length} vault park${s.length===1?"":"s"}, ${o.length} vault assign${o.length===1?"":"s"}, ${i.length} note${i.length===1?"":"s"}).`,"","Rules:","- Promote approved visual proposals cleanly into production code (no `src/studio/` imports in `src/engine/` or `src/ui/`).","- When a decision says to prune alternatives, remove rejected studio proposals & dead code in the same commit (`npm run check:hygiene`).","- When an item says **Park in Vault (Unassign)**, remove its assignment from the source minigame/scene while keeping the effect registered in the Freeform Visual Vault.",""],n=(d,l)=>{if(l.length){r.push(`## ${d}`),r.push("");for(const c of l){const h=c.directorReview,p=h?`${h.areaTitle} — ${h.sceneLabel} (\`${h.sceneId}\`)`:`${c.context.screenSummary}`;if(r.push(`### ${p}`),h)if(h.kind==="decision"){r.push(`- **Look:** ${h.lookLabel}${h.proposalId?` (\`${h.proposalId}\`)`:""}`),h.warmthPct!==void 0&&r.push(`- **Preview Warmth:** ${h.warmthPct}%`);for(const u of h.settingsDiff)r.push(`- **${u.label}:** ${u.value}${u.code?` (\`${u.code}\`)`:""}`);h.pruneAlternatives&&r.push("- **Action:** Apply this look and prune rejected alternatives.")}else h.kind==="vault_park"?(r.push(`- **Vault Item:** ${h.vaultItemLabel??h.vaultItemId} (\`${h.vaultItemId??""}\`)`),h.sourceSceneId?r.push(`- **Action:** Unassign from \`${h.sourceSceneId}\` and keep parked in the Freeform Visual Vault for future reuse.`):r.push("- **Action:** Keep parked in the Freeform Visual Vault.")):h.kind==="vault_assign"?(r.push(`- **Vault Item:** ${h.vaultItemLabel??h.vaultItemId} (\`${h.vaultItemId??""}\`)`),r.push(`- **Action:** Assign/adapt for scene \`${h.targetSceneId??h.sceneId}\` (${h.sceneLabel}).`)):r.push(`- **Preview Context:** ${h.lookLabel}`);else{const u=c.categories.length?c.categories.join(", ").toUpperCase():"NOTE";r.push(`- **Categories:** ${u}`),c.context.dialogue?.knot&&r.push(`- **Dialogue Knot:** \`${c.context.dialogue.knot}\``),c.context.minigame&&r.push(`- **Minigame:** \`${c.context.minigame.id}\` (${c.context.minigame.instrumentCode})`)}c.pin&&r.push(`- **Pinned Spot:** \`x=${c.pin.xPct}%, y=${c.pin.yPct}%\``),c.screenshotBlob&&c.screenshotBlob.size>0&&r.push(`- **Evidence:** Screenshot captured (${c.screenshotWidth}×${c.screenshotHeight}; included in .zip / workspace export)`),c.comment.trim()&&r.push(`- **Director Note:** ${c.comment.trim().replace(/\n/g," ")}`),r.push("")}}};return n("Visual Decisions",a),n("Freeform Visual Vault · Park / Unassign",s),n("Freeform Visual Vault · Assign / Reuse",o),n("Notes & Playtest Observations",i),r.join(`
`).trim()+`
`}const qi=[{id:"none",label:"Atmos: Default"},{id:"prism_butterflies",label:"Atmos: 🦋 Morpho Star-Moths"},{id:"chrono_sand_vortex",label:"Atmos: ⏳ Rising Sand & Sundials"}],Oi=[{id:0,label:"Lens: Normal"},{id:1,label:"Lens: ◈ 3-Fold Prism"},{id:2,label:"Lens: ✳ 6-Fold Mandala"},{id:3,label:"Lens: ⇅ Escher Horizon"},{id:4,label:"Lens: ✦ Droste Portal"},{id:5,label:"Lens: ◎ IMAX Fisheye"},{id:6,label:"Lens: ◐ Poincaré Disk"},{id:8,label:"Lens: ✺ 8-Fold Rose Mandala"},{id:9,label:"Lens: ◌ Einstein-Ring Warp"},{id:10,label:"Lens: ⧖ Möbius Spiral"},{id:11,label:"Lens: ✧ 12-Facet Prism"},{id:13,label:"Lens: ◈ Diamond Split-Prism"},{id:14,label:"Lens: 🫧 Mercury Mirror-Ball"}],Bi=[{id:"impasto_reverie",category:"psychedelic",label:"2 · Impasto Reverie",swatch:["#e0944c","#5878a8"],shortDesc:"Living wet oil painting in 3D: directional Kuwahara brushstrokes, impasto glaze ridges & painterly distance melt."},{id:"lucid_palimpsest",category:"psychedelic",label:"4 · Lucid Palimpsest",swatch:["#d98850","#589ce0"],shortDesc:"Tarkovsky double-exposure depth-strata parallax ghosts, breathing tilt-shift bokeh & long motion light ribbons."},{id:"velvet_phosphene",category:"psychedelic",label:"5 · Velvet Phosphene",swatch:["#e04ca8","#68c8ff"],shortDesc:"Closed-eye bioluminescent phosphene ribbons & 3D world-space nebular mist evolving with Warmth H%."},{id:"shimmer_refraction",category:"psychedelic",label:"6 · Shimmer Refraction",swatch:["#6eead4","#e8a2ff"],shortDesc:"Annihilation-inspired living prism: breathing depth-warped air, soap-film edge iridescence & curved peripheral crystal echoes."},{id:"abyssal_stargate",category:"psychedelic",label:"8 · Abyssal Stargate",swatch:["#5b34e0","#38d8f0"],shortDesc:"Relativistic gravitational dream-lens pulling horizons into concentric mandala mist & long iridescent koi light-ribbons."},{id:"melting_solarium",category:"psychedelic",label:"9 · Melting Solarium",swatch:["#f05a32","#28d4c8"],shortDesc:"1960s liquid mineral-oil projection in 3D: swirling advection currents, orchid-vermilion-turquoise glaze & sunlit meniscus rings."},{id:"bioluminescent_sumie",category:"psychedelic",label:"10 · Bioluminescent Sumi-e",swatch:["#20e2c8","#f26a92"],shortDesc:"Wet Japanese ink-wash bleeding across mulberry rice paper with glowing deep-sea cyan-coral silhouette fire & abyssal spores."},{id:"aerochrome_kirlian",category:"psychedelic",label:"12 · Aerochrome Kirlian",swatch:["#f02e56","#4ce2f0"],shortDesc:"Kodak Aerochrome crimson-rose infrared film stock radiating electric cyan-gold Kirlian corona halos off 3D silhouettes."},{id:"copperplate_etching",category:"psychedelic",label:"17 · Copperplate Etching",swatch:["#d8c49e","#382418"],shortDesc:"17th-century Hevelius star atlas & Piranesi burin cross-hatching on antique vellum illuminated with delicate gilt celestial highlights."},{id:"turner_stormlight",category:"psychedelic",label:"18 · Turner Storm-Light",swatch:["#f4a842","#3a4c78"],shortDesc:"J.M.W. Turner incandescent romantic seascape glaze: diagonal painterly brushwork, crepuscular sky shafts & molten gold sea light."},{id:"batik_silk",category:"psychedelic",label:"19 · Psychedelic Batik Silk",swatch:["#f6a828","#c83496"],shortDesc:"Hand-dyed Art-Nouveau hot-wax tjanting crackle veins isolating glowing saffron, indigo, orchid & peacock-turquoise silk dyes."},{id:"thermal_aurora",category:"psychedelic",label:"20 · Velvet Thermal Aurora",swatch:["#3448f0","#ff6438"],shortDesc:"James Turrell × Olafur Eliasson radiant spectral heat-bloom mapping 3D depth & luminance into velvety glowing isotherm contours."},{id:"chagall_gouache",category:"psychedelic",label:"21 · Chagall Velvet Gouache",swatch:["#2954d6","#e8a246"],shortDesc:"Marc Chagall nocturnal lapis, plum & buttercup-ochre opaque gouache brushstrokes on cold-press cotton-rag paper with moonlit chalk haloes."},{id:"prismatic_soapfilm",category:"psychedelic",label:"22 · Prismatic Soap-Film",swatch:["#d438b8","#22d99b"],shortDesc:"Physical thin-film optical interference: jewel-like black-opal & peacock-feather iridescence drifting organically across obsidian shadows."},{id:"crystalline_borealis",category:"psychedelic",label:"24 · Crystalline Borealis",swatch:["#22e0a8","#8c54f0"],shortDesc:"Refractive diamond-quartz edge facets & 22° ice haloes bathed in flowing emerald, cyan & amethyst Northern Lights curtains."},{id:"arrival_ink_wash",category:"psychedelic",label:"31 · Arrival Ink-Mist Wash",swatch:["#c9bca8","#485a72"],shortDesc:"Monochrome calligraphic sumi-e mist & alpine fog contours edged in delicate warm gold or cryo-silver light."},{id:"bismuth_iridescent_prism",category:"psychedelic",label:"37 · Bismuth Hopper Iridescence",swatch:["#34e2b8","#e668c8"],shortDesc:"Physical Snell thin-film oxide iridescence growing in square metallic rainbow terraces across distant columns & water crests."},{id:"astral_gold_leaf_wash",category:"psychedelic",label:"38 · Sumi-e Gold-Leaf Wash",swatch:["#f2a82e","#1a3878"],shortDesc:"Midnight indigo sumi-e ink-wash skylines inlaid with shimmering 24k gold-leaf silhouette rims and drifting loose gold-leaf flakes."},{id:"hyper_chromatic_aurora",category:"psychedelic",label:"39 · Chromatic Liquid Aurora",swatch:["#3ef2c0","#e642b8"],shortDesc:"Psychedelic flowing teal, magenta, violet & molten-gold liquid aurora curtains draped across the sky & mirrored in dark water."}];function Zs(t,e=!1){const a=[];e&&a.push({key:"0",badge:"0",name:"Original · 2D Twilight Cloud",origin:"original",summary:"Current 2D interactive dream cloud with floating room cards."});const s=[["a","A",`Last Meridian (${t})`,"elevated","Minimalist brass meridian compass & calm dark mirror water facing the eclipse."],["c","C",`Astral Glass Observatory (${t})`,"hybrid","Translucent glass colonnade, etched star arcs & deep twilight sky reflections."],["d","D",`Drowned Cathedral (${t})`,"elevated","Flooded gothic stone ribs rising out of obsidian mirror water toward the sanctuary."],["i","I",`Solaris Torii Atoll (${t})`,"hybrid","Lacquered obsidian-gold Torii gates encircling a serene Tarkovsky mirror sea."],["k","K",`Bioluminescent Mycelium Forest (${t})`,"hybrid","Glowing Miyazaki umbrella mushroom canopies & drifting luminescent spores over still water."],["l","L",`Escher Sky Aqueducts (${t})`,"hybrid","Gravity-defying Escher stone staircases & suspended sky arches over mirror pools."],["n","N",`Floating Cloud-Step Temple (${t})`,"hybrid","Sunlit rose-gold cumulus cloud banks, floating stone steps & rotating optical prisms."],["o","O",`Coral-Glass Biolum Reef (${t})`,"hybrid","Blown-glass bioluminescent coral fans & rising pearl bubbles beneath Snell’s ocean window."],["q","Q",`Amber Sakura Observatory (${t})`,"hybrid","Gnarled dusk sakura boughs, falling petals & suspended brass astrolabe rings."],["t","T",`Three-Sun Syzygy Plain (${t})`,"elevated","Three orbiting suns reflecting across endless salt-flat water & swinging obsidian pendulums."],["u","U",`Sky-Circuit Lattice (${t})`,"elevated","Translucent orbital geodesic lattice ribs arching overhead above mirror water."],["w","W",`Wind-Organ Basalt Cathedral (${t})`,"elevated","Monumental sloped basalt wind-organ colonnades & amber desert light shafts."],["x","X",`2D-Foil Horizon (${t})`,"elevated","Dimensional horizon collapse folding distant monoliths into luminous planar strata."],["y","Y",`Alpine Acoustic Monolith Fog (${t})`,"elevated","Matte-obsidian acoustic monoliths suspended in drifting alpine mountain mist."],["z","Z",`Relativistic Tidal Pier (${t})`,"elevated","Frozen crystalline tidal wave cresting beneath a colossal dual-arch black hole horizon."],["ab","AB",`Prismatic Shimmer Glade (${t})`,"elevated","Irridescent soap-film crystal reeds & breathing refracted light glade over dark water."],["ah","AH",`Iridescent Bismuth Sanctum (${t})`,"elevated","Stepped metallic hopper-crystal bismuth terraces glowing in thin-film rainbow iridescence."]];for(const[o,i,r,n,d]of s)a.push({key:o,badge:i,name:r,origin:n,summary:d});return a}Zs("Open Hub",!0),Zs("Kitchen Walk"),Zs("Mirror Nave"),Zs("Threshold Ascent");const ca=[{id:"sleep_dive",badge:"01 · IRIS",label:"Sleep Dive (Sky Optics → 3D Dream Hub)",shortDesc:"Zeiss golden-indigo optical aperture seals sky optics and dilates into active 3D dream.",durationMs:3400},{id:"memory_crossing",badge:"02 · CAUSTIC",label:"Memory Crossing (3D Dream → Wiped-Impasto)",shortDesc:"Golden water-ripple caustics dissolve 3D dream into wiped-impasto portrait.",durationMs:3600}],Ha="i1419-trans-lab-css",gs=Math.PI*2,da=t=>t<0?0:t>1?1:t,ri=t=>{const e=da(t);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2},wn=[".vs-trans-canvas{position:fixed;inset:0;width:100vw;height:100vh;z-index:9050;pointer-events:none}.vs-trans-caption[hidden],.vs-trans-panel[hidden],.vs-trans-canvas[hidden]{display:none!important}",".vs-trans-panel{position:fixed;top:50px;left:50%;transform:translateX(-50%);z-index:9100;width:min(620px,calc(100vw - 24px));background:rgba(7,12,22,.92);backdrop-filter:blur(16px);border:1px solid rgba(239,189,124,.44);border-radius:10px;box-shadow:0 18px 50px rgba(0,0,0,.72),inset 0 1px 0 rgba(255,232,190,.12);color:#f3eadc;font-family:-apple-system,BlinkMacSystemFont,Inter,sans-serif;overflow:hidden}",".vs-trans-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid rgba(239,189,124,.18);font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.1em;color:#efbd7c;text-transform:uppercase}.vs-trans-list{display:flex;flex-direction:column;gap:6px;padding:10px}",".vs-trans-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 11px;border-radius:7px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);transition:border-color .16s,background .16s}.vs-trans-row:hover,.vs-trans-row.is-active{border-color:rgba(239,189,124,.45);background:rgba(239,189,124,.07)}",".vs-trans-info{min-width:0;flex:1}.vs-trans-title{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:#f7f0e4}.vs-trans-badge{padding:2px 6px;border-radius:4px;background:rgba(239,189,124,.14);border:1px solid rgba(239,189,124,.32);color:#efbd7c;font:600 9.5px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;white-space:nowrap}",".vs-trans-desc{margin:3px 0 0;font-size:11.5px;line-height:1.35;color:rgba(232,223,210,.72);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vs-trans-acts{display:flex;align-items:center;gap:6px;flex-shrink:0}",".vs-trans-btn{appearance:none;border:1px solid rgba(239,189,124,.34);background:rgba(239,189,124,.1);color:#f6e8d0;border-radius:5px;padding:5px 9px;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;cursor:pointer;white-space:nowrap;transition:background .14s,border-color .14s}.vs-trans-btn:hover{background:rgba(239,189,124,.22);border-color:rgba(239,189,124,.7)}.vs-trans-btn.is-ghost{border-color:rgba(255,255,255,.16);background:rgba(255,255,255,.04);color:#d7d0c4}.vs-trans-btn.is-ghost:hover{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.35)}",".vs-trans-caption{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);z-index:9150;display:flex;align-items:center;gap:10px;padding:7px 10px 9px 14px;border-radius:999px;background:rgba(7,12,22,.9);backdrop-filter:blur(14px);border:1px solid rgba(239,189,124,.44);box-shadow:0 12px 34px rgba(0,0,0,.68);color:#f4eadb;font:600 11px/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.07em;overflow:hidden}.vs-trans-dot{width:7px;height:7px;border-radius:50%;background:#efbd7c;box-shadow:0 0 10px rgba(239,189,124,.85);flex-shrink:0}.vs-trans-bar{position:absolute;left:0;bottom:0;height:2px;background:linear-gradient(90deg,rgba(128,176,245,.8),#efbd7c);width:0}"].join("");class kn{constructor(e,a){if(this.host=e,this.cb=a,!document.getElementById(Ha)){const o=document.createElement("style");o.id=Ha,o.textContent=wn,document.head.appendChild(o)}this.canvas=document.createElement("canvas"),this.canvas.className="vs-trans-canvas",this.canvas.hidden=!0,this.ctx=this.canvas.getContext("2d"),this.panel=document.createElement("section"),this.panel.className="vs-trans-panel",this.panel.hidden=!0,this.panel.setAttribute("aria-label","Cinematic Transition Seam Previewer"),this.panel.innerHTML='<div class="vs-trans-head"><span>✦ Cinematic Transition Seams</span><button type="button" class="vs-trans-btn is-ghost" data-close>✕</button></div><div class="vs-trans-list"></div>',this.panel.querySelector("[data-close]").onclick=()=>this.closeMenu();const s=this.panel.querySelector(".vs-trans-list");for(const o of ca){const i=document.createElement("div");i.className="vs-trans-row",i.innerHTML=`<div class="vs-trans-info"><div class="vs-trans-title"><span class="vs-trans-badge">${o.badge}</span><span>${o.label}</span></div><p class="vs-trans-desc">${o.shortDesc}</p></div><div class="vs-trans-acts"><button type="button" class="vs-trans-btn" data-play>▶ Play</button><button type="button" class="vs-trans-btn is-ghost" data-fb>📝 Feedback</button></div>`,i.querySelector("[data-play]").onclick=()=>this.play(o.id),i.querySelector("[data-fb]").onclick=()=>this.cb.onLogFeedback?.(o.label,`${o.badge} (${(o.durationMs/1e3).toFixed(1)}s) — ${o.shortDesc}`),this.rowEls.set(o.id,i),s.appendChild(i)}this.caption=document.createElement("div"),this.caption.className="vs-trans-caption",this.caption.hidden=!0,this.caption.innerHTML='<span class="vs-trans-dot"></span><span data-label></span><button type="button" class="vs-trans-btn" data-replay>↻ Replay</button><button type="button" class="vs-trans-btn is-ghost" data-stop>✕ Stop</button><i class="vs-trans-bar" data-bar></i>',this.captionText=this.caption.querySelector("[data-label]"),this.progressBar=this.caption.querySelector("[data-bar]"),this.caption.querySelector("[data-replay]").onclick=()=>{this.lastId&&this.play(this.lastId)},this.caption.querySelector("[data-stop]").onclick=()=>this.stop(),this.host.append(this.canvas,this.panel,this.caption),window.addEventListener("resize",this.onResize),window.addEventListener("keydown",this.onKeyDown),this.resizeCanvas()}canvas;ctx;panel;caption;captionText;progressBar;rowEls=new Map;activeId=null;lastId=null;startMs=0;rafId=0;hideTimer=0;stepMask=0;reducedMotion=!1;disposed=!1;vw=1;vh=1;onResize=()=>this.resizeCanvas();onKeyDown=e=>{e.key==="Escape"&&(this.activeId?this.stop():this.panel.hidden||this.closeMenu())};openMenu(){this.disposed||(this.panel.hidden=!1)}closeMenu(){this.disposed||(this.panel.hidden=!0)}toggleMenu(){this.disposed||(this.panel.hidden=!this.panel.hidden)}isMenuOpen(){return!this.disposed&&!this.panel.hidden}isPlaying(){return!this.disposed&&this.activeId!==null}play(e){if(!(this.disposed||!ca.some(a=>a.id===e))){this.cancelTimers(),this.panel.hidden=!0,this.activeId=e,this.lastId=e,this.stepMask=0,this.reducedMotion=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1;for(const[a,s]of this.rowEls)s.classList.toggle("is-active",a===e);this.resizeCanvas(),this.canvas.hidden=!1,this.caption.hidden=!1,this.startMs=performance.now(),e==="sleep_dive"?this.cb.switchStage("sky_optics",{autoGlide:!1}):this.cb.switchStage("dream_hub",{autoGlide:!0,triggerPulse:!0}),this.cb.onStateChange?.(e),this.tick(this.startMs)}}stop(){if(this.disposed)return;this.cancelTimers();const e=this.activeId!==null;this.activeId=null;for(const a of this.rowEls.values())a.classList.remove("is-active");this.ctx?.clearRect(0,0,this.vw,this.vh),this.canvas.hidden=!0,this.caption.hidden=!0,e&&this.cb.onStateChange?.(null)}dispose(){this.disposed||(this.stop(),this.disposed=!0,window.removeEventListener("resize",this.onResize),window.removeEventListener("keydown",this.onKeyDown),this.canvas.remove(),this.panel.remove(),this.caption.remove(),document.querySelector(".vs-trans-panel")||document.getElementById(Ha)?.remove())}cancelTimers(){this.rafId&&(cancelAnimationFrame(this.rafId),this.rafId=0),this.hideTimer&&(window.clearTimeout(this.hideTimer),this.hideTimer=0)}resize(){this.disposed||this.resizeCanvas()}resizeCanvas(){const e=Math.min(window.devicePixelRatio||1,2);this.vw=Math.max(1,this.host.clientWidth||window.innerWidth),this.vh=Math.max(1,this.host.clientHeight||window.innerHeight),this.canvas.width=Math.round(this.vw*e),this.canvas.height=Math.round(this.vh*e),this.ctx?.setTransform(e,0,0,e,0,0)}once(e,a){this.stepMask&e||(this.stepMask|=e,a())}tick(e){const a=this.activeId;if(!a||this.disposed)return;const s=ca.find(i=>i.id===a),o=da((e-this.startMs)/s.durationMs);if(this.progressBar.style.width=`${(o*100).toFixed(1)}%`,this.updateMilestones(a,o),this.renderFrame(a,o),o>=1){this.rafId=0,this.activeId=null;for(const i of this.rowEls.values())i.classList.remove("is-active");this.ctx?.clearRect(0,0,this.vw,this.vh),this.canvas.hidden=!0,this.captionText.textContent=`COMPLETE · ${s.label.toUpperCase()}`,this.cb.onStateChange?.(null),this.hideTimer=window.setTimeout(()=>{this.caption.hidden=!0,this.hideTimer=0},2800);return}this.rafId=requestAnimationFrame(i=>this.tick(i))}updateMilestones(e,a){e==="sleep_dive"?(this.captionText.textContent=a<.48?"TRANSITION · SKY OPTICS → ZEISS IRIS SEAL":"TRANSITION · SKY OPTICS → 3D DREAM HUB",a>=.48&&this.once(1,()=>this.cb.switchStage("dream_hub",{autoGlide:!0,triggerPulse:!0}))):(this.captionText.textContent=a<.48?"TRANSITION · 3D DREAM → GOLDEN CAUSTIC RIPPLE":"TRANSITION · 3D DREAM → WIPED-IMPASTO PORTRAIT",a>=.48&&this.once(1,()=>this.cb.switchStage("dialogue_dream")))}renderFrame(e,a){const s=this.ctx;if(!s)return;const o=this.vw,i=this.vh,r=o*.5,n=i*.5,d=Math.hypot(r,n)*1.14;if(s.clearRect(0,0,o,i),this.reducedMotion){const l=Math.sin(a*Math.PI);s.fillStyle=e==="memory_crossing"?`rgba(186,136,72,${(l*.94).toFixed(3)})`:`rgba(8,12,24,${(l*.98).toFixed(3)})`,s.fillRect(0,0,o,i);return}if(e==="sleep_dive"){const l=a<.45?1-ri(a/.45):a<.54?0:ri((a-.54)/.46),c=Math.max(.5,l*d),h=s.createRadialGradient(r,n,c*.85,r,n,Math.max(c+160,d));h.addColorStop(0,"rgba(18,26,52,0.96)"),h.addColorStop(.5,"rgba(8,11,24,0.985)"),h.addColorStop(1,"#04060d"),s.fillStyle=h,s.beginPath(),s.rect(0,0,o,i),s.arc(r,n,c,0,gs),s.fill("evenodd");const p=.25+.65*Math.sin(a*Math.PI);s.strokeStyle=`rgba(96,138,236,${(p*.55).toFixed(3)})`,s.lineWidth=6,s.beginPath(),s.arc(r,n,c+3,0,gs),s.stroke(),s.strokeStyle=`rgba(240,192,122,${p.toFixed(3)})`,s.lineWidth=2,s.beginPath(),s.arc(r,n,c,0,gs),s.stroke(),s.save(),s.translate(r,n),s.rotate(a*.9),s.strokeStyle=`rgba(239,189,124,${(p*.5*da(c/28)).toFixed(3)})`,s.lineWidth=1;for(let u=0;u<24;u++){const m=u/24*gs,f=u%3===0?18:11;s.beginPath(),s.moveTo(Math.cos(m)*(c+5),Math.sin(m)*(c+5)),s.lineTo(Math.cos(m)*(c+f),Math.sin(m)*(c+f)),s.stroke()}s.restore()}else{const l=Math.pow(Math.sin(a*Math.PI),.72),c=s.createRadialGradient(r,n,10,r,n,d);c.addColorStop(0,`rgba(248,205,134,${(l*.94).toFixed(3)})`),c.addColorStop(.55,`rgba(148,94,40,${(l*.95).toFixed(3)})`),c.addColorStop(1,`rgba(16,11,8,${(l*.97).toFixed(3)})`),s.fillStyle=c,s.fillRect(0,0,o,i),s.save(),s.globalCompositeOperation="lighter";for(let h=0;h<7;h++){const p=a*1.48-h*.11;if(p<=0||p>=1.15)continue;const u=p*d*.96,m=Math.sin(da(p/1.15)*Math.PI)*.52;s.beginPath();for(let f=0;f<=48;f++){const v=f/48*gs,g=Math.sin(v*6+a*5+h)*7+Math.cos(v*11-a*3.5)*3.5,y=r+Math.cos(v)*(u+g),b=n+Math.sin(v)*(u+g);f===0?s.moveTo(y,b):s.lineTo(y,b)}s.strokeStyle=`rgba(255,224,158,${m.toFixed(3)})`,s.lineWidth=1.6+(1-p)*2.5,s.stroke()}s.restore()}}}const Wi=[{id:"original",label:"Original Game (No 3D Overlay)"},{id:"glass_nebula_eye",label:"Zeiss Optical Nebula Eye"},{id:"gargantua_tidal",label:"Relativistic Dual-Arch Horizon"}],Hi=[{id:"original_2d",label:"0 · Applied · Floating Cloud-Step Temple (Live 3D)"},{id:"brutalist_desert_cathedral",label:"3D · Wind-Organ Basalt Cathedral"},{id:"trisol_syzygy_plain",label:"3D · Three-Sun Syzygy Plain"},{id:"two_d_foil_horizon",label:"3D · 2D-Foil Horizon"},{id:"sophon_sky_lattice",label:"3D · Sky-Circuit Lattice"},{id:"acoustic_monolith_fog",label:"3D · Alpine Acoustic Monolith Fog"},{id:"gargantua_tidal_pier",label:"3D · Relativistic Tidal Pier"},{id:"bismuth_eclipse_sanctum",label:"3D · Iridescent Bismuth Sanctum"},{id:"prismatic_shimmer_glade",label:"3D · Prismatic Shimmer Glade"},{id:"astral_glass",label:"3D · Astral Glass Observatory"},{id:"drowned_cathedral",label:"3D · Drowned Cathedral"},{id:"solaris_mirror_atoll",label:"3D · Solaris Torii Atoll"},{id:"mycelium_star_forest",label:"3D · Bioluminescent Mycelium Forest"},{id:"sunken_aqueduct_escher",label:"3D · Escher Sky Aqueducts"},{id:"floating_cloud_temple",label:"3D · Floating Cloud-Step Temple"},{id:"coral_glass_reef",label:"3D · Coral-Glass Biolum Reef"},{id:"amber_sakura_observatory",label:"3D · Amber Sakura Observatory"},{id:"last_meridian",label:"3D · Last Meridian"}],Jt={overseer_briefing:[{id:"none",label:"Original (No Extra Overlay)"},{id:"overseer_zeiss_glass",label:"Zeiss Glass Calipers"},{id:"overseer_orrery_rings",label:"Ephemeris Orrery Rings"}],sky_optics:[{id:"none",label:"Applied · Liquid Glass + Travelling Caustic"},{id:"sky_eclipse",label:"A · Eclipse Current (S2–6)"},{id:"sky_veil",label:"B · Aurora Curtains (S2–6)"},{id:"sky_fossil",label:"C · Tidal Contours (S2–6)"},{id:"sky_needles",label:"D · Needle Constellations (S2–6)"}],dream_dialogue:[{id:"none",label:"Original Wiped Portrait"},{id:"dream_motes_whisper",label:"Whisper Steam & Dust Motes"},{id:"dream_motes_warm",label:"Warm Candle Motes"},{id:"dream_motes_halo",label:"Living Watercolor Aura"}],hibernation:[{id:"none",label:"Original Cryo Screen"},{id:"instrument_quantum_interferometer",label:"Michelson Cryo-Interferometer"}]},Gi=[{id:"original",label:"Original (No Extra Transition)"},...ca.map(t=>({id:t.id,label:t.label}))],Sn={phantom_spouse:"Former Partner",phantom_younger_self:"Younger Self",phantom_parent:"Elder Parent",phantom_upload_witness:"Intake Assistant",phantom_afternoon_stranger:"Afternoon Stranger",phantom_rival:"Academic Rival",phantom_skeptic:"Old Skeptic",phantom_technician:"Lab Technician",phantom_waiting_room:"Clinic Acquaintance"},Mn={anim_transfer:"Archive Transfer",anim_epochs:"Deep Time",anim_shell:"Survey Baseline",anim_blind_clock:"Caretaker Boundary",anim_aperture:"Opening the Aperture"},Pn={intro_sibling_first_call:"Sibling · First Call",intro_sibling_second_call:"Sibling · Second Call",sibling_comms_hub:"Sibling Comms Hub",shift2_wake:"Sibling · S2 Waking Call"},_n={ending_sweet_spot:"Ending · Warm Sweet Spot",ending_cold_complete:"Ending · Cold Complete",ending_whole_incomplete:"Ending · Whole Incomplete"};function ys(t,e){const a=Math.round(e.humanity),s=(n,d,l)=>({id:n,key:l?`${n}_${l}`:n,label:d,activeMinigameId:n==="minigame"?l??null:null,warmthPct:a}),o=n=>{const d=t.querySelector(n);return d&&!d.hidden&&!d.closest(".hidden")?d:null};if(o(".hibernation-interlude"))return s("hibernation","Cryo Sleep");if(o("#signal-composer-overlay"))return s("ending","Signal Composer","signal_composer");if(o("#endgame-cinema-overlay")){const n=e.endingId??"ending_sweet_spot";return s("ending",n==="ending_cold_complete"?"Cinema · Cold Complete":"Cinema · Warm Sweet Spot",`cinema_${n}`)}if(e.mode==="ending"||o("#ending-overlay")){const n=e.endingId??null,d=n&&_n[n]||"Ending";return s("ending",d,n)}if(e.mode==="boot")switch(t.querySelector("#boot-screen")?.dataset.bootVisual){case"title":return s("title","Title Screen");case"prologue_assistant":return s("intake","Intake Assistant");case"prologue_handoff":return s("overseer_handoff","Transfer Standby");case"prologue_wakeup":{const n=t.querySelector("[data-wakeup-phase]")?.dataset.wakeupPhase??"anim_transfer",d=Mn[n];return{...s("overseer_briefing",d?"Overseer · "+d:"Overseer Briefing",d?n:null),briefingPhase:n}}default:return s("opening","Opening")}if(o("#overseer-panel"))return s("overseer_audit","Overseer Audit");if(e.mode==="waking_3d"){const n=o("#minigame-overlay");if(n){const l=n.dataset.minigameId,c=n.querySelector("#mg-instrument-title")?.textContent?.trim()||$s.find(h=>h.id===l)?.title;return s("minigame",c||"Instrument",l)}if(o("#future-panel"))return s("sibling_comms","Future Humanity Echo","future_echo");const d=o("#comms-panel");if(d){const l=d.dataset.ltCommsKnot;return l?s("sibling_comms",Pn[l]??"Sibling Comms",l):s("sibling_comms","Sibling Comms")}return s("sky_optics","Sky Optics")}if(t.querySelector("#dream-layer")?.getAttribute("data-dream-submode")==="cloud")return s("dream_hub","Dream Rooms");const i=e.activeDreamPersonaId,r=i?Sn[i]??Lr[i]?.displayName:null;return s("dream_dialogue",r?`Dream Portrait · ${r}`:"Dream Portrait",i)}const ts={anim_handoff_static:[{id:"original",label:"0 · Original",hides2dCanvas:!1,screenBlend:!1,desc:"Original transfer standby."}],anim_transfer:[{id:"original",label:"0 · Applied · Tight Braided Harmonics",hides2dCanvas:!1,screenBlend:!1,desc:"Applied to game at 25% opacity and 2.0× speed. Add a note below if you want tweaks."}],anim_epochs:[{id:"original",label:"0 · Applied · 1,417-Dot Matrix (Smooth)",hides2dCanvas:!1,screenBlend:!1,desc:"Applied to game with smooth deceleration, continuous dot cool-down, and zero-click settle."},{id:"epochs_matrix_breath",label:"Proposal A · Smooth Matrix + Slow Radial Breath",hides2dCanvas:!0,screenBlend:!1,desc:"Same smooth zero-click 1,417-dot cascade plus a gentle outward shimmer wave after settling."}],anim_shell:[{id:"original",label:"0 · Applied · Slow-Spinning Constellation Reveal",hides2dCanvas:!1,screenBlend:!1,desc:"Applied to game with sphere-aligned probes, no vertical circle, and slower rotation."}],anim_blind_clock:[{id:"original",label:"0 · Original",hides2dCanvas:!1,screenBlend:!1,desc:"Split 2D boundary with a continuous luminous aperture rim."}],anim_aperture:[{id:"original",label:"0 · Applied · Feathered Iris + Luminous Lock",hides2dCanvas:!1,screenBlend:!1,desc:"Applied to game with softer outer fade and 1.2× lock-arc motion."}]};function _a(t){return!t||!(t in ts)?ts.anim_transfer:ts[t]}function Ni(t,e){const s=_a(e).find(o=>o.id===t);if(s)return s;for(const o of Object.values(ts)){const i=o.find(r=>r.id===t);if(i)return i}return ts.anim_transfer[0]}function In(t){return Ni(t).hides2dCanvas}function Cn(t){return Ni(t).screenBlend}const Ui=[{id:"none",label:"0 · Original (No Extra Overlay)",desc:"Unmodified Sibling Comms view."},{id:"sibling_ribbon_anchored",label:"Proposal A · Anchored Orbital Relay Ribbon",desc:"Gently zooms the open sky into a rotating 3D Probe 1420 gimbal, flexing a 3-strand 14-min quantum ribbon dynamically into the live comms header rim."},{id:"sibling_ribbon_twin_orbit",label:"Proposal B · Deep-Zoom Twin Probe Tether",desc:"Deeper sky zoom framing both rotating Probe 1420 and Probe 1419 linked by an adaptive braided tether plus a fine bus into the live relay panel."},{id:"sibling_ribbon_carrier",label:"Proposal C · Precision Optical Carrier Lock",desc:"Minimalist Zeiss-etched rotating 1420 reticle with a razor-fine single-core phase-locked carrier wave and 14-minute tick beads docked to comms."}],nt=Math.PI*2,ni="ui-monospace, SFMono-Regular, Menlo, monospace";function Ga(t,e){const a=Math.cos(e),s=Math.sin(e);return{x:t.x*a+t.z*s,y:t.y,z:-t.x*s+t.z*a}}function Na(t,e){const a=Math.cos(e),s=Math.sin(e);return{x:t.x,y:t.y*a-t.z*s,z:t.y*s+t.z*a}}function Ua(t,e){const a=Math.cos(e),s=Math.sin(e);return{x:t.x*a-t.y*s,y:t.x*s+t.y*a,z:t.z}}function Va(t,e,a,s=240){const o=s/Math.max(40,s-t.z);return{x:e+t.x*o,y:a+t.y*o,scale:o}}function Ks(t,e,a){return[t[0]+(e[0]-t[0])*a,t[1]+(e[1]-t[1])*a,t[2]+(e[2]-t[2])*a]}function be(t,e){return`rgba(${Math.round(t[0])}, ${Math.round(t[1])}, ${Math.round(t[2])}, ${e.toFixed(3)})`}class Tn{constructor(e,a){this.host=e,this.appRoot=a,this.canvas=document.createElement("canvas"),Object.assign(this.canvas.style,{width:"100%",height:"100%",display:"block",pointerEvents:"none"}),this.host.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.resize(),window.addEventListener("resize",this.onResizeBound)}canvas;ctx;proposal="none";warmth01=.84;speed=1;opacity=1;elapsed=0;lastMs=0;rafId=0;disposed=!1;lastEntryCount=-1;pulseStart=-10;currentZoom=1;width=0;height=0;onResizeBound=()=>this.resize();resize(){const e=this.host.getBoundingClientRect(),a=Math.max(1,Math.round(e.width||window.innerWidth)),s=Math.max(1,Math.round(e.height||window.innerHeight)),o=Math.min(window.devicePixelRatio||1,2);this.width=a,this.height=s,this.canvas.width=Math.round(a*o),this.canvas.height=Math.round(s*o),this.ctx.setTransform(o,0,0,o,0,0)}setProposal(e){if(this.proposal!==e){if(this.proposal=e,e==="none"){this.stopLoop(),this.resetOpticsZoom(),this.ctx.clearRect(0,0,this.width,this.height);return}this.resize(),this.lastEntryCount=this.countCommsEntries(),this.startLoop()}}setWarmth(e){this.warmth01=Math.max(0,Math.min(1,e/100))}setSpeed(e){this.speed=Math.max(.2,Math.min(2,e))}setOpacity(e){this.opacity=Math.max(0,Math.min(1,e))}countCommsEntries(){return this.appRoot.querySelectorAll("#comms-scroll .dialogue-entry").length}targetZoom(){return this.proposal==="sibling_ribbon_twin_orbit"?1.24:this.proposal==="sibling_ribbon_anchored"?1.18:this.proposal==="sibling_ribbon_carrier"?1.15:1}applyOpticsZoom(e,a){const s=this.appRoot.querySelector("#optics-mount");if(!s)return;const o=this.targetZoom();this.currentZoom+=(o-this.currentZoom)*.08,this.currentZoom>1.002&&(s.dataset.ltSiblingZoom="1",s.style.transformOrigin=`${e.toFixed(1)}px ${a.toFixed(1)}px`,s.style.transform=`scale(${this.currentZoom.toFixed(4)})`)}resetOpticsZoom(){this.currentZoom=1;const e=this.appRoot.querySelector("#optics-mount");e&&(delete e.dataset.ltSiblingZoom,e.style.transform="",e.style.transformOrigin="")}startLoop(){if(this.rafId)return;this.lastMs=performance.now();const e=a=>{if(this.disposed||this.proposal==="none"){this.rafId=0;return}const s=Math.min(.25,Math.max(.001,(a-this.lastMs)/1e3));this.lastMs=a,this.elapsed+=s*this.speed,this.renderFrame(),this.rafId=window.requestAnimationFrame(e)};this.rafId=window.requestAnimationFrame(e)}stopLoop(){this.rafId&&(window.cancelAnimationFrame(this.rafId),this.rafId=0)}drawRing3D(e,a,s,o,i,r,n,d,l,c){e.save(),e.strokeStyle=d,e.lineWidth=l,c&&e.setLineDash(c),e.beginPath();const h=64;for(let p=0;p<=h;p++){const u=p/h*nt;let m={x:Math.cos(u)*o,y:Math.sin(u)*o,z:0};m=Na(m,i),m=Ga(m,r),m=Ua(m,n);const f=Va(m,a,s,280);p===0?e.moveTo(f.x,f.y):e.lineTo(f.x,f.y)}e.stroke(),e.restore()}drawRotatingProbe(e,a,s,o,i,r,n,d){const l=e.createRadialGradient(a,s,0,a,s,o*2.15);l.addColorStop(0,be(r,.34)),l.addColorStop(.45,be(n,.14)),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(a,s,o*2.15,0,nt),e.fill(),this.drawRing3D(e,a,s,o*1.16,.92+Math.sin(i*.35)*.2,i*.52,.24,be(r,d?.45:.66),d?1:1.35),this.drawRing3D(e,a,s,o*.86,.48+Math.cos(i*.41)*.24,-i*.72,i*.16,be(n,d?.38:.54),1,[6,7]),d||this.drawRing3D(e,a,s,o*.58,1.18,i*.92,-.5,be(r,.5),1),e.fillStyle=be(r,.8);for(let u=0;u<8;u++){const m=u/8*nt;let f={x:Math.cos(m)*o*1.16,y:Math.sin(m)*o*1.16,z:0};f=Ua(Ga(Na(f,.92+Math.sin(i*.35)*.2),i*.52),.24);const v=Va(f,a,s,280);e.beginPath(),e.arc(v.x,v.y,u%2===0?2.1:1.3,0,nt),e.fill()}const c=Ua(Ga(Na({x:o*1.05,y:0,z:0},.35+Math.sin(i*.48)*.22),i*.68),.15),h=Va(c,a,s,280);e.strokeStyle=be(r,.56),e.lineWidth=1.1,e.beginPath(),e.moveTo(a,s),e.lineTo(h.x,h.y),e.stroke();const p=e.createRadialGradient(a,s,0,a,s,12);return p.addColorStop(0,"rgba(244, 255, 250, 0.96)"),p.addColorStop(.5,be(r,.6)),p.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=p,e.beginPath(),e.arc(a,s,12,0,nt),e.fill(),e.fillStyle="rgba(240, 255, 248, 0.92)",e.beginPath(),e.arc(h.x,h.y,d?2.4:3.2,0,nt),e.fill(),{portX:h.x,portY:h.y}}drawAdaptiveRibbon(e,a,s,o,i,r,n,d,l,c){const h=o-a,p=i-s,u=Math.max(20,Math.hypot(h,p)),m=-p/u,f=h/u,v=72,g=(w,S)=>{const P=Math.sin(w*Math.PI)*c;return{x:a+h*w+m*(P+S),y:s+p*w+f*(P+S)}},y=e.createLinearGradient(a,s,o,i);y.addColorStop(0,be(n,.8)),y.addColorStop(.5,be(Ks(n,d,.5),.58)),y.addColorStop(1,be(d,.86)),e.save(),e.globalCompositeOperation="screen";for(let w=0;w<l;w++){const S=w*1.65,P=l===1||w===1;e.beginPath();for(let z=0;z<=v;z++){const T=z/v,L=Math.sin(T*Math.PI),x=Math.sin(T*15-r*2.8+S)*(P?5.5:12.5)*L,C=g(T,x);z===0?e.moveTo(C.x,C.y):e.lineTo(C.x,C.y)}e.strokeStyle=y,e.lineWidth=P?1.85:.95,e.stroke()}for(let w=2;w<=12;w+=2){const S=w/14,P=g(S,0),z=w===7?7:3.5;e.strokeStyle=be(Ks(n,d,S),w===7?.65:.32),e.lineWidth=1,e.beginPath(),e.moveTo(P.x-m*z,P.y-f*z),e.lineTo(P.x+m*z,P.y+f*z),e.stroke()}const b=r-this.pulseStart;for(const w of[1,-1]){const S=(r*.22+(w<0?.5:0))%1,P=w>0?S:1-S,z=g(P,Math.sin(P*15-r*2.8)*3.5*Math.sin(P*Math.PI)),T=e.createRadialGradient(z.x,z.y,0,z.x,z.y,18);T.addColorStop(0,"rgba(235, 255, 248, 0.92)"),T.addColorStop(.45,be(w>0?n:d,.36)),T.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=T,e.beginPath(),e.arc(z.x,z.y,18,0,nt),e.fill()}if(b>=0&&b<1.6){const w=1-b/1.6,S=g(w,0),P=Math.sin((1-w)*Math.PI),z=e.createRadialGradient(S.x,S.y,0,S.x,S.y,28);z.addColorStop(0,`rgba(255, 250, 232, ${(P*.95).toFixed(3)})`),z.addColorStop(.5,be(d,P*.42)),z.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=z,e.beginPath(),e.arc(S.x,S.y,28,0,nt),e.fill()}e.restore()}drawPanelCoupler(e,a,s,o,i){const r=.72+.28*Math.sin(i*2.1);e.save(),e.strokeStyle=be(o,.78*r),e.lineWidth=1.4,e.beginPath(),e.moveTo(a-10,s),e.lineTo(a+2,s),e.moveTo(a+2,s-16),e.lineTo(a+2,s+16),e.stroke(),e.fillStyle="rgba(232, 255, 246, 0.95)",e.beginPath(),e.arc(a-2,s,3.4,0,nt),e.fill(),e.restore()}renderFrame(){const e=this.width,a=this.height;if(e<10||a<10)return;const s=this.ctx;s.clearRect(0,0,e,a);const o=this.countCommsEntries();this.lastEntryCount>=0&&o>this.lastEntryCount&&(this.pulseStart=this.elapsed),this.lastEntryCount=o;const i=this.host.getBoundingClientRect(),r=this.appRoot.querySelector("#comms-panel:not(.hidden)"),n=r?.getBoundingClientRect(),l=r?.querySelector(".comms-header")?.getBoundingClientRect(),h=document.querySelector("#live-tune-panel:not([hidden])")?.getBoundingClientRect(),p=h&&h.left<e*.35?h.right+28:e*.08,u=n?n.left-24:e*.62,m=Math.max(220,u-p),f=p+m*.44,v=a*.44;this.applyOpticsZoom(f,v);const g=n?n.left-i.left:e*.66,y=l?l.top-i.top+l.height*.5:n?n.top-i.top+32:a*.28,b=this.elapsed,w=[118,228,198],z=Ks([132,206,250],[248,192,118],this.warmth01),T=Ks([112,214,240],w,Math.min(1,.45+this.warmth01*.55));if(s.save(),s.globalAlpha=this.opacity,this.proposal==="sibling_ribbon_twin_orbit"){const L=f+Math.sin(b*.26)*Math.min(34,m*.09),x=v-Math.min(72,a*.095)+Math.cos(b*.22)*14,C=Math.max(p+64,f-Math.min(82,m*.22))+Math.sin(b*.19+1.4)*10,q=v+Math.min(92,a*.125)+Math.cos(b*.24)*8,re=this.drawRotatingProbe(s,L,x,38,b,T,z,!1),Z=this.drawRotatingProbe(s,C,q,26,-b*.72,z,T,!0);this.drawAdaptiveRibbon(s,Z.portX,Z.portY,re.portX,re.portY,b,z,T,3,-36),this.drawAdaptiveRibbon(s,L+30,x-8,g,y,b*.9,T,w,1,-24),this.drawPanelCoupler(s,g,y,w,b),s.font=`600 9.5px ${ni}`,s.textAlign="center",s.shadowColor="rgba(4, 8, 16, 0.92)",s.shadowBlur=8,s.fillStyle=be(T,.92),s.fillText("OTHER ME · 14.0m",L,x-54),s.fillStyle=be(z,.88),s.fillText("LOCAL RELAY",C,q+46)}else{const L=this.proposal==="sibling_ribbon_carrier",x=f+Math.sin(b*.28)*Math.min(28,m*.08),C=v-Math.min(48,a*.06)+Math.cos(b*.22)*16,q=this.drawRotatingProbe(s,x,C,L?42:48,b,T,z,L);this.drawAdaptiveRibbon(s,q.portX,q.portY,g-2,y,b,T,z,L?1:3,L?-14:-22),this.drawPanelCoupler(s,g,y,z,b),s.font=`600 9.5px ${ni}`,s.textAlign="center",s.shadowColor="rgba(4, 8, 16, 0.92)",s.shadowBlur=8,s.fillStyle=be(T,.94),s.fillText(L?"CARRIER · 14.0 LIGHT-MIN":"OTHER ME · 14.0 LIGHT-MIN",x,C-(L?58:66))}s.restore()}dispose(){this.disposed=!0,this.stopLoop(),this.resetOpticsZoom(),window.removeEventListener("resize",this.onResizeBound),this.canvas.remove()}}function Vi(){return{imageGrade:"original",overseerProposal:"original",overseerOverlay:"none",skyOverlay:"none",siblingOverlay:"none",minigameView:"0",minigameShell:"fullbleed",minigameGrade:"zeiss",dreamBiome:"original_2d",dreamFilter:"velvet_phosphene",dreamAtmosphere:"none",dreamLens:0,dreamPortraitOverlay:"none",cryoSubject:"original",cryoOverlay:"none",cryoTransition:"original",gradeStrength:100,cosmicOpacity:100,cosmicSpeed:1.2,overlayOpacity:100,dreamFilterIntensity:85,dreamSplitCompare:!1,dreamAutoGlide:!0,dreamSpeed:1,minigameShellOpacity:100}}const An=Object.values(ts).flat().filter((t,e,a)=>a.findIndex(s=>s.id===t.id)===e).map(({id:t,label:e})=>({id:t,label:e})),Es={imageGrade:{label:"Image tone",options:[{id:"original",label:"Original"},{id:"warm",label:"Warm lamplight"},{id:"cool",label:"Cool dusk"}]},overseerProposal:{label:"Phase proposal",options:An},overseerOverlay:{label:"Optical overlay",options:Jt.overseer_briefing},skyOverlay:{label:"Sky optics",options:Jt.sky_optics},siblingOverlay:{label:"Signal overlay",options:Ui.map(({id:t,label:e})=>({id:t,label:e}))},minigameView:{label:"View proposal",options:[{id:"0",label:"0 · Original Live Reticle"},{id:"detail",label:"A · Live refinement"},{id:"b",label:"B · 3D WebGL Concept"},{id:"c",label:"C · 3D WebGL Concept (Alt)"},{id:"d",label:"D · 2D Lab Plate"}]},minigameShell:{label:"Instrument frame",options:Fi},minigameGrade:{label:"Optical lens",options:Di},dreamBiome:{label:"Environment",options:Hi},dreamFilter:{label:"Image filter",options:Bi},dreamAtmosphere:{label:"Atmosphere",options:qi.map(({id:t,label:e})=>({id:t,label:e.replace("Atmos: ","")}))},dreamLens:{label:"Lens",options:Oi.map(({id:t,label:e})=>({id:t,label:e.replace("Lens: ","")}))},dreamPortraitOverlay:{label:"Portrait atmosphere",options:Jt.dream_dialogue},cryoSubject:{label:"Background",options:Ln(Wi,["original","gargantua_tidal","glass_nebula_eye"])},cryoOverlay:{label:"Cryo overlay",options:Jt.hibernation},cryoTransition:{label:"Transition preview",options:Gi}},zn={gradeStrength:{kind:"range",key:"gradeStrength",label:"Tone strength",min:0,max:100,step:5,unit:"%"},cosmicOpacity:{kind:"range",key:"cosmicOpacity",label:"3D opacity",min:20,max:100,step:5,unit:"%"},cosmicSpeed:{kind:"range",key:"cosmicSpeed",label:"Motion speed",min:.2,max:2,step:.1,unit:"×"},overlayOpacity:{kind:"range",key:"overlayOpacity",label:"Overlay opacity",min:15,max:100,step:5,unit:"%"},dreamFilterIntensity:{kind:"range",key:"dreamFilterIntensity",label:"Filter intensity",min:0,max:100,step:5,unit:"%"},dreamSplitCompare:{kind:"toggle",key:"dreamSplitCompare",label:"Split Before / After"},dreamAutoGlide:{kind:"toggle",key:"dreamAutoGlide",label:"Auto-Glide"},dreamSpeed:{kind:"range",key:"dreamSpeed",label:"Motion speed",min:.2,max:2,step:.1,unit:"×"},minigameShellOpacity:{kind:"range",key:"minigameShellOpacity",label:"Frame opacity",min:20,max:100,step:5,unit:"%"}};function Ln(t,e){return t.filter(({id:a})=>e.includes(a))}const $n=[{label:"Whisper steam",values:{dreamPortraitOverlay:"dream_motes_whisper"}},{label:"Warm candle motes",values:{dreamPortraitOverlay:"dream_motes_warm"}},{label:"Watercolor aura",values:{dreamPortraitOverlay:"dream_motes_halo"}}],Ws={opening:{fields:[],looks:[]},intake:{fields:[],looks:[]},title:{fields:[],looks:[]},overseer_handoff:{fields:[],looks:[]},overseer_briefing:{fields:["overseerProposal"],looks:[]},overseer_audit:{fields:["overseerOverlay","imageGrade"],looks:[{label:"Glass calipers",values:{overseerOverlay:"overseer_zeiss_glass"}},{label:"Cool light",values:{imageGrade:"cool"}}]},sky_optics:{fields:["skyOverlay"],looks:Jt.sky_optics.slice(1).map(({id:t,label:e})=>({label:e,values:{skyOverlay:t}}))},sibling_comms:{fields:["siblingOverlay"],looks:[{label:"Proposal A · Anchored Orbital Relay",values:{siblingOverlay:"sibling_ribbon_anchored"}},{label:"Proposal B · Deep-Zoom Twin Probe Tether",values:{siblingOverlay:"sibling_ribbon_twin_orbit"}},{label:"Proposal C · Precision Optical Carrier",values:{siblingOverlay:"sibling_ribbon_carrier"}}]},minigame:{fields:["minigameView","minigameShell","minigameGrade"],looks:[]},dream_hub:{fields:["dreamBiome","dreamFilter","dreamAtmosphere","dreamLens"],looks:[{label:"Sakura observatory",values:{dreamBiome:"amber_sakura_observatory"}},{label:"Cloud-step temple",values:{dreamBiome:"floating_cloud_temple",dreamAtmosphere:"none"}},{label:"Three-sun plain",values:{dreamBiome:"trisol_syzygy_plain",dreamAtmosphere:"none"}}]},dream_dialogue:{fields:["dreamPortraitOverlay"],looks:$n},hibernation:{fields:["cryoSubject","cryoOverlay","cryoTransition"],looks:[{label:"Cryo interferometer",values:{cryoOverlay:"instrument_quantum_interferometer"}},{label:"Tidal horizon",values:{cryoSubject:"gargantua_tidal"}},{label:"Sleep Dive (Iris)",values:{cryoTransition:"sleep_dive"}}]},ending:{fields:[],looks:[]}},ji="i1419_live_tune_scenes_v3";function En(){try{const t=localStorage.getItem(ji);return t?JSON.parse(t)??{}:{}}catch{return{}}}function Rn(){try{localStorage.removeItem(ji)}catch{}}function lo(t,e){return ps(e??"wave_shaper").choices.some(a=>a.key===t)}function ns(t,e,a){return Ws[t].fields.filter(s=>s==="cryoOverlay"?e.cryoSubject==="original":t==="minigame"?s==="minigameShell"?lo(e.minigameView,a):s==="minigameGrade"?(e.minigameView==="b"||e.minigameView==="c")&&!lo(e.minigameView,a):!0:!0)}function kt(t,e,a){const s=[];switch(t){case"opening":case"title":break;case"overseer_briefing":e.overseerProposal!=="original"&&s.push("cosmicOpacity","cosmicSpeed");break;case"overseer_audit":e.overseerOverlay!=="none"&&s.push("overlayOpacity"),e.imageGrade!=="original"&&s.push("gradeStrength");break;case"overseer_handoff":e.imageGrade!=="original"&&s.push("gradeStrength");break;case"sky_optics":e.skyOverlay!=="none"&&s.push("overlayOpacity");break;case"sibling_comms":e.siblingOverlay!=="none"&&s.push("overlayOpacity","cosmicSpeed");break;case"dream_dialogue":e.dreamPortraitOverlay!=="none"&&s.push("overlayOpacity");break;case"dream_hub":s.push("dreamFilterIntensity","dreamSplitCompare","dreamAutoGlide","dreamSpeed");break;case"hibernation":e.cryoSubject!=="original"&&s.push("cosmicOpacity","cosmicSpeed"),e.cryoOverlay!=="none"&&s.push("overlayOpacity");break;case"minigame":lo(e.minigameView,a)&&e.minigameShell!=="fullbleed"&&s.push("minigameShellOpacity");break}return s.map(o=>zn[o])}function Dn(t,e,a){const s={};for(const o of Ws[t].fields)s[o]=e[o];for(const o of kt(t,e,a))s[o.key]=e[o.key];return s}function Zt(t,e,a,s){const o=ns(t,e,s),i=ns(t,a,s);if(o.length!==i.length||o.some((d,l)=>d!==i[l])||!o.every(d=>e[d]===a[d]))return!1;const r=kt(t,e,s),n=kt(t,a,s);return r.length!==n.length||r.some((d,l)=>d.key!==n[l].key)?!1:r.every(d=>e[d.key]===a[d.key])}function Fn(t){return Ws[t].fields.slice(0,1)}function qn(t,e,a){return t==="overseer_briefing"?a==="anim_aperture"||a==="anim_epochs"||a==="anim_shell":t==="hibernation"?e.cryoTransition!=="original":!1}function Qs(t,e,a,s){if(t==="overseerProposal"&&a){const o=new Set(_a(a).map(i=>i.id));return Es[t].options.filter(({id:i})=>o.has(String(i)))}return t==="minigameView"?ps(s??"wave_shaper").choices.map(r=>({id:r.key,label:r.key==="0"?"0 · Original Live Reticle":`${r.badge} · ${r.name} (${r.dimension})`})):Es[t].options}function Yi(t){return t<.1?2:t<1?1:0}function On(t,e,a,s,o){const i=typeof t=="number"?t:Number(t);if(!Number.isFinite(i))return e;const r=Math.min(s,Math.max(a,i)),n=Math.round(r/o)*o;return Number(n.toFixed(Yi(o)))}function co(t,e){return t.kind==="toggle"?e?"On":"Off":`${(typeof e=="number"?e:Number(e)).toFixed(Yi(t.step))}${t.unit}`}function _e(t,e={},a,s){const o=Vi();if(t==="minigame"&&e.minigameView&&s){const l=ps(s);if(![...l.choices,...l.vaultConcepts??[]].some(c=>c.key===e.minigameView))return o}const i=Object.fromEntries(Ws[t].fields.filter(l=>(l==="overseerProposal"&&a?_a(a).map(h=>h.id):Es[l].options.map(h=>h.id)).includes(e[l])).map(l=>[l,e[l]])),r={...o,...i},n=ns(t,r,s),d={...o,...Object.fromEntries(n.map(l=>[l,r[l]]))};for(const l of kt(t,d,s)){const c=e[l.key];l.kind==="range"?d[l.key]=On(c,o[l.key],l.min,l.max,l.step):d[l.key]=typeof c=="boolean"?c:o[l.key]}return d}const Bn=[{id:"phantom_spouse",label:"Former Partner"},{id:"phantom_younger_self",label:"Younger Self"},{id:"phantom_parent",label:"Elder Parent"},{id:"phantom_afternoon_stranger",label:"Afternoon Stranger"},{id:"phantom_rival",label:"Academic Rival"},{id:"phantom_skeptic",label:"Old Skeptic"},{id:"phantom_technician",label:"Lab Technician"},{id:"phantom_waiting_room",label:"Clinic Acquaintance"}],Wn={wave_spectrum:"Wave & Spectrum",gravity_orbits:"Gravity & Orbits",deep_sky_optics:"Deep-Sky Optics",horizon_survey:"Horizon & Survey"},Hn=[{id:"opening",typeId:"opening",label:"Opening Breath",shortLabel:"Opening Breath",sectionKey:"opening"},{id:"intake",typeId:"opening",label:"Intake Assistant",shortLabel:"Intake Assistant",sectionKey:"intake"},{id:"overseer_handoff",typeId:"opening",label:"Transfer Standby",shortLabel:"Transfer Standby",sectionKey:"overseer_handoff"},{id:"title",typeId:"opening",label:"Title Screen",shortLabel:"Title Screen",sectionKey:"title"}],Gn=[{id:"overseer_transfer",typeId:"overseer",label:"01 · Archive Transfer",shortLabel:"01 Transfer",sectionKey:"overseer_briefing_anim_transfer",briefingPhase:"anim_transfer"},{id:"overseer_epochs",typeId:"overseer",label:"02 · Deep Time",shortLabel:"02 Deep Time",sectionKey:"overseer_briefing_anim_epochs",briefingPhase:"anim_epochs"},{id:"overseer_shell",typeId:"overseer",label:"03 · Survey Baseline",shortLabel:"03 Survey Net",sectionKey:"overseer_briefing_anim_shell",briefingPhase:"anim_shell"},{id:"overseer_blind_clock",typeId:"overseer",label:"04 · Caretaker Boundary",shortLabel:"04 Boundary",sectionKey:"overseer_briefing_anim_blind_clock",briefingPhase:"anim_blind_clock"},{id:"overseer_aperture",typeId:"overseer",label:"05 · Opening the Aperture",shortLabel:"05 Aperture",sectionKey:"overseer_briefing_anim_aperture",briefingPhase:"anim_aperture"},{id:"overseer_audit",typeId:"overseer",label:"06 · Dream Audit Interrogation",shortLabel:"06 Dream Audit",sectionKey:"overseer_audit"}],Nn=[{id:"sky_s1",typeId:"sky",label:"Shift 1 · Local Cluster",shortLabel:"Shift 1",sectionKey:"sky_optics",shift:1},{id:"sky_s2",typeId:"sky",label:"Shift 2 · Dust Penetration",shortLabel:"Shift 2",sectionKey:"sky_optics",shift:2},{id:"sky_s3",typeId:"sky",label:"Shift 3 · Antipodal Facet",shortLabel:"Shift 3",sectionKey:"sky_optics",shift:3},{id:"sky_s4",typeId:"sky",label:"Shift 4 · Desynchronization",shortLabel:"Shift 4",sectionKey:"sky_optics",shift:4},{id:"sky_s5",typeId:"sky",label:"Shift 5 · Off-Center Proof",shortLabel:"Shift 5",sectionKey:"sky_optics",shift:5},{id:"sky_s6",typeId:"sky",label:"Shift 6 · Carrier & Freeze",shortLabel:"Shift 6",sectionKey:"sky_optics",shift:6}],Un=[{id:"comms_s1_first",typeId:"comms",label:"Shift 1 · First Call",shortLabel:"S1 First Call",sectionKey:"sibling_comms_intro_sibling_first_call",commsKnot:"intro_sibling_first_call"},{id:"comms_s1_second",typeId:"comms",label:"Shift 1 · Second Call",shortLabel:"S1 Second Call",sectionKey:"sibling_comms_intro_sibling_second_call",commsKnot:"intro_sibling_second_call"},{id:"comms_hub",typeId:"comms",label:"Sibling Comms Hub",shortLabel:"Comms Hub",sectionKey:"sibling_comms_sibling_comms_hub",commsKnot:"sibling_comms_hub"},{id:"comms_s2_wake",typeId:"comms",label:"Shift 2 · Waking Call",shortLabel:"S2 Waking Call",sectionKey:"sibling_comms_shift2_wake",commsKnot:"shift2_wake"},{id:"comms_future_echo",typeId:"comms",label:"Future Humanity Echo",shortLabel:"Future Echo",sectionKey:"sibling_comms_future_echo"}],Xi=Bn.map(t=>({id:`dream_${t.id.replace(/^phantom_/,"")}`,typeId:"dream_dialogue",label:t.label,shortLabel:t.label,sectionKey:`dream_dialogue_${t.id}`,personaId:t.id})),Vn=[{id:"dream_hub_s1",typeId:"dream_hub",label:"Shift 1 · Calm Cloud",shortLabel:"S1 Calm Cloud",sectionKey:"dream_hub",shift:1},{id:"dream_hub_s3",typeId:"dream_hub",label:"Shift 3 · Mid Crack Bleed",shortLabel:"S3 Mid Bleed",sectionKey:"dream_hub",shift:3},{id:"dream_hub_s6",typeId:"dream_hub",label:"Shift 6 · Deep Anomaly Bleed",shortLabel:"S6 Deep Bleed",sectionKey:"dream_hub",shift:6}],jn=$s.map(t=>({id:`mg_${t.id}`,typeId:"minigames",label:`${t.code} · ${t.title}`,shortLabel:`${t.code} · ${t.title}`,sectionKey:`minigame_${t.id}`,groupLabel:Wn[t.group],minigameId:t.id})),Yn=[{id:"cryo_sleep",typeId:"cryo",label:"Cryo Sleep Interlude",shortLabel:"Cryo Sleep",sectionKey:"hibernation"},{id:"transition_sleep_dive",typeId:"cryo",label:"Transition · Sleep Dive",shortLabel:"Sleep Dive",sectionKey:"hibernation",transitionId:"sleep_dive"},{id:"transition_memory_crossing",typeId:"cryo",label:"Transition · Memory Crossing",shortLabel:"Memory Crossing",sectionKey:"hibernation",transitionId:"memory_crossing"}],Xn=[{id:"endgame_composer",typeId:"endgame",label:"Shift 6 · Signal Composer",shortLabel:"Signal Composer",sectionKey:"ending_signal_composer",endingMode:"composer"},{id:"endgame_cinema_warm",typeId:"endgame",label:"Cinema · Warm Sweet Spot",shortLabel:"Cinema · Warm",sectionKey:"ending_cinema_ending_sweet_spot",endingMode:"cinema_warm"},{id:"endgame_cinema_cold",typeId:"endgame",label:"Cinema · Cold Complete",shortLabel:"Cinema · Cold",sectionKey:"ending_cinema_ending_cold_complete",endingMode:"cinema_cold"},{id:"ending_sweet_spot",typeId:"endgame",label:"Ending · Warm Sweet Spot",shortLabel:"Ending · Warm",sectionKey:"ending_ending_sweet_spot",endingMode:"ending_sweet_spot"},{id:"ending_cold_complete",typeId:"endgame",label:"Ending · Cold Complete",shortLabel:"Ending · Cold",sectionKey:"ending_ending_cold_complete",endingMode:"ending_cold_complete"},{id:"ending_whole_incomplete",typeId:"endgame",label:"Ending · Whole Incomplete",shortLabel:"Ending · Incomplete",sectionKey:"ending_ending_whole_incomplete",endingMode:"ending_whole_incomplete"}],ss=[{id:"opening",order:1,shortLabel:"1 · Prologue & Title",title:"1 · Prologue & Title",description:"Opening breath, intake assistant, transfer standby, and title screen.",scenes:Hn},{id:"overseer",order:2,shortLabel:"2 · Overseer",title:"2 · Overseer Briefing",description:"5 briefing phases plus dream audit interrogation.",scenes:Gn},{id:"sky",order:3,shortLabel:"3 · Sky Optics",title:"3 · Sky Optics",description:"Zeiss sky aperture across Shifts 1–6 and target slew preview.",scenes:Nn},{id:"comms",order:4,shortLabel:"4 · Sibling Comms",title:"4 · Sibling Comms",description:"14-light-minute relay calls and Future Humanity Echo.",scenes:Un},{id:"dream_dialogue",order:5,shortLabel:"5 · Dream Portraits",title:"5 · Dream Portraits",description:"All 8 wiped-impasto personas, motes, warmth, and pruned state.",scenes:Xi},{id:"dream_hub",order:6,shortLabel:"6 · Dream Worlds",title:"6 · Dream Worlds",description:"2D dream cloud vs 17 3D worlds across shift crack-bleed tiers.",scenes:Vn},{id:"minigames",order:7,shortLabel:"7 · Minigames (20)",title:"7 · Minigames (20)",description:"Switch between the approved instrument and its live optical refinement while you play.",scenes:jn},{id:"cryo",order:8,shortLabel:"8 · Cryo & Transitions",title:"8 · Cryo & Transitions",description:"Hibernation backdrop, interferometer, and replayable transitions.",scenes:Yn},{id:"endgame",order:9,shortLabel:"9 · Endgame & Endings",title:"9 · Endgame & Endings",description:"Shift 6 Signal Composer, finale cinema, and all 3 ending cards.",scenes:Xn}],Zi=ss.flatMap(t=>t.scenes),we=new Map(Zi.map(t=>[t.id,t])),Zn=new Map(ss.map(t=>[t.id,t])),Kn={opening:{typeId:"opening",defaultSceneId:"opening"},wake:{typeId:"opening",defaultSceneId:"opening"},prologue:{typeId:"opening",defaultSceneId:"opening"},intake:{typeId:"opening",defaultSceneId:"intake"},title:{typeId:"opening",defaultSceneId:"title"},cosmos:{typeId:"opening",defaultSceneId:"title"},overseer:{typeId:"overseer",defaultSceneId:"overseer_transfer"},briefing:{typeId:"overseer",defaultSceneId:"overseer_transfer"},overseer_briefing:{typeId:"overseer",defaultSceneId:"overseer_transfer"},sky:{typeId:"sky",defaultSceneId:"sky_s1"},sky_optics:{typeId:"sky",defaultSceneId:"sky_s1"},optics:{typeId:"sky",defaultSceneId:"sky_s1"},reticles:{typeId:"sky",defaultSceneId:"sky_s1"},comms:{typeId:"comms",defaultSceneId:"comms_hub"},sibling:{typeId:"comms",defaultSceneId:"comms_hub"},sibling_comms:{typeId:"comms",defaultSceneId:"comms_hub"},1420:{typeId:"comms",defaultSceneId:"comms_hub"},dream_dialogue:{typeId:"dream_dialogue"},portraits:{typeId:"dream_dialogue"},dream_portraits:{typeId:"dream_dialogue"},dream_hub:{typeId:"dream_hub",defaultSceneId:"dream_hub_s1"},dream_worlds:{typeId:"dream_hub",defaultSceneId:"dream_hub_s1"},dreams:{typeId:"dream_hub",defaultSceneId:"dream_hub_s1"},cloud:{typeId:"dream_hub",defaultSceneId:"dream_hub_s1"},minigames:{typeId:"minigames"},minigame:{typeId:"minigames"},instruments:{typeId:"minigames"},cryo:{typeId:"cryo",defaultSceneId:"cryo_sleep"},hibernation:{typeId:"cryo",defaultSceneId:"cryo_sleep"},transitions:{typeId:"cryo",defaultSceneId:"transition_sleep_dive"},sleep:{typeId:"cryo",defaultSceneId:"cryo_sleep"},endgame:{typeId:"endgame",defaultSceneId:"endgame_composer"},ending:{typeId:"endgame",defaultSceneId:"ending_sweet_spot"},endings:{typeId:"endgame",defaultSceneId:"ending_sweet_spot"},composer:{typeId:"endgame",defaultSceneId:"endgame_composer"}};function Ki(t){return we.get(t)}function ls(t){return Zn.get(t)?.scenes??[]}function Qn(t){const e=new URLSearchParams(t),a=e.get("scene")?.trim().toLowerCase()??"",s=e.get("area")?.trim().toLowerCase()??"",o=e.get("mg")?.trim().toLowerCase()??"";if(a&&we.has(a)){const i=we.get(a);return{typeId:i.typeId,sceneId:i.id}}if(s){const i=Kn[s];if(!i)return null;if(i.typeId==="minigames"&&o){const d=we.get(`mg_${o}`);if(d)return{typeId:"minigames",sceneId:d.id}}const r=ls(i.typeId),n=i.defaultSceneId&&we.has(i.defaultSceneId)?i.defaultSceneId:r[0]?.id;return n?{typeId:i.typeId,sceneId:n}:null}return o&&we.has(`mg_${o}`)?{typeId:"minigames",sceneId:`mg_${o}`}:null}function ws(t){switch(t){case"opening":case"intake":case"title":case"overseer_handoff":return"opening";case"overseer_briefing":case"overseer_audit":return"overseer";case"sky_optics":return"sky";case"sibling_comms":return"comms";case"dream_dialogue":return"dream_dialogue";case"dream_hub":return"dream_hub";case"minigame":return"minigames";case"hibernation":return"cryo";case"ending":return"endgame"}}function Jn(t,e,a){if(t.id==="sky_optics"){const o=Math.max(1,Math.min(6,Math.round(e)));return we.get(`sky_s${o}`)}if(t.id==="dream_hub")return a&&we.get(a)?.typeId==="dream_hub"?we.get(a):e>=5?we.get("dream_hub_s6"):e>=3?we.get("dream_hub_s3"):we.get("dream_hub_s1");if(t.id==="hibernation")return a&&we.get(a)?.typeId==="cryo"?we.get(a):we.get("cryo_sleep");if(t.id==="minigame"&&t.activeMinigameId)return we.get(`mg_${t.activeMinigameId}`);const s=Zi.find(o=>o.sectionKey===t.key);return s||(t.id==="sibling_comms"?we.get("comms_hub"):t.id==="dream_dialogue"?Xi[0]:t.id==="ending"?we.get("ending_sweet_spot"):ls(ws(t.id))[0])}function B(t){return t.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}const el=[{id:"minigame_concept",label:"Minigame Concepts"},{id:"minigame_shell",label:"Instrument Frames"},{id:"minigame_lens",label:"Optical Lenses"},{id:"dream_stage",label:"Dream Stages"},{id:"dream_effect",label:"Dream Effects"},{id:"optical_overlay",label:"Overlays & Transitions"}];function tl(){const t=[];t.push({id:"cosmic:title_black_hole",category:"optical_overlay",label:"Relativistic Black Hole (Title Event Horizon)",subtitle:"Parked from Title Screen (0.70×, 18° offset)",description:"Real-time relativistic gravitational-lensing black hole moved out of Title Screen for future reuse.",originSceneId:"title",originLabel:"Title Screen",dimensionBadge:"3D SHADER",previewPatch:{},previewSectionId:"title",defaultParked:!0,customPreviewAction:"title_black_hole"});for(const e of $s){const a=`mg_${e.id}`;for(const s of e.choices)s.key!=="0"&&t.push({id:`mg_concept:${e.id}:${s.key}`,category:"minigame_concept",label:`${e.code} ${s.badge} · ${s.name}`,subtitle:e.title,description:s.summary,originSceneId:a,originLabel:`${e.code} · ${e.title}`,dimensionBadge:s.dimension,previewPatch:{minigameView:s.key,...s.recommendedShell?{minigameShell:s.recommendedShell}:{}},previewSectionId:"minigame"});for(const s of e.vaultConcepts??[])t.push({id:`mg_concept:${e.id}:${s.key}`,category:"minigame_concept",label:`${e.code} ${s.badge} · ${s.name}`,subtitle:`${e.title} (Moved to Vault)`,description:s.summary,originSceneId:a,originLabel:`${e.code} · ${e.title}`,dimensionBadge:s.dimension,previewPatch:{minigameView:s.key,...s.recommendedShell?{minigameShell:s.recommendedShell}:{}},previewSectionId:"minigame",defaultParked:!0})}for(const e of Fi)e.id!=="fullbleed"&&t.push({id:`mg_shell:${e.id}`,category:"minigame_shell",label:`${e.badge} · ${e.label}`,subtitle:"Reusable Instrument Frame",description:e.shortDesc,originSceneId:null,originLabel:"Minigames (Shared Frame)",dimensionBadge:"FRAME",previewPatch:{minigameShell:e.id},previewSectionId:"minigame"});for(const e of Di)e.id!=="zeiss"&&t.push({id:`mg_lens:${e.id}`,category:"minigame_lens",label:e.label.replace(/^✦\s*/,""),subtitle:"Minigame Optical Lens Shader",description:e.shortDesc,originSceneId:null,originLabel:"Minigames (3D Lens Grade)",dimensionBadge:"LENS",previewPatch:{minigameGrade:e.id},previewSectionId:"minigame"});for(const e of Hi)e.id!=="original_2d"&&t.push({id:`dream_stage:${e.id}`,category:"dream_stage",label:e.label.replace(/^3D\s*·\s*/,""),subtitle:"Decoupled 3D Dream Stage",description:"Standalone 3D environment geometry compatible with any Dream Effect.",originSceneId:"dream_hub_s1",originLabel:"Dream Worlds",dimensionBadge:"STAGE",previewPatch:{dreamBiome:e.id},previewSectionId:"dream_hub"});for(const e of Bi)t.push({id:`dream_filter:${e.id}`,category:"dream_effect",label:e.label,subtitle:"Decoupled Dream Post-Process Shader",description:e.shortDesc,originSceneId:"dream_hub_s1",originLabel:"Dream Worlds",dimensionBadge:"SHADER",previewPatch:{dreamFilter:e.id},previewSectionId:"dream_hub"});for(const e of qi)e.id!=="none"&&t.push({id:`dream_atmo:${e.id}`,category:"dream_effect",label:e.label.replace(/^Atmos:\s*/,""),subtitle:"Dream Atmosphere Layer",description:"Floating environmental particle/phenomenon layer independent of stage.",originSceneId:"dream_hub_s1",originLabel:"Dream Worlds",dimensionBadge:"ATMOS",previewPatch:{dreamAtmosphere:e.id},previewSectionId:"dream_hub"});for(const e of Oi)e.id!==0&&t.push({id:`dream_lens:${e.id}`,category:"dream_effect",label:e.label.replace(/^Lens:\s*/,""),subtitle:"Dream Camera Distortion Lens",description:"Standalone geometric lens warp decoupled from the 3D dream stage.",originSceneId:"dream_hub_s1",originLabel:"Dream Worlds",dimensionBadge:"LENS",previewPatch:{dreamLens:e.id},previewSectionId:"dream_hub"});for(const[e,a]of Object.entries(Jt)){const s=e;for(const o of a){if(o.id==="none")continue;const i=s==="sky_optics"?{skyOverlay:o.id}:s==="dream_dialogue"?{dreamPortraitOverlay:o.id}:s==="hibernation"?{cryoOverlay:o.id}:{overseerOverlay:o.id};t.push({id:`overlay:${s}:${o.id}`,category:"optical_overlay",label:o.label,subtitle:`Overlay (${s})`,description:s==="sky_optics"?"Inside the liquid glass. Strongest in infrared, growing from Shift 2 through 6.":"Reusable canvas optical overlay layer.",originSceneId:s==="sky_optics"?"sky_s6":s==="hibernation"?"cryo_sleep":null,originLabel:s.replace(/_/g," "),dimensionBadge:"OVERLAY",previewPatch:i,previewSectionId:s})}}for(const e of Ui)e.id!=="none"&&t.push({id:`sibling:${e.id}`,category:"optical_overlay",label:e.label,subtitle:"Sibling Comms Signal Overlay",description:e.desc,originSceneId:"comms_hub",originLabel:"Sibling Comms",dimensionBadge:"SIGNAL",previewPatch:{siblingOverlay:e.id},previewSectionId:"sibling_comms"});for(const e of Wi)e.id!=="original"&&t.push({id:`cosmic:${e.id}`,category:"optical_overlay",label:e.label,subtitle:"3D Cosmic Background Subject",description:"Reusable 3D astronomical backdrop.",originSceneId:"cryo_sleep",originLabel:"Cryo & Transitions",dimensionBadge:"3D BG",previewPatch:{cryoSubject:e.id},previewSectionId:"hibernation"});for(const e of Gi)e.id!=="original"&&t.push({id:`transition:${e.id}`,category:"optical_overlay",label:e.label,subtitle:"Screen Transition Shader",description:"Reusable scene transition effect.",originSceneId:"cryo_sleep",originLabel:"Cryo & Transitions",dimensionBadge:"TRANSITION",previewPatch:{cryoTransition:e.id},previewSectionId:"hibernation"});return t}const Cs=tl(),xe=new Map(Cs.map(t=>[t.id,t]));function ja(t){return xe.get(t)}function Ya(t,e){if(t.id==="minigame"&&t.activeMinigameId){if(e.minigameView!=="0"){const a=xe.get(`mg_concept:${t.activeMinigameId}:${e.minigameView}`);if(a)return a}return(e.minigameView==="b"||e.minigameView==="c")&&e.minigameGrade!=="zeiss"?xe.get(`mg_lens:${e.minigameGrade}`):e.minigameShell!=="fullbleed"?xe.get(`mg_shell:${e.minigameShell}`):void 0}if(t.id==="dream_hub")return e.dreamBiome!=="original_2d"?xe.get(`dream_stage:${e.dreamBiome}`):e.dreamAtmosphere!=="none"?xe.get(`dream_atmo:${e.dreamAtmosphere}`):e.dreamLens!==0?xe.get(`dream_lens:${e.dreamLens}`):e.dreamFilter!=="velvet_phosphene"?xe.get(`dream_filter:${e.dreamFilter}`):void 0;if(t.id==="sibling_comms"&&e.siblingOverlay!=="none")return xe.get(`sibling:${e.siblingOverlay}`);if(t.id==="sky_optics"&&e.skyOverlay!=="none")return xe.get(`overlay:sky_optics:${e.skyOverlay}`);if(t.id==="dream_dialogue"&&e.dreamPortraitOverlay!=="none")return xe.get(`overlay:dream_dialogue:${e.dreamPortraitOverlay}`);if(t.id==="overseer_audit"&&e.overseerOverlay!=="none")return xe.get(`overlay:overseer_briefing:${e.overseerOverlay}`);if(t.id==="hibernation"){if(e.cryoSubject!=="original")return xe.get(`cosmic:${e.cryoSubject}`);if(e.cryoOverlay!=="none")return xe.get(`overlay:hibernation:${e.cryoOverlay}`);if(e.cryoTransition!=="original")return xe.get(`transition:${e.cryoTransition}`)}}const sl="i1419_visual_vault_v1";class al{overrides;storageKey;constructor(e=sl){this.storageKey=Ci.scopedStorageName(e),this.overrides=this.load()}load(){try{const e=localStorage.getItem(this.storageKey);if(!e)return{};const a=JSON.parse(e);return a&&typeof a=="object"?a:{}}catch{return{}}}save(){try{localStorage.setItem(this.storageKey,JSON.stringify(this.overrides))}catch{}}getItemState(e){const a=xe.get(e);if(!a)return;const s=this.overrides[e],o=a.defaultParked?"parked":"assigned",i=a.defaultParked||!a.originSceneId?[]:[a.originSceneId];return{item:a,status:s?.status??o,assignedSceneIds:s?[...s.assignedSceneIds]:i,note:s?.note??"",tags:s?[...s.tags]:[],updatedAt:s?.updatedAt??null}}isParked(e){const a=this.overrides[e];return a?a.status==="parked":!!xe.get(e)?.defaultParked}parkedCount(){let e=0;for(const a of Cs)this.isParked(a.id)&&e++;return e}parkedCountForScene(e){let a=0;for(const s of Cs)s.originSceneId===e&&this.isParked(s.id)&&a++;return a}listParked(){return this.listAll({mode:"parked"})}listAll(e={mode:"all"}){const a=(e.query??"").trim().toLowerCase(),s=[];for(const o of Cs){const i=this.getItemState(o.id);e.mode==="parked"&&i.status!=="parked"||e.category&&e.category!=="all"&&o.category!==e.category||a&&!`${o.label} ${o.subtitle} ${o.description} ${o.originLabel} ${i.note} ${i.tags.join(" ")}`.toLowerCase().includes(a)||s.push(i)}return s}parkItem(e,a={}){const s=this.getItemState(e);if(!s)return;const o=a.sourceSceneId?s.assignedSceneIds.filter(i=>i!==a.sourceSceneId):[...s.assignedSceneIds];return this.overrides[e]={status:"parked",assignedSceneIds:o,note:a.note!==void 0?a.note:s.note,tags:a.tags!==void 0?[...a.tags]:s.tags,updatedAt:new Date().toISOString()},this.save(),this.getItemState(e)}assignItem(e,a,s){const o=this.getItemState(e);if(!o)return;const i=o.assignedSceneIds.includes(a)?o.assignedSceneIds:[...o.assignedSceneIds,a];return this.overrides[e]={status:"assigned",assignedSceneIds:i,note:s!==void 0?s:o.note,tags:o.tags,updatedAt:new Date().toISOString()},this.save(),this.getItemState(e)}restoreToOrigin(e){if(xe.get(e))return delete this.overrides[e],this.save(),this.getItemState(e)}updateNote(e,a,s){const o=this.getItemState(e);if(o)return this.overrides[e]={status:o.status,assignedSceneIds:o.assignedSceneIds,note:a,tags:s!==void 0?[...s]:o.tags,updatedAt:new Date().toISOString()},this.save(),this.getItemState(e)}clearAll(){for(const e of Object.keys(this.overrides))delete this.overrides[e];try{localStorage.removeItem(this.storageKey)}catch{}}}function ol(t){const{filter:e,entries:a,parkedCount:s,activeSceneLabel:o,editingNoteId:i}=t,r=Cs.length,n=`
    <div class="ds-vault-modes" role="tablist" aria-label="Vault filter mode">
      <button type="button" class="ds-seg-btn ${e.mode==="parked"?"is-active":""}" data-vault-mode="parked">
        Parked (${s})
      </button>
      <button type="button" class="ds-seg-btn ${e.mode==="all"?"is-active":""}" data-vault-mode="all">
        All (${r})
      </button>
    </div>`,d=`
    <div class="ds-vault-cats" role="group" aria-label="Vault categories">
      <button type="button" class="ds-chip ${!e.category||e.category==="all"?"is-active":""}" data-vault-cat="all">All</button>
      ${el.map(h=>`<button type="button" class="ds-chip ${e.category===h.id?"is-active":""}" data-vault-cat="${h.id}">${B(h.label)}</button>`).join("")}
    </div>`,l=a.length===0?`<div class="ds-empty-box">
        ${e.mode==="parked"?"No parked effects yet. Preview any non-default visual on a minigame or scene and click <strong>Park in Vault</strong> to unassign it for later reuse.":"No visual effects match this filter."}
      </div>`:a.slice(0,80).map(h=>{const{item:p,status:u,note:m}=h,f=u==="parked",v=i===p.id;return`<article class="ds-vault-card ${f?"is-parked":""}" data-vault-card="${B(p.id)}">
          <div class="ds-vault-card-head">
            <span class="ds-vault-badge">${B(p.dimensionBadge)}</span>
            <span class="ds-vault-status ${f?"is-parked":"is-assigned"}">${f?"PARKED":"ASSIGNED"}</span>
          </div>
          <div class="ds-vault-title">${B(p.label)}</div>
          <div class="ds-vault-origin">${f?"Unassigned from":"From"} ${B(p.originLabel)}</div>
          ${m.trim()&&!v?`<div class="ds-vault-note">${B(m.trim())}</div>`:""}
          ${v?`<div class="ds-vault-note-edit">
                <textarea class="ds-textarea" rows="2" data-vault-note-input="${B(p.id)}" placeholder="Why parked / where it could fit…">${B(m)}</textarea>
                <div class="ds-vault-acts">
                  <button type="button" class="ds-mini-btn is-primary" data-vault-note-save="${B(p.id)}">Save note</button>
                  <button type="button" class="ds-mini-btn" data-vault-note-cancel="${B(p.id)}">Cancel</button>
                </div>
              </div>`:`<div class="ds-vault-acts">
                <button type="button" class="ds-mini-btn" data-vault-preview="${B(p.id)}" title="Preview in viewport">Preview</button>
                <button type="button" class="ds-mini-btn is-gold" data-vault-assign="${B(p.id)}" title="Assign to ${B(o)}">Assign here</button>
                ${f?`<button type="button" class="ds-mini-btn" data-vault-restore="${B(p.id)}" title="Restore to origin">Restore</button>`:`<button type="button" class="ds-mini-btn" data-vault-park="${B(p.id)}" title="Park in vault">Park</button>`}
                <button type="button" class="ds-mini-btn" data-vault-note-edit="${B(p.id)}" title="Edit vault note">Note</button>
              </div>`}
        </article>`}).join(""),c=a.length>80?`<div class="ds-vault-trunc">Showing first 80 of ${a.length}. Narrow with search or category chips.</div>`:"";return`<div class="ds-vault-wrap">
    <div class="ds-vault-intro">Freeform registry for cool effects that don’t fit their current game yet.</div>
    ${n}
    <input type="search" class="ds-search" data-vault-search placeholder="Search effects, shaders, stages…" value="${B(e.query??"")}" aria-label="Search visual vault" />
    ${d}
    <div class="ds-vault-list">${l}${c}</div>
  </div>`}function il(t){const e=(s,o)=>`<button type="button" class="ds-seg-btn ${t.lod===s?"is-active":""}" data-ds-lod="${s}" aria-pressed="${t.lod===s}">${o}</button>`,a=(s,o)=>`<button type="button" class="ds-seg-btn ${t.frameMode===s?"is-active":""}" data-ds-frame-mode="${s}" aria-pressed="${t.frameMode===s}">${o}</button>`;return`
    <div class="ds-top-left">
      <button type="button" class="ds-icon-toggle" data-ds-toggle-rail aria-pressed="${t.railOpen}" title="Toggle scene browser">☰</button>
      <span class="ds-brand">Director Studio</span>
      <button type="button" class="ds-iso-pill ${t.previewIsolated?"is-isolated":"is-live"}" data-ds-toggle-isolated aria-pressed="${t.previewIsolated}" title="Toggle isolated preview save (keeps real player save untouched)">
        ${t.previewIsolated?"Preview Save · Isolated":"Preview Save · Live"}
      </button>
    </div>
    <div class="ds-top-center">
      <div class="ds-seg" role="group" aria-label="Studio detail level">
        ${e("cinema","1 · Cinema")}
        ${e("director","2 · Director")}
        ${e("qa","3 · Deep QA")}
      </div>
      <div class="ds-seg ds-frame-seg" role="group" aria-label="Viewport framing">
        ${a("macbook","MacBook")}
        ${a("16x9","16:9")}
        ${a("phone","Phone")}
      </div>
    </div>
    <div class="ds-top-right">
      <button type="button" class="ds-top-btn ${t.railOpen&&t.railTab==="vault"?"is-active":""}" data-ds-open-vault>
        Vault · ${t.parkedCount}
      </button>
      <button type="button" class="ds-top-btn is-gold ${t.queueOpen?"is-active":""}" data-ds-toggle-queue aria-pressed="${t.queueOpen}">
        Review · ${t.queueCount}
      </button>
      <button type="button" class="ds-top-btn" data-ds-lod="cinema" title="Collapse to full-screen game (Shift+T)">Hide</button>
    </div>
  `}function rl(t){const e=t.searchQuery.trim().toLowerCase(),a=ss.map(s=>{const o=e?s.scenes.filter(d=>`${d.label} ${d.shortLabel} ${d.groupLabel??""} ${s.title}`.toLowerCase().includes(e)):s.scenes;if(e&&o.length===0)return"";const i=e.length>0||t.expandedAreas.has(s.id),r=s.scenes.filter(d=>t.recordedSceneIds.has(d.id)).length,n=i?`<div class="ds-tree-items">${o.map(d=>{const l=d.id===t.activeSceneId,c=t.recordedSceneIds.has(d.id),h=t.parkedCountByScene(d.id);return`<button type="button" class="ds-tree-item ${l?"is-active":""}" data-ds-jump-scene="${B(d.id)}" aria-current="${l?"true":"false"}">
            <span class="ds-tree-dot">${c?"✓":"·"}</span>
            <span class="ds-tree-label">${B(d.shortLabel)}</span>
            ${h>0?`<span class="ds-tree-parked" title="${h} parked effect(s)">${h}P</span>`:""}
          </button>`}).join("")}</div>`:"";return`<div class="ds-tree-group">
      <button type="button" class="ds-tree-head" data-ds-toggle-area="${s.id}" aria-expanded="${i}">
        <span class="ds-tree-caret">${i?"▾":"▸"}</span>
        <span class="ds-tree-title">${B(s.shortLabel)}</span>
        ${r>0?`<span class="ds-tree-count">${r}</span>`:""}
      </button>
      ${n}
    </div>`}).join("");return`<div class="ds-scenes-wrap">
    <input type="search" class="ds-search" data-ds-scene-search placeholder="Jump to scene…" value="${B(t.searchQuery)}" aria-label="Jump to scene" />
    <div class="ds-tree-list">${a||'<div class="ds-empty-box">No scenes match.</div>'}</div>
  </div>`}function nl(t){return`
    <div class="ds-tr-left">
      <span class="ds-status-chip ${t.statusKind==="recorded"?"is-recorded":t.statusKind==="preview"?"is-preview":"is-live"}">${B(t.statusText)}</span>
      <span class="ds-tr-scene">${B(t.sceneLabel)}</span>
      <span class="ds-tr-scale">${B(t.frameReadout)}</span>
    </div>
    <div class="ds-tr-right">
      ${t.canCompare?`<button type="button" class="ds-tr-btn ${t.comparing?"is-active":""}" data-ds-compare title="Hold to reveal current live build">${t.comparing?"Showing LIVE":"Hold to compare"}</button>`:""}
      ${t.canReplay?'<button type="button" class="ds-tr-btn" data-ds-replay>↻ Replay</button>':""}
      ${t.parkableLabel?`<button type="button" class="ds-tr-btn is-vault" data-ds-park-active title="Unassign & park ${B(t.parkableLabel)} in Freeform Visual Vault">Park in Vault</button>`:""}
      <button type="button" class="ds-tr-btn" data-ds-quick-f8 title="Capture pinned screenshot note (F8)">Note (F8)</button>
    </div>
  `}function Js(t,e,a){const s=B(Es[t].label);return a&&a.count>=3?`<div class="ds-field">
      <div class="ds-field-head"><span>${s}</span><small class="ds-field-count">${a.selectedIndex+1} / ${a.count}</small></div>
      <div class="ds-select-row">
        <button type="button" class="ds-step-btn" data-tune-field-step="${t}:-1" aria-label="Previous ${s}">‹</button>
        <select class="ds-select" data-tune-field="${t}" data-tune-focus="field-${t}">${e}</select>
        <button type="button" class="ds-step-btn" data-tune-field-step="${t}:1" aria-label="Next ${s}">›</button>
      </div>
    </div>`:`<label class="ds-field">
    <span>${s}</span>
    <select class="ds-select" data-tune-field="${t}" data-tune-focus="field-${t}">${e}</select>
  </label>`}function Xa(t,e){const a=e[t.key];if(t.kind==="range")return`<div class="ds-range-row">
      <div class="ds-range-head">
        <span>${B(t.label)}</span>
        <output data-tune-fine-out="${t.key}">${B(co(t,a))}</output>
      </div>
      <input type="range" class="ds-range" min="${t.min}" max="${t.max}" step="${t.step}" value="${Number(a)}" data-tune-fine="${t.key}" aria-label="${B(t.label)}" />
    </div>`;const s=!!a;return`<button type="button" class="ds-toggle-row" data-tune-toggle="${t.key}" aria-pressed="${s}">
    <span>${B(t.label)}</span>
    <strong>${s?"On":"Off"}</strong>
  </button>`}function ll(t){const e=t.ctx.activeMinigameId&&Fo[t.ctx.activeMinigameId],a=t.ctx.id==="dream_hub",s=t.primaryFields.filter(c=>c==="dreamBiome"),o=[...t.primaryFields,...t.advancedFields].filter(c=>c!=="dreamBiome"),i=t.looks.length>0?`<section class="ds-section">
        <div class="ds-sec-title">${t.ctx.id==="minigame"?"Compare the live instrument":"Choose a look"}</div>
        <div class="ds-look-list" role="group" aria-label="Preview a look">
          ${t.looks.map(c=>`<button type="button" class="ds-look-card ${c.isSelected?"is-selected":""} ${c.isParked?"is-parked":""}" data-tune-look="${B(c.id)}" aria-pressed="${c.isSelected}">
            <span class="ds-radio">${c.isSelected?"●":"○"}</span>
            <span class="ds-look-name">${B(c.label)}</span>
            ${c.isRecorded?'<span class="ds-badge is-rec">Recorded</span>':c.isParked?'<span class="ds-badge is-parked">Parked</span>':""}
          </button>`).join("")}
        </div>
        ${e&&t.looks.some(c=>c.id==="detail")?`<div class="ds-foot-hint">${B(e.summary)}</div>`:""}
      </section>`:"";let r="";if(a)r=`
      <section class="ds-section">
        <div class="ds-sec-title">Stage · 3D World</div>
        ${s.map(c=>Js(c,t.fieldOptionsHtml(c),t.fieldMeta?.(c))).join("")}
      </section>
      <section class="ds-section">
        <div class="ds-sec-title">Effects Pipeline <small>(Decoupled)</small></div>
        ${o.map(c=>Js(c,t.fieldOptionsHtml(c),t.fieldMeta?.(c))).join("")}
        ${t.fineControls.map(c=>Xa(c,t.cfg)).join("")}
      </section>`;else{const c=ns(t.ctx.id,t.cfg,t.ctx.activeMinigameId),h=t.primaryFields.filter(m=>c.includes(m)&&m!=="minigameView"&&m!=="skyOverlay"),p=t.advancedFields.filter(m=>c.includes(m)),u=kt(t.ctx.id,t.cfg,t.ctx.activeMinigameId);h.length&&(r+=`<section class="ds-section">${h.map(m=>Js(m,t.fieldOptionsHtml(m),t.fieldMeta?.(m))).join("")}</section>`),u.length<=2&&p.length===0&&u.length>0?r+=`<section class="ds-section">${u.map(m=>Xa(m,t.cfg)).join("")}</section>`:(p.length>0||u.length>0)&&(r+=`<section class="ds-section">
        <button type="button" class="ds-collapse-btn" data-ds-toggle-adv aria-expanded="${t.advancedOpen}">
          ${t.advancedOpen?"▾":"▸"} Advanced controls (${p.length+u.length})
        </button>
        ${t.advancedOpen?`<div class="ds-adv-body">${p.map(m=>Js(m,t.fieldOptionsHtml(m),t.fieldMeta?.(m))).join("")}${u.map(m=>Xa(m,t.cfg)).join("")}</div>`:""}
      </section>`)}const n=[];t.skyTargets.length&&n.push(`<div class="ds-field">
      <span>Slew to target</span>
      <div class="ds-select-row">
        <button type="button" class="ds-step-btn" data-tune-sky-target-step="-1" aria-label="Previous sky target">‹</button>
        <select class="ds-select" data-tune-sky-target>
          <option value="">— Choose target —</option>
          ${t.skyTargets.map(c=>`<option value="${B(c.id)}">${B(c.label)}</option>`).join("")}
        </select>
        <button type="button" class="ds-step-btn" data-tune-sky-target-step="1" aria-label="Next sky target">›</button>
      </div>
    </div>`),t.showPruned&&n.push(`<button type="button" class="ds-toggle-row" data-tune-pruned aria-pressed="${t.activePruned}"><span>Pruned persona state</span><strong>${t.activePruned?"On":"Off"}</strong></button>`),t.showTransitions&&n.push(`<div class="ds-chip-row">
      <button type="button" class="ds-chip" data-tune-transition="sleep_dive">▶ Sleep Dive</button>
      <button type="button" class="ds-chip" data-tune-transition="memory_crossing">▶ Memory Crossing</button>
    </div>`),t.showWarmth&&n.push(`<div class="ds-range-row">
      <div class="ds-range-head"><span>Preview Warmth (isolated)</span><output data-tune-warmth-out>${t.warmthPct}%</output></div>
      <input type="range" class="ds-range" min="10" max="90" step="2" value="${t.warmthPct}" data-tune-warmth />
    </div>`);const d=n.length?`<section class="ds-section"><div class="ds-sec-title">Scene Context</div>${n.join("")}</section>`:"",l=t.toast?`<div class="ds-toast" role="status">
        <span>${B(t.toast)}</span>
        ${t.canUndo?'<button type="button" class="ds-link-btn" data-ds-undo>Undo</button>':""}
        <button type="button" class="ds-link-btn" data-tune-scene-step="1">Next scene →</button>
      </div>`:"";return`
    <header class="ds-insp-head">
      <div class="ds-insp-eyebrow">
        <span>${B(t.areaTitle)}</span>
        <span>${t.sceneIndex+1} / ${t.sceneCount}</span>
      </div>
      <h2 id="live-tune-scene" class="ds-insp-title">${B(t.sceneLabel)}</h2>
      <div class="ds-insp-status is-${t.statusTone}">${B(t.statusLine)}</div>
    </header>
    <div class="ds-insp-scroll">
      ${i}
      ${r}
      ${d}
      <section class="ds-section">
        <label class="ds-sec-title" for="ds-note-input">What should change?</label>
        <textarea id="ds-note-input" class="ds-textarea" data-tune-scene-note rows="3" placeholder="Dictate or type feedback for this scene…">${B(t.noteDraft)}</textarea>
      </section>
      ${l}
    </div>
    <footer class="ds-insp-foot">
      <button type="button" class="ds-cta-primary" data-ds-record-decision>
        <span>${B(t.primaryCtaLabel)}</span>
        <kbd>⌘↵</kbd>
      </button>
      <div class="ds-foot-row">
        <button type="button" class="ds-cta-secondary" data-ds-add-note>Add note only</button>
        ${t.parkableItem?`<button type="button" class="ds-cta-vault" data-ds-park-active title="Unassign ${B(t.parkableItem.label)} & move to Freeform Visual Vault">Park in Vault</button>`:""}
      </div>
      <div class="ds-foot-hint">Saved for the agent. Current build stays unchanged.</div>
    </footer>
  `}function cl(t){const e=[...t.items].sort((s,o)=>o.createdAtIso.localeCompare(s.createdAtIso)),a=e.length===0?'<div class="ds-empty-box">No items in the review queue yet. Record visual decisions, park effects in the Vault, or press <strong>F8</strong> for a pinned screenshot note.</div>':e.map(s=>{const o=s.directorReview,i=o?.kind??"note",r=i==="decision"?"DECISION":i==="vault_park"?"VAULT PARK":i==="vault_assign"?"VAULT ASSIGN":"F8 NOTE",n=o?o.sceneLabel:s.context.screenSummary,d=o?o.vaultItemLabel??o.lookLabel:s.categories.join(", ").toUpperCase()||"NOTE",l=t.thumbUrls.get(s.id),c=t.editingId===s.id;return`<article class="ds-q-card">
          <div class="ds-q-head">
            <span class="ds-q-badge is-${i}">${r}</span>
            <span class="ds-q-acts">
              ${o?.sceneId?`<button type="button" class="ds-mini-btn" data-ds-q-jump="${B(o.sceneId)}" title="Open scene">↗</button>`:""}
              <button type="button" class="ds-mini-btn" data-ds-q-edit="${B(s.id)}" title="Edit note">✎</button>
              <button type="button" class="ds-mini-btn" data-ds-q-del="${B(s.id)}" title="Delete">×</button>
            </span>
          </div>
          <div class="ds-q-body">
            ${l?`<img class="ds-q-thumb" src="${l}" alt="Screenshot for ${B(n)}" />`:""}
            <div class="ds-q-meta">
              <div class="ds-q-title">${B(n)}</div>
              <div class="ds-q-sub">${B(d)}</div>
              ${c?`<div class="ds-q-edit-wrap">
                    <textarea class="ds-textarea" rows="2" data-ds-q-input="${B(s.id)}">${B(s.comment)}</textarea>
                    <div class="ds-vault-acts">
                      <button type="button" class="ds-mini-btn is-primary" data-ds-q-save="${B(s.id)}">Save</button>
                      <button type="button" class="ds-mini-btn" data-ds-q-cancel="${B(s.id)}">Cancel</button>
                    </div>
                  </div>`:s.comment.trim()?`<div class="ds-q-comment">${B(s.comment.trim())}</div>`:""}
            </div>
          </div>
        </article>`}).join("");return`
    <header class="ds-insp-head ds-q-header">
      <div class="ds-insp-eyebrow">
        <span>UNIFIED REVIEW QUEUE</span>
        <button type="button" class="ds-mini-btn" data-ds-toggle-queue>Back</button>
      </div>
      <h2 id="live-tune-scene" class="ds-insp-title">${e.length} item${e.length===1?"":"s"} ready</h2>
    </header>
    <div class="ds-insp-scroll">${a}</div>
    <footer class="ds-insp-foot">
      ${t.statusBanner?`<div class="ds-q-status" role="status">${B(t.statusBanner)}</div>`:""}
      <button type="button" class="ds-cta-primary" data-ds-export-prompt ${e.length===0?"disabled":""}>
        Copy Prompt · ${e.length} item${e.length===1?"":"s"}
      </button>
      <div class="ds-foot-row">
        <button type="button" class="ds-cta-secondary" data-ds-export-zip ${e.length===0?"disabled":""}>Download .zip</button>
        ${t.workspaceAvailable?`<button type="button" class="ds-cta-secondary" data-ds-export-workspace ${e.length===0?"disabled":""}>Save to Workspace</button>`:""}
      </div>
      <div class="ds-foot-hint">Copying never clears or mutates your queue.</div>
    </footer>
  `}const dl=new Map(_o.map(t=>[t.id,t])),hl=new Map($r.minigames.map(t=>[t.id,{instrumentCode:t.instrumentCode,physicalPrinciple:t.physicalPrinciple}])),pl=["carina_rift_nebula","fomalhaut_glare_well","asterism_drift_01","compact_binary_scale","einstein_cross_quasar"];function ml(t){const e={},a=[],s=[];for(const o of t){const i=dl.get(o);if(!i)continue;const r=hl.get(i.minigameId),n=`proof_${i.id}`;e[i.id]="clean",a.push(n),s.push({id:n,targetId:i.id,instrumentCode:r?.instrumentCode??"OPT",title:i.label,principle:r?.physicalPrinciple??i.postScanEcho?.dossierFinding??i.description,snippet:i.postScanEcho?.dossierFinding??i.description,grade:"clean"})}return{decodedGrades:e,proofFragments:a,proofDossier:s}}class ul{constructor(e){this.ui=e}haltAllSurfaces(){const e=this.ui.parts;e.timers.cancelAll(),e.dialogueFeed.clearReplyBeatTimer(),e.prologue.clearTimers(),e.sky.clearTimers(),e.comms.cancelProactiveTimer(),e.dreamCtl.clearTimers(),e.voice.stop(),e.instrument.isDiving=!1,e.instrument.activeTargetId=null,e.instrument.tearDown(),e.instrument.hideBrief(),e.minigameHost.setPaused(!1),e.r.showcase.setMinigameBackdropMode(null),e.r.showcase.setActive(!1);const a=e.root.querySelector("#minigame-overlay");a&&(a.classList.add("hidden"),delete a.dataset.minigameId),e.comms.closeSiblingComms(),e.comms.hideCommsToast();const s=e.root.querySelector("#comms-panel");s&&delete s.dataset.ltCommsKnot,e.root.querySelector("#future-panel")?.classList.add("hidden"),e.dreamCtl.hideOverseerPanel(),e.wakeupCanvas.setActive(!1),e.hibernationInterlude.hide(),e.endgameCinema.hide(),e.endingView.hide(),e.signalComposerView.close(),e.dreamWorld.setActive(!1),e.r.dream.setActive(!1)}applyEndgameState(e){const a=this.ui.parts,s=Jo.shifts.flatMap(l=>l.requiredTargets),o=Jo.shifts.filter(l=>l.shift<=5).flatMap(l=>l.requiredTargets),i=e==="cold_complete"?{humanity:22,maxHumanity:36,prunedPersonas:["phantom_spouse","phantom_younger_self","phantom_parent","phantom_afternoon_stranger"],anomalyProgress:96,opticalFidelity:.96,primarySiblingH:76,secondarySiblingFound:!0,targetIds:_o.map(l=>l.id),endingId:"ending_cold_complete",variant:"cold_complete"}:e==="whole_incomplete"?{humanity:90,maxHumanity:90,prunedPersonas:[],anomalyProgress:56,opticalFidelity:.55,primarySiblingH:26,secondarySiblingFound:!1,targetIds:[...new Set([...o,"epoch_trajectory_seam"])],endingId:"ending_whole_incomplete",variant:"incomplete"}:{humanity:72,maxHumanity:72,prunedPersonas:["phantom_afternoon_stranger"],anomalyProgress:84,opticalFidelity:.72,primarySiblingH:48,secondarySiblingFound:!0,targetIds:[...new Set([...s,...pl])],endingId:"ending_sweet_spot",variant:"warm_complete"},{decodedGrades:r,proofFragments:n,proofDossier:d}=ml(i.targetIds);return a.store.devPatch({shift:6,mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1,elapsedRealYears:27.5,scannedAnomalyIds:[...i.targetIds],decodedMinigameTargets:[...i.targetIds],decodedGrades:r,proofFragments:n,proofDossier:d,dreamPersonaCache:["phantom_spouse","phantom_younger_self","phantom_parent","phantom_afternoon_stranger"],prunedPersonas:i.prunedPersonas,humanity:i.humanity,maxHumanity:i.maxHumanity,opticalFidelity:i.opticalFidelity,anomalyProgress:i.anomalyProgress,primarySiblingH:i.primarySiblingH,secondarySiblingFound:i.secondarySiblingFound,wavelengthNm:1460,composedSignal:null,endingId:i.endingId,endingVariant:i.variant}),i.endingId}jumpToScene(e,a={}){const s=Ki(e);if(!s)return;const o=this.ui.parts;if(s.typeId==="overseer"&&s.briefingPhase&&o.store.getState().mode==="boot"&&o.bootView.getVisualMode()==="prologue_wakeup")return o.wakeupCanvas.setPhase(s.briefingPhase),o.voice.stop(),s;switch(this.haltAllSurfaces(),s.id){case"opening":return o.prologue.enterPrologueBreath(),o.store.devPatch({mode:"boot",introStage:"prologue",activeTargetId:null,overseerAuditActive:!1}),s;case"intake":return o.prologue.startPrologueAssistant(),o.store.devPatch({mode:"boot",introStage:"prologue",activeTargetId:null,overseerAuditActive:!1}),o.voice.stop(),s;case"overseer_handoff":return o.root.querySelector("#optics-layer")?.classList.add("hidden"),o.root.querySelector("#dream-layer")?.classList.add("hidden"),o.r.optics.setAmbientDrift(!1),o.r.optics.setActive(!1),o.r.dream.setActive(!1),o.wakeupCanvas.setPhase("anim_handoff_static"),o.wakeupCanvas.setActive(!0),o.bootView.showHandoff(),o.store.devPatch({mode:"boot",introStage:"prologue",activeTargetId:null,overseerAuditActive:!1}),o.voice.stop(),s;case"title":return o.prologue.enterTitleOverlay(!0),o.store.devPatch({mode:"boot",introStage:"title",activeTargetId:null,overseerAuditActive:!1}),s;case"overseer_audit":return o.r.optics.setAmbientDrift(!1),o.dreamWorld.setActive(!1),o.dreamCtl.setDreamSubmode("dialogue"),o.store.devPatch({mode:"dream_2d",introStage:"complete",activeTargetId:null,activeDreamPersonaId:"phantom_spouse",overseerAuditActive:!0}),o.dreamCtl.startDreamDialogue("dream_shift1_audit"),o.dreamCtl.triggerOverseerInterrogation("overseer_interrogation"),o.voice.stop(),s;case"comms_future_echo":return o.r.optics.setAmbientDrift(!1),o.store.devPatch({mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1}),o.comms.cancelProactiveTimer(),o.comms.openFutureHumanityEcho(),o.voice.stop(),s}if(s.typeId==="overseer"&&s.briefingPhase)return o.root.querySelector("#optics-layer")?.classList.add("hidden"),o.root.querySelector("#dream-layer")?.classList.add("hidden"),o.r.optics.setAmbientDrift(!1),o.r.optics.setActive(!1),o.r.dream.setActive(!1),o.prologue.startPrologueWakeup(),o.wakeupCanvas.setPhase(a.briefingPhase??s.briefingPhase),o.store.devPatch({mode:"boot",introStage:"prologue",activeTargetId:null,overseerAuditActive:!1}),o.voice.stop(),s;if(s.typeId==="sky"){const i=a.shift??s.shift??o.store.getState().shift;return o.r.optics.setAmbientDrift(!1),o.store.devPatch({mode:"waking_3d",introStage:"complete",shift:i,activeTargetId:null,overseerAuditActive:!1}),o.comms.cancelProactiveTimer(),s}if(s.typeId==="comms"&&s.commsKnot){o.r.optics.setAmbientDrift(!1),o.store.devPatch({mode:"waking_3d",introStage:"complete",shift:s.commsKnot==="shift2_wake"?2:1,activeTargetId:null,overseerAuditActive:!1}),o.comms.cancelProactiveTimer();const i=o.root.querySelector("#comms-panel");return i&&(i.classList.remove("hidden"),i.dataset.ltCommsKnot=s.commsKnot),o.root.querySelector(".stage")?.classList.add("is-comms-open"),o.comms.activeCommsSnapshot=o.comms.commsDialogue.startKnot(s.commsKnot),o.comms.updateCommsHeader(),o.comms.renderCommsDialogue(),o.voice.stop(),s}if(s.typeId==="dream_dialogue"&&s.personaId){const i=a.personaId??s.personaId,r=o.store.getState(),n=r.prunedPersonas.filter(p=>p!==i),d=!!a.pruned,l=d?[...n,i]:n;o.r.optics.setAmbientDrift(!1),o.dreamWorld.setActive(!1),o.dreamCtl.hideOverseerPanel(),o.dreamCtl.setDreamSubmode("dialogue"),o.store.devPatch({mode:"dream_2d",introStage:"complete",activeTargetId:null,activeDreamPersonaId:i,prunedPersonas:l,overseerAuditActive:!1,lastAuditOutcome:"none"});const c=i==="phantom_spouse"||i==="phantom_younger_self",h=c?ei(Math.max(1,r.shift),i):i==="phantom_parent"?ei(Math.max(2,r.shift),i):"dream_shift1_audit";return o.dreamCtl.startDreamDialogue(h,!c&&i!=="phantom_parent"),o.r.dream.setState(r.humanity,d,!1,i,"base"),o.r.dream.triggerEntranceReveal?.(.9),o.voice.stop(),s}if(s.typeId==="dream_hub")return o.r.optics.setAmbientDrift(!1),o.dreamCtl.hideOverseerPanel(),o.dreamCtl.setDreamSubmode("cloud"),o.store.devPatch({mode:"dream_2d",introStage:"complete",shift:a.shift??s.shift??1,activeTargetId:null,overseerAuditActive:!1,lastAuditOutcome:"none"}),o.dreamCtl.lastDreamCloudConfigSig="",o.dreamCtl.configureDreamWorldFromState(o.store.getState()),o.dreamWorld.resetCamera(),o.dreamWorld.setActive(!0),o.r.dream.setActive(!1),s;if(s.typeId==="minigames"&&s.minigameId){const i=s.minigameId,r=o.r.optics.getAnomalySpecs().find(c=>c.minigameId===i)??o.r.optics.getAnomalySpecs()[0];if(!r)return s;o.r.optics.setAmbientDrift(!1),o.instrument.isDiving=!1,o.instrument.activeTargetId=r.id;const n=ps(i);o.root.querySelector("#minigame-layer")?.classList.remove("hidden");const l=o.root.querySelector("#minigame-overlay");if(l){l.classList.remove("hidden"),l.dataset.minigameId=i;const c=l.querySelector("#mg-instrument-title");c&&(c.textContent=n.title)}return o.store.devPatch({mode:"waking_3d",introStage:"complete",activeTargetId:r.id,overseerAuditActive:!1}),o.r.showcase.enterTarget(r,o.store.getState().opticalFidelity),o.instrument.withPullbackSuppressed(()=>{o.minigameHost.launch(r,i,void 0,{iterationIndex:r.preferredVariantIndex,briefingHoldMs:0})}),s}if(s.typeId==="cryo")return o.r.optics.setAmbientDrift(!1),o.store.devPatch({mode:"waking_3d",introStage:"complete",activeTargetId:null,overseerAuditActive:!1}),o.comms.cancelProactiveTimer(),o.hibernationInterlude.play({yearsSlept:5.2,totalYearsElapsed:5.2,nextShift:2,nextTitle:"Dust Penetration",monthsLeft:20,humanity:o.store.getState().humanity,persist:!0}),s;if(s.typeId==="endgame"&&s.endingMode){switch(o.r.optics.setAmbientDrift(!1),s.endingMode){case"composer":{this.applyEndgameState("sweet_spot"),o.signalComposerView.open();break}case"cinema_warm":{const i=this.applyEndgameState("sweet_spot");o.store.recordEnding(i,"warm_complete"),o.endgameCinema.play({state:o.store.getState(),endingId:i,phase:"both",showDevControls:!0,onComplete:()=>o.endingView.show(o.store.getState(),i)});break}case"cinema_cold":{const i=this.applyEndgameState("cold_complete");o.store.recordEnding(i,"cold_complete"),o.endgameCinema.play({state:o.store.getState(),endingId:i,phase:"both",showDevControls:!0,onComplete:()=>o.endingView.show(o.store.getState(),i)});break}case"ending_sweet_spot":{const i=this.applyEndgameState("sweet_spot");o.store.recordEnding(i,"warm_complete"),o.endingView.show(o.store.getState(),i);break}case"ending_cold_complete":{const i=this.applyEndgameState("cold_complete");o.store.recordEnding(i,"cold_complete"),o.endingView.show(o.store.getState(),i);break}case"ending_whole_incomplete":{const i=this.applyEndgameState("whole_incomplete");o.store.recordEnding(i,"incomplete"),o.endingView.show(o.store.getState(),i);break}}return s}return s}jumpToArea(e,a={}){const s=ls(e)[0];if(s){if(e==="dream_dialogue"&&a.personaId){const o=ls(e).find(i=>i.personaId===a.personaId)??s;this.jumpToScene(o.id,a);return}this.jumpToScene(s.id,a)}}slewToSkyTarget(e){const a=this.ui.parts;a.r.optics.setAmbientDrift(!1),a.r.optics.slewToAnomaly(e)}setWarmth(e){const a=this.ui.parts,s=Math.max(10,Math.min(90,Math.round(e))),o=a.store.getState();if(a.store.devPatch({humanity:s,maxHumanity:Math.max(o.maxHumanity,s)}),a.minigameHost.isActive()&&a.instrument.withPullbackSuppressed(()=>a.minigameHost.updateSignalProfile(s,o.opticalFidelity)),o.mode==="dream_2d"&&a.dreamCtl.dreamSubmode==="dialogue"){const i=o.activeDreamPersonaId||"phantom_spouse";a.r.dream.setState(s,o.prunedPersonas.includes(i),o.overseerAuditActive,i,"base")}}setShift(e){const a=Math.max(1,Math.min(6,Math.round(e))),s=this.ui.parts;s.r.optics.setAmbientDrift(!1),s.store.devPatch({mode:"waking_3d",introStage:"complete",shift:a,activeTargetId:null,overseerAuditActive:!1}),s.comms.cancelProactiveTimer()}setBriefingPhase(e){const a=this.ui.parts;a.wakeupCanvas.setPhase(e),a.store.devPatch({mode:"boot"})}setDreamPersona(e,a){this.jumpToArea("dream_dialogue",{personaId:e,pruned:a})}}function ea(t){return Er.replace("uniform float uTime;","uniform float uTime, uPreviewStrength;").replace("// ANOMALY_STUDY",`
      vec3 proposal;
      float clock = phaseTime * 0.62;
      float growth = 0.54 + 0.72 * phaseGain;
      ${t}
      anomalyAdd = mix(anomalyAdd, growth * proposal, uPreviewStrength);
    `)}const fl={sky_eclipse:ea(`
    vec2 p = mat2(0.94, 0.342, -0.342, 0.94) * ocular;
    p.y *= 1.65;
    float r = length(p);
    float a = atan(p.y, p.x + 0.0001);
    float orbit = r - 0.34 + 0.04 * sin(a * 2.0 + clock);
    float arc = 0.5 + 0.5 * cos(a * 3.0 - clock * 3.0 + 34.0 * orbit);
    float dust = pow(0.5 + 0.5 * cos(126.0 * orbit + 2.0 * sin(5.0*a-clock)), 5.0);
    float flare = exp(-abs(orbit) * 11.0) * (0.25 + 2.2 * arc * dust);
    proposal = mix(iceCol, goldCol, smoothstep(-0.2,0.2,p.x)) *
      (flare + 3.2 * exp(-abs(orbit) * 172.0)) - col * (1.0 - smoothstep(0.25, 0.33, r));
  `),sky_veil:ea(`
    float x = dot(d, apexU) * 6.0;
    float y = dot(d, apexV) * 4.0;
    float fold = sin(x * 1.9 + clock) * 0.63 + 0.26 * sin(x * 4.3 - clock);
    float height = sin(y * 2.7 + fold + clock * 0.6);
    float strand = x * 71.0 + 7.0 * sin(x * 5.2 + clock) + 2.5 * y;
    float ribs = pow(0.5 + 0.5 * sin(strand), 4.0);
    float hem = exp(-abs(height) * 36.0);
    vec3 silk = mix(vec3(0.18, 1.0, 0.78), vec3(0.62, 0.34, 1.0), smoothstep(0.0,0.8,height));
    proposal = silk * ((0.24 + ribs) * exp(-abs(height) * 2.7) *
      smoothstep(-0.05, 0.09, height) + hem * 1.65);
  `),sky_fossil:ea(`
    float bearing = apexPhi + 0.15 * sin(7.0 * apexTheta + clock);
    float contour = (apexTheta + 0.038*sin(bearing*6.0 + clock) +
      0.016*cos(bearing*11.0 - clock)) * 14.0 - clock;
    float line = abs(fract(contour) - 0.5);
    float pitch = abs(fract(bearing * 33.0 / 6.2831853) - 0.5);
    float bead = exp(-line * line * 230.0 - pitch * pitch * 150.0);
    float ridge = exp(-line * 39.0) * (0.35 + smoothstep(0.15,0.33,pitch));
    proposal = mix(goldCol, iceCol, fract(contour * 0.21)) *
      (1.9 * ridge + 3.7 * bead + 0.16 * exp(-line * 6.0));
  `),sky_needles:ea(`
    vec3 cell = fract(d * 7.0 + vec3(0.0, clock*0.14, 0.0)) - 0.5;
    vec3 ray = abs(cell);
    vec3 streaks = exp(-ray * 80.0) * exp(-ray.yzx * 6.0);
    float spark = dot(streaks, vec3(1.0));
    float wave = pow(0.5 + 0.5 * cos(dot(floor(d * 7.0),vec3(3.0,5.0,1.0)) + clock*3.0), 3.0);
    proposal = mix(iceCol, vec3(1.0,0.52,0.23), wave) *
      (spark * (1.2 + wave * 4.0) + 0.08 * primarySeam);
  `)},{cos:vl,sin:gl,PI:yl}=Math,ha=yl*2;new A(8835826);const Qi={transparent:!0,depthWrite:!1,blending:Mt,toneMapped:!1};function qo(){let t=1419;return()=>(t=1664525*t+1013904223>>>0)/4294967296}function Ia(t,e,a=0,s=0,o=0){return t.add(e),e.position.set(a,s,o),e}function bl(t,e,a,s){return Ia(t,new U(new ot(e,a,8,192),s))}function xl(t,e,a,s,o=0){const i=new Io({...Qi,color:16764295,opacity:.8});return Ia(t,new Co(Sl(e,a,s,o),i))}function wl(t,e,a,s,o,i,r,n,d=0,l=!0){const c=[];for(let u=0;u<a;u++){const m=new Pt,f=d+ha*u/a+r/2,v=ha/a-r,g=Math.min(r*.22,v*.13);m.absarc(0,0,o,f,f+v,!1),m.absarc(0,0,s,f+v-g,f+g,!0),m.closePath();const y=new _t(m,{depth:i,bevelSize:n,bevelThickness:n,bevelSegments:2,curveSegments:Math.max(2,Math.ceil(v*16))}).translate(0,0,-i/2),b=y.index?y.toNonIndexed():y;b!==y&&y.dispose(),b.hasAttribute("normal")||b.computeVertexNormals();const w=b.getAttribute("position"),S=new zs(new Float32Array(w.count*2),2);for(let P=0;P<w.count;P++){const z=w.getX(P),T=w.getY(P);S.setXY(P,Math.hypot(z,T)*.68+w.getZ(P)*.42,Math.atan2(T,z)*5/ha)}c.push(b.setAttribute("uv",S))}const h=Do(c);if(c.forEach(u=>u.dispose()),!h)throw new Error("Incompatible probe casting geometry");const p=Ia(t,new U(h,e));return p.receiveShadow=p.castShadow=l,p}const Hs={attach:Ia,additive:Qi,casting:wl,ring:bl,vernier:xl};function kl(t){return new Be().setAttribute("position",new ze(t,3))}function Sl(t,e,a,s){const o=[];for(let i=0;i<e;i++){const r=i*ha/e,n=a*(i%10===0?1:i%5===0?.62:.28);for(const d of[t,t-n])o.push(d*vl(r),d*gl(r),s)}return kl(o)}new A(7329462);function Ml(t){return()=>{const e=new Set;t.traverse(a=>{if(a instanceof U||a instanceof Pa||a instanceof Ie||a instanceof Nr){e.add(a.geometry).add(a.material);for(const s of Object.values(a.material))s instanceof Ur&&e.add(s)}}),e.forEach(a=>a.dispose()),t.removeFromParent().clear()}}const Pl=`float hash(vec2 p){
    vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));
    h+=dot(h,h.yzx+19.19);
    return fract((h.x+h.y)*h.z);
  }
  float grain(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  float cloud(vec2 p){return .54*grain(p)+.27*grain(p*2.7)+.13*grain(p*6.8)+.06*grain(p*17.);}`;function _l(){const t={time:{value:0},cold:{value:0},exposure:{value:1},warmth:{value:0}},e=new U(new W(2,2),new ke({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 p; void main(){
        p=(position.xy+projectionMatrix[2].xy)*vec2(projectionMatrix[1].y/projectionMatrix[0].x,1.);
        gl_Position=vec4(position.xy,.9999,1.);
      }`,fragmentShader:`${Pl} varying vec2 p; uniform float time,cold,exposure,warmth;
      float stars(vec2 q,float threshold){
        vec2 cell=floor(q);
        vec2 d=(fract(q)-.18-.64*vec2(hash(cell+17.),hash(cell-8.)))/max(fwidth(q),vec2(.02));
        float r=dot(d,d),s=hash(cell);
        return smoothstep(threshold,1.,s)*(exp(-1.7*r)+.073*exp(-.12*r))*(.89+.11*sin(time*.45+s*1723.));
      }
      void main(){
        vec2 q=vec2(p.x,p.y-.29*p.x)*vec2(1.7,4.2);
        float fold=cloud(q*.61+time*.003); q.y+=1.8*fold-.92;
        float dust=cloud(q+fold*2.);
        float veil=exp(-abs(q.y)*.87)*pow(dust,2.)*(.25+cloud(q*4.3));
        vec3 hue=mix(vec3(.4,.126,.041),vec3(.027,.18,.27),cold)+warmth*vec3(.17,.064,.01);
        vec3 sky=vec3(.008,.009,.017)+hue*(veil+.059*exp(-dot(p,p)));
        sky+=mix(vec3(1.,.82,.61),vec3(.63,.87,1.),cold)*(stars(p*43.,.955)+.52*stars(p*98.,.974));
        // Keep one output level of dither through the fade, including sub-byte exposures.
        float jitter=(hash(gl_FragCoord.xy)-.5)*max(1./255.,.009*exposure);
        gl_FragColor=vec4(exposure>0.?exposure*sky+jitter:vec3(0.),1.);
      }`}));return e.renderOrder=-10,e.frustumCulled=!1,{mesh:e,dispose:Ml(e),update({t:a,cold:s,exposure:o=1,warmthBoost:i=0}){t.time.value=a,t.cold.value=s,t.exposure.value=Math.max(0,o),t.warmth.value=i}}}const{attach:It,additive:Il}=Hs,ho={...Il,premultipliedAlpha:!0},Ht=`
  uniform float time, power, zeiss, focus;
  uniform bool composite;
  float sq(float x){return x*x;}
  vec3 brass(){return mix(vec3(1.,.61,.26),vec3(.21,.74,1.),zeiss);}
  vec3 pearl(){return mix(vec3(1.,.89,.68),vec3(.72,.93,1.),zeiss);}
  vec4 glow(vec3 rgb){
    vec3 c=clamp(power*rgb,0.,1.);
    return vec4(c,composite?max(c.r,max(c.g,c.b)):0.);
  }
  float line(float d,float w){
    float px=max(.00001,.6*fwidth(d));
    return 1.-smoothstep(w-px,w+px,abs(d));
  }
  float tick(float x,float w){
    float px=max(.001,fwidth(x));
    return (1.-smoothstep(w-.55*px,w+.55*px,abs(fract(x+.5)-.5)))*(1.-smoothstep(.59,1.22,px));
  }
  vec3 studio(vec3 r){
    float key=exp(-sq(3.9*(r.x+.43*r.y+.31)));
    float strip=exp(-sq(16.*(r.y-.23*r.x-.38)));
    float rim=exp(-sq(6.*(r.z+.45)));
    return pearl()*(.09+.84*key+1.5*strip)+vec3(.49,.74,1.)*(rim+.11*(r.y+1.));
  }`,Ca=`
  varying vec2 coord;
  varying vec3 P,N,V,localEye;
  void main(){
    P=position; coord=uv;
    N=normalMatrix*normal;
    vec4 v=modelViewMatrix*vec4(position,1.);
    V=-v.xyz;
    localEye=transpose(mat3(modelViewMatrix))*V;
    gl_Position=projectionMatrix*v;
  }`;function li(t){return new Ao(t.map(([e,a])=>new st(e,a)),224).rotateX(Math.PI/2)}function Cl(t,e){const a=new ke({uniforms:e,vertexShader:Ca,fragmentShader:`${Ht}
      varying vec2 coord;
      varying vec3 P,N,V;
      void main(){
        float r=length(P.xy), z=P.z, a=coord.x;
        vec3 n=normalize(N), eye=normalize(V);
        float grip=smoothstep(3.43,3.49,r);
        float flute=a*180.;
        float detail=1.-smoothstep(.35,1.,fwidth(flute));
        vec3 tangent=normalize(cross(n,eye)+vec3(.00001));
        n=normalize(n+.34*grip*detail*sin(6.283185*flute)*tangent);
        vec3 flash=studio(reflect(-eye,n));
        float graze=sq(1.-abs(dot(n,eye)));
        float brush=.045*sin(382.*(r+z))/(1.+fwidth(r+z)*65.);
        float lip=max(line(r-2.758,.042),line(r-3.264,.038))*step(.74,z);
        float band=max(max(lip,line(z+.83,.057)),line(z-.42,.038));
        float scale=step(.8,z)*step(2.82,r)*step(r,3.19);
        vec3 alloy=mix(vec3(.12,.145,.19),mix(brass(),pearl(),.24),max(band,.18*scale));
        vec3 c=alloy*(.23+flash+brush)+pearl()*(graze*.19+.22*sq(flash.r));
        c*=1.-grip*(.26+.26*detail*cos(6.283185*flute));
        float ticks=max(tick(a*360.,.10)*smoothstep(3.03,3.09,r),tick(a*72.,.038)*step(2.96,r));
        ticks=max(ticks,tick(a*12.,.009)*step(2.87,r));
        float vernier=tick(a*132.,.07)*step(r,2.935)*step(abs(fract(a*12.+.5)-.5),.31);
        c=mix(c,pearl()*.96,max(ticks,vernier)*scale);
        c+=brass()*line(r-2.954,.004)*scale*.66;
        c+=pearl()*tick(a*4.,.004)*step(3.31,r)*step(.61,z);
        // Concentric tool marks and a recessed six-screw retaining plate on the reverse.
        float back=step(z,-1.31);
        float race=line(r-2.37,.13);
        vec2 seat=vec2(r-2.37,(fract(a*6.+.5)-.5)*2.48);
        float screw=length(seat);
        vec3 plate=c*(.48+.034*cos(r*162.)-.23*race);
        plate+=brass()*(.39*line(abs(r-2.37)-.13,.009)+.57*line(screw-.075,.012));
        plate+=pearl()*.26*line(screw,.061)*(1.-line(seat.x+.52*seat.y,.014));
        c=mix(c,plate,back);
        gl_FragColor=vec4(c*power,1.);
      }`}),s=li([[0,-1.34],[2.67,-1.34],[2.73,-1.39],[2.91,-1.39],[3,-1.3],[3,-1.08],[3.25,-1.08],[3.31,-1.02],[3.31,-.9],[3.39,-.87],[3.39,-.79],[3.28,-.75],[3.28,-.64],[3.47,-.64],[3.54,-.58],[3.54,.19],[3.47,.26],[3.29,.26],[3.29,.35],[3.4,.4],[3.4,.45],[3.36,.51],[3.36,.65],[3.31,.71],[2.67,.71],[2.64,.67],[2.64,-1.16],[0,-1.16]]);It(t,new U(s,a));const o=li([[2.65,.71],[3.26,.71],[3.3,.77],[3.3,.88],[3.26,.92],[3.22,.92],[3.18,.87],[3.18,.85],[2.82,.85],[2.8,.89],[2.79,.93],[2.74,.93],[2.705,.89],[2.705,.84],[2.65,.84],[2.62,.8],[2.62,.75],[2.65,.71]]);return It(t,new U(o,a))}function Tl(t,e){const a=new ke({uniforms:e,side:Ze,vertexShader:`
      uniform float focus;
      varying vec2 coord;
      varying vec3 V,N;
      void main(){
        // Concentrate the first row and column of vertices on the metal bevel.
        coord=max(vec2(0.),(uv-vec2(.052,.026))/vec2(.948,.974));
        float inner=1.81+.47*focus+.12*(coord.x-.38)*(coord.x-.38);
        float r=mix(inner,2.82,coord.y);
        float a=.706*coord.x+.76*(r-2.82)+.14*focus;
        vec2 radial=vec2(cos(a),sin(a));
        vec2 tangent=vec2(-radial.y,radial.x);
        vec2 bevel=1.-step(vec2(.001),coord);
        vec3 p=vec3(r*radial,.35-.11*coord.x-.04*coord.y-.012*max(bevel.x,bevel.y));
        mat4 m=modelViewMatrix*instanceMatrix;
        vec4 v=m*vec4(p,1.);
        V=-v.xyz;
        N=mat3(m)*vec3((.13-.6*bevel.x)*tangent+(.67*bevel.x-.61*bevel.y-.11)*radial,1.);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`${Ht}
      varying vec2 coord;
      varying vec3 V,N;
      void main(){
        vec3 n=normalize(N), eye=normalize(V);
        vec3 flash=studio(reflect(-eye,n));
        float d=min(coord.x,coord.y);
        float edge=line(d,.009);
        float occlusion=1.-smoothstep(.5,.75,coord.x)*.83;
        vec3 c=vec3(.041,.059,.093)+flash*(.10+.16*coord.y);
        c*=occlusion*(1.-.72*smoothstep(.55,1.,coord.y));
        c+=edge*(pearl()*.36+.38*flash)+vec3(.04,.33,.41)*exp(-coord.y*13.);
        gl_FragColor=vec4(c*power,1.);
      }`}),s=It(t,new ce(new W(1,1,16,24),a,12));for(let o=0;o<12;o++)s.setMatrixAt(o,new Pe().makeRotationZ(o*Math.PI/6));return s.boundingSphere=new Vr(new ue,3),s}function Al(t,e){const a=qo(),s=new Ti(Uint8Array.from({length:256*256*2},()=>a()*256),256,256,Ai);s.wrapS=s.wrapT=To,s.magFilter=tt,s.minFilter=zi,s.generateMipmaps=s.needsUpdate=!0,It(t,new U(new Xe(2.66,160),new ke({uniforms:{...e,grain:{value:s}},vertexShader:Ca,fragmentShader:`${Ht}
      varying vec3 P,localEye;
      uniform sampler2D grain;
      vec2 dust(vec2 p){return texture2D(grain,p/256.).rg-.5;}
      mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
      vec2 gas(vec2 p){
        mat2 m=mat2(1.63,1.31,-1.31,1.63);
        vec2 f=.58*dust(p);
        p=m*p; f+=.32*dust(p+f);
        p=m*p; f+=.19*dust(p+f);
        p=m*p; f+=.11*dust(p);
        return f+.062*dust(m*p);
      }
      void main(){
        vec2 ray=normalize(localEye).xy;
        vec2 p=(P.xy+.79*ray)*.59;
        vec2 q=spin(-.49-time*.017)*p*vec2(.91,1.18);
        float r=length(q);
        vec2 curl=spin(1.8*r+.021*time)*q;
        vec2 flow=gas(curl*3.1+.083*time);
        vec2 hot=gas(9.*curl+2.6*flow+.58*ray-.057*time);
        vec2 cold=gas(17.*q-3.1*flow-.95*ray+.043*time);
        float ring=r-.685+.21*flow.x+.119*hot.y+.036*cold.x;
        float folds=ring+.05*hot.x-.042*cold.y+.052*q.x;
        float veil=exp(-sq(3.9*ring));
        float lace=exp(-abs(folds)*39.)+.68*exp(-abs(ring+.099)*52.);
        float jets=sq(.67+hot.y+.42*flow.y);
        vec3 c=vec3(.006,.011,.036)+vec3(.055,.058,.17)*sq(.63+cold.y);
        c+=mix(vec3(.73,.071,.055),vec3(1.,.51,.19),(1.-smoothstep(-.12,.07,ring)))
           *(.52*veil+.55*lace)*jets;
        float lagoon=r-.36+.118*flow.y+.092*hot.x;
        vec3 ion=mix(vec3(.012,.19,.44),vec3(.046,1.,.75),smoothstep(-.36,.34,flow.x+hot.y));
        c+=ion*(.52*exp(-sq(lagoon*3.8))+.43*exp(-abs(lagoon)*22.))*(.77+cold.x);
        c+=vec3(.42,.93,1.)*exp(-r*5.2)*(.61+.51*hot.y);
        c*=1.-.78*smoothstep(.15,.55,cold.y+.41*flow.x);
        c+=vec3(.91,.97,1.)*(1.8*exp(-r*118.)+.44*exp(-r*18.));
        c+=vec3(.36,.63,.94)*exp(-abs(q.y)*265.-abs(q.x)*9.);
        gl_FragColor=vec4(c*power*(1.-smoothstep(2.27,2.64,length(P.xy))),1.);
      }`})),0,0,-.64);const o=new Float32Array(530*3);for(let n=0;n<o.length;n+=3){const d=a()*Math.PI*2,l=2.45*Math.sqrt(a());o.set([l*Math.cos(d),l*Math.sin(d),a()*.78-.61],n)}const i=new Be().setAttribute("position",new zs(o,3)),r=It(t,new Ie(i,new ke({...ho,uniforms:e,vertexShader:`uniform float time; float sq(float x){return x*x;}
      varying vec3 heat;
      void main(){
        float s=fract(123.54*position.z);
        vec3 p=position;
        float a=time*(.021+.019*p.z);
        p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
        p.z+=.027*sin(time*.27+18.*s);
        vec4 v=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp((37.+181.*sq(sq(s)))*length(modelViewMatrix[0].xyz)/-v.z,2.,18.);
        heat=mix(vec3(.49,.81,1.),vec3(1.,.78,.53),fract(s*97.))*(.39+1.6*s*s);
      }`,fragmentShader:`${Ht}
      varying vec3 heat;
      void main(){
        vec2 p=abs(gl_PointCoord*2.-1.);
        float r=dot(p,p);
        float g=exp(-28.*r)+.16*exp(-4.*r)+.24*exp(-39.*min(p.x,p.y)-3.*r);
        gl_FragColor=glow(heat*g*(1.-smoothstep(.56,.94,r)));
      }`})));return r.renderOrder=2,s}function zl(t,e){for(const a of[!1,!0]){const s=a?3.32:3.76,o=a?.78:.55,i=new at(s,160,40,0,Math.PI*2,0,Math.asin(2.66/s)).rotateX(Math.PI/2).translate(0,0,o-Math.sqrt(s*s-2.66*2.66)),r=It(t,new U(i,new ke({uniforms:e,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,defines:{PRIMARY:a?1:0},vertexShader:Ca,fragmentShader:`${Ht}
        varying vec3 P,N,V;
        void main(){
          vec3 n=normalize(N), eye=normalize(V);
          vec3 r=reflect(-eye,n);
          float angle=clamp(dot(n,eye),0.,1.);
          float edge=1.-angle;
          // Round-trip phase through MgF2 (n=1.38), sampled at 640, 535 and 450 nm.
          float path=2.*(315.+29.*P.y+53.*float(PRIMARY))*sqrt(1.38*1.38-1.+angle*angle);
          vec3 phase=.5+.5*cos(6.283185*path/vec3(640.,535.,450.));
          vec3 film=mix(vec3(.48,.16,1.),vec3(.09,.97,.66),phase.g);
          film=mix(film,vec3(1.,.68,.22),phase.r*(1.-phase.b));
          vec2 b=mat2(.93,.367,-.367,.93)*r.xy+vec2(.72,-.22);
          float pane=line(b.x,.086)*line(b.y,.43)*(1.-line(b.y-.19,.016));
          pane+=line(b.x-.124,.012)*line(b.y,.43);
          float key=pane*smoothstep(-.05,.21,r.z)*(.53+.81*b.y);
          float rim=exp(-sq((r.z+.42)*13.))*smoothstep(-.17,.92,r.x);
          float fresnel=.026+.91*sq(edge)*edge;
          vec3 c=film*(.025+fresnel*(.32+.81*rim)+.13*sq(edge));
          c+=mix(film,pearl(),.69)*(.38*key+.18*rim*edge);
          c+=vec3(.36,.63,1.)*.053*exp(-sq(3.*(r.x-.43*r.y-.38)));
          float alpha=clamp(.042+fresnel+.25*key,.0,1.);
          gl_FragColor=vec4(c*power,max(alpha,max(c.r,max(c.g,c.b))*power))*(PRIMARY==1?1.:.32);
        }`})));r.renderOrder=a?4:3}}function Ll(t,e){const a=It(t,new U(new Ls(3.64,4.14,280),new ke({...ho,side:Ze,forceSinglePass:!0,uniforms:e,vertexShader:Ca,fragmentShader:`${Ht}
      varying vec3 P;
      void main(){
        float r=length(P.xy);
        float a=atan(P.y,P.x)/6.283185;
        float d=abs(fract(a*4.+.5)-.5);
        float arm=line(r-3.85,.007)*(1.-smoothstep(.24,.25,d));
        float bar=line(d-.245,.0019)*line(r-3.86,.068);
        float marks=tick(a*120.,.064)*line(r-3.947,.033)*step(d,.24);
        float zero=tick(a*4.,.0018)*line(r-3.876,.137);
        vec3 c=brass()*(arm*.62+marks*.49)+pearl()*(bar+zero)*.91;
        gl_FragColor=glow(c);
      }`})),0,0,.49),s=It(t,new U(new W(10.8,10.8),new ke({...ho,uniforms:e,vertexShader:`
      varying vec2 p;
      void main(){
        p=position.xy;
        vec4 v=modelViewMatrix[3];
        float s=length(modelViewMatrix[0].xyz), depth=-v.z;
        v.z-=4.2*s;
        v.xy=(v.xy+p*s)*(-v.z/depth);
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`${Ht}
      varying vec2 p;
      void main(){
        float r=length(p);
        if(r>=4.65) discard;
        vec3 tint=mix(vec3(.11,.38,.72),brass(),.5+.1*p.y);
        float halo=.23*exp(-abs(r-3.31)*3.)+.038*exp(-sq(r-3.4));
        gl_FragColor=glow(tint*halo*(1.-smoothstep(3.77,4.65,r)));
      }`})));return s.renderOrder=1,a}function $l(){const t=new O,e={time:{value:0},power:{value:1},zeiss:{value:0},focus:{value:0},composite:{value:!1}},a=Cl(t,e),s=Tl(t,e),o=Al(t,e);zl(t,e);const i=Ll(t,e),r=new Set;return t.traverse(n=>{(n instanceof U||n instanceof Ie)&&r.add(n.geometry).add(n.material)}),{root:t,update({t:n,mode:d,voiceLevel:l,az:c,el:h,zeissTint:p=0,transparentComposite:u=!1,reducedMotion:m}){const f=d==="hibernation",v=d==="radio",g=m?0:n*(f?.13:d==="wake"?1.32:1),y=m?0:Q.clamp(l,0,1);e.time.value=g,e.power.value=(f?.62:v?1.08:1)+.11*y,e.zeiss.value=Q.clamp(p,0,1),e.focus.value=.18+.17*Math.sin(g*.49)+.64*y,e.composite.value=u,t.scale.setScalar(f?.68:v?.87:1),t.rotation.set(h+.13+.03*Math.sin(g*.18),c-.32+.063*Math.sin(g*.23),-.16,"YXZ"),a.rotation.z=.25*e.focus.value,i.rotation.z=.21+.044*Math.sin(g*.27)},dispose(){s.dispose(),o.dispose(),r.forEach(n=>n.dispose()),r.clear(),t.removeFromParent().clear()}}}const{sin:bs,cos:El,PI:Rl}=Math,Dl=`
  varying vec3 P,N,V;
  void main(){
    P=position;
    N=normalMatrix*normal;
    vec4 p=modelViewMatrix*vec4(position,1.);
    V=-p.xyz;
    gl_Position=projectionMatrix*p;
  }`,Fl=`
  uniform sampler2D grain;
  uniform float time, cold, pulse, flash, age;
  varying vec3 P,N,V;
  float sq(float x){return x*x;}
  float bell(float x){return exp(-x*x);}
  vec3 gold(){return mix(vec3(1.,.57,.19),vec3(.14,.66,1.),cold);}
  vec3 ivory(){return mix(vec3(1.,.91,.73),vec3(.74,.97,1.),cold);}
  vec2 field(vec2 p){return texture2D(grain,p/256.).rg-.5;}
  vec2 mist(vec2 p){
    mat2 m=mat2(1.71,1.26,-1.26,1.71);
    vec2 f=.58*field(p);
    p=m*p; f+=.31*field(p+f);
    p=m*p; f+=.18*field(p-f);
    return f+.09*field(m*p);
  }
  // Premultiplied source-over keeps the same coverage over either sky canvas.
  vec4 light(vec3 c,float density){
    c=clamp(c,0.,1.);
    return vec4(c,clamp(max(density,max(c.r,max(c.g,c.b))),0.,1.));
  }
  float line(float d,float w){
    float px=max(.0001,.62*fwidth(d));
    return 1.-smoothstep(w-px,w+px,abs(d));
  }`;function ql(){const t=new O;let e=1419;const a=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,s=new Ti(Uint8Array.from({length:256*256*2},()=>a()*256),256,256,Ai);s.wrapS=s.wrapT=To,s.magFilter=tt,s.minFilter=zi,s.generateMipmaps=s.needsUpdate=!0;const o={grain:{value:s},time:{value:0},cold:{value:0},pulse:{value:0},flash:{value:0},age:{value:5}},i=new Set([s]);function r(l,c=!1,h=Dl){const p=new ke({uniforms:o,vertexShader:h,fragmentShader:Fl+l,transparent:c,premultipliedAlpha:!0,depthWrite:!c});return i.add(p),p}function n(l,c,h,p=0){i.add(c);const u=new U(c,h);return u.renderOrder=p,l.add(u),u}function d(l){let c,h=-1/0,p=!1;return{root:t,triggerFlare(){p=!0},update(u,m,f,v){(v||c!==void 0&&c>u)&&(h=-1/0),p&&!v&&(h=u),p=!1;const g=Math.min(5,u-h),y=c===void 0||c>u?1:u-c;c=v?void 0:u,o.time.value=v?0:u,o.cold.value=Q.clamp(f,0,1),o.pulse.value=v?0:Q.damp(o.pulse.value,Q.clamp(m,0,1),10,y),o.age.value=g,o.flash.value=(.24+.76*Q.smoothstep(g,0,.2))*Math.exp(-1.35*g)*(1-Q.smoothstep(g,3,5)),l(o.time.value)},dispose(){i.forEach(u=>u.dispose()),i.clear(),t.removeFromParent().clear()}}}return{root:t,mesh:n,shader:r,rig:d,resources:i,random:a}}const Ol=`
  float plasma(vec2 p,float speed){
    vec2 eddy=mist(p*vec2(.81,.89)+vec2(speed,.07*time));
    p.y+=.57*eddy.x;
    vec2 f=mist(p*vec2(2.4,4.7)+vec2(1.7*speed,0.)+eddy);
    float lane=p.y+.058*f.x;
    float braid=field(vec2(p.x*5.+speed*3.,lane*62.)).x;
    float hot=.61+1.38*eddy.y+1.04*f.x+.49*braid;
    float phase=7.8*lane+1.3*eddy.y;
    float detail=1.-smoothstep(.75,2.4,fwidth(phase));
    return sq(max(0.,hot))+.47*mix(.24,bell(2.2*sin(phase)),detail);
  }
  vec3 radiance(float e){
    vec3 base=mix(vec3(1.,.39,.046),vec3(.047,.32,1.),cold);
    vec3 c=base*e+gold()*(.65*e*e)+ivory()*(.23*e*e*e);
    return 1.-exp(-c);
  }
  void main(){
    vec2 p=P.xy;
    float x=p.x, y=p.y;
    float r=length(p), side=x/max(r,.001);
    float edge=r-1.63;
    float shadow=1.-smoothstep(-.012,.012,edge);
    float beam=exp(-.62*side);
    float power=1.+.27*pulse+.78*flash;
    float upper=smoothstep(-.09,.09,y);
    float lean=.13+.022*sin(time*.096);
    // The projected half-height falls continuously into the flat disk wings.
    float b=2.86-.75*sq(x+.044);
    float lift=sqrt(.5*(b+sqrt(b*b+1.12)));
    float offset=mix(.89,1.,upper)*lift*(1.-smoothstep(1.63,3.8,abs(x)));
    float spread=lean+(.026+.087*upper)*min(1.,lift);
    float height=(abs(y)-offset)/spread;
    float orbit=length(vec2(x,height));
    float path=orbit-2.16;
    float farGate=smoothstep(-1.41,.03,height)*(1.-smoothstep(3.,5.12,orbit));
    float depth=exp(-.78*max(0.,path))*smoothstep(-.45,.09,path);
    float az=atan(x,max(.01,height));
    float plume=plasma(vec2(az*4.3+1.6*orbit,orbit*1.77),time*.48);
    float back=farGate*(.30+1.12*plume)*depth*mix(.68,1.04,upper);
    // Higher-order narrow echo just outside the capture radius.
    float echo=bell((edge-.125-.035*upper)*34.);
    float lensed=back+.154*echo*(.68+plume);
    float rim=line(edge,.009)*2.65+.74*exp(-abs(edge)*42.);
    float fog=exp(-abs(edge)*3.1)*.23+.085*bell((abs(y)-offset)*1.82);
    fog+=.19*bell(y*3.)*bell((abs(x)-2.5)*.84);
    float farLight=(lensed+fog)*(1.-shadow)+rim;
    // Near-side plasma sweeps across the lower chord of the black shadow.
    float h=(-y-.105*bell(.55*x))/lean;
    float radius=length(vec2(x,h));
    float d=radius-2.13;
    float theta=atan(x,max(.02,h));
    float strand=plasma(vec2(theta*4.-radius*1.89,radius*1.47),-.76*time);
    float veil=smoothstep(-.47,.16,h)*(1.-smoothstep(3.2,5.08,radius));
    float band=smoothstep(-.16,.04,d)*exp(-.95*max(0.,d));
    float front=veil*band*(.56+1.25*strand);
    float flare=exp(-abs(y+.37)*7.-sq(x*.26))*.31*smoothstep(.04,.31,-y);
    float bridge=bell((abs(x)-2.36)*2.1)*bell(y*4.);
    front+=bridge*(.28+.28*strand);
    float doppler=exp(-.66*x/max(radius,1.));
    float energy=farLight*beam+(front+flare)*doppler;
    vec3 c=radiance(energy*power);
    c+=gold()*.081*exp(-abs(y+.33)*3.3)*bell(x*.28)*smoothstep(.08,.26,-y);
    c+=ivory()*.135*bell((y+.35)*26.)*bell(x*.28);
    // Expanding phase fronts share the capture radius as their origin.
    float wave=edge-1.46*age;
    float metric=line(wave,.007)+.63*line(wave+.24,.006)+.31*line(wave+.49,.005);
    float envelope=smoothstep(.02,.24,edge)*(1.-smoothstep(2.,3.2,edge));
    c+=ivory()*metric*envelope*(.39+.22*sin(14.*r-time*2.+side*6.));
    float fade=1.-smoothstep(4.14,5.07,r);
    gl_FragColor=light(c,shadow+.63*front+.4*back)*fade;
  }`,Bl=`
  void main(){
    vec3 n=normalize(N), eye=normalize(V), ref=reflect(-eye,n);
    float brush=.066*sin(P.y*246.)/(1.+60.*fwidth(P.y));
    float key=bell(3.1*(ref.x+.54*ref.y+.26));
    float strip=bell(11.*(ref.y-.28*ref.x-.36));
    float rim=sq(1.-clamp(dot(n,eye),0.,1.));
    vec3 brass=mix(vec3(.94,.61,.23),vec3(.71,.61,.43),cold);
    vec3 c=brass*(.16+.75*key+brush+.47*rim)+ivory()*(1.17*strip+.36*rim);
    gl_FragColor=vec4(c,1.);
  }`;function Wl(t,{mesh:e,shader:a}){const s=new O;t.add(s);const o=a(Bl),i=[[0,.13],[.12,.14],[.145,.17],[.13,.205],[.055,.23],[.043,.31],[.075,.33],[.069,.36],[.024,.374],[.009,.61],[0,.625]];for(const r of[-1,1]){const n=new Ao(i.map(([d,l])=>new st(d,l)),40);e(s,n,o).rotation.z=r>0?0:Rl}return e(s,new ot(.298,.015,8,96),o).rotation.y=.54,e(s,new ot(.244,.011,8,96),o).rotation.x=1.18,e(s,new Ee(.2),a(`
    void main(){
      vec3 n=normalize(N), eye=normalize(V);
      vec3 ray=refract(-eye,n,.67);
      float edge=1.-abs(dot(n,eye));
      float glint=bell((ray.y+.36*ray.x+.21)*12.);
      float spark=bell(length(P.xy+.21*ray.xy)*15.);
      vec3 c=mix(vec3(.08,.38,.55),ivory(),glint)*(.5+edge);
      c+=ivory()*spark*(1.6+pulse+flash);
      gl_FragColor=light(c,.47+.51*edge);
    }`,!0),3).scale.y=1.39,e(s,new Xe(.81,64),a(`
    void main(){
      float r=length(P.xy);
      float e=.45*exp(-r*6.)+.34*exp(-min(abs(P.x),abs(P.y))*71.-r*4.);
      gl_FragColor=light(ivory()*e*(1.+pulse+flash*3.),0.)*(1.-smoothstep(.5,.8,r));
    }`,!0),4).position.z=.16,s}function Hl(){const t=ql(),{root:e,mesh:a,shader:s,rig:o}=t,i=new O;e.add(i),a(i,new Xe(5.1,192),s(Ol,!0),1);const r=Wl(i,t);return o(n=>{i.rotation.z=.218+.027*bs(n*.14);const d=1.02-n*.087;r.position.set(3.72*El(d),-1.35*bs(d),3.46*bs(d)),r.rotation.set(.24,.38*bs(.53*n),-.54+n*.14),r.renderOrder=bs(d)<0?-1:2})}class Gl{constructor(e,a){this.getAudioEnergy=a,this.container=e,this.renderer=new zo({antialias:!0,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=jr,this.renderer.toneMapping=Lo,this.renderer.toneMappingExposure=1.14,this.renderer.domElement.className="vs-canvas vs-cosmic-canvas",Object.assign(this.renderer.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",cursor:"grab"}),this.container.appendChild(this.renderer.domElement),this.scene.add(new Li(16772825,5659768,.92)),this.keyLight=new Is(16772041,4.4),this.keyLight.position.set(4,6,4.5),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.scene.add(this.keyLight);const s=new Is(16760954,6.4);s.position.set(-5,1.2,-4),this.scene.add(s);const o=new Is(16751690,2.6);o.position.set(3,-2.2,-4),this.scene.add(o),this.backdrop=_l(),this.nebulaEye=$l(),this.gargantuaTidal=Hl(),this.scene.add(this.backdrop.mesh,this.nebulaEye.root,this.gargantuaTidal.root),this.scene.traverse(i=>{i instanceof U&&i.castShadow&&!i.customDepthMaterial&&(i.customDepthMaterial=this.shadowDepth)}),this.bindEvents(),this.resize()}container;renderer;scene=new qt;camera=new $o(34,16/9,.2,120);keyLight;shadowDepth=new Yr({depthPacking:Xr});lastW=0;lastH=0;lastDpr=0;backdrop;nebulaEye;gargantuaTidal;config={subject:"gargantua_tidal",mode:"hibernation",transparentBg:!0,frameAlignment:"center",zeissTint:.85};voicePulseEnabled=!0;dragging=!1;dragLastX=0;dragLastY=0;turn=0;tilt=0;mouseX=0;mouseY=0;az=0;el=0;curZoom=1;rafId=0;lastMs=0;worldTime=0;timeScale=1;liveAudio=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=()=>{this.dragging=!1,this.renderer.domElement.style.cursor="grab"};configure(e,a=!1){this.config={...e},this.turn=0,this.tilt=0,this.backdrop.mesh.visible=!e.transparentBg,this.renderer.setClearColor(0,e.transparentBg?0:1)}setTimeScale(e){this.timeScale=Number.isNaN(e)?1:Q.clamp(e,0,3)}getTimeScale(){return this.timeScale}setOrbit(e,a){this.turn=e,this.tilt=a}setVoicePulseEnabled(e){this.voicePulseEnabled=e}getSimulatedVoiceLevel(){if(!this.voicePulseEnabled)return 0;const e=this.worldTime,a=Math.max(0,Math.sin(e*1.15)*.65+.35),s=.5+.5*Math.sin(e*9.4+Math.sin(e*3.1)*1.4);return a*s*.78}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(!0),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.rafId=0,this.onPointerUpBound()))}resize(e=!1){if(this.disposed||!e&&!this.active&&this.lastW>0)return;const a=Math.max(1,this.container.clientWidth||window.innerWidth||1280),s=Math.max(1,this.container.clientHeight||window.innerHeight||720),o=Math.min(window.devicePixelRatio||1,2);a===this.lastW&&s===this.lastH&&o===this.lastDpr||(this.lastW=a,this.lastH=s,this.lastDpr=o,this.renderer.setDrawingBufferSize(a,s,o),this.camera.aspect=a/s,this.camera.updateProjectionMatrix())}bindEvents(){this.renderer.domElement.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.active||(this.mouseX=e.clientX/Math.max(1,window.innerWidth)-.5,this.mouseY=e.clientY/Math.max(1,window.innerHeight)-.5,!this.dragging))return;const a=e.clientX-this.dragLastX,s=e.clientY-this.dragLastY;this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.turn+=a*.0075,this.tilt+=s*.0075}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const a=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e;const s=a*this.timeScale;this.worldTime+=s;const o=1-Math.exp(-5*a);this.az+=(this.turn+this.mouseX*.16-this.az)*o,this.el+=(this.tilt+this.mouseY*.12-this.el)*o;const{subject:i,mode:r,frameAlignment:n="right",zeissTint:d=0,transparentBg:l=!1}=this.config;if(this.getAudioEnergy&&s>0){const m=this.getAudioEnergy();if(!this.active||this.disposed)return;const f=Number.isFinite(m)?Q.clamp(m,0,1):0;this.liveAudio+=(f-this.liveAudio)*(1-Math.exp(-10*a))}const c=Math.min(1,this.getSimulatedVoiceLevel()+this.liveAudio*.55),h=1-Math.exp(-5*s),p=r==="hibernation"?.72:r==="radio"?.94:.98;this.curZoom+=(p-this.curZoom)*h,this.camera.position.z=15.6*Math.max(1,1.52/Math.max(this.camera.aspect,.8))/this.curZoom,this.camera.updateProjectionMatrix();const u=n==="left"?.37:n==="right"?i==="glass_nebula_eye"?-.46:-.4:0;this.camera.projectionMatrix.elements[8]=u,this.nebulaEye.root.visible=i==="glass_nebula_eye",this.gargantuaTidal.root.visible=i==="gargantua_tidal",i==="glass_nebula_eye"?this.nebulaEye.update({t:this.worldTime,mode:r,voiceLevel:c,az:this.az,el:this.el,zeissTint:d,transparentComposite:l,reducedMotion:!1}):i==="gargantua_tidal"&&(this.gargantuaTidal.root.rotation.set(this.el*.22,this.az*.42,0),this.gargantuaTidal.update(this.worldTime,c,d,!1)),this.backdrop.mesh.visible&&this.backdrop.update({t:this.worldTime,cold:d*.72,exposure:r==="hibernation"?.42:1,warmthBoost:0}),this.renderer.render(this.scene,this.camera)};captureSnapshotDataUrl(){return this.disposed||!this.active?null:(this.renderer.render(this.scene,this.camera),this.renderer.domElement.toDataURL("image/png"))}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("resize",this.onResizeBound),this.keyLight.dispose(),this.shadowDepth.dispose(),this.backdrop.dispose(),this.nebulaEye.dispose(),this.gargantuaTidal.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),e.remove()}}const{sin:qe,cos:Oe,PI:po}=Math,mo=2*po,ga=[-1,1],uo=`
  float heat=smoothstep(.28,.90,H);
  vec3 gold=mix(vec3(.47,.78,1.),vec3(1.,.51,.123),heat);`,Nl=`
  ${uo}
  vec3 d=ray/max(length(ray),.00001);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);
  vec2 grid=dome*132.,cell=floor(grid);
  vec2 delta=fract(grid)-.16-.68*vec2(hash(cell+15.),hash(cell-8.));
  float stars=exp(-dot(delta,delta)*103.)*smoothstep(.81,1.,hash(cell));
  vec3 c=vec3(.003,.005,.028)+vec3(.76,.87,1.)*stars;
  vec2 q=dome*5.2+t*vec2(.004,-.002);
  q+=.78*vec2(n(q),n(q+19.));
  float cloud=.56*n(q)+.26*n(q*2.7)+.13*n(q*6.4)+.05*n(q*15.);`,Ul=t=>`
  vec3 ember=mix(vec3(.08,.27,.87),vec3(.99,.109,.009),heat);
  float breath=sin(t*.19);
  float belt=y-.59+.17*d.z+.06*d.x+.018*breath;
  float curl=belt+.19*(cloud-.5);
  float smoke=exp(-abs(curl)*9.)*cloud*cloud;
  float floss=abs(curl+.025*sin(63.*curl+11.*cloud+t*.12));
  c+=mix(vec3(.02,.05,.22),vec3(.12,.019,.19),heat)*cloud;
  c+=ember*(1.9*smoke+.27*exp(-abs(curl+.056)*39.));
  c+=gold*((.41+.1*breath)*exp(-floss*67.)+smoke*.58);
  c+=(gold*.94+ember*.73)*exp(-y*9.)*(.46+cloud);
  vec3 axis=vec3(${t?"0.,.26":".054,.33"},-1.);
  vec3 off=d-axis/max(.0001,length(axis));
  float r=length(off),rim=abs(r-.087);
  float flare=n(off.xy/max(.0001,r)*16.+.025*t);
  c+=gold*(.72+.57*flare)*exp(-rim*17.);
  c=mix(vec3(.009,.004,.022),c,smoothstep(.083,.088,r));
  c+=mix(gold,vec3(1.),.3)*2.1*exp(-rim*390.);`;function Vl(t,e){if(t!=="solaris_mirror_atoll")return;const a={color:7418925,density:.019,background:723233,sunPosition:[-8,11,-7],sunColor:16763539,sunIntensity:2.8,hemiSky:13287935,hemiGround:5448244,hemiIntensity:1.1,waterTint:new A,waterGlow:new A},s=Nl+Ul(e)+"gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.105,y)),1.);";function o(i){Yl(i);const n=[[i.gold.color,11332351,16757831],[i.brass.color,11915242,16166227],[i.brass.emissive,1254201,4791556],[i.basalt.color,2636113,2562344],[i.stone.color,5268102,5781302],[a.waterTint,8627403,10643029],[a.waterGlow,464439,1772822]].map(([h,p,u])=>[h,new A(p),new A(u)]),d=new A,l=new A(10472703),c=new A(16763539);return h=>{const p=Q.smoothstep(h,.28,.9);for(const[u,m,f]of n)u.lerpColors(m,f,p);i.gold.color.multiplyScalar(2.6),a.sunColor=d.lerpColors(l,c,p).getHex(),a.sunIntensity=2.1+.7*p,a.hemiIntensity=1.32-.22*p}}return{fog:a,sky:s,build:o}}function jl(t){const e=[],a=t.walkBounds;if(a.kind==="hub")for(const[s,o,i]of[[8,15,1.08],[12,36,1.02]])for(let r=0;r<s;r++){const n=(r+(s===12?.5:0))*mo/s;e.push({x:o*qe(n),z:o*Oe(n),yaw:n,size:i})}else{for(let s=0;s<8;s++){const o=s*8-7,r=t.stairs&&Math.abs(o-16)<9?15.8:9.5+1.1*Oe(o*.19);for(const n of ga){const d=a.curveFn(o)+n*r;e.push({x:d,z:o,yaw:n*(.33+.14*qe(s)),size:1+.12*Oe(s)})}}for(const s of[-14,55])e.push({x:0,z:s,yaw:0,size:1.72})}return e}function Yl(t){const e=jl(t),a=new O,s=new O,{put:o,spin:i,brass:r,gold:n,repeat:d}=t,l=new mt({color:2166553,roughness:.21,metalness:.46}),c=t.shader(`
    ${uo}
    float ribs=.78+.22*sin(v.y*79.);
    float core=1.-smoothstep(.05,.49,abs(v.y-.5));
    vec3 silk=mix(vec3(.18,.42,1.),vec3(1.,.075,.012),heat);
    vec3 c=mix(silk,gold*2.7,core*core)*ribs*(1.25+.1*sin(t*1.4+p.x));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00024)),1.);`,"p=(instanceMatrix*vec4(p,1.)).xyz;","solid"),h=t.shader(`
    ${uo}
    gl_FragColor=vec4(gold,exp(-length(v-.5)*8.)*.47*exp(-.027*dist));`,"p=(instanceMatrix*vec4(0.,-1.99,0.,1.)).xyz+transpose(mat3(viewMatrix))*p*length(instanceMatrix[0].xyz);");h.side=Me;for(const m of ga){const f=m*3.46;i(a,l,f,0,0,[[.44,0],[.44,.52],[.35,.67],[.256,7.23]],14);for(const[v,g,y]of[[.42,.47,.21],[.81,.37,.075],[5.3,.32,.13],[6.88,.41,.19]])o(a,r,new te(g,g,y,14),f,v,0),o(a,n,new te(g,g,.032,14),f,v+y*.5,0);o(a,r,new j(.13,.74,.62),m*3.94,5.63,0)}o(a,l,new j(8.76,.41,.5),0,5.7,0),o(a,r,new j(8.77,.066,.52),0,5.53,0),o(a,r,new j(.87,1.3,.36),0,6.42,0),o(a,l,new j(.73,1.15,.39),0,6.42,0);for(const m of ga)t.ring(a,n,.224,.024,0,6.42,.207*m);for(const[m,f,v,g]of[[r,7.12,.18,.77],[l,7.41,.4,1.08],[n,7.64,.06,1.1]]){const y=new j(10.5,v,g,24),b=y.attributes.position;for(let w=0;w<b.count;w++)b.setY(w,b.getY(w)+.77*(b.getX(w)/5.25)**4);y.computeVertexNormals(),o(a,m,y,0,f,0)}const p=t.walkBounds.kind==="hub",u=(m,f)=>(p?1.68:.92)+.16*qe(.29*f+m);d(t,a,e.length,(m,f,v)=>{const{x:g,z:y,yaw:b,size:w}=e[f];m.position.set(g,u(f,v),y),m.rotation.y=b,m.scale.setScalar(w)}),o(s,r,new te(.019,.019,1.29,6),0,-.64,0),i(s,r,0,-1.34,0,[[.03,.28],[.15,.24],[.19,.08],[.25,0],[.25,-.052],[.12,-.06]],12),i(s,c,0,-1.99,0,[[.21,-.57],[.36,-.39],[.41,0],[.36,.39],[.21,.57]],14);for(const m of[-1.4,-2.58])o(s,l,new te(.24,.24,.1,12),0,m,0);o(s,n,new Ee(.096),0,-2.72,0);for(const m of[-1,0,1])o(s,c,new te(.014,.034,.59,5),.05*m,-3.06,0).rotation.z=m*.063;o(s,h,new W(5,5)),d(t,s,e.length*2,(m,f,v)=>{const g=f>>1,{x:y,z:b,yaw:w,size:S}=e[g],P=(f%2?1:-1)*2.26*S;m.position.set(y+P*Oe(w),u(g,v)+5.5*S,b-P*qe(w)),m.rotation.set(.07*Oe(v*.81+g),w,.14*qe(.97*v+f),"YXZ"),m.scale.setScalar(p?.78*S:S)}),Xl(t,e)}function Xl(t,e){const{put:a,brass:s,gold:o,basalt:i,repeat:r,walkBounds:n}=t,d=new O,l=new O,c=new mt({color:8623432,emissive:1516553,flatShading:!0});for(let u=0;u<7;u++){const m=u*po/3,f=u?.41:.67,v=u?.59+.87*t.rand():1.57,g=u?1.01*Oe(m):0,y=u?1.01*qe(m):0,b=u?-.28*t.rand():0;a(d,i,new te(f,.13,v,6),g,b-v/2,y),a(d,c,new te(.89*f,f,.1,6),g,b+.05,y),a(d,s,new te(f,.98*f,.045,6),g,b-.041,y)}const h=[],p=[];for(const{x:u,z:m,yaw:f,size:v}of e)for(const g of ga){const y=3.46*g*v;h.push({x:u+y*Oe(f),z:m-y*qe(f),yaw:f,size:v*.89})}for(let u=0;u<16;u++){const m=n.kind==="hub",f=u%2?1:-1,v=m?u*mo/16:f*(1.16+.28*Oe(u)),g=m?39*qe(v):f*(20+4*t.rand()),y=m?39*Oe(v):(u>>1)*9-10;(u%2||!m)&&p.push({x:g,z:y,yaw:v,size:.8+.65*t.rand()});for(let b=0;b<5;b++)h.push({x:g+6*t.rand()-3,z:y+6*t.rand()-3,yaw:b,size:.4+1.6*t.rand()})}r(t,d,h.length,(u,m,f)=>{const{x:v,z:g,yaw:y,size:b}=h[m],w=m<2*e.length?(n.kind==="hub"?1.1:.46)+.14*qe(.29*f+(m>>1)):1.8+1.6*Oe(m)+.29*qe(m+.3*f);u.position.set(v,w,g),u.rotation.y=y,u.scale.set(b,b*(1.3+.59*qe(m)),b)}),t.ring(l,s,3.8,.127),t.ring(l,o,3.57,.038),t.ring(l,o,4.2,.026,0,0,0,1.42*po);for(let u=0;u<24;u++){const m=u*mo/24;a(l,u%3?s:o,new Ee(.11),3.98*qe(m),3.98*Oe(m),0).scale.setScalar(u%3?.6:1.5)}r(t,l,p.length,(u,m,f)=>{const{x:v,z:g,yaw:y,size:b}=p[m];u.position.set(v,8.5+b*2+2*qe(m)+.52*Oe(.21*f+m),g),u.rotation.set(.21*Oe(m+f*.1),y,.083*f+m,"YXZ"),u.scale.setScalar(b)})}const{PI:$e,sin:We,cos:ut}=Math,pa=$e*2,cs=[-1,1],Rs="p=(instanceMatrix*vec4(p,1.)).xyz;",Ta=`
  float heat=smoothstep(.28,.90,H);
  vec3 honey=mix(vec3(.44,.8,1.),vec3(1.,.51,.115),heat);
  vec3 mint=mix(vec3(.035,.46,1.),vec3(.029,1.,.57),heat);
  vec3 orchid=mix(vec3(.19,.084,.73),vec3(.94,.052,.45),heat);`,Zl=`
  ${Ta}
  vec3 d=ray/max(length(ray),.0001);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);
  vec2 grid=dome*114.,cell=floor(grid);
  vec2 delta=fract(grid)-.19-.62*vec2(hash(cell+4.),hash(cell-13.));
  float stars=smoothstep(.78,1.,hash(cell))*exp(-dot(delta,delta)*95.);
  vec2 q=dome*5.+vec2(.004*t,0.);
  float cloud=.61*n(q)+.26*n(2.6*q)+.13*n(7.7*q);`,Kl=t=>`
  float belt=abs(y-.44+.21*d.x+.5*(cloud-.5));
  vec3 c=vec3(.002,.006,.029)+mint*(.06*cloud+.11*exp(-y*6.));
  c+=orchid*(.02+.31*cloud*cloud)*exp(-belt*6.);
  c+=mix(honey,mint,cloud)*stars*(.39+4.*exp(-belt*9.));
  vec3 axis=normalize(vec3(${t?"-.027,.27":".042,.32"},-1.));
  vec3 offset=d-axis;
  float r=length(offset),rim=abs(r-.094);
  float corona=n(13.*offset.xy/max(.001,r)+.026*t);
  c+=orchid*.39*exp(-rim*8.)+mint*(.44+corona)*exp(-rim*27.);
  c*=.23+.77*smoothstep(.088,.095,r);
  c+=honey*(.7+1.6*corona)*exp(-rim*471.)+mint*.24*exp(-abs(r-.124)*620.);`,Ql=t=>`
  vec3 slate=mix(vec3(.045,.078,.152),vec3(.006,.026,.097),heat);
  vec3 clay=mix(vec3(.4,.55,.72),vec3(1.,.265,.057),heat);
  vec3 c=mix(slate,clay,exp(-y*4.6)*(.74+.52*cloud));
  c+=honey*(.85+.22*cloud)*exp(-abs(y-.126)*12.-abs(d.x+.44)*2.);
  // A vanishing point projects a broken fan of celestial construction lines.
  vec2 map=(dome-vec2(-.42,-.8))*vec2(8.,4.);
  vec2 net=vec2(map.x/max(.35,map.y+2.)*4.,log(max(.35,map.y+2.))*6.);
  vec2 edge=abs(fract(net+.5)-.5)/max(fwidth(net),vec2(.0001));
  float lines=exp(-min(edge.x,edge.y)*2.)*.18+exp(-length(edge)*.49);
  c+=honey*(.4*stars+lines*smoothstep(.27,.75,y)*cloud);
  for(int i=0;i<2;i++){
    vec3 axis=i==0?vec3(${t?"-.043,.407":".1,.343"},-1.):vec3(${t?".068,.346":".208,.412"},-1.);
    vec3 off=(d-axis/max(.0001,length(axis)))*(i==0?1.12:1.75);
    float disc=1.-smoothstep(.072,.075,length(off));
    float cut=smoothstep(.074,.077,length(off-vec3(.026,.017,0.)));
    c+=mix(honey,vec3(1.),.67)*(disc*cut*2.35+.19*exp(-length(off)*10.));
  }`;function Jl(t,e){const a=t==="mycelium_star_forest";if(!a&&t!=="sunken_aqueduct_escher")return;const s={color:a?1066066:12806724,density:a?.022:.017,background:461601,sunPosition:a?[-6,14,-9]:[-15,6,5],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new A,waterGlow:new A},o=Zl+(a?Kl(e):Ql(e))+"gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.11,y)),1.);",i=new A;function r(n){a?tc(n):oc(n);const d=new A,l=new A,c=new A,p=[[i,a?1586009:6584210,s.color],[d,11324159,a?11141091:16759924],[l,10140654,a?8448255:10332651],[c,2699611,a?6893664:11158833],[n.stone.color,8952238,a?5854587:15842952],[n.basalt.color,2701130,a?1778999:6766403],[n.brass.color,12047087,16758357],[n.brass.emissive,1124163,4793092],[n.gold.color,11135999,a?16764275:16755525],[s.waterTint,9022424,a?8771532:15311989],[s.waterGlow,529968,a?202277:2560284]].map(([u,m,f])=>[u,new A(m),new A(f)]);return u=>{const m=Q.smoothstep(u,.28,.9);for(const[f,v,g]of p)f.lerpColors(v,g,m);n.gold.color.multiplyScalar(2.7),s.sunColor=d.getHex(),s.hemiSky=l.getHex(),s.hemiGround=c.getHex(),s.sunIntensity=2.1+(a?.22:2.4)*m,s.hemiIntensity=1.36-.33*m}}return{sky:o,fog:s,haze:i,build:r}}function Ot(t,e,a,s){t.batch(e);const o=new rs,i=Array.from({length:a},(r,n)=>(s(o,n),o.updateMatrix(),o.matrix.clone()));for(const r of e.children)if(r instanceof U){const n=new ce(r.geometry,r.material,a);i.forEach((d,l)=>n.setMatrixAt(l,d)),t.root.add(n)}}function ec(t){const e=[],a=t.walkBounds;if(a.kind==="hub")for(let s=0;s<4;s++){const o=s*$e/2;for(const[i,r]of[[9.25,10],[8.8,21],[-9.5,25],[17,18],[13,36],[-11,38],[31,29]])e.push({x:i*ut(o)+r*We(o),z:r*ut(o)-i*We(o),yaw:o+s+i,size:.86+.42*t.rand()})}else for(let s=0;s<10;s++)for(const o of cs){const i=8*s-13+o*1.6,n=t.stairs&&Math.abs(i-16)<9?14*o:a.curveFn(i)+o*(7.8+t.rand()*2);e.push({x:n,z:i,yaw:s+o,size:.87+.42*t.rand()}),s%2&&e.push({x:o*22,z:i-4,yaw:s,size:1.32})}return e}const ya=`
  ${Ta}
  vec3 eye=cameraPosition-p;
  vec3 face=cross(dFdx(p),dFdy(p));
  float facing=abs(dot(face/max(1.e-10,length(face)),eye/max(.0001,length(eye))));
  float rim=1.-clamp(facing,0.,1.);
  float wave=.5+.5*sin(p.y*1.46+p.z*.34+p.x*.47-t*.87);
  vec3 tissue=mix(mint,orchid,smoothstep(-.7,.85,sin(p.x*.22+p.z*.16+p.y*.41)));
  float mist=exp(-dist*dist*.00044);`;function tc(t){const e=ec(t),a=new O,s=new O,o=t.shader(ya+`
    float r=1.-v.y;
    float a=v.x*6.2831853;
    float phase=64.*a+2.*sin(13.*a+v.y*9.)+5.*sin(v.y*7.+a);
    float branch=abs(cos(phase*.5))-.31*max(0.,sin(v.y*16.+a));
    float vein=exp(-abs(branch)*13.)*(1.-smoothstep(.65,3.,fwidth(phase)));
    float pulse=.57+.43*sin(v.y*15.+t*.88+sin(a*6.)*1.4);
    float lip=exp(-v.y*61.);
    vec2 cell=vec2(109.*v.x,23.*v.y);
    float pearl=exp(-dot(fract(cell)-.5,fract(cell)-.5)*50.)*step(.81,hash(floor(cell)));
    vec3 c=tissue*(.095+rim*.27+.15*wave+vein*(.27+pulse)*r);
    c+=mix(honey,mint,.52)*(lip*1.92+1.2*pearl+.34*rim*rim+.58*exp(-r*9.));
    gl_FragColor=vec4(mix(haze,c,mist),.72+.24*rim);`,Rs,"alpha");o.forceSinglePass=!0;const i=t.spin(a,o,0,0,0,[[5.8,0],[5.62,.39],[5.24,.91],[4.7,1.43],[3.96,1.87],[3.15,2.18],[2.25,2.44],[1.3,2.81],[.62,3.04],[0,3.13]],128).geometry,r=i.attributes.position,n=i.attributes.uv;for(let m=0;m<r.count;m++){const f=n.getX(m)*pa,v=1-n.getY(m),g=1+v*(.055*We(5*f)+.038*We(9*f));r.setXYZ(m,r.getX(m)*g,r.getY(m)+v*(.25*We(5*f)+.085*ut(32*f)),r.getZ(m)*g)}const d=e.map((m,f)=>6.1+11.5*((f*.618034+.18)%1));Ot(t,a,e.length,(m,f)=>{const{x:v,z:g,yaw:y,size:b}=e[f];m.position.set(v,d[f],g),m.scale.setScalar(b),m.rotation.y=y});const l=t.shader(ya+`
    float flute=.5+.5*sin(v.x*81.6814+sin(v.y*17.+p.x)*1.6);
    float sap=exp(-flute*16.)*(.04+.35*wave);
    vec3 c=vec3(.006,.012,.034)+tissue*(sap+.14*rim*rim+.31*exp(-abs(v.y-.91)*19.));
    gl_FragColor=vec4(mix(haze,c,mist),1.);`,Rs,"solid"),c=new O,h=Array.from({length:36},(m,f)=>{const v=f/35;return[.45+1.12*Math.exp(-v*12)+1.08*Math.exp((v-1)*11),v]}),u=t.spin(c,l,0,0,0,h,24).geometry.attributes.position;for(let m=0;m<u.count;m++){const f=u.getY(m);u.setX(m,u.getX(m)+.93*We(f*pa))}Ot(t,c,e.length,(m,f)=>{const{x:v,z:g,yaw:y,size:b}=e[f];m.position.set(v,0,g),m.scale.set(b,d[f]+2.95*b,b),m.rotation.y=y});for(let m=0;m<5;m++){const f=t.group(s,0,0,0,m*pa/5);t.wire(f,l,.13,[0,1.5,0],[1,.68,.12],[2.18,1.18,.24],[3,.87,.43],[3.38,-.16,.83]),t.wire(f,t.gold,.017,[.5,1.31,0],[1,.81,.12],[2.18,1.31,.24],[3,1,.43],[3.5,.04,.83])}Ot(t,s,e.length,(m,f)=>{const{x:v,z:g,yaw:y}=e[f];m.position.set(v,0,g),m.rotation.y=y}),sc(t,e),ac(t,e,d)}function sc(t,e){const a=new O,s=t.shader(ya+`
    float rib=exp(-abs(sin(v.x*25.1327))*9.);
    vec3 light=mix(tissue,honey,.7*wave);
    vec3 c=light*(.21+rim*rim+.74*rib)+honey*exp(-abs(v.y-.66)*12.);
    gl_FragColor=vec4(c,(.47+.4*rim)*mist);`,Rs,"alpha");s.forceSinglePass=!0;const o=t.shader(ya+`
    gl_FragColor=vec4(mix(haze,mint*(.08+.27*wave)+honey*.23*rim,mist),1.);`,Rs,"solid");for(let i=0;i<5;i++){const r=i*2.4,n=i*.26,d=i?.64+t.rand():2,l=t.group(a,n*We(r),0,n*ut(r),r);if(l.rotation.x=.2+.09*i,t.put(l,s,new at(.24,10,7),0,d,0).scale.y=1.84,t.put(l,t.gold,new Ee(.073),0,d,0).scale.y=2.3,t.wire(l,o,.031,[0,0,0],[-.12,d*.43,0],[0,d-.19,0]),!(i>2))for(let c=0;c<8;c++)for(const h of cs){const p=t.put(l,o,new Ee(1),h*.17,.09+c*.14,.06*c);p.scale.set(.39-.031*c,.044,.094),p.rotation.z=h*(.38+.065*c)}}Ot(t,a,e.length*2,(i,r)=>{const{x:n,z:d}=e[r>>1],l=1.98*We(r*2.4),c=1.98*ut(r*2.4);i.position.set(n+l,0,d+c),i.scale.setScalar(.78+.36*t.rand()),i.rotation.y=r})}function ac(t,e,a){const s=new O,o=t.shader(`
    ${Ta}
    vec2 q=v-.5;
    float r=dot(q,q);
    vec3 c=mix(mint,honey,.5+.5*sin(p.z));
    float flare=2.6*exp(-r*460.)+.48*exp(-r*24.);
    gl_FragColor=vec4(c,flare*life*exp(-dist*.019));`,`
    float id=float(gl_InstanceID);
    float h=fract(id*.618034+t*(.016+.009*sin(id)));
    life=smoothstep(0.,.09,h)*(1.-smoothstep(.85,1.,h));
    vec3 centre=instanceMatrix[3].xyz;
    centre.xz+=.42*vec2(sin(id+t*.42),cos(3.*id+t*.29));
    centre.y+=h*instanceMatrix[1].y;
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");o.side=Me,t.put(s,o,new W(1,1)),Ot(t,s,480,(i,r)=>{const n=r%e.length,{x:d,z:l,size:c}=e[n],h=pa*t.rand(),p=c*(1+4.4*t.rand());i.position.set(d+p*ut(h),.04,l+p*We(h)),i.scale.set(.69+t.rand()*.69,a[n]+.8,1)})}function oc(t){const{stone:e,brass:a,gold:s,basalt:o,put:i}=t,r=t.walkBounds.kind==="hub",n=new O,d=new Pt;d.moveTo(-6,4.35),d.lineTo(-4.91,4.35),d.absarc(0,4.35,4.91,$e,0,!0),d.lineTo(6,4.35),d.lineTo(6,9.78),d.lineTo(-6,9.78),d.closePath();const l=new _t(d,{depth:1.6,bevelEnabled:!1,curveSegments:16}),c=l.attributes.uv;for(let p=0;p<c.count;p++)c.setXY(p,c.getX(p)*.27,c.getY(p)*.27);i(n,e,l,0,0,-.8),i(n,e,new te(1.03,1.23,4.65,4,1,!1,$e/4),-6,2.025,0);for(const[p,u,m,f]of[[.25,2.12,.52,o],[.58,2,.15,a],[3.91,1.95,.19,o],[4.23,2.34,.36,e],[4.4,2.45,.07,a]])i(n,f,new j(u,m,u),-6,p,0);i(n,o,new j(12,.32,2.22),0,9.91,0);for(const p of cs)i(n,e,new j(12,.42,.29),0,10.25,p*.88),i(n,a,new j(12,.076,.36),0,10.49,p*.88),i(n,s,new j(12,.038,.06),0,9.94,p*1.12),t.ring(n,a,5.02,.087,0,4.35,p*.82,$e),i(n,e,new j(.74,1.07,.42),0,9.45,p*.89),i(n,a,new Ee(.22),0,9.52,p*1.1);const h=[];for(const p of cs)for(let u=0;u<(r?7:6);u++)h.push({x:12*p,z:12*u-(r?36:6),yaw:$e/2,size:1}),h.push({x:32*p,z:12*u-(r?36:6),yaw:$e/2,size:1.24});for(const p of r?[-36,-12,12,36]:[1,25,49]){const u=t.walkBounds.kind==="hub"?0:t.walkBounds.curveFn(p);for(let m=-2;m<=2;m++)h.push({x:u+m*12,z:p,yaw:0,size:1.12})}Ot(t,n,h.length*2,(p,u)=>{const{x:m,z:f,yaw:v,size:g}=h[u>>1];p.position.set(m,u%2?10.49*g:0,f),p.scale.set(1,g,u%2?.77:1),p.rotation.y=v}),ic(t,r),rc(t,r)}function ic(t,e){const a=new O,s=new O;for(let i=0;i<20;i++){const r=(i-9.5)*.49,n=(i-9.5)*.294;t.put(a,t.stone,new j(.5,.46,1.94),r,n,0),t.put(a,t.brass,new j(.048,.067,1.98),r-.236,n+.19,0),i%4===0&&t.put(a,t.basalt,new j(.18,1.01,.18),r,n+.72,.89)}for(const i of cs)t.put(a,t.basalt,new j(11.48,.37,.31),0,-.28,i*.82).rotation.z=Math.atan(.6);t.put(a,t.brass,new j(11.5,.075,.09),0,1.25,.89).rotation.z=Math.atan(.6);const o=[];for(const i of e?[-28,-16,16,28]:[-5,9,21,35,52])for(const r of cs)o.push({x:r*8.8,z:i,yaw:r*.93,size:1}),o.push({x:r*15,z:i+2,yaw:r*1.91,size:1.42});t.repeat(t,a,o.length,(i,r,n)=>{const{x:d,z:l,yaw:c,size:h}=o[r];i.position.set(d,8.7+r%4*2.12+.31*We(.32*n+r),l),i.rotation.set(r%2?$e:$e/2,c,.32*ut(r),"YXZ"),i.scale.setScalar(h)});for(let i=0;i<13;i++){const r=$e*i/14,n=i===7?3.48:3.19,d=t.put(s,i===7?t.brass:t.stone,new j(.79,.65,1.12),n*ut(r),n*We(r),0);d.rotation.z=r}t.repeat(t,s,o.length,(i,r,n)=>{const{x:d,z:l,yaw:c}=o[r];i.position.set(d*1.22,5.27+r%3*5+.45*We(r+.37*n),l+3.45),i.rotation.set(.34*We(r),c+1.23,.31*ut(r+n*.14),"YXZ")})}function rc(t,e){const a=t.shader(`
    ${Ta}
    float u=v.x*11.-t*.79;
    float a=v.y*6.2831853;
    float thread=sin(13.*a+1.2*sin(2.*u+4.*a));
    float flow=n(vec2(u+thread*.42,cos(a)*13.));
    float foam=exp(-abs(thread)*8.)*(.25+flow);
    vec3 stream=mix(vec3(.105,.42,1.),vec3(.058,.82,.86),heat);
    vec3 c=stream*(.42+1.15*flow)+mix(honey,vec3(1.),.56)*(foam+1.38*smoothstep(.72,.96,flow));
    gl_FragColor=vec4(c,(.23+.46*flow+.21*foam)*exp(-dist*dist*.00027));`,Rs,"alpha");a.forceSinglePass=!0;const s=new O;function o(n,...d){const l=new hs(d.map(c=>new ue(...c)));t.put(s,a,new wt(l,48,n,10))}o(.44,[-1.88,-.2,0],[-1.88,6.8,0],[-1.63,9.96,0],[0,10.68,0],[0,10.68,-4.1]),o(.33,[0,10.68,-4.1],[-1.46,10.31,-4.1],[-2.08,6.2,-4.1],[-3.39,5.34,-4.1],[-5,4.93,-4.1],[-5,3.8,-4.1]);const i=t.group(s,-5,4.25,-4.1);t.spin(i,t.stone,0,0,0,[[0,-2],[.21,-1.23],[.88,-.95],[1.51,-.4],[1.68,0],[1.42,0],[1.28,-.38],[0,-.61]]);for(const[n,d]of[[1.7,-.08],[1.45,-.49],[.67,-1.08]])t.ring(i,t.brass,n,.097,0,d,0).rotation.x=$e/2,t.ring(i,t.gold,n,.036,0,d-.1,0).rotation.x=$e/2;t.put(i,t.gold,new Xe(1.42,32),0,-.087,0).rotation.x=-$e/2;const r=e?[-28,-14,14,28]:[-1,11,30,43];Ot(t,s,r.length*2,(n,d)=>{const l=d%2?1:-1;n.position.set(12*l,0,r[d>>1]),n.rotation.y=l>0?0:$e})}const{PI:ks,sin:Ne,cos:Et}=Math,Za=ks*2,Bt=[-1,1],Ji="p=(instanceMatrix*vec4(p,1.)).xyz;",Gs=`
  float heat=smoothstep(.28,.90,H);
  vec3 gilt=mix(vec3(.55,.83,1.),vec3(1.,.55,.14),heat);
  vec3 pearl=mix(vec3(.52,.63,1.),vec3(1.,.81,.61),heat);`,nc=`
  vec2 q=vec2(dome.x*5.-.013*t,y*42.+d.x*3.+d.z*5.);
  q.y+=3.*n(dome*4.);
  float streak=.61*n(q)+.26*n(q*2.7)+.13*n(q*6.);
  vec3 sky=mix(vec3(.024,.037,.13),vec3(.041,.062,.28),heat);
  vec3 lilac=mix(vec3(.22,.2,.44),vec3(.33,.19,.54),heat);
  vec3 c=mix(sky,lilac,exp(-y*3.1));
  c+=mix(vec3(.24,.34,.45),vec3(1.17,.37,.11),heat)*exp(-y*6.);
  c+=gilt*(.41*smoothstep(.55,.84,streak)*exp(-abs(y-.29)*4.)+.7*exp(-r*6.));
  for(int i=0;i<2;i++){
    vec3 u=i==0?offset:offset+vec3(-.119,.053,0.);
    u*=i==0?1.:1.76;
    float disc=1.-smoothstep(.068,.071,length(u));
    float bite=smoothstep(.067,.07,length(u-vec3(.022,.018,0.)));
    c+=(i==0?pearl:gilt)*(disc*bite*3.6+.54*exp(-abs(length(u)-.07)*113.));
  }
  c+=pearl*.5*exp(-abs(r-.166)*513.);`;function lc(t,e){if(t!=="floating_cloud_temple")return;const a=new A,s={color:16759961,density:.015,background:3553128,sunPosition:[-7,11,-12],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new A,waterGlow:new A},o=`${Gs}
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    vec3 offset=d-normalize(vec3(${e?"0.,.357":".038,.305"},-1.));
    float r=length(offset);
    ${nc}
    vec2 grid=dome*129., delta=fract(grid)-.5;
    c+=pearl*exp(-dot(delta,delta)*135.)*smoothstep(.92,1.,hash(floor(grid)))*smoothstep(.09,.2,r);
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.1,y)),1.);`;function i(r){const n=cc(e);hc(r,e),pc(r,e),mc(r,n),uc(r,n),fc(r,e);const d=new A,l=new A,c=new A,p=[[a,10986707,s.color],[d,12310783,16763793],[l,11321343,12107263],[c,3487331,11559280],[r.stone.color,11909079,16770758],[r.basalt.color,3424857,6902904],[r.brass.color,12244991,14256967],[r.brass.emissive,858673,3741190],[r.gold.color,10018303,16758357],[s.waterTint,9677797,13158135],[s.waterGlow,1054259,2561329]].map(([u,m,f])=>[u,new A(m),new A(f)]);return u=>{const m=Q.smoothstep(u,.28,.9);for(const[f,v,g]of p)f.lerpColors(v,g,m);r.gold.color.multiplyScalar(2.6),s.sunColor=d.getHex(),s.hemiSky=l.getHex(),s.hemiGround=c.getHex(),s.sunIntensity=1.86+m*1.55,s.hemiIntensity=1.53}}return{sky:o,fog:s,haze:a,build:i}}function cc(t){const e=[];for(const a of Bt)if(t)for(const s of Bt)e.push([a*13,8+s*a,23*s,a*s*.52,1],[a*23,8-s*a,13*s,a*s*1.04,.91]);else for(let s=0;s<5;s++)e.push([a*16,8.6+1.23*Ne(s*3+a),s*14-13,-a*(.7+.2*Ne(s)),1+.1*Et(s+a)]);return e}const dc=`${Gs}
  vec3 face=cross(dFdx(p),dFdy(p)), eye=cameraPosition-p;
  face/=max(length(face),1.e-10);
  eye/=max(.0001,length(eye));
  float rim=1.-clamp(abs(dot(face,eye)),0.,1.);
  vec3 ray=reflect(-eye,face);`;function hc(t,e){const a=t.shader(`${Gs}
    vec3 normalCloud=gradient/max(length(gradient),.0001);
    vec3 view=cameraPosition-p;
    float rim=1.-clamp(dot(normalCloud,view/max(.001,length(view))),0.,1.);
    vec2 q=p.xy*.57+p.z*vec2(.31,-.42);
    float billow=.54*n(q)+.3*n(q*2.7)+.16*n(q*6.9);
    float light=dot(normalCloud,vec3(-.39,.8,-.45))+.57*(billow-.5);
    float crest=smoothstep(-.43,.93,light);
    vec3 low=mix(vec3(.091,.109,.254),vec3(.18,.127,.35),heat);
    vec3 high=mix(vec3(.64,.69,1.),vec3(1.47,.73,.47),heat);
    vec3 cloud=mix(low,high,crest*crest);
    cloud+=pearl*(.23*billow+.88*rim*rim)*(.21+crest);
    gl_FragColor=vec4(mix(haze,cloud,exp(-dist*dist*.00029)),1.);`,`
    vec3 radii=vec3(instanceMatrix[0].x,instanceMatrix[1].y,instanceMatrix[2].z);
    gradient=normal/max(radii,vec3(.001));
    float id=float(gl_InstanceID);
    p*=1.+.085*sin(p.y*8.+id)*sin(9.*p.x+3.*p.z);
    ${Ji}
    p.y+=.21*sin(id+.15*t);`,"solid","varying vec3 gradient;");a.side=Me;const s=new ce(new at(1,20,14),a,396);for(let o=0;o<36;o++){const i=o>=28,r=o<18,n=r?o*Za/18:i?(o-27.5)*Za/8:(o-17.5)*Za/10,d=r?54:i?22:42,l=d*Ne(n),c=(d+(e||i?0:14))*Et(n)+(e?0:18),h=i?27+6*t.rand():r?1+4*Ne(3*n):.4;for(let p=0;p<11;p++){const u=p?11*t.rand()-5.5:0,m=p?9*t.rand()-4.5:0,f=(p?2.1+t.rand()*3.4:6.4)*(r?1.38:1),v=new Pe().makeScale(f*1.21,f*(p?.86:.52),f);v.setPosition(l+u,h+(p?t.rand()*4:0),c+m),s.setMatrixAt(o*11+p,v)}}t.root.add(s)}function pc(t,e){const a=new O,s=new O;for(const i of Bt){t.spin(a,t.stone,3*i,0,0,[[0,-2],[.59,-.41],[.7,0],[.7,.32],[.49,.54],[.35,5.3],[.62,5.66],[.62,6],[0,6]],12);for(const r of[.27,.63,5.35,5.78])t.ring(a,t.brass,r===.63||r===5.35?.49:.68,.092,3*i,r,0).rotation.x=ks/2}for(let i=0;i<17;i++){const r=ks*(i+.5)/17,n=t.bevel(a,i===8?t.brass:t.stone,i===8?1.38:.93,.52,1.05,3*Et(r),6+3*Ne(r),0);n.rotation.z=r}t.ring(a,t.brass,2.38,.096,0,6,0,ks),t.ring(a,t.gold,2.26,.029,0,6,0,ks),t.ring(a,t.brass,.86,.06,0,7.3,0),t.put(a,t.gold,new Ee(.22),0,7.3,0).scale.y=2.34,t.bevel(a,t.stone,7.94,.43,2.38,0,0,0,.11),t.bevel(a,t.brass,8,.08,2.44,0,-.17,0),t.bevel(s,t.stone,2.83,.38,1.06,0,0,0,.1),t.bevel(s,t.brass,2.69,.13,.98,0,-.22,0);const o=[];for(const i of Bt)if(e)for(const r of Bt)o.push([i*11,5,34*r,i*r*.21,1.34],[i*34,5,11*r,i*r*1.36,1.34]);else for(let r=0;r<4;r++)o.push([19*i,5+2*Et(r+i),r*16-7,-.51*i,1.2]);t.repeat(t,a,o.length,(i,r,n)=>{const[d,l,c,h,p]=o[r];i.position.set(d,l+.31*Ne(.32*n+r),c),i.scale.setScalar(p),i.rotation.y=h}),t.repeat(t,s,9*o.length,(i,r,n)=>{const[d,l,c,h,p]=o[Math.floor(r/9)],u=r%9+1,m=(e?Math.sign(-d*Ne(h)-c*Et(h)):1)*(1.61+u*1.52);i.position.set(d+m*Ne(h),l-(l-.94)*u/9+.22*Ne(n*.51+r*.7),c+m*Et(h)),i.scale.setScalar(p*.85),i.rotation.set(0,h,.07*Ne(r+n*.45))})}function mc(t,e){const a=t.shader(`${dc}
    float side=max(-local.y,.8660254*abs(local.x)+.5*local.y);
    float bevel=exp(-abs(2.-side)*14.)*exp(-abs(1.34-abs(local.z))*14.);
    float corners=exp(-length(vec2(abs(local.x)-3.4641,local.y+2.))*16.);
    corners+=exp(-length(local.xy-vec2(0.,4.))*16.);
    vec3 bend=refract(-eye,face,.67);
    float bands=dot(bend,vec3(.5,1.2,.7))+local.y*.22+.09*local.x;
    vec3 spectrum=.54+.46*cos(7.*bands+vec3(0.,2.09,4.19));
    float flare=exp(-abs(ray.y+.17*ray.x-.35)*31.)+exp(-abs(bands+.24)*28.);
    vec3 ice=vec3(.17,.48,1.)+.26*ray.y;
    vec3 c=mix(ice,spectrum*spectrum,heat)*(.64+rim+flare*2.2);
    c+=pearl*(bevel+corners)*2.6+vec3(.37,.45,.82)*rim*rim;
    gl_FragColor=vec4(max(c,vec3(0.)),min(.94,.31+.36*rim+bevel+corners+.29*flare)*exp(-dist*.009));`,"local=p;"+Ji,"alpha","varying vec3 local;");a.forceSinglePass=!0;const s=new O,o=new Pt;o.moveTo(0,4),o.lineTo(-Math.sqrt(12),-2),o.lineTo(Math.sqrt(12),-2),o.closePath(),t.put(s,a,new _t(o,{depth:2.68,bevelEnabled:!1}),0,0,-1.34),t.repeat(t,s,e.length,(i,r,n)=>{const[d,l,c,h,p]=e[r];i.position.set(d,l+.32*Ne(.29*n+r),c),i.rotation.set(.16*Ne(r),h+.14*n,.17*Et(r+.12*n),"YXZ"),i.scale.setScalar(1.18*p)})}function uc(t,e){const a=t.shader(`${Gs}
    float stripe=n(vec2(v.x*34.+.021*t,v.y*.33));
    vec3 band=.51+.49*cos(v.x*7.1+vec3(0.,2.1,4.2));
    vec3 light=mix(vec3(.29,.64,1.),band,heat);
    float soft=sin(3.1415926*v.x);
    float ends=smoothstep(0.,.39,v.y)*(1.-smoothstep(.72,1.,v.y));
    gl_FragColor=vec4(light,soft*soft*ends*(.19+.31*stripe)*exp(-dist*.021));`,`
    vec3 centre=instanceMatrix[3].xyz;
    vec3 side=vec3(centre.z-cameraPosition.z,0.,cameraPosition.x-centre.x);
    side/=max(.001,length(side));
    p=centre+side*p.x*(6.-3.8*v.y);
    p.y-=centre.y*(1.-v.y);
    p.x-=sign(centre.x)*(1.-v.y)*4.3;`,"add");a.forceSinglePass=!0;const s=new ce(new W(1,1),a,e.length);e.forEach(([o,i,r],n)=>s.setMatrixAt(n,new Pe().makeTranslation(o,i,r))),s.frustumCulled=!1,t.root.add(s)}function fc(t,e){const a=t.shader(`${Gs}
    vec2 q=v-.5;
    float r=length(q);
    float silk=exp(-abs(r-.17)*39.)*smoothstep(.4,1.,cos(11.*bearingAngle(q)));
    float star=2.4*exp(-r*r*620.)+.43*exp(-r*9.);
    vec3 light=gilt;
    gl_FragColor=vec4(light,(star+.27*silk)*life*exp(-.027*dist));`,`
    float id=float(gl_InstanceID);
    float h=fract(id*.618034+t*(.014+.007*sin(id)));
    life=smoothstep(0.,.13,h)*(1.-smoothstep(.79,1.,h));
    vec3 centre=instanceMatrix[3].xyz;
    centre.xz+=.61*vec2(sin(id+t*.31),cos(id+t*.19));
    centre.y+=h*17.;
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");a.side=Me;const s=new ce(new W(1,1),a,840);for(let o=0;o<s.count;o++){const i=Bt[o%2]*((e?8:11)+t.rand()*21),r=e?Bt[(o>>1)%2]*(8+t.rand()*24):t.rand()*68-12,n=.42+t.rand()*.92;s.setMatrixAt(o,new Pe().makeScale(n,n,n).setPosition(i,.12,r))}s.frustumCulled=!1,t.root.add(s)}const{PI:fo,sin:ht,cos:dt}=Math,Ss=fo*2,vo=[-1,1],vc="p=(instanceMatrix*vec4(p,1.)).xyz;",ba=`
  float heat=smoothstep(.28,.9,H);
  vec3 pearl=mix(vec3(.79,.91,1.),vec3(1.,.76,.39),heat);`,gc=`
  vec2 q=dome*8.;
  float swell=n(q+t*.052)+.37*n(q*3.-t*.083);
  float boundary=y-.66+.063*(swell-.67);
  float windowLight=smoothstep(-.032,.04,boundary);
  float lace=caustic(q+t*.048)+caustic(q.yx*1.38-t*.07)+.48*caustic(q*3.2);
  vec3 deep=mix(vec3(.004,.008,.063),vec3(.001,.036,.109),heat);
  vec3 sea=mix(vec3(.077,.16,.51),vec3(.011,.62,.62),heat);
  vec3 c=deep+sea*(.09+.35*swell+.29*lace)*y*y;
  c+=sea*(.22+.42*lace)*windowLight;
  c+=vec3(.49,.91,1.)*(.46*exp(-abs(boundary)*43.)+windowLight*(.07+lace*.41));
  c+=pearl*exp(-length(dome-vec2(-.04,-.17))*10.)*(1.9+lace);
  float stripe=n(35.*d.xz/max(.001,length(d.xz))+t*.035);
  c+=sea*.29*stripe*stripe*smoothstep(.01,.39,y)*(1.-windowLight);`;function yc(t,e){if(t!=="coral_glass_reef")return;const a=new A,s={color:741994,density:.022,background:465218,sunPosition:[-3,15,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new A,waterGlow:new A},o=`${ba}
    vec3 d=ray/max(length(ray),.0001);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${gc}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.115,y)),1.);`;function i(r){const n=[],d=[];for(const m of vo)if(e)for(const f of vo)n.push([m*11.7,f*19,m*f*.45,1.1],[m*19,f*11.7,m*f*1.12,1.1]),d.push([m*15,f*34,m*f*.32,1.31],[m*34,f*15,m*f*1.25,1.31],[m*31,f*31,m*f*.78,1.39]);else for(let f=0;f<5;f++){const v=42-f*13;n.push([m*(f===2?15:11.4),v,-m*.59,1+.12*ht(f+m)]),d.push([m*(f===4?15:25),v-12,-m*(f===4?.31:.88),1.27+.21*dt(f)])}bc(r,n),xc(r,e,n,d),wc(r,n.concat(d));const l=new A,c=new A,h=new A,u=[[a,1583202,s.color],[l,12310783,10092525],[c,11322623,6934510],[h,3357035,11421042],[r.stone.color,7571624,3695476],[r.basalt.color,2635356,1585218],[r.brass.color,12244991,14850636],[r.brass.emissive,1320779,4856067],[r.gold.color,11526143,16755527],[s.waterTint,11324159,10020844],[s.waterGlow,923962,338496]].map(([m,f,v])=>[m,new A(f),new A(v)]);return m=>{const f=Q.smoothstep(m,.28,.9);for(const[v,g,y]of u)v.lerpColors(g,y,f);r.gold.color.multiplyScalar(2.6),s.sunColor=l.getHex(),s.hemiSky=c.getHex(),s.hemiGround=h.getHex(),s.sunIntensity=1.72+f*.58,s.hemiIntensity=1.32}}return{sky:o,fog:s,haze:a,build:i}}function er(t,e,a){t.batch(e);const s=a.map(([o,i,r,n])=>new Pe().makeRotationY(r).scale(new ue(n,n,n)).setPosition(o,0,i));for(const o of e.children)if(o instanceof U){const i=new ce(o.geometry,o.material,a.length);s.forEach((r,n)=>i.setMatrixAt(n,r)),t.root.add(i)}}function bc(t,e){const a=new O;for(const i of vo){t.spin(a,t.brass,3.54*i,0,0,[[.68,-.2],[.6,.64],[.29,1.1],[.14,3.8],[.22,4.2],[0,4.2]],12);for(const[r,n,d]of[[t.brass,.13,0],[t.gold,.024,.13]])t.wire(a,r,n,[3.54*i,.4,d],[4*i,3,d],[3.6*i,5.1,d],[2*i,7.23,d],[0,8,d]);t.ring(a,t.gold,.52,.034,i*3.54,.79,0).rotation.x=fo/2}t.wire(a,t.brass,.08,[-3.54,4.2,0],[-2.85,4.49,.18],[-2.11,4.2,.34]);function s(i){const r=3.54*Math.exp(-.164*i);return new ue(r*dt(i),4.2+r*ht(i),.34*ht(i*.5))}const o=new hs(Array.from({length:105},(i,r)=>s(r*fo/20)));t.put(a,t.brass,new wt(o,142,.108,8)),t.put(a,t.gold,new wt(o,142,.027,5),0,0,.104);for(let i=0;i<31;i++){const r=i*.32,n=s(r),d=s(r+Ss),l=n.clone().lerp(d,.52).add(new ue(-ht(r),dt(r),.34).multiplyScalar(.69*Math.exp(-.16*r)));t.put(a,t.brass,new wt(new Zr(n,l,d),6,.038,5))}t.ball(a,t.gold,.21,0,4.2,0),er(t,a,e)}function xc(t,e,a,s){const o=new O,i=[];for(const[h,p,u,m]of a)i.push([h,p,u+.31,m*.91],[h+Math.sign(h)*4,p+3,u-.82,m*.63]),e&&Math.abs(h)<Math.abs(p)&&i.push([Math.sign(h)*10,Math.sign(p)*10,u+.52,.74]);for(const[h,p,u,m]of s)i.push([h,p,u,m*1.52]);const r=t.shader(`${ba}
    vec3 eye=cameraPosition-p;
    eye/=max(.0001,length(eye));
    vec3 face=gradient/max(.0001,length(gradient));
    float rim=1.-clamp(abs(dot(face,eye)),0.,1.);
    vec3 ray=reflect(-eye,face);
    vec3 bend=refract(-eye,face,.74);
    float glint=exp(-abs(ray.y-.64)*19.)+.45*exp(-abs(bend.y+.51)*17.);
    float ribs=v.x*69.115+.81*sin(8.*v.y+v.x*32.);
    float filigree=abs(sin(ribs*2.)+.54*sin(34.*v.y+cos(ribs)*3.));
    float vein=1.-smoothstep(.06,.27+min(.58,fwidth(filigree)),filigree);
    float lip=exp(-abs(1.-v.y)*67.);
    float glow=.13+.33*v.y+.41*vein+.63*rim*rim+.75*lip;
    vec3 rose=mix(vec3(.85,.008,.102),vec3(1.,.22,.11),v.y*v.y);
    vec3 dye=mix(rose,vec3(.003,.72,.48),smoothstep(.43,.57,seed));
    vec3 c=mix(vec3(.78,.89,1.),dye,heat)*glow;
    c+=pearl*(1.28*glint+.052*vein+.092*rim);
    c=mix(haze,c,exp(-.00048*dist*dist));
    gl_FragColor=vec4(c,min(.93,.22+.45*vein+.54*rim+.65*lip+.26*glint)*exp(-dist*.016));`,`seed=fract(float(gl_InstanceID)*.618+step(0.,p.z)*.47);
     gradient=mat3(instanceMatrix)*normal;`+vc,"alpha","varying vec3 gradient; varying float seed;");r.forceSinglePass=!0;const n=new W(1,1,66,13),{position:d,uv:l}=n.attributes;function c(h,p){const u=2.55*(h-.5),m=dt(h*Ss*11),f=.21+p*(4.68+.21*m+.44*ht(18*h)+.36*dt(u*3));return[f*ht(u)*.78,.23+f*dt(u),-.66+p*(.44*m+.67*ht(u*5))]}for(let h=0;h<d.count;h++){const[p,u,m]=c(l.getX(h),l.getY(h));d.setXYZ(h,p,u,m)}n.computeVertexNormals(),t.put(o,r,n);for(let h=0;h<=11;h++){const p=h/11,[u,m,f]=c(p,1);t.put(o,t.gold,new ro(.081),u,m,f),t.put(o,r,new wt(new hs([0,.3,.6,.81,1].map(v=>new ue(...c(p+.025*ht(8*v+h)*(1-v),v)))),9,.056,5))}for(let h=0;h<3;h++){const p=t.group(o,(h-1)*1.58,0,1.31+.46*dt(h));p.rotation.z=(1-h)*.37,p.scale.setScalar([.78,1,.59][h]);const u=t.spin(p,r,0,0,0,[[.6,0],[.26,.46],[.28,1.2],[.54,1.81],[1.04,2.14],[1.09,2.44],[.91,2.51]],40),m=u.geometry.attributes.position;for(let f=0;f<m.count;f++){const v=m.getY(f),g=dt(10*Ss*u.geometry.attributes.uv.getX(f))*v*.064;m.setXYZ(f,m.getX(f)*(1+g),v+g,m.getZ(f)*(1+g))}u.geometry.computeVertexNormals(),t.ball(p,t.gold,.3,0,2.19,0);for(let f=0;f<10;f++)t.put(p,t.gold,new ro(.052),1.06*ht(f*Ss/10),2.68,1.06*dt(f*Ss/10))}er(t,o,i)}function wc(t,e){const a=t.shader(`${ba}
    float stripe=n(vec2(v.x*23.+t*.046,v.y*.56));
    float soft=sin(3.14159*v.x)*sin(3.14159*v.y);
    vec3 light=mix(vec3(.31,.44,1.),vec3(.16,.91,1.),heat);
    gl_FragColor=vec4(light,soft*soft*(.064+.36*stripe*stripe)*exp(-dist*.022));`,`
    vec3 centre=instanceMatrix[3].xyz;
    vec3 side=vec3(centre.z-cameraPosition.z,0.,cameraPosition.x-centre.x);
    p=centre+side/max(.001,length(side))*p.x*(6.-4.*v.y);
    p.y=26.*v.y;
    p.x-=sign(centre.x)*3.4*v.y;`,"add");a.forceSinglePass=!0;const s=t.shader(`${ba}
    vec2 q=v*2.-1.;
    float r=length(q);
    float rim=exp(-abs(r-.73)*15.);
    float spot=exp(-length(q-vec2(-.31,.39))*13.);
    float film=sin(12.*sqrt(max(0.,.55-r*r))+.26*t);
    vec3 c=mix(vec3(.47,.81,1.),pearl,.5+.49*film);
    gl_FragColor=vec4(c,(1.24*rim+3.8*spot+.31*exp(-r*3.))*life*exp(-dist*.016));`,`
    float id=float(gl_InstanceID), h=fract(id*.618+t*(.016+.005*sin(id)));
    life=smoothstep(.0,.08,h)*(1.-smoothstep(.75,1.,h));
    vec3 centre=instanceMatrix[3].xyz;
    centre.xz+=.4*vec2(sin(h*9.+t*.31),cos(h*8.+t*.23));
    centre.y+=h*13.;
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"add","varying float life;");s.side=Me;for(const o of[a,s]){const i=o===a?1:48,r=new ce(new W(1,1),o,e.length*i);e.forEach(([n,d],l)=>{for(let c=0;c<i;c++){const h=.09+.29*t.rand()**3,p=c%2?1.64:-1.64;r.setMatrixAt(l*i+c,new Pe().makeScale(h,h,h).setPosition(n+(i===1?0:p+.67*t.rand()),0,d+(i===1?0:2+t.rand())))}}),r.frustumCulled=!1,t.root.add(r)}}const{PI:Ms,sin:Rt,cos:ma}=Math,tr=2*Ms,Ds=[-1,1],Le=ue,kc="p=(instanceMatrix*vec4(p,1.)).xyz;",Aa=`
  float heat=smoothstep(.28,.9,H);
  vec3 gilt=mix(vec3(.48,.73,1.),vec3(1.,.51,.135),heat);
  vec3 pearl=mix(vec3(.76,.93,1.),vec3(1.,.81,.58),heat);`,Sc=`
  vec3 rose=mix(vec3(.14,.28,.65),vec3(1.,.26,.19),heat);
  vec2 silk=vec2(d.x*3.+d.z*2.,y*29.)+n(dome*7.)+t*.009;
  float cloud=smoothstep(.37,.88,.69*n(silk)+.31*n(silk*3.));
  vec3 c=vec3(.009,.013,.081)+rose*exp(-y*5.2)*(.73+.55*cloud);
  c+=gilt*.58*exp(-y*13.);
  vec2 grid=dome*119., cell=floor(grid);
  vec2 q=fract(grid)-.16-.68*vec2(hash(cell+8.),hash(cell-2.));
  float star=smoothstep(.909,1.,hash(cell));
  c+=pearl*star*(1.46+.76*sin(t*1.63+hash(cell-5.)*62.))*exp(-dot(q,q)*121.);
  vec3 axis=vec3(0.,.35112,-.93633);
  float r=length(d-axis), limb=abs(r-.105);
  vec2 orbit=mat2(.96,-.28,.28,.96)*vec2(d.x,dot(d,vec3(0.,-axis.z,axis.y)));
  float band=length(orbit*vec2(1.,4.6));
  float hoop=exp(-abs(band-.192)*429.)+.58*exp(-abs(band-.205)*567.);
  c+=rose*.62*exp(-limb*11.)+gilt*.58*exp(-limb*61.);
  vec3 moon=mix(vec3(.023,.037,.13),rose*.48,smoothstep(-.095,.11,orbit.y));
  float crescent=smoothstep(.093,.099,length(orbit+vec2(-.021,.009)));
  c=mix(moon+pearl*crescent*1.55,c,smoothstep(.103,.106,r));
  c+=pearl*(1.26*exp(-limb*419.)+hoop*step(.0,dot(d,axis))*max(step(orbit.y,0.),step(.105,r)));`;function Mc(t,e){if(t!=="amber_sakura_observatory")return;const a=new A,s={color:12941696,density:.017,background:592161,sunPosition:[-3,8,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new A,waterGlow:new A},o=`${Aa}
    vec3 d=ray/max(.001,length(ray));
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${Sc}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.116,y)),1.);`;function i(r){const n=[];for(const u of Ds)if(e)for(const m of Ds)n.push([u*14,m*21,u>0?Ms:0],[u*21,m*14,m*Ms/2]);else for(let m=0;m<5;m++){const f=40-m*12+(r.stairs?1.55*Rt(m*Ms/2):0);n.push([u*(m===2&&r.stairs?17.6:14),f,u>0?Ms:0])}Pc(r,n),Cc(r,e);const d=new A,l=new A,c=new A,p=[[a,2637428,s.color],[d,12310783,16760204],[l,11322623,16370655],[c,3357035,12407648],[r.stone.color,7769262,7357005],[r.basalt.color,2306905,4334901],[r.brass.color,12244991,14850636],[r.brass.emissive,1320779,4856067],[r.gold.color,11526143,16759133],[s.waterTint,11853055,16766409],[s.waterGlow,726326,2952227]].map(([u,m,f])=>[u,new A(m),new A(f)]);return u=>{const m=Q.smoothstep(u,.28,.9);for(const[f,v,g]of p)f.lerpColors(v,g,m);r.gold.color.multiplyScalar(2.6),s.sunColor=d.getHex(),s.hemiSky=l.getHex(),s.hemiGround=c.getHex(),s.sunIntensity=1.74+m*.66,s.hemiIntensity=1.14}}return{sky:o,fog:s,haze:a,build:i}}function go(t,e,a,s){const o=new ce(e,a,s.length);s.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,t.root.add(o)}function Pc(t,e){const a=t.shader(`${Aa}
    vec3 face=gradient/max(.001,length(gradient));
    float grain=n(vec2(v.x*31.,v.y*6.))+.38*n(v*67.);
    float snow=smoothstep(.08,.54,face.y+.32*(grain-.6))*(1.-heat);
    vec3 wood=vec3(.022,.008,.016)*(.38+grain)+gilt*.12*max(0.,face.y);
    vec3 c=mix(wood,pearl*(.29+grain*.48),snow);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00036)),1.);`,"gradient=normal;","solid","varying vec3 gradient;"),s=new O,o=[],i=[],r=[];for(const[n,d,l]of e){let c=function(v,g,...y){const b=new hs(y),w=new wt(b,y.length*3,1,8),{position:S,uv:P}=w.attributes,z=new Le;for(let T=0;T<S.count;T++){const L=P.getX(T),x=b.getPointAt(L),C=g+(v-g)*(1-L)**1.4;z.fromBufferAttribute(S,T).sub(x).multiplyScalar(C*(1+.11*Rt(P.getY(T)*19+L*5))).add(x),S.setXYZ(T,z.x,z.y,z.z)}w.computeVertexNormals(),t.put(h,a,w)};const h=t.group(s,n,0,d,l),p=t.rand()*1.7;h.updateMatrix();for(let v=0;v<7;v++){const g=v*tr/7,y=ma(g),b=Rt(g);c(.66,.09,new Le(.45*y,1.52,.47*b),new Le(1.44*y,.51,1.46*b),new Le(3*y,-.31,3*b))}const u=new Le(-.59,3.8,.26),m=new Le(2.32,6.65+p,-.47),f=new Le(4.96,7.23+p,.21);c(1.61,.12,new Le(0,-.52,0),new Le(.39,1.71,-.1),u,new Le(.08,5.51,.17),m,f,new Le(6,9.05+p,0)),r.push(f.clone().applyMatrix4(h.matrix));for(let v=0;v<9;v++){const g=v*2.4,y=v<4?u:v<7?m:f,b=new Le(v>=7?5.9:1+4.92*ma(g),6.32+v*.52+p,4.41*Rt(g)+t.rand()-.5),w=y.clone().lerp(b,.58).add(new Le(-.67,.88,t.rand()-.48));c(v<4?.53:.29,.054,y,w,b);for(const S of Ds){const P=b.clone().add(new Le(-1.32*t.rand(),S*.84,S*(1+t.rand())));c(.15,.021,w,b.clone().lerp(P,.5),P),P.applyMatrix4(h.matrix);const z=1.43+.81*t.rand();o.push(new Pe().makeScale(z,.56*z,z).setPosition(P));for(let T=0;T<72;T++){const L=t.rand()*2-1,x=z*Math.sqrt(1-L*L),C=T*2.4,q=.16+.39*t.rand();i.push(new Pe().makeScale(q,q,q).setPosition(P.x+x*ma(C),P.y+L*z*.56,P.z+x*Rt(C)))}}}}t.batch(s),t.root.add(s),_c(t,o,i),Ic(t,r)}function _c(t,e,a){const s=`${Aa}
    vec3 blush=mix(vec3(.32,.68,1.),vec3(1.,.092,.235),heat);
    vec3 ivory=mix(vec3(.84,.97,1.),vec3(1.,.72,.59),heat);`,o=t.shader(`${s}
    float grain=n(p.xz*4.8+p.y*2.);
    float lit=clamp(.27+.5*height+.5*grain,.0,1.);
    vec3 c=mix(blush*.36,ivory*1.25,lit*lit);
    gl_FragColor=vec4(mix(haze,c,exp(-.00046*dist*dist)),.54+.43*grain);`,"height=p.y;p*=.91+.08*sin(p.x*11.+p.z*8.);"+kc,"alpha","varying float height;");o.side=Me,go(t,new ro(1,2),o,e);const i=t.shader(`${s}
    vec2 q=v*2.-1.;
    float r=length(q), a=bearingAngle(q)+seed*6.28;
    float lobe=mix(.56+.36*cos(6.*a),.73+.19*cos(5.*a),heat);
    float edge=1.-smoothstep(lobe-.12,lobe+.07,r);
    vec3 c=mix(blush,ivory,.62*seed+.38*r)+pearl*exp(-r*9.);
    gl_FragColor=vec4(mix(haze,c,exp(-.00029*dist*dist)),edge*.88);`,`
    seed=fract(float(gl_InstanceID)*.61803);
    p=instanceMatrix[3].xyz+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"alpha","varying float seed;");i.side=Me,go(t,new W,i,a)}function Ic(t,e){const a=new O;t.wire(a,t.brass,.028,[0,1.58,0],[0,3.54,0]),t.ring(a,t.brass,1.62,.092),t.ring(a,t.gold,1.51,.021),t.ring(a,t.brass,1.44,.064).rotation.y=1.13,t.ring(a,t.gold,1.38,.023).rotation.x=.93,t.ring(a,t.brass,1.21,.045).rotation.set(1.34,.04,-.54,"ZXY"),t.spin(a,t.brass,0,0,0,[[0,-2.14],[.16,-1.72],[.037,-1.49],[.037,1.52],[.18,1.69],[0,2.1]],12);for(let s=0;s<48;s++){const o=s*tr/48;t.put(a,t.gold,new j(.032,s%4?.086:.24,.049),1.46*Rt(o),1.46*ma(o),0).rotation.z=-o}t.ball(a,t.gold,.26,0,0,0),t.ball(a,t.gold,.12,0,-2.11,0),t.repeat(t,a,e.length,(s,o,i)=>{s.position.copy(e[o]),s.position.y-=3.52,s.rotation.y=.85*o+i*.086+.16*Rt(.26*i+o)})}function Cc(t,e){const a=t.shader(`${Aa}
    vec2 q=v*2.-1.;
    float r=length(q*vec2(1.46+.47*q.y,1.));
    float notch=.21*exp(-abs(q.x)*16.)*step(q.y,0.);
    float alpha=1.-smoothstep(.72,.98,r+notch);
    vec3 c=mix(vec3(.61,.91,1.),vec3(1.,.35,.49),heat)+pearl*(.49+.44*q.y);
    gl_FragColor=vec4(c,alpha*fade*exp(-.00054*dist*dist));`,`
    float id=float(gl_InstanceID), age=fract(id*.618+t*(.044+.011*sin(id)));
    fade=smoothstep(.0,.08,age)*(1.-smoothstep(.96,1.,age));
    float a=id*2.4+t*1.34;
    vec3 centre=instanceMatrix[3].xyz;
    centre.xz+=.91*vec2(sin(a*.51),cos(a*.47));
    centre.y+=.08+10.*(1.-age);
    p.x*=.63+.32*sin(a*1.46);
    p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
    p=centre+transpose(mat3(viewMatrix))*p*instanceMatrix[0].x;`,"alpha","varying float fade;");a.side=Me;const s=Array.from({length:1152},(o,i)=>{const r=e?Ds[i%2]*(8+22*t.rand()):58*t.rand()-10,n=t.stairs&&Math.abs(r-16)<7?11:7.3,d=Ds[(i>>1)%2]*(n+(e?21:10)*t.rand()),l=.085+.15*t.rand();return new Pe().makeScale(l,l,l).setPosition(d,0,r)});go(t,new W,a,s)}const{PI:Ge,sin:pt,cos:Dt}=Math,Tc=Ge*2,St=[-1,1],yo="p=(instanceMatrix*vec4(p,1.)).xyz;",Fs=`
  float heat=smoothstep(.28,.9,H);
  vec3 gilt=mix(vec3(.44,.76,1.),vec3(1.,.60,.18),heat);
  vec3 pearl=mix(vec3(.78,.94,1.),vec3(1.,.88,.66),heat);`,sr=`
  vec2 grid=dome*145., cell=floor(grid);
  vec2 delta=fract(grid)-.19-.62*vec2(hash(cell-7.),hash(cell+42.));
  float starlight=smoothstep(.86,1.,hash(cell))*exp(-dot(delta,delta)*83.);`,ar=`
  vec3 axes[3]=vec3[3](normalize(vec3(-.19+.078*sin(t*.11),.245+.065*cos(t*.13),-1.)),
    normalize(vec3(.199+.083*cos(t*.091),.236+.073*sin(t*.14),-1.)),
    normalize(vec3(.037+.12*sin(t*.079),.413+.05*cos(t*.09),-1.)));
  vec3 light[3]=vec3[3](mix(pearl,gilt,.53),mix(vec3(.28,.69,1.),vec3(1.,.069,.012),heat),vec3(.073,.29,1.));`,Ac=`${sr}${ar}
  vec3 c=vec3(.004,.006,.026)+mix(vec3(.048,.15,.38),vec3(.32,.08,.105),heat)*exp(-y*5.);
  c+=pearl*starlight*1.5;
  float sum=0.;
  for(int j=0;j<3;j++){
    float f=float(j), radius=.069-.014*f;
    vec3 off=d-axes[j];
    float r=length(off), u=r/radius, a=bearingAngle(off.xy);
    float limb=sqrt(max(0.,1.-u*u));
    float granules=n(off.xy*112.+vec2(.08*t,f*33.));
    float fire=.75+.25*sin(19.*a+.23*t+f*7.)*sin(a*7.-u*3.);
    vec3 face=light[j]*(.63+limb*1.79+granules*.63)+pearl*(.25-.092*f)*limb*limb;
    c+=light[j]*(.39*exp(-r*6.8)+.68*fire*exp(-abs(u-1.)*2.1));
    float arc=r-(.205+.061*f);
    vec3 dispersion=exp(-abs(arc+vec3(-.003,0.,.003))*296.);
    c+=dispersion*mix(light[j],pearl,.44)*(.18+.16*cos(a*3.+t*.12));
    c=mix(face,c,smoothstep(radius-.001,radius+.001,r));
    sum+=cos(74.*r-t*.24+f)*exp(-r*3.);
  }
  c+=pearl*sum*sum*.038;`,zc=`
  float rho=length(d.xz);
  float turn=bearingAngle(d.xz)/6.283185307;
  float pixel=length(fwidth(d.xz))*.159155/max(.001,rho);`,Lc=`${sr}${zc}
  vec3 c=vec3(.003,.009,.038)+haze*exp(-y*4.)+pearl*starlight*.89;
  float u=log(1.+length(dome)*4.)*6.2;
  float du=max(.0001,fwidth(u));
  float a=turn+.003*t;
  vec3 pitch=vec3(24.,96.,384.);
  vec3 width=max(vec3(.0005),pixel*pitch);
  vec3 offset=abs(fract(a*pitch+.5)-.5);
  vec3 line=(1.-smoothstep(vec3(0.),width,offset))*(1.-smoothstep(.2,.48,width));
  float gap=abs(fract(u+.5)-.5);
  float bus=1.-smoothstep(.004,.004+du,gap);
  float rail=1.-smoothstep(.0,du,abs(gap-.109));
  float tick=line.y*(1.-smoothstep(.07,.17,gap))+line.z*.65*(1.-smoothstep(.016,.052,gap));
  float pin=length(vec2(gap,offset.x*.75));
  float pulse=.55+.45*cos(a*75.398224+u*2.3-t*1.2);
  vec3 ink=mix(vec3(.09,.68,1.),gilt,.5+.5*cos(u*1.8));
  float branch=abs(fract(a*96.+clamp(gap-.23,0.,.11)*4.+.5)-.5);
  float via=(1.-smoothstep(0.,width.y,branch))*(1.-smoothstep(.14,.37,width.y));
  float circuit=.78*bus+.26*rail+.42*line.x+tick+.22*via*smoothstep(.12,.22,gap);
  c+=smoothstep(.046,.16,rho)*(ink*circuit+pearl*pulse*(2.8*exp(-pin*43.)+.34*exp(-pin*8.)));
  float iris=abs(rho-.134);
  c+=pearl*(2.4*exp(-iris*223.)+.26*exp(-iris*23.)+1.9*exp(-rho*28.));
  c+=gilt*exp(-iris*54.)*(.6+.38*cos(turn*150.79645+t*.46))*smoothstep(.04,.1,rho);`,ci={trisol_syzygy_plain:{body:Ac,sculpt:Dc,fogHex:8734562,warmSun:16764830,warmWater:16045764,warmGlow:1970468},sophon_sky_lattice:{body:Lc,sculpt:Fc,fogHex:2374504,warmSun:11855103,warmWater:10935551,warmGlow:662582}};function $c(t,e){if(!Object.hasOwn(ci,t))return;const{body:a,sculpt:s,fogHex:o,warmSun:i,warmWater:r,warmGlow:n}=ci[t],d=new A,l={color:o,density:.013,background:461336,sunPosition:[2,9,-11],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new A,waterGlow:new A},c=`${Fs}
    vec3 d=ray/max(.001,length(ray));
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${a}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.071,y)),1.);`;function h(p){const u=[];for(const w of St)if(e)for(const S of St)u.push([w*14,S*24,Math.atan2(-w*.83,-S)],[w*24,S*14,Math.atan2(-w,-S*.83)]);else for(let S=0;S<5;S++){const P=S===2&&p.stairs?19:S===4?18:14.8;u.push([w*P,43-14*S,-w*.94])}const m=u.map(([w,S,P])=>new Pe().makeRotationY(P).setPosition(w,0,S));s(p,m);const f=new A,v=new A,g=new A,b=[[d,2111072,o],[f,12115199,i],[v,11060991,12636920],[g,2503768,4338260],[p.stone.color,7111332,4213346],[p.basalt.color,1911624,1580078],[p.brass.color,11720959,15246420],[p.brass.emissive,1189960,4988166],[p.gold.color,11067647,16760418],[l.waterTint,10409215,r],[l.waterGlow,529454,n]].map(([w,S,P])=>[w,new A(S),new A(P)]);return w=>{const S=Q.smoothstep(w,.28,.9);for(const[P,z,T]of b)P.lerpColors(z,T,S);p.gold.color.multiplyScalar(2.6),l.sunColor=f.getHex(),l.hemiSky=v.getHex(),l.hemiGround=g.getHex(),l.sunIntensity=2.3+S*.82,l.hemiIntensity=1.15}}return{sky:c,fog:l,haze:d,build:h}}function or(t,e,a,s){const o=new ce(e,a,s.length);s.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,t.root.add(o)}function Ec(t,e,a){t.batch(e);for(const s of e.children)s instanceof U&&or(t,s.geometry,s.material,a)}function xa(t,e,a,s){t.repeat(t,e,a.length,(o,i,r)=>{o.matrixAutoUpdate=!1,s(o,i,r),o.updateMatrix(),o.matrix.premultiply(a[i])})}function Rc(t,e,a){const o=t.shader(`${Fs}
    vec2 q=2.*v-1.;
    float stroke=min(abs(length(q)-.59),abs(q.x)+max(0.,abs(q.y)-.9));
    float glow=1.-smoothstep(.028,.029+fwidth(stroke),stroke);
    gl_FragColor=vec4(mix(gilt,pearl,seed)*2.,glow*fade*exp(-.00035*dist*dist));`,`
    float id=float(gl_InstanceID);
    seed=fract(id*.618);
    float age=fract(id*.373+t*(.034+.011*seed));
    float a=age*8.+floor(seed*4.)*1.57+sin(id)*.29+t*.18;
    fade=sin(age*3.14159);
    vec3 stream=vec3((3.+seed*2.)*cos(a),.7+age*12.+.48*sin(id),3.+2.6*sin(a));
    p=(instanceMatrix*vec4(stream,1.)).xyz+transpose(mat3(viewMatrix))*p*(.55+seed);`,"add","varying float fade,seed;"),i=.26;or(t,new W(i,i),o,Array.from({length:e.length*25},(r,n)=>e[n%e.length]))}function Dc(t,e){const a=new O;for(const d of St){for(const l of St)t.bevel(a,t.basalt,.85,11.6,.72,l*4,5.7,d,.12),t.bevel(a,t.brass,.13,11.5,.1,l*3.8,5.75,d+.38),t.bevel(a,t.stone,1.38,1.6,1.35,l*4,.7,d,.13);t.ring(a,t.basalt,4,.41,0,11.5,d,Ge),t.ring(a,t.brass,3.66,.08,0,11.5,d+.23,Ge),t.ring(a,t.gold,4.07,.037,0,11.5,d+.41,Ge)}t.put(a,t.brass,new te(.42,.42,3.5,24),0,15.3).rotation.x=Ge/2,t.ring(a,t.brass,1.4,.11,0,15.3,1.45),t.ring(a,t.gold,1.05,.044,0,15.3,1.45),t.ring(a,t.brass,1.23,.063,0,15.3,1.45).rotation.x=.94;for(let d=-8;d<=8;d++){const l=d*.036;t.bevel(a,t.brass,.067,d%4===0?.73:.36,.1,11.58*pt(l),15.3-11.58*Dt(l),-.08).rotation.z=l}for(const d of[11.4,11.76])t.ring(a,t.gold,d,.028,0,15.3,0,.61).rotation.z=-Ge/2-.305;Ec(t,a,e);const s=new O;for(const d of St)t.bevel(s,t.brass,.08,11,.08,.14*d,-5.5,0);t.spin(s,t.brass,0,-11.55,0,[[0,-1.32],[.36,-.72],[.93,-.25],[.97,.1],[.55,.61],[.22,1],[0,1.02]],32),t.ring(s,t.gold,1.01,.04,0,-11.56).rotation.x=Ge/2,t.ring(s,t.brass,1.36,.057,0,-11.55),t.ring(s,t.brass,1.18,.042,0,-11.55).rotation.y=.76,xa(t,s,e,(d,l,c)=>{d.position.set(0,15.3,0),d.rotation.set(0,0,.186*pt(c*(.68+.037*l)+l*1.4))});const o=t.shader(`${Fs}${ar}
    vec3 eye=normalize(cameraPosition-p), N=normalize(grad), R=reflect(-eye,N);
    float rim=pow(1.-clamp(abs(dot(N,eye)),0.,1.),2.7);
    vec3 c=mix(vec3(.013,.021,.063),vec3(.42,.65,.95),smoothstep(.0,.68,R.y));
    c+=pearl*(exp(-abs(R.y)*31.)+rim*.88)+gilt*.32*exp(-abs(R.y+.17)*16.);
    for(int j=0;j<3;j++){
      float r=length(R-axes[j]);
      c+=light[j]*(4.*exp(-r*r*166.)+.74*exp(-r*5.));
    }
    gl_FragColor=vec4(mix(haze,c,exp(-.00016*dist*dist)),1.);`,"grad=mat3(instanceMatrix)*normal;"+yo,"solid","varying vec3 grad;"),i=new O,r=Array.from({length:25},(d,l)=>{const c=Ge*l/24;return[pt(c)*(.63+.32*Dt(c)),-1.52*Dt(c)]});t.spin(i,o,0,0,0,r,32).rotation.z=Ge/2;const n=t.shader(`${Fs}
    gl_FragColor=vec4(pearl,pow(1.-v.x,2.)*.85*exp(-dist*.026));`,yo);t.ring(i,n,2.1,.054,0,0,-2.1,2.45).rotation.set(-Ge/2,0,-Ge/2),xa(t,i,e,(d,l,c)=>{const h=c*.31+l*2.39;d.position.set(2.1*Dt(h),6.4+.68*pt(c*.47+l),4.3+2.1*pt(h)),d.rotation.set(0,Ge/2-h,0)})}function Fc(t,e){const a=new O,s=t.shader(`${Fs}
    vec2 uv=(v-.5)*vec2(5.,16.);
    vec3 eye=normalize(cameraPosition-p);
    float rim=pow(1.-abs(dot(eye,normalize(grad))),2.);
    float edge=min(2.5-abs(uv.x),8.-abs(uv.y));
    float track=abs(uv.x)+.31*clamp(abs(uv.y)-2.,0.,2.);
    vec2 route=vec2(track*3.,uv.y*.75);
    vec2 g=abs(fract(route+.5)-.5);
    vec2 aa=max(fwidth(route),vec2(.01));
    float etch=1.-smoothstep(.0,aa.x+.021,g.x);
    float pin=exp(-length(g)*17.);
    float ring=abs(length(uv)-1.81);
    float beam=exp(-abs(fract(uv.y*.071-t*.082+floor(route.x+.5)*.24)-.5)*22.);
    vec3 hue=mix(vec3(.048,.64,1.),gilt,.5+.48*sin(uv.y*.75));
    float trace=etch*(.13+.66*beam)+pin*1.6+exp(-ring*38.)+exp(-abs(edge-.16)*34.);
    vec3 c=hue*(.14+rim+trace)+pearl*(beam*.18+pin);
    gl_FragColor=vec4(c,clamp(.27+rim+trace,.0,.94)*exp(-.00018*dist*dist));`,"grad=mat3(instanceMatrix)*normal;"+yo,"alpha","varying vec3 grad;");t.bevel(a,s,5,16,.34,0,9,0,.13);for(const o of St){t.bevel(a,t.basalt,.38,16.9,.61,o*2.56,9,0,.09),t.bevel(a,t.brass,.073,16.6,.1,o*2.5,9,.31),t.bevel(a,t.basalt,5.3,.41,.62,0,9+o*8,0,.09),t.bevel(a,t.gold,4.76,.05,.08,0,9+o*7.9,.32);for(const i of St)t.bevel(a,t.brass,.68,1.2,.73,o*2.53,9+i*7.59,0,.08)}xa(t,a,e,(o,i,r)=>{o.position.set(0,.35*pt(i+r*.36),0),o.rotation.set(-.057,.12*pt(i*2.4),.065*Dt(i))});for(const o of St){const i=new O,r=2.14+o*.48;t.ring(i,t.brass,r,.087),t.ring(i,t.gold,r-.18,.032),t.ring(i,t.brass,r-.34,.052).rotation.y=.63;for(let n=0;n<12;n++){const d=Tc*n/12;t.bevel(i,t.gold,.06,n%3===0?.37:.16,.1,-r*pt(d),r*Dt(d),0).rotation.z=d}o<0&&t.put(i,t.gold,new Ee(.58)),xa(t,i,e,(n,d,l)=>{n.position.set(0,8.35+.47*pt(d+l*.36),3.7),n.rotation.set(.55*o+.27*Dt(l*.27+d),o*l*.31+d*.66,o*l*.16)})}Rc(t,e)}const{PI:Ns,sin:wa,cos:ir}=Math,rr=Ns*2,ds=[-1,1],qs=Pe,Us="p=(instanceMatrix*vec4(p,1.)).xyz;",Wt=`
  float heat=smoothstep(.28,.90,H);
  vec3 brass=mix(vec3(.48,.74,1.),vec3(1.,.47,.108),heat);
  vec3 silver=mix(vec3(.72,.91,1.),vec3(1.,.85,.61),heat);`,qc=`
  vec3 umber=mix(vec3(.016,.036,.076),vec3(.076,.016,.018),heat);
  vec3 dust=mix(vec3(.28,.47,.65),vec3(1.,.28,.049),heat);
  vec3 c=umber+exp(-y*3.4)*dust*1.25;
  vec3 pole=normalize(vec3(-.052,.306,-1.));
  vec3 east=normalize(cross(pole,vec3(0,1,0)));
  vec2 q=mat2(.96,-.28,.28,.96)*vec2(dot(d,east),dot(d,cross(east,pole)));
  q/=max(.1,dot(d,pole));
  float r=length(q), edge=abs(r-.185);
  c+=brass*(.62*exp(-edge*9.)+.55*exp(-edge*60.));
  vec3 face=vec3(q/.185,sqrt(max(0.,1.-r*r/.034225)));
  float latitude=face.y-.145*face.z;
  vec2 jet=vec2(q.x*13.+.014*t,latitude*18.);
  jet.y+=.49*n(jet*.8)+.22*n(jet*2.7);
  float bands=.36*n(jet)+.32*n(jet*2.5)+.18*n(jet*8.)+.14*sin(jet.y*9.);
  float light=dot(face,vec3(.83,.46,-.32));
  vec3 cloud=mix(dust*.29,silver,bands)*smoothstep(-.17,.71,light);
  cloud*=.55+.45*smoothstep(.008,.025,abs(latitude+.123));
  vec3 globe=umber*.72+cloud*(brass*.82+.34)+brass*.68*exp(-face.z*6.);
  c=mix(globe,c,smoothstep(.183,.186,r));
  c+=silver*exp(-edge*484.)*(.44+1.9*max(light,0.));
  float orbit=length(vec2(q.x,q.y*6.8));
  float grain=.53+.3*sin(orbit*411.)+.17*sin(orbit*964.);
  float belts=smoothstep(.223,.26,orbit)*(1.-smoothstep(.324,.33,orbit));
  belts*=.23+.77*smoothstep(.002,.006,abs(orbit-.293));
  float rim=exp(-abs(orbit-.36)*345.)+.49*exp(-abs(orbit-.213)*230.);
  float nearArc=max(step(q.y,0.),step(.185,r));
  c+=silver*nearArc*(belts*grain+rim)*(.55+smoothstep(-.23,.26,q.x));
  vec3 satellite=normalize(vec3(.155,.485,-1.));
  float moon=length(d-satellite);
  float crescent=smoothstep(.034,.036,length(d-satellite+vec3(.011,.005,0.)));
  c=mix(umber*1.4+silver*2.6*crescent,c,smoothstep(.034,.036,moon));
  c+=silver*.25*exp(-moon*29.);
  vec2 wind=vec2(4.*d.x+3.*d.z-t*.013,y*23.);
  wind.y+=n(dome*8.)+n(wind*.82);
  float veil=.49*n(wind)+.32*n(wind*2.6)+.19*n(wind*7.);
  float gust=smoothstep(.23,.77,veil)*exp(-y*5.)*(.25+.75*smoothstep(.11,.23,r));
  c=mix(c,dust+brass*veil*1.8,min(1.,gust*1.47));
  c+=silver*exp(-y*11.)*(.36+1.7*exp(-abs(d.x-.24)*7.));`,Oc=`
  vec3 deep=mix(vec3(.005,.017,.041),vec3(.009,.004,.046),heat);
  vec3 c=deep*(.54+n(dome*7.));
  vec2 stars=dome*136., cell=floor(stars);
  vec2 dotUV=fract(stars)-.17-.66*vec2(hash(cell+4.),hash(cell-2.));
  c+=silver*smoothstep(.83,1.,hash(cell))*exp(-dot(dotUV,dotUV)*107.)*1.49;
  float x=d.x+.24*d.z;
  float crease=y-.218-.57*x*x-.38*d.x;
  float depth=abs(crease);
  vec2 uv=vec2(x*6.+d.z*3.,sqrt(.02+depth)*10.);
  uv.x+=uv.y*mix(-.36,.51,step(0.,crease));
  vec2 f=fract(uv);
  vec3 lines=abs(fract(vec3(uv,uv.x+uv.y)+.5)-.5);
  float mesh=min(lines.z,min(lines.x,lines.y));
  float joint=length(lines.xy);
  float facet=hash(floor(uv)+step(1.,f.x+f.y)*33.);
  float phase=9.*x+sqrt(depth)*12.+facet*1.2+.22*sin(t*.17);
  vec3 prism=.515+.48*cos(phase+vec3(0.,2.15,4.23));
  prism=mix(vec3(.23,.67,1.)+.29*prism,prism,heat);
  float wing=exp(-depth*mix(30.,7.,step(0.,crease)));
  float raylet=exp(-abs(fract(uv.y*3.)-.5)*46.);
  c+=prism*wing*(.09+.72*facet*facet+.35*raylet);
  c+=silver*(.13*exp(-mesh*76.)+2.6*exp(-joint*51.))*(.12+wing);
  c+=prism*(1.9*exp(-depth*47.)+.34*exp(-depth*7.));
  c+=silver*(2.5*exp(-depth*490.)+.48*exp(-abs(crease-.029)*348.));
  float layer=y-.087-.023*d.x;
  c+=brass*(.68*exp(-abs(layer)*245.)+.17*exp(-abs(layer)*16.));
  c+=silver*.38*exp(-abs(fract(layer*65.)-.5)*33.-abs(layer)*29.);
  vec2 slit=mat2(.89,.456,-.456,.89)*d.xz;
  float cut=abs(slit.x)+.19*pow(abs(slit.y),5.);
  c+=y*(silver*4.*exp(-cut*448.)+prism*1.53*exp(-cut*53.)+.12*exp(-cut*8.));`;function Bc(t,e){const a=t==="brutalist_desert_cathedral";if(!a&&t!=="two_d_foil_horizon")return;const s=new A,o={color:a?15042894:4668285,background:526621,density:a?.016:.011,sunPosition:[7,8,-9],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new A,waterGlow:new A},i=`${Wt}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${a?qc:Oc}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.078,y)),1.);`;function r(n){const d=[];for(const f of ds)if(e)for(const v of ds)d.push([f*13,v*24,Math.atan2(-f,-v*.76)],[f*24,v*13,Math.atan2(-f*.76,-v)]);else for(let v=0;v<5;v++){const g=v===2&&n.stairs?18:v===4?19:14;d.push([f*g,43-v*14,-f*(Ns/2-.53)])}const l=d.map(([f,v,g])=>new qs().makeRotationY(g).setPosition(f,0,v));a?Wc(n,l):Nc(n,l);const c=new A,h=new A,p=new A,m=[[s,a?9481153:1456484,o.color],[c,12772863,a?16760950:16768688],[h,13557487,a?16767916:11841267],[p,3229032,a?11881771:6894965],[n.stone.color,12241882,a?12416080:3355476],[n.basalt.color,3491683,a?4597555:1249574],[n.brass.color,11919359,16166484],[n.brass.emissive,858930,4200196],[n.gold.color,12318463,16757336],[o.waterTint,13033215,a?16766373:14734591],[o.waterGlow,397354,a?3477252:722467]].map(([f,v,g])=>[f,new A(v),new A(g)]);return f=>{const v=Q.smoothstep(f,.28,.9);for(const[g,y,b]of m)g.lerpColors(y,b,v);n.gold.color.multiplyScalar(2.4),o.sunColor=c.getHex(),o.hemiSky=h.getHex(),o.hemiGround=p.getHex(),o.sunIntensity=2.3+v*.8,o.hemiIntensity=1.21}}return{sky:i,fog:o,haze:s,build:r}}function as(t,e,a,s){const o=new ce(e,a,s.length);s.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,t.root.add(o)}function nr(t,e,a){t.batch(e);for(const s of e.children)s instanceof U&&as(t,s.geometry,s.material,a)}function Wc(t,e){const a=new O,s=[],{stone:o,basalt:i,brass:r,gold:n}=t;for(const d of ds){for(const[c,h,p,u,m]of[[i,3.35,2.38,26,3.58],[o,3.66,1.52,24,4.03],[r,3.47,.09,21.8,4.15]]){const f=new Pt;f.moveTo(d*h,-.4),f.lineTo(d*h,9),f.quadraticCurveTo(d*h,14.7,0,18.3),f.lineTo(0,u-2.1),f.lineTo(d*1.45,u),f.lineTo(d*(h+p),10),f.lineTo(d*(h+p),-.4),f.closePath(),t.put(a,c,new _t(f,{depth:m,bevelThickness:.045,bevelSize:.035,bevelSegments:1,curveSegments:12}),0,0,-m/2)}const l=new Pt;l.moveTo(-6,-.4),l.lineTo(-5.3,10),l.lineTo(-1.6,21.5),l.lineTo(-1,15),l.quadraticCurveTo(-4.6,10,-4.55,-.4),t.put(a,o,new _t(l,{depth:.91,bevelEnabled:!1}),d*3.13+.455,0,0).rotation.y=-Ns/2;for(let c=0;c<5;c++){const h=d*(2.83+c*.52),p=22.8-c*1.93,u=-2.69;t.put(a,i,new te(.23,.26,p,10),h,p/2,u),t.put(a,r,new te(.25,.25,.19,10),h,p-.14,u),t.put(a,n,new te(.247,.247,.07,10),h,p-.57,u),t.put(a,r,new j(.046,p-.92,.04),h,p/2-.46,u+.24)}for(let c=0;c<5;c++){const h=7.6-c*.68,p=d*(3.52+c*.48);t.bevel(a,i,.34,h,1.3,p,h/2,1.96),t.bevel(a,r,.085,h-.15,.19,p,h/2,2.64)}for(let c=0;c<3;c++)t.bevel(a,i,.48,4.6+c,.42,d*(.42+.69*c),17.8-.84*c,2.04).rotation.z=-d*.18,t.bevel(a,n,.055,4+c,.08,d*(.42+.69*c),17.8-.84*c,2.27).rotation.z=-d*.18;t.bevel(a,r,1.8,.56,1.49,d*4.43,10.48,2.37),t.bevel(a,n,1.49,.098,.28,d*4.43,10.22,3.09);for(const c of e)s.push(c.clone().multiply(new qs().makeTranslation(d*4.43,5.13,3.17)))}t.bevel(a,r,.26,9.3,.35,0,13.9,1);for(const[d,l,c]of[[r,3.32,.206],[i,3.08,.15],[n,3.03,.044]])t.ring(a,d,l,c,0,9.3,1);for(let d=0;d<72;d++){const l=d*rr/72;t.put(a,d%6?r:n,new j(.044,d%6?.17:.36,.09),3.28*wa(l),9.3+3.28*ir(l),1.207).rotation.z=-l}nr(t,a,e),Hc(t,e),Gc(t,s)}function Hc(t,e){const a=new O,s=t.shader(`${Wt}
    vec3 eye=normalize(cameraPosition-p);
    float shine=abs(dot(eye,normalize(facet)));
    float streak=n(vec2(v.x*8.,v.y*184.));
    float spec=exp(-abs(shine-.73)*17.)+.36*pow(shine,14.);
    vec3 c=brass*(.055+shine*shine*.46+streak*.14)+silver*spec*.85;
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00024)),1.);`,"facet=mat3(instanceMatrix)*normal;"+Us,"solid","varying vec3 facet;");for(let r=0;r<18;r++){const n=new Pt;n.moveTo(.04,.44),n.quadraticCurveTo(-.52,1.8,.12,2.92),n.lineTo(1,2.71),n.quadraticCurveTo(.14,1.8,.18,.44),t.put(a,s,new _t(n,{depth:.058,bevelEnabled:!1,curveSegments:5})).rotation.set(0,.64,r*rr/18,"ZXY")}t.ring(a,t.brass,1.12,.048,0,0,.19),t.spin(a,t.brass,0,0,0,[[0,-.52],[.56,-.1],[.51,.39],[.21,.86],[0,1]],24).rotation.x=Ns/2,t.ring(a,t.gold,.43,.036,0,0,.54);const o=e.map(r=>r.clone().multiply(new qs().makeTranslation(0,9.3,1))),i=new qs;t.repeat(t,a,e.length,(r,n,d)=>{r.matrixAutoUpdate=!1,r.matrix.multiplyMatrices(o[n],i.makeRotationZ(n+d*(.082+.034*wa(n))))})}function Gc(t,e){const a=t.shader(`${Wt}
    float x=v.x+.009*sin(p.y*2.+t+seed)+.015*(1.-v.y)*sin(p.y*3.+t*2.);
    float fall=sqrt(1.02-v.y)*17.-t*3.1;
    float stream=n(vec2(x*19.+seed,fall*.41))+.52*n(vec2(x*93.,fall*2.7));
    float glint=smoothstep(.72,.93,n(vec2(x*201.,fall*21.)));
    float fade=smoothstep(0.,.16,min(x,1.-x))*smoothstep(0.,.12,v.y);
    vec3 c=brass*(.67+stream)+silver*(glint+stream*stream*.77);
    gl_FragColor=vec4(c,fade*stream*exp(-dist*.014));`,"seed=float(gl_InstanceID)*4.3;"+Us,"add","varying float seed;");as(t,new W(1.69,10.22),a,e);const s=t.shader(`${Wt}
    vec2 q=v*2.-1.;
    float dust=n(q*3.+vec2(seed,-t*.32))+.47*n(q*7.+t*.41);
    float density=exp(-dot(q,q)*4.9)*dust;
    gl_FragColor=vec4(brass+silver*.36,density*exp(-dist*.022));`,`
    seed=float(gl_InstanceID);
    vec3 centre=instanceMatrix[3].xyz;
    vec2 side=vec2(centre.z-cameraPosition.z,cameraPosition.x-centre.x);
    p.xz=side*p.x/max(.001,length(side));
    p+=centre;
    p.y-=4.6;`,"add","varying float seed;");as(t,new W(5.1,3.8),s,e);const o=t.shader(`${Wt}
    float spot=exp(-dot(v-.5,v-.5)*18.);
    gl_FragColor=vec4(silver*1.9,spot*fade*exp(-dist*.023));`,`
    float id=float(gl_InstanceID);
    float age=fract(id*.618+t*(.24+.09*sin(id)));
    fade=sin(age*3.14159);
    float x=sin(id*4.32)*(.64+age*1.3);
    vec3 drop=vec3(x,-5.+age*(1.-age)*(4.+3.*cos(id)),age*.51);
    p=(instanceMatrix*vec4(drop,1.)).xyz+transpose(mat3(viewMatrix))*p;`,"add","varying float fade;");as(t,new W(.112,.112),o,e.flatMap(i=>Array(84).fill(i)))}function Nc(t,e){const a=new O,s=t.shader(`${Wt}
    vec3 ray=reflect(normalize(p-cameraPosition),normalize(face));
    float gleam=abs(ray.y-.16-.39*ray.x*ray.x);
    float seam=abs(fract(p.y*1.13)-.5);
    float strut=abs(sin((ray.x-ray.z)*14.));
    vec3 c=vec3(.007,.009,.023)+vec3(.084,.15,.41)*exp(-gleam*6.);
    c+=silver*(.46*exp(-gleam*59.)+.12*exp(-strut*6.));
    c+=brass*.4*exp(-seam*41.);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00013)),1.);`,"face=mat3(instanceMatrix)*normal;"+Us,"solid","varying vec3 face;");t.bevel(a,t.basalt,6.6,1.1,5.9,0,.26,0,.14),t.bevel(a,t.brass,6.28,.13,5.58,0,.85,0),t.bevel(a,s,5,6.2,3,0,3,-.88,.17);for(const o of ds){t.bevel(a,s,1.52,6.4,4.9,1.95*o,3.16,0,.14),t.bevel(a,t.brass,.18,6.24,5,1.28*o,3.24,0),t.bevel(a,t.gold,.046,5.9,.05,1.28*o,3.25,2.52);for(let i=0;i<5;i++){const r=4.8-.56*i;t.bevel(a,t.brass,.11,r,.31,o*(1.59+i*.21),r/2+.92,2.46)}}t.bevel(a,t.gold,.083,5.58,.16,0,3.41,1.61),t.ring(a,t.brass,1.37,.104,0,3.92,1.79),t.ring(a,t.gold,1.11,.031,0,3.92,1.8),t.ball(a,s,.83,0,3.92,1.8);for(let o=0;o<5;o++){const i=t.group(a,0,6.55+.45*o+.053*o*o,0,o*o*.021);t.bevel(i,s,5.43,.39-o*.05,5.04,0,0,0),t.bevel(i,t.brass,5.47,.046,5.08,0,.19-o*.025,0)}nr(t,a,e),Uc(t,e),Vc(t,e)}const lr=`${Wt}
  vec3 eye=normalize(cameraPosition-p);
  float incidence=abs(dot(eye,normalize(face)));
  vec3 film=.54+.45*cos(vec3(.29,2.46,4.41)+incidence*8.+v.x*1.6+seed);
  film=mix(vec3(.16,.41,.76)+film*.29,film,heat);`;function Uc(t,e){const a=t.shader(`${lr}
    vec2 q=abs(v-.5)*2.;
    float edge=max(q.x,q.y);
    vec2 plan=abs(fract(q*8.+.5)-.5);
    float ruled=exp(-min(plan.x,plan.y)*31.);
    float aperture=abs(length(q)-.57);
    float ticks=abs(sin(bearingAngle(v-.5)*36.));
    float dial=exp(-aperture*89.)+exp(-abs(aperture-.09)*112.-ticks*4.);
    float border=exp(-abs(edge-.96)*54.)+smoothstep(.974,1.,edge);
    float crosshair=exp(-min(q.x,q.y)*126.);
    vec3 c=film*(.57+.36*ruled)+silver*(border+dial+crosshair)+brass*border;
    float a=.23+.09*ruled+.51*border+.46*dial+.25*crosshair;
    gl_FragColor=vec4(c,a*exp(-dist*dist*.00016));`,`
    seed=float(gl_InstanceID);
    float j=mod(seed,13.), lift=j/12.;
    float a=.48+j*.318+lift*(sin(.24*t+seed*.04)*.22+t*.065);
    float tilt=lift*(1.17+.28*sin(.24*t+seed));
    mat2 hinge=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt));
    mat2 turn=mat2(cos(a),-sin(a),sin(a),cos(a));
    p=vec3(p.x,0.,p.y)*(1.-lift*.22);
    p.yz=hinge*p.yz;
    p.z+=lift*3.46;
    p.xz=turn*p.xz;
    p.y+=10.+j*.87+j*j*.047+lift*.26*sin(.61*t+seed);
    face=vec3(0.,1.,0.);
    face.yz=hinge*face.yz;
    face.xz=turn*face.xz;
    face=mat3(instanceMatrix)*face;
    ${Us}`,"alpha","varying vec3 face; varying float seed;");a.forceSinglePass=!0,as(t,new W(5.43,5.04),a,e.flatMap(s=>Array(13).fill(s)))}function Vc(t,e){const a=new O;for(const r of ds){t.put(a,t.brass,new j(.089,4,.09),r*2,0,0),t.put(a,t.brass,new j(4,.086,.09),0,r*2,0),t.put(a,t.gold,new j(.032,5.65,.032)).rotation.z=r*Ns/4;for(const n of ds)t.put(a,t.gold,new j(.18,.18,.18),r*2,n*2,0)}const s=new qs;t.repeat(t,a,e.length*3,(r,n,d)=>{const l=n%3,c=n*2.4+d*.097;r.position.set(3.9*ir(c),7.3+4.9*l+.5*wa(c*2),3.9*wa(c)),r.rotation.set(.44+l*.32,-c,.74+l*.62,"YXZ"),r.scale.setScalar(.54+l*.16),s.compose(r.position,r.quaternion,r.scale),r.matrixAutoUpdate=!1,r.matrix.multiplyMatrices(e[Math.floor(n/3)],s)});const o=t.shader(`${lr}
    float line=min(1.-v.y-abs(v.x-.5)*2.,v.y);
    vec3 c=film*1.36+silver*exp(-abs(line)*12.);
    gl_FragColor=vec4(c,fade*exp(-dist*dist*.00021));`,`
    seed=float(gl_InstanceID);
    float age=fract(sin(seed*8.15)*327.1+t*(.031+.009*sin(seed)));
    fade=smoothstep(0.,.12,age)*(1.-smoothstep(.81,1.,age));
    float roll=seed*1.337+age*4.;
    float a=seed*1.743+age*3.2;
    p.xy=mat2(cos(roll),sin(roll),-sin(roll),cos(roll))*p.xy*(.61+.39*cos(seed*7.9));
    vec3 side=vec3(cos(a),0.,sin(a));
    face=mat3(instanceMatrix)*vec3(-side.z,0.,side.x);
    p=side*(p.x+.17*p.y+4.48+.92*sin(seed))+vec3(0.,p.y+1.+age*23.,0.);
    ${Us}`,"add","varying vec3 face; varying float seed,fade;"),i=new Be;i.setAttribute("position",new ze([-.17,0,0,.17,0,0,0,.85,0],3)),i.setAttribute("uv",new ze([0,0,1,0,.5,1],2)),as(t,i,o,e.flatMap(r=>Array(65).fill(r)))}const{PI:Ft,cos:jc,sin:Yc}=Math,Ts=[-1,1],Oo=Pe,ka="p=(instanceMatrix*vec4(p,1.)).xyz;",Os=`
  float heat=smoothstep(.28,.90,H);
  vec3 pearl=mix(vec3(.64,.86,1.),vec3(1.,.84,.57),heat);
  vec3 fire=mix(vec3(.11,.38,1.),vec3(1.,.34,.056),heat);`,Xc=`
  vec3 sun=normalize(vec3(-.122,.202,-1.));
  float radius=length(d-sun), shaft=exp(-radius*4.);
  vec3 blue=mix(vec3(.054,.125,.246),vec3(.078,.106,.195),heat);
  vec3 light=mix(vec3(.6,.81,1.),vec3(1.37,.78,.34),heat);
  vec2 wind=d.xz/(y+.14)*vec2(1.5,2.1)+vec2(.019*t,0.);
  float curl=n(wind*.72+11.);
  wind+=curl+.32*n(wind*2.7);
  float veil=.5*n(wind)+.27*n(wind*2.6)+.16*n(wind*6.)+.07*n(wind*16.);
  vec2 low=vec2(5.*d.x+2.7*d.z+t*.016,28.*y);
  float bank=n(low+n(low*.43))*.7+.3*n(low*3.);
  vec3 c=mix(blue,haze*1.6,exp(-y*3.7));
  c+=light*(.28+shaft)*exp(-abs(y-.17)*6.);
  float clouds=smoothstep(.27,.75,veil+.26*(bank-.5)-.27*shaft);
  c=mix(c,blue*.48+haze*(.31+.25*bank)+light*shaft,clouds);
  c+=light*(shaft*(1.17+.28*bank)+2.6*exp(-radius*26.));
  c+=pearl*7.*(1.-smoothstep(.021,.024,radius));
  vec2 ridge=d.xz/max(.01,length(d.xz));
  for(int j=0;j<3;j++){
    float f=float(j);
    vec2 k=ridge*(6.+2.*f)+f*31.;
    float teeth=abs(n(k)*2.-1.)+.48*n(k*4.)+.18*n(k*12.)+.066*n(k*38.);
    float summit=(.075+teeth*.112)*(.75+.46*abs(d.x))*(1.-f*.264);
    float face=smoothstep(.0,.08,summit-y);
    vec3 rock=mix(blue*(1.1-.27*f),haze,.36+.56*face);
    rock+=light*shaft*(1.1-f*.41)+.14*pearl*bank;
    c=mix(c,rock,(1.-smoothstep(summit-.002,summit+.002,y))*(.61+f*.174));
  }
  c+=light*(.17+.39*bank+shaft)*exp(-y*16.);`,Zc=`
  vec3 axis=normalize(vec3(0.,.31,-1.));
  vec2 q=vec2(d.x,dot(d,cross(vec3(1,0,0),axis)));
  q=mat2(.998,-.062,.062,.998)*q;
  float front=dot(d,axis), r=length(d-axis), edge=r-.207;
  float az=bearingAngle(q), bend=exp(-abs(edge)*7.);
  vec2 stars=d.xz/(1.+y)*183.;
  if(r<.85){
    float arc=(az+3.141593)*47.74648;
    stars=vec2(arc,199.*(r-.044/max(.2,r)));
  }
  vec2 cell=floor(stars);
  vec2 delta=fract(stars)-.17-.66*vec2(hash(cell+4.),hash(cell-2.));
  delta.x/=1.+5.*bend;
  vec3 dusk=mix(vec3(.075,.026,.26),vec3(.148,.032,.011),heat);
  vec3 c=vec3(.002,.003,.012)+dusk*(.13+.53*exp(-y*5.));
  c+=pearl*smoothstep(.89,1.,hash(cell))*exp(-dot(delta,delta)*54.)*(.92+2.*bend);
  float beam=1.08-.86*clamp(q.x*3.9,-1.,1.);
  float upper=smoothstep(-.05,.05,q.y);
  // Flaring wings ease the lensed arch back into the plane of the disk.
  float belt=abs(q.y);
  float wings=smoothstep(.12,.34,abs(q.x));
  float lens=r-.32*belt*belt-.216-.093*wings*exp(-belt*6.);
  float s=lens*(1.+.45*abs(q.x));
  float phase=s*218.+.64*sin(az*6.+t*.26+s*35.);
  float grain=n(vec2(phase*.93,cos(az+t*.08)*5.));
  float rings=.12+.62*grain+.21*sin(phase)+.13*sin(phase*2.8);
  float arc=smoothstep(-.009,.003,s)*exp(-abs(s)*mix(49.,28.,upper));
  float line=exp(-abs(edge)*650.);
  c+=dusk*bend+fire*(.26*bend+.69*exp(-abs(edge)*91.))*beam;
  c+=beam*arc*(fire*(.42+rings*2.55)+pearl*rings*rings*2.7)*(.46+.76*upper);
  c*=smoothstep(-.004,.003,edge);
  c+=pearl*line*beam*5.;
  float x=q.x, span=sqrt(x*x+.008), width=.013+.026*span;
  float u=(q.y+.006+.031*exp(-span*6.))/width;
  float band=n(vec2(u*5.2,x*7.-t*.16))+.24*sin(u*29.+x*3.);
  float disk=exp(-abs(u)*1.74)*(.62+.64*band);
  float core=exp(-abs(u+.21)*12.)+.6*exp(-abs(u-.48)*17.);
  float taper=smoothstep(.24,.75,front)*exp(-abs(x)*1.51);
  c+=taper*beam*(fire*(disk*3.8+.28*exp(-abs(u)*.36))+pearl*(core*2.4+disk*disk*1.6));
  c+=haze*exp(-y*15.)*(.56+.51*n(vec2(d.x*11.+d.z*5.,y*84.)))*smoothstep(0.,.04,edge);`;function Kc(t,e){const a=t==="acoustic_monolith_fog";if(!a&&t!=="gargantua_tidal_pier")return;const s=new A,o={color:a?12170928:9525059,density:a?.019:.011,background:725025,sunPosition:[-4,8,-12],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new A,waterGlow:new A},i=`${Os}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    ${a?Xc:Zc}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.052,y)),1.);`;function r(n){a?Qc(n,e):e0(n,e);const d=new A,l=new A,c=new A,p=[[s,a?9678790:3753845,o.color],[d,12839935,a?16768932:16755549],[l,11913711,a?14471101:16762257],[c,2635872,a?6908279:4532793],[n.stone.color,9743040,a?9668470:7688253],[n.basalt.color,1911881,a?3552058:2235174],[n.brass.color,11853055,15313239],[n.brass.emissive,794169,5514500],[n.gold.color,10675455,16760417],[o.waterTint,a?11852012:12901631,a?12109778:16768692],[o.waterGlow,a?1650497:660020,a?2437954:3152164]].map(([u,m,f])=>[u,new A(m),new A(f)]);return u=>{const m=Q.smoothstep(u,.28,.9);for(const[f,v,g]of p)f.lerpColors(v,g,m);n.gold.color.multiplyScalar(2.6),o.sunColor=d.getHex(),o.hemiSky=l.getHex(),o.hemiGround=c.getHex(),o.sunIntensity=2.45+m*.58,o.hemiIntensity=1.27}}return{sky:i,fog:o,haze:s,build:r}}function Gt(t,e,a,s){const o=new ce(e,a,s.length);s.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,t.root.add(o)}function bo(t,e,a){t.batch(e);for(const s of e.children)s instanceof U&&Gt(t,s.geometry,s.material,a)}function Ye(t,e,a){return new Oo().makeRotationY(a).setPosition(t,0,e)}function Qc(t,e){const a=[],s=[];for(const c of Ts)if(e)for(let h=0;h<4;h++){const p=new Oo().makeRotationY(h*Ft/2);a.push(p.clone().multiply(Ye(c*9.24,-36,-c*.44))),c>0&&a.push(p.clone().multiply(Ye(20,-20,-Ft/4))),s.push(p.multiply(Ye(c*13.6,-24,-c*.5)))}else{for(const[h,p]of[[13,44],[15.8,27],[10.5,-1],[20,-24]])a.push(Ye(c*h,p,-c*.76));s.push(Ye(c*14,15,-c*.66),Ye(c*13,39,-c*1.37))}const o=new at(1,64,56),i=o.attributes.position,r=c=>Math.sign(c)*Math.pow(Math.abs(c),.49);for(let c=0;c<i.count;c++){const h=i.getX(c),p=i.getY(c),u=i.getZ(c),m=r(h)*(2.68+.46*p),f=r(p);i.setXYZ(c,m+.67*(1-f*f),12.8*(1+f)+1.2,r(u)*1.24+.17*m*m+.62*f)}o.computeVertexNormals();const n=t.shader(`${Os}
    vec3 N=normalize(face), V=normalize(cameraPosition-p);
    float edge=max(0.,1.-abs(dot(N,V)));
    float layer=n(vec2(v.x*119.,v.y*4.))+.4*n(vec2(v.x*487.,v.y*12.));
    float rim=exp(-abs(reflect(-V,N).x+.34)*16.);
    vec3 c=vec3(.006,.009,.014)*(.48+layer)+pearl*(.027*rim+.48*pow(edge,4.));
    float foggy=dist*dist*.000083+.69*exp(-p.y*.53);
    gl_FragColor=vec4(mix(haze,c,exp(-foggy)),1.);`,`
    float height=.89+.22*sin(float(gl_InstanceID)*4.);
    p.y=1.2+(p.y-1.2)*height;
    face=mat3(instanceMatrix)*(normal/vec3(1.,height,1.));
    ${ka}`,"solid","varying vec3 face;");Gt(t,o,n,a);const d=t.shader(`
    vec2 q=2.*v-1.;
    vec2 drift=q*vec2(2.4,4.)+vec2(t*.042+seed,0.);
    float curl=n(drift*.7)+.42*n(drift*2.7+t*.03);
    float bank=n(drift+curl)+.32*n(drift*3.1+curl);
    float edge=max(0.,1.-dot(q,q));
    float opacity=edge*edge*smoothstep(.22,1.,bank)*.63;
    gl_FragColor=vec4(haze*1.39,opacity);`,`
    seed=float(gl_InstanceID)*5.7;
    p.y+=1.;
    p.z+=1.85;
    ${ka}`,"alpha","varying float seed;");d.forceSinglePass=!0,Gt(t,new W(6.7,4),d,a),Jc(t,s);const l=new O;for(const c of Ts){t.ring(l,t.brass,1.3,.043,0,2.04,c*.078),t.ring(l,t.gold,1.23,.014,0,2.04,c*.078);for(let h=1;h<4;h++){const p=c*(1.22+.29*h),u=3.1-h*.62;t.spin(l,t.brass,p,2.38-u*.5,0,[[.079,0],[.062,.16],[.057,u],[.03,u+.18],[0,u+.2]],12),t.ring(l,t.gold,.067,.013,p,2.51-u*.5,0).rotation.x=Ft/2}}t.spin(l,t.brass,0,1.48,0,[[0,0],[.132,.29],[.024,.57],[.019,2.75],[0,2.76]],16),t.ball(l,t.gold,.09,0,1.76,.11),bo(t,l,s)}function Jc(t,e){const a=t.shader(`${Os}
    vec2 q=2.*v-1.;
    float r=length(q), a=bearingAngle(q)+seed+t*.017;
    float nib=.44*sin(3.*a+seed)+.26*sin(7.*a-t*.13)+.18*cos(11.*a)+.12*sin(23.*a);
    float pressure=smoothstep(-.43,.75,nib+.29*sin(5.*a));
    float path=.599+.033*nib+.024*sin(2.*a)+.009*cos(16.*a);
    float offset=r-path;
    float pool=n(q*12.+seed+t*.066);
    vec2 trail=q*(11.+offset*13.)+vec2(pool,seed-t*.19);
    float smoke=n(trail+2.6*n(trail*.84))+.39*n(trail*4.);
    float drift=(smoke-.64)*(.032+.28*abs(offset));
    float width=.009+.071*pressure*pressure+.023*pool;
    float stroke=abs(offset+drift);
    float body=1.-smoothstep(width*.66,width+.012,stroke);
    float bristle=abs(offset-.066*nib+drift*2.+.042*sin(4.*a));
    float wick=exp(-bristle*121.)+.62*exp(-abs(bristle-width*2.)*147.);
    float cloud=exp(-stroke*11.)*smoothstep(.17,1.1,smoke);
    float filaments=exp(-abs(smoke-.74)*27.)*exp(-stroke*8.);
    float wet=clamp(body+wick*.89+cloud+.7*filaments,0.,1.);
    float edge=exp(-abs(offset+width+.018)*63.)*(.54+.46*sin(5.*a));
    float glint=edge*(1.-body)+.25*exp(-abs(offset+.09)*12.);
    vec3 c=mix(pearl*(1.92+glint*3.),vec3(.003,.005,.009),sqrt(wet));
    float alpha=max(wet,min(1.,glint*1.47))*(1.-smoothstep(.86,1.,r));
    gl_FragColor=vec4(c,alpha*exp(-dist*dist*.000089));`,`
    seed=float(gl_InstanceID)*1.71;
    p.y+=8.7+.23*sin(t*.23+seed);
    ${ka}`,"alpha","varying float seed;");a.forceSinglePass=!0,Gt(t,new W(12,12),a,e);const s=t.shader(`
    float spot=1.-smoothstep(.23,.49,length(v-.5));
    gl_FragColor=vec4(.004,.006,.012,spot*fade*exp(-dist*.012));`,`
    float id=float(gl_InstanceID), seed=floor(id/172.)*1.71;
    float age=fract(id*.387+t*(.034+.016*sin(id)));
    fade=sin(age*3.14159);
    float a=id*2.4+.12*age;
    float r=3.59+age*(1.32*sin(id*3.12)+.41);
    vec3 loc=vec3(cos(a)*r,8.7+.23*sin(t*.23+seed)+sin(a)*r+age*age*.77,.48*sin(id));
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p*(.62+.49*sin(id*4.));`,"alpha","varying float fade;");s.forceSinglePass=!0,Gt(t,new W(.136,.136),s,e.flatMap(o=>Array(172).fill(o)))}function e0(t,e){const a=[],s=[];for(const n of Ts)if(e)for(const d of Ts)a.push(Ye(21*n,21*d,Math.atan2(-n,-d))),s.push(Ye(10*n,19*d,Math.atan2(-n,-d)),Ye(19*n,10*d,Math.atan2(-n,-d)));else{for(const d of[-10,19,48])a.push(Ye((t.stairs?17:15)*n,d,-n*Ft/2));for(const d of[-6,11,28,45])s.push(Ye(n*(d===11?11:9),d,-n*.81))}t0(t,a);const o=new O,i=t.group(o);i.rotation.z=-.194,t.bevel(i,t.basalt,.71,8.9,.61,0,4.27,0,.11),t.bevel(i,t.brass,.116,8.79,.65,-.22,4.26,0),t.bevel(i,t.gold,.034,8.26,.04,-.22,4.41,.331);for(const n of Ts)t.bevel(i,t.brass,.074,2.4,.09,n*.24,9.12,0),t.bevel(i,t.gold,.046,.64,.058,n*.24,10.48,0);for(let n=0;n<11;n++)t.put(i,n%5?t.brass:t.gold,new j(n%5?.21:.35,.038,.03),.088,6.51+n*.14,.308);t.ring(i,t.brass,.62,.067,0,9.53,0).rotation.y=.39,t.ring(i,t.gold,.47,.02,0,9.53,0).rotation.y=.39,t.ball(i,t.gold,.102,0,9.53,0),t.spin(o,t.basalt,0,0,0,[[1.34,-.21],[1.34,.44],[.74,1.05],[0,1.05]]),t.ring(o,t.gold,1.3,.048,0,.458,0).rotation.x=Ft/2,bo(t,o,s);const r=new O;for(const[n,d]of[[22,.17],[22.46,.17],[25,-.25]]){const l=t.group(r);l.rotation.set(Ft/2+.24,.06,d,"ZYX"),t.put(l,t.gold,new ot(n,.037,5,160)),t.put(l,t.brass,new ot(n+.15,.085,6,160));for(let c=0;c<60;c++){const h=c*Ft/30;t.put(l,t.gold,new j(.061,c%5?.44:.97,.06),n*Yc(h),n*jc(h),0).rotation.z=-h}}bo(t,r,[new Oo().makeTranslation(0,20,e?0:19)])}const di=`
  vec3 swellAt(vec2 st,float seed,float clock){
    float u=st.x,h=st.y;
    float phase=u*8.+seed+clock*.18;
    float weight=sin(3.141593*u);
    float ridge=sin(phase*1.6)+.32*sin(phase*3.6);
    float flute=sin(97.*u+h*3.+ridge*2.);
    float curl=h*2.43;
    float z=3.45-4.3*sin(curl)+.76*ridge+.19*flute;
    float lift=weight*(12.8+2.6*ridge+.41*sin(phase*9.)+.36*flute);
    float y=(1.-cos(curl))*.57*lift-.21;
    z+=h*h*h*(2.45+.32*sin(phase*4.));
    return vec3(29.*(u-.5),y,z);
  }`;function t0(t,e){const a=t.shader(`${Os}
    vec3 V=normalize(cameraPosition-p);
    vec3 N=normalize(cross(dFdx(p),dFdy(p)));
    float f=pow(1.-clamp(dot(N,V),0.,1.),3.);
    vec2 uv=vec2(v.x*33.,v.y*7.-t*.137);
    float drift=n(uv*.78)+.43*n(uv*2.);
    vec3 R=refract(-V,N,.753);
    float band=abs(R.y+.41*R.x+.07*sin(uv.x)+.11*drift);
    float light=exp(-band*17.)+.43*exp(-abs(band-.08)*42.);
    float caustics=caustic(uv+drift)+.51*caustic(uv*2.3+drift);
    float foam=smoothstep(.908,1.04,v.y+.12*(drift-.54));
    float froth=n(uv*vec2(8.,19.));
    vec3 sea=mix(vec3(.018,.075,.29),vec3(.022,.18,.24),heat);
    vec3 c=sea*(.36+1.6*drift)+pearl*(.49*f+.16*caustics+.43*light);
    c+=fire*(.59*f+.34*light)+pearl*foam*(.39+1.8*froth);
    float a=.59+.23*f+.11*light+.31*foam;
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00013)),min(1.,a)*smoothstep(0.,.52,p.y));`,`
    p=swellAt(v,float(gl_InstanceID)*2.12,t);
    ${ka}`,"alpha",di);a.forceSinglePass=!0,Gt(t,new W(29,15,192,42),a,e);const s=t.shader(`${Os}
    vec2 q=v-.5;
    float spark=exp(-dot(q,q)*22.);
    gl_FragColor=vec4((pearl+fire)*3.1,spark*fade*exp(-dist*.012));`,`
    float id=float(gl_InstanceID);
    float age=fract(id*.419+t*(.051+.024*sin(id*3.)));
    float u=.035+.93*fract(id*.618);
    fade=sin(age*3.14159)*(.65+.35*sin(id+t*2.));
    vec3 loc=swellAt(vec2(u,age),floor(id/384.)*2.12,t);
    loc.y+=age*age*(1.7+.83*sin(id*4.));
    loc.z+=.48+.38*cos(id+t*.17);
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p;`,"add",di+"varying float fade;");Gt(t,new W(.168,.226),s,e.flatMap(o=>Array(384).fill(o)))}const{PI:Ps,cos:bt,sin:je}=Math,cr=[-1,1],xo=ue,dr=Pe,hr="p=(instanceMatrix*vec4(p,1.)).xyz;",za=`
  float heat=smoothstep(.28,.90,H);
  vec3 pearl=mix(vec3(.74,.83,1.),vec3(1.,.84,.61),heat);`,os=t=>`mix(vec3(.49,.53,.85)+.31*(.52+.48*cos((${t})+vec3(0.,2.13,4.24))),
  .068+pow(.52+.48*cos((${t})+vec3(0.,2.13,4.24)),vec3(2.)),heat)`,s0=`
  vec2 q=dome+vec2(.09,.64);
  float r=length(q), a=bearingAngle(q);
  float spiral=3.*a+11.*r-.13*t;
  vec2 uv=4.*q+.42*vec2(cos(spiral),sin(spiral))*smoothstep(0.,.29,r);
  uv+=.51*sin(uv.yx*2.1+t*.036)+.21*cos(uv*5.-t*.047);
  float curl=n(uv*1.7)+.33*n(uv*4.3);
  float path=15.*r+2.1*sin(uv.x*2.+curl)+3.*curl+.08*t;
  vec3 opal=${os("path")};
  float wave=sin(uv.y*3.1+curl)+cos(uv.x*2.-curl);
  float lace=exp(-abs(wave)*13.)+.38*exp(-abs(wave-.16)*19.);
  vec3 deep=mix(vec3(.081,.077,.21),vec3(.043,.008,.102),heat);
  vec3 c=deep+opal*(.09+.35*curl*curl)+${os("path+1.3")}*lace*.59;
  c+=pearl*(.61+curl*.42)*exp(-y*9.);
  for(int j=0;j<3;j++){
    float i=float(j);
    vec3 axis=normalize(vec3(.075+.41*sin(4.*i),.35-.068*i+.012*sin(t*.17+i),-1.));
    vec3 off=d-axis;
    float radius=.181/(1.+i*.93), f=length(off)/radius;
    float angle=bearingAngle(off.xy);
    float glint=pow(.5+.5*cos(angle*3.+i),6.);
    float edge=abs(f-1.);
    float lip=abs(f-.94-.045*sin(angle-.33));
    vec3 shell=${os("11.*f+2.*sin(angle+i)+t*.11")};
    c=mix(c,deep+shell*.13,.56*(1.-smoothstep(.75,1.,f)));
    c+=shell*(exp(-edge*9.)*(.45+glint)+.66*exp(-lip*118.));
    c+=pearl*(1.+3.*glint)*exp(-edge*134.);
  }`;function a0(t,e){if(t!=="prismatic_shimmer_glade")return;const a=new A,s={color:15187410,density:.016,background:725025,sunPosition:[-6,9,-9],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new A,waterGlow:new A},o=`${za}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    ${s0}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.084,y)),1.);`;function i(r){const n=o0(e,r.stairs);i0(r,n),r0(r,n);const d=new A,l=new A,c=new A,p=[[a,12831468,s.color],[d,14020095,16765103],[l,11520762,15585791],[c,3160425,6706076],[r.stone.color,9742011,10980011],[r.basalt.color,2636115,4535129],[r.brass.color,13102079,15313239],[r.brass.emissive,794169,5514500],[r.gold.color,10675455,16755849],[s.waterTint,12836095,15785215],[s.waterGlow,1056576,3217993]].map(([u,m,f])=>[u,new A(m),new A(f)]);return u=>{const m=Q.smoothstep(u,.28,.9);for(const[f,v,g]of p)f.lerpColors(v,g,m);r.gold.color.multiplyScalar(2.6),s.sunColor=d.getHex(),s.hemiSky=l.getHex(),s.hemiGround=c.getHex(),s.sunIntensity=2.67,s.hemiIntensity=1.32}}return{sky:o,fog:s,haze:a,build:i}}function o0(t,e){const a=[];function s(o,i,r,n){a.push(new dr().makeRotationY(r).scale(new xo(n,n,n)).setPosition(o,0,i))}for(const o of cr)if(t)for(let i=0;i<4;i++){const r=i*Ps/2;for(const[n,d,l]of[[12.4,-23,.96],[15.8,-44,1.42],[25,-29,1.16]])s(o*n*bt(r)+d*je(r),d*bt(r)-o*n*je(r),r-o*.47,l)}else for(const[i,r,n]of[[16,-23,1.46],[11.9,-4,.93],[e?14.8:12.4,17,1.03],[11.4,35,.89],[14,53,1.27]])s(o*i,r+o*1.3,-o*.59,n);return a}function pr(t,e,a,s){const o=new ce(e,a,s.length);s.forEach((i,r)=>o.setMatrixAt(r,i)),o.frustumCulled=!1,t.root.add(o)}function hi(t,e){const a=t.shader(`${za}
    vec3 V=normalize(cameraPosition-p);
    vec3 N=${e?"normalize(cross(dFdx(p),dFdy(p)))":"normalize(face)"};
    float facing=clamp(abs(dot(N,V)),0.,1.);
    float fresnel=pow(1.-facing,3.);
    vec3 R=reflect(-V,N), T=refract(-V,N,.69);
    float path=8.2*facing+.9*sin(p.y*1.65+t*.27)+dot(T,vec3(3.,1.,-2.));
    vec3 dye=${os("path")};
    float glint=exp(-abs(R.y+.41*R.x-.17)*24.);
    float caustics=exp(-abs(T.y+.27*sin(T.z*7.+.34*p.y))*16.);
    float stripe=${e?"min(min(v.x,v.y),1.-v.x-v.y)":"abs(fract(v.y*6.+v.x*.64)-.5)"};
    float wire=exp(-abs(stripe)*${e?"61.":"32."});
    vec3 base=mix(vec3(.032,.044,.123),vec3(.039,.008,.072),heat);
    vec3 c=base+dye*(.13+1.6*fresnel+.63*caustics+.43*wire);
    c+=pearl*(1.71*glint+.54*fresnel+${e?"1.5":".15"}*wire);
    float alpha=.69+.31*min(1.,fresnel+wire+glint);
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00019)),alpha);`,`
    face=mat3(instanceMatrix)*normal;
    ${hr}`,"alpha","varying vec3 face;");return a.side=Me,a}function i0(t,e){const a=new O,s=hi(t,!1),o=t.shader(`${za}
    vec3 V=normalize(cameraPosition-p);
    float rim=1.-abs(dot(normalize(face),V));
    vec3 colour=${os("seed+1.2*rim+v.y*2.")};
    float vein=exp(-abs(v.x-.5)*53.);
    vec3 c=colour*(1.34+.87*rim)+pearl*(.21+vein+.81*pow(1.-v.y,3.));
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.00023)),.86);`,`
    face=mat3(instanceMatrix)*normal;
    seed=position.y*1.41+position.x*.38;
    ${hr}`,"alpha","varying vec3 face; varying float seed;");o.forceSinglePass=!0;function i(l,c){const h=t.group(a,l.x,l.y,l.z,l.y*3);h.scale.setScalar(c);for(let p=0;p<5;p++){const u=new W(1,1,2,5),m=u.attributes.position,f=u.attributes.uv;for(let v=0;v<m.count;v++){const g=f.getX(v)-.5,y=f.getY(v);m.setXYZ(v,.52*g*je(Ps*y),y-.19*y*y,.56*y*y+.11*je(Ps*y)+g*g*.31*y)}u.computeVertexNormals(),t.put(h,o,u).rotation.y=p*Ps*.4}t.put(h,t.gold,new Ee(.15),0,.31,0).scale.y=2.8}function r(l,c,...h){const p=new hs(h.map(([v,g,y])=>new xo(v,g,y))),u=h.length*3,m=new wt(p,u,1,8),f=m.attributes.position;for(let v=0;v<=u;v++){const g=v/u,y=p.getPointAt(g),b=l*(.036+Math.pow(1-g,.69))*(1+.14*bt(g*Ps*4));for(let w=0;w<=8;w++){const S=v*9+w,P=new xo().fromBufferAttribute(f,S).sub(y).multiplyScalar(b).add(y);f.setXYZ(S,P.x,P.y,P.z)}}m.computeVertexNormals(),t.put(a,s,m),c&&i(p.getPoint(1),c)}r(1.1,1.12,[0,-.8,0],[-.65,2.7,.3],[.58,5.7,0],[.1,8.3,.51],[1.24,11.4,0],[.49,14.2,-.81]);for(const l of cr){for(let c=0;c<3;c++){const h=c*2.1+l;r(.49,0,[-.5,2.9,.26],[1.21*bt(h),1.2,1.21*je(h)],[3.1*bt(h),-.21,3.1*je(h)])}for(let c=0;c<3;c++){const h=2.1+3.1*c+l*.45,p=je(c*3.71+l)*1.6,u=l*(4.68-.79*c),m=c===0?-.47:c===1?.42:.21;r(.58-.112*c,1.12,[m,h,.2],[u*.5,h+1.73,p],[u*.89,h+2.55,p*1.24],[u,h+3.89,p],[u*.79,h+5.23,p*.73]),r(.27,.78,[u*.48,h+1.72,p],[u*.54,h+3.11,p*1.54],[u*.42,h+4.3,p*1.37]),r(.21,.62,[u*.88,h+2.5,p*1.24],[u*1.11,h+2.9,p+.6],[u*1.12,h+3.71,p+1.18])}r(.35,.91,[.14,4.62,.08],[l*.78,5.32,l*2.12],[l*.31,6.11,l*3.53],[l*.66,7.36,l*3.61])}t.batch(a);for(const l of a.children)l instanceof U&&pr(t,l.geometry,l.material,e);const n=new O;t.put(n,hi(t,!0),t.octahedron()).scale.set(1,1.72,1),t.put(n,t.gold,new Ee(.14)).scale.y=2.45;const d=new dr;t.repeat(t,n,e.length*5,(l,c,h)=>{const p=2.4*c+h*.051,u=3.63+.42*je(c);l.position.set(bt(p)*u,2.34+2.24*(c%5)+.46*je(h*.4+c),je(p)*u),l.rotation.set(.28*je(c),p+h*.21,.19*bt(c+h*.17)),l.scale.setScalar(.68+.25*bt(c*7)),l.matrixAutoUpdate=!1,l.matrix.multiplyMatrices(e[Math.floor(c/5)],d.compose(l.position,l.quaternion,l.scale))})}function r0(t,e){const a=t.shader(`${za}
    vec2 q=2.*v-1.;
    float r=dot(q,q);
    vec3 colour=${os("seed")}*5.2+pearl*.7;
    float light=exp(-r*18.)+.24*exp(-r*3.8);
    gl_FragColor=vec4(colour,light*fade*exp(-dist*.019));`,`
    float id=float(gl_InstanceID);
    seed=id*2.39996;
    float age=fract(id*.47821+t*(.044+.016*sin(id*3.)));
    fade=smoothstep(.0,.11,age)*(1.-smoothstep(.76,1.,age));
    float a=seed+.42*sin(4.*age+seed);
    float r=2.21+2.93*fract(id*.67384);
    vec3 loc=vec3(r*cos(a),.28+age*10.+.24*sin(seed+t),r*sin(a));
    fade*=.68+.32*cos(seed+t*1.7);
    p=(instanceMatrix*vec4(loc,1.)).xyz+transpose(mat3(viewMatrix))*p*(.83+.37*cos(seed));`,"add","varying float seed,fade;");a.forceSinglePass=!0,pr(t,new W(.37,.37),a,e.flatMap(s=>Array(198).fill(s)))}const{PI:ta,sin:Kt,cos:Ka}=Math,Qa=ue,Ja=Pe,eo=[-1,1],n0="p=(instanceMatrix*vec4(p,1.)).xyz;",Bo=`
  float heat=smoothstep(.28,.90,H);
  vec3 gilt=mix(vec3(.045,.65,1.),vec3(1.,.39,.054),heat);
  vec3 pearl=mix(vec3(.56,.94,1.),vec3(1.,.82,.43),heat);
  vec3 base=mix(vec3(.002,.009,.068),vec3(.034,.006,.014),heat);`,l0=`
  vec3 axis=normalize(vec3(0.,.371,-1.));
  float r=length(d-axis), edge=abs(r-.137);
  vec2 q=dome+vec2(0.,.721);
  float a=bearingAngle(q), turn=length(q)*4.3-t*.029;
  vec2 uv=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*q*6.;
  uv+=.56*sin(uv.yx*1.6+t*.041)+.29*sin(uv*3.1);
  float cloud=n(uv)+.46*n(uv*2.43)+.22*n(uv*6.)+.11*n(uv*14.);
  float silk=sin(uv.x*3.+cloud*4.)+.36*cos(uv.y*2.);
  float ridge=exp(-abs(silk)*6.);
  vec3 violet=mix(vec3(.047,.044,.39),vec3(.37,.043,.48),heat);
  vec3 opal=mix(violet,vec3(.036,.79,1.),smoothstep(.8,1.48,cloud));
  opal=mix(opal,gilt,smoothstep(.36,1.25,silk));
  vec3 c=base+opal*(.028+.41*cloud*cloud+.22*ridge*cloud)+pearl*stars*1.74;
  vec2 radial=vec2(cos(a),sin(a));
  float flare=n(radial*19.+r*9.-t*.06)+.46*n(radial*87.+r*27.);
  float bead=pow(.5+.5*cos(a+.63),39.);
  c+=gilt*(.26+flare*flare)*exp(-edge*16.)+pearl*bead*3.*exp(-edge*38.);
  c+=pearl*(4.*exp(-edge*491.)+.56*exp(-edge*77.));
  c+=mix(gilt,vec3(.34,.91,1.),.5+.5*sin(3.*a))*2.4*exp(-abs(r-.172)*655.);
  if(cameraPosition.y<0.){
    float caustic=smoothstep(.54,.91,n(vec2(d.x*41.,y*325.-.43*t)));
    c+=opal*caustic*exp(-abs(d.x)*8.-edge*4.);
  }
  c=mix(vec3(.0006,.0008,.003),c,smoothstep(.135,.137,r));`;function c0(t,e){if(t!=="bismuth_eclipse_sanctum")return;const a=new A,s={color:9787010,density:.012,background:395547,sunPosition:[-6,10,-8],sunColor:0,sunIntensity:0,hemiSky:0,hemiGround:0,hemiIntensity:0,waterTint:new A,waterGlow:new A},o=`${Bo}
    vec3 d=normalize(ray);
    float y=max(0.,d.y);
    vec2 dome=d.xz/(1.+y);
    vec2 xy=dome*135., cell=floor(xy);
    vec2 point=fract(xy)-.15-.7*vec2(hash(cell-7.),hash(cell+4.));
    float stars=exp(-dot(point,point)*119.)*smoothstep(.78,1.,hash(cell));
    ${l0}
    gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.082,y)),1.);`;function i(r){h0(r,e);const n=new A,d=new A,l=new A,h=[[a,3761295,s.color],[n,12183807,16768698],[d,8568319,14204159],[l,1583976,5841206],[r.stone.color,4744836,6835563],[r.basalt.color,1055284,1774623],[r.brass.color,9624063,15312208],[r.brass.emissive,402246,4987395],[r.gold.color,7728639,16760663],[s.waterTint,8963327,14206719],[s.waterGlow,133156,1313064]].map(([p,u,m])=>[p,new A(u),new A(m)]);return p=>{const u=Q.smoothstep(p,.28,.9);for(const[m,f,v]of h)m.lerpColors(f,v,u);r.gold.color.multiplyScalar(2.8),s.sunColor=n.getHex(),s.hemiSky=d.getHex(),s.hemiGround=l.getHex(),s.sunIntensity=2.64,s.hemiIntensity=1.18}}return{sky:o,fog:s,haze:a,build:i}}function pi(t,e,a){t.batch(e);for(const s of e.children)if(s instanceof U){const o=new ce(s.geometry,s.material,a.length);a.forEach((i,r)=>o.setMatrixAt(r,i)),t.root.add(o)}}function d0(t){const e=t.shader(`${Bo}
    vec3 N=normalize(facet), V=normalize(cameraPosition-p);
    float mu=clamp(abs(dot(V,N)),0.,1.);
    float fres=pow(1.-mu,4.);
    vec3 R=reflect(-V,N);
    float growth=dot(p,vec3(.39,.73,-.28));
    float layer=356.+76.*sin(growth*.39)+19.*sin(growth*1.36)+10.*sin(p.x+p.z);
    float path=2.*layer*sqrt(2.15*2.15-1.+mu*mu);
    vec3 spectral=.5+.5*cos(6.283185*path/vec3(650.,535.,453.)+3.14159);
    spectral*=spectral;
    spectral=vec3(spectral.r+.14*spectral.g,.67*spectral.g+.09*spectral.b,.87*spectral.b+.31*spectral.g);
    spectral=mix(spectral*vec3(.17,.79,1.)+vec3(.002,.035,.15),spectral,heat);
    float key=clamp(.45+.53*dot(N,normalize(vec3(-.6,.68,.44))),0.,1.);
    float sky=exp(-abs(R.y+.32*sin(R.x*4.+R.z*2.)-.19)*7.);
    float strip=exp(-abs(R.x+.28*R.z-.31)*38.);
    float grain=.92+.08*n(vec2(growth*.87,p.y*112.+p.z*7.));
    float lip=min(min(v.x,v.y),min(1.-v.x,1.-v.y));
    float edge=1.-smoothstep(.0,.004+.78*fwidth(lip),lip);
    vec3 c=vec3(.004,.006,.014)+spectral*(.011+.13*key*key+.72*sky*sky+strip)*grain;
    c+=pearl*(.24*strip+.16*sky*sky+.21*fres)+(.068*pearl+.73*spectral)*edge;
    gl_FragColor=vec4(mix(haze,c,exp(-dist*dist*.000091)),1.);`,"facet=mat3(instanceMatrix)*normal;"+n0,"solid","varying vec3 facet;");return e.side=Me,e}function h0(t,e){const a=new O,s=d0(t),o=[],i=[];for(const c of e?[0,ta/2,ta,-ta/2]:[0])for(const h of eo){const p=new Ja().makeRotationY(c);(e?[-19,-35,-51]:[-34,-16,2,20,38,56]).forEach((m,f)=>{const v=h*((t.stairs&&m===20?16.4:13.9)+1.25*Kt(f*1.84+h)),g=.93+.21*Ka(f*2.51+h),y=new Ja().makeRotationY(-h*(.64+.26*Kt(f*4+h)));y.scale(new Qa(g,g,g)).setPosition(v,0,m+h*1.51),o.push(p.clone().multiply(y));const b=new Ja().makeRotationY(-h*1.28);b.scale(new Qa(.79,1.52,.79)).setPosition(v*1.86,0,m-6),(!e||f>0)&&o.push(p.clone().multiply(b)),i.push(new Qa(h*11.44,6.63+2.6*Kt(f*4),m+7).applyMatrix4(p))})}function r(c,h,p,u,m,f){const v=t.group(a,c,h,p);v.rotation.set(f,0,m),v.scale.setScalar(u);for(let g=0;g<7;g++){const y=2.84-.38*g,b=2.4-.31*g,w=.33,S=t.group(v,.034*g,-.028*g,b*.5);for(const P of eo)t.put(S,s,new j(y*2,w,b),0,P*(y-w*.5),0),t.put(S,s,new j(w,y*2-w*2,b),P*(y-w*.5),0,0)}t.bevel(v,s,5.68,5.68,.54,0,0,-.27),t.put(v,t.gold,new Ee(.21),.22,-.17,.23)}for(const c of eo){const h=c*1.31;t.bevel(a,s,2.51,13.2,3.8,h,6.18,-.87,.084),t.bevel(a,s,1.12,8.2,2.1,c*3.06,3.66,-1.14),t.bevel(a,t.gold,.043,11.9,.064,c*2.38,6.31,1.05)}r(-.63,12.58,.22,1.03,.22,-.07),r(.77,6.65,.84,.83,-.06,.08),r(-1.38,2.26,1.18,.62,-.25,-.17),r(2.68,2.41,.7,.41,.42,-.19),pi(t,a,o);const n=new O;t.ring(n,t.brass,2.61,.093),t.ring(n,t.gold,2.48,.022),t.ring(n,t.brass,2.32,.051).rotation.x=.94;for(let c=0;c<36;c++){const h=ta*c/18;t.put(n,c%9?t.brass:t.gold,new j(.046,c%9?.21:.73,.059),2.64*Kt(h),2.64*Ka(h),0).rotation.z=-h}t.ball(n,t.gold,.19,0,2.62,0),t.repeat(t,n,i.length,(c,h,p)=>{c.position.copy(i[h]),c.position.y+=.32*Kt(p*.27+h),c.rotation.set(.34+.22*Ka(p*.13+h),-.61*Math.sign(c.position.x)+.31*Kt(h+p*.12),p*.078+h,"YXZ")});const d=t.shader(`${Bo}
    vec2 uv=abs(v-.5);
    float r=uv.x*2.+uv.y;
    vec3 tint=.52+.48*cos(vec3(0.,2.1,4.2)+phase+t*.43);
    vec3 c=mix(gilt,tint,.39+.52*heat)*3.+pearl;
    float gem=1.-smoothstep(.1,.23,r);
    c*=.81+.42*step(.5,v.x)+.33*step(.5,v.y);
    gl_FragColor=vec4(c,(gem+.31*exp(-r*6.))*fade*exp(-.027*dist));`,`
    phase=float(gl_InstanceID)*2.39996;
    float age=fract(phase*.17+t*(.031+.013*sin(phase)));
    fade=sin(age*3.14159)*(.66+.34*cos(t*1.31+phase));
    vec3 drift=vec3(4.3*sin(phase+.61*age),age*14.,4.3*cos(phase*1.6+age));
    p=(instanceMatrix*vec4(drift,1.)).xyz+transpose(mat3(viewMatrix))*p;`,"add","varying float phase,fade;");d.forceSinglePass=!0;const l=new O;t.put(l,d,new W(.42,.65)),pi(t,l,o.flatMap(c=>Array(94).fill(c)))}const{sin:X,cos:Ue,PI:Y,abs:Qt,exp:mi}=Math,yt=2*Y,ge=[-1,1],Fe=ue,lt=A;function ie(t,e=0,a=0,s=0,o=0){const i=new O;return t.add(i),i.position.set(e,a,s),i.rotation.y=o,i}function N(t,e,a,s=0,o=0,i=0){const r=new U(a,e);return t.add(r),r.position.set(s,o,i),r}function xt(t){const e=new Map;t.updateWorldMatrix(!0,!0);const a=t.matrixWorld.clone().invert();t.traverse(s=>{if(!(s instanceof U))return;const o=s.geometry.index?s.geometry.toNonIndexed():s.geometry;for(const i of Object.keys(o.attributes))["position","normal","uv"].includes(i)||o.deleteAttribute(i);o.applyMatrix4(new Pe().multiplyMatrices(a,s.matrixWorld)),e.has(s.material)||e.set(s.material,[]),e.get(s.material).push(o),o!==s.geometry&&s.geometry.dispose()}),t.clear(),e.forEach((s,o)=>{const i=Do(s);if(s.forEach(r=>r.dispose()),!i)throw new Error("Incompatible dream geometry");N(t,o,i)})}const ee=(t,e,a,s,o,i,r,n,d=.036)=>N(t,e,new pn(a,s,o,1,Math.min(d,a*.42,s*.42,o*.42)),i,r,n),de=(t,e,a,s,o=0,i=0,r=0,n=yt)=>N(t,e,new ot(a,s,6,a>1?72:28,n),o,i,r),me=(t,e,a,s,o,i)=>N(t,e,new at(a,16,10),s,o,i),Te=(t,e,a,s,o,i,r=24)=>N(t,e,new Ao(i.map(([n,d])=>new st(n,d)),r),a,s,o),Ve=(t,e,a,...s)=>N(t,e,new wt(new hs(s.map(([o,i,r])=>new Fe(o,i,r))),18,a,6));function mr(t,e,a,s){xt(e);const o=[],i=new rs;for(const r of e.children)if(r instanceof U){const n=new ce(r.geometry,r.material,a);n.instanceMatrix.setUsage(Eo),n.frustumCulled=!1,t.root.add(n),o.push(n)}t.ticks.push(r=>{for(let n=0;n<a;n++){s(i,n,r),i.matrixAutoUpdate&&i.updateMatrix();for(const d of o)d.setMatrixAt(n,i.matrix)}for(const n of o)n.instanceMatrix.needsUpdate=!0})}function ur(){const t=new Ee(1),e=t.attributes.uv;for(let a=0;a<e.count;a++)e.setXY(a,a%3===0?1:0,a%3===1?1:0);return t}const p0={group:ie,put:N,batch:xt,ring:de,ball:me,spin:Te,wire:Ve,bevel:ee,repeat:mr,octahedron:ur};function ui(t,e,a,s,o){const i=new te(t,e,a,s*2,1,!0),r=i.attributes.position;for(let n=1;n<r.count;n++)n%(2*s+1)%2&&r.setXYZ(n,r.getX(n)*(1-o),r.getY(n),r.getZ(n)*(1-o));return i.computeVertexNormals(),i}function xs(t,e,a){const s=()=>{const u=document.createElement("canvas");return u.width=u.height=512,u.getContext("2d")},o=s(),i=s(),r=o.createImageData(512,512),n=i.createImageData(512,512),d=t==="brass",l=t==="tile",c=t==="oak"||t==="dock";for(let u=0;u<512;u++)for(let m=0;m<512;m++){const f=4*(u*512+m),v=a(),g=u+5*X(m*.02)+2*X(m*.06+u*.07),y=X(m*.041+X(u*.043))*Ue(g*.031)+.4*X(m*.1+u*.052);let b=205+y*16+v*21,w=0;if(c){const S=Math.hypot(m%256-83,.46*(u%256-108)),P=m+X(u*.024)+7*mi(-S*.038)*X(S*.31);b+=17*X(P*.41)+12*X(P*2.7)+14*X(P*1.12)-92*mi(-S*.09),w=m%128<2?95:0}else l?(b=235+y*6+v*6,w=m%128<3||u%128<3?74:0):d?(b+=11*X(u*13)+8*X(u*31+m*.014),w=y>1?56:0):(b+=11*X(g*.17)+6*X(g*1.6)-68*Q.smoothstep(u+15*y,398,512),w=v<.038?78:Qt(X(g*.039+y*.3))<.037?38:0);r.data.set([b-w,b-w*.86,b-w*.78,255],f),n.data.set([b*.65-w,(d?94:l?68:t==="dock"?116:188)+w+v*42-y*19,0,255],f)}o.putImageData(r,0,0),i.putImageData(n,0,0);for(let u=0;u<(l?8:430);u++){let m=a()*512,f=a()*512;for(let v=0;v<(l?19:1);v++){const g=l?a()*9-2:c?.3:a()*(d?105:8),y=l?a()*8:c?a()*61:.4;for(const b of[o,i])b.strokeStyle=b===o?"#1e120c45":"#248f0077",b.beginPath(),b.moveTo(m,f),b.lineTo(m+g,f+y),b.stroke();m+=g,f+=y}}const h=new ti(o.canvas),p=new ti(i.canvas);for(const u of[h,p])u.wrapS=u.wrapT=To,u.anisotropy=4;return h.colorSpace=Jr,new mt({color:e,map:h,bumpMap:p,roughnessMap:p,roughness:1,bumpScale:d?.008:l?.022:.064,metalness:d?.68:.04,emissive:d?4596996:0,side:Ze})}const m0=`
float bearingAngle(vec2 q){return dot(q,q)<1e-12?0.:atan(q.y,q.x);}
float hash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float caustic(vec2 p){p+=sin(p.yx*1.6+t*.36)+sin(p.yx*2.7-t*.27)*.42;return pow(.5+.5*cos(p.x*3.+sin(p.y*4.)),9.);}`,u0=`
  vec3 d=normalize(ray);
  float y=max(0.,d.y);
  vec2 dome=d.xz/(1.+y);`,f0=`
  ${u0}
  vec3 pearl=vec3(.85,.91,1.),gold=mix(vec3(.54,.71,1.),vec3(1.,.62,.26),H);
  vec3 c=vec3(.003,.005,.018)+vec3(.012,.019,.049)*pow(1.-y,3.);
  vec2 q=dome*6.;
  float dust=n(q)+.48*n(q*2.4)+.24*n(q*5.7)+.12*n(q*12.);
  float band=exp(-abs(d.y+.43*d.x-.46+.16*(dust-.92))*5.);
  c+=vec3(.055,.058,.14)*band*dust*dust;

  // A folded curtain, with filaments running up from its bright lower edge.
  vec2 bearing=d.xz/max(.001,length(d.xz));
  vec2 wind=bearing*3.1+vec2(t*.012,0.);
  float fold=n(wind)+.32*n(wind*3.7);
  float altitude=y-.055-.32*fold;
  float striae=n(bearing*93.+fold*5.+y*4.+t*.035);
  float rays=smoothstep(-.04,.034,altitude)*exp(-max(altitude,0.)*6.)*(.36+.84*striae);
  float seam=exp(-abs(altitude)*37.);
  vec3 aurora=mix(vec3(.1,.45,.54),vec3(.35,.17,.57),smoothstep(.43,.98,fold+altitude));
  c+=aurora*(rays+.46*seam)*(.27+.66*n(wind*1.7))*(1.-smoothstep(.63,.98,y));

  // Fixed celestial coordinates keep the stars motionless behind the aurora.
  for(int i=0;i<2;i++){
    vec2 grid=dome*(i==0?83.:209.);
    vec2 cell=floor(grid);
    float grain=hash(cell);
    vec2 delta=fract(grid)-.16-.68*vec2(hash(cell+15.),hash(cell-8.));
    float size=i==0?.052:.094;
    float star=exp(-dot(delta,delta)/(size*size));
    if(i==0) star+=.19*exp(-length(delta)*9.)+.36*exp(-min(abs(delta.x),abs(delta.y))*72.-length(delta)*6.);
    c+=mix(vec3(.34,.61,1.),pearl,hash(cell-6.))*star*smoothstep(.94-band*.1,1.,grain)*(i==0?2.45:.73);
  }

  vec3 axis=normalize(vec3(.19,.369,-1.));
  vec3 right=normalize(cross(axis,vec3(0.,1.,0.)));
  vec2 orbit=vec2(dot(d,right),dot(d,cross(right,axis)));
  orbit=mat2(.96,-.28,.28,.96)*orbit;
  float r=length(d-axis), limb=abs(r-.094);
  float ellipse=length(orbit*vec2(1.,4.));
  float lace=exp(-abs(ellipse-.189)*410.)+.48*exp(-abs(ellipse-.203)*530.);
  c+=gold*(.21*exp(-limb*15.)+.62*exp(-limb*92.));
  c=mix(vec3(.003,.004,.014),c,smoothstep(.091,.095,r));
  c+=mix(pearl,gold,.5+orbit.x*2.)*exp(-limb*540.)*.85;
  c+=gold*lace*.56*step(0.,dot(axis,d))*max(step(orbit.y,0.),smoothstep(.092,.095,r));
  gl_FragColor=vec4(mix(haze,c,smoothstep(0.,.095,y)),1.);`;function v0(t,e){let a=1419;const s=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,o=t==="open_hub",i=t==="pilgrimage_threshold",r=e==="drowned_cathedral",n=e==="last_meridian",d=e==="astral_glass",l=new O,c=ie(l),h=[],p=[],u={value:0},m={value:.9},f={value:0},v=[],g=[],y=r?2248802:n?6955553:13667160,b=Jl(e,o)??lc(e,o)??yc(e,o)??Mc(e,o)??$c(e,o)??Bc(e,o)??Kc(e,o)??a0(e,o)??c0(e,o),w=Vl(e,o)??b,S=w,P=S?S.fog:d?{color:921888,density:.017,background:395282,sunColor:12311295,sunIntensity:2.16,sunPosition:[6,8,-11],hemiSky:11122926,hemiGround:4408162,hemiIntensity:1.04,waterTint:new lt(6452122),waterGlow:new lt(658716)}:{color:y,density:r?.034:.019,background:y,sunColor:r?12185087:16742481,sunIntensity:r?2.3:3.6,sunPosition:[-6,r?14:6,-10],hemiSky:r?10016506:16770758,hemiGround:r?1123380:6766130,hemiIntensity:1.04,waterTint:new lt(r?6723999:10113365),waterGlow:new lt(r?467755:2624265)},{color:z,density:T}=P,L=xs("stone",r?5269105:d?3752798:4339778,s),x=xs("brass",16760679,s),C=xs("oak",12745280,s),q=xs("tile",13233121,s),re=xs("dock",5785673,s),Z=L.clone();Z.color.set(3156017),Z.roughness=.52;const oe=(k,_=1)=>new Ei({color:new lt(k).multiplyScalar(_)}),Se=oe(16757598,3),Ce=oe(r?7663359:n?16732440:16757319,3.8),Re=oe(591113),Ct=new Kr({color:11597567,shininess:90,transparent:!0,opacity:.32,depthWrite:!1,side:Ze}),ft=new mt({color:16772044,emissive:16755526,side:Ze,flatShading:!0}),it={value:new lt(z)};function K(k,_="",M="add",D=""){return new ke({uniforms:{t:u,H:m,loss:f,haze:it},transparent:M!=="solid",depthWrite:M==="solid",side:Ze,blending:M==="add"?Mt:en,vertexShader:`uniform float t,H,loss; varying vec2 v; varying vec3 p; varying float dist; ${D}
        void main(){v=uv;p=position; ${_}
        vec4 mv=modelViewMatrix*vec4(p,1.); dist=length(mv.xyz);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float t,H,loss; uniform vec3 haze; varying vec2 v; varying vec3 p; varying float dist; ${D}
        ${m0}
        void main(){${k}
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }`})}const Nt=d||S?K(S?.sky??f0,"ray=p+modelMatrix[3].xyz-cameraPosition;","solid","varying vec3 ray;"):K(`
    vec3 d=normalize(p);float y=max(.001,d.y);vec2 q=d.xz/(y+.17)*vec2(1.7,3.1)+t*.009;
    float f=.52*n(q)+.26*n(q*2.3)+.14*n(q*5.2)+.08*n(q*12.);
    vec3 c=vec3(.006,.006,.02);float stars=smoothstep(.996,1.,hash(floor((q-t*.009)*155.)))*smoothstep(.15,.55,y);
    ${r?"c+=vec3(.035,.22,.26)*(.19+f*f+caustic(q*1.8)*.21)*y;":`
    vec3 fire=vec3(1.,.092,.032);
    c+=stars*.68+fire*pow(1.-y,2.)*(.06+f*f*1.6+.06*sin(y*80.+f*14.));`}
    c=mix(c*vec3(.56,.78,1.12),c,H);gl_FragColor=vec4(mix(haze,c,smoothstep(.0,.2,y)),1.);`,"","solid");Nt.side=Qr,Nt.fog=!1,Nt.depthWrite=!1;const Go=N(l,Nt,new at(88,48,24));Go.renderOrder=-10;const $a=K(`float weave=.8+.1*sin(v.x*960.)+.08*sin(v.y*870.);
    gl_FragColor=vec4(vec3(1.,.87,.69)*weave*(.82+.17*sin(v.x*42.)),.43+.13*sin(v.x*42.));`,"p.z+=.09*sin(v.x*42.)+(1.-v.y)*.37*sin(t*.71+p.x+v.y*5.);p.x+=.26*(1.-v.y)*sin(t*.54+v.y*3.);","alpha"),Ea=K("gl_FragColor=vec4(mix(vec3(.48,.8,1.),vec3(1.,.52,.14),H),pow(max(0.,1.-length(v-.5)*2.),3.)*.63);"),Ut=[];function No(k,_,M,D){const R=new no(16759912,13,9);p.push(R),R.position.set(_,M,D),k.add(R),Ut.push(k.localToWorld(R.position.clone())),N(k,Ea,new W(6,6),_,M,D+.25)}function Ra(k){const _=k==="dust",M=k==="stars",D=[],R=[],$=_?Ut.length*215:M?410:4400;for(let I=0;I<$;I++){const E=s(),J=s(),ae=s();if(_){const se=Ut[I%Ut.length],ye=yt*J,fe=o&&se.x<0&&I%4===1,ve=fe?.59+.31*ae:.25+1.52*ae*ae;D.push(se.x+ve*Ue(ye),se.y-(fe?.19:1.11),se.z+ve*X(ye)),R.push(E,J*31.7%1+(fe?1:0))}else{const se=o?(ae-.5)*63:ae*65-9,ye=(J-.5)*(o?63:36);if(M&&(o&&(Qt(se)<2.6||Qt(ye)<2.6||Math.hypot(ye,se)<9)||!o&&Qt(ye-De(se))<2.8))continue;for(let fe=0;fe<(M?9:1);fe++)D.push(ye,0,se),R.push(E-fe*.006,J*31.7%1)}}const F=new Be;F.setAttribute("position",new ze(D,3)),F.setAttribute("uv",new ze(R,2));const G=K(`
      float r=length(gl_PointCoord-.5)*2.;
      float core=exp(-r*r*${M?"7.":"16."})+.24*pow(max(0.,1.-r),2.);
      vec3 warm=mix(vec3(.51,.68,1.),vec3(1.7,.88,.26),H);
      vec3 pigment=${_?"mix(warm,vec3(1.6,.79,.24),step(1.,v.y)*.68)":M?"mix(vec3(.28,.65,1.3),mix(warm,vec3(1.4),.46),step(.43,v.y))":"mix(vec3(.52,.67,1.5),warm,step(.76,v.y))"};
      float fade=smoothstep(.0,.13,v.x)*(1.-smoothstep(.72,1.,v.x));
      float glint=.72+.27*sin(t*.58+v.y*83.);
      gl_FragColor=vec4(pigment,core*fade*glint*tail*exp(-dist*${_?".11":".034"})*smoothstep(.14,.68,dist));`,`float nearby=step(1.,v.y);
       v.x=fract(v.x+t*(.68+.54*v.y)*${_?".034":M?".017":".008"});
       p.y+=v.x*${_?"mix(2.1,1.18,nearby)":M?"19.":"11."};
       float angle=v.y*83.+v.x*${M?"13.":"4."}+t*.12;
       p.xz+=vec2(sin(angle),cos(1.3*angle))*${_?"mix(.19,.063,nearby)":M?".44":"1.23"};
       float distanceToEye=length((modelViewMatrix*vec4(p,1.)).xyz);
       tail=${M?"1.-float(gl_VertexID%9)*.103":"1."};
       gl_PointSize=clamp(${_?"18.":M?"66.":"74."}*(.58+v.y)/max(.1,distanceToEye),${M?"2.8":"2."},${_?"9.":"7."});`,"add","varying float tail;"),H=new Ie(F,G);H.frustumCulled=!1,l.add(H)}function wr(k,_,M,D,R,$,F=!1){const G=Array.from({length:_},()=>[(s()-.5)*M,s()*D,(s()-.5)*M]).flat(),H=new Be().setAttribute("position",new ze(G,3)),I=K(`vec2 a=gl_PointCoord-.5;${F?"a.x=(a.x+a.y*.29)*8.;":""}
      gl_FragColor=vec4(${$},max(0.,1.-length(a)*2.)*smoothstep(0.,.6,p.y)*exp(-dist*.042)*(1.25-H*.6));`,`p.y=mod(p.y+t*${R.toFixed(3)}*(1.+.18*sin(p.z*18.)),${D.toFixed(2)});
      p.x+=${F?"p.y*.29":".22*sin(t*.37+p.y*.55+p.z)"};gl_PointSize=clamp(${F?"96.":"19."}/max(length((modelViewMatrix*vec4(p,1.)).xyz),.15),1.5,${F?"18.":"4."});`),E=new Ie(H,I);return E.frustumCulled=!1,k.add(E),E}function ms(k,_,M,D,R){N(k,L,ui(R*.87,R,D,R<.4?10:16,.094),_,D/2,M);for(const $ of ge){const F=Te(k,L,_,$<0?D:0,M,[[1.54,0],[1.54,.18],[1.24,.23],[1.37,.32],[1.19,.47],[1.14,.63],[.92,.76]],R<.4?12:18);F.scale.setScalar(R),$<0&&(F.rotation.x=Y),N(k,x,new ot(R*1.14,R*.07,5,24),_,$<0?D-.57*R:.57*R,M).rotation.x=Y/2}}function Da(k,_,M,D,R){const $=Array.from({length:_},(I,E)=>[(E+.5)/_,E*.618034%1,E*.414214%1]).flat(),F=new Be().setAttribute("position",new ze($,3)),G=K(`
      vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);
      float light=exp(-r*32.)+.23*exp(-r*5.);
      gl_FragColor=vec4(colour,light*fade*exp(-.044*dist));`,`
      float age=fract(position.x+t*(.038+.026*position.z));
      float a=position.y*6.283185, heat=smoothstep(.18,.9,H);
      float fadeIn=smoothstep(0.,.16,age)*(1.-smoothstep(.72,1.,age));
      ${M}
      float depth=-(modelViewMatrix*vec4(p,1.)).z;
      fade=fadeIn*smoothstep(.17,.61,depth)*(.81+.19*sin(a+t*1.14));
      colour=${D};
      gl_PointSize=clamp(${R}.0*(.73+.54*position.z)/max(.2,depth),3.,22.);`,"add","varying float fade; varying vec3 colour;"),H=new Ie(F,G);H.frustumCulled=!1,k.add(H)}function kr(k){const _=K(`
      vec3 d=normalize(ray);
      vec3 exitFace=(step(vec3(0.),d)-.5-p)/(d+mix(vec3(-.00001),vec3(.00001),step(vec3(0.),d)));
      float span=min(exitFace.x,min(exitFace.y,exitFace.z));
      float light=0.;
      for(int i=0;i<4;i++){
        vec3 q=p+d*span*(float(i)+.5)*.25;
        float pane=smoothstep(.012,.06,abs(abs(q.x)-.16));
        float edge=1.-smoothstep(.28,.5,abs(q.x));
        float height=smoothstep(-.5,-.42,q.y)*(1.-smoothstep(.19,.5,q.y));
        light+=height*edge*(.36+.64*pane)*(1.-smoothstep(.14,.5,abs(q.z)));
      }
      float heat=smoothstep(.18,.9,H);
      gl_FragColor=vec4(1.35,.65,.22,light*span*(.002+.118*heat)*exp(-.06*dist));`,"ray=position-(inverse(modelViewMatrix)*vec4(0.,0.,0.,1.)).xyz;","add","varying vec3 ray;");_.side=Me;const M=N(k,_,new j);M.matrixAutoUpdate=!1,M.matrix.set(2.6,-2.36,0,-.83,0,4,0,2.96,0,-1.12,.96,-.56,0,0,0,1),M.updateWorldMatrix(!0,!1),M.matrix.copy(M.matrixWorld),l.add(M),Da(k,18,`
      float h=.26+1.93*age;
      p=vec3(.35-.59*h+.86*cos(a)+.07*sin(t*.46+a),.96+h,-.28*h+.27*sin(a+t*.22));
      fadeIn*=.06+.94*heat;`,"vec3(2.4,1.31,.43)",32)}function Sr(k){kr(k);const _=K(`
      float heat=smoothstep(.18,.9,H);
      float curl=v.y*10.-t*1.55+phase;
      float x=(v.x-.5)*2.+.17*sin(curl*1.6);
      float vapour=exp(-x*x*6.)*(.44+.56*n(vec2(x*1.5+phase,v.y*8.-t*1.4)));
      float fade=smoothstep(0.,.09,v.y)*(1.-smoothstep(.21,1.,v.y));
      vec3 tint=mix(vec3(.39,.64,1.),vec3(1.,.82,.62),heat);
      gl_FragColor=vec4(tint,vapour*fade*(.135+.42*heat));`,`
      float heat=smoothstep(.18,.9,H);
      phase=floor(v.x*.5)*2.37;v.x=mod(v.x,2.);
      float curl=v.y*10.-t*1.55+phase;
      vec3 across=vec3(normal.z,0.,-normal.x);
      p-=across*(v.x-.5)*.24;
      p.y-=v.y*.43*(1.-heat);
      p.xz+=(.022+.077*v.y)*vec2(sin(curl),cos(curl*.84));
      p+=transpose(mat3(viewMatrix))[0]*(v.x-.5)*(.11+.19*v.y)*(.52+.48*heat);`,"add","varying float phase;");_.forceSinglePass=!0;const M=[[.044,0],[.06,.044],[.042,.105],[.053,.45],[.074,.52],[.046,.59],[.083,.69],[.069,.78],[.069,.91]];ee(k,C,2.52,.105,1.24,0,.922,0),ee(k,C,2.28,.15,1,0,.806,0),de(k,L,3.35,.24,0,2.5,-1.7,Y),de(k,x,3.05,.07,0,2.5,-1.7,Y),de(k,Se,2.97,.016,0,2.5,-1.7,Y);for(let I=0;I<=90;I++){const E=I*Y/90;N(k,I%10?x:Se,new te(.013,.018,I%5?.15:.37,5),3.29*Ue(E),2.5+3.29*X(E),-1.45).rotation.z=E-Y/2}for(const I of ge){ms(k,I*3.35,-1.7,2.53,.28),N(k,$a,new W(1.46,4.2,44,22),I*2.15,2.22,-1.36);for(const ae of ge)Te(k,C,I*1.02,0,ae*.425,M,14);const E=I*.65;Te(k,q,E,.975,0,[[0,0],[.092,0],[.11,.03],[.117,.213],[.121,.23],[.108,.23],[.097,.03],[0,.03]]),N(k,Re,new Xe(.108,32),E,1.17,0).rotation.x=-Y/2,de(k,Re,.115,.008,E,1.205,0,yt-.23).rotation.x=Y/2,de(k,q,.064,.016,E+I*.118,1.086,0).scale.y=1.2,me(k,Re,.013,E+.034,1.201,.11);for(const ae of ge){const se=new W(.24,.81,1,32),ye=se.attributes.uv;for(let fe=0;fe<ye.count;fe++)ye.setX(fe,ye.getX(fe)+3+I*2+ae);N(k,_,se,E,1.583,0)}const J=ie(k,I*1.54,0,-.22+I*.18,-I*1.12+.16);ee(J,C,.66,.095,.62,0,.51,0),ee(J,C,.69,.14,.08,0,1.38,-.3);for(const ae of ge)for(const se of ge)Te(J,C,.254*ae,0,.245*se,M,12).scale.set(.64,.56,.64);for(let ae=-3;ae<=3;ae++)Te(J,C,ae*.094,.54,-.26,M,10).scale.set(.39,.92,.39)}Te(k,q,0,.98,.14,[[0,0],[.17,0],[.234,.034],[.23,.045],[.144,.012],[0,.012]]);const D=new Pt;D.moveTo(-.1,-.12),D.lineTo(-.1,.04),D.bezierCurveTo(-.18,.16,.18,.16,.1,.04),D.lineTo(.1,-.12),N(k,C,new _t(D,{depth:.027,bevelSize:.009,bevelThickness:.006,bevelSegments:2}),0,1.01,.14).rotation.x=-Y/2,Ve(k,x,.012,[.32,1,.32],[.36,.989,.2],[.4,1,.07]),me(k,x,.042,.4,1,.04).scale.set(1,.27,1.65);const R=ie(k,0,.975,-.206),$="float fire=.91+.054*sin(t*7.1)+.035*sin(t*13.7+sin(t*3.8));",F=K(`${$}
      float ribs=pow(.5+.5*cos(v.x*100.531),6.);
      float glow=exp(-abs(v.y-.51)*5.)*fire;
      gl_FragColor=vec4(vec3(1.,.26,.032)*(.42+glow*1.9+ribs*.55),.31+.22*ribs+.24*glow);`,"","alpha");F.side=Me,Te(R,F,0,0,0,[[.076,.016],[.093,.044],[.1,.11],[.091,.204],[.085,.229]],32);for(const I of[.018,.228])de(R,x,I<.1?.079:.086,.007,0,I,0).rotation.x=Y/2;N(R,q,new te(.065,.07,.07,24),0,.036,0),N(R,Re,new te(.004,.004,.026,6),0,.08,0);const G=K(`${$}
      vec3 c=mix(vec3(5.,3.2,1.1),vec3(2.4,.36,.025),v.y);
      gl_FragColor=vec4(c*fire*(.58+.65*H),1.);`,`${$}p.y+=.13*v.y*(fire-.91);p.x+=v.y*v.y*(.012*sin(t*4.3)+.006*sin(t*9.));`,"solid");Te(R,G,0,.084,0,[[.004,0],[.021,.021],[.023,.047],[.014,.078],[.006,.108],[0,.14]],16);const H=K(`${$}
      vec2 q=2.*v-1.;float r=dot(q,q);
      float falloff=(exp(-r*4.)+.64*exp(-r*19.))*(1.-smoothstep(.73,1.,r));
      gl_FragColor=vec4(1.5,.41,.057,falloff*fire*(.28+.57*H));`);H.forceSinglePass=!0,N(R,H,new W(1.54,.79),0,.001,0).rotation.x=-Y/2,Te(k,x,0,2.61,0,[[.37,0],[.29,.1],[.06,.23],[.013,.27],[.013,3.13]]),me(k,ft,.14,0,2.57,0),No(k,0,2.41,0)}const us=ie(l);function Mr(){const k=ie(us),_=x.clone(),M=q.clone(),D=new lt(4547714),R=K(`
      vec2 q=v*7., wipe=v*2.-1.;
      // A single curved sweep stays fixed on the glass as the water moves beneath it.
      wipe.y-=.08+.14*wipe.x-.19*wipe.x*wipe.x;
      float mist=n(q*.82), grain=n(q*vec2(2.,9.));
      float edge=length(wipe*vec2(1.,1.52))+.18*(mist-.5)+.07*(grain-.5);
      float steam=smoothstep(.49,.74,edge);
      float drop=n(q*vec2(36.,12.)+vec2(0.,t*.11));
      float horizon=v.y-.54+.018*sin(q.x*2.+t*.21);
      vec3 dusk=mix(vec3(.025,.25,.35),vec3(.17,.14,.42),smoothstep(-.04,.34,horizon));
      dusk+=vec3(.32,.14,.08)*exp(-abs(horizon)*16.);
      vec3 sea=dusk+vec3(.28,.92,1.)*(caustic(q)*.58+v.y*.45);
      vec3 fog=vec3(.76,.97,1.)*(.76+.23*mist+.12*drop);
      vec3 c=mix(sea,fog,steam*(.78-.24*smoothstep(8.,30.,dist)));
      gl_FragColor=vec4(mix(c,vec3(.13,.25,.5),loss),1.-smoothstep(.0,1.,loss));`,"","alpha");N(k,R,new Xe(1.82,80),0,2.08,0).scale.x=.63;for(const V of[1.82,1.91,2.02])de(k,_,V,V===1.91?.105:.043,0,2.08,0).scale.x=.63;for(let V=0;V<48;V++)me(k,_,.039,1.204*Ue(V*yt/48),2.08+1.91*X(V*yt/48),.091);for(const V of ge)Ve(k,_,.078,[V*.98,1,0],[V*.88,.51,0],[V*1.15,.095,.23],[V*1.25,.182,.34],[V*1.16,.22,.33]),me(k,_,.117,V*1.13,.088,.24).scale.z=1.45;Te(k,M,0,0,.78,[[0,0],[.33,0],[.29,.09],[.145,.2],[.13,.7],[.49,.89],[.53,1],[.49,1.04],[.39,.92],[0,.84]]);const $=x.clone();Ve(k,$,.026,[0,.99,.31],[0,1.26,.32],[0,1.28,.56],[0,1.17,.57]),xt(k);const F=`
      float heat=smoothstep(.18,.9,H);
      float rim=pow(1.-clamp(abs(facing),0.,1.),2.3);
      float nacre=.5+.5*cos(facing*8.+flank.x*12.+t*.42);
      vec3 opal=mix(vec3(.33,1.,1.4),vec3(.84,.59,1.35),nacre);
      vec3 gleam=mix(opal,vec3(1.65,.78,.21),heat*(.89-.51*nacre));
      float erosion=flank.x+.18*(n(flank.xy*15.+flank.z)-.5)+.92-1.5*loss;`,G=`
      float id=float(gl_InstanceID);
      flank=vec3(p.xy,id*2.39996);
      // A travelling wave starts behind the eyes. Transport the normal by
      // the inverse transpose of the lateral shear so the rim follows the bend.
      float d=max(.31-p.x,0.);
      float beat=t*(3.52+.47*sin(id*1.7))+flank.z;
      float wave=beat-5.2*d;
      float amp=.192*d*d;
      float slope=amp*5.2*cos(wave)-.384*d*sin(wave);
      p.z+=amp*sin(wave);
      if(v.x>1.5 && v.x<3.5){
        float reach=v.x-2.;
        p.y+=reach*reach*.038*sin(beat-3.1*reach+v.y*2.);
      }
      vec3 bent=vec3(normal.x-slope*normal.z,normal.yz);
      vec3 axis=normalMatrix*mat3(instanceMatrix)*bent;
      p=(instanceMatrix*vec4(p,1.)).xyz;
      vec3 eye=-(modelViewMatrix*vec4(p,1.)).xyz;
      facing=dot(axis,eye)/max(.000001,length(axis)*length(eye));`,H="varying float facing; varying vec3 flank;",I=K(F+`
      vec2 grid=flank.xy*vec2(23.,31.);
      float lod=1.-smoothstep(.2,.82,length(fwidth(grid)));
      grid.x+=.5*mod(floor(grid.y),2.);
      float scallop=length((fract(grid)-vec2(.65,.5))*vec2(.81,1.));
      float pearl=exp(-abs(scallop-.48)*31.)*lod*(1.-smoothstep(.12,.29,flank.x));
      float mottle=n(flank.xy*vec2(6.,9.)+flank.z);
      vec3 patches=mix(vec3(.94,.107,.016),vec3(.87,.75,.58),smoothstep(.48,.57,mottle));
      vec3 c=mix(patches*vec3(.61,.8,1.3),patches,heat)*(.78+2.25*flank.y);
      c+=gleam*(rim*(.68+.62*heat)+.085*nacre+.17*pearl);
      if(v.x>3.5)c=vec3(.012)+.67*gleam*exp(-length(v-vec2(4.32,.68))*24.);
      if(erosion<0.)discard;
      gl_FragColor=vec4(c+opal*exp(-erosion*39.),1.);`,G,"solid",H);I.side=Me;const E=K(F+`
      float reach=v.x-2.;
      float vein=pow(.5+.5*cos(62.832*v.y+.62*sin(reach*4.)),6.);
      float hem=exp(-min(1.-reach,min(v.y,1.-v.y))*49.);
      vec3 c=mix(gleam,opal,.37)+gleam*(vein*.42+hem+.48*rim);
      float alpha=.14+.25*(1.-reach)+.21*vein+.39*hem+.12*rim;
      gl_FragColor=vec4(c,min(alpha,1.)*smoothstep(0.,.065,erosion));`,G,"alpha",H);E.forceSinglePass=!0;const J=new O,ae=new at(1,20,12),se=ae.attributes.position;for(let V=0;V<se.count;V++){const pe=se.getX(V),rt=.62+.38*X(2*pe+.7);se.setXYZ(V,pe*.46,se.getY(V)*.146*rt,se.getZ(V)*.1*rt)}ae.computeVertexNormals(),N(J,I,ae);for(const V of[-1,0,1]){const pe=new W(1,1,10,8),rt=pe.attributes.position,Tt=pe.attributes.uv;for(let Ke=0;Ke<rt.count;Ke++){const Qe=Tt.getX(Ke),Ys=2*Tt.getY(Ke)-1;Tt.setX(Ke,Qe+2),rt.setXYZ(Ke,-Qe*(.24+.17*Ys*Ys),(.03+.18*Qe)*Ys+.03*Qe,Qe*.021*X(Ys*13))}pe.computeVertexNormals();const Qo=N(J,E,pe,V?.09:-.38,V?-.025:0,V*.074);if(Qo.rotation.x=V*1.18,V){Qo.scale.setScalar(.54);const Ke=me(J,I,.017,.32,.022,V*.064).geometry.attributes.uv;for(let Qe=0;Qe<Ke.count;Qe++)Ke.setX(Qe,4+Ke.getX(Qe))}}xt(J);const[ye,fe]=J.children,ve=new ce(ye.geometry,I,28),ne=new rs,he=new ce(fe.geometry,E,ve.count);he.instanceMatrix=ve.instanceMatrix,us.add(ve,he),ve.frustumCulled=he.frustumCulled=!1,ve.instanceMatrix.setUsage(Eo);const Vt=K(`
      vec2 q=gl_PointCoord*2.-1.;
      float turn=v.y*47.+t*.34;
      q=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*q;
      float dust=exp(-dot(q,q)*4.);
      float facet=1.-smoothstep(.68,.95,abs(q.x)*1.92+abs(q.y));
      float glint=.5+.5*cos(turn*5.);
      float shard=step(.79,v.y);
      float opacity=mix(dust*.59,facet*(.43+.56*glint)*(.56+.44*step(0.,q.x)),shard);
      float fade=smoothstep(.0,.11,v.x)*(1.-smoothstep(.38,1.,v.x));
      vec3 ice=mix(vec3(.35,.59,.97),vec3(.84,1.17,1.52),glint);
      gl_FragColor=vec4(ice,opacity*fade*loss*exp(-dist*.067));`,`
      v=vec2(fract(uv.x+t*(.092+.069*uv.y)),uv.y);
      float turn=uv.y*47.+v.x*4.7;
      p.y+=v.x*(1.12+uv.y);
      p.xz+=v.x*vec2(.31*sin(turn),.24*cos(turn*.81));
      float depth=length((modelViewMatrix*vec4(p,1.)).xyz);
      gl_PointSize=clamp(mix(31.,63.,step(.79,v.y))/max(.1,depth),2.,21.);`),Vs=[],js=[];for(let V=0;V<320;V++){const pe=s()*yt;Vs.push(1.16*Ue(pe),2.08+1.84*X(pe),.106),js.push(s(),s())}const Oa=new Be;Oa.setAttribute("position",new ze(Vs,3)),Oa.setAttribute("uv",new ze(js,2));const Ba=new Ie(Oa,Vt);Ba.frustumCulled=!1,us.add(Ba),$.transparent=M.transparent=!0,h.push(V=>{if(ve.visible=he.visible=R.visible=$.visible=M.visible=f.value<1,Ba.visible=f.value>.01,$.opacity=M.opacity=1-f.value,_.color.copy(x.color).lerp(D,.52*f.value),!!ve.visible){for(let pe=0;pe<ve.count;pe++){const rt=2.7+pe%6*.66,Tt=pe*2.4+V*.71/rt;ne.position.set(X(Tt)*rt,1.24+pe*7%13*.38+.28*Ue(V*.63+pe),Ue(Tt)*rt+1),ne.rotation.set(0,Tt,.13*X(pe+V*.63),"YXZ"),ne.scale.setScalar(.48+.107*(pe%6)),ne.updateMatrix(),ve.setMatrixAt(pe,ne.matrix)}ve.instanceMatrix.needsUpdate=!0}})}function Pr(k){const _=new mt({color:4219751,roughness:.88}),M=ie(k,-.65,0,0,.24);ee(M,C,1.31,.32,1.16,0,.32,0,.11),ee(M,_,1.23,.26,1.13,0,.59,0,.12);const D=ee(M,_,1.35,1.6,.32,0,1.27,-.47,.15);D.rotation.x=-.14;for(let I=-1;I<=1;I++)for(let E=0;E<3;E++)me(M,_,.255,I*.39,.86+E*.37,-.35-E*.045).scale.set(.99,1,.54),I<1&&E<2&&me(M,x,.035,I*.39+.195,1.04+E*.37,-.266-E*.045);for(const I of ge){const E=I*.651;for(const J of ge)Te(M,C,E*.82,0,J*.46,[[.053,0],[.067,.06],[.058,.09],[.09,.21]],12);Ve(M,_,.166,[E,.63,.4],[E,.98,.46],[E,1.04,-.04],[E,1.75,-.13],[E*.87,1.94,-.48]),Ve(M,x,.019,[E,.53,.555],[E,1.07,.6],[E,1.17,.071],[E,1.82,.019],[E*.85,2.06,-.43]),me(M,_,.145,E,1,.12).scale.z=3.1,de(M,x,.11,.015,E,1,.54)}ee(k,C,1.1,.94,.87,.82,.52,0),ee(k,C,1.24,.091,.97,.82,1,0);for(const I of[.24,.53,.82])ee(k,x,1,.258,.04,.82,I,.445),ee(k,C,.96,.223,.045,.82,I,.46),me(k,x,.05,.82,I,.53);Te(k,x,.9,1.044,-.15,[[0,0],[.22,0],[.23,.04],[.18,.08],[.07,.13],[.12,.24],[.046,.39],[.028,.45],[.028,1.17]]);const R=K(`
      float heat=smoothstep(.18,.9,H);
      float fold=.5+.5*cos(v.x*351.8584);
      float light=exp(-9.*(v.y-.43)*(v.y-.43));
      float seam=exp(-abs(min(v.y,1.-v.y)-.049)*170.);
      vec2 thread=v*vec2(320.,107.);
      float weave=(n(thread)-.5)*(1.-smoothstep(.45,2.,length(fwidth(thread))));
      vec3 flax=mix(vec3(.21,.32,.49),vec3(.93,.34,.087),heat);
      vec3 bulb=mix(vec3(.65,.66,.57),vec3(2.6,1.46,.56),heat);
      vec3 c=(flax+bulb*light)*(.58+.42*fold+.21*weave-.32*seam);
      gl_FragColor=vec4(mix(c,haze,smoothstep(7.,38.,dist)),1.);`,"","solid");N(k,R,ui(.32,.54,.67,56,.068),.9,2.17,-.15);for(const[I,E]of[[.527,1.835],[.31,2.505]])de(k,x,I,.016,.9,E,-.15).rotation.x=Y/2;for(let I=0;I<19;I++)me(k,x,.011,1.22,1.52+I*.019,0);me(k,Se,.024,1.22,1.5,0),No(k,.9,1.8,-.15);for(const I of ge)de(k,x,.079,.006,.67+I*.092,1.086,.329).rotation.x=-1.16,Ve(k,x,.005,[.67+I*.17,1.09,.32],[.67+I*.16,1.06,.22],[.67-I*.09,1.059,.21]);Ve(k,x,.006,[.65,1.09,.33],[.67,1.1,.33],[.69,1.09,.33]);const $=ie(k,.414,1.227,.034,-.14);N($,x,new te(.147,.147,.089,36)).rotation.x=Y/2,N($,q,new Xe(.128,36),0,0,.046),de($,x,.132,.011,0,0,.048);for(let I=0;I<12;I++){const E=I*Y/6;ee($,Re,.007,I%3?.014:.026,.004,.106*X(E),.106*Ue(E),.05).rotation.z=-E}for(const I of ge){const E=ie($,0,0,.056);E.rotation.z=I*1.04;const J=I<0?.094:.062;ee(E,Re,.011,J,.005,0,J/2,0),me($,x,.069,I*.091,.137,0).scale.y=.61,me($,x,.012,I*.103,.18,0),ee($,x,.024,.077,.037,I*.088,-.146,0).rotation.z=I*.37}me($,x,.014,0,0,.06),Ve($,x,.007,[-.052,.15,0],[-.045,.205,0],[0,.22,0],[.045,.205,0],[.052,.15,0]);const F=new mt({color:15321497,roughness:.94});for(let I=0;I<2;I++)ee(k,F,.435,.034,.336,1.16+I*.011,1.061+I*.03,.254,.015).rotation.y=.06-I*.09;for(const I of[.118,.135])ee(k,x,.39,.002,.005,1.175,1.094,I).rotation.y=-.03;Te(k,Ct,1.18,1.094,.26,[[0,0],[.08,0],[.097,.24],[.089,.24],[.078,.155],[0,.155]]);const G=K(`
      float heat=smoothstep(.18,.9,H);
      float edge=pow(1.-clamp(abs(facing),0.,1.),2.);
      float reed=pow(.5+.5*cos(v.x*100.531),4.);
      float milk=1.-smoothstep(.31,.38,v.y);
      float meniscus=exp(-abs(v.y-.43)*143.);
      vec3 tint=mix(vec3(.27,.56,.91),vec3(1.,.72,.38),heat);
      vec3 c=tint*(.45+.66*milk+.36*reed+1.4*meniscus)+vec3(.82,.98,1.)*edge*1.6;
      gl_FragColor=vec4(c,.32+.44*milk+.21*edge+.09*reed);`,"facing=dot(normalMatrix*normal,normalize(-(modelViewMatrix*vec4(p,1.)).xyz));","alpha","varying float facing;");G.side=Me;const H=ie(k,1.266,1.046,-.216);Te(H,G,0,0,0,[[0,0],[.099,0],[.123,.023],[.133,.086],[.129,.216],[.116,.27],[.077,.317],[.057,.342],[.052,.413],[.067,.45],[.072,.458],[.064,.46],[.052,.443]],64);for(const[I,E]of[[.113,.018],[.055,.377],[.072,.458]])de(H,x,I,.004,0,E,0).rotation.x=Y/2;Da(k,16,`
      float orbit=a+t*.18;
      p=vec3(.81+.55*cos(orbit),1.45+.39*age+.055*sin(a+t*.71),.2+.22*sin(orbit));
      fadeIn*=.63+.27*sin(t*1.28);`,"mix(vec3(.56,1.,1.4),vec3(2.,1.23,.54),heat)",45),N(k,$a,new W(4.5,4.2,68,24),0,2.17,-1)}const De=k=>X(k*.085)*3.4*Q.smoothstep(k,2,14),Uo=o?{kind:"hub",maxRadius:24.5,armHalfWidth:2.15,plazaRadius:8.5}:{kind:"corridor",halfWidth:1.75,minZ:i?0:1.45,maxZ:46,curveFn:De};function Vo(k,_){return o&&Qt(k)<=2.15&&_>=13.5?Math.min(2,(_-13.5)*2/11):i&&_<=12?Math.min(2,(12-_)/6):.12}function _r(k){const _=o?11:12;for(let $=0;$<16;$++){const F=_*($+.5)/16,G=o?0:De(F),H=2-$/8,I=4.75+$*.045;ee(k,Z,I,H+.22,_/16,G,(H-.22)/2,F),ee(k,x,I-.06,.043,.075,G,H-.013,F+_/32-.036);for(const E of ge)me(k,Se,.068,G+E*(I/2-.36),H,F).scale.y=.25,$%2===0&&ms(k,G+E*(I/2+.44),F,H*1.82+.42,.46)}ee(k,Z,5,2.2,2,0,.9,-1);for(const $ of ge)ee(k,L,.83,7,.96,$*1.85,5.49,0,.13),ms(ie(k,0,2),$*1.86,.49,6.99,.23),ee(k,x,.09,6.55,.14,1.43*$,5.22,.42);ee(k,L,4.88,.75,1.18,0,8.85,0,.1),ee(k,x,4.68,.083,1.19,0,8.59,0);const M=K(`
      float x=abs(v.x-.5), y=v.y*36.;
      float lozenge=abs(1.37*x+abs(fract(y)-.5)-.38);
      float cut=1.-smoothstep(.012,.046+fwidth(lozenge),lozenge);
      float lip=exp(-abs(x-.39)*43.);
      vec3 metal=mix(vec3(.48,.71,.96),vec3(1.,.54,.17),smoothstep(.28,.9,H));
      gl_FragColor=vec4(metal*(.54+.33*sin(v.x*12.)+lip*1.6-.42*cut),1.);`,"","solid");for(const $ of ge)N(k,M,new W(.076,6.44),$*1.43,5.23,.491);const D=K(`
      vec2 halfSize=vec2(1.465,3.3), q=(2.*v-1.)*halfSize;
      vec2 slope=ray.xy/max(.06,abs(ray.z));
      vec2 wall=(halfSize-sign(slope)*q)/max(abs(slope),vec2(.0001));
      float depth=min(45.,min(wall.x,wall.y));
      float mist=1.-exp(-depth*.074);
      float rib=abs(fract(depth*.44+.5)-.5);
      float lattice=exp(-rib*19.)*(1.-smoothstep(.12,1.,fwidth(depth)));
      float seam=exp(-abs(wall.x-wall.y)*1.6);
      float heat=smoothstep(.28,.9,H);
      vec3 ivory=mix(vec3(.69,.88,1.15),vec3(1.2,.89,.54),heat);
      vec3 c=ivory*(.068+mist*mist*1.35+.11*lattice+.24*seam);
      c+=vec3(1.6)*pow(mist,4.)*(.94+.06*sin(t*.71));
      for(int i=0;i<3;i++){
        float j=float(i), z=.58+j*(.74+.46*j);
        vec2 inset=abs(q+slope*z)-halfSize*(.95-.083*j);
        float d=abs(max(inset.x,inset.y));
        float aa=max(.002,fwidth(d));
        float line=1.-smoothstep(.012,.024+aa,d);
        float halo=exp(-d*17.);
        float alpha=(.76*line+.14*halo)*smoothstep(z-.08,z,depth);
        c=mix(c,ivory*3.1+vec3(.75),min(1.,alpha));
      }
      gl_FragColor=vec4(c,1.);`,"ray=(p-cameraPosition)*vec3(normal.z,1.,normal.z);","solid","varying vec3 ray;");N(k,D,new W(2.93,6.6),0,5.28,.03);const R=K(`vec2 q=v-.5;float rays=n(vec2(bearingAngle(q)*22.,t*.32));
      vec3 glow=mix(vec3(.52,.79,1.),vec3(1.,.79,.44),smoothstep(.28,.9,H));
      gl_FragColor=vec4(glow,pow(max(0.,1.-2.*length(q)),2.)*(.064+.115*rays));`);R.forceSinglePass=!0,N(k,R,new W(13,15),0,5,.82),Da(k,28,`
      p=vec3((position.y-.5)*(2.53+1.6*age)+.17*sin(a+t*.57),
        2.26+5.23*position.z+.62*age+.13*sin(t*.39+a),.16+4.3*age);
      fadeIn*=1.24;`,"mix(vec3(2.2,1.96,1.64),vec3(2.6,1.21,.26),heat*age)",78)}function fs(k,_,M,D,R,$,F){v.push({id:k,label:_,cue:M,position:new Fe(D,Vo(D,R),R),lookAt:$,accentHex:F})}if(fs("spawn","Arrival","Follow the inlay.",o?0:De(42),o?0:42,new Fe(0,i?4:2.6,o?-24:0),16764809),o||i||t==="pilgrimage_kitchen"){const k=o?24:i?-5.6:0,_=i?16:0;Sr(ie(c,k,i?0:.12,_,o?-Y/2:i?.92:0)),fs("kitchen","Kitchen","Two cups.",o?21.35:i?De(16)-1.5:De(3),o?0:i?16:3,new Fe(k,1.22,_),16758626)}if(o||i||t==="pilgrimage_mirror"){const k=i?5.6:0,_=o?-24:i?16:0;us.position.set(k,i?0:.12,_),us.rotation.y=i?-.76:0,Mr();const M=_+(i?4.2:5.1);fs("mirror","Steamed Mirror","A patch of clear glass.",o?0:De(M),M,new Fe(k,1.85,_),9629695)}const Fa=o?[0,Y/2,Y,-Y/2]:[0];if(o){Pr(ie(c,-24,.12,0,Y/2)),fs("bedside","Bedside","The lamp is still on.",-20.2,0,new Fe(-24,1.38,0),16768407),Ra("dust"),N(c,Z,new te(8.5,8.65,.42,96),0,-.09,0);for(const M of[.64,.83,3.8,4,7.88,8.33])de(c,M===.64?Se:x,M,.027,0,.12,0).rotation.x=Y/2;N(c,Ea,new W(3,3),0,.141,0).rotation.x=-Y/2;const k=K(`
      float r=length(p.xz), a=bearingAngle(p.xz);
      float outer=step(3.42,r), track=mix(3.19,3.65,outer);
      float angle=a+t*mix(.019,-.013,outer);
      float phase=angle*mix(120.,144.,outer)/6.2831853;
      float major=1.-step(.5,abs(mod(floor(phase+.5)+3.,6.)-3.));
      float tick=abs(fract(phase+.5)-.5)*.16;
      float u=(r-track)*(1.-2.*outer);
      float aa=max(.002,length(fwidth(p.xz))*.58);
      float rule=min(abs(u),abs(u+.043)*1.6);
      float stroke=max(tick,.5*abs(u-.054-.036*major)-.036-.034*major);
      float ink=1.-smoothstep(.003,.01+aa,min(rule,stroke));
      float catchLight=pow(abs(cos(a*2.-t*.19)),12.);
      vec3 alloy=mix(vec3(1.,.51,.14),vec3(.19,.81,1.),outer);
      gl_FragColor=vec4(alloy*(.73+.94*catchLight),ink*min(.86,.012/aa));`);k.side=Me,N(c,k,new Ls(3.07,3.77,128),0,.123,0).rotation.x=-Y/2;const _=K(`
      vec2 q=vec2(abs(v.x-.5)*3.6,7.8-5.2*v.y);
      float r=length(q);
      float line=abs(r-4.19);
      float arc=(exp(-line*43.)+.36*exp(-abs(r-4.31)*61.))*(1.-smoothstep(1.1,1.8,q.x));
      float etch=abs(fract(bearingAngle(q.yx)*31.+.5)-.5);
      arc+=.38*exp(-etch*13.)*smoothstep(4.32,4.36,r)*(1.-smoothstep(4.4,4.51,r))*(1.-q.x*.56);
      float shaft=exp(-q.x*28.)*smoothstep(2.6,3.2,q.y)*(1.-smoothstep(5.5,6.6,q.y));
      float arrow=abs(q.y+1.76*q.x-7.18);
      float head=exp(-arrow*10.)*smoothstep(5.85,6.48,q.y);
      head+=.64*exp(-abs(q.y+1.76*q.x-6.64)*13.)*smoothstep(5.91,6.2,q.y);
      vec3 tint=abs(p.x)>abs(p.z)
        ? (p.x>0.?vec3(1.,.51,.13):vec3(1.,.76,.36))
        : (p.z>0.?vec3(1.,.93,.74):vec3(.32,.85,1.));
      float pulse=.68+.13*sin(r*2.-t*.72);
      float pip=length(vec2(q.x,q.y-7.52));
      float bead=exp(-pip*13.)+exp(-abs(pip-.113)*77.);
      float glint=.81+.19*cos(t*.85+dot(p.xz,vec2(.21,.42)));
      vec3 enamel=mix(vec3(.31,.77,1.),tint,smoothstep(.18,.9,H));
      gl_FragColor=vec4(enamel,pulse*(arc+.58*shaft+1.4*head)+bead*glint);`);_.side=Me;for(let M=0;M<16;M++){const D=ie(c,0,.124,0,M*Y/8),R=M%4?M%2?2.54:3.74:6.9;N(D,x,new $i(.29,R,4),0,0,R/2+.88).scale.set(1,1,.038),D.children[0].rotation.x=Y/2,M%4===0&&(N(D,_,new W(3.6,5.2),0,.031,5.2).rotation.x=-Y/2)}}(i||o)&&(_r(ie(c,0,0,o?24.5:0,o?Y:0)),fs("threshold","Wake Threshold","The last step.",o?0:De(11.5),o?15.2:11.5,new Fe(0,3.85,o?24.5:0),16775390));for(const k of Fa){const _=ie(c,0,0,0,k),M=o?8:i?12:-2,D=o?k===0?13.5:26:46.5,R=Math.ceil((D-M)/.94),$=(D-M)/R,F=o?4.65:3.96;for(let G=0;G<R;G++){const H=M+(G+.5)*$,I=o?0:De(H),E=ie(_,I,0,H),J=o?0:(De(H+$/2)-De(H-$/2))/$;E.matrix.makeShear(0,0,0,0,J,0).setPosition(I,0,H),E.matrixAutoUpdate=!1,ee(E,L,F,.38,$-.017,0,o?-.076:-.07,0);for(const ae of ge){const se=ae*(F/2-.23);ee(E,x,.036,.023,$,se,.12,0),G%4===0&&(me(E,Se,.075,se,.139,0).scale.y=.29),s()<.38&&(ee(E,Z,.46+s(),.43,.88,ae*(F/2+.7+s()),-.24,0).rotation.z=s()-.5)}}}[["Sound","Rain on tin","The dent in the lid makes the high note."],["Touch","Cold coin","The ridges stay in my thumb."],["Sight","Wet cuff","One sleeve across the steam. Just enough to shave."],["Sound","Loose chain","The little beads tap the shade."]].slice(0,o?4:3).forEach(([k,_,M],D)=>{const R=35-D*10,$=o?new Fe(4.5,1.8,-9).applyAxisAngle(new Fe(0,1,0),D*Y/2):new Fe(De(R)+(D%2?-2:2),1.64,R);g.push({id:"echo-"+D,tag:k,title:_,whisper:M,position:$,radius:o?4.85:2.55});const F=ie(l);F.position.copy($),me(F,Ct,.18,0,0,0),me(F,Se,.05,0,0,0);for(const G of ge)de(F,x,.28+G*.038,.009).rotation.x=G*.69;xt(F),h.push(G=>{F.rotation.y=G*.66+D,F.position.y=$.y+.09*X(G+D)})});function Ir(){const k=K(`
      float r=length(p.xy)-1.;
      float a=bearingAngle(p.xy)/6.2831853;
      float pixel=max(.0004,fwidth(r));
      float rule=1.-smoothstep(.00025,.00072+pixel*.82,abs(r));
      float bevel=1.-smoothstep(.00012,.00049+pixel*.69,abs(r-.005));
      float major=abs(fract(a*24.+.5)-.5);
      float minor=abs(fract(a*192.+.5)-.5);
      float fine=(1.-smoothstep(.025,.073+pixel*9.,minor))*smoothstep(-.018,-.015,r);
      float longTick=(1.-smoothstep(.005,.014+pixel,major))*smoothstep(-.038,-.034,r);
      float scale=max(fine*.68,longTick)*(1.-smoothstep(-.004,0.,r));
      float dotRadius=length(vec2(major*.262,r-.017));
      float bead=exp(-dotRadius*122.)+.62*(1.-smoothstep(.002,.003+pixel,abs(dotRadius-.007)));
      float reflection=.5+.5*cos(a*18.84956+t*.073);
      vec3 gold=mix(vec3(.44,.67,1.),vec3(1.,.55,.16),H);
      vec3 pearl=vec3(.85,.92,1.);
      vec3 c=mix(gold,pearl,reflection*reflection);
      float lighting=rule+.3*bevel+.67*scale+.73*bead+.13*exp(-abs(r)*85.);
      gl_FragColor=vec4(c*(1.12+.34*reflection),lighting*exp(-dist*.012)*.65);`);k.forceSinglePass=!0;const _=ie(l,0,20,o?-12:-1);for(let M=0;M<3;M++){const D=N(_,k,new Ls(.952,1.04,256));D.scale.setScalar(14+5.25*M),h.push(R=>{const $=.12+.19*M+.05*X(.043*R+2.3*M),F=(M-1)*.52+.19*X(.037*R+M);D.rotation.set(-Y/2-$,F,(M===1?-.024:.019)*R+M,"YXZ")})}}function Cr(){const k=new O,_=Z.clone();_.color.setHex(5266037),_.emissive.setHex(1383212),_.flatShading=!0;function M(H,I,E,J,ae,se,ye,fe=0){const ve=new te(ae,J,E-I,6).rotateY(Y/6),ne=ve.attributes.position;for(let he=0;he<ne.count;he++){const Vt=ne.getX(he),Vs=ne.getZ(he),js=ne.getY(he)>0?ye:se;ne.setY(he,ne.getY(he)+js*(Vt+.31*Vs))}ve.computeVertexNormals(),N(k,H,ve,fe,(E+I)/2,0)}M(_,0,1.94,.39,1.02,-.84,.48),M(x,1.94,2.1,1.04,1.04,.48,.48),M(Se,2.1,2.129,1.01,1.01,.48,.48),M(x,2.28,2.37,1.01,1.01,.48,.48,.054),M(_,2.37,7.85,.99,.65,.48,-1.53,.054),M(x,7.85,7.94,.67,.67,-1.53,-1.53,.054),ee(k,x,.074,4.11,.048,.054,4.59,.744).rotation.x=-.054,de(k,Se,.164,.012,.054,4.33,.779).rotation.x=-.054;const D=[],R=[],$=new rs;for(const H of Fa)for(const I of ge)for(let E=0;E<(o?4:9);E++){const J=o?11.8+E*6.6:-10+E*7.75,ae=i&&Qt(J-16)<6?11.2:8.1,se=I*(ae+s()*3.8)+(o?0:De(J)),ye=new Fe(se,0,J).applyAxisAngle(new Fe(0,1,0),H),fe=.73+.67*s(),ve=.56+s()*.81;for(let ne=0;ne<3;ne++){const he=ne===0?1:ne===1?.44:.21,Vt=ne===0?0:1.55+ne*.69;$.position.copy(ye),$.position.x+=I*Ue(H)*Vt,$.position.z-=I*X(H)*Vt,$.position.y=1.19+s()*1.46+ne*1.14,$.rotation.set((s()-.5)*.24,H+(I<0?1:-1)*(.76+s()),(s()-.5)*.34,"YXZ"),$.scale.set(fe*he,ve*he,fe*he),$.updateMatrix(),D.push($.matrix.clone())}for(let ne=0;ne<4;ne++){const he=.082+s()*.26;$.position.copy(ye),$.position.x-=I*Ue(H)*(2.1+s()*2.2),$.position.z+=I*X(H)*(2.1+s()*2.2),$.position.y=.66+s()*6.4,$.position.z+=(s()-.5)*5.5,$.rotation.set(s()-.5,s()*yt,s()-.5),$.scale.set(he,he*(1.22+s()*1.68),he*.74),$.updateMatrix(),R.push($.matrix.clone())}}mr({root:l,ticks:h},k,D.length,(H,I,E)=>{H.matrixAutoUpdate=!1,H.matrix.copy(D[I]).elements[13]+=.23*X(.34*E+I*2.39996)});const F=K(`
      vec3 fc=cross(dFdx(p),dFdy(p));
      vec3 facet=dot(fc,fc)>1e-12?normalize(fc):vec3(0.,1.,0.);
      vec3 eye=(cameraPosition-p)/max(.00001,length(cameraPosition-p));
      vec3 ray=reflect(-eye,facet);
      float fresnel=pow(1.-clamp(abs(dot(facet,eye)),0.,1.),2.);
      float edge=min(min(v.x,v.y),1.-v.x-v.y);
      float lead=1.-smoothstep(.004,.012+fwidth(edge)*.65,edge);
      float flash=pow(max(0.,dot(ray,normalize(vec3(-.25,.48,-1.)))),28.);
      vec3 gold=mix(vec3(.56,.71,1.),vec3(1.,.58,.2),H);
      vec3 c=mix(vec3(.12,.29,.63),gold,smoothstep(.03,.89,ray.y));
      c+=.18*vec3(sin(ray.x*9.),cos(ray.x*6.),sin(ray.y*11.))+.18;
      c+=vec3(.65,.94,1.)*(lead*.41+fresnel*.39)+gold*flash*1.84;
      gl_FragColor=vec4(c,(.16+.31*lead+.31*fresnel+.33*flash)*exp(-dist*.024));`,`float phase=float(gl_InstanceID)*2.39996;
       float turn=t*.19+phase;
       p.xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p.xz;
       p=(instanceMatrix*vec4(p,1.)).xyz;
       p.y+=.26*sin(t*.4+phase);`,"alpha");F.forceSinglePass=!0;const G=new ce(ur(),F,R.length);R.forEach((H,I)=>G.setMatrixAt(I,H)),G.frustumCulled=!1,l.add(G),Ir()}const jo=K(`float stripe=n(vec2(v.x*41.+v.y*.61,t*.24));
    gl_FragColor=vec4(.25,.74,1.,sin(v.x*3.14159)*sin(v.y*3.14159)*stripe*.32*exp(-dist*.029));`),Tr={...p0,root:l,world:c,walkBounds:Uo,stairs:i,rand:s,ticks:h,shader:K,stone:L,brass:x,oak:C,tile:q,gold:Se,basalt:Z},Ar=w?.build(Tr);if(d)Cr();else if(!S)for(const k of Fa)for(let _=0;_<(o?3:10);_++)for(const M of ge){const D=o?11+_*7:_*6-7,R=M*(r?8:9.6),$=ie(c,0,0,0,k);if(n){const F=ie($,R,0,D+1.6);F.rotation.z=M*.52*X(_*7+M);const G=5+s()*12;N(F,Z,new te(.96,1.34,3,5),0,.41,0),N(F,L,new te(.38,1,G,5),0,G/2+2.57,0),N(F,Ce,new te(1,1,.085,5),0,2.54,0),Ve(F,Ce,.037,[0,2.54,1],[.22,3.8,.85],[-.12,4.4,.91],[0,G+2.57,.38])}else if(r){ms($,R,D,8,.97);for(const F of ge)ms($,R+.72*F,D+.58,7.7,.32);for(const[F,G,H]of[[L,.51,0],[x,.112,.44],[Ce,.043,.6]]){const I=D+H;Ve($,F,G,[R,7.1,I],[R*.86,11.8,I],[R*.51,15.1,I],[0,17.92,I])}N($,Ce,new te(.044,.045,7.3,6),R-M*.98,3.8,D),N($,jo,new W(6,23),M*4,8,D+1).rotation.z=M*.48}}if(r||n){const k=ie(l,0,r?5.8:10,o?-40:-18);if(r){for(let _=0;_<16;_++){const M=ie(k);M.rotation.z=_*yt/16,de(M,x,3.87,.11,0,4.49,0).scale.x=.39,de(M,Ce,3.66,.034,0,4.49,0).scale.x=.39,N(M,Ct,new Xe(3.66,32),0,4.49,0).scale.x=.39}for(const _ of[1.73,7.7,8.52])de(k,Ce,_,.061);xt(k),h.push(_=>{k.rotation.z=_*.021})}else{N(k,Re,new at(8.74,56,36)),Re.fog=!1,de(k,Ce,8.89,.083);for(let _=0;_<4;_++){const M=ie(k),D=11+_*2.15;for(let R=0;R<8;R++){const $=R*Y/4;for(const[F,G,H]of[[Z,.38,0],[x,.103,.42],[Ce,.034,.59]])de(M,F,D-H,G,0,0,0,.68).rotation.z=$;for(let F=0;F<8;F++){const G=$+.086*F;N(M,x,new te(.053,.054,F?.64:1.54,5),(D+.54)*Ue(G),(D+.54)*X(G),0).rotation.z=G-Y/2}}xt(M),h.push(R=>M.rotation.set(.34+_*.29,.49*X(_*2.8+R*.05),R*(_%2?.054:-.043)+_))}}}d?Ra("stars"):S||(wr(l,3100,o?59:71,16,n?.88:.14,n?"vec3(1.9,.35,.08)":"vec3(.62,.67,.64)",!1).position.z=o?0:18),!o&&Ut.length&&Ra("dust");const Yo=[];c.traverse(k=>{(k instanceof Ie||k instanceof tn)&&Yo.push(k)});for(const k of Yo)l.attach(k);xt(c);let qa=!1,Xo=0;function Zo(k){const _=m.value=Q.clamp(k,0,1);Ar?.(_);const M=d?Math.max(0,.9-_):1-_;b?it.value.copy(b.haze):it.value.setHex(z).lerp(new lt(2374489),.78*M),P.color=it.value.getHex(),P.density=T*(1.45-.5*_),l.parent instanceof qt&&l.parent.fog instanceof Ro&&(l.parent.fog.color.copy(it.value),l.parent.fog.density=P.density),ft.emissive.setHex(8436970).lerp(new lt(16751926),_),ft.emissiveIntensity=.33+1.5*_;for(const D of p)D.color.copy(ft.emissive),D.intensity=4+_*13}function Ko(k,_,M){const D=Math.max(0,k-Xo);Xo=k,f.value=M?Number(qa):Q.clamp(f.value+(qa?1:-1)*D*.76,0,1),Go.position.copy(_),M||(u.value+=D);for(const R of h)R(u.value)}function zr(){const k=new Set([L,Z,x,C,re,q,Ce,Se,Re,Ct,ft,$a,Ea,jo]);l.traverse(M=>{(M instanceof U||M instanceof Ie)&&(M.geometry.dispose(),k.add(M.material)),M instanceof ce&&M.dispose()});const _=new Set;for(const M of k)M instanceof mt&&(M.map&&_.add(M.map),M.bumpMap&&_.add(M.bumpMap),M.roughnessMap&&_.add(M.roughnessMap)),M.dispose();_.forEach(M=>M.dispose()),p.forEach(M=>M.dispose()),l.clear(),h.length=0,p.length=0,Ut.length=0}return Zo(.9),Ko(0,new Fe,!1),{root:l,landmarks:v,echoes:g,walkBounds:Uo,fogConfig:P,getFloorElevation:Vo,setMirrorPruned(k){qa=k},setWarmth:Zo,update:Ko,dispose:zr}}function wo(t,e,a,s,o=""){const i=`uniform float uTime, uWarmth;
    varying vec2 vUv;
    varying float vId;
    ${e}
  `;return new ke({uniforms:t,transparent:!0,depthWrite:!1,side:Ze,forceSinglePass:!0,vertexShader:`${i} ${o}
      void main(){
        vUv = uv;
        vId = float(gl_InstanceID);
        ${a}
      }`,fragmentShader:`${i}
      float hash(vec2 p){
        vec3 q = fract(p.xyx * vec3(.1031,.11369,.13787));
        q += dot(q, q.yzx + 19.19);
        return fract((q.x + q.y) * q.z);
      }
      void main(){
        float heat = smoothstep(.28,.90,uWarmth);
        vec3 metal = mix(vec3(.58,.86,1.22),vec3(1.42,.61,.105),heat);
        vec3 gem = mix(vec3(.07,.31,1.3),vec3(.018,.94,.46),heat);
        vec3 pearl = mix(vec3(.82,1.36,1.6),vec3(1.65,1.21,.64),heat);
        ${s}
        #include <colorspace_fragment>
      }`})}function ko(t,e,a,s){const o=new ce(e,a,s);return o.frustumCulled=!1,t.add(o),o}const fi=`
  vec3 channel(float index, float h, float crossFlow){
    float side = mod(index,2.)*2.-1.;
    float row = floor(index*.5);
    float phase = 2.4*index - .22*uTime;
    float angle = 8.6*h + phase + .34*sin(11.*h+phase);
    float width = .44+1.6*h+.32*sin(8.*h+phase);
    float radius = 1.7 + 3.8*h + width*crossFlow;
    float x = side*(13. + 2.*sin(index*4.) + radius*cos(angle));
    float y = .05 + h*(21.+4.*cos(index*5.));
    float z = -24. + 17.*row + 2.*side + radius*sin(angle);
    return vec3(x,y,z);
  }
`;function g0(t,e){const a=wo(e,"",`
    vec3 p = channel(vId,uv.y,uv.x*2.-1.);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
  `,`
    float h = vUv.y, x = vUv.x*2.-1.;
    float flow = h*33.-uTime*2.2+vId;
    float w = x+.1*sin(1.4*flow+4.*x)+.08*cos(12.*x-flow);
    float vein = exp(-abs(w)*9.) + .42*exp(-abs(w-.39)*22.);
    float lines = pow(.5+.5*cos(w*32.+flow*.3),4.);
    float thread = exp(-abs(w+.48)*19.);
    float grain = hash(floor(vec2(vUv.x*58.,flow*19.)));
    float fade = smoothstep(.0,.08,h)*(1.-smoothstep(.64,1.,h))*(1.-smoothstep(.50,1.,abs(x)));
    vec3 sand = mix(metal,gem,smoothstep(.22,.62,-x));
    vec3 col = sand*(.16+.62*lines+.55*vein) + gem*(1.7*thread+.27*smoothstep(.0,.7,-x));
    col += pearl*(vein*.45+step(.94,grain)*.76);
    gl_FragColor = vec4(col, fade*(.28+.47*grain));
  `,fi);a.blending=Mt,ko(t,new W(1,1,6,100),a,8);const s=wo(e,"varying float vGlow, vHue;",`
    float index = floor(vId/80.);
    float seed = fract(vId*.56984);
    float phase = vId*28.31;
    float h = fract(vId*.618034 + uTime*(.047+.043*seed));
    float lane = 2.*fract(vId*.75488)-1.;
    vec3 p = channel(index,h,lane+.37*sin(phase+h*17.));
    p.y += .24*sin(phase+uTime);
    vec4 view = modelViewMatrix*vec4(p,1.);
    float blink = .5+.5*sin(phase+uTime*(1.9+seed));
    vGlow = (.42+.96*blink)*smoothstep(.0,.09,h)*(1.-smoothstep(.74,1.,h));
    vHue = lane;
    view.xy += position.xy*(.14+.26*seed);
    gl_Position = projectionMatrix*view;
  `,`
    vec2 p = vUv*2.-1.;
    float d = dot(p,p);
    float glow = exp(-34.*d) + .18*exp(-4.6*d);
    vec3 col = vHue < -.37 ? gem*1.6 : mix(metal,pearl,.64);
    gl_FragColor = vec4(col,clamp(glow*vGlow,0.,1.));
  `,fi);s.blending=Mt,ko(t,new W,s,640)}function y0(){const t=Math.PI*1.24,e=new Pt;e.absarc(0,0,1,0,t,!1),e.absarc(0,0,.79,t,0,!0),e.closePath();const a=[new _t(e,{depth:.06,bevelSize:.018,bevelThickness:.018,bevelSegments:1,curveSegments:24}).translate(0,0,-.03),new ot(.786,.038,6,40,t).toNonIndexed(),new ot(1,.029,6,40,t).toNonIndexed(),new te(.085,.085,.27,10).rotateX(Math.PI/2).toNonIndexed(),new j(1.71,.05,.06).translate(.135,0,0).toNonIndexed()];for(let i=0;i<=16;i++){const r=i%4===0?.4:.19;a.push(new j(r,.033,.132).translate(.96-r/2,0,0).rotateZ(i*t/16).toNonIndexed())}const s=new Ee(1).scale(.21,1.18,.24).translate(0,-.25,0);a.push(s);for(const i of a){const r=new Float32Array(i.getAttribute("position").count);i===s&&r.fill(1),i.setAttribute("glass",new zs(r,1))}const o=Do(a);return a.forEach(i=>i.dispose()),o}function b0(t,e){const a=wo(e,`
    varying vec3 vNormal, vWorld, vLocal;
    varying float vGlass;
  `,`
    mat4 world = modelMatrix * instanceMatrix;
    vec4 p = world*vec4(position,1.);
    vWorld = p.xyz;
    vLocal = position;
    vNormal = normalize(mat3(world)*normal);
    vGlass = glass;
    gl_Position = projectionMatrix * viewMatrix * p;
  `,`
    vec3 n = normalize(vNormal);
    vec3 eye = normalize(cameraPosition-vWorld);
    vec3 ray = reflect(-eye,n);
    float rim = pow(1.-clamp(dot(n,eye),0.,1.),3.);
    float sun = pow(max(0.,dot(ray,normalize(vec3(.4,.8,.29)))),19.);
    float gleam = exp(-abs(ray.y-.16)*11.);
    float stain = hash(floor(vLocal.xy*27.+vId));
    vec3 brass = mix(metal,gem,.6*smoothstep(.71,.95,stain));
    vec3 col = brass*(.23+.46*max(ray.y,0.)+.63*gleam) + pearl*(2.*sun+.54*rim);
    if(vGlass>.5){
      // Refract the procedural horizon independently for the real and mirrored eye.
      vec3 bent = refract(-eye,n,.67);
      float band = exp(-abs(bent.y+.14)*8.);
      col = gem*(.52+.6*bent.x)+pearl*(band+.82*rim+.36*gleam+sun);
    }
    gl_FragColor = vec4(col,1.);
  `,"attribute float glass;");a.transparent=!1,a.depthWrite=!0,a.side=Me;const s=ko(t,y0(),a,36);s.instanceMatrix.setUsage(Eo);const o=new rs;return i=>{for(let r=0;r<s.count;r++){const n=Math.floor(r/9),d=r*2.39996,l=r%2?1:-1,c=10.1+4.3*Math.sin(d)+.62*Math.sin(i*.31+r);o.position.set(l*(13+5.4*Math.cos(d+.08*i)),c,-26+n*17+5*Math.sin(r*5)),o.rotation.set(d+.15*i,1.7*r+.21*i,r-.19*i),o.scale.setScalar(.68+.42*Math.cos(4*r)),o.updateMatrix(),s.setMatrixAt(r,o.matrix)}s.instanceMatrix.needsUpdate=!0}}function x0(){const t=new O,e={uTime:{value:0},uWarmth:{value:.9}};let a=null,s;function o(){for(const i of t.children)i instanceof ce&&(i.dispose(),i.geometry.dispose(),i.material.dispose());t.clear(),s=void 0,a=null}return{root:t,setMode(i){a!==i&&(o(),a=i,a==="chrono_sand_vortex"&&(g0(t,e),s=b0(t,e),s(e.uTime.value)))},setWarmth(i){e.uWarmth.value=Q.clamp(i,0,1)},update(i,r,n){!a||n||(e.uTime.value=i,s?.(i))},dispose:o}}function w0(t=14191){let e=t>>>0;return()=>(e=1664525*e+1013904223>>>0)/4294967296}function k0(){const t=new O;let e="none";const a=new O,s={value:0},o={value:.9},i=x0();let r=null;function n(){i.setMode(null),t.remove(i.root);const p=new Set;a.traverse(u=>{(u instanceof U||u instanceof Ie)&&(p.add(u.geometry),Array.isArray(u.material)?u.material.forEach(m=>p.add(m)):p.add(u.material)),u instanceof ce&&u.dispose()}),p.forEach(u=>u.dispose()),t.remove(a),a.clear(),a.rotation.set(0,0,0),a.scale.setScalar(1),a.position.set(0,0,0),r=null}function d(p,u,m,f=""){const v="uniform float uTime, uWarmth; varying vec2 vUv; "+p;return new ke({uniforms:{uTime:s,uWarmth:o},transparent:!0,depthWrite:!1,side:Ze,forceSinglePass:!0,blending:Mt,vertexShader:`${v} ${f} void main(){ vUv = uv; ${u} }`,fragmentShader:`${v} void main(){ ${m} }`})}function l(p,u,m){const f=new ce(p,u,m);return f.frustumCulled=!1,a.add(f),f}function c(p,u){const m=new rs;r=f=>{for(let v=0;v<p.count;v++)u(m,v,f),m.updateMatrix(),p.setMatrixAt(v,m.matrix);p.instanceMatrix.needsUpdate=!0}}function h(){const p=[[.04,.26],[.38,.58],[.73,.74],[1,.76],[.96,.53],[1.01,.39],[.92,.28],[.94,.16],[.79,.09],[.55,.02],[.78,-.09],[.82,-.24],[.73,-.32],[.69,-.46],[.64,-.98],[.43,-.49],[.29,-.52],[.16,-.4],[.04,-.27]],u=[],m=[],f=[];function v(S,P,z,T,L){const x=u.length/3;u.push(S,P,0),m.push(z,T),L&&f.push(x-L-1,x-L,x,x,x-1,x-L-1)}for(const S of[-1,1]){const P=[0,.35,.72,1,1.36];p.forEach(([z,T],L)=>P.forEach((x,C)=>v(S*z*x,T*x,L,x,L&&C?P.length:0))),[[0,-.45],[.036,-.09],[.058,.12],[.032,.24],[0,.28]].forEach(([z,T],L)=>{v(0,T,-1,0,0),v(S*z,T,-1,1,L?2:0)}),[[0,.2],[.06,.39],[.18,.51]].forEach(([z,T],L)=>{v(S*z,T,-1,0,0),v(S*(z+.013),T,-1,1,L?2:0)})}const g=new Be;g.setIndex(f),g.setAttribute("position",new ze(u,3)),g.setAttribute("uv",new ze(m,2));const y=d("varying vec3 vView; varying float phase, fade;",`
      phase = float(gl_InstanceID)*2.39996;
      float beat = phase + uTime*(10.2+3.1*sin(3.2*phase)) - 0.48*abs(position.x);
      float flap = 0.34 + 0.79*sin(beat) + 0.16*sin(2.0*beat+0.6);
      vec3 p = vec3(position.x*cos(flap),position.y,abs(position.x)*sin(flap));
      vec4 view = modelViewMatrix * instanceMatrix * vec4(p,1.0);
      vView = view.xyz;
      fade = smoothstep(1.7,3.0,length((modelViewMatrix * instanceMatrix[3]).xyz));
      gl_Position = projectionMatrix * view;
    `,`
      float warm = smoothstep(0.28,0.9,uWarmth), u = vUv.x, r = vUv.y;
      vec3 n = normalize(cross(dFdx(vView),dFdy(vView)));
      float angle = abs(dot(n,normalize(vView)));
      float film = 0.5+0.5*cos(8.0*angle+5.0*r+phase+0.36*u);
      vec3 blue = mix(vec3(0.09,0.28,1.35),vec3(0.64,0.15,1.38),warm);
      vec3 silk = mix(blue,vec3(0.08,1.32,1.45),film);
      vec3 gold = mix(vec3(0.88,1.39,1.86),vec3(1.96,0.98,0.21),warm);
      float edge = exp(-24.0*abs(r-1.0));
      float rib = u+0.37*sin(4.0*r+0.55*u);
      float vein = exp(-14.0*abs(fract(rib+0.5)-0.5));
      float eye = length(vec2((u-12.5)*0.12,r-0.64));
      float crescent = exp(-66.0*abs(eye-0.135));
      vec2 grain = vec2(u*3.0,r*21.0);
      float seed = fract(sin(dot(floor(grain),vec2(31.7,57.1)))*157.3);
      float spark = pow(0.5+0.5*cos(phase+seed*62.8+uTime*3.7),12.0);
      float dust = spark*exp(-21.0*pow(length(fract(grain)-0.5),2.0));
      vec3 light = silk*(0.39+0.35*film) + gold*(0.44*vein+0.85*crescent);
      if (r > 1.0) light = silk*0.16*exp(-9.0*(r-1.0));
      light += gold*(0.64*edge + 1.6*dust*(1.0-smoothstep(1.0,1.36,r)));
      if (u < 0.0) light = gold*(1.6-r);
      gl_FragColor = vec4(light,fade*(0.61+0.29*warm));
    `),b=w0(3172),w=Array.from({length:72},(S,P)=>({a:P*2.39996,radius:5.65+21.2*b(),speed:(b()<.5?-1:1)*(.55+.84*b()),y:2.3+8*b()**1.6,phase:b()*6.283,size:.34+.43*b()}));c(l(g,y,w.length),(S,P,z)=>{const T=w[P],L=T.phase+z*.67,x=T.a+(z*T.speed+.48*Math.sin(L))/T.radius,C=T.radius+1.15*Math.cos(L);S.position.set(Math.sin(x)*C,T.y+.53*Math.sin(1.6*L)+.17*Math.sin(3.8*L),Math.cos(x)*C),S.rotation.set(-.49+.36*Math.cos(L),x+.53*Math.sin(L),-T.speed*.78,"YXZ"),S.scale.setScalar(T.size)})}return{root:t,setMode(p){if(p!==e&&(n(),e=p,p!=="none")){if(p==="chrono_sand_vortex"){i.setWarmth(o.value),i.setMode(p),t.add(i.root);return}p==="prism_butterflies"&&(t.add(a),h())}},getMode(){return e},setWarmth(p){const u=Q.clamp(p,0,1);o.value=u,i.setWarmth(u)},update(p,u,m){if(e!=="none"){if(e==="chrono_sand_vortex"){i.update(p,u,m);return}m||(s.value=p,r?.(p,u))}},dispose(){n(),i.dispose(),e="none"}}}const S0=`
// 7 (Key 6): Shimmer Refraction — Annihilation-inspired living soap-bubble prism & breathing air.
vec3 shimmer(vec3 src, Surface s, vec3 halo) {
  float farField = smoothstep(3.0, 26.0, s.viewDist);
  vec2 flow = curl(s.field * 0.21 + vec2(uTime * 0.06, -uTime * 0.045));
  vec2 eddy = curl(s.field * 0.62 - vec2(uTime * 0.04, uTime * 0.055));
  vec2 breath = (flow * 0.78 + eddy * 0.38) * (2.2 + 6.4 * farField + 2.8 * periphery) * strength;
  vec2 uv = vUv + px * breath;

  // Multi-band liquid soap-film dispersion curving smoothly through the frame
  vec2 disp = px * vec2(-flow.y, flow.x) * (3.2 + 5.8 * periphery + 3.8 * s.rim) * strength;
  vec3 prism = vec3(
    scene(uv + disp * 1.25).r,
    scene(uv + disp * 0.15).g,
    scene(uv - disp * 1.25).b
  );

  // Soft 3-tap liquid lens bloom echo in outer periphery (no hard doubled silhouettes!)
  vec2 centered = vUv - 0.5;
  float r = length(centered);
  vec2 radial = centered / max(r, 1e-4);
  vec2 tang = vec2(-radial.y, radial.x);
  float swell = (0.012 + 0.008 * sin(uTime * 0.52 + r * 5.0)) * smoothstep(0.18, 0.72, r) * strength;
  vec3 echoA = scene(uv - radial * swell + tang * swell * 0.65);
  vec3 echoB = scene(uv - radial * swell * 1.65 - tang * swell * 0.55);
  vec3 softEcho = (echoA * vec3(1.12, 0.86, 1.08) + echoB * vec3(0.74, 1.06, 1.18)) * 0.5;

  // Breathing biological soap-film iridescence over mist, highlights & depth transitions
  float wave = fbm(s.field * 0.28 + flow * 0.9 + vec2(0.0, uTime * 0.07));
  float filmPhase = s.vapor * 1.45 + wave * 1.35 + r * 1.2 + uTime * 0.10;
  vec3 soap = nacre(filmPhase) * mix(vec3(0.78, 1.12, 1.24), vec3(1.18, 0.94, 1.12), uWarmth);
  float caustic = pow(smoothstep(0.28, 0.94, wave), 2.0) * (0.32 + 0.68 * farField);
  float rimBloom = smoothstep(0.08, 0.85, s.rim) * 0.42 + smoothstep(0.16, 0.85, luma(halo)) * 0.55;

  vec3 col = mix(prism, max(prism, softEcho * 0.92), smoothstep(0.22, 0.70, r) * 0.42 * strength);
  col = mix(col, col * (0.78 + 0.52 * soap), 0.34 * farField + 0.24 * periphery);
  col += soap * (rimBloom * 0.34 + caustic * 0.24);
  return col;
}

// 9 (Key 8): Abyssal Stargate — 2001/Enter-the-Void gravitational lensing, silky aurora mandala & spectral ribbons.
vec3 stargate(vec3 src, Surface s, vec3 halo) {
  vec2 centered = vUv - 0.5;
  float r = length(centered);
  vec2 dir = centered / max(r, 1e-4);

  // Smooth relativistic gravitational lens warping distant horizons & starlight around optical center
  float farMask = smoothstep(4.5, 32.0, s.viewDist);
  float lensPull = (0.024 * farMask + 0.014 * periphery) * sin(r * 3.14159) * strength;
  vec2 swirl = vec2(-dir.y, dir.x) * (0.018 * farMask * smoothstep(0.10, 0.68, r) * sin(uTime * 0.30 + s.vapor * 2.8)) * strength;
  vec2 warpedUv = vUv - dir * lensPull + swirl;

  // Radial Star-Gate chromatic streak dispersion on luminous points & distant monoliths
  vec2 specStep = dir * px * (2.6 + 6.4 * farMask + 4.2 * periphery) * strength;
  vec3 lensed = vec3(
    scene(warpedUv + specStep * 1.15).r,
    scene(warpedUv).g,
    scene(warpedUv - specStep * 1.15).b
  );
  // Subtle outward radial star-gate streak glow for bright stars, koi & mirror highlights
  vec3 streak = (scene(warpedUv - specStep * 2.4) + scene(warpedUv - specStep * 4.8)) * 0.5;
  float streakGate = smoothstep(0.32, 1.25, luma(streak)) * (0.28 + 0.42 * periphery);

  // Silky volumetric aurora-mandala interference curtains in deep space (zero harsh wire lines!)
  float logR = log(max(r, 0.05));
  float ang = atan(centered.y, r < 1e-5 ? 1e-5 : centered.x);
  float waveA = sin(logR * 10.5 - uTime * 0.72 + 1.4 * sin(ang * 4.0 + uTime * 0.24) + 3.6 * s.vapor);
  float waveB = cos(logR * 6.2 - uTime * 0.45 - 1.1 * sin(ang * 3.0 - uTime * 0.19) + 2.4 * s.vapor);
  float curtain = pow(max(0.0, waveA * 0.6 + waveB * 0.4), 3.0);
  float mistGate = smoothstep(7.0, 38.0, s.viewDist) * smoothstep(0.14, 0.62, r);

  vec3 spectral = nacre(logR * 0.42 - uTime * 0.08 + s.vapor * 0.6 + (1.0 - uWarmth) * 0.28);
  vec3 jewel = mix(vec3(0.34, 0.12, 0.78), vec3(0.10, 0.56, 0.88), 1.0 - uWarmth);
  vec3 col = lensed * mix(vec3(0.88, 0.84, 1.06), vec3(1.04, 0.92, 0.88), uWarmth * 0.45);
  col += streak * spectral * streakGate * 0.48;
  col += mix(jewel, spectral, 0.62) * curtain * mistGate * (0.42 + 0.32 * periphery);
  col += mix(jewel, spectral, 0.5) * smoothstep(0.22, 1.15, luma(halo)) * 0.28;
  return col;
}

// 10 (Key 9): Melting Solarium — Joshua Light Show liquid mineral-oil projection & sunlit heat mirage.
vec3 solarium(vec3 src, Surface s, vec3 halo) {
  float farField = smoothstep(4.0, 30.0, s.viewDist);
  vec2 p = s.field * 0.16 + vec2(uTime * 0.042, -uTime * 0.058);
  vec2 c1 = curl(p);
  vec2 c2 = curl(p * 2.35 + c1 * 1.45 - vec2(0.0, uTime * 0.075));
  vec2 oilFlow = (c1 * 0.68 + c2 * 0.44) * (1.6 + 5.8 * farField + 2.6 * periphery) * strength;
  vec2 uv = vUv + px * oilFlow;

  vec3 warped = scene(uv);
  vec3 melted = mix(warped, scene(uv + px * c2 * 3.8 * strength), 0.38 * farField);
  float y = luma(melted);
  float oilBand = fbm(p * 1.45 + c1 * 1.15 + vec2(0.0, uTime * 0.05));

  vec3 orchid = vec3(0.32, 0.09, 0.52);
  vec3 vermilion = mix(vec3(0.22, 0.68, 0.88), vec3(1.26, 0.42, 0.16), uWarmth);
  vec3 sunburst = mix(vec3(0.72, 0.96, 1.05), vec3(1.32, 0.94, 0.36), uWarmth);
  vec3 turquoise = vec3(0.18, 0.86, 0.82);

  vec3 oilColor = mix(orchid, vermilion, smoothstep(0.14, 0.58, oilBand));
  oilColor = mix(oilColor, turquoise, smoothstep(0.56, 0.86, oilBand) * (0.42 + 0.38 * farField));
  vec3 glazed = mix(melted, (0.28 + 0.95 * y) * mix(oilColor, sunburst, smoothstep(0.28, 0.95, y)), 0.54 + 0.22 * farField);

  float meniscus = exp(-28.0 * abs(fract(oilBand * 3.2 - uTime * 0.09) - 0.5)) * (0.24 + 0.52 * farField);
  vec3 col = glazed + sunburst * (meniscus * 0.34 + s.rim * 0.24 + smoothstep(0.20, 1.1, luma(halo)) * 0.26);
  return col;
}

// 11 (Key - / 10): Bioluminescent Sumi-e — wet Japanese ink-wash on mulberry paper + deep-sea glowing spores & edge fire.
vec3 sumie(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  vec2 inkFlow = curl(s.field * 0.36 + vec2(uTime * 0.025, -uTime * 0.032));
  vec3 bleed = (src * 2.0 + scene(vUv + px * inkFlow * 3.6) + scene(vUv - px * inkFlow * 2.8)) * 0.25;
  float y = luma(bleed);

  // Hand-laid mulberry washi paper fibers + wet sumi ink pooling in crevices
  float fiber = vnoise(vUv * uResolution * vec2(0.42, 0.14) + s.field * 0.7) * 0.6 +
                vnoise(vUv * uResolution * vec2(0.12, 0.38)) * 0.4;
  float washTone = smoothstep(0.03, 0.62, y / (0.32 + y));
  vec3 sumiInk = vec3(0.015, 0.022, 0.048);
  vec3 indigoWash = vec3(0.06, 0.11, 0.19);
  vec3 vellum = mix(vec3(0.76, 0.84, 0.90), vec3(0.92, 0.87, 0.78), uWarmth * 0.75) * (0.88 + 0.22 * fiber);

  vec3 paper = mix(sumiInk, indigoWash, smoothstep(0.05, 0.36, washTone));
  paper = mix(paper, vellum, smoothstep(0.34, 0.86, washTone));
  // Subtle dark ink contour edge around solid architecture
  float inkContour = smoothstep(0.14, 0.55, s.rim) * s.solid * 0.55;
  paper *= (1.0 - inkContour * 0.55);

  // Bioluminescent coral-teal edge fire & delicate water/stone plankton stipple (never smearing across the sky or eclipse!)
  vec3 bioTeal = vec3(0.14, 1.18, 1.04);
  vec3 bioCoral = mix(vec3(1.24, 0.44, 0.68), vec3(0.46, 0.84, 1.28), cold);
  float wave = 0.5 + 0.5 * sin(s.worldPos.y * 1.9 - uTime * 0.95 + s.vapor * 5.2);
  vec3 bioHue = mix(bioTeal, bioCoral, wave * 0.65);

  float rimGlow = smoothstep(0.14, 0.78, s.rim) * s.solid * (0.40 + 0.60 * smoothstep(2.0, 26.0, s.viewDist));
  float isWater = (abs(s.worldPos.y) < 0.05) ? 1.0 : 0.0;
  // Crisp bioluminescent plankton wave glints on water & fine rising mist pinpoints (zero streaks on eclipse!)
  vec2 cell = floor(s.worldPos.xz * 2.4 + vec2(0.0, uTime * 0.35));
  vec2 local = fract(s.worldPos.xz * 2.4 + vec2(0.0, uTime * 0.35)) - 0.5;
  float h = hash21(cell);
  float twinkle = 0.5 + 0.5 * sin(uTime * (2.2 + 3.0 * h) + h * 19.3);
  float plankton = exp(-dot(local, local) * 34.0) * step(0.68, h) * twinkle * isWater * (1.0 - smoothstep(18.0, 44.0, s.viewDist));
  float waterRim = pow(smoothstep(0.55, 0.95, vnoise(s.worldPos.xz * 1.1 + vec2(uTime * 0.14, -uTime * 0.18))), 2.6) * isWater * 0.42;

  vec3 col = mix(paper, bleed * vec3(0.84, 0.96, 1.05), 0.24 * smoothstep(0.45, 1.4, y));
  col += bioHue * (rimGlow * 0.68 + plankton * 1.35 + waterRim * 0.55);
  col += mix(bioTeal, bioCoral, 0.45) * smoothstep(0.18, 1.1, luma(halo)) * 0.34;
  return col;
}

// 13 (12 · Aerochrome Kirlian): Kodak Aerochrome crimson-rose infrared film + Kirlian electric silhouette coronas.
vec3 aerochrome(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float y = luma(src);
  float sat = max(src.r, max(src.g, src.b)) - min(src.r, min(src.g, src.b));
  float tone = y / (0.34 + y);

  // Aerochrome infrared film response: obsidian-plum shadows -> crimson/rose midtones -> ivory-gold highs
  vec3 shadowObs = vec3(0.022, 0.010, 0.048);
  vec3 aeroCrimson = mix(vec3(0.96, 0.14, 0.34), vec3(0.32, 0.24, 0.86), cold);
  vec3 aeroRose = mix(vec3(1.18, 0.44, 0.56), vec3(0.56, 0.66, 1.12), cold);
  vec3 aeroGold = mix(vec3(1.24, 0.96, 0.62), vec3(0.84, 0.96, 1.24), cold);

  vec3 film = mix(shadowObs, aeroCrimson, smoothstep(0.04, 0.38, tone));
  film = mix(film, aeroRose, smoothstep(0.32, 0.68, tone + sat * 0.35));
  film = mix(film, aeroGold, smoothstep(0.64, 0.96, tone));
  vec3 base = mix(film, src * vec3(1.15, 0.68, 0.84), 0.18);

  // High-frequency Kirlian corona tendrils radiating softly off 3D architectural edges & koi silhouettes
  vec2 coronaFlow = curl(s.field * 0.72 + vec2(0.0, -uTime * 0.28));
  float discharge = fbm(s.field * 1.4 + coronaFlow * 1.35 + vec2(uTime * 0.18, -uTime * 0.24));
  float coronaEdge = smoothstep(0.10, 0.78, s.rim) * (0.45 + 0.95 * pow(max(discharge, 0.0), 1.7));
  float strand = discharge * 5.2 + dot(coronaFlow, vec2(0.42, -0.27));
  float sparks = thread(strand - uTime * 0.43, 0.09) + 0.56 * thread(strand * 2.17 + uTime * 0.76, 0.065);
  coronaEdge *= 1.0 + 0.18 * sparks;
  vec3 kirlianCyan = mix(vec3(0.28, 1.15, 1.28), vec3(0.45, 0.88, 1.38), cold);
  vec3 kirlianGold = mix(vec3(1.36, 0.78, 0.24), vec3(0.86, 0.62, 1.32), cold);
  vec3 coronaCol = mix(kirlianCyan, kirlianGold, 0.5 + 0.5 * sin(s.worldPos.y * 2.2 + uTime * 1.4 + s.vapor * 4.0));

  vec3 col = base + coronaCol * coronaEdge * (0.72 + 0.28 * s.solid);
  // The shared HDR halo supplies the broad red scatter. A smaller diffusion
  // kernel softens the transition nearest a bright mirror or a pin of fire.
  float inner = 0.0;
  for (int i = 0; i < 6; i++) {
    float tap = luma(scene(vUv + disk[i] * px * (0.0045 * uResolution.y)));
    inner += smoothstep(0.52, 1.55, tap);
  }
  float scatter = luma(halo);
  vec3 emulsion = mix(vec3(1.22, 0.27, 0.18), vec3(0.82, 0.38, 1.12), cold);
  col += emulsion * (0.38 * scatter / (0.45 + scatter) + 0.034 * inner);
  col += mix(aeroRose, kirlianCyan, 0.4) * smoothstep(0.16, 1.05, scatter) * 0.34;

  // Protect unlit sky inside the eclipse, including the shared bloom added
  // after this filter. Keep dark solid silhouettes eligible for edge light.
  float diskMask = (1.0 - s.solid) * (1.0 - smoothstep(0.009, 0.042, y));
  vec3 tint = mix(vec3(1.05, 0.97, 0.89), vec3(0.70, 0.91, 1.11), 1.0 - smoothstep(0.18, 0.88, uWarmth));
  tint += vec3(0.08, 0.01, -0.04) * cos(1.92 * uBiomeMood);
  return mix(col, src - halo * tint * (0.085 + 0.095 * strength + 0.04 * uApproach), diskMask);
}
`,M0=`
// Use the original exposure, before strokes or dye, to reserve the unlit sky.
// Offset the shared post-pass bloom here so corona taps don't stipple the disk.
vec3 artisanSky(vec3 col, vec3 src, Surface s, vec3 halo) {
  float mask = 1.0 - smoothstep(0.009, 0.042, luma(src));
  // Match the eclipse_ruins sky in dreamWalkModels. Additive motes write
  // light but no depth, so luminance alone leaves pinholes in the reserve.
  if (uBiomeMood == 0.0) {
    vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
    float r = length(ray - normalize(vec3(0.18, 0.345, -1.0)));
    float diskMask = 1.0 - smoothstep(0.099, 0.102, r);
    mask = max(mask, diskMask);
    src = mix(src, min(src, vec3(0.008, 0.004, 0.010)), diskMask);
  }
  vec3 tint = mix(vec3(1.05, 0.97, 0.89), vec3(0.70, 0.91, 1.11), 1.0 - smoothstep(0.18, 0.88, uWarmth));
  tint += vec3(0.08, 0.01, -0.04) * cos(1.92 * uBiomeMood);
  vec3 reserve = src - halo * tint * (0.085 + 0.095 * strength + 0.04 * uApproach);
  return mix(col, reserve, mask * (1.0 - s.solid));
}

// 18 (17 · Copperplate Etching): 17th-century Hevelius celestial atlas & Piranesi burin cross-hatching on antique vellum.
vec3 copperplateEtching(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float y = luma(src);
  float tone = clamp(y / (0.34 + y), 0.0, 1.0);

  // Subtle laid-parchment cotton grain (warm antique ivory -> icy cyanotype vellum at low Warmth H%)
  float fiber = vnoise(vUv * uResolution * vec2(0.45, 0.12)) * 0.55 +
                vnoise(vUv * uResolution * 0.22 + s.field * 0.5) * 0.45;
  vec3 vellum = mix(vec3(0.95, 0.89, 0.76), vec3(0.80, 0.88, 0.94), cold) * (0.90 + 0.16 * fiber);
  vec3 sepiaInk = mix(vec3(0.11, 0.075, 0.055), vec3(0.045, 0.088, 0.165), cold);
  vec3 goldLeaf = mix(vec3(1.18, 0.84, 0.32), vec3(0.56, 0.92, 1.12), cold);

  // Progressive 4-layer copperplate burin cross-hatching modulated gently by 3D curl flow so lines follow organic contours
  float distanceWash = smoothstep(28.0, 58.0, s.viewDist);
  vec2 flow = curl(s.field * 0.32) * (1.4 - 1.1 * distanceWash);
  vec2 g = gl_FragCoord.xy * 0.52 + flow;
  float h1 = 0.5 + 0.5 * sin((g.x + g.y) * 1.55);          // +45 deg primary hatch
  float h2 = 0.5 + 0.5 * sin((g.x - g.y) * 1.55);          // -45 deg cross hatch
  float h3 = 0.5 + 0.5 * sin(g.y * 1.85 + sin(g.x * 0.08) * 1.4); // horizontal shadow engraving
  float h4 = 0.5 + 0.5 * sin(g.x * 2.10);                  // deep vertical shadow burin

  // Lift the fine cuts into a continuous ink wash before the primary diagonals.
  float ink = (1.0 - smoothstep(0.42, 0.76, tone)) * smoothstep(0.46, 0.88, h1) * 0.62;
  ink = max(ink, (1.0 - smoothstep(0.24, 0.54, tone)) * smoothstep(0.44, 0.86, h2) * 0.78);
  float fine = (1.0 - smoothstep(0.11, 0.34, tone)) * smoothstep(0.40, 0.84, h3) * 0.88;
  fine = max(fine, (1.0 - smoothstep(0.04, 0.18, tone)) * (0.55 + 0.45 * smoothstep(0.36, 0.82, h4)) * 0.95);
  ink = max(ink, fine * (1.0 - 0.54 * distanceWash));
  ink = mix(ink, 0.46 * (1.0 - tone), 0.48 * distanceWash);

  // Crisp engraved architectural keylines around columns, mirrors & shrines
  float lumEdge = abs(luma(scene(vUv + vec2(px.x * 1.5, 0.0))) - luma(scene(vUv - vec2(px.x * 1.5, 0.0)))) +
                  abs(luma(scene(vUv + vec2(0.0, px.y * 1.5))) - luma(scene(vUv - vec2(0.0, px.y * 1.5))));
  float contour = clamp(smoothstep(0.12, 0.52, s.rim) * s.solid * 0.95 + smoothstep(0.14, 0.44, lumEdge) * 0.56, 0.0, 1.0);
  ink = clamp(max(ink, contour), 0.0, 0.96);

  vec3 col = mix(vellum, sepiaInk, ink);
  // Subtle illuminated gilt wash on bright mirrors, lanterns, koi & eclipse corona
  float giltMask = smoothstep(0.54, 1.45, y) * 0.58 + smoothstep(0.18, 1.05, luma(halo)) * 0.34;
  col = mix(col, mix(col, goldLeaf * (0.65 + 0.55 * tone), 0.68), clamp(giltMask, 0.0, 0.85));

  return artisanSky(col, src, s, halo);
}

// 19 (18 · Turner Storm-Light): J.M.W. Turner incandescent romantic seascape glaze, painterly sky shafts & molten sea.
vec3 turnerStormlight(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float farMask = smoothstep(3.5, 30.0, s.viewDist);
  float isWater = (abs(s.worldPos.y) < 0.05) ? 1.0 : 0.0;

  // Sweeping diagonal romantic impasto brushstroke smear & wind-driven atmospheric haze
  vec2 wind = vec2(0.76, 0.42);
  vec2 eddy = curl(s.field * 0.22 + vec2(uTime * 0.04, -uTime * 0.025));
  vec2 brushStep = px * (wind * (2.6 + 6.8 * farMask) + eddy * (1.8 + 3.4 * farMask)) * strength;
  vec3 smear = (src * 2.0 + scene(vUv + brushStep) + scene(vUv - brushStep) + scene(vUv + brushStep * 2.0) * 0.6) / 4.6;
  float y = luma(smear);
  float tone = y / (0.36 + y);

  // Turner radiant light-shaft glaze: stormy indigo-slate shadows -> burnt sienna/rose clouds -> incandescent sulfur-gold sun
  vec3 stormSlate = mix(vec3(0.08, 0.11, 0.19), vec3(0.05, 0.11, 0.22), cold);
  vec3 burntSienna = mix(vec3(0.74, 0.29, 0.16), vec3(0.22, 0.44, 0.74), cold);
  vec3 roseCloud = mix(vec3(0.96, 0.56, 0.48), vec3(0.46, 0.68, 0.94), cold);
  vec3 sulfurSun = mix(vec3(1.36, 1.04, 0.52), vec3(0.76, 0.96, 1.18), cold);

  float cloudMist = fbm(s.field * 0.15 + eddy * 0.85 + vec2(uTime * 0.03, -uTime * 0.02));
  vec3 glaze = mix(stormSlate, burntSienna, smoothstep(0.08, 0.46, tone));
  glaze = mix(glaze, roseCloud, smoothstep(0.36, 0.74, tone + cloudMist * 0.24));
  glaze = mix(glaze, sulfurSun, smoothstep(0.68, 0.98, tone));

  // Smooth diagonal crepuscular light shafts streaming across distant mist (gentle painterly rays, zero zigzags)
  float shaftCoord = (vUv.x * 1.15 - vUv.y * 0.68) * 3.6 + cloudMist * 0.42 + uTime * 0.04;
  float shafts = pow(0.5 + 0.5 * sin(shaftCoord * 3.14159), 2.4) * (0.20 + 0.65 * farMask);
  float waterGold = pow(smoothstep(0.35, 0.92, vnoise(s.worldPos.xz * 0.9 + vec2(uTime * 0.12, -uTime * 0.09))), 2.2) * isWater;

  vec3 col = mix(smear, glaze, 0.56 + 0.24 * farMask);
  col += mix(roseCloud, sulfurSun, 0.65) * (shafts * 0.22 + waterGold * 0.44 + smoothstep(0.16, 1.05, luma(halo)) * 0.44);
  col += sulfurSun * smoothstep(0.16, 0.76, s.rim) * s.solid * 0.24;
  // Drag broken highlights across the water, turning the knife upright on masonry.
  vec2 stroke = mix(s.field.yx, s.field, isWater) * vec2(0.85, 6.4) + eddy * 0.55;
  float ridges = smoothstep(0.42, 0.82, vnoise(stroke));
  float glint = smoothstep(0.14, 0.85, luma(src) + 0.38 * s.rim + 0.26 * waterGold);
  col += sulfurSun * ridges * glint * s.solid * (0.18 - 0.12 * farMask);
  return artisanSky(col, src, s, halo);
}

// 20 (19 · Psychedelic Batik Silk). Sweeping wax stems, pools of dye and broken capillary veins.
vec3 batikSilk(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float y = max(0.0, luma(src));
  float light = y / (0.26 + y);
  vec3 indigo = mix(vec3(0.028, 0.016, 0.13), vec3(0.012, 0.028, 0.14), cold);
  vec3 peacock = mix(vec3(0.012, 0.58, 0.48), vec3(0.035, 0.24, 0.86), cold);
  vec3 orchid = mix(vec3(0.83, 0.025, 0.31), vec3(0.38, 0.12, 0.82), cold);
  vec3 saffron = mix(vec3(1.38, 0.53, 0.035), vec3(0.35, 0.83, 1.12), cold);
  vec3 silk = mix(vec3(1.32, 0.99, 0.53), vec3(0.90, 1.04, 1.24), cold);

  // Stretch the pattern over the sky dome. On stone and water the folds stay
  // pinned to the world, even as the eye moves through a curtain of silk.
  vec3 p = mix((s.worldPos - uCameraPos) * 0.18, s.worldPos, s.solid);
  vec2 loom = p.xz + p.y * vec2(0.72, -0.56);
  vec2 q = loom * vec2(0.54, 0.39);
  q += 0.48 * curl(q * 0.61 + p.xy * 0.09);
  q += 0.34 * sin(q.yx * 2.3 + sin(p.zy * 0.84));
  float pool = fbm(q * 1.38 + 0.21 * sin(p.xy));
  float stem = q.x * 0.36 + 0.32 * sin(q.y * 2.1 + pool * 4.2) + pool * 1.45;
  float bath = 0.5 - 0.5 * cos(stem * 3.14159);
  vec3 dye = mix(indigo, peacock, smoothstep(0.02, 0.41, bath));
  dye = mix(dye, orchid, smoothstep(0.36, 0.72, bath));
  dye = mix(dye, saffron, smoothstep(0.76, 1.0, bath));
  dye = mix(indigo, dye, smoothstep(0.0, 0.54, light));
  dye *= 0.24 + 1.22 * light + 0.28 * (pool - 0.5);

  // Tjanting outlines enclose each colour. Fine dye leaks fracture the
  // reserve, tapering to nothing as their spacing falls below a pixel.
  float outline = thread(stem * 2.0 + 0.10, 0.048);
  float bleed = thread(stem * 2.0 + 0.10, 0.19);
  float split = vnoise(q * 5.1 + 0.76 * curl(q * 2.7)) - 0.5;
  float vein = thread(split, 0.034) * smoothstep(0.32, 0.68, pool);
  float beads = thread(q.y * 5.2 + pool, 0.18) * thread(stem * 2.0 - 0.14, 0.034);
  dye *= 1.0 - 0.44 * bleed - 0.24 * vein;
  dye += silk * (0.26 + light) * (0.66 * outline + 0.42 * beads + 0.18 * vein);

  // A glancing highlight runs down the warp. Reflected light and passing
  // fish lift the short cross-threads independently of the dye pattern.
  vec3 eye = (uCameraPos - s.worldPos) / max(0.001, s.viewDist);
  float satin = 1.0 - smoothstep(0.0, 0.65, abs(dot(eye, vec3(0.82, 0.48, 0.30)) + 0.48 * (pool - 0.5)));
  float weave = thread(loom.x * 17.0 + q.y, 0.22) + 0.48 * thread(loom.y * 13.0 - q.x, 0.18);
  float sheen = smoothstep(0.12, 0.94, y + 0.40 * s.rim + 0.48 * luma(halo));
  dye += silk * sheen * (0.12 + 0.18 * satin + 0.20 * weave) * (0.32 + 0.68 * s.solid);
  dye += mix(saffron, silk, light) * smoothstep(0.60, 2.2, y) * 0.68;
  return artisanSky(dye, src, s, halo);
}

// 21 (20 · Velvet Thermal Aurora). Soft bands of radiant colour suspended in depth.
vec3 thermalAurora(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.20, 0.88, uWarmth);
  float y = max(0.0, luma(src));
  float glow = max(0.0, luma(halo));
  float radiance = y / (0.30 + y);
  float scatter = glow / (0.52 + glow);
  float rim = smoothstep(0.025, 0.82, s.rim);
  float depth = smoothstep(1.2, 45.0, s.viewDist);

  // Intersect a slowly billowing curtain with the reconstructed surfaces.
  // The dome carries a wider, quieter echo of the same colour currents.
  vec3 p = mix((s.worldPos - uCameraPos) * 0.22, s.worldPos, s.solid);
  float breath = sin(0.37 * uTime + 0.28 * p.y);
  vec2 flow = p.xz * 0.16 + p.y * vec2(-0.09, 0.045);
  float fold = fbm(flow + 0.32 * sin(p.yx * 0.43 + 0.34 * breath) + vec2(0.0, 0.036 * uTime));
  float wave = dot(p, vec3(0.22, 0.66, -0.32)) + 8.6 * fold + 0.72 * breath;
  float field = 0.54 * sin(wave + 2.4 * sin(0.55 * p.x + 0.42 * breath)) + 0.52 * (fold - 0.5);
  float heat = 0.88 * radiance + 0.18 * scatter + rim * (0.13 + 0.12 * s.solid);
  heat += 0.12 * (1.0 - depth) + field * (0.33 + 0.065 * s.solid);

  // Diffuse isotherms bend with the light in reflections and on curved rims.
  // Integrate away narrow crests at depth breaks instead of outlining pixels.
  float phase = heat * 18.0 + wave * 0.84 - 0.64 * uTime;
  float resolved = 1.0 - smoothstep(0.55, 2.8, fwidth(phase));
  float swell = 0.5 + 0.5 * cos(phase);
  float crest = swell * swell * resolved * (0.75 + 0.25 * s.solid);
  heat += 0.115 * crest;

  vec3 abyss = vec3(0.005, 0.004, 0.032);
  vec3 cobalt = mix(vec3(0.022, 0.056, 0.78), vec3(0.16, 0.024, 0.66), cold);
  vec3 rose = mix(vec3(0.92, 0.018, 0.32), vec3(0.035, 0.38, 1.02), cold);
  vec3 amber = mix(vec3(1.45, 0.42, 0.028), vec3(0.08, 0.94, 1.16), cold);
  vec3 gold = mix(vec3(1.18, 1.36, 0.19), vec3(0.92, 1.17, 1.42), cold);
  vec3 aura = mix(abyss, cobalt, smoothstep(0.01, 0.35, heat));
  aura = mix(aura, rose, smoothstep(0.30, 0.62, heat));
  aura = mix(aura, amber, smoothstep(0.58, 0.83, heat));
  aura = mix(aura, gold, smoothstep(0.80, 1.07, heat));
  aura *= 0.54 + 0.64 * radiance + 0.20 * crest;
  aura += mix(rose, gold, radiance) * (0.26 * scatter + 0.12 * rim);
  return artisanSky(aura, src, s, halo);
}

// Feather the painted corona outside the disk so the subsequent history
// taps don't carry its bright inner edge back into the sky reserve.
const vec3 eclipseAxis = normalize(vec3(0.18, 0.345, -1.0));
float coronaCoverage(vec3 ray, float solid) {
  if (uBiomeMood != 0.0) return 1.0;
  float radius = length(ray - eclipseAxis);
  return mix(smoothstep(0.103, 0.108, radius), 1.0, solid);
}

// 22 (21 · Chagall Velvet Gouache). Opaque strokes over a lapis ground.
vec3 chagallGouache(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  float farWash = smoothstep(2.0, 19.0, s.viewDist);
  float rim = smoothstep(0.04, 0.64, s.rim);
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  vec2 dome = ray.xy + ray.z * vec2(-0.57, 0.36);
  vec2 ground = mix(dome * 4.6, s.field * 0.32, s.solid);

  // Bend a flat brush around the moon. A second, narrower load of paint
  // catches along one side of each stroke, leaving the rag visible between.
  vec2 paper = vUv * uResolution;
  vec2 swirl = curl(ground * 0.76 + 0.38 * s.vapor);
  vec2 arc = ray.xy - eclipseAxis.xy;
  vec2 tangent = vec2(-arc.y, arc.x) / sqrt(0.012 + dot(arc, arc));
  vec2 brush = mix(tangent, vec2(0.77, 0.36), s.solid) + 0.64 * swirl;
  vec2 tooth = paper * 0.32;
  float rag = 0.64 * vnoise(tooth) + 0.36 * vnoise(tooth.yx * vec2(2.1, 0.92)) - 0.5;
  vec2 stroke = paper * vec2(0.045, 0.114) + 1.7 * brush + 0.22 * rag;
  float dab = smoothstep(0.27, 0.71, vnoise(stroke));
  float dry = smoothstep(0.41, 0.72, vnoise(stroke * vec2(1.3, 2.8) + swirl) + 0.34 * rag);

  // Pick up adjacent pigment along the stroke, stopping at sharp value breaks.
  vec2 reach = brush * px * (1.3 + 4.8 * farWash) * (0.65 + dab);
  vec3 loaded = 0.5 * (scene(vUv + reach) + scene(vUv - reach));
  float y = max(0.0, luma(src));
  float pickup = 1.0 - smoothstep(0.09, 0.52, abs(luma(loaded) - y) / (0.11 + y));
  vec3 paint = mix(src, loaded, pickup * (0.22 + 0.36 * farWash) * (1.0 - rim));
  float value = max(0.0, luma(paint));
  float tone = value / (0.34 + value);
  float cloud = fbm(ground + 0.48 * swirl);
  float body = tone + tone * (1.0 - tone) * (0.32 * (dab - 0.5) + 0.14 * (dry - 0.5) + 0.52 * (cloud - 0.5));

  vec3 lapis = mix(vec3(0.022, 0.040, 0.30), vec3(0.008, 0.066, 0.18), cold);
  vec3 plum = mix(vec3(0.22, 0.026, 0.16), vec3(0.094, 0.088, 0.21), cold);
  vec3 cobalt = mix(vec3(0.055, 0.20, 0.86), vec3(0.054, 0.32, 0.62), cold);
  vec3 rose = mix(vec3(0.91, 0.14, 0.26), vec3(0.42, 0.37, 0.74), cold);
  vec3 ochre = mix(vec3(1.26, 0.62, 0.096), vec3(0.48, 0.71, 0.92), cold);
  vec3 chalk = mix(vec3(1.64, 1.34, 0.77), vec3(1.05, 1.28, 1.52), cold);
  float blush = smoothstep(0.32, 0.84, cloud + 0.16 * (paint.r - paint.b) / (0.25 + value));
  vec3 col = mix(lapis, plum, blush) * (0.09 + 0.96 * smoothstep(0.0, 0.46, body));
  col = mix(col, mix(cobalt, rose, blush), smoothstep(0.27, 0.66, body));
  col = mix(col, ochre, smoothstep(0.56, 0.79, body));
  col = mix(col, chalk, smoothstep(0.73, 0.93, body));
  col *= 1.0 + 0.19 * rag + 0.085 * (dry - 0.5) - 0.27 * rim * (1.0 - tone);

  // Chalk dust gathers in the dark just beyond a bright edge.
  float dust = max(0.0, luma(halo) - 0.46 * y);
  float bloomDust = dust / (0.30 + dust);
  col += mix(cobalt, rose, bloomDust) * bloomDust * (0.31 + 0.18 * dry + 0.24 * rag);
  col += chalk * smoothstep(0.76, 2.6, y) * (0.32 + 0.16 * dab);
  col *= coronaCoverage(ray, s.solid);
  return artisanSky(col, src, s, halo);
}

// 23 (22 · Prismatic Soap-Film). A draining membrane on black opal.
vec3 prismaticOilSlick(vec3 src, Surface s, vec3 halo) {
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  float y = max(0.0, luma(src));
  float light = y / (0.29 + y);
  float rim = smoothstep(0.02, 0.78, s.rim);
  vec3 eye = (uCameraPos - s.worldPos) / max(0.001, s.viewDist);

  // Use the shallower depth change on each axis to keep the surface normal
  // on this side of a silhouette. Explicit taps leave phase derivatives valid.
  vec2 dx = vec2(px.x, 0.0), dy = vec2(0.0, px.y);
  vec2 ahead = vec2(depthAt(vUv + dx), depthAt(vUv + dy)) - s.linearDepth;
  vec2 behind = s.linearDepth - vec2(depthAt(vUv - dx), depthAt(vUv - dy));
  vec2 fov = vec2(uInvProjection[0][0], uInvProjection[1][1]);
  vec2 slope = mix(ahead, behind, lessThan(abs(behind), abs(ahead))) / (2.0 * px * fov * s.linearDepth);
  vec2 screen = (vUv * 2.0 - 1.0) * fov;
  vec3 normal = vec3(slope, 1.0 + dot(screen, slope));
  float incidence = inversesqrt(max(1.0, dot(normal, normal) * (1.0 + dot(screen, screen))));
  float water = (1.0 - smoothstep(0.012, 0.06, abs(s.worldPos.y))) * s.solid;
  incidence = mix(incidence, abs(eye.y), water);
  float grazing = 1.0 - incidence;
  float fresnel = grazing * grazing * grazing * grazing * grazing;

  vec3 p = mix(-eye * 8.0, s.worldPos, s.solid);
  vec2 drift = uTime * vec2(0.041, -0.027);
  vec2 q = p.xz * vec2(0.34, 0.26) + p.y * vec2(0.21, -0.39);
  vec2 eddy = curl(q * 0.58 - drift);
  q += 0.51 * eddy + 0.27 * sin(q.yx * 2.3 + drift) + drift;
  float tide = fbm(q);
  float ripple = sin(3.2 * p.z + 1.2 * p.x + 7.0 * tide - 0.46 * uTime);
  float depth = log2(1.0 + s.viewDist);
  float thickness = 1.62 + 2.75 * tide + 0.27 * sin(1.8 * depth + 2.4 * q.x + 0.16 * uTime);
  thickness += 0.15 * water * ripple + 0.29 * rim;

  // Refract into a water film. Filter the optical path before wrapping it,
  // attenuating the narrow secondary reflection first at grazing angles.
  float cosFilm = sqrt(1.0 - 0.565 * (1.0 - incidence * incidence));
  float phase = 6.283185 * thickness * cosFilm + 0.86 * depth;
  float span = fwidth(phase);
  float coherence = 1.0 - smoothstep(0.42, 3.1, span);
  float fine = 1.0 - smoothstep(0.20, 1.55, span);
  vec3 waves = 0.5 + 0.5 * cos(phase + vec3(0.0, 2.19, 4.28));
  waves *= waves;
  vec3 gold = mix(vec3(1.12, 0.55, 0.052), vec3(0.55, 0.80, 0.99), cold);
  vec3 orchid = mix(vec3(0.74, 0.028, 0.68), vec3(0.16, 0.085, 0.82), cold);
  vec3 jade = mix(vec3(0.012, 0.79, 0.44), vec3(0.052, 0.94, 0.72), cold);
  vec3 sapphire = vec3(0.052, 0.068, 0.64);
  vec3 peach = mix(vec3(1.24, 0.29, 0.18), vec3(0.56, 0.88, 1.08), cold);
  vec3 opal = gold * waves.r + orchid * waves.g + jade * waves.b;
  float fringe = 0.5 + 0.5 * sin(2.0 * phase + 4.1 * tide);
  opal = mix(opal, mix(sapphire, peach, waves.r), fine * fringe * fringe * 0.81);
  opal = mix(vec3(0.095, 0.15, 0.31), opal, coherence);

  float sheen = (0.58 + 0.42 * s.solid) * (0.46 + 0.78 * light + 0.68 * fresnel);
  vec3 col = src * vec3(0.052, 0.068, 0.14) / (1.0 + 0.42 * y);
  col += opal * (sheen * light * (0.36 + 0.64 * light) + rim * (0.056 + 0.36 * light));
  vec3 pearl = mix(vec3(1.18, 0.80, 0.54), vec3(0.62, 0.89, 1.14), cold);
  col += pearl * (0.84 * smoothstep(0.72, 2.5, y) + 0.21 * rim * light);
  col *= coronaCoverage(-eye, s.solid);
  return artisanSky(col, src, s, halo);
}
`,P0=`
// 25 (24 · Crystalline Borealis). Look along the folds of a luminous veil
// through cleaved quartz. Its reflection follows the moving water below.
vec3 crystallineBorealis(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  float water = s.solid * (1.0 - smoothstep(0.018, 0.064, abs(s.worldPos.y)));
  float rim = smoothstep(0.06, 0.78, s.rim);
  float depth = smoothstep(2.0, 13.0, s.viewDist);
  float middle = depth * (1.0 - smoothstep(13.0, 38.0, s.viewDist));
  float clearGlass = smoothstep(0.09, 0.34, length((vUv - 0.5) * vec2(1.52, 1.0)));
  float cut = clearGlass * min(1.0, rim + 0.87 * water + 0.48 * middle * s.solid);
  cut *= 1.0 - smoothstep(26.0, 40.0, s.viewDist);
  float t = 0.22 * uTime;

  // Skew a pair of opposed triangular cuts into long diamonds. Use the
  // footprint on the unbroken plane to retire small facets at grazing angles.
  vec2 plane = s.field * vec2(1.74, 0.94);
  plane += 0.37 * curl(plane * 0.33);
  vec2 lattice = vec2(plane.x + plane.y, plane.x - plane.y);
  cut *= 1.0 - smoothstep(0.14, 0.65, length(fwidth(lattice)));
  vec2 id = floor(lattice);
  vec2 local = fract(lattice) - 0.5;
  float seed = hash21(id);
  vec2 face = vec2(sign(local.x + local.y), sign(local.x - local.y));
  vec2 normal = face * vec2(0.54, 0.36) + vec2(seed, hash21(id + 9.0)) - 0.5;
  vec2 crystalOffset = px * normal * (2.5 + 6.0 * seed) * cut * strength;
  vec3 refracted = scene(vUv + crystalOffset);
  refracted.r = scene(vUv + crystalOffset * 0.68).r;
  refracted.b = scene(vUv + crystalOffset * 1.36).b;
  vec3 glass = mix(src, refracted, 0.62 * cut);
  float y = max(0.0, luma(glass));
  float light = y / (0.32 + y);
  float flash = dot(normal, ray.xy) * 3.6 + seed * 12.0 + t * 1.6;
  float bevel = 1.0 - smoothstep(0.0, 0.085, 0.5 - max(abs(local.x), abs(local.y)));
  float glint = smoothstep(0.86, 1.0, cos(flash)) * cut * (0.23 + 0.77 * bevel);

  // Project the sky onto a vertical cylinder. Columns stay upright when
  // the camera pitches and double back in the reflected half of the sky.
  vec2 horizon = ray.xz * inversesqrt(max(0.04, dot(ray.xz, ray.xz)));
  vec2 wind = horizon * 3.8 + uCameraPos.xz * 0.058;
  wind = mix(wind, s.worldPos.xz * 0.18, 0.64 * s.solid * (1.0 - water));
  float ripple = vnoise(s.worldPos.xz * vec2(1.2, 8.6) + t) - 0.5;
  float altitude = mix(ray.y, -ray.y + 0.064 * ripple, water);
  wind += vec2(0.21, -0.14) * t + altitude * vec2(0.39, -0.16);
  float wave = dot(wind, vec2(2.1, -1.76)) + 2.8 * fbm(wind + 0.4 * sin(wind.yx + t));
  float fold = sin(wave + 0.85 * sin(1.6 * wave - t));
  float hem = 0.18 + 0.096 * fold + 0.055 * sin(wave * 2.3 + t);
  float h = altitude - hem;
  float silk = vnoise(wind * 13.5 + fold + t);
  float flute = vnoise(wind * 37.0 + t * 1.8);
  float shafts = 0.28 + 0.86 * silk * silk + 0.32 * flute;
  float drape = smoothstep(-0.04, 0.018, h) * exp(-max(h, 0.0) * 6.8);
  float trail = exp(-abs(h) * 46.0) + 0.37 * exp(-abs(h - 0.046) * 74.0);
  float veil = (1.0 - s.solid) + water * 0.60 + (s.solid - water) * depth * 0.26;
  veil *= 1.0 - 0.88 * (1.0 - clearGlass) * smoothstep(0.36, 0.77, glass.b);
  vec3 jade = mix(vec3(0.026, 1.15, 0.48), vec3(0.032, 0.39, 1.30), cold);
  vec3 aqua = mix(vec3(0.075, 0.86, 1.30), vec3(0.19, 1.09, 1.44), cold);
  vec3 violet = mix(vec3(0.52, 0.13, 1.12), vec3(0.33, 0.56, 1.09), cold);
  vec3 rose = mix(vec3(1.29, 0.36, 0.66), vec3(0.89, 1.06, 1.36), cold);
  vec3 pearl = mix(vec3(1.46, 0.94, 0.37), vec3(0.82, 1.18, 1.46), cold);
  vec3 aurora = mix(jade, aqua, smoothstep(-0.72, 0.85, fold));
  aurora = mix(aurora, violet, smoothstep(0.045, 0.20, h));
  aurora = mix(aurora, rose, smoothstep(0.17, 0.35, h));
  vec3 col = glass * mix(vec3(0.49, 0.64, 0.89), vec3(0.21, 0.52, 0.94), cold);
  col = mix(col, y * vec3(0.034, 0.081, 0.33), 0.80 * veil);
  col += aurora * veil * shafts * (drape * 0.95 + trail * 0.44);
  col += mix(aqua, pearl, seed) * glint * (0.21 + 1.55 * light);
  col += pearl * (0.28 * rim * light + 0.22 * smoothstep(0.28, 1.65, luma(halo)));

  // 22° minimum deviation through hexagonal ice. Chord distance keeps the
  // ring circular on the celestial sphere, with brighter horizontal dogs.
  float radius = length(ray - eclipseAxis);
  float arc = radius - 0.381618;
  float dogs = exp(-33.0 * abs(ray.y - eclipseAxis.y));
  float ring = exp(-abs(arc) * 87.0) + 0.25 * exp(-abs(arc) * 24.0);
  vec3 spectrum = mix(rose, aqua, smoothstep(-0.008, 0.011, arc));
  if (uBiomeMood == 0.0) col += spectrum * ring * (0.17 + 0.81 * dogs) * (1.0 - s.solid);

  // Trace the two horizontal parhelia back to HDR lanterns. Project the
  // deflected rays through the camera, rejecting sources outside the frame.
  vec2 fov = vec2(uInvProjection[0][0], uInvProjection[1][1]);
  vec3 view = normalize(vec3((2.0 * vUv - 1.0) * fov, -1.0));
  vec3 tangent = normalize(vec3(-view.z, 0.0, view.x));
  float scatter = 0.0;
  for (int i = 0; i < 2; ++i) {
    vec3 beam = 0.927184 * view + (i == 0 ? 0.374607 : -0.374607) * tangent;
    vec2 uv = 0.5 + 0.5 * beam.xy / (fov * max(0.001, -beam.z));
    float edge = max(abs(uv.x - 0.5), abs(uv.y - 0.5));
    vec2 blur = px * vec2(1.8, 3.5);
    float lamp = luma(0.5 * scene(uv) + 0.25 * (scene(uv + blur) + scene(uv - blur)));
    scatter += smoothstep(1.12, 3.6, lamp) * (1.0 - smoothstep(0.46, 0.5, edge));
  }
  col += mix(pearl, aqua, light) * scatter * (0.12 + 0.13 * cut);
  col *= coronaCoverage(ray, s.solid);
  return artisanSky(col, src, s, halo);
}
`,_0=`
vec3 scifiEclipse(vec3 col, vec3 src, Surface s, vec3 halo, vec3 ray) {
  col *= coronaCoverage(ray, s.solid);
  if (uBiomeMood != 0.0) return col;
  float disk = (1.0 - smoothstep(0.099, 0.102, length(ray - eclipseAxis))) * (1.0 - s.solid);
  float cool = 1.0 - smoothstep(0.18, 0.88, uWarmth);
  vec3 tint = mix(vec3(1.05, 0.97, 0.89), vec3(0.70, 0.91, 1.11), cool) + vec3(0.08, 0.01, -0.04);
  vec3 dark = min(src, vec3(0.008, 0.004, 0.010)) - halo * tint * (0.085 + 0.095 * strength + 0.04 * uApproach);
  return mix(col, dark, disk);
}

// 32 · Calligraphic Ink-Mist Wash (Arrival-mood): monochrome sumi-e & alpine vapor with warm gold rim contours.
vec3 arrivalInkWash(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float cold = 1.0 - smoothstep(0.28, 0.90, uWarmth);
  vec2 inkFlow = curl(vUv * 7.5 + vec2(uTime * 0.08, -uTime * 0.05));
  vec2 uvSmoke = vUv + px * inkFlow * (3.6 * smoothstep(2.0, 22.0, s.viewDist)) * strength;
  vec3 sm = scene(uvSmoke);
  float y = max(0.0, luma(sm));
  float tone = y / (0.30 + y);
  float edge = smoothstep(0.08, 0.75, s.rim);
  float mist = fbm(s.worldPos.xz * 0.14 + inkFlow * 0.9 - vec2(uTime * 0.06, 0.0));
  vec3 paper = mix(vec3(0.86, 0.83, 0.76), vec3(0.76, 0.86, 0.94), cold);
  vec3 soot = mix(vec3(0.032, 0.034, 0.044), vec3(0.018, 0.034, 0.062), cold);
  vec3 goldRim = mix(vec3(1.38, 0.94, 0.44), vec3(0.68, 0.94, 1.24), cold);
  vec3 mono = mix(soot, paper, smoothstep(0.06, 0.86, tone));
  vec3 col = mix(sm * 0.42 + mono * 0.68, mono, 0.56);
  float ringContour = exp(-abs(fract(tone * 4.5 + mist * 0.85) - 0.5) * 26.0) * (0.28 + 0.72 * edge);
  col = mix(col, soot * 0.6, ringContour * 0.42 * s.solid);
  col += goldRim * (edge * 0.36 + smoothstep(0.28, 1.6, luma(halo)) * 0.24);
  col = col / (vec3(1.0) + max(vec3(0.0), col - vec3(0.92)) * 0.48);
  return scifiEclipse(col, src, s, halo, ray);
}
`,I0=`
vec3 reserveUmbra(vec3 col, vec3 src, vec3 halo, Surface s, vec3 ray) {
  float shade = uBiomeMood == 0.0 ? (1.0 - smoothstep(0.104, 0.109, length(ray - eclipseAxis))) : 0.0;
  float cool = 1.0 - smoothstep(0.18, 0.88, uWarmth);
  vec3 tint = mix(vec3(1.05, 0.97, 0.89), vec3(0.70, 0.91, 1.11), cool);
  tint += vec3(0.08, 0.01, -0.04) * cos(1.92 * uBiomeMood);
  vec3 spill = halo * tint * (0.085 + 0.095 * strength + 0.04 * uApproach);
  vec3 black = min(src, vec3(0.004, 0.002, 0.006));
  vec3 reserve = src + (black - src - spill) / max(0.001, strength);
  return mix(col, reserve, shade * (1.0 - s.solid));
}

// Use the same swell, capillary ripples and distance fade as the planar reflector.
float trippySea(Surface s) {
  return s.solid * (1.0 - smoothstep(0.015, 0.06, abs(s.worldPos.y)));
}
vec3 trippyReflection(vec3 ray, Surface s, vec3 wave) {
  vec2 slope = vec2(wave.y - 0.5, dot(wave, vec3(1.0, 0.52, 0.24)) - 0.88);
  slope *= vec2(0.025, 0.071) * min(1.0, 18.0 / max(1.0, s.viewDist));
  return reflect(ray, normalize(vec3(slope.x, 1.0, slope.y)));
}

// 38 · Bismuth Hopper Iridescence. Two reflected beams from an oxide coating.
// Snell's law gives n cos(theta_t) directly. Sample three wavelengths in nm.
vec3 oxideFilm(float nm, float incidence, float warmth) {
  const float n = 2.25;
  float path = 2.0 * nm * sqrt(n * n - 1.0 + incidence * incidence);
  vec3 fringe = 0.5 + 0.5 * cos(6.2831853 * path / vec3(650.0, 535.0, 452.0));
  vec3 film = fringe * fringe;
  film /= 0.24 + max(film.r, max(film.g, film.b));
  vec3 peacock = film.r * vec3(1.38, 0.43, 0.038)
               + film.g * vec3(0.012, 0.86, 0.68)
               + film.b * vec3(0.20, 0.054, 1.18);
  peacock += vec3(0.26, -0.37, 0.18) * film.r * film.b;
  vec3 opal = film * vec3(0.32, 0.88, 1.46) + vec3(0.018, 0.092, 0.31);
  return mix(opal, peacock, warmth);
}

vec3 bismuthIridescentPrism(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float warm = smoothstep(0.28, 0.90, uWarmth);
  float sea = trippySea(s);
  vec3 wave = waterWaves(s.worldPos.xz, uTime * 0.34);
  vec3 sky = mix(ray, trippyReflection(ray, s, wave), sea);
  float stone = s.solid - sea;
  float y = max(0.0, luma(src));
  float tone = y / (0.18 + y);

  // The oxide grows in shallow square terraces across each face. Use the
  // world-space normal for incidence, switching to grazing at a depth break.
  vec3 normal = cross(dFdx(s.worldPos), dFdy(s.worldPos));
  normal /= max(1e-8, length(normal));
  float cosine = abs(dot(normal, ray));
  float rim = smoothstep(0.08, 0.74, s.rim);
  float incidence = mix(0.56, cosine * (1.0 - rim), stone);
  incidence = mix(incidence, abs(sky.y), sea);
  vec2 face = vec2(s.worldPos.x + s.worldPos.z, s.worldPos.y);
  vec2 steps = abs(fract(face * 0.43 + 0.5) - 0.5);
  float square = max(steps.x, steps.y) * 7.0;
  float ledge = thread(square, 0.044) * stone;
  float growth = floor(square) + smoothstep(0.22, 0.78, fract(square));
  float flow = 0.38 * uTime + dot(sky, vec3(4.5, 6.0, 2.2));
  float nm = 414.0 + 107.0 * sin(flow + 1.3 * sin(7.0 * sky.y - 0.21 * uTime));
  nm += stone * (17.0 * growth + 42.0 * sin(0.92 * face.y + 0.42 * uTime));
  vec3 film = oxideFilm(nm, incidence, warm);

  float crest = smoothstep(0.54, 0.90, dot(wave.yz, vec2(0.72, 0.28)));
  float sheen = stone * (0.013 + 0.73 * rim + 0.15 * tone) + 0.095 * ledge;
  sheen += sea * (0.022 + 0.30 * crest + 0.13 * tone);
  sheen += (1.0 - s.solid) * tone * (0.022 + 0.048 * s.vapor);
  vec3 alloy = mix(vec3(0.12, 0.37, 0.78), vec3(0.84, 0.46, 0.13), warm);
  vec3 col = src * (0.14 + 0.23 * film * s.solid) + alloy * y * 0.62 + film * sheen;
  col += mix(film, vec3(1.0), 0.38) * max(0.0, y - 0.52) * 0.47;
  float floorMask = stone * smoothstep(0.87, 0.99, abs(normal.y)) * (1.0 - rim);
  col = mix(src, col, smoothstep(5.0, 10.0, s.viewDist) * (1.0 - 0.86 * floorMask));
  return reserveUmbra(col, src, halo, s, ray);
}

// 39 · Sumi-e Gold-Leaf Astral Wash. Loose flakes turn on their narrow axis.
float leafDust(vec3 dome) {
  vec2 q = (dome.xy + dome.z * vec2(0.41, -0.15)) * 2.15;
  q -= vec2(0.11, 0.23) * uTime;
  vec2 cell = floor(q);
  float seed = hash21(cell);
  vec2 p = fract(q) - 0.5 - 0.58 * (vec2(hash21(cell + 4.7), hash21(cell - 8.3)) - 0.5);
  float angle = seed * 57.0 + uTime * 0.91;
  p.x += 0.084 * sin(angle);
  p = mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * p;
  float glint = 0.5 + 0.5 * cos(3.0 * angle);
  float flake = abs(p.x) + abs(p.y) * (2.8 - 1.6 * glint);
  return smoothstep(0.62, 0.94, seed) * (0.14 + glint * glint)
       * (1.0 - smoothstep(0.016, 0.069, flake) + 0.11 * exp(-108.0 * dot(p, p)));
}

vec3 astralGoldLeafWash(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float warm = smoothstep(0.28, 0.90, uWarmth);
  float sea = trippySea(s);
  float y = max(0.0, luma(src));
  vec3 metal = mix(vec3(0.80, 1.02, 1.30), vec3(1.68, 0.81, 0.105), warm);
  vec3 pearl = mix(vec3(0.84, 1.02, 1.22), vec3(1.37, 1.08, 0.62), warm);

  // Broken, nearly horizontal brush strokes. Pigment pools on the drying
  // edge of each translucent layer, leaving narrow dark tide marks.
  vec2 paper = (ray.xy + ray.z * vec2(0.42, -0.21)) * vec2(17.0, 94.0);
  float tooth = vnoise(paper * 3.8);
  float brush = fbm(paper + 2.4 * s.vapor) - 0.5;
  float density = y / (0.23 + y) + 0.052 * brush + 0.013 * (tooth - 0.5);
  float level = max(0.0, density) * 6.0;
  float wash = (floor(level) + smoothstep(0.34, 0.72, fract(level))) / 6.0;
  wash = mix(density, wash, 0.62);
  float pool = thread(level - 0.32, 0.066);
  vec3 ink = vec3(0.004, 0.006, 0.019) + vec3(0.075, 0.16, 0.46) * wash * wash;
  ink *= 1.0 + 0.26 * brush - 0.30 * pool;
  ink += pearl * (0.24 * smoothstep(0.51, 0.91, density) + 0.76 * max(0.0, y - 0.64));

  // Gild only the lip that faces a lighter neighbour, and the specular
  // ridge of a wave. The leaf breaks into brighter scales as it turns.
  float light = max(luma(scene(vUv + px * vec2(-1.3, 0.8))), luma(scene(vUv + px * vec2(1.3, 0.8))));
  float cut = max(0.0, light - y) / (0.046 + light);
  float rim = smoothstep(0.12, 0.72, s.rim);
  float vein = (s.solid - sea) * rim * (0.13 + cut * 0.96);
  float ridge = max(0.0, y - luma(scene(vUv - px * vec2(0.0, 1.5)))) / (0.06 + y);
  vein += sea * (0.76 * ridge + 0.84 * smoothstep(0.18, 0.68, y));
  float flash = 0.5 + 0.5 * sin(0.98 * uTime + 7.0 * brush + 2.7 * tooth + ray.y * 22.0);
  float leaf = vein * (0.54 + 0.81 * flash) + 0.62 * smoothstep(0.42, 0.92, y);
  leaf += 1.23 * leafDust(s.front - uCameraPos) * smoothstep(6.0, 10.0, s.viewDist);
  vec3 col = ink + metal * leaf;
  col = mix(src, col, smoothstep(2.4, 7.8, s.viewDist));
  return reserveUmbra(col, src, halo, s, ray);
}

// 40 · Psychedelic Chromatic Liquid Aurora. Each curtain has a bright
// scalloped lower lip, a narrow fringe and a long upward falloff.
vec3 liquidCurtain(vec2 p, float t, float warm) {
  float drift = 5.2 * p.x + 0.41 * t;
  float fold = drift + 1.26 * sin(drift * 1.37 - 0.61 * t) + 0.42 * sin(4.3 * drift - t);
  float base = 0.11 * sin(fold) + 0.034 * sin(2.4 * fold - 0.47 * t);
  float h = p.y - base;
  float stripe = p.x * 107.0 + 2.7 * fold + 0.53 * t;
  float fibres = 0.55 + 0.32 * sin(stripe + 1.37 * sin(1.82 * stripe)) + 0.13 * cos(stripe * 3.1);
  float arc = exp(-abs(h) * 86.0);
  float train = exp(-max(h, 0.0) * 10.0) * smoothstep(-0.027, 0.012, h);
  float pulse = 0.62 + 0.38 * sin(fold * 1.5 - 0.74 * t);
  vec3 teal = vec3(0.012, 1.14, 0.74);
  vec3 rose = vec3(1.26, 0.026, 0.47);
  vec3 violet = vec3(0.28, 0.037, 1.24);
  vec3 fire = mix(vec3(0.38, 0.80, 1.28), vec3(1.86, 0.80, 0.044), warm);
  vec3 silk = mix(teal, rose, smoothstep(-0.7, 0.7, sin(drift + 1.6 * h - t * 0.78)));
  silk = mix(silk, violet, smoothstep(0.02, 0.24, h));
  vec3 edge = mix(silk, fire, smoothstep(0.44, 0.88, pulse));
  return (0.32 + pulse) * (edge * arc * 0.60 + silk * train * (0.21 + 0.46 * fibres)
       + violet * exp(-abs(h) * 8.0) * 0.088);
}

vec3 hyperChromaticAurora(vec3 src, Surface s, vec3 halo) {
  vec3 ray = (s.worldPos - uCameraPos) / max(0.001, s.viewDist);
  float warm = smoothstep(0.28, 0.90, uWarmth);
  float sea = trippySea(s);
  vec3 wave = waterWaves(s.worldPos.xz, uTime * 0.34);
  vec3 sky = mix(ray, trippyReflection(ray, s, wave), sea);
  // Two oblique cuts through the sky dome. The second drifts against the
  // first, giving the folds room to open and close around one another.
  float t = uTime * 0.53;
  vec2 p = vec2(sky.x, sky.y);
  p.x += 0.16 * sky.z + 0.047 * sin(sky.y * 8.0 + sky.z * 3.0 + 0.38 * t);
  vec3 light = liquidCurtain(p - vec2(0.0, 0.24), t, warm);
  vec2 q = vec2(-sky.x + 0.54 * sky.z - 0.34 * sky.y, sky.y + 0.12 * sky.x);
  light += 0.75 * liquidCurtain(q - vec2(0.0, 0.43), 9.7 - 0.71 * t, warm);
  float veil = smoothstep(0.018, 0.15, sky.y) * (1.0 - smoothstep(0.68, 0.96, sky.y));
  float mirror = (0.42 + 0.44 * wave.y) * smoothstep(2.0, 4.2, s.viewDist);
  float vault = 1.0 - s.solid + sea * mirror;
  vec2 split = px * (vUv - 0.5) * periphery * (5.0 + 1.3 * sin(t));
  vec3 echo = vec3(scene(vUv + split).r, src.g, scene(vUv - split).b);
  vec3 twilight = mix(src, echo, 0.46) * vec3(0.36, 0.39, 0.63) + vec3(0.007, 0.004, 0.028);
  twilight += light * veil + max(src - 0.66, vec3(0.0)) * 0.55;
  return reserveUmbra(mix(src, twilight, vault), src, halo, s, ray);
}
`,C0=`
uniform mat4 textureMatrix;
varying vec4 vProjected;
varying vec3 vWorldPos;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vProjected = textureMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,fr=`
float hash21(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
`,vr=`
${fr}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
             mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
}

vec3 waterWaves(vec2 p, float t) {
  float a = vnoise(p * vec2(1.35, 4.6) + vec2(t * 0.7, t * 0.9));
  float b = vnoise(p * vec2(3.6, 13.5) - vec2(t * 0.9, t * 0.45) + a * 0.8);
  return vec3(a, b, vnoise(p * vec2(12.0, 38.0) + vec2(-t * 0.8, t * 1.1) + b * 0.6));
}

vec3 nacre(float phase) {
  vec3 film = 0.5 + 0.5 * cos(6.283185 * (phase + vec3(0.0, 0.33, 0.67)));
  vec3 gold = vec3(1.12, 0.78, 0.43), sea = vec3(0.48, 0.89, 0.90), rose = vec3(0.94, 0.55, 0.97);
  return (gold * film.r + sea * film.g + rose * film.b) / 1.5;
}
`,T0=`
precision highp float;
uniform sampler2D tDiffuse;
uniform float uTime;
uniform float uRain;       // 0..1 raindrop ring ripples (active in Liminal Nocturne)
uniform float uWarmth;     // 0..1
uniform float uDreamSheen;
uniform vec3 uWaterTint;
uniform vec3 uWaterGlow;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uPulseOrigin;
uniform float uPulseRadius;
uniform float uPulseStrength;
uniform float uPulseCold;
uniform float uDreamWarp;
varying vec4 vProjected;
varying vec3 vWorldPos;
${vr}

// Procedural expanding raindrop rings in world XZ coordinates
float rainRipples(vec2 xz, float t) {
  vec2 cell = floor(xz * 0.72), local = fract(xz * 0.72) - 0.5;
  float h = hash21(cell);
  float phase = fract(t * (0.45 + 0.35 * h) + h * 7.13);
  vec2 center = (vec2(hash21(cell + 3.1), hash21(cell + 9.7)) - 0.5) * 0.55;
  float dist = length(local - center), radius = phase * 0.44;
  float ring = exp(-abs(dist - radius) * 42.0) * (1.0 - phase) * smoothstep(0.0, 0.08, phase);
  return ring * step(0.35, h);
}

// Two submerged strata slide at different rates under a moving eye. Snell's
// law bounds the lateral travel even when the surface is nearly edge-on.
vec3 submergedLight(vec2 p, vec3 eye, vec2 swell, float t) {
  vec2 ray = -0.75 * eye.xz * inversesqrt(0.4375 + 0.5625 * eye.y * eye.y);
  vec2 q = (p + ray * 1.4 + swell * 0.85) * 3.8;
  vec2 bent = q + 1.27 * sin(q.yx * 0.87 + vec2(t, -0.73 * t));
  bent += 0.68 * sin(bent.yx * 1.67 - t * 0.51);
  float focus = sin(bent.x + t * 0.48) + sin(bent.y - t * 0.62) + 0.62 * cos(dot(q, vec2(0.71, -0.95)) + t);
  float lace = 1.0 / (1.0 + 240.0 * focus * focus);
  lace *= (0.54 + 0.46 * cos(bent.y + bent.x)) * (1.0 - smoothstep(0.06, 0.34, fwidth(focus)));

  vec2 deep = (p + ray * 4.8 + swell * 1.5) * 2.45;
  vec2 id = floor(deep);
  float h = hash21(id);
  vec2 offset = fract(deep) - 0.5 - 0.73 * (vec2(hash21(id + 7.1), hash21(id - 3.2)) - 0.5);
  float d2 = dot(offset, offset);
  float spark = exp(-3600.0 * d2) + 0.085 * exp(-186.0 * d2);
  spark *= smoothstep(0.62, 0.92, h) * (0.58 + 0.42 * sin(t * (2.1 + h) + 74.0 * h));
  spark *= 1.0 - smoothstep(0.018, 0.078, length(fwidth(deep)));
  vec3 ice = vec3(0.13, 0.80, 1.0), gold = vec3(1.0, 0.59, 0.18);
  float warmth = smoothstep(0.05, 0.95, uWarmth);
  vec3 light = mix(ice, gold, warmth) * lace * 0.028;
  light += mix(ice, gold, mix(warmth, h, 0.25)) * spark * 0.64;
  return light * (1.0 + 1.6 * uDreamSheen);
}

void main() {
  vec2 p = vWorldPos.xz;
  float t = uTime * 0.34;
  vec3 waves = waterWaves(p, t);
  float nA = waves.x, nB = waves.y, nC = waves.z;
  vec3 toCam = cameraPosition - vWorldPos;
  float dist = length(toCam);
  vec3 viewDir = toCam / max(dist, 0.001);

  float rain = uRain > 0.02 ? (rainRipples(p, uTime) + rainRipples(p * 1.45 + 17.3, uTime * 1.18)) * uRain : 0.0;
  float pulseRing = 0.0;
  vec3 pulseGlint = vec3(0.0);
  if (uPulseStrength > 0.001) {
    float pd = length(vWorldPos - uPulseOrigin) - uPulseRadius;
    pulseRing = exp(-pd * pd * 0.45) * uPulseStrength;
    pulseRing += 0.42 * exp(-(pd + 1.8) * (pd + 1.8) * 0.85) * uPulseStrength;
    vec2 crests = pd + vec2(-0.15, 1.65) + 0.14 * (nB - 0.5);
    vec2 peaks = exp(-crests * crests * vec2(23.0, 36.0));
    vec3 prism = mix(vec3(1.0, 0.54, 0.12), vec3(0.55, 0.23, 1.0), 0.5 + 0.5 * sin(pd * 5.2 + nA * 3.0 - t));
    pulseGlint = mix(prism, vec3(0.22, 0.87, 1.0), uPulseCold) * dot(peaks, vec2(0.42, 0.32)) * uPulseStrength;
  }

  vec2 swell = vec2(nB - 0.5, nA + 0.52 * nB + 0.24 * nC - 0.88) * vec2(0.013, 0.052);
  swell += vec2(rain * 0.016, rain * 0.022) + vec2(pulseRing * 0.022, pulseRing * 0.034);

  float distAtten = min(1.0, 18.0 / max(dist, 1.0));
  vec2 projUv = vProjected.xy / max(vProjected.w, 0.0001) + swell * distAtten;
  vec3 refl = texture2D(tDiffuse, clamp(projUv, 0.002, 0.998)).rgb;

  // Schlick Fresnel so grazing horizon angles mirror cleanly while steep downward angles show abyssal depth
  float ndotv = clamp(viewDir.y, 0.0, 1.0);
  float fresnel = mix(0.24, 0.96, pow(1.0 - ndotv, 2.8));

  float gleam = smoothstep(0.83, 1.0, nC) * smoothstep(0.22, 0.82, nA);
  vec3 abyss = uWaterGlow * (0.35 + 0.28 * nA) * mix(0.65, 1.05, uWarmth);
  abyss += submergedLight(p, viewDir, swell, t) * smoothstep(0.12, 0.68, ndotv);
  vec3 col = mix(abyss, refl * uWaterTint * (0.82 + 0.34 * nB), fresnel);
  col += gleam * refl * 0.42 + uWaterGlow * rain * 0.36;

  float crest = smoothstep(0.52, 0.94, nB * 0.72 + nC * 0.28 + rain * 0.12);
  // Sparse, world-anchored specular points. Broaden subpixel glints at
  // grazing angles and conserve their energy as the crests recede.
  float calm = (1.0 - uRain) * smoothstep(6.0, 10.0, dist) * (1.0 - smoothstep(26.0, 38.0, dist));
  vec2 stars = p * 1.65;
  vec2 footprint = fwidth(stars);
  if (calm * crest > 0.0) {
    float seed = hash21(floor(stars));
    vec2 delta = fract(stars) - 0.5 - 0.52 * (vec2(seed, fract(seed * 71.3)) - 0.5);
    vec2 width = sqrt(0.0016 + 0.22 * footprint * footprint);
    vec2 d = delta / width;
    float glint = exp(-dot(d, d)) * 0.0016 / (width.x * width.y);
    float flash = smoothstep(0.76, 1.0, sin(53.0 * seed + t * 3.2 + 5.0 * nA));
    col += vec3(0.65, 0.86, 1.0) * glint * flash * crest * calm * fresnel;
  }
  vec3 pearl = nacre(ndotv * 1.7 + nA + 0.33 * nB + 0.06 * t);
  col += pearl * (0.055 + 0.24 * refl) * crest * fresnel * uDreamSheen * distAtten;
  if (uDreamSheen > 0.05) {
    float thickness = 1.7 * ndotv + 0.58 * nA + 0.17 * nB + 0.09 * t;
    vec3 film = 0.5 + 0.5 * cos(thickness * vec3(9.2, 11.4, 13.9) + vec3(0.0, 1.4, 3.1));
    float grazing = fresnel * (1.0 - smoothstep(0.08, 0.56, ndotv));
    col += film * (0.024 + refl * 0.17) * grazing * (uDreamSheen - 0.05) * distAtten;
  }
  if (pulseRing > 0.001) {
    vec3 waveTint = mix(mix(vec3(1.0, 0.76, 0.42), vec3(0.66, 0.42, 1.0), 0.38), vec3(0.54, 0.88, 1.0), uPulseCold);
    col += (waveTint * pulseRing * (0.45 + 0.55 * fresnel) + pulseGlint) * distAtten;
  }

  // Exponential distance fog matching the 3D scene FogExp2
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
  col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));

  gl_FragColor = vec4(col, 1.0);
}
`,gr=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,A0=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uFrame;
uniform sampler2D uDepth;
uniform sampler2D uPrevFrame;
uniform float uTime;
uniform float uFilterMode;
uniform float uIntensity;
uniform float uWarmth;
uniform float uApproach;
uniform float uBiomeMood;
uniform float uMotion;
uniform float uNear;
uniform float uFar;
uniform mat4 uInvProjection;
uniform mat4 uCameraWorld;
uniform vec3 uCameraPos;
uniform vec2 uResolution;
uniform vec3 uPulseOrigin;
uniform float uPulseRadius;
uniform float uPulseStrength;
uniform float uPulseCold;
uniform float uDreamWarp;

${vr}
vec2 px;
float periphery, strength;
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 scene(vec2 uv) { return texture2D(uFrame, clamp(uv, 0.0, 1.0)).rgb; }
vec2 spiral(int i) {
  float a = float(i) * 2.399963;
  return vec2(cos(a), sin(a)) * sqrt((float(i) + 0.5) / 8.0);
}
float fbm(vec2 p) {
  mat2 octave = mat2(1.64, -1.23, 1.23, 1.64);
  return 0.56 * vnoise(p) + 0.29 * vnoise(octave * p + 9.1) + 0.15 * vnoise(octave * octave * p - 4.7);
}

// Analytic curl of a bicubic value-noise potential, continuous across cell boundaries.
vec2 curl(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i), b = hash21(i + vec2(1,0)), c = hash21(i + vec2(0,1)), d = hash21(i + 1.0);
  vec2 g = 6.0 * f * (1.0 - f) * (vec2(b - a, c - a) + (a - b - c + d) * u.yx);
  return vec2(g.y, -g.x);
}

struct Surface {
  vec3 worldPos, front;
  float linearDepth, viewDist, solid, rim, vapor;
  vec2 field;
};
// Opposed taps from the soft centre to the outer reach of the halo.
const vec2 disk[6] = vec2[6](vec2(0.31, 0.12), vec2(-0.15, 0.41), vec2(0.49, 0.47),
                            vec2(-0.58, 0.44), vec2(0.94, -0.18), vec2(0.16, 0.98));
float proximity(vec2 uv) { return 1.0 - texture2D(uDepth, clamp(uv, 0.0, 1.0)).r; }
float depthAt(vec2 uv) {
  return uNear * uFar / (uNear + proximity(uv) * (uFar - uNear));
}
Surface surface(int mode) {
  float rawDepth = texture2D(uDepth, vUv).r;
  vec4 view = uInvProjection * vec4(vUv * 2.0 - 1.0, rawDepth * 2.0 - 1.0, 1.0);
  vec3 local = view.xyz / max(view.w, 1e-6);
  Surface s;
  s.solid = 1.0 - step(0.9999, rawDepth);
  s.linearDepth = mix(uFar, -local.z, s.solid);
  // Limit empty sky to a finite dome for the vapor field.
  if (rawDepth >= 0.9999) local = view.xyz * (48.0 / max(length(view.xyz), 1e-6));
  s.worldPos = (uCameraWorld * vec4(local, 1.0)).xyz;
  s.viewDist = length(s.worldPos - uCameraPos);
  vec3 vaporPos = mix(uCameraPos, s.worldPos, min(1.0, 48.0 / max(s.viewDist, 0.001)));
  s.field = vaporPos.xz + vaporPos.y * vec2(0.43, -0.86);
  s.solid *= 1.0 - smoothstep(34.0, 74.0, s.viewDist);
  s.front = mix(uCameraPos, s.worldPos, min(1.0, 9.0 / max(s.viewDist, 0.001)));
  s.rim = s.vapor = 0.0;
  if (mode == 5) return s;
  vec2 p = (s.front.xy + s.front.z * vec2(-0.64, 0.32)) * vec2(0.19, 0.40);
  vec2 drift = uTime * vec2(0.046, -0.067);
  s.vapor = fbm(p + drift + 0.54 * curl(p * 0.76 - drift));
  // Reciprocal depth is affine on sloping water. Reject that slope and let
  // the remaining depth breaks spread equally to both sides of the silhouette.
  for (int i = 0; i < 6; i++) {
    vec2 d = disk[i] * px * (3.0 + 2.0 * s.vapor);
    float a = proximity(vUv + d), b = proximity(vUv - d);
    float jump = min(abs(a - b), abs(a + b - 2.0 * (1.0 - rawDepth)));
    s.rim += smoothstep(0.06, 0.54, jump / max(0.003, max(a, b))) * (0.24 - 0.03 * float(i));
  }
  return s;
}

// Filter a contour in cycles over its local pixel footprint, fading out subpixel repeats.
float thread(float phase, float width) {
  float span = fwidth(phase);
  float d = abs(fract(phase + 0.5) - 0.5);
  float core = 1.0 - smoothstep(0.0, width + max(0.008, span), d);
  return core * (1.0 - smoothstep(0.12, 0.45, span));
}

vec3 bloom(float radius, out vec3 soft) {
  vec3 sum = vec3(0.0);
  soft = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    vec3 tap = scene(vUv + spiral(i) * px * radius);
    sum += tap * smoothstep(0.39, 1.32, luma(tap));
    soft += tap * 0.125;
  }
  return sum * 0.125;
}

// 0 Neutral clean pass-through (unfiltered Dream Worlds / Phenomena / Lenses / Split Before)
vec3 filmic(vec3 src) {
  vec2 shift = (vUv - 0.5) * periphery * px * 1.6;
  return vec3(scene(vUv + shift).r, src.g, scene(vUv - shift).b);
}

// 3 Impasto Reverie. Four overlapping 3x3 sectors share the center pigment.
vec3 impasto(vec3 src, Surface s) {
  vec2 flow = curl(s.field * 0.53 + uTime * 0.045) + 0.36 * curl(s.field * 2.1 - uTime * 0.032);
  float farField = smoothstep(7.0, 32.0, s.viewDist);
  vec2 eddy = farField * curl(s.field * 0.12 + vec2(s.vapor, -0.048 * uTime));
  vec2 wet = vUv + px * eddy * (4.8 * strength);
  src = mix(src, scene(wet), farField);
  flow += eddy * 0.86;
  float angle = 0.48 + flow.x + 0.32 * flow.y;
  vec2 axis = vec2(cos(angle), sin(angle));
  float reach = 1.3 + 2.4 * periphery + 4.5 * smoothstep(2.0, 23.0, s.viewDist);
  vec2 stepUV = px * reach * 0.5 * strength * max(1.0, uResolution.y / 580.0);
  vec3 pigment = src;
  float best = 1e20;
  for (int q = 0; q < 4; q++) {
    vec2 along = axis * (q < 2 ? 1.0 : -1.0);
    vec2 across = vec2(-axis.y, axis.x) * (q == 0 || q == 2 ? 0.61 : -0.61);
    vec3 sum = src, sumSq = src * src;
    for (int i = 1; i < 9; i++) {
      float x = mod(float(i), 3.0), y = floor(float(i) / 3.0);
      vec2 stroke = along * x + across * y + (0.09 * flow + 0.16 * eddy) * x * x;
      vec3 tap = scene(wet + stroke * stepUV);
      sum += tap;
      sumSq += tap * tap;
    }
    vec3 mean = sum / 9.0;
    float variance = luma(abs(sumSq / 9.0 - mean * mean));
    if (variance < best) { best = variance; pigment = mean; }
  }
  float y = luma(pigment);
  vec3 glaze = mix(vec3(0.27, 0.58, 0.94), vec3(1.47, 0.53, 0.24), smoothstep(0.03, 0.34, y));
  glaze = mix(glaze, vec3(1.38, 0.92, 0.44), smoothstep(0.23, 0.84, y));
  float ridge = max(s.rim, smoothstep(0.0004, 0.008, best));
  vec2 fiber = s.field * 85.0 + flow * 2.6;
  float linen = sin(fiber.x) * sin(fiber.y) * (1.0 - smoothstep(1.0, 3.1, length(fwidth(fiber))));
  vec3 paint = mix(pigment, y * glaze, 0.48) * (1.0 + 0.057 * linen + 0.07 * flow.y);
  paint *= 1.0 - vec3(0.23, 0.43, 0.54) * ridge;
  return paint + vec3(0.24, 0.12, 0.033) * ridge * smoothstep(-0.02, 0.09, dFdy(y) - dFdx(y) + 0.024 * flow.x);
}

// 5 Lucid Palimpsest. The two exposures turn about a common optical center.
vec2 phantom(float shift, float breath) {
  vec2 p = (vUv - 0.5) * uResolution;
  float a = shift * 0.034;
  p = mat2(cos(a), sin(a), -sin(a), cos(a)) * p * (1.0 + 0.018 * breath * shift);
  p += uResolution.y * shift * vec2(0.048 + 0.025 * breath, 0.017 * cos(uTime * 0.33));
  return 0.5 + p * px;
}
vec3 palimpsest(vec3 src, Surface s, vec3 halo) {
  float nearLayer = 1.0 - smoothstep(2.5, 9.0, s.linearDepth);
  float farLayer = smoothstep(10.0, 27.0, s.linearDepth);
  float midLayer = 1.0 - nearLayer - farLayer;
  float breath = sin(uTime * 0.42);
  float focusDist = mix(7.5, 2.8, uApproach) + 1.4 * breath + (vUv.y - 0.5) * 3.2;
  float coc = smoothstep(0.6, 12.0, abs(s.linearDepth - focusDist)) * (0.62 + 0.38 * periphery);
  vec3 bokeh = vec3(0);
  for (int i = 0; i < 8; i++) bokeh += scene(vUv + spiral(i) * px * 6.5 * coc * strength);
  vec3 col = mix(src, bokeh * 0.125, coc * 0.82);
  float drift = (0.41 * nearLayer + 0.84 * midLayer + 1.35 * farLayer) * strength;
  vec3 rose = scene(phantom(drift, breath)) * vec3(1.0, 0.48, 0.29);
  vec3 moon = scene(phantom(-0.86 * drift, breath));
  moon = mix(moon, vec3(luma(moon)), 0.72) * vec3(0.29, 0.41, 1.0);
  vec3 echo = mix(rose, moon, 0.27 * nearLayer + 0.48 * midLayer + 0.84 * farLayer);
  float solar = smoothstep(0.38, 1.9, luma(halo)) * (1.0 - smoothstep(0.75, 2.0, luma(src)));
  return col * vec3(0.87, 0.82, 0.95) + echo * (0.28 + 0.18 * (1.0 - nearLayer)) + vec3(0.46, 0.26, 0.67) * solar;
}

// 6 Velvet Phosphene. Compress HDR highlights before measuring Candidate K relief.
float relief(vec2 d) {
  float y = luma(scene(vUv + d * px));
  return y / (0.32 + y);
}
vec3 phosphene(vec3 src, Surface s) {
  vec2 grad = vec2(0.0);
  float y = luma(src), level = 4.0 * y / (0.32 + y);
  for (int i = 0; i < 6; i++) {
    vec2 d = disk[i] * (3.0 + 2.0 * s.vapor);
    float a = relief(d), b = relief(-d);
    grad += (a - b) * normalize(disk[i]) * (1.0 - 0.13 * float(i));
    level += a + b;
  }
  level *= 0.0625;
  float edge = max(s.rim, smoothstep(0.22, 1.92, length(grad)));
  float cold = 1.0 - smoothstep(0.23, 0.91, uWarmth);
  vec3 wire = mix(vec3(1.0, 0.61, 0.23), vec3(0.47, 0.89, 1.0), cold);
  vec3 aura = mix(vec3(0.84, 0.17, 0.28), vec3(0.12, 0.39, 0.82), cold);
  vec3 dusk = mix(vec3(0.29, 0.071, 0.45), vec3(0.084, 0.082, 0.41), cold);

  // Two depths along the sightline give the veil parallax even in empty sky.
  vec2 drift = uTime * vec2(0.046, -0.067);
  float vapor = s.vapor;
  float cloud = fbm(s.field * 0.16 - drift + vec2(1.9, -1.3) * vapor);
  float curtain = vapor * 1.26 + cloud * 0.7 + 0.084 * s.front.y;
  float ribbon = exp(-12.0 * abs(fract(curtain + 0.5) - 0.5));
  ribbon += 0.34 * thread(1.86 * curtain + 0.25 * cloud, 0.016);
  float field = 0.117 * s.viewDist + 0.17 * s.worldPos.y + 1.8 * cloud - 0.095 * uTime;
  float rings = thread(field, 0.018) + 0.39 * thread(field + 0.11, 0.009);
  float filament = thread(level * (4.8 + 3.7 * cold) + cloud + 0.13 * uTime, 0.025);
  float veil = smoothstep(2.0, 29.0, s.viewDist) * (0.52 + 0.48 * cold);
  vec3 ink = mix(y * vec3(0.11, 0.14, 0.31), src, 0.09 + 0.68 * smoothstep(0.45, 2.3, y));
  ink += veil * (dusk * vapor * vapor * 0.85 + mix(dusk, aura, cloud) * ribbon * 0.38);
  ink += mix(aura, wire, vapor) * rings * s.solid * (0.068 + 0.18 * level);
  return ink + mix(aura, wire, vapor) * edge * (0.056 + 0.14 * cloud + 0.10 * filament) + aura * filament * level * 0.12;
}
${S0}
${M0}
${P0}
${_0}
${I0}

// The HDR history's first seven alpha texels store camera back, eye and a
// negative validity flag. A reset supplies the raw scene (nonnegative alpha).
vec3 previousVector(int x) {
  return vec3(texelFetch(uPrevFrame, ivec2(x, 0), 0).a, texelFetch(uPrevFrame, ivec2(x+1, 0), 0).a,
              texelFetch(uPrevFrame, ivec2(x+2, 0), 0).a);
}
vec3 persist(vec3 col, vec3 worldPos, float hold, int mode) {
  if (uResolution.x < 7.0 || texelFetch(uPrevFrame, ivec2(6, 0), 0).a >= 0.0) return col;
  // A turn can cover dozens of pixels per frame. Follow all but a brush-width
  // of that displacement, leaving adjacent exposures overlapping in the mist.
  vec3 back = normalize(previousVector(0)), delta = worldPos - previousVector(3);
  vec3 right = normalize(cross(vec3(0, 1, 0), back)), up = cross(back, right);
  vec2 slope = vec2(dot(delta, right), dot(delta, up)) / max(0.01, -dot(delta, back));
  vec2 prev = 0.5 + 0.5 * slope / vec2(uInvProjection[0][0], uInvProjection[1][1]);
  vec2 travel = (prev - vUv) * uResolution;
  float speed = length(travel);
  vec2 drift = vec2(0.0, 0.42) + 0.57 * curl(vUv * vec2(5, 3) - uTime * 0.057);
  vec2 uv = prev - px * (travel * (6.0 / (6.0 + speed)) + drift);
  vec2 d = vec2(0.86, 0.51) * (1.8 + 1.4 * uMotion);
  vec2 a = d * px, b = vec2(-d.y, d.x) * px;
  vec3 old = (texture2D(uPrevFrame, uv).rgb * 2.0 + texture2D(uPrevFrame, uv + a).rgb
            + texture2D(uPrevFrame, uv - a).rgb + texture2D(uPrevFrame, uv + b).rgb
            + texture2D(uPrevFrame, uv - b).rgb) / 6.0;
  float y = luma(old), drop = y - luma(col);
  float gate = smoothstep(0.055, 0.39, y) * smoothstep(0.01, 0.16, drop);
  gate *= 1.0 - smoothstep(0.48, 0.50, max(abs(uv.x - 0.5), abs(uv.y - 0.5)));
  vec3 tint = mix(vec3(0.92, 0.94, 1.29), mode == 4 || mode == 7 ? vec3(0.68, 1.12, 1.06) : vec3(1.37, 0.92, 0.69), uWarmth);
  if (mode == 9) tint = nacre(uTime * 0.14 + vUv.x * 0.8 + vUv.y * 0.5) * 1.25;
  gate /= 1.0 + 0.62 * max(0.0, drop - 0.82);
  float boost = clamp(hold + 0.08 * uDreamWarp, 0.0, 0.92);
  return mix(col, mix(old, tint * y, mode == 9 ? 0.34 : 0.18), gate * mix(boost, 0.72, uMotion) * strength);
}

void main() {
  px = 1.0 / max(uResolution, vec2(1.0));
  periphery = smoothstep(0.08, 0.64, length(vUv - 0.5));
  int mode = int(floor(uFilterMode + 0.5));
  strength = clamp(uIntensity, 0.0, 1.0);
  vec3 src = scene(vUv), soft, col, worldPos;
  float radius = 0.012;
  vec3 halo = bloom(radius * uResolution.y, soft);
  float hold = 0.0;
  Surface s;
  bool hasSurface = false;
  if (mode < 2) {
    col = filmic(src);
  } else {
    s = surface(mode);
    hasSurface = true;
    worldPos = s.worldPos;
    strength *= 1.0 - 0.28 * uApproach * (1.0 - periphery) * (1.0 - smoothstep(2.0, 6.0, s.viewDist));
    if (mode == 3) { col = impasto(src, s); hold = 0.72; }
    else if (mode == 5) { col = palimpsest(src, s, halo); hold = 0.84; }
    else if (mode == 6) { col = phosphene(src, s); hold = 0.76; }
    else if (mode == 7) { col = shimmer(src, s, halo); hold = 0.82; }
    else if (mode == 9) { col = stargate(src, s, halo); hold = 0.89; }
    else if (mode == 10) { col = solarium(src, s, halo); hold = 0.80; }
    else if (mode == 11) { col = sumie(src, s, halo); hold = 0.76; }
    else if (mode == 13) { col = aerochrome(src, s, halo); hold = 0.82; }
    else if (mode == 18) { col = copperplateEtching(src, s, halo); hold = 0.68; }
    else if (mode == 19) { col = turnerStormlight(src, s, halo); hold = 0.80; }
    else if (mode == 20) { col = batikSilk(src, s, halo); hold = 0.76; }
    else if (mode == 21) { col = thermalAurora(src, s, halo); hold = 0.84; }
    else if (mode == 22) { col = chagallGouache(src, s, halo); hold = 0.74; }
    else if (mode == 23) { col = prismaticOilSlick(src, s, halo); hold = 0.85; }
    else if (mode == 32) { col = arrivalInkWash(src, s, halo); hold = 0.76; }
    else if (mode == 38) { col = bismuthIridescentPrism(src, s, halo); hold = 0.42; }
    else if (mode == 39) { col = astralGoldLeafWash(src, s, halo); hold = 0.34; }
    else if (mode == 40) { col = hyperChromaticAurora(src, s, halo); hold = 0.56; }
    else { col = crystallineBorealis(src, s, halo); hold = 0.78; }
  }
  if (uDreamWarp > 0.001) {
    vec2 centered = vUv - 0.5;
    float breathAng = 0.032 * sin(uTime * 0.42 + length(centered) * 5.2) * uDreamWarp * periphery;
    vec2 warpOff = px * vec2(cos(breathAng * 28.0), sin(breathAng * 28.0)) * (4.2 * uDreamWarp * periphery);
    vec3 chromaBreath = vec3(
      scene(vUv + warpOff).r,
      col.g,
      scene(vUv - warpOff).b
    );
    col = mix(col, max(col, chromaBreath * 1.08), 0.32 * uDreamWarp * periphery);
  }
  float cool = 1.0 - smoothstep(0.18, 0.88, uWarmth);
  vec3 tint = mix(vec3(1.05, 0.97, 0.89), vec3(0.70, 0.91, 1.11), cool);
  tint += vec3(0.08, 0.01, -0.04) * cos(1.92 * uBiomeMood);
  col = mix(src, col, strength);
  if (uPulseStrength > 0.001) {
    if (!hasSurface) s = surface(2);
    float distToWave = length(s.worldPos - uPulseOrigin) - uPulseRadius;
    float shell = exp(-distToWave * distToWave * 0.32) * uPulseStrength;
    float wake = exp(-max(0.0, -distToWave) * 0.22) * smoothstep(2.0, -0.5, distToWave) * uPulseStrength * 0.35;
    vec2 radial = normalize((vUv - 0.5) + vec2(1e-5, 0.0));
    vec3 refracted = scene(vUv + radial * px * (3.2 * shell * (1.0 - 0.4 * periphery)));
    vec3 warmTone = mix(vec3(1.0, 0.72, 0.36), vec3(0.68, 0.40, 1.0), 0.36 + 0.25 * s.vapor);
    vec3 coldTone = vec3(0.46, 0.86, 1.0);
    vec3 pulseTint = mix(warmTone, coldTone, max(uPulseCold, cool * 0.85));
    float contour = shell * (0.22 + 0.65 * s.rim + 0.28 * s.solid);
    col = mix(col, max(col, refracted * (1.0 + 0.16 * shell)), shell * 0.55);
    col += pulseTint * (contour * 0.52 + wake * (0.06 + 0.22 * s.rim));
  }
  col += halo * tint * (0.085 + strength * (mode == 1 ? 0.22 : 0.095) + 0.04 * uApproach);
  col *= 1.0 - periphery * (mode == 1 ? 0.60 : 0.43);
  if (mode >= 2) col = persist(col, worldPos, hold, mode);
  float alpha = 1.0;
  int x = int(gl_FragCoord.x);
  if (gl_FragCoord.y < 1.0 && x < 7)
    alpha = x < 3 ? uCameraWorld[2][x] : (x < 6 ? uCameraPos[x - 3] : -1.0);
  gl_FragColor = vec4(clamp(col, 0.0, 64.0), alpha);
}
`,z0=gr,L0=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uFiltered;
uniform sampler2D uRawScene;
uniform float uTime;
uniform float uSplitX;
uniform float uBlendMode;
uniform float uLoupeOn;
uniform vec2 uLoupeCenter;
uniform float uLoupeRadius;
uniform float uPrismFold;
uniform float uHueShift;
uniform float uAudioPulse;
uniform float uGrainAmt;
uniform float uApproach;
uniform vec2 uResolution;
${fr}

// Single-level render targets. Explicit LOD also keeps the sparse glass
// edge taps independent of derivatives across a portal seam.
vec3 glassTap(sampler2D frame, vec2 uv, vec2 disp) {
  vec3 c = textureLod(frame, clamp(uv, 0.001, 0.999), 0.0).rgb;
  if (dot(disp, disp) > 1e-14) {
    c.r = textureLod(frame, clamp(uv + disp, 0.001, 0.999), 0.0).r;
    c.b = textureLod(frame, clamp(uv - disp, 0.001, 0.999), 0.0).b;
  }
  return c;
}

vec2 turn(vec2 p, float angle) {
  float c = cos(angle), s = sin(angle);
  return mat2(c, s, -s, c) * p;
}

vec3 lensTap(sampler2D frame, vec2 uv, vec2 disp, int foldMode) {
  vec2 aspect = vec2(max(1.0, uResolution.x) / max(1.0, uResolution.y), 1.0);
  vec2 p = (uv - 0.5) * aspect;
  float r = length(p);
  if (foldMode == 4) {
    float mask = smoothstep(0.22, 0.34, length((vUv - 0.5) * aspect));
    if (mask == 0.0) return glassTap(frame, uv, disp);
    // Droste Infinite Portal. Translate in log radius, rotate the unit ray
    // directly (no angular branch cut), then exponentiate back to the scene.
    float depth = log(max(r, 1e-4) / 0.22) / 0.42 + 0.32 + 0.052 * sin(uTime * 0.37);
    float layer = floor(depth), phase = fract(depth);
    float twist = 0.20 + 0.105 * sin(uTime * 0.23);
    vec2 ray = turn(p / max(r, 1e-4), layer * twist + 0.06 * sin(uTime * 0.31));
    vec2 echo = ray * (0.25 * min(aspect.x, 1.0) * exp(0.42 * phase));
    float rim = exp(-980.0 * (phase - 0.94) * (phase - 0.94));
    rim *= 1.0 - smoothstep(0.97, 1.0, phase);
    vec2 fringe = disp + ray / aspect * (0.0024 * rim);
    vec3 portal = glassTap(frame, 0.5 + echo / aspect, fringe);
    // Crossfade into the adjacent scale before wrapping. Both sides of the
    // boundary then land on the same ray, at exactly the same magnification.
    if (phase > 0.88) {
      vec2 next = turn(echo, twist) * exp(-0.42);
      vec3 inner = glassTap(frame, 0.5 + next / aspect, fringe);
      portal = mix(portal, inner, smoothstep(0.88, 1.0, phase));
    }
    portal += rim * (0.018 + 0.12 * portal) * vec3(0.58, 0.88, 1.0);
    if (mask < 1.0) portal = mix(glassTap(frame, uv, disp), portal, mask);
    return portal;
  }
  if (foldMode == 5) {
    // Liquid IMAX Fisheye Dome. Map the diagonal to a 180-degree dome
    // with stereographic half-angle projection. Keep the corners pinned.
    float radius = clamp(2.0 * r / length(aspect), 1e-4, 1.0);
    float scale = tan(0.78539816 * radius) / radius;
    scale *= 0.84 + 0.16 * radius * radius;
    float edge = smoothstep(0.44, 1.0, radius);
    float breath = sin(8.0 * radius - uTime * 0.48 + 1.6 * sin(4.0 * p.y + uTime * 0.29));
    scale += 0.027 * edge * (1.0 - radius) * breath;
    vec2 fringe = (uv - 0.5) * (0.0042 * edge * edge);
    return glassTap(frame, 0.5 + (uv - 0.5) * scale, disp + fringe);
  }
  if (foldMode == 6) {
    // Hyperbolic Poincare Disk: smooth non-Euclidean dream curvature outside a clear navigable core.
    float diskR = 0.485 * min(aspect.x, 1.0) * 1.18;
    float rn = r / max(diskR, 1e-4);
    // Smooth minimum rounds the inversion cusp without moving the inner field.
    float inner = rn / max(0.5, 1.0 + 0.36 * (1.0 - rn * rn));
    float outer = 1.0 / max(rn, 0.5);
    float bevel = max(0.0, 1.0 - abs(inner - outer) / 0.14);
    float warp = min(inner, outer) - 0.035 * bevel * bevel;
    float swirlAng = 0.14 * smoothstep(0.32, 1.15, rn) * sin(uTime * 0.28 + rn * 2.4);
    vec2 dir = r > 1e-4 ? p / r : vec2(1.0, 0.0);
    vec2 mapped = turn(dir, swirlAng) * (warp * diskR);
    float dispersion = 0.0024 * smoothstep(0.45, 1.05, rn) + 0.0014 * smoothstep(0.0, 1.0, bevel);
    vec2 fringe = disp + (dir / aspect) * dispersion;
    vec3 hyp = glassTap(frame, 0.5 + mapped / aspect, fringe);
    float rimGlow = exp(-72.0 * (rn - 0.96) * (rn - 0.96));
    hyp += rimGlow * vec3(0.56, 0.84, 1.08) * 0.34;
    return hyp;
  }
  if (foldMode == 8) {
    // ✺ 8-Fold Cathedral Rose Mandala. Mirror into a 45° octant, then
    // reflect across its bisector. Distance to the cut stays in glass units.
    float mask = smoothstep(0.18, 0.44, r);
    if (mask == 0.0) return glassTap(frame, uv, disp);
    vec2 q = abs(turn(p, uTime * 0.039));
    q = vec2(max(q.x, q.y), min(q.x, q.y));
    vec2 petal = turn(q, -0.39269908);
    float seam = abs(petal.y);
    float bevel = exp(-seam * 158.0);
    float roll = 0.23 * sin(0.17 * uTime) + 0.34 * (r - 0.44);
    vec2 pane = vec2(0.76 * (petal.x - 0.32), 1.24 * seam - 0.11);
    vec2 ray = turn(pane, roll);
    vec2 fringe = turn(vec2(0.0, 0.0034 * bevel), roll);
    vec3 rose = glassTap(frame, 0.5 + ray / aspect, disp + fringe / aspect);
    rose += vec3(0.70, 0.89, 1.0) * (0.038 + 0.19 * rose) * bevel;
    if (mask < 1.0) rose = mix(glassTap(frame, uv, disp), rose, mask);
    return rose;
  }
  if (foldMode == 9) {
    // ◌ Gravitational Einstein-Ring Warp. The signed point-mass lens
    // equation reverses the inner image and stretches it along the ring.
    float mask = smoothstep(0.19, 0.29, r);
    if (mask == 0.0) return glassTap(frame, uv, disp);
    float einstein = 0.34 + 0.006 * sin(uTime * 0.41);
    vec2 source = p * (1.0 - einstein * einstein / (r * r));
    vec3 arc = glassTap(frame, 0.5 + source / aspect, disp);
    float offset = r - einstein;
    float width = max(0.0016, 1.0 / max(uResolution.y, 1.0));
    float core = exp(-abs(offset) / width);
    float halo = exp(-abs(offset) * 76.0);
    vec3 film = mix(vec3(0.28, 0.86, 1.0), vec3(1.0, 0.73, 0.31), smoothstep(-0.004, 0.004, offset));
    arc += film * (0.12 + 0.32 * arc) * (core + 0.16 * halo);
    if (mask < 1.0) arc = mix(glassTap(frame, uv, disp), arc, mask);
    return arc;
  }
  // Keep the aperture fixed on screen when the loupe displaces the sample.
  float sampleRadius = max(r, 1e-4);
  if (foldMode >= 10 && uLoupeOn > 0.5) r = length((vUv - 0.5) * aspect);
  if (foldMode == 10) {
    // ⧖ Möbius Spiral Ribbon. Project the half-twist as sin²(phase / 2)
    // so the two faces meet smoothly without an angular branch cut.
    float mask = smoothstep(0.24, 0.40, r);
    if (mask == 0.0) return glassTap(frame, uv, disp);
    vec2 dir = p / sampleRadius;
    float depth = log(sampleRadius / 0.30);
    float breath = sin(0.24 * uTime);
    vec2 phase = turn(dir, -6.4 * depth + 0.17 * breath);
    float fold = 0.5 - 0.5 * phase.x;
    float shear = (0.18 + 0.04 * breath) * phase.y;
    vec2 ray = turn(dir, 1.72 * depth + shear);
    // Mirror in radius, keeping both turnarounds inside the short edge.
    float radius = min(aspect.x, 1.0) * (0.21 + 0.26 * fold);
    vec2 ribbonUv = mix(uv, 0.5 + ray * radius / aspect, mask);
    float horizon = phase.y * sampleRadius * 0.154;
    float glint = exp(-abs(horizon) * 440.0) * (1.0 - fold);
    vec2 fringe = ray * (0.0007 + 0.0021 * glint) * mask / aspect;
    vec3 ribbon = glassTap(frame, ribbonUv, disp + fringe);
    vec3 film = mix(vec3(0.62, 0.39, 1.0), vec3(1.0, 0.74, 0.32), smoothstep(-0.003, 0.003, horizon));
    return ribbon + film * (0.064 + 0.23 * ribbon) * glint * mask;
  }
  if (foldMode == 11) {
    // ✧ 12-Facet Crystal Prism. Measure the arris in the facet's local
    // plane so the bevel stays hairline-thin right out to the corners.
    float mask = smoothstep(0.26, 0.42, r);
    if (mask == 0.0) return glassTap(frame, uv, disp);
    const float sector = 0.52359878;
    float angle = sector * floor(atan(p.y, p.x) / sector + 0.5);
    vec2 axis = vec2(cos(angle), sin(angle));
    float depth = dot(p, axis);
    float side = dot(p, vec2(-axis.y, axis.x));
    float seam = abs(0.25881905 * depth - 0.96592583 * abs(side));
    float bevel = exp(-seam * 690.0);
    float breath = 0.5 + 0.5 * sin(uTime * 0.41);
    float tilt = 0.095 + 0.27 * (depth - 0.34) + 0.009 * breath;
    vec2 pane = 0.5 + 0.96 * p / aspect;
    float spread = 0.0016 + 0.0022 * bevel;
    vec2 facetFringe = axis * spread / aspect;
    vec3 crystal = glassTap(frame, pane - axis * tilt / aspect, disp + facetFringe);
    // Integrate the neighbouring face only where the cut crosses a pixel.
    float coverage = 0.5 * (1.0 - smoothstep(0.0, 0.8, seam * uResolution.y));
    if (coverage > 0.0) {
      vec2 next = turn(axis, sign(side) * sector);
      float nextTilt = tilt + 0.27 * dot(p, next - axis);
      vec3 adjacent = glassTap(frame, pane - next * nextTilt / aspect, disp + next * spread / aspect);
      crystal = mix(crystal, adjacent, coverage);
    }
    float lip = exp(-abs(depth - 0.385) * 560.0);
    float gleam = 0.78 + 0.22 * sin(uTime * 0.41 + 2.0 * angle);
    crystal += vec3(0.84, 0.93, 1.0) * (0.052 + 0.21 * crystal) * (bevel + 0.42 * lip) * gleam;
    if (mask < 1.0) crystal = mix(glassTap(frame, uv, disp), crystal, mask);
    return crystal;
  } else if (foldMode == 13) {
    // 13 · Chromatic Diamond Split-Prism: 3-way diamond refractive split with golden/cyan/rose peripheral caustics
    float mask = smoothstep(0.22, 0.44, r);
    if (mask == 0.0) return glassTap(frame, uv, disp);
    float dia = abs(p.x) + abs(p.y);
    float bevel = exp(-abs(fract(dia * 3.2 - uTime * 0.08) - 0.5) * 62.0);
    vec2 dir = p / max(r, 1e-4);
    vec2 offA = dir * (0.036 * mask) / aspect;
    vec2 offB = vec2(-dir.y, dir.x) * (0.028 * mask) / aspect;
    vec3 base = glassTap(frame, uv, disp);
    vec3 split = vec3(
      glassTap(frame, clamp(uv - offA + offB * 0.5, 0.002, 0.998), disp).r,
      glassTap(frame, clamp(uv + offB * 0.35, 0.002, 0.998), disp).g,
      glassTap(frame, clamp(uv + offA - offB * 0.5, 0.002, 0.998), disp).b
    );
    split += vec3(1.0, 0.86, 0.62) * bevel * 0.16 * mask;
    return mix(base, split, mask * 0.88);
  } else if (foldMode == 14) {
    // 14 · Liquid Mercury Mirror-Ball: spherical reflective mercury-drop refraction with chromatic caustic horizon
    float mask = smoothstep(0.24, 0.46, r);
    if (mask == 0.0) return glassTap(frame, uv, disp);
    float dome = sqrt(max(0.02, 1.0 - min(0.96, r * r * 1.45)));
    vec2 dir = p / max(r, 1e-4);
    float ripple = 0.014 * sin(r * 22.0 - uTime * 1.3) * cos(atan(p.y, p.x) * 4.0 + uTime * 0.5);
    vec2 reflUv = clamp(0.5 + dir * (0.18 + 0.34 * (1.0 - dome) + ripple) / aspect, 0.002, 0.998);
    vec2 fringe = dir * (0.0046 * mask) / aspect;
    vec3 merc = glassTap(frame, reflUv, disp + fringe);
    float rimGlint = exp(-abs(r - 0.36) * 58.0) * (0.65 + 0.35 * sin(atan(p.y, p.x) * 3.0 - uTime * 0.8));
    merc = mix(merc, merc * 1.18 + vec3(0.76, 0.90, 1.0) * (0.18 * rimGlint), mask);
    return mix(glassTap(frame, uv, disp), merc, mask * 0.92);
  }
  return glassTap(frame, uv, disp);
}

// Keep the comparison wipe and the magnifier registered to screen space.
vec3 sampleBlit(vec2 uv, int foldMode) {
  vec2 cUv = clamp(uv, 0.001, 0.999);
  vec3 raw = lensTap(uRawScene, cUv, vec2(0.0), foldMode) * (1.0 - (uBlendMode > 0.5 ? 0.0 : 0.21) * smoothstep(0.16, 0.7, length(cUv - 0.5)));
  if (uLoupeOn > 0.5) {
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 dp = (cUv - uLoupeCenter) * vec2(aspect, 1.0);
    float r = length(dp);
    float rad = max(0.14, uLoupeRadius);
    if (r < rad) {
      // Subtle convex Zeiss optical magnification + edge chromatic dispersion inside the Magic Loupe
      float rn = r / rad;
      vec2 lensUv = clamp(uLoupeCenter + (dp * (0.90 + 0.10 * rn * rn)) / vec2(aspect, 1.0), 0.001, 0.999);
      vec2 disp = (dp / max(r, 1e-4)) * (0.0032 * rn * rn) / vec2(aspect, 1.0);
      vec3 filt = lensTap(uFiltered, lensUv, disp, foldMode);
      float rimCoat = smoothstep(0.84, 1.0, rn);
      filt += vec3(0.14, 0.24, 0.30) * rimCoat * 0.42;
      float edgeMask = 1.0 - smoothstep(rad - 0.004, rad, r);
      return mix(raw, filt, edgeMask);
    }
    return raw;
  }
  vec3 filt = lensTap(uFiltered, cUv, vec2(0.0), foldMode);
  float mixT = uBlendMode > 0.5
    ? clamp(1.0 - uSplitX + 0.045 * sin(uTime * 0.48 + length(cUv - 0.5) * 4.5), 0.0, 1.0)
    : step(uSplitX, cUv.x);
  return mix(raw, filt, mixT);
}

vec3 sampleBlit(vec2 uv) { return sampleBlit(uv, 0); }

vec3 rotateHue(vec3 col, float angle) {
  float c = cos(angle), s = sin(angle);
  vec3 k = vec3(0.57735027);
  vec3 rotated = col * c + cross(k, col) * s + k * dot(k, col) * (1.0 - c);
  return max(rotated, vec3(0.0));
}

void main() {
  int foldMode = int(floor(uPrismFold + 0.5));
  vec3 col = sampleBlit(vUv, foldMode);
  if (foldMode == 1 || foldMode == 2) {
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
    float r = length(p);
    float petals = foldMode == 1 ? 3.0 : 6.0;
    float sector = 6.2831853 / petals;
    float ang = atan(p.y, p.x + 1e-5) + uTime * (foldMode == 1 ? 0.055 : 0.075);
    float folded = abs(mod(ang, sector) - sector * 0.5);
    vec2 fUv = 0.5 + vec2(cos(folded), sin(folded)) * (r * (0.94 + 0.04 * sin(uTime * 0.45 + r * 4.0))) / vec2(aspect, 1.0);
    vec2 chroma = vec2(-sin(folded), cos(folded)) * (0.0045 * smoothstep(0.15, 0.65, r));
    vec3 kal = vec3(sampleBlit(fUv + chroma).r, sampleBlit(fUv).g, sampleBlit(fUv - chroma).b);
    float mask = smoothstep(0.14, 0.46, r);
    col = mix(col, mix(kal, max(col * 0.72, kal), 0.58), mask * (foldMode == 1 ? 0.78 : 0.88));
  } else if (foldMode == 3) {
    // Escher Horizon Fold: sky & flooded mirror sea invert softly into a double-horizon dream
    float wave = 0.011 * sin(vUv.y * 9.5 + uTime * 0.48) + 0.007 * cos(vUv.x * 6.5 - uTime * 0.34);
    vec2 invUv = vec2(vUv.x + wave, 1.0 - vUv.y);
    vec3 inv = vec3(
      sampleBlit(invUv + vec2(0.0028, 0.0)).r,
      sampleBlit(invUv).g,
      sampleBlit(invUv - vec2(0.0028, 0.0)).b
    );
    float edge = smoothstep(0.08, 0.42, abs(vUv.y - 0.5));
    col = mix(col, max(col * 0.86, inv * 0.88), edge * 0.68);
  }
  if (abs(uHueShift) > 0.001) {
    float lumaPre = dot(col, vec3(0.2126, 0.7152, 0.0722));
    // Protect ultra-bright white highlights and pure dark shadows while rotating midtone chroma cleanly
    float midMask = smoothstep(0.02, 0.14, lumaPre) * (1.0 - 0.55 * smoothstep(1.1, 3.2, lumaPre));
    vec3 shifted = rotateHue(col, uHueShift);
    col = mix(col, shifted, midMask);
  }
  float y = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float audioBreath = 1.0 + 0.14 * uAudioPulse * smoothstep(0.14, 1.0, y);
  gl_FragColor = vec4(col * (1.0 + 0.065 * uApproach * smoothstep(0.18, 1.1, y)) * audioBreath, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>

  vec2 p = floor(gl_FragCoord.xy) + mod(floor(uTime * 18.0), 4096.0) * vec2(3.17, 7.31);
  float grain = (hash21(p) + hash21(p + 18.37) - 1.0) * 0.7;
  gl_FragColor.rgb += grain * uGrainAmt * smoothstep(0.0, 0.09, y);
  float distancePx = abs(vUv.x - uSplitX) * uResolution.x;
  if (uLoupeOn > 0.5) {
    float aspect = uResolution.x / max(1.0, uResolution.y);
    vec2 dp = (vUv - uLoupeCenter) * vec2(aspect, 1.0);
    float r = length(dp);
    float rad = max(0.14, uLoupeRadius);
    float ringDist = abs(r - rad) * uResolution.y;
    if (ringDist < 2.2) {
      float ringA = clamp(1.0 - ringDist / 2.2, 0.0, 1.0);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0, 0.896, 0.69), ringA * 0.92);
    }
    // Engraved rotating 36-tick Zeiss bezel just outside the glass lens rim
    float outerBand = smoothstep(rad + 0.002, rad + 0.004, r) * (1.0 - smoothstep(rad + 0.011, rad + 0.014, r));
    if (outerBand > 0.01) {
      float ang = atan(dp.y, dp.x + 1e-5) + uTime * 0.06;
      float tick = exp(-pow(abs(fract(ang * 5.729578) - 0.5), 2.0) * 160.0);
      float cardinal = exp(-pow(abs(fract(ang * 0.63662) - 0.5), 2.0) * 240.0);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.74, 0.92, 1.0), outerBand * tick * 0.55);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0, 0.88, 0.64), outerBand * cardinal * 0.85);
    }
  } else if (uBlendMode < 0.5 && uSplitX > 0.005 && distancePx < 1.2) {
    float coverage = max(0.0, 1.0 - distancePx) + 0.085 * (1.0 - smoothstep(0.0, 1.2, distancePx));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(1.0, 0.896, 0.69), min(coverage, 1.0));
  }
}
`,$t={filmic_clean:0,impasto_reverie:3,lucid_palimpsest:5,velvet_phosphene:6,shimmer_refraction:7,abyssal_stargate:9,melting_solarium:10,bioluminescent_sumie:11,aerochrome_kirlian:13,copperplate_etching:18,turner_stormlight:19,batik_silk:20,thermal_aurora:21,chagall_gouache:22,prismatic_soapfilm:23,crystalline_borealis:25,arrival_ink_wash:32,bismuth_iridescent_prism:38,astral_gold_leaf_wash:39,hyper_chromatic_aurora:40},$0={drowned_cathedral:1,last_meridian:3,astral_glass:5,solaris_mirror_atoll:10,mycelium_star_forest:12,sunken_aqueduct_escher:13,floating_cloud_temple:15,coral_glass_reef:16,amber_sakura_observatory:18,trisol_syzygy_plain:21,sophon_sky_lattice:22,brutalist_desert_cathedral:24,two_d_foil_horizon:25,acoustic_monolith_fog:26,gargantua_tidal_pier:27,prismatic_shimmer_glade:29,bismuth_eclipse_sanctum:35},E0={blood_eclipse:{fogHex:2493460,bgHex:1246474,densityScale:1.08,sunHex:16734780,sunIntensity:3.4,hemiSkyHex:16752008,hemiGroundHex:3870744,hemiIntensity:.78,waterTintHex:1705741,waterGlowHex:16739914},ultraviolet_midnight:{fogHex:1183532,bgHex:460055,densityScale:.96,sunHex:9995007,sunIntensity:3.1,hemiSkyHex:10794239,hemiGroundHex:2036802,hemiIntensity:.84,waterTintHex:657698,waterGlowHex:8293631},golden_hour:{fogHex:3022614,bgHex:1642506,densityScale:.92,sunHex:16762478,sunIntensity:3.7,hemiSkyHex:16770232,hemiGroundHex:4992281,hemiIntensity:.92,waterTintHex:1970956,waterGlowHex:16763256},glacial_cryo:{fogHex:1122348,bgHex:463130,densityScale:1.05,sunHex:11067647,sunIntensity:3,hemiSkyHex:13168383,hemiGroundHex:1583930,hemiIntensity:.86,waterTintHex:595488,waterGlowHex:9099519},opalescent_dawn:{fogHex:2628652,bgHex:1314332,densityScale:.9,sunHex:16758996,sunIntensity:3.2,hemiSkyHex:16769776,hemiGroundHex:3680328,hemiIntensity:.96,waterTintHex:1577250,waterGlowHex:15120639}};function le(t,e,a){return Math.max(e,Math.min(a,t))}class R0{container;callbacks;renderer;scene=new qt;camera=new $o(58,16/9,.08,360);sun=new Is(16760694,3.2);hemi=new Li(16047553,3877930,.72);fog=new Ro(1774872,.022);water;waterMat;supportsHalfFloat;sceneTarget;fbTargets;leftTarget=null;leftFilterId="raw";fbReadIdx=0;feedbackPrimed=!1;lastW=0;lastH=0;lastDpr=0;glideAngle=0;glideWeight=0;postScene=new qt;postCam=new Ri(-1,1,1,-1,0,1);postMat;postGeo=new W(2,2);blitScene=new qt;blitMat;rig=null;atmosphereFx;currentLayout="open_hub";filterId="velvet_phosphene";intensity01=.82;splitX=0;blendModeOn=!1;quadMatrixOn=!1;quadFilters=["filmic_clean","velvet_phosphene","thermal_aurora","hyper_chromatic_aurora"];prismFold=0;loupeOn=!1;loupeRadius=.285;loupeTarget=new st(.5,.5);loupeSmooth=new st(.5,.5);timeScale=1;worldTime=0;chromaDriftOn=!1;hueShiftDeg=0;lightMood="default";moodCycleOn=!1;moodCycleTimer=0;lightTarget={fogColor:new A(724504),bgColor:new A(461330),sunColor:new A(16768936),hemiSky:new A(10205400),hemiGround:new A(2629156),waterTint:new A(1317676),waterGlow:new A(2372680),fogDensity:.02,sunIntensity:2.2,hemiIntensity:.8};warmth01=.9;mirrorPruned=!1;reducedMotion=!1;autoGlide=!1;touchWalkForward=!1;glideDir=-1;pulseAge=-1;pulseOrigin=new ue;pulseCold=0;dreamWarpOn=!1;dreamWarpAmt=0;camRigMode="eye";curCamExtraY=0;curCamPitchBias=0;posX=0;posZ=0;yaw=0;pitch=.04;prevPosX=0;prevPosZ=0;prevYaw=0;prevPitch=0;motionEnergy=0;stride=0;keys=new Set;dragging=!1;dragLastX=0;dragLastY=0;dragMovedPx=0;raycaster=new sn;waterPlane=new an(new ue(0,1,0),0);echoCooldowns=new Map;lastNearbyLandmarkId=null;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();onKeyDownBound=e=>this.handleKeyDown(e);onKeyUpBound=e=>this.handleKeyUp(e);onBlurBound=()=>{this.keys.clear(),this.dragging=!1};onPointerDownBound=e=>this.handlePointerDown(e);onPointerMoveBound=e=>this.handlePointerMove(e);onPointerUpBound=e=>{const a=this.dragging;this.dragging=!1,a&&this.active&&this.dragMovedPx<6&&this.triggerClickRipple(e)};onWheelBound=e=>{!this.active||!this.loupeOn||(e.preventDefault(),this.loupeRadius=le(this.loupeRadius-Math.sign(e.deltaY)*.022,.16,.42),this.blitMat.uniforms.uLoupeRadius.value=this.loupeRadius)};constructor(e,a={}){this.container=e,this.callbacks=a,this.renderer=new zo({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.toneMapping=Lo,this.renderer.toneMappingExposure=1.06,this.renderer.domElement.className="vs-canvas vs-walk-canvas",Object.assign(this.renderer.domElement.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",cursor:"grab"}),this.container.appendChild(this.renderer.domElement),this.scene.fog=this.fog,this.scene.add(this.sun,this.hemi);const s=this.renderer.getContext();this.supportsHalfFloat=!!(s.getExtension("EXT_color_buffer_half_float")||s.getExtension("EXT_color_buffer_float"));const o=this.supportsHalfFloat?si:na;this.water=new mn(new W(360,360),{textureWidth:768,textureHeight:448,multisample:0,shader:{uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uRain:{value:0},uWarmth:{value:this.warmth01},uDreamSheen:{value:.7},uWaterTint:{value:new A(.44,.56,.66)},uWaterGlow:{value:new A(.014,.024,.036)},uFogColor:{value:new A(1774872)},uFogDensity:{value:.022},uPulseOrigin:{value:new ue},uPulseRadius:{value:0},uPulseStrength:{value:0},uPulseCold:{value:0}},vertexShader:C0,fragmentShader:T0}}),this.supportsHalfFloat||(this.water.getRenderTarget().texture.type=na),this.water.rotation.x=-Math.PI/2,this.waterMat=this.water.material,this.scene.add(this.water),this.atmosphereFx=k0(),this.scene.add(this.atmosphereFx.root);const i=new on(1280,720);i.type=rn,i.format=nn,i.minFilter=ai,i.magFilter=ai,this.sceneTarget=new la(1280,720,{type:o,samples:0,minFilter:tt,magFilter:tt,depthTexture:i});const r=()=>new la(1280,720,{type:o,samples:0,minFilter:tt,magFilter:tt,depthBuffer:!1,stencilBuffer:!1});this.fbTargets=[r(),r()],this.postMat=new ke({uniforms:{uFrame:{value:this.sceneTarget.texture},uDepth:{value:this.sceneTarget.depthTexture},uPrevFrame:{value:this.fbTargets[0].texture},uTime:{value:0},uFilterMode:{value:$t[this.filterId]},uIntensity:{value:this.intensity01},uWarmth:{value:this.warmth01},uApproach:{value:0},uBiomeMood:{value:0},uMotion:{value:0},uNear:{value:this.camera.near},uFar:{value:this.camera.far},uInvProjection:{value:new Pe},uCameraWorld:{value:new Pe},uCameraPos:{value:new ue},uResolution:{value:new st(1280,720)},uPulseOrigin:{value:new ue},uPulseRadius:{value:0},uPulseStrength:{value:0},uPulseCold:{value:0},uDreamWarp:{value:0}},vertexShader:gr,fragmentShader:A0,depthTest:!1,depthWrite:!1}),this.postScene.add(new U(this.postGeo,this.postMat)),this.blitMat=new ke({uniforms:{uFiltered:{value:this.fbTargets[1].texture},uRawScene:{value:this.sceneTarget.texture},uTime:{value:0},uSplitX:{value:this.splitX},uBlendMode:{value:0},uLoupeOn:{value:0},uLoupeCenter:{value:new st(.5,.5)},uLoupeRadius:{value:.285},uPrismFold:{value:0},uHueShift:{value:0},uAudioPulse:{value:0},uGrainAmt:{value:.028},uApproach:{value:0},uResolution:{value:new st(1280,720)}},vertexShader:z0,fragmentShader:L0,depthTest:!1,depthWrite:!1}),this.blitScene.add(new U(this.postGeo,this.blitMat)),this.bindEvents(),this.resize()}resetFeedbackBuffers(){this.feedbackPrimed=!1}loadScene(e,a,s=!1){if(this.disposed)return;const o=s&&this.rig!==null&&this.currentLayout===e;this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.currentLayout=e;const i=v0(e,a);this.rig=i,this.scene.add(i.root);const r=i.fogConfig;this.fog.color.setHex(r.color),this.fog.density=r.density,this.scene.background=new A(r.background),this.sun.color.setHex(r.sunColor),this.sun.intensity=r.sunIntensity,this.sun.position.set(r.sunPosition[0],r.sunPosition[1],r.sunPosition[2]),this.hemi.color.setHex(r.hemiSky),this.hemi.groundColor.setHex(r.hemiGround),this.hemi.intensity=r.hemiIntensity,this.waterMat.uniforms.uWaterTint.value.copy(r.waterTint),this.waterMat.uniforms.uWaterGlow.value.copy(r.waterGlow),this.waterMat.uniforms.uFogColor.value.setHex(r.color),this.waterMat.uniforms.uFogDensity.value=r.density,this.waterMat.uniforms.uRain.value=0,this.postMat.uniforms.uBiomeMood.value=$0[a],i.setWarmth(this.warmth01),this.applyLightMoodToScene(!0),i.setMirrorPruned(this.mirrorPruned),this.echoCooldowns.clear(),o?this.resetFeedbackBuffers():this.resetPosition()}getLandmarks(){return this.rig?.landmarks??[]}resetPosition(){const e=this.rig?.landmarks.find(a=>a.id==="spawn")??this.rig?.landmarks[0];e?this.teleportToPoint(e):(this.posX=0,this.posZ=this.currentLayout==="open_hub"?0:40,this.yaw=0,this.pitch=.04),this.resetCameraHistory()}teleportTo(e){const a=this.rig?.landmarks.find(s=>s.id===e);a&&(this.teleportToPoint(a),this.resetCameraHistory())}getPose(){return{x:this.posX,z:this.posZ,yaw:this.yaw,pitch:this.pitch}}setPose(e,a,s,o,i=!1){const r=this.clampWalkPosition(e,a);this.stride+=Math.hypot(r.x-this.posX,r.z-this.posZ),this.posX=r.x,this.posZ=r.z,this.yaw=s,this.pitch=le(o,-.95,1.05),i&&this.resetCameraHistory()}resetCameraHistory(){this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch,this.motionEnergy=0,this.alignGlide(),this.resetFeedbackBuffers()}teleportToPoint(e){this.posX=e.position.x,this.posZ=e.position.z;const a=e.lookAt.x-e.position.x,s=e.lookAt.z-e.position.z;this.yaw=Math.atan2(-a,-s);const o=Math.max(.5,Math.hypot(a,s)),i=e.lookAt.y-(this.rig?this.rig.getFloorElevation(this.posX,this.posZ)+1.68:1.75);this.pitch=le(Math.atan2(i,o),-.45,.45)}setFilter(e){this.filterId=e;const a=$t[e];this.postMat.uniforms.uFilterMode.value=a;const s=a>=2;this.waterMat.uniforms.uDreamSheen.value=s?this.intensity01:0,this.blitMat.uniforms.uGrainAmt.value=a===3?.022:a===6?.026:.03,this.resetFeedbackBuffers()}setIntensity(e){this.intensity01=le(e,0,1),this.postMat.uniforms.uIntensity.value=this.intensity01;const a=$t[this.filterId]>=2;this.waterMat.uniforms.uDreamSheen.value=a?this.intensity01:0}setSplitCompare(e,a=!1){this.splitX=le(e,0,1),this.blendModeOn=a,this.blitMat.uniforms.uSplitX.value=this.splitX,this.blitMat.uniforms.uBlendMode.value=a?1:0}setQuadMatrix(e,a){this.quadMatrixOn=e,a&&(this.quadFilters=[...a]),this.resetFeedbackBuffers()}isQuadMatrix(){return this.quadMatrixOn}getQuadFilters(){return[...this.quadFilters]}setAtmosphereFx(e){this.disposed||this.atmosphereFx.setMode(e)}getAtmosphereFx(){return this.atmosphereFx.getMode()}setPrismFold(e){this.prismFold=e,this.blitMat.uniforms.uPrismFold.value=e}getPrismFold(){return this.prismFold}setChromaDrift(e){this.chromaDriftOn=e,e||(this.blitMat.uniforms.uHueShift.value=this.hueShiftDeg*Math.PI/180)}isChromaDrift(){return this.chromaDriftOn}setHueShift(e){this.hueShiftDeg=(e%360+360)%360,this.chromaDriftOn||(this.blitMat.uniforms.uHueShift.value=this.hueShiftDeg*Math.PI/180)}getHueShift(){return this.hueShiftDeg}setSplitLeftFilter(e){if(!this.disposed&&(this.leftFilterId=e,e!=="raw"&&!this.leftTarget)){const a=this.supportsHalfFloat?si:na;this.leftTarget=new la(this.sceneTarget.width,this.sceneTarget.height,{type:a,samples:0,minFilter:tt,magFilter:tt,depthBuffer:!1,stencilBuffer:!1})}}setLightMood(e,a=!1){this.disposed||(this.lightMood=e,this.applyLightMoodToScene(a))}getLightMood(){return this.lightMood}setMoodCycle(e){this.moodCycleOn=e,e&&(this.moodCycleTimer=0)}isMoodCycle(){return this.moodCycleOn}applyLightMoodToScene(e=!1){if(!this.rig)return;const a=this.rig.fogConfig,s=this.lightTarget;if(this.lightMood==="default")s.fogColor.setHex(a.color),s.fogDensity=a.density,s.bgColor.setHex(a.background),s.sunColor.setHex(a.sunColor),s.sunIntensity=a.sunIntensity,s.hemiSky.setHex(a.hemiSky),s.hemiGround.setHex(a.hemiGround),s.hemiIntensity=a.hemiIntensity,s.waterTint.copy(a.waterTint),s.waterGlow.copy(a.waterGlow);else{const o=E0[this.lightMood];s.fogColor.setHex(o.fogHex),s.fogDensity=a.density*o.densityScale,s.bgColor.setHex(o.bgHex),s.sunColor.setHex(o.sunHex),s.sunIntensity=o.sunIntensity,s.hemiSky.setHex(o.hemiSkyHex),s.hemiGround.setHex(o.hemiGroundHex),s.hemiIntensity=o.hemiIntensity,s.waterTint.setHex(o.waterTintHex),s.waterGlow.setHex(o.waterGlowHex)}e&&(this.fog.color.copy(s.fogColor),this.fog.density=s.fogDensity,this.scene.background instanceof A?this.scene.background.copy(s.bgColor):this.scene.background=s.bgColor.clone(),this.sun.color.copy(s.sunColor),this.sun.intensity=s.sunIntensity,this.hemi.color.copy(s.hemiSky),this.hemi.groundColor.copy(s.hemiGround),this.hemi.intensity=s.hemiIntensity,this.waterMat.uniforms.uWaterTint.value.copy(s.waterTint),this.waterMat.uniforms.uWaterGlow.value.copy(s.waterGlow),this.waterMat.uniforms.uFogColor.value.copy(s.fogColor),this.waterMat.uniforms.uFogDensity.value=s.fogDensity)}stepLightMoodCrossfade(e){if(!this.rig)return;if(this.moodCycleOn&&!this.reducedMotion&&this.timeScale>0&&(this.moodCycleTimer+=e*this.timeScale,this.moodCycleTimer>=6.5)){this.moodCycleTimer-=6.5;const o=["default","opalescent_dawn","golden_hour","blood_eclipse","ultraviolet_midnight","glacial_cryo"],i=o.indexOf(this.lightMood);this.lightMood=o[(i+1)%o.length],this.applyLightMoodToScene(!1)}const a=this.lightTarget,s=1-Math.exp(-3.4*e);this.fog.color.lerp(a.fogColor,s),this.fog.density+=(a.fogDensity-this.fog.density)*s,this.scene.background instanceof A&&this.scene.background.lerp(a.bgColor,s),this.sun.color.lerp(a.sunColor,s),this.sun.intensity+=(a.sunIntensity-this.sun.intensity)*s,this.hemi.color.lerp(a.hemiSky,s),this.hemi.groundColor.lerp(a.hemiGround,s),this.hemi.intensity+=(a.hemiIntensity-this.hemi.intensity)*s,this.waterMat.uniforms.uWaterTint.value.lerp(a.waterTint,s),this.waterMat.uniforms.uWaterGlow.value.lerp(a.waterGlow,s),this.waterMat.uniforms.uFogColor.value.copy(this.fog.color),this.waterMat.uniforms.uFogDensity.value=this.fog.density}setWarmth(e){this.warmth01=le(e/100,0,1),this.postMat.uniforms.uWarmth.value=this.warmth01,this.waterMat.uniforms.uWarmth.value=this.warmth01,this.atmosphereFx.setWarmth(this.warmth01),this.rig?.setWarmth(this.warmth01),this.applyLightMoodToScene(!0)}setMirrorPruned(e){this.mirrorPruned=e,this.rig?.setMirrorPruned(e)}setAutoGlide(e){e&&!this.autoGlide&&this.alignGlide(),this.autoGlide=e}alignGlide(){this.glideAngle=Math.hypot(this.posX,this.posZ)<.1?this.yaw+Math.PI:Math.atan2(this.posX,this.posZ)}isAutoGlide(){return this.autoGlide}setTouchWalk(e){this.touchWalkForward=e}setDreamWarp(e){this.dreamWarpOn=e}isDreamWarp(){return this.dreamWarpOn}setCameraRigMode(e){this.camRigMode=e}getCameraRigMode(){return this.camRigMode}setLoupeMode(e){this.loupeOn=e,this.blitMat.uniforms.uLoupeOn.value=e?1:0}isLoupeMode(){return this.loupeOn}setLoupeCenter(e,a){this.loupeTarget.set(le(e,.08,.92),le(a,.12,.88)),this.loupeSmooth.copy(this.loupeTarget),this.blitMat.uniforms.uLoupeCenter.value.copy(this.loupeSmooth)}setTimeScale(e){this.timeScale=le(e,0,3)}getTimeScale(){return this.timeScale}triggerMemoryPulse(e,a=!1){this.pulseAge=0,this.pulseCold=a?1:0,e?this.pulseOrigin.set(e.x,e.y,e.z):(this.pulseOrigin.copy(this.camera.position),this.pulseOrigin.y=Math.max(1.2,this.pulseOrigin.y)),this.waterMat.uniforms.uPulseOrigin.value.copy(this.pulseOrigin),this.postMat.uniforms.uPulseOrigin.value.copy(this.pulseOrigin),this.waterMat.uniforms.uPulseCold.value=this.pulseCold,this.postMat.uniforms.uPulseCold.value=this.pulseCold}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.resetFeedbackBuffers(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.rafId=0,this.onBlurBound(),this.touchWalkForward=!1,this.renderer.domElement.style.cursor="grab"))}resize(e=!1){if(this.disposed||!e&&!this.active&&this.lastW>0)return;const a=Math.max(1,this.container.clientWidth||window.innerWidth||1280),s=Math.max(1,this.container.clientHeight||window.innerHeight||720),o=Math.min(window.devicePixelRatio||1,1.5);if(a===this.lastW&&s===this.lastH&&o===this.lastDpr)return;this.lastW=a,this.lastH=s,this.lastDpr=o,this.renderer.setDrawingBufferSize(a,s,o),this.camera.aspect=a/s,this.camera.updateProjectionMatrix();const i=a*o,r=s*o,n=Math.min(1,1680/Math.max(1,i),980/Math.max(1,r)),d=Math.max(1,Math.round(i*n)),l=Math.max(1,Math.round(r*n));this.sceneTarget.setSize(d,l),this.fbTargets[0].setSize(d,l),this.fbTargets[1].setSize(d,l),this.leftTarget?.setSize(d,l),this.postMat.uniforms.uResolution.value.set(d,l),this.blitMat.uniforms.uResolution.value.set(d,l),this.resetFeedbackBuffers()}bindEvents(){const e=this.renderer.domElement;e.addEventListener("pointerdown",this.onPointerDownBound),e.addEventListener("wheel",this.onWheelBound,{passive:!1}),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),window.addEventListener("pointercancel",this.onPointerUpBound),window.addEventListener("keydown",this.onKeyDownBound),window.addEventListener("keyup",this.onKeyUpBound),window.addEventListener("blur",this.onBlurBound),window.addEventListener("resize",this.onResizeBound)}handlePointerDown(e){!this.active||e.button!==0||(this.dragging=!0,this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.dragMovedPx=0,this.renderer.domElement.style.cursor="grabbing")}handlePointerMove(e){if(!this.active)return;if(this.loupeOn){const o=this.renderer.domElement.getBoundingClientRect();o.width>1&&o.height>1&&this.loupeTarget.set(le((e.clientX-o.left)/o.width,.08,.92),le(1-(e.clientY-o.top)/o.height,.12,.88))}if(!this.dragging)return;const a=e.clientX-this.dragLastX,s=e.clientY-this.dragLastY;this.dragMovedPx+=Math.hypot(a,s),this.dragLastX=e.clientX,this.dragLastY=e.clientY,this.yaw-=a*.0042,this.pitch=le(this.pitch-s*.0032,-.95,1.05)}triggerClickRipple(e){const a=this.renderer.domElement.getBoundingClientRect();if(a.width<1||a.height<1)return;const s=new st((e.clientX-a.left)/a.width*2-1,-((e.clientY-a.top)/a.height)*2+1);this.raycaster.setFromCamera(s,this.camera);const o=new ue;let i;if(this.raycaster.ray.intersectPlane(this.waterPlane,o)){const n=o.clone().sub(this.camera.position);n.length()>26&&(n.setLength(26),o.copy(this.camera.position).add(n),o.y=.2),i={x:o.x,y:.4,z:o.z}}const r=this.warmth01<.45;this.triggerMemoryPulse(i,r),this.callbacks.onWaterPulse?.(r)}handleKeyDown(e){if(!this.active||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;const a=e.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright","shift"].includes(a)&&this.keys.add(a)}handleKeyUp(e){this.keys.delete(e.key.toLowerCase())}stepWalker(e){const a=(...h)=>h.some(p=>this.keys.has(p))?1:0,s=a("arrowleft")-a("arrowright");this.yaw+=s*e*1.48;const o=a("w","arrowup")-a("s","arrowdown")+(this.touchWalkForward?1:0),i=a("d")-a("a");if(o===0&&i===0){this.autoGlide&&!this.reducedMotion&&this.stepAutoGlide(e);return}const r=Math.hypot(o,i),n=(a("shift")?7.6:4.2)*e/r,d=this.posX+(i*Math.cos(this.yaw)-o*Math.sin(this.yaw))*n,l=this.posZ+(-i*Math.sin(this.yaw)-o*Math.cos(this.yaw))*n,c=this.clampWalkPosition(d,l);this.stride+=Math.hypot(c.x-this.posX,c.z-this.posZ),this.posX=c.x,this.posZ=c.z,this.autoGlide&&this.alignGlide()}stepAutoGlide(e){const a=this.rig?.walkBounds;if(!a)return;if(a.kind==="corridor"){const h=Math.max(a.minZ+3.2,4.5),p=Math.min(a.maxZ-2,42);let u=this.posZ+this.glideDir*e*2.15;u<=h?(u=h,this.glideDir=1):u>=p&&(u=p,this.glideDir=-1);const m=a.curveFn(u);if(this.stride+=Math.hypot(m-this.posX,u-this.posZ),this.posX=m,this.posZ=u,!this.dragging){const f=le(u+this.glideDir*7.5,0,a.maxZ),v=a.curveFn(f),g=Math.atan2(-(v-m),-(f-u))+Math.sin(this.elapsed*.42)*.18,y=Math.atan2(Math.sin(g-this.yaw),Math.cos(g-this.yaw));this.yaw+=y*(1-Math.exp(-2.2*e))}return}this.glideAngle+=e*.1;const s=Math.sin(this.glideAngle),o=Math.cos(this.glideAngle),i=5.6+5.9*Math.cos(2*this.glideAngle)**10,r=s*i-this.posX,n=o*i-this.posZ,d=Math.hypot(r,n),l=Math.min(1-Math.exp(-2*e),2.4*e/Math.max(d,.001)),c=this.clampWalkPosition(this.posX+r*l,this.posZ+n*l);this.stride+=Math.hypot(c.x-this.posX,c.z-this.posZ),this.posX=c.x,this.posZ=c.z,!this.dragging&&this.aimHubGlide(e,s,o,r,n)}aimHubGlide(e,a,s,o,i){let r=a*.25,n=s*.25,d=0;for(const m of this.getLandmarks()){if(m.id==="spawn"||m.id==="mirror"&&this.mirrorPruned)continue;const{x:f,y:v,z:g}=m.lookAt,b=Math.max(0,(a*f+s*g)/Math.max(.01,Math.hypot(f,g)))**4/Math.max(.1,Math.hypot(f-this.posX,g-this.posZ));r+=(f-this.posX)*b,n+=(g-this.posZ)*b,d+=(v-1.78)*b}const l=.22/Math.max(Math.hypot(o,i),.25),h=Math.atan2(-r-o*l,-n-i*l)-this.yaw,p=1-Math.exp(-1.35*e);this.yaw+=le(Math.atan2(Math.sin(h),Math.cos(h)),-.42,.42)*p;const u=Math.atan2(d,Math.hypot(r,n))+.022*Math.sin(this.elapsed*.36);this.pitch+=(u-this.pitch)*p}clampWalkPosition(e,a){const s=this.rig?.walkBounds;if(!s)return{x:e,z:a};if(s.kind==="corridor"){const g=Math.max(s.minZ,1.35),y=le(a,g,s.maxZ),b=s.curveFn(y);return{x:le(e,b-s.halfWidth,b+s.halfWidth),z:y}}const o=Math.max(8.5,s.maxRadius-1.35),i=Math.hypot(e,a);if(i<=s.plazaRadius)return{x:e,z:a};const r=Math.abs(e)<=s.armHalfWidth&&Math.abs(a)<=o,n=Math.abs(a)<=s.armHalfWidth&&Math.abs(e)<=o;if(r||n)return{x:e,z:a};const d=e/Math.max(i,.001)*s.plazaRadius,l=a/Math.max(i,.001)*s.plazaRadius,c=Math.hypot(e-d,a-l),h=le(e,-s.armHalfWidth,s.armHalfWidth),p=le(a,-o,o),u=Math.hypot(e-h,a-p),m=le(e,-o,o),f=le(a,-s.armHalfWidth,s.armHalfWidth),v=Math.hypot(e-m,a-f);return c<=u&&c<=v?{x:d,z:l}:u<=v?{x:h,z:p}:{x:m,z:f}}checkEchoesAndLandmarks(){if(!this.rig)return 0;const e=this.camera.position;for(const i of this.rig.echoes)if(Math.hypot(e.x-i.position.x,e.z-i.position.z)<=i.radius){const n=this.echoCooldowns.get(i.id)??-99;this.elapsed-n>9&&(this.echoCooldowns.set(i.id,this.elapsed),this.callbacks.onEchoTriggered?.(i))}let a=null,s=1/0;for(const i of this.rig.landmarks){if(i.id==="spawn"||i.id==="mirror"&&this.mirrorPruned)continue;const r=Math.hypot(e.x-i.lookAt.x,e.z-i.lookAt.z);r<s&&(s=r,a=i)}const o=a&&s<6.5?a.id:null;return o!==this.lastNearbyLandmarkId&&(this.lastNearbyLandmarkId=o,this.callbacks.onLandmarkProximity?.(o?a:null,s)),a?le((6.8-s)/4.2,0,1):0}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const a=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=a,this.worldTime+=a*this.timeScale,this.loupeOn&&(this.loupeSmooth.lerp(this.loupeTarget,1-Math.exp(-12*a)),this.blitMat.uniforms.uLoupeCenter.value.copy(this.loupeSmooth)),this.dragging||(this.renderer.domElement.style.cursor="grab"),this.stepWalker(a),this.stepLightMoodCrossfade(a);const s=Math.hypot(this.posX-this.prevPosX,this.posZ-this.prevPosZ),o=Math.hypot(this.yaw-this.prevYaw,this.pitch-this.prevPitch),i=le((s*1.4+o*3.8)/Math.max(a,.016)*.14,0,1);this.motionEnergy+=(i-this.motionEnergy)*(1-Math.exp(-6*a)),this.prevPosX=this.posX,this.prevPosZ=this.posZ,this.prevYaw=this.yaw,this.prevPitch=this.pitch;const r=this.rig?this.rig.getFloorElevation(this.posX,this.posZ):.12,n=this.dreamWarpOn&&!this.reducedMotion?1:0;this.dreamWarpAmt+=(n-this.dreamWarpAmt)*(1-Math.exp(-2.8*a)),this.postMat.uniforms.uDreamWarp.value=this.dreamWarpAmt;const d=58+(this.dreamWarpAmt>.002?Math.sin(this.elapsed*.34)*2.2*this.dreamWarpAmt:0);Math.abs(this.camera.fov-d)>.01&&(this.camera.fov=d,this.camera.updateProjectionMatrix());const l=this.autoGlide&&!this.reducedMotion?1:0;this.glideWeight+=(l-this.glideWeight)*(1-Math.exp(-1.6*a));const h=(this.dreamWarpAmt>.002?(Math.sin(this.elapsed*.28)*.026+Math.cos(this.elapsed*.47)*.011)*this.dreamWarpAmt:0)+this.glideWeight*.009*Math.sin(this.elapsed*.29),p=this.camRigMode==="aerial"?8.6:this.camRigMode==="levitate"?2.85:0,u=this.camRigMode==="aerial"?-.34:this.camRigMode==="levitate"?-.14:0,m=1-Math.exp(-2.4*a);this.curCamExtraY+=(p-this.curCamExtraY)*m,this.curCamPitchBias+=(u-this.curCamPitchBias)*m;const f=Q.lerp(Math.sin(this.elapsed*.62)*.24,Math.sin(this.elapsed*.24)*.6,this.glideWeight),v=this.dreamWarpAmt*(.12+.06*Math.sin(this.elapsed*.55))+(this.reducedMotion?0:f*Q.smoothstep(this.curCamExtraY,.2,1.2)),g=this.reducedMotion||this.curCamExtraY>1.2?0:.032*Math.sin(this.stride*4.1)+.012*Math.sin(this.elapsed*1.2);this.camera.position.set(this.posX,r+1.66+this.curCamExtraY+g+v,this.posZ),this.camera.rotation.set(le(this.pitch+this.curCamPitchBias,-1.08,1.05),this.yaw,h,"YXZ"),this.camera.updateMatrixWorld(!0);const y=this.checkEchoesAndLandmarks();if(!this.active||this.disposed)return;const b=this.reducedMotion||this.timeScale===0;if(this.rig?.update(this.worldTime,this.camera.position,b),this.atmosphereFx.update(this.worldTime,this.camera.position,b),this.waterMat.uniforms.uTime.value=this.worldTime,this.pulseAge>=0){this.pulseAge+=a;const L=3.2;if(this.pulseAge>=L)this.pulseAge=-1,this.waterMat.uniforms.uPulseStrength.value=0,this.postMat.uniforms.uPulseStrength.value=0;else{const x=this.pulseAge/L,C=1.2+Math.pow(x,.78)*58,q=Math.sin(Math.min(1,x/.14)*(Math.PI*.5))*Math.pow(1-x,1.35);this.waterMat.uniforms.uPulseRadius.value=C,this.waterMat.uniforms.uPulseStrength.value=q,this.postMat.uniforms.uPulseRadius.value=C,this.postMat.uniforms.uPulseStrength.value=q}}this.renderer.setRenderTarget(this.sceneTarget),this.renderer.render(this.scene,this.camera);const w=this.fbTargets[this.fbReadIdx],S=this.fbTargets[1-this.fbReadIdx];this.postMat.uniforms.uTime.value=this.worldTime,this.postMat.uniforms.uApproach.value=y,this.postMat.uniforms.uMotion.value=this.motionEnergy,this.postMat.uniforms.uInvProjection.value.copy(this.camera.projectionMatrixInverse),this.postMat.uniforms.uCameraWorld.value.copy(this.camera.matrixWorld),this.postMat.uniforms.uCameraPos.value.copy(this.camera.position);let P=this.sceneTarget.texture;if(this.quadMatrixOn){const L=S.width,x=S.height,C=Math.max(1,Math.floor(L/2)),q=Math.max(1,Math.floor(x/2)),re=Math.max(1,L-C),Z=Math.max(1,x-q),oe=this.postMat.uniforms.uResolution.value,Se=oe.x,Ce=oe.y,Re=[[0,q,C,Z,this.quadFilters[0]],[C,q,re,Z,this.quadFilters[1]],[0,0,C,q,this.quadFilters[2]],[C,0,re,q,this.quadFilters[3]]];this.postMat.uniforms.uPrevFrame.value=this.sceneTarget.texture,S.scissorTest=!0;for(const[Ct,ft,it,K,Nt]of Re)this.postMat.uniforms.uFilterMode.value=$t[Nt],oe.set(it,K),S.viewport.set(Ct,ft,it,K),S.scissor.set(Ct,ft,it,K),this.renderer.setRenderTarget(S),this.renderer.render(this.postScene,this.postCam);S.scissorTest=!1,S.viewport.set(0,0,L,x),S.scissor.set(0,0,L,x),oe.set(Se,Ce),this.postMat.uniforms.uFilterMode.value=$t[this.filterId],this.feedbackPrimed=!1}else this.postMat.uniforms.uPrevFrame.value=this.supportsHalfFloat&&this.feedbackPrimed?w.texture:this.sceneTarget.texture,this.renderer.setRenderTarget(S),this.renderer.render(this.postScene,this.postCam),this.feedbackPrimed=!0,this.fbReadIdx=1-this.fbReadIdx,(this.splitX>.005||this.blendModeOn||this.loupeOn)&&this.leftFilterId!=="raw"&&this.leftTarget&&(this.postMat.uniforms.uFilterMode.value=$t[this.leftFilterId],this.postMat.uniforms.uPrevFrame.value=this.sceneTarget.texture,this.renderer.setRenderTarget(this.leftTarget),this.renderer.render(this.postScene,this.postCam),this.postMat.uniforms.uFilterMode.value=$t[this.filterId],P=this.leftTarget.texture);const z=this.callbacks.getAudioEnergy?this.callbacks.getAudioEnergy():0;if(!this.active||this.disposed)return;const T=this.hueShiftDeg*Math.PI/180;this.blitMat.uniforms.uHueShift.value=this.chromaDriftOn&&!this.reducedMotion?T+this.elapsed*.165:T,this.blitMat.uniforms.uAudioPulse.value=z,this.blitMat.uniforms.uFiltered.value=S.texture,this.blitMat.uniforms.uRawScene.value=P,this.blitMat.uniforms.uTime.value=this.elapsed,this.blitMat.uniforms.uApproach.value=y,this.quadMatrixOn&&(this.blitMat.uniforms.uSplitX.value=0,this.blitMat.uniforms.uBlendMode.value=0,this.blitMat.uniforms.uLoupeOn.value=0),this.renderer.setRenderTarget(null),this.renderer.render(this.blitScene,this.postCam),this.quadMatrixOn&&(this.blitMat.uniforms.uSplitX.value=this.splitX,this.blitMat.uniforms.uBlendMode.value=this.blendModeOn?1:0,this.blitMat.uniforms.uLoupeOn.value=this.loupeOn?1:0)};captureSnapshotDataUrl(){return this.disposed||!this.active?null:(this.renderer.setRenderTarget(null),this.renderer.render(this.blitScene,this.postCam),this.renderer.domElement.toDataURL("image/png"))}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0;const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),e.removeEventListener("wheel",this.onWheelBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),window.removeEventListener("pointercancel",this.onPointerUpBound),window.removeEventListener("keydown",this.onKeyDownBound),window.removeEventListener("keyup",this.onKeyUpBound),window.removeEventListener("blur",this.onBlurBound),window.removeEventListener("resize",this.onResizeBound),this.rig&&(this.scene.remove(this.rig.root),this.rig.dispose(),this.rig=null),this.scene.remove(this.atmosphereFx.root),this.atmosphereFx.dispose(),this.water.geometry.dispose(),this.water.dispose(),this.sceneTarget.dispose(),this.fbTargets[0].dispose(),this.fbTargets[1].dispose(),this.leftTarget?.dispose(),this.leftTarget=null,this.postGeo.dispose(),this.postMat.dispose(),this.blitMat.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),e.remove()}}const Ae=Math.PI*2,sa="#95e3ff",aa="#ffd397";function oa(t,e,a=0,s=Ae){t.beginPath(),t.arc(0,0,e,a,s),t.stroke()}class D0{constructor(e,a=!0){this.showReadouts=a,this.container=e,this.canvas=document.createElement("canvas"),this.canvas.className="vs-canvas vs-overlay-canvas",Object.assign(this.canvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none"}),this.container.appendChild(this.canvas);const s=this.canvas.getContext("2d");if(!s)throw new Error("OverlayEffectsCanvas failed to acquire 2D context");this.ctx=s,this.smacsImg.src=Rr;let o=14197;const i=()=>(o=1664525*o+1013904223>>>0,o/4294967296);this.motes=Array.from({length:84},()=>({x:i(),phase:i(),speed:.45+i()*.65,size:.7+Math.pow(i(),3)*1.9})),window.addEventListener("resize",this.onResizeBound),this.resize()}container;canvas;ctx;motes;smacsImg=new Image;kind="none";warmth01=.9;voiceLevel=0;overseerPhaseLabel="01 · COLD START";centeredLayout=!1;width=1280;height=720;dpr=1;rafId=0;lastMs=0;elapsed=0;active=!1;disposed=!1;onResizeBound=()=>this.resize();fillText(e,a,s,o){this.showReadouts&&e.fillText(a,s,o)}readout(e,a,s,o,i){this.showReadouts&&(e.globalCompositeOperation="source-over",e.globalAlpha=1,e.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",e.textAlign="center",e.fillStyle="#bceaff",e.shadowColor="#020912",e.shadowBlur=4,e.fillText(a,s,o,i))}setKind(e){this.kind=e,this.canvas.style.display=e==="none"?"none":"block",this.setActive(e!=="none")}setWarmth(e){this.warmth01=Math.max(0,Math.min(1,e/100))}setVoiceLevel(e){this.voiceLevel=Math.max(0,Math.min(1,e))}setLockProgress(e){}setOverseerPhaseLabel(e){this.overseerPhaseLabel=e.toUpperCase()}setCenteredLayout(e){this.centeredLayout=e}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):(cancelAnimationFrame(this.rafId),this.ctx.clearRect(0,0,this.width,this.height)))}resize(){if(this.disposed)return;const e=Math.max(1,this.container.clientWidth||window.innerWidth||1280),a=Math.max(1,this.container.clientHeight||window.innerHeight||720),s=Math.min(window.devicePixelRatio||1,2);this.width=e,this.height=a,this.dpr=s,this.canvas.width=Math.round(e*s),this.canvas.height=Math.round(a*s)}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const a=Math.min(.08,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=a;const s=this.ctx,o=this.width,i=this.height;switch(s.setTransform(this.dpr,0,0,this.dpr,0,0),s.clearRect(0,0,o,i),this.kind){case"dream_motes_warm":this.drawDreamMotes(s,o,i,!1,1);break;case"dream_motes_whisper":this.drawDreamMotes(s,o,i,!1,.45);break;case"dream_motes_halo":this.drawDreamMotes(s,o,i,!0,.62);break;case"overseer_zeiss_glass":this.drawOverseerZeissGlass(s,o,i);break;case"overseer_orrery_rings":this.drawOverseerOrrery(s,o,i);break;case"instrument_quantum_interferometer":this.drawInstrumentPlate(s,o,i);break}};drawDreamMotes(e,a,s,o,i){const r=this.elapsed,n=this.warmth01;if(o){const l=(.065+this.voiceLevel*.095)*(.7+.3*i),c=a*.34,h=s*.48,p=e.createRadialGradient(c,h,s*.08,c,h,s*.56);p.addColorStop(0,n>.45?`rgba(244, 186, 112, ${l.toFixed(3)})`:`rgba(136, 198, 232, ${l.toFixed(3)})`),p.addColorStop(1,"rgba(0,0,0,0)"),e.save(),e.globalCompositeOperation="screen",e.fillStyle=p,e.fillRect(0,0,a*.72,s),e.restore()}e.save(),e.globalCompositeOperation="lighter",e.fillStyle=n>.45?"#ffd089":"#a8d6f0";const d=Math.max(24,Math.floor(this.motes.length*(.45+.55*i)));for(let l=0;l<d;l++){const c=this.motes[l],h=(c.phase+r*c.speed*.052)%1,p=c.x*a*.64+Math.sin(h*7+c.phase*18)*14,u=(1-h)*s*.96,m=1-Math.max(0,(p/a-.5)/.16);e.globalAlpha=Math.sin(h*Math.PI)*.32*i*Math.max(0,m),e.fillRect(p,u,c.size,c.size)}e.strokeStyle=n>.45?"#ffe3b8":"#b8d8eb",e.lineWidth=5.5;for(const[l,c]of[[a*.25,s*.63],[a*.4,s*.66]])for(let h=0;h<14;h++){const p=(r*.19+h/14)%1,u=l-p*28+Math.sin(p*9+r*1.05+l)*p*18,m=c-p*115;e.globalAlpha=.03*i*Math.sin(p*Math.PI)*(.4+.6*n),e.beginPath(),e.ellipse(u,m,4+p*12,16,.35*Math.sin(r+p*8),0,Ae),e.stroke()}e.restore()}drawOverseerZeissGlass(e,a,s){const o=this.centeredLayout?a*.5:a*.315,i=this.centeredLayout?s*.5:s*.475,r=Math.min(a*.24,s*.335),n=this.elapsed;e.save(),e.translate(o,i),e.strokeStyle="rgba(154, 214, 242, 0.26)",e.lineWidth=1,e.beginPath(),e.arc(0,0,r,0,Ae),e.stroke(),e.save(),e.rotate(n*.035),e.strokeStyle="rgba(154, 214, 242, 0.34)",e.setLineDash([4,10]),e.beginPath(),e.arc(0,0,r*.84,0,Ae),e.stroke(),e.setLineDash([]),e.restore();for(let l=0;l<4;l++)e.save(),e.rotate(l*Ae/4),e.strokeStyle="rgba(154, 214, 242, 0.44)",e.lineWidth=1,e.beginPath(),e.moveTo(0,-r*.94),e.lineTo(0,-r*1.07),e.stroke(),e.strokeStyle="rgba(244, 183, 112, 0.52)",e.lineWidth=1.4,e.beginPath(),e.arc(0,0,r*1.03,-.09,.09),e.stroke(),e.restore();e.strokeStyle="rgba(168, 222, 246, 0.22)",e.lineWidth=1;for(let l=0;l<72;l++){const c=l/72*Ae,h=l%6===0;e.save(),e.rotate(c),e.beginPath(),e.moveTo(0,-r*.99),e.lineTo(0,-r*(h?.94:.965)),e.stroke(),e.restore()}const d=.28+this.voiceLevel*.42;e.strokeStyle="rgba(130, 214, 244, 0.62)",e.lineWidth=1.8,e.beginPath(),e.arc(0,0,r*1.06,Math.PI*.5-d,Math.PI*.5+d),e.stroke(),e.font="500 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle="rgba(170, 222, 244, 0.76)",e.textAlign="center",this.fillText(e,`ZEISS SCHEMATIC OVERLAY · ${this.overseerPhaseLabel}`,0,r*.76),e.fillStyle="rgba(244, 183, 112, 0.64)",this.fillText(e,"R = 10.0 LY · 41,802 YR DRIFT · WATCH #1419",0,r*.83),e.restore()}drawOverseerOrrery(e,a,s){const o=this.centeredLayout?a*.5:a*.315,i=this.centeredLayout?s*.5:s*.475,r=Math.min(a*.25,s*.36),n=this.elapsed,d=1+this.voiceLevel*.35;e.save(),e.translate(o,i),e.globalCompositeOperation="screen";const l=[{rad:r*.54,tilt:-.22,speed:.38,color:aa,label:"SOL"},{rad:r*.72,tilt:.18,speed:-.24,color:sa,label:"α CENTAURI",dash:[6,8]},{rad:r*.88,tilt:-.08,speed:.15,color:aa,label:"10.0 LY SHELL"},{rad:r*1.04,tilt:.28,speed:-.11,color:"#9cf0d4",label:"1419 ⇄ 1420",dash:[3,6]}];for(let c=0;c<l.length;c++){const h=l[c];e.save(),e.rotate(h.tilt),e.strokeStyle=h.color,e.globalAlpha=.24+(c===2?.14:0),e.lineWidth=c===2?1.3:.9,h.dash&&e.setLineDash(h.dash),e.beginPath(),e.ellipse(0,0,h.rad,h.rad*(.48+c*.13),0,0,Ae),e.stroke(),e.setLineDash([]);const p=n*h.speed+c*1.7,u=Math.cos(p)*h.rad,m=Math.sin(p)*h.rad*(.48+c*.13),f=e.createRadialGradient(u,m,0,u,m,9*d);f.addColorStop(0,"#fff9ee"),f.addColorStop(.45,h.color),f.addColorStop(1,"rgba(0,0,0,0)"),e.globalAlpha=.82,e.fillStyle=f,e.beginPath(),e.arc(u,m,9*d,0,Ae),e.fill(),e.globalAlpha=.62,e.font="500 8.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.fillStyle=h.color,e.textAlign="left",this.fillText(e,h.label,u+9,m+3),e.restore()}e.strokeStyle="rgba(154, 214, 242, 0.34)",e.lineWidth=.9;for(let c=0;c<24;c++){const h=c/24*Ae;e.save(),e.rotate(h),e.beginPath(),e.moveTo(0,-r*1.07),e.lineTo(0,-r*(c%6===0?1.13:1.095)),e.stroke(),e.restore()}this.readout(e,`EPHEMERIS ORRERY · 41,802 YR · ${this.overseerPhaseLabel}`,0,r*.96,a*.56),e.restore()}drawInterferometer(e,a){const s=this.elapsed,o=1-this.warmth01,i=s*.065+.04*Math.sin(s*.86);e.globalCompositeOperation="screen";const r=e.createRadialGradient(0,0,a*.74,0,0,a*1.12);r.addColorStop(0,"#78caff00"),r.addColorStop(.7,"#73beff26"),r.addColorStop(.79,"#bfdeff40"),r.addColorStop(1,"#8799ff00"),e.fillStyle=r,e.fillRect(-a*1.12,-a*1.12,a*2.24,a*2.24);for(let n=0;n<16;n++){const d=(n/16+i)%1,l=Math.sin(d*Math.PI)**2,c=a*Math.sqrt(.48+.57*d);e.strokeStyle=n%2?aa:sa,e.globalAlpha=l*(n%2?.29:.48),e.lineWidth=n%2?.85:1.15,oa(e,c),e.lineWidth=a*.016,e.globalAlpha*=.24,e.stroke()}e.globalAlpha=.72,e.strokeStyle=sa,e.lineWidth=1.25,oa(e,a*1.03),e.globalAlpha=.32,e.lineWidth=.8,oa(e,a*1.075);for(let n=0;n<2;n++){e.save(),e.rotate(n*Ae/4);const d=n?aa:sa;e.fillStyle=d,e.globalAlpha=.34,e.fillRect(-a*1.05,-.5,2.1*a,1),e.strokeStyle=d;for(let l=0;l<2;l++){e.rotate(Math.PI),e.lineWidth=2.2,e.globalAlpha=.9,oa(e,a*1.05,-.055,.055);const c=(s*.24+n*.25)%1;e.globalAlpha=Math.sin(c*Math.PI)*.84,e.fillRect(a*c,-1,a*.05,2)}e.restore()}e.fillStyle="#e0f9ff";for(let n=0;n<60;n++){const d=this.motes[n],l=(.5+.5*Math.sin(s*d.speed*1.8+Ae*d.phase))**4,c=a*(.005+.014*o)*d.size*(.6+l);e.save(),e.rotate((n+d.x)*Ae/60),e.translate(0,a*(1.025+.05*d.phase)),e.globalAlpha=(.24+.74*o)*(.28+.72*l),e.beginPath();for(let h=0;h<12;h++){const p=c*(h%2?.13:h%6?.58:1);e.lineTo(Math.cos(h*Ae/12)*p,Math.sin(h*Ae/12)*p)}e.fill(),e.restore()}this.readout(e,"MICHELSON CRYO-INTERFEROMETER · Δφ LOCK · SMACS 0723",0,a*1.17,this.width*.7)}drawInstrumentPlate(e,a,s){const o=this.centeredLayout?a*.5:a*.62,i=s*.5,r=Math.min(a*.32,s*.4);e.fillStyle="#04070d",e.fillRect(0,0,a,s),e.save(),e.translate(o,i),e.save(),e.beginPath(),e.arc(0,0,r,0,Ae),e.clip(),this.smacsImg.complete&&this.smacsImg.naturalWidth>0&&e.drawImage(this.smacsImg,-r*1.08,-r*1.08,r*2.16,r*2.16);const n=e.createRadialGradient(0,0,r*.62,0,0,r*1.02);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(2,6,12,0.78)"),e.fillStyle=n,e.fillRect(-r,-r,r*2,r*2),e.restore(),this.drawInterferometer(e,r),e.restore()}dispose(){this.disposed=!0,this.setActive(!1),window.removeEventListener("resize",this.onResizeBound),this.canvas.remove()}}const Je=Math.PI*2;function F0(t,e){const{c:a,cx:s,cy:o,R:i,t:r,u:n,v:d,lock:l,accent:c,accentSoft:h,second:p}=e;switch(t){case"wave_shaper":{const u=2+n*5,m=1+d*5;a.strokeStyle=c,a.lineWidth=1.6,a.beginPath(),a.arc(s,o,i,0,Je),a.stroke(),a.strokeStyle=h,a.lineWidth=1,a.beginPath(),a.arc(s,o,i*1.09,0,Je),a.stroke();for(let f=0;f<72;f++){const v=f/72*Je,g=f%6===0?9:4;a.strokeStyle=f%6===0?c:h,a.beginPath(),a.moveTo(s+Math.cos(v)*i*1.02,o+Math.sin(v)*i*1.02),a.lineTo(s+Math.cos(v)*(i*1.02+g),o+Math.sin(v)*(i*1.02+g)),a.stroke()}for(let f=0;f<2800;f++){const v=f*2.39996%Je,g=Math.sqrt(f/2800)*i*.96,y=Math.cos(v)*g/i,b=Math.sin(v)*g/i,w=Math.cos(u*Math.PI*y)*Math.cos(m*Math.PI*b)-Math.cos(m*Math.PI*y)*Math.cos(u*Math.PI*b),S=Math.exp(-Math.abs(w)*(4.2+l*9.5));S<.22||(a.fillStyle=S>.65?"#fff3d6":S>.44?c:p,a.globalAlpha=Math.min(1,S*1.15),a.fillRect(s+y*i-1.4,o+b*i-1.4,2.9,2.9))}return a.globalAlpha=1,!0}case"michelson_fringe":{const u=(n-.66)*i*.55,m=(d-.52)*i*.45;for(let f=1;f<=28;f++){const v=f/28*i*1.12;a.strokeStyle=c,a.globalAlpha=.32+.48*l,a.lineWidth=1.25,a.beginPath(),a.arc(s-u,o-m,v,0,Je),a.stroke(),a.strokeStyle=p,a.beginPath(),a.arc(s+u,o+m,v,0,Je),a.stroke()}if(a.globalAlpha=1,l>.45){const f=a.createRadialGradient(s,o,2,s,o,i*.32*l);f.addColorStop(0,"rgba(255,252,238,0.82)"),f.addColorStop(.45,"rgba(244,189,120,0.34)"),f.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=f,a.beginPath(),a.arc(s,o,i*.32*l,0,Je),a.fill()}return!0}case"polarization_filter":{const u=Math.pow(Math.cos((n-.66)*Math.PI),2);a.strokeStyle=h,a.lineWidth=1.4,a.beginPath(),a.arc(s,o,i*1.08,0,Je),a.stroke();const m=n*Math.PI;a.strokeStyle=c,a.setLineDash([6,4]),a.beginPath(),a.moveTo(s-Math.cos(m)*i*1.12,o-Math.sin(m)*i*1.12),a.lineTo(s+Math.cos(m)*i*1.12,o+Math.sin(m)*i*1.12),a.stroke(),a.setLineDash([]);for(let f=0;f<20;f++){const v=i*(.14+f*.048),g=Math.max(.18,(1-u)*.65);a.strokeStyle=`hsla(${(f*26+d*220+r*20)%360}, 86%, 66%, ${g.toFixed(3)})`,a.lineWidth=5.5,a.beginPath(),a.ellipse(s,o,v,v*(.62+.28*Math.sin(f*.5+r)),m,0,Je),a.stroke()}for(let f=0;f<7;f++){const v=f*.92+.35,g=s+Math.cos(v)*i*(.28+f%3*.24),y=o+Math.sin(v)*i*(.32+(f+1)%2*.26),b=a.createRadialGradient(g,y,1,g,y,16);b.addColorStop(0,`rgba(255,248,225,${(.15+u*.85).toFixed(2)})`),b.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=b,a.beginPath(),a.arc(g,y,16,0,Je),a.fill()}return!0}default:return!1}}const _s=Math.PI*2,yr={multiband_loupe:"SPECTRAL FLUX · F = ∫ Fλ dλ",wave_shaper:"CHLADNI NODAL LAW · cos(nπx)cos(mπy) − cos(mπx)cos(nπy) = 0",michelson_fringe:"INTERFEROMETRIC PATH · ΔL = m · λ / 2",polarization_filter:"MALUS EXTINCTION · I(θ) = I₀ · cos²(θ)",gravity_slingshot:"VIS-VIVA EQUATION · v² = μ (2/r − 1/a)",pulsar_echo:"DIPOLE SPIN-DOWN · P · Ṗ = 8π² B² R⁶ / (3 I c³)",coronagraph_mask:"LYOT AIRY NULL · I(θ) = I₀ [2 J₁(x) / x]²"};function q0(t,e,a,s,o){t.save();for(let i=0;i<64;i++){const r=(i*197.3+41)%1e3/1e3*e,n=(i*353.7+89)%1e3/1e3*a,d=.25+.55*(.5+.5*Math.sin(s*(.9+i%5*.35)+i*2.1));t.fillStyle=i%3===0?o>.38?`rgba(255, 224, 178, ${d.toFixed(2)})`:`rgba(182, 232, 255, ${d.toFixed(2)})`:`rgba(210, 228, 255, ${(d*.72).toFixed(2)})`;const l=i%7===0?1.7:1.05;t.beginPath(),t.arc(r,n,l,0,_s),t.fill()}t.restore()}function O0(t,e,a,s,o,i,r,n,d,l,c,h,p){const u=yr[i]??"ZEISS OPTICAL PLATE";if(t.save(),t.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",t.fillStyle="rgba(186, 214, 240, 0.72)",t.fillText(u,24,o-84),t.fillStyle=p>.78?"#8be9c0":c,t.fillText(`CALIBRATION LOCK ${Math.round(p*100)}%`,24,o-68),t.restore(),!d||s<640)return;const m=(r*.5+.5)*s,f=(n*.5+.5)*o,v=74,g=2.05;t.save(),t.beginPath(),t.arc(m,f,v,0,_s),t.clip();const y=v*2/g*a,b=v*2/g*a,w=Math.max(0,Math.min(e.width-y,m*a-y*.5)),S=Math.max(0,Math.min(e.height-b,f*a-b*.5));t.drawImage(e,w,S,y,b,m-v,f-v,v*2,v*2);const P=t.createRadialGradient(m-v*.28,f-v*.28,6,m,f,v);P.addColorStop(0,"rgba(255, 255, 255, 0.08)"),P.addColorStop(.78,"rgba(130, 210, 255, 0.04)"),P.addColorStop(1,"rgba(142, 226, 255, 0.24)"),t.fillStyle=P,t.fillRect(m-v,f-v,v*2,v*2),t.strokeStyle="rgba(244, 189, 120, 0.45)",t.lineWidth=.85,t.beginPath(),t.moveTo(m-14,f),t.lineTo(m-4,f),t.moveTo(m+4,f),t.lineTo(m+14,f),t.moveTo(m,f-14),t.lineTo(m,f-4),t.moveTo(m,f+4),t.lineTo(m,f+14),t.stroke(),t.restore(),t.save(),t.strokeStyle=c,t.lineWidth=1.8,t.beginPath(),t.arc(m,f,v,0,_s),t.stroke(),t.strokeStyle=h,t.lineWidth=.8,t.beginPath(),t.arc(m,f,v+6,0,_s),t.stroke();for(let z=0;z<36;z++){const T=z/36*_s+l*.14,L=z%9===0?7:3.5;t.strokeStyle=z%9===0?c:"rgba(154, 218, 250, 0.55)",t.beginPath(),t.moveTo(m+Math.cos(T)*(v+1),f+Math.sin(T)*(v+1)),t.lineTo(m+Math.cos(T)*(v+1+L),f+Math.sin(T)*(v+1+L)),t.stroke()}t.restore()}const ct=Math.PI*2,B0=.86,W0=.72,H0=5,vi=.78,G0=3.5,gi=["I","II","III","IV","V"],to=t=>Number.isFinite(t)?Math.max(0,Math.min(1,t)):0;function So(t,e,a,s,o){if(!s.active&&!s.failed&&s.burst01<=.01)return;const i=to((o-.18)/.72),r="#8be9c0",n="#ff7c7c",d=i>.38?"#f4bd78":"#8ee2ff",l=i>.38?"244, 189, 120":"142, 226, 255",c=e*.5,h=a*.49,p=Math.min(e,a)*.34,u=(f,v,g,y,b,w=0,S=ct)=>{t.strokeStyle=y,t.lineWidth=b,t.beginPath(),t.arc(f,v,g,w,S),t.stroke()},m=(f,v,g,y,b,w,S,P=1.3)=>{t.fillStyle=b,t.fillRect(f,v,g,y),t.strokeStyle=w,t.lineWidth=P,t.strokeRect(f,v,g,y),t.fillStyle=w,t.fillText(S,f+g*.5,v+y*.65)};if(t.save(),t.textAlign="center",s.mode==="drift_pursuit"&&s.active){const f=p*.94,v=Math.PI*.78,g=Math.PI*1.44;t.lineCap="round",u(c,h,f,`rgba(${l}, 0.22)`,5,v,v+g),u(c,h,f,s.lastLock01>=.72?r:s.lastLock01<.54?n:d,5.5,v,v+g*s.progress01),t.font="600 10.5px ui-monospace, monospace",t.fillStyle=d,t.fillText(`STABILITY ${Math.round(s.progress01*100)}% · GRADE ${s.grade}`,c,h+f+18);const y=e-84,b=a-144,w=34,S=Math.atan2(s.driftVy,s.driftVx),P=8+s.driftSpeed01*(w-11),z=y+Math.cos(S)*P,T=b+Math.sin(S)*P;t.fillStyle="rgba(4, 9, 17, 0.72)",t.beginPath(),t.arc(y,b,w,0,ct),t.fill(),u(y,b,w,`rgba(${l}, 0.45)`,1.2),t.strokeStyle=`rgba(${l}, 0.22)`,t.lineWidth=.8,t.beginPath(),t.moveTo(y-w+6,b),t.lineTo(y+w-6,b),t.moveTo(y,b-w+6),t.lineTo(y,b+w-6),t.stroke(),t.strokeStyle=r,t.lineWidth=2,t.beginPath(),t.moveTo(y,b),t.lineTo(z,T),t.stroke(),t.fillStyle=r,t.beginPath(),t.arc(z,T,3,0,ct),t.fill(),t.fillStyle=`rgba(${l}, 0.85)`,t.font="600 9px ui-monospace, monospace",t.fillText(`DRIFT ${Math.round(s.driftSpeed01*100)}%`,y,b+w+13)}else if(s.mode==="pulse_rhythm"&&s.active){const f=p*.56,v=s.pulseWindowOpen&&s.lastLock01>=W0;if(u(c,h,f,v?"rgba(139, 233, 192, 0.22)":`rgba(${l}, 0.14)`,p*.16),u(c,h,f,v?r:d,v?2.4:1.4),!s.completed){const y=Math.max(8,p*(1.38-s.pulsePhase01*.94));u(c,h,y,s.pulseWindowOpen?r:`rgba(${l}, ${(.35+s.pulsePhase01*.6).toFixed(2)})`,s.pulseWindowOpen?3.2:2)}t.font="700 11px ui-monospace, monospace",t.fillStyle=s.combo>=3?r:d;const g=Math.round(s.progress01*4);t.fillText(`SYZYGY ${g}/4 · ×${Math.max(1,s.combo)} · ${s.score} PTS`,c,h-f-22);for(let y=0;y<4;y++)t.fillStyle=y<g?r:`rgba(${l}, 0.25)`,t.beginPath(),t.arc(c+(y-1.5)*14,h-f-11,3.2,0,ct),t.fill();s.pulseWindowOpen&&m(c-84,h+f+14,168,24,v?"rgba(12, 34, 28, 0.88)":"rgba(28, 18, 10, 0.84)",v?r:d,v?"PRESS SPACE · CAPTURE":"ALIGN ≥72% · WINDOW OPEN",1.4)}else if(s.mode==="three_pass"&&s.active)u(c,h,p*.86,`rgba(${l}, 0.2)`,3),u(c,h,p*.86,s.lastLock01>=B0?r:d,3.5,-Math.PI*.5,-Math.PI*.5+ct*s.progress01),t.font="600 10.5px ui-monospace, monospace",t.fillStyle=d,t.fillText(s.completed?`3-PASS LOCKED · GRADE ${s.grade}`:`PASS ${s.passIndex}/${s.passCount} · ${Math.round(s.progress01*100)}%`,c,h+p*.86+18);else if(s.mode==="harmonic_cascade"&&s.active){const f=p*.84,v=s.harmonicLocked,g=s.passIndex-1;u(c,h,f,`rgba(${l}, 0.16)`,2.5),u(c,h,f,s.lastLock01>=vi?r:d,3.6,-Math.PI*.5,-Math.PI*.5+ct*s.progress01);const y=h-f-22;t.font="700 10px ui-monospace, monospace";for(let T=0;T<H0;T++){const L=c+(T-2)*34,x=T<v,C=T===g&&!s.completed;t.fillStyle=x?"rgba(139, 233, 192, 0.26)":C?`rgba(${l}, 0.2)`:"rgba(6, 12, 22, 0.65)",t.beginPath(),t.arc(L,y,11,0,ct),t.fill(),u(L,y,11,x?r:C?d:`rgba(${l}, 0.3)`,C?2:1.1),C&&s.progress01>.01&&u(L,y,13.5,r,1.8,-Math.PI*.5,-Math.PI*.5+ct*s.progress01),t.fillStyle=x?r:C?"#fff7e8":`rgba(${l}, 0.55)`,t.fillText(gi[T],L,y+3.5)}const b=Math.min(e*.52,p*2.1),w=c-b*.5,S=h+f+18,P=Math.max(1,s.passIndex),z=4+s.lastLock01*13;for(let T=0;T<2;T++){t.strokeStyle=T===0?s.lastLock01>=vi?r:d:`rgba(${l}, 0.36)`,t.lineWidth=T===0?1.9:1.1,t.beginPath();for(let L=0;L<=56;L++){const x=L/56,C=Math.sin(x*Math.PI*(P+T)+s.harmonicPhase*(T===0?1:-.7))*z*Math.sin(x*Math.PI)*(T===0?1:.65);L===0?t.moveTo(w+x*b,S+C):t.lineTo(w+x*b,S+C)}t.stroke()}t.font="700 10.5px ui-monospace, monospace",t.fillStyle=s.completed?r:d,t.fillText(s.completed?`HARMONIC CASCADE · ×${s.combo} · ${s.score} PTS · GRADE ${s.grade}`:`OVERTONE ${gi[g]} · ×${Math.max(1,s.combo)} · ${s.score} PTS`,c,S+24)}else if(s.mode==="anomaly_bleed_rush"&&(s.active||s.failed)){const f=p*.88,v=s.suppressSec>0,g=s.timeLeftSec<6&&!s.completed;u(c,h,f,`rgba(${l}, 0.18)`,3.5),u(c,h,f,v?r:s.bleed01>.6?n:d,4.5,-Math.PI*.5,-Math.PI*.5+ct*s.progress01),!v&&s.bleed01>.25&&!s.completed&&(t.setLineDash([7,9]),u(c,h,f+7,`rgba(255, 118, 146, ${(s.bleed01*.72).toFixed(2)})`,1.8,s.bleed01*4,s.bleed01*4+Math.PI*1.45),t.setLineDash([])),t.font="700 12px ui-monospace, monospace",t.fillStyle=s.completed?r:g||s.failed?n:d,t.fillText(s.completed?`BLEED CONTAINED · GRADE ${s.grade} · ${s.score} PTS`:`SHIFT-5 SURGE · T-${s.timeLeftSec.toFixed(1)}s · ${Math.round(s.progress01*100)}%`,c,h-f-16);const y=Math.min(220,e*.44),b=8,w=c-y*.5,S=h+f+10;t.fillStyle="rgba(8, 12, 22, 0.82)",t.fillRect(w,S,y,b),t.fillStyle=v?r:s.bleed01>.55?n:d,t.fillRect(w,S,y*to(v?s.suppressSec/G0:s.bleed01),b),t.strokeStyle=`rgba(${l}, 0.45)`,t.lineWidth=1,t.strokeRect(w,S,y,b),t.font="600 9.5px ui-monospace, monospace",t.fillStyle=v?r:`rgba(${l}, 0.9)`,t.fillText(v?`BLEED SUPPRESSED · ${s.suppressSec.toFixed(1)}s`:`MEMORY-DREAM BLEED ${Math.round(s.bleed01*100)}%`,c,S+20);const P=s.counterReady;m(c-108,S+27,216,22,s.failed?"rgba(42, 12, 16, 0.9)":P?"rgba(12, 34, 28, 0.88)":v?"rgba(14, 30, 42, 0.86)":"rgba(12, 16, 26, 0.78)",s.failed?n:P?r:v?"#8ee2ff":`rgba(${l}, 0.55)`,s.failed?"BLEED OVERFLOW · REPLAY TO RETRY":P?"[SPACE] ZEISS COUNTER-PULSE · READY":v?`COUNTER-PULSE ACTIVE · ${s.suppressSec.toFixed(1)}s`:"COUNTER-PULSE RECHARGING…",P?1.5:1)}if(s.burst01>.01){const f=p*(.58+(1-s.burst01)*.82);u(c,h,f,`rgba(${l}, ${(s.burst01*.92).toFixed(2)})`,1.5+s.burst01*3.5),u(c,h,f*.9,`rgba(255, 240, 210, ${(s.burst01*.55).toFixed(2)})`,1)}t.restore()}const ia=[{id:"obsidian",label:"Obsidian Darkroom",bg0:"#101522",bg1:"#03050a",grid:"rgba(160, 200, 235, 0.08)",accent:"#f4bd78",second:"#78e6c8"},{id:"palomar",label:"Palomar Prussian",bg0:"#0a2042",bg1:"#030a18",grid:"rgba(130, 212, 255, 0.12)",accent:"#9ae2ff",second:"#e8f6ff"},{id:"parchment",label:"Bronze Folio",bg0:"#1d140c",bg1:"#090604",grid:"rgba(244, 189, 120, 0.11)",accent:"#ffcb80",second:"#e08e52"},{id:"solaris",label:"Solaris Opal",bg0:"#0b1c24",bg1:"#04090f",grid:"rgba(114, 238, 212, 0.11)",accent:"#62f0d4",second:"#e298ff"},{id:"chiaroscuro",label:"Candle Chiaroscuro",bg0:"#1b1116",bg1:"#050307",grid:"rgba(242, 178, 108, 0.09)",accent:"#f6b96d",second:"#d7849c"},{id:"sophon_cyan",label:"Unfolded Circuit",bg0:"#06182c",bg1:"#020710",grid:"rgba(72, 224, 255, 0.14)",accent:"#4ce8ff",second:"#f4c474"}];class N0{constructor(e,a,s){this.host=e,this.onLockChange=a,this.onDialDrag=s,this.canvas=document.createElement("canvas"),Object.assign(this.canvas.style,{width:"100%",height:"100%",display:"block",cursor:"crosshair"}),this.ctx=this.canvas.getContext("2d"),this.host.appendChild(this.canvas),this.themeBtn=document.createElement("button"),this.themeBtn.type="button",this.themeBtn.className="mgs-choice-btn",this.themeBtn.style.cssText="position:absolute;right:22px;top:94px;z-index:5;font-size:10px;padding:4px 8px",this.themeBtn.textContent=`🎨 Plate: ${ia[0].label}`,this.themeBtn.title="Cycle 6 archival 2D illustration paper/ink themes",this.themeBtn.onclick=()=>{this.themeIdx=(this.themeIdx+1)%ia.length,this.themeBtn.textContent=`🎨 Plate: ${ia[this.themeIdx].label}`},this.host.appendChild(this.themeBtn),this.onResizeBound=()=>this.resize(),this.onDownBound=o=>{const i=this.canvas.getBoundingClientRect();i.width<=0||i.height<=0||(this.dragging=!0,this.lastDragX=o.clientX,this.lastDragY=o.clientY,this.rippleX=(o.clientX-i.left)/i.width,this.rippleY=(o.clientY-i.top)/i.height,this.rippleAge=0,this.canvas.setPointerCapture?.(o.pointerId))},this.onPointerBound=o=>{const i=this.canvas.getBoundingClientRect();if(!(i.width<=0||i.height<=0)&&(this.pointerInside=!0,this.pointerX=(o.clientX-i.left)/i.width*2-1,this.pointerY=(o.clientY-i.top)/i.height*2-1,this.dragging&&this.onDialDrag)){const r=o.clientX-this.lastDragX,n=o.clientY-this.lastDragY;this.lastDragX=o.clientX,this.lastDragY=o.clientY,this.onDialDrag(r*.0026,-n*.0026)}},this.onUpBound=()=>{this.dragging=!1},this.onLeaveBound=()=>{this.pointerInside=!1,this.dragging=!1},this.canvas.addEventListener("pointerdown",this.onDownBound),this.canvas.addEventListener("pointermove",this.onPointerBound),window.addEventListener("pointerup",this.onUpBound),this.canvas.addEventListener("pointerleave",this.onLeaveBound),window.addEventListener("resize",this.onResizeBound),this.resize()}canvas;ctx;minigameId="wave_shaper";tune01=.35;tuneB01=.55;warmth01=.85;gameplaySnap=null;pointerX=0;pointerY=0;pointerInside=!1;dragging=!1;lastDragX=0;lastDragY=0;rippleX=.5;rippleY=.5;rippleAge=1;themeIdx=0;themeBtn;elapsed=0;lastMs=0;rafId=0;active=!1;disposed=!1;onLockChange;onDialDrag;onResizeBound;onDownBound;onPointerBound;onUpBound;onLeaveBound;setInstrument(e){this.minigameId=e}setParams(e,a,s){this.tune01=e,this.tuneB01=a,this.warmth01=s}setGameplaySnapshot(e){this.gameplaySnap=e}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):cancelAnimationFrame(this.rafId))}resize(){const e=Math.max(1,this.host.clientWidth||1280),a=Math.max(1,this.host.clientHeight||720),s=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(e*s),this.canvas.height=Math.round(a*s)}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const a=Math.min(.06,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=a;const s=Math.min(window.devicePixelRatio||1,2),o=this.canvas.width/s,i=this.canvas.height/s,r=this.ctx;r.setTransform(s,0,0,s,0,0);const n=Math.max(0,Math.min(1,(this.warmth01-.18)/.72)),d=ia[this.themeIdx],l=this.themeIdx===0?n>.38?"#f4bd78":"#8ee2ff":d.accent,c=n>.38?"rgba(244, 189, 120, 0.28)":"rgba(142, 226, 255, 0.28)",h=this.themeIdx===0?n>.38?"#78e6c8":"#b2a8ff":d.second,p=r.createRadialGradient(o*.5,i*.5,20,o*.5,i*.5,Math.max(o,i)*.65);p.addColorStop(0,this.themeIdx===0?n>.38?"#101522":"#091322":d.bg0),p.addColorStop(1,d.bg1),r.fillStyle=p,r.fillRect(0,0,o,i),q0(r,o,i,this.elapsed,n),r.strokeStyle=d.grid,r.lineWidth=1;for(let y=80;y<o;y+=80)r.beginPath(),r.moveTo(y,0),r.lineTo(y,i),r.stroke();for(let y=80;y<i;y+=80)r.beginPath(),r.moveTo(0,y),r.lineTo(o,y),r.stroke();this.rippleAge<1&&(this.rippleAge=Math.min(1,this.rippleAge+a*2.4));const u=o*.5,m=i*.5,f=Math.min(o,i)*.33,v=Math.max(0,1-Math.hypot(this.tune01-.66,this.tuneB01-.52)*1.9),g={c:r,cx:u,cy:m,R:f,t:this.elapsed,u:this.tune01,v:this.tuneB01,lock:v,accent:l,accentSoft:c,second:h,pointerX:this.pointerX,pointerY:this.pointerY};r.save(),F0(this.minigameId,g),r.restore(),O0(r,this.canvas,s,o,i,this.minigameId,this.pointerX,this.pointerY,this.pointerInside&&!this.dragging,this.elapsed,l,h,v),this.rippleAge<1&&(r.save(),r.strokeStyle=l,r.globalAlpha=(1-this.rippleAge)*.72,r.lineWidth=1.6,r.beginPath(),r.arc(this.rippleX*o,this.rippleY*i,10+this.rippleAge*44,0,Math.PI*2),r.stroke(),r.restore()),this.gameplaySnap&&So(r,o,i,this.gameplaySnap,this.warmth01),this.onLockChange?.(v)};dispose(){this.disposed=!0,this.setActive(!1),this.canvas.removeEventListener("pointerdown",this.onDownBound),this.canvas.removeEventListener("pointermove",this.onPointerBound),window.removeEventListener("pointerup",this.onUpBound),this.canvas.removeEventListener("pointerleave",this.onLeaveBound),window.removeEventListener("resize",this.onResizeBound),this.themeBtn.remove(),this.canvas.remove()}}const{attach:ua,additive:yi,casting:U0,ring:so,vernier:V0}=Hs,{PI:is,sin:La,cos:Wo,exp:j0}=Math,Y0=is/2,Sa=(t,e=0,a=0,s=0)=>ua(t,new O,e,a,s),bi=`
  uniform float A,B,T,L,C;
  varying vec2 st;
  varying vec3 P,N,V;
  const float pi=3.14159265;
  vec3 hue(){return mix(vec3(1.,.51,.135),vec3(.13,.64,1.),C);}
  vec3 spectrum(float x){return .54+.46*cos(6.283*(vec3(.0,.68,.34)+x));}
  vec3 unit(vec3 p){return p/max(.00001,length(p));}
  float sq(float x){return x*x;}
  float line(float x,float k){return exp(-abs(x)*k);}
`;function xi(){const t=new O,e=qo(),a=[],s={A:{value:0},B:{value:0},T:{value:0},L:{value:0},C:{value:0}};function o(v,g="",y=!1){return new ke({...y?{toneMapped:!1}:yi,side:Ze,forceSinglePass:!0,uniforms:s,vertexShader:`${bi} void main(){
        st=uv; P=position; N=normalMatrix*normal;
        float x=uv.x,y=uv.y,d=2.*y-1.;
        ${g}
        vec4 mv=modelViewMatrix*vec4(P,1.); V=-mv.xyz; gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`${bi}
        float rule(float w){
          float dx=max(.0001,fwidth(w));
          return (1.-smoothstep(.07,1.,abs(fract(w+.5)-.5)/dx))*(1.-smoothstep(.38,.85,dx));
        }
        void main(){
        vec3 h=hue(),n=unit(N),v=unit(V);
        float x=st.x,y=st.y,d=2.*y-1.,rim=1.-min(1.,abs(dot(n,v)));
        ${v}
      }`})}function i(v,g,y){return ua(v,new U(g,y))}function r(v,g,y,b,w,S=!1){const P=i(v,new W(1,1,g,y),o(w,b,S));return P.frustumCulled=!1,P}function n(v){return o(`vec3 r=reflect(-v,n);
      float bands=pow(abs(dot(unit(vec3(P.xy,0.)),vec3(.85,.526,0.))),9.);
      float key=line(r.y-.54+.31*r.x,8.)+.77*line(r.x+.79,17.);
      float grain=.92+.08*sin(521.*length(P.xy)+17.*P.z);
      vec3 alloy=mix(vec3(.94,.59,.26),vec3(.62,.78,.97),C);
      vec3 base=${v?"vec3(.09,.13,.18)":"alloy"};
      gl_FragColor=vec4(grain*(base*(.19+.23*(1.-rim)+.89*bands+key)+.44*key*key+.21*rim*rim*alloy),1.);`,"",!0)}const d=n(!1),l=n(!0),c=o(`vec3 r=reflect(-v,n),q=refract(-v,faceforward(n,-v,n),.656);
    float shine=line(r.y+.35*r.x-.47,19.)+.64*line(r.x+.66,26.);
    float path=q.x+.3*q.y+.22*P.x+.12*P.y;
    vec3 film=mix(mix(h,vec3(.29,.64,1.),.54),spectrum(.54+path*.26),.28);
    gl_FragColor=vec4(film*(.053+.61*rim*rim+.27*line(path+.24,18.))+.57*shine,1.);`);function h(v,g,y=120){const b=Sa(v);U0(b,l,12,g,g+.18,.105,.027,.012,0,!1),so(b,g,.026,d),so(b,g+.18,.018,d),a.push(V0(b,g+.155,y,.125,.071).material.color);for(const S of[-.066,.066])so(b,g+.02,.012,d).position.z=S;const w=new at(.024,10,8);for(let S=0;S<12;S++){const P=(S+.5)*is/6;i(b,w,d).position.set((g+.095)*Wo(P),(g+.095)*La(P),-.06)}return b}function p(v,g,y,b,w="1.",S="h"){const P=new Be().setAttribute("position",new ze(Array.from({length:g},(T,L)=>y(L)).flat(),3)),z=o(`vec2 q=gl_PointCoord-.5; float r=length(q);
      float spike=(line(q.x,95.)+line(abs(q.y)-.577*abs(q.x),110.))*exp(-r*9.);
      gl_FragColor=vec4(${S},(${w})*(1.-smoothstep(.38,.5,r))*(exp(-r*r*760.)+spike+.27*exp(-r*10.)));`,`gl_PointSize=max(1.,${b.toFixed(2)}/max(.01,-(modelViewMatrix*vec4(P,1.)).z));`);return ua(v,new Ie(P,z))}const u=(v,g,y="1.")=>p(v,1,()=>[0,0,0],g,y,"mix(h,vec3(1.),.32)");function m(v,g,y,b){const w=[];for(let P=0;P<=y;P++){const z=g*(P/y-.5);w.push(z,0,0,z,b*(P%10===0?1:P%5===0?.62:.32),0)}const S=new Io({...yi,opacity:.8});return a.push(S.color),ua(v,new Co(new Be().setAttribute("position",new ze(w,3)),S))}function f(v,g,y=11,b=[.68,.42],w=(S,P)=>j0(-17*(S*S+P*P))){const S=new A(16764040),P=new A(9168127);return{root:t,cameraPos:[0,0,y],cameraLookAt:[0,0,0],fov:34,tuneLabel:v[0],tuneBLabel:v[1],update({tune01:z,tuneB01:T,warmth01:L,t:x,reducedMotion:C,pointerX:q,pointerY:re}){const Z=s.A.value=z-b[0],oe=s.B.value=T-b[1],Se=s.L.value=w(Z,oe);return s.C.value=Q.smoothstep(.9-L,0,.68),a.forEach(Ce=>Ce.lerpColors(S,P,s.C.value)),t.rotation.set(re*.07,q*.1,0),g(Z,oe,s.T.value=C?0:x,Se),Se},dispose(){const z=new Set([d,l,c]);t.traverse(T=>{(T instanceof U||T instanceof Pa||T instanceof Ie)&&(z.add(T.geometry),z.add(T.material))}),z.forEach(T=>T.dispose()),a.length=0,t.clear()}}}return p(t,1600,()=>[e()*24-12,e()*16-8,-4-e()*6],72,".52"),{root:t,rand:e,shader:o,mesh:i,sheet:r,brass:d,black:l,glass:c,dial:h,dust:p,star:u,ruled:m,finish:f}}function X0({root:t,sheet:e,dial:a,finish:s}){const o=Sa(t,0,-.62);o.rotation.x=.44,a(o,3.78,300).rotation.x=-Y0,e(o,320,1,`float q=2.*pi*x;
    float gain=exp(-(3.4+B*7.)*sq(sin((12.+6.*A)*sin(q))));
    P=vec3(3.65*sin(q),y*(.17+.59*gain),3.65*cos(q));`,`float rule=line(fract(x*160.)-.5,8.);
    gl_FragColor=vec4(h,(.11+.45*rule)*(1.-y)+.26*line(y-1.,24.));`);for(const i of[!1,!0])e(o,240,90,`vec2 err=${i?"vec2(0.)":"vec2(A,B)"};
      float q=(x-.5)*6.8,z=d*2.42*sqrt(max(.08,1.-.082*q*q)),phase=q*(5.+err.x*3.)+.66*sin(z*2.+T*.38);
      float comb=exp(-(3.4+err.y*7.)*sq(sin(phase*.5)));
      float amp=exp(-.23*q*q-.23*z*z);
      P=vec3(q,.08+amp*(.31+2.18*comb)+.035*sin(16.*q+4.*z),z+.057*q*q-.25);`,`float ridge=rule(y*30.), wire=rule(x*96.);
      float fade=smoothstep(0.,.09,min(x,1.-x));
      ${i?"gl_FragColor=vec4(vec3(.61,.85,1.),fade*(1.-L)*step(.3,fract(48.*x))*ridge*.65);":`float edge=1.-abs(dot(unit(cross(dFdx(V),dFdy(V))),v));
       vec3 tone=mix(h,vec3(.87,.98,1.),smoothstep(.6,2.6,P.y)*(.6+.26*L));
       gl_FragColor=vec4(tone*fade*(.052+.21*sq(edge)+(.97+.41*L)*ridge+.12*wire+.36*line(fract(y*30.+.5)-.5,9.)),1.);`}`,!i);return s(["Peak spacing","Sharpness"],(i,r,n)=>{o.rotation.y=-.25+.09*La(n*.23)})}function Z0({dust:t,rand:e},a){for(const[s,o]of[[1080,98],[69,320],[12,1510]])t(a,s,()=>{const i=e()**.67,r=e()*2*is;return[i*3.8*Wo(r),i*2.15*La(r),e()-.5]},o,".015+1.55*L*L","mix(vec3(1.,.72,.31),vec3(.77,.91,1.),.3+.3*sin(P.x*42.))")}function K0(t){const{root:e,rand:a,sheet:s,dial:o,dust:i,finish:r}=t,n=Sa(e);n.rotation.z=.24,Z0(t,Sa(e,0,0,-1.1));const d=o(e,3.46,240);d.rotation.x=-.83,s(d,1,1,"P=vec3(6.88*x-3.44,3.44*d,0.);",`float r=length(P.xy);
     gl_FragColor=vec4(h,step(r,3.42)*(.1*rule(56.*x)+.54*line(r-3.31,55.)+.26*line(P.x,58.)));`);for(const l of[-1,1])t.star(d,1250).position.x=l*3.4;s(n,1,1,"P=vec3(10.*x-5.,3.2*d,-1.7);",`vec2 p=P.xy;
      float plume=exp(-sq(p.x+.6-.32*sin(3.*p.y))*2.)*(1.-smoothstep(.2,1.3,p.y));
      float halo=exp(-.27*sq(p.x)-.62*sq(p.y-.52));
      vec3 sky=mix(vec3(.99,.31,.095),vec3(.11,.46,.91),C);
      gl_FragColor=vec4(sky,(1.-L)*halo*(.86-.75*plume));`);for(let l=0;l<26;l++){const c=(l-12.5)*.153,h=a().toFixed(3);s(n,152,8,`float f=${h},q=9.*x-4.5;
      float curl=sin(1.45*q+f+.23*T)+.31*sin(3.6*q+3.*f+.37*T);
      float bend=exp(-sq(q+.75))*1.17-.61*exp(-sq(q-.47)*3.);
      P=vec3(q+.27*curl,${c.toFixed(3)}+.32*curl+.74*bend+.29*d,(f-.5)*1.4+.37*cos(q+f+d));`,`float hair=sq(sin(37.*y+3.*sin(18.*x)+.5*sin(79.*x)));
      float alpha=sq(cos(pi*(A-B+.5)));
      vec3 tint=mix(h,vec3(.33,.51,.89),${h});
      gl_FragColor=vec4(tint,alpha*sin(pi*x)*(.16*hair+.96*line(d,42.)+.19*line(d,3.))); `)}return i(n,3800,()=>{const l=a()*9-4.5;return[l,.48*La(l*1.4)+(a()-.5)*3.87,a()]},93,".81*(1.-L)"),r(["Filter angle","Field axis"],(l,c)=>{n.rotation.z=.24+is*c,d.rotation.z=is*l},11,[.5,.5],(l,c)=>Wo(is*(l-c))**2)}function Q0(t,e){const a=e==="b";switch(t){case"wave_shaper":return e==="c"?X0(xi()):null;case"polarization_filter":return a?null:K0(xi());default:return null}}const{additive:wi,attach:Mo,casting:J0,ring:As}=Hs,{PI:br,exp:ed}=Math,td=br*2,es=(t,e=0,a=0,s=0)=>Mo(t,new O,e,a,s),ra=`
  uniform float time,cold,a,b,lock;
  varying vec2 st;
  varying vec3 local,N,V;
  vec3 unit(vec3 p){return p/max(.00001,length(p));}
  vec3 accent(){return mix(vec3(1.,.53,.17),vec3(.18,.75,1.),cold);}
  vec3 mint(){return mix(vec3(.27,1.,.69),vec3(.49,1.,.93),cold);}
  float sq(float x){return x*x;}
  float line(float x,float k){return exp(-abs(x)*k);}
  float hash3(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
  float noise3(vec3 p){
    vec3 i=floor(p),f=fract(p),e=vec3(1,0,0); f=f*f*(3.-2.*f);
    return mix(mix(mix(hash3(i),hash3(i+e),f.x),mix(hash3(i+e.yxz),hash3(i+e+e.yxz),f.x),f.y),
      mix(mix(hash3(i+e.zyx),hash3(i+e+e.zyx),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+1.),f.x),f.y),f.z);
  }
  float cloud(vec3 p){
    float w=noise3(p);
    return .48*w+.28*noise3(p*2.7+w)+.16*noise3(p*7.9+2.*w)+.08*noise3(p*22.);
  }`,sd=`
  float ruling(float x){
    float w=max(.0001,fwidth(x));
    return (1.-smoothstep(.15,.94,abs(fract(x+.5)-.5)/w))*(1.-smoothstep(.32,.84,w));
  }
  float spiral(vec2 q){
    float r=length(q),u=atan(q.y,q.x+.00001)+3.6*log(.19+r);
    float dust=cloud(vec3(q*9.,2.));
    float lanes=exp(-sq(3.2*sin(u+.74*dust)))*smoothstep(.24,.74,dust);
    return (1.-smoothstep(.55,1.,r))*(1.9*exp(-r*11.)+.16*dust+lanes+.9*exp(-sq(r*29.)));
  }`;function ad(){const t=new O,e=qo(),a={time:{value:0},cold:{value:0},a:{value:0},b:{value:0},lock:{value:0}};function s(f,v=!1,g="",y=!1){return new ke({...v?{}:wi,side:Ze,forceSinglePass:!0,uniforms:a,vertexShader:`${ra} void main(){
        st=uv; vec3 p=position; ${g}
        local=p; N=normalMatrix*normal;
        vec4 mv=${y?"modelViewMatrix[3]+vec4(p.xy*length(modelViewMatrix[0].xyz),0.,0.)":"modelViewMatrix*vec4(p,1.)"};
        V=-mv.xyz; gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`${ra} ${sd} void main(){
        vec3 n=unit(N),v=unit(V),h=accent(),m=mint();
        float face=clamp(abs(dot(n,v)),0.,1.),rim=1.-face;
        ${f}
      }`})}function o(f){return s(`vec3 r=reflect(-v,n);
      float strip=line(r.y+.4*r.x-.46,9.)+.8*line(r.x+.68,18.);
      float lobe=pow(abs(dot(unit(vec3(local.xy,0.)),vec3(.84,.54,0.))),9.);
      float brush=.93+.07*sin(length(local.xy)*730.+95.*local.z);
      vec3 alloy=${f?"vec3(.069,.096,.137)":"mix(h,vec3(1.),.21)"};
      gl_FragColor=vec4(alloy*brush*(.22+.27*face+.83*lobe+strip)+.43*strip*strip+.17*h*rim*rim,1.);`,!0)}const i=o(!1),r=o(!0),n=s(`vec3 r=reflect(-v,n),q=refract(-v,n,.662);
    float glare=line(r.y+.32*r.x-.62,17.)+.52*line(r.x+.61,28.);
    float caustic=line(q.x-.24*q.y+.25,17.);
    gl_FragColor=vec4(mix(h,vec3(.39,.75,1.),.65),.027+.48*pow(rim,3.)+.32*glare+.065*caustic);`);function d(f,v,g){return Mo(f,new U(v,g))}function l(f,v,g=0,y=180){const b=es(f,0,0,g),w=Math.min(.18,v*.19);return J0(b,r,12,v-w,v,.074,.022,.009,0,!1),As(b,v+.005,.021,i),As(b,v-w,.015,i),d(b,new Ls(v-w,v,192),s(`
      float x=(atan(local.y,local.x)/6.2831853+.5)*${y.toFixed(1)};
      float y=(${v.toFixed(5)}-length(local.xy))/${w.toFixed(5)};
      float scale=ruling(x)*step(y,.4)+ruling(x/5.)*step(y,.71)+ruling(x/10.)*step(y,.91);
      gl_FragColor=vec4(mix(h,vec3(1.),.35),.86*scale+.32*line(y-.88,24.));`)).position.z=.05,b}const c=new W;function h(f,v,g="h",y="1."){const b=d(f,c,s(`vec2 q=st-.5; float d=length(q);
      float spike=(line(q.y,290.)+.64*line(q.x,280.)+.44*line(abs(q.x)-abs(q.y),260.)*exp(-d*6.))*exp(-d*6.);
      vec3 glow=mix(${g},vec3(1.),.86*exp(-d*21.));
      gl_FragColor=vec4(glow*(${y}),(1.-smoothstep(.32,.5,d))*(2.5*exp(-sq(49.*d))+.63*exp(-14.*d)+spike));`,!1,"",!0));return b.scale.setScalar(v),b}function p(f,v,g,y,b="mix(accent(),vec3(.65,.83,1.),f)",w=""){const S=new Be().setAttribute("position",new ze(Array.from({length:v},(z,T)=>y(T)).flat(),3)),P=Mo(f,new Ie(S,new ke({...wi,uniforms:a,vertexShader:`${ra} varying float f; void main(){
        f=hash3(position*1.7+.3); vec3 p=position; ${w} local=p;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=max(1.,${g.toFixed(1)}*(.25+.75*f*f)/max(.25,gl_Position.w)); }`,fragmentShader:`${ra} varying float f; void main(){
        vec2 q=gl_PointCoord-.5; float d=length(q);
        gl_FragColor=vec4(${b},.85*exp(-64.*d*d)+.14*exp(-16.*d*d)); }`})));return w&&(P.frustumCulled=!1),P}function u(f,v,g,y,b=""){const w=es(f,0,0,y);d(w,new W(v,g),s(`
      vec2 q=2.*st-1.,e=1.-abs(q);
      float edge=min(e.x,e.y), grid=ruling(st.x*10.)+ruling(st.y*8.);
      float ticks=ruling(st.x*100.)*step(e.y,.046)+ruling(st.y*80.)*step(e.x,.036);
      vec3 col=mix(vec3(.33,.68,1.),h,.31)*(.034+.09*rim+.046*grid+.72*ticks+
        .76*line(edge,165.)+.24*line(edge-.027,185.)+.06*line(q.x+.34*q.y-.67,6.));
      ${b}
      gl_FragColor=vec4(col,1.);`));const S=new j(v*.084,.065,.093);for(const P of[-1,1])for(const z of[-1,1])d(w,S,i).position.set(P*v*.46,z*g*.5,0);return w}p(t,2200,55,()=>[(e()-.5)*24,(e()-.5)*15,-4-e()*7]);function m(f,v,g,y,b){a.time.value=f,a.a.value=v,a.b.value=g,a.lock.value=y,a.cold.value=b}return{root:t,rand:e,brass:i,obsidian:r,glass:n,shader:s,mesh:d,dial:l,halo:h,dust:p,plate:u,frame:m}}function od(t){const e=es(t.root);t.dial(e,2.92,-.2,240),t.mesh(e,new Xe(3.21,128),t.shader(`
    float r=length(local.xy),d=max(0.,r-.79);
    vec2 dir=local.xy/max(.001,r);
    vec3 stream=vec3(dir*9.,r*.47-time*.064);
    float wind=cloud(stream),wisps=noise3(vec3(dir*134.,wind*4.+r));
    float rays=pow(wind+.27*wisps,4.)*6.+.34*wisps;
    float veil=(.32+rays)*exp(-1.68*d)+1.55*exp(-9.*d)+1.42*line(r-.82,64.);
    vec3 light=mix(h,vec3(1.,.96,.89),exp(-5.*d));
    gl_FragColor=vec4(light*veil*(1.-smoothstep(2.4,3.2,r))*(1.4-.54*lock),1.);`));const a=es(e,0,0,.26);t.mesh(a,new te(.81,.85,.11,128),t.obsidian).rotation.x=br/2,As(a,.813,.016,t.brass).position.z=.056,As(a,.746,.008,t.obsidian).position.z=.06,t.halo(a,3.5,"mix(h,vec3(1.),.43)","1.9-.83*lock").position.set(.626,.53,.092);for(let o=0;o<3;o++){const i=es(a);i.rotation.z=o*td/3-.17,t.mesh(i,new j(2.14,.033,.036),t.obsidian).position.x=1.84}const s=[1.32,1.96,2.52].map((o,i)=>{const r=es(e,0,0,.06);return As(r,o,.007,t.shader("gl_FragColor=vec4(m,.23*lock);")),t.halo(r,1.27,"m","1.75*lock*lock").position.x=o,{orbit:r,i}});return(o,i,r)=>{a.position.set(i*2.35,r*2.35,.26),s.forEach(({orbit:n,i:d})=>{n.rotation.z=.4+d*2.24+o*(.24-.061*d)})}}function id(t,e){return Ho(t==="coronagraph_mask"&&e==="b"?["Occulter X","Occulter Y",.5,.5,od]:void 0,.35)}function Ho(t,e){if(!t)return null;const[a,s,o,i,r]=t,n=ad(),d=r(n);return{root:n.root,cameraPos:[0,e,8.8],cameraLookAt:[0,0,0],fov:40,tuneLabel:a,tuneBLabel:s,update(l){const c=l.tune01-o,h=l.tuneB01-i,p=l.reducedMotion?0:l.t,u=ed(-14*(c*c+h*h));return n.frame(p,c,h,u,1-Q.smoothstep(l.warmth01,.22,.9)),n.root.rotation.set(-l.pointerY*.05,l.pointerX*.08,0),d(p,c,h,u),u},dispose(){const l=new Set([n.brass,n.obsidian,n.glass]);n.root.traverse(c=>{(c instanceof U||c instanceof Ie||c instanceof Pa)&&(l.add(c.geometry),Array.isArray(c.material)?c.material.forEach(h=>l.add(h)):l.add(c.material))}),l.forEach(c=>c.dispose()),n.root.clear()}}}const{attach:xr,ring:rd}=Hs,{PI:Ma,sin:fa}=Math,ki=Ma*2,Bs=(t,e=0,a=0,s=0)=>xr(t,new O,e,a,s);function nd(t){const{mesh:e,shader:a,halo:s}=t;let o;function i(d,l,c){const h=e(d,o??=new at(1,64,40),c);return h.scale.setScalar(l),h}function r(d,l,c=!1){const h=Bs(d),p=c?"vec3(.39,.73,1.)":"h";return i(h,l,a(`vec3 q=local*5.+time*.13; float s=noise3(q+noise3(q*1.7));
      float cell=cloud(6.*q+2.*s), heat=.61*s+.83*cell+.21*noise3(q*22.);
      vec3 fire=mix(${p}*vec3(.54,.24,.14),${p},smoothstep(.41,.89,heat));
      fire+=vec3(1.,.94,.83)*smoothstep(.82,1.17,heat);
      gl_FragColor=vec4(fire*(.42+.73*sqrt(face))+.52*pow(rim,3.)*${p},1.);`,!0)),e(h,new W(2,2),a(`vec2 q=local.xy;
      float d=length(q),u=atan(q.y,q.x+.00001),e=abs(d-.4);
      float plume=cloud(vec3(q/max(.01,d)*9.,d*5.-time*.31));
      float rays=sq(sin(53.*u+plume*5.))+.5*sq(sin(127.*u));
      gl_FragColor=vec4(${p},(.29+sq(plume)*rays*1.93)*line(e,14.)+.68*line(e,76.));`,!1,"",!0)).scale.setScalar(l*2.5),s(h,1.15+l*7.6,p,"1.46"),h}function n(d,l,c=160){const h=e(d,new W(1,1,c,1),a(`float d=abs(st.y-.5);
      float wake=line(st.x-fract(.23*time),27.);
      gl_FragColor=vec4(h+.32,(.46*exp(-6.*d)+1.7*exp(-28.*d))*(.81+.42*lock+.54*wake));`));h.frustumCulled=!1;const p=h.geometry.attributes.position;return u=>{for(let m=0;m<=c;m++){const{x:f,y:v,z:g}=u(m/c);p.setXYZ(m,f,v+l,g),p.setXYZ(m+c+1,f,v-l,g)}p.needsUpdate=!0}}return{...t,ball:i,star:r,ribbon:n}}function ld(t){const e=Bs(t.root,0,.53);e.rotation.set(-.98,0,.14,"ZXY");const a=(i,r)=>-1.02/Math.hypot(i+.89,r,.43)-.81/Math.hypot(i-1.17,r,.38),s=new W(9,6.7,192,112),o=s.attributes.position;for(let i=0;i<o.count;i++)o.setZ(i,a(o.getX(i),o.getY(i)));return s.computeVertexNormals(),t.mesh(e,s,t.shader(`vec2 q=st*vec2(42.,32.);
    float grid=max(ruling(q.x),ruling(q.y));
    float fall=1.-smoothstep(3.55,4.52,length(local.xy));
    float wave=line(fract(-local.z*3.-time*.21)-.5,9.);
    float contour=ruling(local.z*8.);
    gl_FragColor=vec4(mix(h,vec3(.32,.54,1.),.43*rim),fall*(.03+.16*rim*rim+.35*grid+.17*contour+.21*wave));`)),{bed:e,potential:a}}function cd(t){const{bed:e,potential:a}=ld(t);t.star(e,.32).position.set(-.89,0,-2.42),t.star(e,.23,!0).position.set(1.17,0,-2.3);const s=t.star(e,.091),o=t.ribbon(e,.25),i=Bs(e),r=Bs(e),n=new ue(1,0,0);t.dust(r,485,92,()=>[t.rand(),t.rand()-.5,t.rand()-.5],"mix(accent(),vec3(1.),.53)*(1.-abs(local.x))",`
      float age=fract(position.x+time*1.51);
      p=vec3(-age,position.y*age*.54,position.z*age*.54);`),t.mesh(s,new $i(.134,.44,8).rotateZ(-Ma/2),t.brass),t.halo(s,2.87,"h","1.8"),i.rotation.set(.36,-.72,0),t.dial(i,.5,0,50),rd(i,.31,.024,t.shader("gl_FragColor=vec4(mix(h,m,lock),1.);")),t.mesh(i,new Xe(.39,64),t.glass);const d=new ue;return(l,c,h,p)=>{const u=g=>{const y=7.6*(g-.5),b=-1.54+2.95*g+3.5*c*g+1.34*fa(ki*g);return d.set(y,b,a(y,b)+.16+.17*fa(Ma*g)+h*g*2.48)},m=(.42+l*(.16+.14*h))%1,f=m-.043*fa(ki*m);o(u),s.position.copy(u(f)),r.position.copy(s.position);const v=u(f+.001).sub(s.position).normalize();r.quaternion.setFromUnitVectors(n,v),s.quaternion.copy(r.quaternion),r.scale.setScalar(.32+1.37*Math.exp(-64*(f-.5)**2)),i.position.set(3.8,1.41,a(3.8,1.41)+.16),i.rotation.z=l*.54,i.scale.setScalar(1+p*.14)}}function dd(t){const e=Bs(t.root,0,-.36);e.scale.setScalar(.88),e.rotation.set(.47,-.16,-.045);const a=t.plate(e,7.53,5.23,0);a.rotation.x=-Ma/2,a.position.y=-1.31;for(const i of[-1,1]){const r=t.dial(e,.32,0,40);r.position.set(i*3.58,-.37,2.44),t.halo(r,1.42)}const s=t.shader(`float d=1.-st.y;
    vec3 glow=mix(h,vec3(.47,.74,1.),smoothstep(-2.,2.,local.z));
    float crest=exp(-d*91.)+.43*exp(-d*17.);
    float echo=line(d-.14,114.)+.51*line(d-.24,93.);
    glow*=.86+.44*sq(cos(local.z*2.-time*1.7));
    gl_FragColor=vec4(vec3(.012,.029,.048)+glow*(.018+.38*echo+crest*(.83+.41*lock))+.19*crest,1.);`,!0,`float j=float(gl_InstanceID), z=j/47.-.5, x=p.x*7.1;
    float dx=x-3.5*a-6.*b*z-.36*(1.-lock)*sin(time*2.+j*.87);
    float pulse=exp(-sq(dx*2.7))+.37*exp(-sq((dx+.43)*2.1));
    float ripple=noise3(vec3(x*9.,j,time*.74))-.5;
    float height=pulse*(1.39+.34*cos(j*.46-time*2.)+.56*ripple)+.12*ripple+.38*exp(-sq((dx-1.14-.35*b)*3.2));
    p=vec3(x,height+(st.y-1.)*1.94-z*1.29,z*4.86);`),o=xr(e,new ce(new W(1,1,320,1),s,48));return o.frustumCulled=!1,o.geometry.addEventListener("dispose",()=>o.dispose()),(i,r,n)=>{e.rotation.y=-.16+.23*n,e.rotation.z=.061*r+.031*fa(i*.31)}}function hd(t,e){const a=t==="gravity_slingshot"&&e==="b"?["Launch angle","Thrust",.61,.44,cd]:t==="pulsar_echo"&&e==="c"?["Phase","Period",.66,.34,dd]:void 0;if(!a)return null;const[s,o,i,r,n]=a,d=Ho([s,o,i,r,l=>n(nd(l))],0);return d&&{...d,cameraPos:[0,0,10],fov:37}}const{attach:pd}=Hs,{PI:Po,sin:Si,cos:md}=Math,ud=Po*2,ao=(t,e=0,a=0,s=0)=>pd(t,new O,e,a,s);function fd(t){const e=ao(t.root);e.rotation.set(.19,0,-.17),e.scale.setScalar(.91);const a=ao(e),s=t.shader(`
    vec3 p=local*vec3(2.6,1.3,2.6);
    float w=cloud(p*2.3+cloud(p)*2.1),f=noise3(p*15.+w*3.);
    float edge=line(w-.58,17.),hit=line(local.y-a*3.2,17.);
    vec3 tone=mix(vec3(.12,.28,.59),h,smoothstep(.26,.69,w+.16*f));
    vec3 cut=mix(h,m,smoothstep(-.44,.34,b));
    float density=(.057+.17*rim+.094*edge)*(.28+w);
    gl_FragColor=vec4(tone*density+cut*hit*(.12+w*.45),1.);`,!1,`
      float y=p.y,w=cloud(p*vec3(2.6,1.5,2.6)),f=noise3(p*8.);
      p.xz*=.38+.96*w+.26*f;
      p.x+=.22*sin(y*2.3)+.09*cos(6.*y); p.z+=.14*cos(3.*y);
      p.y+=.36*w-.18;`),o=new te(.53,1.1,4.17,128,100,!1);for(let r=0;r<3;r++){const n=t.mesh(a,o,s);n.rotation.y=r*1.93,n.scale.set(1-r*.15,1,1-r*.15)}t.dust(a,4e3,61,()=>{const r=t.rand()*4.25-2.125,n=(1-r*.23)*(.55+.55*t.rand()),d=t.rand()*ud;return[.22*Si(r*2.3)+n*md(d),r,n*Si(d)]},"mix(accent(),mint(),f)*(.38+.6*line(local.y-a*3.2,7.))");for(const r of[-1,1]){const n=t.dial(e,1.62-r*.33,0,150);n.position.y=r*2.21,n.rotation.x=-Po/2}const i=ao(e);return i.rotation.x=-Po/2,t.dial(i,1.91,0,180),t.mesh(i,new Xe(1.74,128),t.shader(`
    float r=length(local.xy); gl_FragColor=vec4(mix(h,m,lock),.07+.31*ruling(r*6.)+.73*line(r-1.67,39.));`)),t.halo(e,2.45,"m","1.13+lock").position.set(-.32,0,.72),(r,n)=>{a.rotation.y=r*.12,i.position.y=n*3.2}}const vd=new Map([["multiband_loupe",{c:["Tomogram Height","Spectral Band",.54,.62,fd]}]]);function gd(t,e){return Ho(vd.get(t)?.[e],.3)}const yd=[Q0,hd,id,gd];function bd(t,e){for(const a of yd){const s=a(t,e);if(s)return s}return xd(t,e)}function xd(t,e){const a=new O,s=t.split("").reduce((h,p)=>h+p.charCodeAt(0),0),o=e==="b"?3:5,i=[],r=[],n=[],d=new Ee(.62,e==="b"?2:0),l=new mt({color:e==="b"?16039288:8838399,emissive:e==="b"?7028498:1461368,emissiveIntensity:.75,metalness:.72,roughness:.22,wireframe:e==="c"});i.push(d),r.push(l);const c=new U(d,l);a.add(c);for(let h=0;h<o;h++){const p=new ot(1.15+h*.36,.025,14,96),u=new mt({color:h%2===0?15318652:9033471,emissive:h%2===0?3876107:1061455,emissiveIntensity:.45,metalness:.85,roughness:.2});i.push(p),r.push(u);const m=new U(p,u);m.rotation.set((s+h*29)%100*.03,h*.6,0),a.add(m),n.push(m)}return{root:a,cameraPos:[0,1.8,5.4],cameraLookAt:[0,0,0],fov:46,tuneLabel:"Primary Axis",tuneBLabel:"Phase Coupling",update(h){const p=Math.max(0,1-Math.hypot(h.tune01-.65,h.tuneB01-.5)*1.85),u=h.reducedMotion?0:h.t;return c.rotation.y=u*.55+h.tune01*Math.PI*2,c.rotation.x=h.tuneB01*Math.PI,l.emissiveIntensity=.5+p*1.2,n.forEach((m,f)=>{const v=f%2===0?1:-1;m.rotation.y=u*.22*v+h.tune01*Math.PI*(f+1)*.35,m.rotation.x=(1-p)*(.4+f*.25)+h.tuneB01*.5}),p},dispose(){i.forEach(h=>h.dispose()),r.forEach(h=>h.dispose())}}}const wd=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,kd=`
precision highp float;
varying vec2 vUv;
uniform sampler2D uScene;
uniform vec2 uResolution;
uniform float uTime;
uniform float uWarmth;
uniform float uLock;
uniform int uMode;
uniform int uModeB;
uniform float uBlend;

float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

vec3 tap(vec2 uv) {
  return texture2D(uScene, clamp(uv, 0.001, 0.999)).rgb;
}

vec3 softBloom(vec2 uv, vec2 px) {
  vec3 b = vec3(0.0);
  b += tap(uv + vec2(3.0, 0.0) * px) + tap(uv - vec2(3.0, 0.0) * px);
  b += tap(uv + vec2(0.0, 3.0) * px) + tap(uv - vec2(0.0, 3.0) * px);
  b += tap(uv + vec2(5.5, 4.0) * px) + tap(uv - vec2(5.5, 4.0) * px);
  b += tap(uv + vec2(-5.5, 4.0) * px) + tap(uv + vec2(5.5, -4.0) * px);
  return b * 0.125;
}

vec3 jwstPalette(float x) {
  vec3 c0 = vec3(0.015, 0.012, 0.045);
  vec3 c1 = vec3(0.18, 0.05, 0.42);
  vec3 c2 = vec3(0.76, 0.12, 0.42);
  vec3 c3 = vec3(1.0, 0.56, 0.14);
  vec3 c4 = vec3(1.0, 0.97, 0.86);
  vec3 col = mix(c0, c1, smoothstep(0.0, 0.24, x));
  col = mix(col, c2, smoothstep(0.20, 0.48, x));
  col = mix(col, c3, smoothstep(0.44, 0.76, x));
  return mix(col, c4, smoothstep(0.72, 1.0, x));
}

// Keep midtones linear and leave headroom for the final film grain.
vec3 shoulder(vec3 color) {
  vec3 excess = max(color - 0.68, 0.0);
  return min(color, 0.68) + excess / (1.0 + excess * 3.3);
}

vec3 evalLens(int mode, vec2 uv, vec2 px, float aspect, vec2 centered, float rad, vec3 src, vec3 bloom) {
  vec3 col = src;
  if (mode == 0) {
    vec3 anam = (tap(uv + vec2(8.0 * px.x, 0.0)) + tap(uv - vec2(8.0 * px.x, 0.0))) * 0.5;
    float hi = smoothstep(0.48, 1.1, luma(anam));
    vec3 flareTint = mix(vec3(0.55, 0.86, 1.0), vec3(1.0, 0.78, 0.48), uWarmth);
    col = src + bloom * 0.16 + flareTint * hi * (0.14 + 0.16 * uLock);
  } else if (mode == 1) {
    float tl = luma(tap(uv + vec2(-1.4, 1.4) * px));
    float tr = luma(tap(uv + vec2(1.4, 1.4) * px));
    float bl = luma(tap(uv + vec2(-1.4, -1.4) * px));
    float br = luma(tap(uv + vec2(1.4, -1.4) * px));
    float gx = (tr + br) - (tl + bl);
    float gy = (tl + tr) - (bl + br);
    float edge = clamp(length(vec2(gx, gy)) * 3.8, 0.0, 1.0);
    float y = clamp(luma(src) * 1.15, 0.0, 1.0);
    vec2 gridUv = uv * vec2(24.0 * aspect, 24.0);
    float grid = (exp(-abs(fract(gridUv.x) - 0.5) * 44.0) + exp(-abs(fract(gridUv.y) - 0.5) * 44.0)) * 0.11;
    float tooth = (hash21(floor(gl_FragCoord.xy * 0.8)) - 0.5) * 0.045;
    vec3 paper = vec3(0.025, 0.088, 0.21) + tooth;
    vec3 cyanInk = vec3(0.52, 0.86, 1.0);
    vec3 chalk = vec3(0.92, 0.98, 1.0);
    col = mix(paper, cyanInk, smoothstep(0.04, 0.65, y) * 0.78) + chalk * (edge * 0.95 + smoothstep(0.58, 1.0, y) * 0.65) + cyanInk * grid;
  } else if (mode == 2) {
    float y = clamp(luma(src) * 1.18 + luma(bloom) * 0.34, 0.0, 1.0);
    col = jwstPalette(pow(y, 0.84)) + vec3(0.18, 0.04, 0.22) * smoothstep(0.12, 0.75, luma(bloom));
  } else if (mode == 3) {
    vec2 dir = centered / max(0.001, rad);
    float spread = (0.0045 + 0.014 * smoothstep(0.08, 0.65, rad)) * (1.0 + 0.28 * uLock);
    vec2 stepUv = (dir * spread) / vec2(aspect, 1.0);
    vec3 cR = tap(uv + stepUv * 1.45) * vec3(1.18, 0.16, 0.05);
    vec3 cO = tap(uv + stepUv * 0.90) * vec3(1.05, 0.55, 0.08);
    vec3 cG = tap(uv + stepUv * 0.15) * vec3(0.16, 1.08, 0.42);
    vec3 cC = tap(uv - stepUv * 0.55) * vec3(0.08, 0.88, 1.12);
    vec3 cB = tap(uv - stepUv * 1.15) * vec3(0.22, 0.28, 1.24);
    vec3 cV = tap(uv - stepUv * 1.65) * vec3(0.76, 0.16, 1.12);
    vec3 prism = (cR + cO + cG + cC + cB + cV) * 0.44;
    col = mix(src, prism, 0.82) + bloom * 0.22;
  } else if (mode == 4) {
    float ang = atan(centered.y, centered.x);
    vec2 drift = vec2(sin(uv.y * 10.0 + uTime * 0.7), cos(uv.x * 10.0 - uTime * 0.55)) * (0.0042 * smoothstep(0.08, 0.55, rad));
    vec3 wSrc = vec3(tap(uv + drift * 1.3).r, tap(uv + drift * 0.5).g, tap(uv - drift * 1.2).b);
    vec3 wBloom = softBloom(uv + drift, px * 1.65);
    vec3 dreamTint = mix(vec3(0.68, 0.42, 1.0), vec3(1.0, 0.72, 0.42), 0.5 + 0.5 * sin(ang * 2.0 + uTime * 0.35));
    col = mix(wSrc, wSrc * 1.1 + wBloom * dreamTint * 0.88, 0.65);
    col += dreamTint * smoothstep(0.18, 0.85, luma(wBloom)) * 0.26;
  } else if (mode == 15) {
    // 15 · Chagall Cobalt Night Gouache: impasto ultramarine brushstrokes + cadmium-gold glow
    vec2 brushUv = uv + vec2(sin(uv.y * 68.0 + uTime * 0.25), cos(uv.x * 54.0 - uTime * 0.2)) * 0.0024;
    vec3 p0 = tap(brushUv);
    vec3 p1 = tap(brushUv + vec2(3.5, 1.5) * px);
    vec3 p2 = tap(brushUv - vec2(3.5, 1.5) * px);
    vec3 dab = (p0 * 0.5 + (p1 + p2) * 0.25) + bloom * 0.34;
    float y = clamp(luma(dab) * 1.24, 0.0, 1.2);
    float weave = 0.94 + 0.06 * sin(gl_FragCoord.x * 1.7) * cos(gl_FragCoord.y * 1.7);
    vec3 cobalt = vec3(0.05, 0.11, 0.34);
    vec3 ultramarine = vec3(0.16, 0.34, 0.78);
    vec3 cadmium = mix(vec3(1.0, 0.76, 0.26), vec3(1.0, 0.46, 0.58), smoothstep(0.3, 0.9, rad));
    vec3 painted = mix(cobalt, ultramarine, smoothstep(0.04, 0.42, y));
    painted = mix(painted, cadmium * 1.18, smoothstep(0.32, 0.86, y));
    col = mix(painted, painted + vec3(1.0, 0.96, 0.84) * smoothstep(0.75, 1.15, y), 0.75) * weave;
  } else if (mode == 17) {
    // Two rising thermal layers, with a quiet axial region.
    float heat = smoothstep(0.17, 0.82, uWarmth);
    float field = smoothstep(0.07, 0.62, rad);
    vec2 p = centered * vec2(13.0, 22.0) - vec2(0.17, 1.24) * uTime;
    float air = sin(p.y + 1.8 * sin(p.x + p.y * 0.23)) + 0.48 * sin(2.4 * p.y - p.x);
    vec2 wave = vec2(air, sin(p.y * 1.6 + cos(p.x * 2.0) + air) + 0.4 * sin(p.y * 4.0));
    vec3 ray = tap(uv + wave * (0.0038 * field) / vec2(aspect, 1.0));
    vec3 sun = mix(vec3(0.43, 0.73, 1.0), vec3(1.0, 0.54, 0.17), heat);
    float y = luma(ray);
    vec3 sand = mix(sun * 1.5, vec3(1.24, 1.17, 1.11), smoothstep(0.22, 1.0, y));
    vec3 grade = mix(ray, sand * y, 0.74) + sun * bloom * 0.28;
    float haze = exp(-abs(centered.y + 0.13 + 0.02 * air) * 4.2);
    grade += sun * (0.028 + 0.12 * haze) * field;

    // One suspended glint per cell. Keep its halo clear of the cell boundary.
    vec2 dust = centered * 14.0 - vec2(0.085, 0.15) * uTime;
    vec2 id = floor(dust);
    float seed = hash21(id);
    vec2 offset = vec2(seed, hash21(id + 7.2)) - 0.5;
    offset += 0.13 * sin(vec2(0.83, 0.51) * uTime + seed * 43.0);
    float d = length(fract(dust) - 0.5 - offset * 0.57) * uResolution.y / 14.0;
    float blink = 0.5 + 0.5 * cos(seed * 71.0 + uTime * (0.9 + seed));
    float spark = 1.0 - smoothstep(0.08, 0.85 + seed, d);
    grade += sun * (spark + 0.22 * exp(-0.65 * d)) * (0.13 + blink * blink) * (0.24 + field);
    col = shoulder(grade);
  }
  return col;
}

void main() {
  vec2 px = 1.0 / max(vec2(1.0), uResolution);
  float aspect = uResolution.x / max(1.0, uResolution.y);
  vec2 centered = (vUv - 0.5) * vec2(aspect, 1.0);
  float rad = length(centered);
  vec3 src = tap(vUv);
  vec3 bloom = softBloom(vUv, px);
  vec3 col = evalLens(uMode, vUv, px, aspect, centered, rad, src, bloom);
  if (uBlend > 0.001 && uModeB != uMode) {
    vec3 colB = evalLens(uModeB, vUv, px, aspect, centered, rad, src, bloom);
    col = mix(col, colB, clamp(uBlend, 0.0, 1.0));
  }

  // Subtle Zeiss optical vignette & film grain
  float vig = 1.0 - smoothstep(0.52, 1.12, rad) * 0.26;
  float grain = (hash21(floor(gl_FragCoord.xy) + floor(uTime * 18.0) * 7.3) - 0.5) * 0.024;
  gl_FragColor = vec4(max(vec3(0.0), col * vig + grain), 1.0);
}
`;class Sd{root=new O;domeGroup=new O;domeMat;mode="dome";frozenTime=0;constructor(){this.domeMat=new Io({color:14264428,transparent:!0,opacity:.24,blending:Mt,depthWrite:!1});const e=[],a=11.5;for(let o=0;o<12;o++){const i=o/12*Math.PI*2;for(let r=0;r<24;r++){const n=-.25+r/24*(Math.PI*.5+.25),d=-.25+(r+1)/24*(Math.PI*.5+.25);e.push(Math.cos(n)*Math.cos(i)*a,Math.sin(n)*a-1.5,Math.cos(n)*Math.sin(i)*a,Math.cos(d)*Math.cos(i)*a,Math.sin(d)*a-1.5,Math.cos(d)*Math.sin(i)*a)}}this.domeGroup.add(new Co(new Be().setAttribute("position",new ze(e,3)),this.domeMat));const s=new U(new Ls(a*.98,a*1,96),new Ei({color:16039288,transparent:!0,opacity:.22,side:Ze,blending:Mt,depthWrite:!1}));s.rotation.x=Math.PI*.5,s.position.y=-3.4,this.domeGroup.add(s),this.domeGroup.visible=!0,this.root.add(this.domeGroup)}setMode(e){this.mode=e,this.domeGroup.visible=e==="dome"}getMode(){return this.mode}update(e,a,s=!1){const o=s?this.frozenTime:this.frozenTime=e,i=Math.max(0,Math.min(1,(a-.18)/.72));this.domeMat.color.setHex(i>.38?14264428:7522549),this.domeGroup.visible&&(this.domeGroup.rotation.y=o*.025)}dispose(){this.root.traverse(e=>{(e instanceof U||e instanceof Pa||e instanceof Ie)&&(e.geometry.dispose(),Array.isArray(e.material)?e.material.forEach(a=>a.dispose()):e.material.dispose())}),this.root.clear()}}const va=Math.PI*2;class Md{constructor(e){this.host=e,this.canvas=document.createElement("canvas"),this.canvas.className="mgs-3d-vector-hud",Object.assign(this.canvas.style,{width:"100%",height:"100%",display:"block"}),this.canvas.hidden=!0,this.host.appendChild(this.canvas),this.ctx=this.canvas.getContext("2d"),this.resize()}canvas;ctx;enabled=!1;history=[];setEnabled(e){this.enabled=e,this.canvas.hidden=!e,e&&this.resize()}isEnabled(){return this.enabled}resize(){const e=Math.max(2,this.host.clientWidth||1280),a=Math.max(2,this.host.clientHeight||720),s=Math.min(window.devicePixelRatio||1,2);this.canvas.width=Math.round(e*s),this.canvas.height=Math.round(a*s)}render(e){const a=!!(e.gameplaySnap&&(e.gameplaySnap.active||e.gameplaySnap.burst01>.01)),s=!!(e.tactile&&(e.tactile.shiftTuning||e.tactile.rippleAge01<1));if(!this.enabled&&!a&&!s){this.canvas.hidden||(this.canvas.hidden=!0);return}this.canvas.hidden&&(this.canvas.hidden=!1,this.resize());const o=Math.min(window.devicePixelRatio||1,2),i=this.canvas.width/o,r=this.canvas.height/o,n=this.ctx;if(n.setTransform(o,0,0,o,0,0),n.clearRect(0,0,i,r),!this.enabled){e.gameplaySnap&&So(n,i,r,e.gameplaySnap,e.warmth01),e.tactile&&Mi(n,i,r,e.tactile,e.tuneA,e.tuneB,e.warmth01);return}this.history.push(e.lock01),this.history.length>72&&this.history.shift();const d=Math.max(0,Math.min(1,(e.warmth01-.18)/.72)),l=d>.38?"#f4bd78":"#8ee2ff",c=d>.38?"rgba(244, 189, 120, 0.30)":"rgba(142, 226, 255, 0.30)",h="#8be9c0",p=i*.5,u=r*.49,m=Math.min(i,r)*.35;n.save(),n.strokeStyle=c,n.lineWidth=1,n.beginPath(),n.arc(p,u,m,-.55,.55),n.stroke(),n.beginPath(),n.arc(p,u,m,Math.PI-.55,Math.PI+.55),n.stroke();const f=(e.orbitYaw*180/Math.PI%360+360)%360,v=e.orbitPitch*180/Math.PI;for(let L=-8;L<=8;L++){const x=L*.068,C=L%4===0,q=C?10:5;n.strokeStyle=C?l:c,n.beginPath(),n.moveTo(p+Math.cos(x)*(m+2),u+Math.sin(x)*(m+2)),n.lineTo(p+Math.cos(x)*(m+2+q),u+Math.sin(x)*(m+2+q)),n.moveTo(p-Math.cos(x)*(m+2),u+Math.sin(x)*(m+2)),n.lineTo(p-Math.cos(x)*(m+2+q),u+Math.sin(x)*(m+2+q)),n.stroke()}const g=-Math.PI*.5+(e.tuneA-.5)*1.8,y=Math.PI*.5+(e.tuneB-.5)*1.8,b=(L,x,C)=>{const q=p+Math.cos(L)*(m-6),re=u+Math.sin(L)*(m-6),Z=p+Math.cos(L)*(m+22),oe=u+Math.sin(L)*(m+22);n.strokeStyle=C,n.lineWidth=1.6,n.beginPath(),n.moveTo(q,re),n.lineTo(Z,oe),n.stroke(),n.fillStyle=C,n.beginPath(),n.arc(Z,oe,3,0,va),n.fill(),n.font="600 9.5px ui-monospace, monospace",n.fillText(x,Z+(Math.cos(L)>=0?7:-58),oe+3)};b(g,`A ${(e.tuneA*100).toFixed(0)}%`,l),b(y,`B ${(e.tuneB*100).toFixed(0)}%`,h);const w=i-210,S=92,P=186,z=54;n.fillStyle="rgba(4, 9, 17, 0.72)",n.fillRect(w,S,P,z),n.strokeStyle=c,n.lineWidth=1,n.strokeRect(w,S,P,z),n.font="600 9px ui-monospace, monospace",n.fillStyle=l,n.fillText(`AZ ${f.toFixed(1)}° · EL ${v.toFixed(1)}°`,w+8,S+13),n.strokeStyle=e.lock01>.8?h:l,n.lineWidth=1.5,n.beginPath(),this.history.forEach((L,x)=>{const C=w+8+x/71*(P-16),q=S+z-8-L*28;x===0?n.moveTo(C,q):n.lineTo(C,q)}),n.stroke();const T=yr[e.minigameId]??"ZEISS 3D INSTRUMENT TELEMETRY";n.font="500 10px ui-monospace, SFMono-Regular, Menlo, monospace",n.fillStyle="rgba(196, 224, 248, 0.84)",n.fillText(T,24,r-86),n.fillStyle=e.lock01>.82?h:l,n.fillText(`LIVE RESONANCE ${(e.lock01*100).toFixed(1)}% · VECTOR OVERLAY ACTIVE`,24,r-70),n.restore(),e.gameplaySnap&&So(n,i,r,e.gameplaySnap,e.warmth01),e.tactile&&Mi(n,i,r,e.tactile,e.tuneA,e.tuneB,e.warmth01)}dispose(){this.canvas.remove()}}function Mi(t,e,a,s,o,i,r){const n=Math.max(0,Math.min(1,(r-.18)/.72)),d=n>.38?"244, 189, 120":"142, 226, 255";if(t.save(),s.rippleAge01<1){const l=1-s.rippleAge01,c=s.rippleX01*e,h=s.rippleY01*a,p=10+s.rippleAge01*48;t.strokeStyle=`rgba(${d}, ${(l*.78).toFixed(2)})`,t.lineWidth=1.6,t.beginPath(),t.arc(c,h,p,0,va),t.stroke(),t.strokeStyle=`rgba(139, 233, 192, ${(l*.45).toFixed(2)})`,t.lineWidth=1,t.beginPath(),t.arc(c,h,p*.56,0,va),t.stroke()}if(s.shiftTuning){const l=s.pointerX01*e,c=s.pointerY01*a;t.strokeStyle=`rgba(${d}, 0.72)`,t.lineWidth=1.2,t.beginPath(),t.arc(l,c,24,0,va),t.moveTo(l-36,c),t.lineTo(l-10,c),t.moveTo(l+10,c),t.lineTo(l+36,c),t.moveTo(l,c-36),t.lineTo(l,c-10),t.moveTo(l,c+10),t.lineTo(l,c+36),t.stroke(),t.font="600 9.5px ui-monospace, monospace",t.fillStyle=n>.38?"#f4bd78":"#8ee2ff",t.fillText(`TUNE A ${Math.round(o*100)}% · B ${Math.round(i*100)}%`,l+30,c-14)}t.restore()}const oo={zeiss:0,cyanotype:1,infrared:2,prism_chromatic:3,oneiric_dream:4,chagall_gouache:15,spice_mirage:17};class Pd{constructor(e,a={}){this.host=e,this.cb=a,this.reducedMotionQuery=typeof window<"u"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null,this.renderer=new zo({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(263951,1),this.renderer.toneMapping=Lo,this.renderer.toneMappingExposure=1.12,Object.assign(this.renderer.domElement.style,{width:"100%",height:"100%",display:"block"}),this.host.appendChild(this.renderer.domElement),this.scene=new qt,this.scene.fog=new Ro(263951,.036),this.camera=new $o(46,16/9,.1,160),this.renderTarget=new la(1280,720,{minFilter:tt,magFilter:tt,format:ln,type:na,depthBuffer:!0}),this.postScene=new qt,this.postCam=new Ri(-1,1,1,-1,0,1),this.postMat=new ke({vertexShader:wd,fragmentShader:kd,depthTest:!1,depthWrite:!1,uniforms:{uScene:{value:this.renderTarget.texture},uResolution:{value:new st(1280,720)},uTime:{value:0},uWarmth:{value:.85},uLock:{value:0},uMode:{value:0},uModeB:{value:0},uBlend:{value:0}}}),this.postQuad=new U(new W(2,2),this.postMat),this.postScene.add(this.postQuad);const s=1400,o=new Float32Array(s*3),i=new Float32Array(s*3);for(let l=0;l<s;l++){const c=24+l*73%58,h=l*2.39996%(Math.PI*2),p=Math.acos(1-2*((l+.5)/s));o[l*3]=c*Math.sin(p)*Math.cos(h),o[l*3+1]=c*Math.cos(p),o[l*3+2]=c*Math.sin(p)*Math.sin(h);const u=l%3===0;i[l*3]=u?1:.72,i[l*3+1]=u?.88:.86,i[l*3+2]=u?.72:1}const r=new Be;r.setAttribute("position",new zs(o,3)),r.setAttribute("color",new zs(i,3));const n=new cn({size:.16,vertexColors:!0,transparent:!0,opacity:.78,depthWrite:!1,blending:Mt});this.starPoints=new Ie(r,n),this.scene.add(this.starPoints),this.backdrop=new Sd,this.scene.add(this.backdrop.root),this.vectorHud=new Md(this.host),this.ambientLight=new dn(7177384,.75),this.keyLight=new Is(16768944,1.85),this.keyLight.position.set(5,7,6),this.rimLight=new no(7657727,2.2,28,1.4),this.rimLight.position.set(-5,3,-5),this.fillLight=new no(15906155,1.4,24,1.5),this.fillLight.position.set(4,-3,3),this.scene.add(this.ambientLight,this.keyLight,this.rimLight,this.fillLight);const d=this.renderer.domElement;d.style.cursor="grab",this.onResizeBound=()=>this.resize(),this.onPointerDownBound=l=>{this.dragging=!0,this.shiftDrag=l.shiftKey||l.button===2,this.lastPtrX=l.clientX,this.lastPtrY=l.clientY;const c=d.getBoundingClientRect();c.width>0&&c.height>0&&(this.rippleX01=(l.clientX-c.left)/c.width,this.rippleY01=(l.clientY-c.top)/c.height,this.rippleAge01=0),d.style.cursor=this.shiftDrag?"crosshair":"grabbing",d.setPointerCapture?.(l.pointerId)},this.onPointerMoveBound=l=>{const c=d.getBoundingClientRect();if(c.width>0&&c.height>0&&(this.pointerX=(l.clientX-c.left)/c.width*2-1,this.pointerY=(l.clientY-c.top)/c.height*2-1),!this.dragging)return;const h=l.clientX-this.lastPtrX,p=l.clientY-this.lastPtrY;this.lastPtrX=l.clientX,this.lastPtrY=l.clientY,this.shiftDrag||l.shiftKey?this.cb.onDialDrag?.(h*.0028,-p*.0028):(this.orbitYaw-=h*.0065,this.orbitPitch=Math.max(-.95,Math.min(.95,this.orbitPitch+p*.0055)))},this.onPointerUpBound=()=>{this.dragging=!1,this.shiftDrag=!1,d.style.cursor="grab"},this.onWheelBound=l=>{l.preventDefault(),this.zoomScale=Math.max(.55,Math.min(1.85,this.zoomScale*(1+l.deltaY*.001)))},d.addEventListener("pointerdown",this.onPointerDownBound),window.addEventListener("pointermove",this.onPointerMoveBound),window.addEventListener("pointerup",this.onPointerUpBound),d.addEventListener("wheel",this.onWheelBound,{passive:!1}),window.addEventListener("resize",this.onResizeBound),this.resize()}renderer;scene;camera;renderTarget;postScene;postCam;postMat;postQuad;starPoints;backdrop;vectorHud;ambientLight;keyLight;rimLight;fillLight;activeRig=null;minigameId="wave_shaper";slot="b";tune01=.38;tuneB01=.54;warmth01=.85;opticalGrade="zeiss";gameplaySnap=null;lastLock=0;pointerX=0;pointerY=0;rippleX01=.5;rippleY01=.5;rippleAge01=1;baseCamPos=new ue(0,1.8,5.4);lookAtPos=new ue(0,0,0);orbitYaw=0;orbitPitch=0;zoomScale=1;autoOrbit=!1;dragging=!1;shiftDrag=!1;lastPtrX=0;lastPtrY=0;active=!1;disposed=!1;rafId=0;elapsed=0;lastMs=0;reducedMotionQuery;onResizeBound;onPointerDownBound;onPointerMoveBound;onPointerUpBound;onWheelBound;loadConcept(e,a){this.disposeActiveRig(),this.minigameId=e,this.slot=a;const s=bd(e,a);return this.activeRig=s,this.scene.add(s.root),this.baseCamPos.set(s.cameraPos[0],s.cameraPos[1],s.cameraPos[2]),this.lookAtPos.set(s.cameraLookAt[0],s.cameraLookAt[1],s.cameraLookAt[2]),this.camera.fov=s.fov,this.camera.updateProjectionMatrix(),this.orbitYaw=0,this.orbitPitch=0,this.zoomScale=1,this.elapsed=0,{tuneLabel:s.tuneLabel,tuneBLabel:s.tuneBLabel}}getActiveKey(){return`${this.minigameId}:${this.slot}`}setParams(e,a,s){this.tune01=e,this.tuneB01=a,this.warmth01=s}setOpticalGrade(e){this.opticalGrade=e,this.postMat.uniforms.uMode.value=oo[e]??0}setOpticalAlchemy(e,a){this.postMat.uniforms.uModeB.value=oo[e]??0,this.postMat.uniforms.uBlend.value=Math.max(0,Math.min(1,a))}setBackdrop(e){this.backdrop.setMode(e)}setVectorsVisible(e){this.vectorHud.setEnabled(e)}setGameplaySnapshot(e){this.gameplaySnap=e}setAutoOrbit(e){this.autoOrbit=e}setCameraPreset(e){e==="hero"?this.setOrbit(0,0,1):e==="top"?this.setOrbit(.15,-.78,1.08):e==="macro"?this.setOrbit(.32,-.1,.64):e==="side"&&this.setOrbit(1.18,-.12,1.02)}setOrbit(e,a,s=1){this.orbitYaw=e,this.orbitPitch=Math.max(-.95,Math.min(.95,a)),this.zoomScale=Math.max(.55,Math.min(1.85,s))}findLockTarget(){if(!this.activeRig)return[.66,.52];let e=.5,a=.5,s=-1;const o=(i,r)=>this.activeRig.update({t:this.elapsed,tune01:i,tuneB01:r,warmth01:this.warmth01,pointerX:0,pointerY:0,reducedMotion:!0});for(let i=0;i<=10;i++)for(let r=0;r<=10;r++){const n=i/10,d=r/10,l=o(n,d);l>s&&(s=l,e=n,a=d)}for(let i=.05;i>=.008;i*=.45)for(let r=-2;r<=2;r++)for(let n=-2;n<=2;n++){const d=Math.max(0,Math.min(1,e+r*i)),l=Math.max(0,Math.min(1,a+n*i)),c=o(d,l);c>s&&(s=c,e=d,a=l)}return[e,a]}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)):cancelAnimationFrame(this.rafId))}resize(){const e=Math.max(2,this.host.clientWidth||1280),a=Math.max(2,this.host.clientHeight||720),s=Math.min(window.devicePixelRatio||1,2);this.camera.aspect=e/a,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,a,!1);const o=Math.max(2,Math.round(e*s)),i=Math.max(2,Math.round(a*s));this.renderTarget.setSize(o,i),this.postMat.uniforms.uResolution.value.set(o,i),this.vectorHud.resize()}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const a=Math.min(.06,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e;const s=!!this.reducedMotionQuery?.matches;s||(this.elapsed+=a,this.autoOrbit&&!this.dragging&&(this.orbitYaw+=a*.34)),this.rippleAge01<1&&(this.rippleAge01=Math.min(1,this.rippleAge01+a*2.4));const o=Math.max(0,Math.min(1,(this.warmth01-.18)/.72));this.keyLight.color.setRGB(.68+o*.32,.84+o*.04,1-o*.28),this.fillLight.color.setRGB(.42+o*.54,.68+o*.06,.96-o*.52),this.rimLight.color.setRGB(.45+o*.12,.84,1);const i=this.baseCamPos.clone().sub(this.lookAtPos).multiplyScalar(this.zoomScale),r=new hn().setFromVector3(i);if(r.theta+=this.orbitYaw+(s?0:Math.sin(this.elapsed*.22)*.05),r.phi=Math.max(.18,Math.min(Math.PI-.18,r.phi+this.orbitPitch)),i.setFromSpherical(r),this.camera.position.copy(this.lookAtPos).add(i),this.camera.lookAt(this.lookAtPos),this.starPoints.rotation.y=this.elapsed*.012,this.backdrop.update(this.elapsed,this.warmth01),this.activeRig){const n=this.activeRig.update({t:this.elapsed,tune01:this.tune01,tuneB01:this.tuneB01,warmth01:this.warmth01,pointerX:this.pointerX,pointerY:this.pointerY,reducedMotion:s});this.lastLock=Math.max(0,Math.min(1,n)),this.cb.onLockChange?.(this.lastLock)}this.renderer.setRenderTarget(this.renderTarget),this.renderer.render(this.scene,this.camera),this.postMat.uniforms.uTime.value=this.elapsed,this.postMat.uniforms.uWarmth.value=o,this.postMat.uniforms.uLock.value=this.lastLock,this.postMat.uniforms.uMode.value=oo[this.opticalGrade]??0,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCam),this.vectorHud.render({minigameId:this.minigameId,tuneA:this.tune01,tuneB:this.tuneB01,lock01:this.lastLock,warmth01:this.warmth01,orbitYaw:this.orbitYaw,orbitPitch:this.orbitPitch,elapsed:this.elapsed,gameplaySnap:this.gameplaySnap,tactile:{pointerX01:(this.pointerX+1)*.5,pointerY01:(this.pointerY+1)*.5,shiftTuning:this.dragging&&this.shiftDrag,rippleX01:this.rippleX01,rippleY01:this.rippleY01,rippleAge01:this.rippleAge01}})};disposeActiveRig(){this.activeRig&&(this.scene.remove(this.activeRig.root),this.activeRig.dispose(),this.activeRig=null)}dispose(){if(this.disposed)return;this.setActive(!1),this.disposed=!0,this.disposeActiveRig(),this.vectorHud.dispose(),this.backdrop.dispose(),this.renderTarget.dispose(),this.postQuad.geometry.dispose(),this.postMat.dispose(),this.starPoints.geometry.dispose(),this.starPoints.material.dispose();const e=this.renderer.domElement;e.removeEventListener("pointerdown",this.onPointerDownBound),window.removeEventListener("pointermove",this.onPointerMoveBound),window.removeEventListener("pointerup",this.onPointerUpBound),e.removeEventListener("wheel",this.onWheelBound),window.removeEventListener("resize",this.onResizeBound),this.renderer.dispose(),e.remove()}}const et=Math.PI*2;function _d(t,e){const{shell:a,w:s,h:o,elapsed:i,warm:r,accent:n,subtle:d,prog:l}=e;if(a==="telemetry_arc"){const c=s*.5,h=o*.5,p=Math.min(s*.45,o*.56);t.save(),t.translate(c,h),t.strokeStyle=d,t.lineWidth=2,t.beginPath(),t.arc(0,0,p,Math.PI*.68,Math.PI*1.32),t.stroke(),t.strokeStyle=n,t.lineWidth=4,t.beginPath(),t.arc(0,0,p,Math.PI*1.32-Math.PI*.64*r,Math.PI*1.32),t.stroke(),t.strokeStyle=d,t.lineWidth=2,t.beginPath(),t.arc(0,0,p,-Math.PI*.32,Math.PI*.32),t.stroke(),t.strokeStyle="#8be9c0",t.lineWidth=4,t.beginPath(),t.arc(0,0,p,-Math.PI*.32,-Math.PI*.32+Math.PI*.64*l),t.stroke();for(let u=0;u<=16;u++){const m=Math.PI*.68+u/16*Math.PI*.64,f=-Math.PI*.32+u/16*Math.PI*.64,v=u%4===0?10:5;t.strokeStyle=u%4===0?n:d,t.lineWidth=1,t.beginPath(),t.moveTo(Math.cos(m)*(p+5),Math.sin(m)*(p+5)),t.lineTo(Math.cos(m)*(p+5+v),Math.sin(m)*(p+5+v)),t.moveTo(Math.cos(f)*(p+5),Math.sin(f)*(p+5)),t.lineTo(Math.cos(f)*(p+5+v),Math.sin(f)*(p+5+v)),t.stroke()}t.font="600 9.5px ui-monospace, monospace",t.textAlign="right",t.fillStyle=n,t.fillText(`H ${Math.round(e.warmth)}%`,Math.cos(Math.PI*1.18)*(p+16),Math.sin(Math.PI*1.18)*(p+16)),t.textAlign="left",t.fillStyle="#8be9c0",t.fillText(`LOCK ${Math.round(l*100)}%`,Math.cos(-Math.PI*.18)*(p+16),Math.sin(-Math.PI*.18)*(p+16)),t.restore();return}if(a==="polar_radar"){const c=s*.5,h=o*.5,p=Math.min(s,o)*.45,u=i*.55%et;t.save(),t.translate(c,h);for(let m=1;m<=3;m++)t.strokeStyle=d,t.lineWidth=.8,t.beginPath(),t.arc(0,0,p*(.72+m*.1),0,et),t.stroke();for(let m=0;m<18;m++){const f=u-m*.032,v=f-.035;t.strokeStyle=r>.38?`rgba(244, 189, 120, ${((1-m/18)*.28).toFixed(3)})`:`rgba(116, 224, 255, ${((1-m/18)*.3).toFixed(3)})`,t.lineWidth=24,t.beginPath(),t.arc(0,0,p*.96,v,f),t.stroke()}t.font="600 9px ui-monospace, monospace";for(let m=0;m<12;m++){const f=m/12*et-Math.PI*.5,v=m*30;t.fillStyle=m%3===0?n:d,t.fillText(`${String(v).padStart(3,"0")}°`,Math.cos(f)*(p+14)-10,Math.sin(f)*(p+14)+3);const g=Math.abs(((u-f)%et+et)%et);if(g<.7){const y=1-g/.7;t.fillStyle=`rgba(139, 233, 192, ${(y*.9).toFixed(2)})`,t.beginPath(),t.arc(Math.cos(f)*p*.96,Math.sin(f)*p*.96,3.6+y*2.5,0,et),t.fill()}}t.restore();return}if(a==="synesthesia_ring"){const c=s*.5,h=o*.5,p=Math.min(s,o)*.43;t.save(),t.translate(c,h);const u=72;for(let m=0;m<u;m++){const f=m/u*et,g=8+(.5+.5*Math.sin(f*6+i*2.4)*Math.cos(f*3-i*1.4))*(22+l*18),y=r>.38?32+Math.sin(f*2+i)*28+260*(1-l)*.25:188+Math.sin(f*3+i)*36;t.strokeStyle=`hsla(${y.toFixed(0)}, 88%, 72%, ${(.35+l*.52).toFixed(2)})`,t.lineWidth=2.2,t.beginPath(),t.moveTo(Math.cos(f)*p,Math.sin(f)*p),t.lineTo(Math.cos(f)*(p+g),Math.sin(f)*(p+g)),t.stroke()}t.strokeStyle=l>.78?"#8be9c0":n,t.lineWidth=1.6,t.beginPath(),t.arc(0,0,p-3,0,et),t.stroke(),t.restore();return}if(a==="monolith_slit"){const c=Math.min(72,s*.068);t.save();for(const h of[-1,1]){const p=h<0?0:s-c,u=t.createLinearGradient(p,0,p+c,0);u.addColorStop(0,h<0?"rgba(9, 7, 10, 0.96)":"rgba(24, 16, 12, 0.78)"),u.addColorStop(1,h<0?"rgba(24, 16, 12, 0.78)":"rgba(9, 7, 10, 0.96)"),t.fillStyle=u,t.fillRect(p,0,c,o);const m=h<0?c-14:s-c+14;t.strokeStyle=r>.38?"rgba(244, 174, 88, 0.85)":"rgba(136, 218, 255, 0.85)",t.lineWidth=2.2,t.beginPath(),t.moveTo(m,54),t.lineTo(m,o-54),t.stroke();const f=(o-108)*(h<0?r:l);t.strokeStyle=h<0?n:"#8be9c0",t.lineWidth=4.2,t.beginPath(),t.moveTo(m,o-54),t.lineTo(m,o-54-f),t.stroke()}for(let h=0;h<28;h++){const p=(h*197+i*(22+h%5*7))%s,u=((h*89+Math.sin(i+h)*26)%o+o)%o;p>c*1.4&&p<s-c*1.4&&u>64&&u<o-64||(t.fillStyle=r>.38?"rgba(255, 206, 128, 0.55)":"rgba(168, 232, 255, 0.55)",t.beginPath(),t.arc(p,u,1.4+h%3*.6,0,et),t.fill())}t.font="600 9.5px ui-monospace, monospace",t.fillStyle=n,t.fillText(`${e.code} · MONOLITH APERTURE · LOCK ${Math.round(l*100)}%`,c+14,o-18),t.restore()}}class Id{constructor(e){this.stageFrame=e,this.overlayEl=document.createElement("div"),this.overlayEl.className="mgs-shell-overlay",this.overlayCanvas=document.createElement("canvas"),Object.assign(this.overlayCanvas.style,{width:"100%",height:"100%",display:"block"}),this.overlayEl.appendChild(this.overlayCanvas),this.overlayCtx=this.overlayCanvas.getContext("2d"),this.stageFrame.appendChild(this.overlayEl),this.onResizeBound=()=>this.resize(),window.addEventListener("resize",this.onResizeBound),this.resize(),this.lastMs=performance.now(),this.loop(this.lastMs)}shell="fullbleed";overlayEl;overlayCanvas;overlayCtx;onResizeBound;telemetry={code:"WAV-01",title:"Carina Wave Tuner",subtitle:"Harmonic Waveform Shaping",principle:"",warmth:85,clarity:.72,stageIndex:1,stageCount:3,stageProgress:.25};rafId=0;elapsed=0;lastMs=0;active=!0;disposed=!1;setShell(e){this.shell=e,this.stageFrame.dataset.layoutShell=e,this.resize(),window.dispatchEvent(new Event("resize"))}getShell(){return this.shell}setActive(e){this.active=e}updateTelemetry(e){this.telemetry={...this.telemetry,...e}}resize(){const e=Math.max(1,this.stageFrame.clientWidth||1280),a=Math.max(1,this.stageFrame.clientHeight||720),s=Math.min(window.devicePixelRatio||1,2);this.overlayCanvas.width=Math.round(e*s),this.overlayCanvas.height=Math.round(a*s)}loop=e=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const a=Math.min(.06,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.active&&(this.elapsed+=a,this.shell!=="fullbleed"&&this.drawFrameOverlay())};drawFrameOverlay(){const e=this.overlayCtx,a=Math.min(window.devicePixelRatio||1,2),s=this.overlayCanvas.width/a,o=this.overlayCanvas.height/a;e.setTransform(a,0,0,a,0,0),e.clearRect(0,0,s,o);const i=Math.max(0,Math.min(1,(this.telemetry.warmth-18)/72)),r=i>.38?"#f4bd78":"#94e4ff",n=i>.38?"rgba(244, 189, 120, 0.34)":"rgba(148, 228, 255, 0.34)",d=Math.max(.05,Math.min(1,this.telemetry.stageProgress));this.shell==="brass_ocular"||this.shell==="blueprint_plate"?un(e,s,o,this.shell,i,d,this.telemetry.code):this.shell!=="fullbleed"&&_d(e,{shell:this.shell,w:s,h:o,elapsed:this.elapsed,warm:i,accent:r,subtle:n,prog:d,code:this.telemetry.code,title:this.telemetry.title,warmth:this.telemetry.warmth,stageIndex:this.telemetry.stageIndex,stageCount:this.telemetry.stageCount})}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this.onResizeBound),this.overlayEl.remove()}}function Cd(t,e){const a=t<720||e<460;return{compact:a,cx:a?t*.36:t*.33,cy:e*.5,r:Math.min(t*(a?.27:.24),e*.34)}}function Td(t,e,a,s,o,i){const{cx:r,cy:n,r:d}=Cd(e,a);t.fillStyle="rgba(3, 6, 12, 0.84)",t.fillRect(0,0,e,a),t.strokeStyle="rgba(170, 206, 236, 0.08)",t.lineWidth=1,t.beginPath(),t.moveTo(r-d*1.42,n),t.lineTo(r+d*1.42,n),t.moveTo(r,n-d*1.32),t.lineTo(r,n+d*1.32),t.stroke(),Dr(t,r,n,d,s,o,i,!0);const l=Math.max(24,e*.035),c=a-Math.max(26,a*.05);t.textAlign="left",t.font="10px ui-monospace, SFMono-Regular, Menlo, monospace",t.fillStyle="rgba(126, 200, 232, 0.85)",t.fillText("02 // DEEP TIME",l,c-15),t.fillStyle="rgba(226, 236, 246, 0.92)",t.fillText("41,802 YEARS ELAPSED · 1,417 PRIOR COPIES",l,c)}class Ad{host;c2dCanvas=document.createElement("canvas");c2d;epochMatrix;proposal="original";active=!1;disposed=!1;rafId=0;lastMs=0;elapsed=0;epochRunStartMs=0;timeScale=1;width=1280;height=720;dpr=1;onResizeBound=()=>this.resize();constructor(e){this.host=e,Object.assign(this.c2dCanvas.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block",pointerEvents:"none"}),this.c2d=this.c2dCanvas.getContext("2d"),this.host.append(this.c2dCanvas),this.epochMatrix=Fr(),window.addEventListener("resize",this.onResizeBound),this.resize()}setProposal(e){const a=this.proposal!==e;this.proposal=e,a&&(this.epochRunStartMs=performance.now()),this.setActive(e!=="original")}setTimeScale(e){this.timeScale=Number.isFinite(e)?Math.max(.1,Math.min(2.5,e)):1}replayEpochs(){this.epochRunStartMs=performance.now()}setActive(e){this.disposed||this.active===e||(this.active=e,e?(this.resize(),this.lastMs=performance.now(),this.epochRunStartMs===0&&(this.epochRunStartMs=this.lastMs),this.rafId=requestAnimationFrame(this.loop)):(cancelAnimationFrame(this.rafId),this.rafId=0,this.c2d.clearRect(0,0,this.width,this.height)))}resize(){if(this.disposed)return;const e=Math.max(1,this.host.clientWidth||window.innerWidth||1280),a=Math.max(1,this.host.clientHeight||window.innerHeight||720),s=Math.min(window.devicePixelRatio||1,2);this.width=e,this.height=a,this.dpr=s,this.c2dCanvas.width=Math.round(e*s),this.c2dCanvas.height=Math.round(a*s)}loop=e=>{if(!this.active||this.disposed)return;this.rafId=requestAnimationFrame(this.loop);const a=Math.min(.05,Math.max(.001,(e-this.lastMs)/1e3));this.lastMs=e,this.elapsed+=a*this.timeScale;const s=this.c2d;if(s.setTransform(this.dpr,0,0,this.dpr,0,0),s.clearRect(0,0,this.width,this.height),this.proposal==="epochs_matrix_breath"){const o=Math.max(0,(e-this.epochRunStartMs)/1e3*this.timeScale);Td(s,this.width,this.height,this.elapsed,o,this.epochMatrix)}};dispose(){this.disposed||(this.setActive(!1),this.disposed=!0,window.removeEventListener("resize",this.onResizeBound),this.c2dCanvas.remove())}}class zd{constructor(e,a,s,o,i,r){this.appRoot=e,this.optics=s,this.minigameHost=o,this.wakeupCanvas=i,this.dreamWorld=r}cosmicHost=null;cosmic=null;proposalHost=null;proposals=null;overlayHost=null;overlay=null;siblingHost=null;siblingRenderer=null;walkHost=null;walk=null;mgShell=null;mg3dHost=null;mg3d=null;mg2dHost=null;mg2d=null;mgConceptPaused=!1;transitions=null;lastBiome=null;lastCosmicMount=null;apertureTransitionActive=!1;titleBlackHolePreview=!1;sync(e,a){this.syncTitleBlackHole(e),this.syncOverseerProposals(e,a),this.syncSiblingProposals(e,a),this.syncCosmic(e,a),this.optics?.setSkyFragment?.(e.id==="sky_optics"?fl[a.skyOverlay]:void 0,a.overlayOpacity/100),this.syncOverlay(e,a),this.syncMinigame(e,a),this.syncDreamWalk(e,a),a.imageGrade!=="original"?(this.appRoot.dataset.ltImageGrade=a.imageGrade,this.appRoot.style.setProperty("--lt-grade-strength",String(a.gradeStrength/100))):(delete this.appRoot.dataset.ltImageGrade,this.appRoot.style.removeProperty("--lt-grade-strength"))}setTitleBlackHolePreview(e){this.titleBlackHolePreview=e,this.optics?.setTitleHorizonActive?.(e,{scale:.7,offsetYawDeg:18,zeissTint:.42,speed:1.2})}syncTitleBlackHole(e){e.id!=="title"&&this.titleBlackHolePreview&&(this.titleBlackHolePreview=!1,this.optics?.setTitleHorizonActive?.(!1))}ensureProposals(e){if(this.proposalHost||(this.proposalHost=document.createElement("div"),this.proposalHost.className="lt-proposal-host"),this.proposalHost.parentElement!==e){const a=e.querySelector("#wakeup-canvas-mount");a&&a.nextSibling?e.insertBefore(this.proposalHost,a.nextSibling):e.appendChild(this.proposalHost)}return this.proposals||(this.proposals=new Ad(this.proposalHost)),this.proposals}setWakeupCanvasOpacity(e){const a=this.appRoot.querySelector("#wakeup-canvas-mount");a&&(a.style.opacity=e?"0":"")}syncOverseerProposals(e,a){if(this.apertureTransitionActive)return;const s=this.appRoot.querySelector("#boot-screen"),o=e.id==="overseer_briefing",i=o?a.overseerProposal:"original";if(!o||i==="original"||!s){this.proposals?.setProposal("original"),this.proposalHost&&(this.proposalHost.style.display="none",this.proposalHost.classList.remove("is-screen-blend","is-transition-top")),this.setWakeupCanvasOpacity(!1),o&&e.briefingPhase==="anim_aperture"&&(this.appRoot.querySelector("#optics-layer")?.classList.remove("hidden"),this.optics?.setAmbientDrift(!0),this.optics?.setTitleHorizonActive?.(!1),this.optics?.setActive(!0));return}const r=this.ensureProposals(s),n=In(i),d=Cn(i);this.setWakeupCanvasOpacity(n),this.proposalHost&&(this.proposalHost.style.display="block",this.proposalHost.style.opacity=String(a.cosmicOpacity/100),this.proposalHost.classList.toggle("is-screen-blend",d),this.proposalHost.classList.remove("is-transition-top")),r.setTimeScale(a.cosmicSpeed),r.setProposal(i)}previewApertureToTitle(e,a){const s=this.appRoot.querySelector("#prologue-convo-ribbon");s?.classList.add("is-dissolving"),this.setWakeupCanvasOpacity(!1),this.appRoot.querySelector("#optics-layer")?.classList.remove("hidden"),this.optics?.setAmbientDrift(!0),this.optics?.setTitleHorizonActive?.(!1),this.optics?.setActive(!0),this.apertureTransitionActive=!0,this.wakeupCanvas?.triggerApertureDismiss(),this.wakeupCanvas?.setActive(!0),window.setTimeout(()=>{this.apertureTransitionActive=!1,s?.classList.remove("is-dissolving"),a()},1850)}ensureCosmic(e){return this.cosmicHost||(this.cosmicHost=document.createElement("div"),this.cosmicHost.className="lt-live-cosmic-host"),this.lastCosmicMount!==e&&(e.prepend(this.cosmicHost),this.lastCosmicMount=e,this.cosmic?.resize(!0)),this.cosmic||(this.cosmic=new Gl(this.cosmicHost)),this.cosmic}syncCosmic(e,a){let s="original",o=null;if(e.id==="hibernation"&&(s=a.cryoSubject,o=this.appRoot.querySelector(".hibernation-interlude")),s==="original"||!o){this.cosmic?.setActive(!1),this.cosmicHost&&(this.cosmicHost.style.display="none");return}const i=this.ensureCosmic(o);this.cosmicHost&&(this.cosmicHost.style.display="block",this.cosmicHost.style.opacity=String(a.cosmicOpacity/100)),i.configure({subject:s,mode:"hibernation",transparentBg:!0,frameAlignment:"center",zeissTint:.85},!1),i.setTimeScale(a.cosmicSpeed),i.setActive(!0)}syncSiblingProposals(e,a){const s=this.appRoot.querySelector("#optics-layer"),o=e.id==="sibling_comms",i=o?a.siblingOverlay:"none";if(!o||i==="none"||!s){this.siblingRenderer?.setProposal("none"),this.siblingHost&&(this.siblingHost.style.display="none");return}this.siblingHost||(this.siblingHost=document.createElement("div"),this.siblingHost.className="lt-sibling-host"),this.siblingHost.parentElement!==s&&s.appendChild(this.siblingHost),this.siblingRenderer||(this.siblingRenderer=new Tn(this.siblingHost,this.appRoot)),this.siblingHost.style.display="block",this.siblingRenderer.setWarmth(e.warmthPct),this.siblingRenderer.setSpeed(a.cosmicSpeed),this.siblingRenderer.setOpacity(a.overlayOpacity/100),this.siblingRenderer.setProposal(i)}syncOverlay(e,a){const o={intake:a.dreamPortraitOverlay,overseer_audit:a.overseerOverlay,dream_dialogue:a.dreamPortraitOverlay,hibernation:a.cryoOverlay}[e.id]??"none";if(o==="none"){this.overlay?.setKind("none"),this.overlayHost&&(this.overlayHost.style.display="none");return}this.overlayHost||(this.overlayHost=document.createElement("div"),this.overlayHost.className="lt-live-overlay-host",(this.appRoot.querySelector(".stage")??this.appRoot).appendChild(this.overlayHost),this.overlay=new D0(this.overlayHost,!1)),this.overlayHost.style.display="block",this.overlayHost.style.opacity=String(a.overlayOpacity/100),this.overlayHost.dataset.section=e.id,this.overlay.setWarmth(e.warmthPct),this.overlay.setKind(o)}hideMinigameConcepts(){this.mg3d?.setActive(!1),this.mg3dHost&&(this.mg3dHost.style.display="none"),this.mg2d?.setActive(!1),this.mg2dHost&&(this.mg2dHost.style.display="none"),this.mgConceptPaused&&(this.mgConceptPaused=!1,this.minigameHost?.setPaused(!1))}syncMinigame(e,a){const s=this.appRoot.querySelector("#minigame-layer"),o=this.minigameHost?.getActiveMinigame();if(!s||e.id!=="minigame"||!e.activeMinigameId){o&&(o.externalFrame=!1,o.opticalDetail=void 0),this.hideMinigameConcepts(),this.clearMinigameShell();return}const i=e.activeMinigameId,r=ps(i);if(o&&(o.externalFrame=a.minigameShell!=="fullbleed",o.opticalDetail=a.minigameView==="detail"&&o.id===i?Fo[i]?.draw:void 0),(a.minigameView==="b"||a.minigameView==="c"||a.minigameView==="d")&&(this.mgConceptPaused=!0,this.minigameHost?.setPaused(!0)),a.minigameView==="b"||a.minigameView==="c"){this.clearMinigameShell(),this.mg2d?.setActive(!1),this.mg2dHost&&(this.mg2dHost.style.display="none"),this.mg3dHost||(this.mg3dHost=document.createElement("div"),this.mg3dHost.className="lt-mg-concept-host",s.appendChild(this.mg3dHost)),this.mg3dHost.style.display="block",this.mg3d||(this.mg3d=new Pd(this.mg3dHost)),this.mg3d.getActiveKey()!==`${i}:${a.minigameView}`&&this.mg3d.loadConcept(i,a.minigameView),this.mg3d.setParams(.42,.54,e.warmthPct/100),this.mg3d.setOpticalGrade(a.minigameGrade),this.mg3d.setAutoOrbit(!1),this.mg3d.setActive(!0),this.mg3d.resize();return}if(a.minigameView==="d"){this.clearMinigameShell(),this.mg3d?.setActive(!1),this.mg3dHost&&(this.mg3dHost.style.display="none"),this.mg2dHost||(this.mg2dHost=document.createElement("div"),this.mg2dHost.className="lt-mg-concept-2d-host",s.appendChild(this.mg2dHost)),this.mg2dHost.style.display="block",this.mg2d||(this.mg2d=new N0(this.mg2dHost)),this.mg2d.setInstrument(i),this.mg2d.setParams(.42,.54,e.warmthPct/100),this.mg2d.setActive(!0);return}if(this.hideMinigameConcepts(),a.minigameShell==="fullbleed"){this.clearMinigameShell();return}this.mgShell||(this.mgShell=new Id(s)),s.style.setProperty("--lt-shell-opacity",String(a.minigameShellOpacity/100)),this.mgShell.updateTelemetry({code:r.code,title:r.title,group:r.group,warmth:e.warmthPct}),this.mgShell.setShell(a.minigameShell)}clearMinigameShell(){const e=this.appRoot.querySelector("#minigame-layer");e?.style.removeProperty("--lt-shell-opacity"),this.mgShell&&(this.mgShell.setShell("fullbleed"),e?.removeAttribute("data-layout-shell"),this.mgShell.dispose(),this.mgShell=null)}syncDreamWalk(e,a){const s=this.appRoot.querySelector("#dream-layer");if(e.id!=="dream_hub"||!s){this.dreamWorld?.setTemplePreview(null),this.appRoot.removeAttribute("data-lt-dream-3d"),this.walk?.setActive(!1),this.walkHost&&(this.walkHost.style.display="none");return}if(a.dreamBiome==="original_2d"&&a.dreamAtmosphere==="none"&&a.dreamLens===0&&!a.dreamSplitCompare&&(a.dreamFilter==="filmic_clean"||a.dreamFilter==="velvet_phosphene")){this.appRoot.removeAttribute("data-lt-dream-3d"),this.walk?.setActive(!1),this.walkHost&&(this.walkHost.style.display="none"),this.dreamWorld?.setTemplePreview({effectId:a.dreamFilter==="filmic_clean"?"none":"velvet_phosphene",intensity:a.dreamFilterIntensity/100,autoGlide:a.dreamAutoGlide,timeScale:a.dreamSpeed});return}this.dreamWorld?.setTemplePreview(null);const i=a.dreamBiome==="original_2d"?"floating_cloud_temple":a.dreamBiome;this.appRoot.setAttribute("data-lt-dream-3d","1"),this.walkHost||(this.walkHost=document.createElement("div"),this.walkHost.className="lt-live-walk-host",s.prepend(this.walkHost),this.walk=new R0(this.walkHost)),this.walkHost.style.display="block",this.lastBiome!==i&&(this.lastBiome=i,this.walk.loadScene("open_hub",i,!1)),this.walk.setFilter(a.dreamFilter),this.walk.setIntensity(a.dreamFilterIntensity/100),this.walk.setSplitCompare(a.dreamSplitCompare?.5:0),this.walk.setAtmosphereFx(a.dreamAtmosphere),this.walk.setPrismFold(a.dreamLens),this.walk.setAutoGlide(a.dreamAutoGlide),this.walk.setTimeScale(a.dreamSpeed),this.walk.setWarmth(e.warmthPct),this.walk.setActive(!0)}playTransition(e){this.transitions||(this.transitions=new kn(document.body,{switchStage:()=>{}})),this.transitions.play(e)}replayAnimation(e,a){if(e.id==="overseer_briefing"&&e.briefingPhase==="anim_epochs"){a.overseerProposal==="original"?this.wakeupCanvas?.replayCurrentPhase():this.proposals?.replayEpochs();return}if(e.id==="overseer_briefing"&&e.briefingPhase==="anim_shell"){this.wakeupCanvas?.replayCurrentPhase();return}e.id==="hibernation"&&a.cryoTransition!=="original"&&this.playTransition(a.cryoTransition)}dispose(){this.optics?.setSkyFragment?.(),delete this.appRoot.dataset.ltImageGrade,this.appRoot.removeAttribute("data-lt-dream-3d"),this.appRoot.style.removeProperty("--lt-grade-strength"),this.titleBlackHolePreview&&this.setTitleBlackHolePreview(!1),this.dreamWorld?.setTemplePreview(null),this.setWakeupCanvasOpacity(!1),this.transitions?.dispose(),this.proposals?.dispose(),this.siblingRenderer?.dispose(),this.cosmic?.dispose(),this.overlay?.dispose(),this.walk?.dispose();const e=this.minigameHost?.getActiveMinigame();e&&(e.externalFrame=!1,e.opticalDetail=void 0),this.hideMinigameConcepts(),this.mg3d?.dispose(),this.mg2d?.dispose(),this.mg3d=null,this.mg2d=null,this.clearMinigameShell(),this.mg3dHost?.remove(),this.mg2dHost?.remove(),this.proposalHost?.remove(),this.siblingHost?.remove(),this.cosmicHost?.remove(),this.overlayHost?.remove(),this.walkHost?.remove()}}const io=new Map(_o.map(t=>[t.id,t.label])),Pi="0.4.0 (director-studio)";function _i(){return typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID():`ds-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`}async function Ii(t){try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}try{const e=document.createElement("textarea");e.value=t,e.style.cssText="position:fixed;opacity:0",document.body.appendChild(e),e.select();const a=document.execCommand("copy");return e.remove(),a}catch{return!1}}class Ld{constructor(e,a,s,o){this.root=e,this.store=a,this.ui=o,this.bridge=new zd(e,s,o?.parts.r.optics,o?.parts.minigameHost,o?.parts.wakeupCanvas,o?.parts.dreamWorld),this.nav=o?new ul(o):null;const i=o?.getFeedbackServices();this.feedbackStore=i?.store??new qr,this.getContextFn=i?.getContext??(async()=>this.buildFallbackContext()),this.captureShotFn=i?.captureScreenshot??(async()=>null),this.getTelemetryFn=i?.getTelemetrySummary??(()=>({})),this.openF8Fn=i?.openFeedbackOverlay??(()=>{});const r=Qn(window.location.search),n=r&&this.nav?this.nav.jumpToScene(r.sceneId):void 0;n&&(this.lastSceneId=n.id),this.ctx=ys(e,a.getState());const d=this.activeSceneSpec();this.expandedAreas.add(d?.typeId??ws(this.ctx.id)),this.cfg=this.sceneDefault(this.ctx),this.lod=window.innerWidth>=1024?"director":"cinema",this.store.setPersistenceSuppressed(this.previewIsolated),this.topbar.className="ds-topbar",this.topbar.setAttribute("aria-label","Director Studio toolbar"),this.rail.className="ds-rail",this.rail.setAttribute("aria-label","Scene browser and Visual Vault"),this.viewportSlot.className="ds-viewport-slot",this.viewportSlot.setAttribute("aria-hidden","true"),this.transport.className="ds-transport",this.panel.id="live-tune-panel",this.panel.className="lt-panel",this.panel.setAttribute("aria-labelledby","live-tune-scene"),this.trigger.type="button",this.trigger.className="lt-pill",this.trigger.setAttribute("aria-controls","live-tune-panel"),this.trigger.title="Open Director Studio (Shift+T)",this.trigger.textContent="Director Studio [Shift+T]",this.trigger.onclick=()=>this.setLod("director"),document.body.prepend(this.topbar,this.rail,this.viewportSlot,this.transport),document.body.append(this.panel,this.trigger),window.addEventListener("resize",this.onWindowResizeBound),typeof ResizeObserver<"u"&&(this.slotObserver=new ResizeObserver(()=>this.syncViewportScale()),this.slotObserver.observe(this.viewportSlot)),this.bindGlobalEvents(),this.unsubFeedback=this.feedbackStore.subscribe(()=>{this.refreshNotesCache()}),this.migrateLegacyPicks(),this.refreshNotesCache(),this.probeWorkspaceEndpoint(),this.timer=window.setInterval(()=>this.followScene(),180),this.applyBodyClasses(),this.syncPreview(),n?.transitionId&&this.bridge.playTransition(n.transitionId),this.render(),this.requestViewportResize()}bridge;nav;feedbackStore;vaultStore=new al;getContextFn;captureShotFn;getTelemetryFn;openF8Fn;topbar=document.createElement("header");rail=document.createElement("aside");viewportSlot=document.createElement("div");transport=document.createElement("div");panel=document.createElement("aside");trigger=document.createElement("button");timer;unsubFeedback;slotObserver=null;onWindowResizeBound=()=>this.syncViewportScale();ctx;cfg;lastSceneId=null;lastActiveMgRef=null;lod;frameMode="macbook";railOpen=!0;railTab="scenes";queueOpen=!1;advancedOpen=!1;previewIsolated=!0;comparing=!1;compareBackupCfg=null;currentScale=1;lastRenderedInspectorSceneId=null;lastRenderedPanelMode=null;lastRenderedRailTab=null;sceneSearch="";expandedAreas=new Set;draftNotesByScene=new Map;vaultFilter={mode:"parked",category:"all",query:""};editingVaultNoteId=null;notesCache=[];editingQueueId=null;queueStatus="";queueThumbUrls=new Map;workspaceAvailable=!1;toast="";lastUndoNoteId=null;toastTimer=null;lastSkyTargetIndex=-1;detailTour=new URLSearchParams(location.search).get("detail")==="1";sceneDefault(e,a){return this.detailTour&&e.id==="minigame"?_e(e.id,{minigameView:"detail"},void 0,e.activeMinigameId):a&&this.recordedCfgFor(a)||_e(e.id,{},e.briefingPhase,e.activeMinigameId)}buildFallbackContext(){const e=this.store.getState();return{capturedAtIso:new Date().toISOString(),url:window.location.href,viewport:{width:window.innerWidth,height:window.innerHeight,dpr:window.devicePixelRatio||1},screenSummary:this.ctx.label,gameState:{...e},activeSurfaces:{},dialogue:null,optics:null,minigame:null,audio:{activeMusicCueLabel:"",muted:!1,voiceEnabled:!0,dialoguePacing:"normal"},perf:null,recentConsole:[],recentTelemetryEvents:[]}}bindGlobalEvents(){window.addEventListener("keydown",this.handleShortcut),window.addEventListener("i1419:qa-drawer-state",this.handleQaState),this.panel.addEventListener("keydown",e=>{const a=e.target instanceof HTMLElement?e.target:null,s=!!a?.closest('input, textarea, select, [contenteditable="true"]');if(s&&(e.metaKey||e.ctrlKey)&&e.key==="Enter"&&a?.matches("[data-tune-scene-note]")){e.preventDefault(),this.recordDecision();return}if(e.key==="Escape"){if(s&&a){a.blur();return}e.preventDefault(),this.setLod("cinema");return}!s&&this.isShortcut(e)&&(e.preventDefault(),this.setLod(this.lod==="cinema"?"director":"cinema"))})}isShortcut(e){return e.shiftKey&&e.key.toLowerCase()==="t"&&!e.repeat}handleShortcut=e=>{(e.target instanceof HTMLElement?e.target:null)?.closest('input, textarea, select, [contenteditable="true"]')||this.isShortcut(e)&&(e.preventDefault(),this.setLod(this.lod==="cinema"?"director":"cinema"))};handleQaState=e=>{const a=!!e.detail?.open;a&&this.lod==="director"?(this.lod="qa",this.applyBodyClasses(),this.renderTopBar(),this.requestViewportResize()):!a&&this.lod==="qa"&&(this.lod="director",this.applyBodyClasses(),this.renderTopBar(),this.requestViewportResize())};applyBodyClasses(){const e=this.lod!=="cinema";document.body.classList.toggle("ds-studio-active",e),document.body.classList.toggle("ds-lod-director",this.lod==="director"),document.body.classList.toggle("ds-lod-qa",this.lod==="qa"),document.body.classList.toggle("ds-rail-collapsed",!this.railOpen),document.body.classList.toggle("ds-queue-open",this.queueOpen),document.body.dataset.dsFrame=this.frameMode,this.panel.hidden=!e,this.trigger.hidden=e}frameDimensions(){return this.frameMode==="16x9"?{width:1280,height:720}:this.frameMode==="phone"?{width:844,height:390}:{width:1440,height:900}}syncViewportScale(){if(this.lod==="cinema"){this.currentScale=1,document.body.style.removeProperty("--ds-virtual-w"),document.body.style.removeProperty("--ds-virtual-h"),document.body.style.removeProperty("--ds-stage-scale"),document.body.style.removeProperty("--ds-vp-cx"),document.body.style.removeProperty("--ds-vp-cy");return}const{width:e,height:a}=this.frameDimensions(),s=this.viewportSlot.getBoundingClientRect(),o=Math.max(200,s.width-16),i=Math.max(160,s.height-16),r=Math.min(o/e,i/a,1);this.currentScale=r;const n=s.left+s.width/2,d=s.top+s.height/2;document.body.style.setProperty("--ds-virtual-w",`${e}px`),document.body.style.setProperty("--ds-virtual-h",`${a}px`),document.body.style.setProperty("--ds-stage-scale",r.toFixed(4)),document.body.style.setProperty("--ds-vp-cx",`${n.toFixed(1)}px`),document.body.style.setProperty("--ds-vp-cy",`${d.toFixed(1)}px`);const l=this.transport.querySelector(".ds-tr-scale");l&&(l.textContent=`${e}×${a} · ${Math.round(r*100)}%`)}requestViewportResize(){requestAnimationFrame(()=>{this.syncViewportScale(),window.dispatchEvent(new Event("resize"))})}setLod(e){this.lod!==e&&(this.lod=e,this.applyBodyClasses(),e==="qa"?window.dispatchEvent(new CustomEvent("i1419:qa-drawer",{detail:{open:!0}})):window.dispatchEvent(new CustomEvent("i1419:qa-drawer",{detail:{open:!1}})),this.render(),this.requestViewportResize())}toggle(e){e===!0?this.setLod(this.lod==="cinema"?"director":this.lod):e===!1?this.setLod("cinema"):this.setLod(this.lod==="cinema"?"director":"cinema")}async migrateLegacyPicks(){const e=En(),a=Object.keys(e);if(!a.length)return;const s=await this.feedbackStore.listNotes(),o=new Set(s.map(i=>i.directorReview?.sceneId).filter(Boolean));for(const i of a){const r=e[i],n=r.specificSceneId??i;if(o.has(n))continue;const d=r.sceneTypeId??"opening",l=ss.find(h=>h.id===d),c=r.updatedAt??new Date().toISOString();await this.feedbackStore.saveNote({id:_i(),sessionId:this.feedbackStore.getSessionId(),createdAtIso:c,updatedAtIso:c,comment:r.note??"",categories:["visual"],pin:null,screenshotBlob:null,screenshotMime:null,screenshotWidth:0,screenshotHeight:0,context:await this.getContextFn(),directorReview:{kind:"decision",sceneId:n,areaId:d,areaTitle:l?.title??d,sceneLabel:r.sceneLabel??n,sectionKey:i,lookLabel:r.lookLabel??"Saved Pick",settingsDiff:[],warmthPct:r.warmthPct,configSnapshot:{...r}}})}Rn()}async refreshNotesCache(){this.notesCache=await this.feedbackStore.listNotes(),this.renderTopBar(),this.renderRail(),this.queueOpen?this.renderQueue():this.renderInspector()}async probeWorkspaceEndpoint(){try{const e=await fetch("/__dev/feedback/status",{method:"GET"});if(e.ok){const a=await e.json();this.workspaceAvailable=!!a?.ok}}catch{this.workspaceAvailable=!1}this.queueOpen&&this.renderQueue()}activeSceneSpec(){return Jn(this.ctx,this.store.getState().shift,this.lastSceneId)}activeSceneId(){return this.activeSceneSpec()?.id??this.ctx.key}recordedDecisionFor(e){for(let a=this.notesCache.length-1;a>=0;a--){const s=this.notesCache[a];if(s.directorReview?.kind==="decision"&&s.directorReview.sceneId===e)return s}}recordedSceneIds(){const e=new Set;for(const a of this.notesCache)a.directorReview?.kind==="decision"&&e.add(a.directorReview.sceneId);return e}recordedCfgFor(e){const s=this.recordedDecisionFor(e)?.directorReview?.configSnapshot;return s?_e(this.ctx.id,s,this.ctx.briefingPhase,this.ctx.activeMinigameId):null}followScene(){const e=ys(this.root,this.store.getState()),a=this.ui?.parts.minigameHost.getActiveMinigame()??null,s=a!==this.lastActiveMgRef;if(this.lastActiveMgRef=a,e.key===this.ctx.key&&e.briefingPhase===this.ctx.briefingPhase&&e.warmthPct===this.ctx.warmthPct){s&&e.id==="minigame"&&this.syncPreview();return}const o=e.key!==this.ctx.key||e.briefingPhase!==this.ctx.briefingPhase;if(this.ctx=e,o){this.comparing=!1,this.compareBackupCfg=null,this.bridge.setTitleBlackHolePreview(!1);const i=this.activeSceneSpec();i&&this.expandedAreas.add(i.typeId),this.cfg=this.sceneDefault(e,this.activeSceneId()),this.syncPreview(),this.render()}else{this.syncPreview();const i=this.panel.querySelector("[data-tune-warmth-out]");i&&(i.textContent=`${e.warmthPct}%`)}}curatedLooks(){if(this.ctx.id==="overseer_briefing")return _a(this.ctx.briefingPhase).map((o,i)=>({id:String(i),label:o.label,cfg:_e(this.ctx.id,{overseerProposal:o.id},this.ctx.briefingPhase),vaultId:void 0}));if(this.ctx.id==="minigame"){const o=this.ctx.activeMinigameId??"wave_shaper";return ps(o).choices.map(n=>{const d={minigameView:n.key};return{id:n.key,label:n.key==="0"?"0 · Approved build":`${n.badge} · ${n.name}`,cfg:_e(this.ctx.id,d,this.ctx.briefingPhase,o),vaultId:n.key==="0"?void 0:`mg_concept:${o}:${n.key}`}})}const e=this.ctx.id==="sky_optics",a=e?this.store.getState().shift===1?"0 · Canon · Liquid Glass":"0 · Canon · Liquid Glass + Travelling Caustic":"0 · Current Build",s=e&&this.store.getState().shift===1?[]:Ws[this.ctx.id].looks;return[{label:a,values:{}},...s].map(({label:o,values:i},r)=>({id:String(r),label:o,cfg:_e(this.ctx.id,i,this.ctx.briefingPhase,this.ctx.activeMinigameId),vaultId:void 0}))}currentLook(){return this.curatedLooks().find(({cfg:a})=>Zt(this.ctx.id,a,this.cfg,this.ctx.activeMinigameId))??{id:"custom",label:"Custom",cfg:this.cfg,vaultId:void 0}}syncPreview(){const e=this.comparing?_e(this.ctx.id,{},this.ctx.briefingPhase,this.ctx.activeMinigameId):this.cfg;this.bridge.sync(this.ctx,e)}computeSettingsDiff(e){const a=Vi(),s=[];for(const o of ns(this.ctx.id,e,this.ctx.activeMinigameId))if(e[o]!==a[o]){const i=Qs(o,e,this.ctx.briefingPhase,this.ctx.activeMinigameId).find(r=>r.id===e[o]);s.push({label:Es[o].label,value:i?.label??String(e[o]),code:String(e[o])})}for(const o of kt(this.ctx.id,e,this.ctx.activeMinigameId))e[o.key]!==a[o.key]&&s.push({label:o.label,value:co(o,e[o.key]),code:o.key});return s}async saveReviewRecord(e,a){const s=this.activeSceneId(),o=this.activeSceneSpec(),i=o?.typeId??ws(this.ctx.id),r=ss.find(u=>u.id===i),n=await this.getContextFn(),d=await this.captureShotFn(),l=new Date().toISOString(),c=this.currentLook(),h={id:_i(),sessionId:this.feedbackStore.getSessionId(),createdAtIso:l,updatedAtIso:l,comment:a.comment,categories:["visual"],pin:null,screenshotBlob:d?.blob??null,screenshotMime:d?.mime??null,screenshotWidth:d?.width??0,screenshotHeight:d?.height??0,context:n,directorReview:{kind:e,sceneId:s,areaId:i,areaTitle:r?.title??i,sceneLabel:o?.label??this.ctx.label,sectionKey:this.ctx.key,lookLabel:a.lookLabel??c.label,proposalId:this.ctx.id==="overseer_briefing"?this.cfg.overseerProposal:void 0,settingsDiff:this.computeSettingsDiff(this.cfg),warmthPct:this.ctx.warmthPct,pruneAlternatives:a.pruneAlternatives,vaultItemId:a.vaultItem?.id,vaultItemLabel:a.vaultItem?.label,sourceSceneId:a.sourceSceneId,targetSceneId:a.targetSceneId,configSnapshot:Dn(this.ctx.id,this.cfg,this.ctx.activeMinigameId)}},p=e==="decision"?this.recordedDecisionFor(s):void 0;return p?(await this.feedbackStore.updateNote(p.id,{comment:h.comment,directorReview:h.directorReview}),p):(await this.feedbackStore.saveNote(h),h)}flashToast(e,a=null){this.toast=e,this.lastUndoNoteId=a,this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toast="",this.lastUndoNoteId=null,this.toastTimer=null,this.panel.querySelector(".ds-toast")?.remove()},4500),this.queueOpen||this.renderInspector()}async recordDecision(){const e=this.activeSceneId(),a=(this.draftNotesByScene.get(e)??"").trim(),s=!!this.recordedDecisionFor(e),o=await this.saveReviewRecord("decision",{comment:a,pruneAlternatives:!0});this.flashToast(s?"✓ Decision updated":"✓ Decision recorded",s?null:o.id)}async addNoteOnly(){const e=this.activeSceneId(),a=(this.draftNotesByScene.get(e)??"").trim();if(!a){this.panel.querySelector("[data-tune-scene-note]")?.focus();return}const s=await this.saveReviewRecord("note",{comment:a});this.draftNotesByScene.set(e,""),this.flashToast("✓ Note added to queue",s.id)}async parkActiveItem(e){const a=e?ja(e):Ya(this.ctx,this.cfg);if(!a)return;const s=this.activeSceneId(),o=(this.draftNotesByScene.get(s)??"").trim();this.vaultStore.parkItem(a.id,{sourceSceneId:s,note:o}),await this.saveReviewRecord("vault_park",{comment:o||`Park and unassign from ${this.activeSceneSpec()?.label??s}.`,vaultItem:a,sourceSceneId:s}),e||(this.cfg=_e(this.ctx.id,{},this.ctx.briefingPhase),this.syncPreview()),this.flashToast(`✓ Parked "${a.label}" in Vault`),this.render()}async assignVaultItemHere(e){const a=ja(e);if(!a)return;const s=this.activeSceneId();this.vaultStore.assignItem(a.id,s),a.previewSectionId===this.ctx.id&&(this.cfg=_e(this.ctx.id,{...this.cfg,...a.previewPatch},this.ctx.briefingPhase),this.syncPreview()),await this.saveReviewRecord("vault_assign",{comment:`Assign/adapt "${a.label}" for ${this.activeSceneSpec()?.label??s}.`,vaultItem:a,targetSceneId:s}),this.flashToast(`✓ Assigned "${a.label}" here`),this.render()}previewVaultItem(e){const a=ja(e);if(a){if(a.customPreviewAction==="title_black_hole"){this.ctx.id!=="title"&&this.nav&&(this.lastSceneId="title",this.nav.jumpToScene("title"),this.ctx=ys(this.root,this.store.getState())),this.bridge.setTitleBlackHolePreview(!0),this.flashToast("✓ Previewing parked Black Hole on Title"),this.render();return}if(this.bridge.setTitleBlackHolePreview(!1),a.previewSectionId!==this.ctx.id&&this.nav){const s=a.originSceneId??(a.previewSectionId==="minigame"?"mg_wave_shaper":a.previewSectionId==="dream_hub"?"dream_hub_s1":a.previewSectionId==="sibling_comms"?"comms_hub":a.previewSectionId==="sky_optics"?"sky_s1":a.previewSectionId==="hibernation"?"cryo_sleep":void 0);s&&(this.lastSceneId=s,this.nav.jumpToScene(s),this.ctx=ys(this.root,this.store.getState()))}this.cfg=_e(this.ctx.id,{...this.cfg,...a.previewPatch},this.ctx.briefingPhase),this.syncPreview(),this.render()}}jumpToScene(e){if(!this.nav)return;this.bridge.setTitleBlackHolePreview(!1);const a=this.nav.jumpToScene(e);a&&(this.lastSceneId=a.id,this.expandedAreas.add(a.typeId),this.ctx=ys(this.root,this.store.getState()),this.cfg=this.sceneDefault(this.ctx,a.id),this.comparing=!1,this.syncPreview(),a.transitionId&&this.bridge.playTransition(a.transitionId),this.render())}stepScene(e){const a=this.activeSceneSpec(),s=ls(a?.typeId??ws(this.ctx.id));if(!s.length)return;const o=Math.max(0,s.findIndex(r=>r.id===a?.id)),i=s[(o+e+s.length)%s.length];i&&this.jumpToScene(i.id)}render(){this.renderTopBar(),this.renderRail(),this.renderTransport(),this.queueOpen?this.renderQueue():this.renderInspector()}renderTopBar(){this.topbar.innerHTML=il({lod:this.lod,frameMode:this.frameMode,previewIsolated:this.previewIsolated,railOpen:this.railOpen,railTab:this.railTab,parkedCount:this.vaultStore.parkedCount(),queueCount:this.notesCache.length,queueOpen:this.queueOpen}),this.topbar.querySelectorAll("[data-ds-lod]").forEach(e=>{e.onclick=()=>this.setLod(e.dataset.dsLod)}),this.topbar.querySelectorAll("[data-ds-frame-mode]").forEach(e=>{e.onclick=()=>{this.frameMode=e.dataset.dsFrameMode,this.applyBodyClasses(),this.renderTopBar(),this.requestViewportResize()}}),this.topbar.querySelector("[data-ds-toggle-rail]").onclick=()=>{this.railOpen=!this.railOpen,this.applyBodyClasses(),this.renderTopBar(),this.requestViewportResize()},this.topbar.querySelector("[data-ds-toggle-isolated]").onclick=()=>{this.previewIsolated=!this.previewIsolated,this.store.setPersistenceSuppressed(this.previewIsolated),this.renderTopBar()},this.topbar.querySelector("[data-ds-open-vault]").onclick=()=>{this.railOpen=!0,this.railTab="vault",this.applyBodyClasses(),this.renderTopBar(),this.renderRail(),this.requestViewportResize()},this.topbar.querySelector("[data-ds-toggle-queue]").onclick=()=>{this.queueOpen=!this.queueOpen,this.applyBodyClasses(),this.renderTopBar(),this.queueOpen?this.renderQueue():this.renderInspector(),this.requestViewportResize()}}renderRail(){const e=this.lastRenderedRailTab===this.railTab?this.rail.querySelector(".ds-rail-body")?.scrollTop??0:0,a=this.activeSceneSpec(),s=this.vaultStore.parkedCount(),o=`<div class="ds-rail-tabs" role="tablist">
      <button type="button" class="ds-seg-btn ${this.railTab==="scenes"?"is-active":""}" data-ds-rail-tab="scenes">Scenes (62)</button>
      <button type="button" class="ds-seg-btn ${this.railTab==="vault"?"is-active":""}" data-ds-rail-tab="vault">Vault (${s})</button>
    </div>`,i=this.railTab==="scenes"?rl({activeSceneId:a?.id??"",searchQuery:this.sceneSearch,expandedAreas:this.expandedAreas,recordedSceneIds:this.recordedSceneIds(),parkedCountByScene:l=>this.vaultStore.parkedCountForScene(l)}):ol({filter:this.vaultFilter,entries:this.vaultStore.listAll(this.vaultFilter),parkedCount:s,activeSceneId:this.activeSceneId(),activeSceneLabel:a?.label??this.ctx.label,editingNoteId:this.editingVaultNoteId});this.rail.innerHTML=`${o}<div class="ds-rail-body">${i}</div>`;const r=this.rail.querySelector(".ds-rail-body");r&&e>0&&(r.scrollTop=e),this.lastRenderedRailTab=this.railTab,this.rail.querySelectorAll("[data-ds-rail-tab]").forEach(l=>{l.onclick=()=>{this.railTab=l.dataset.dsRailTab,this.renderRail(),this.renderTopBar()}});const n=this.rail.querySelector("[data-ds-scene-search]");n&&(n.oninput=()=>{this.sceneSearch=n.value,this.renderRail();const l=this.rail.querySelector("[data-ds-scene-search]");l&&(l.focus(),l.setSelectionRange(l.value.length,l.value.length))}),this.rail.querySelectorAll("[data-ds-toggle-area]").forEach(l=>{l.onclick=()=>{const c=l.dataset.dsToggleArea;this.expandedAreas.has(c)?this.expandedAreas.delete(c):this.expandedAreas.add(c),this.renderRail()}}),this.rail.querySelectorAll("[data-ds-jump-scene]").forEach(l=>{l.onclick=()=>this.jumpToScene(l.dataset.dsJumpScene)}),this.rail.querySelectorAll("[data-vault-mode]").forEach(l=>{l.onclick=()=>{this.vaultFilter.mode=l.dataset.vaultMode,this.renderRail()}}),this.rail.querySelectorAll("[data-vault-cat]").forEach(l=>{l.onclick=()=>{this.vaultFilter.category=l.dataset.vaultCat,this.renderRail()}});const d=this.rail.querySelector("[data-vault-search]");d&&(d.oninput=()=>{this.vaultFilter.query=d.value,this.renderRail();const l=this.rail.querySelector("[data-vault-search]");l&&(l.focus(),l.setSelectionRange(l.value.length,l.value.length))}),this.rail.querySelectorAll("[data-vault-preview]").forEach(l=>{l.onclick=()=>this.previewVaultItem(l.dataset.vaultPreview)}),this.rail.querySelectorAll("[data-vault-park]").forEach(l=>{l.onclick=()=>void this.parkActiveItem(l.dataset.vaultPark)}),this.rail.querySelectorAll("[data-vault-assign]").forEach(l=>{l.onclick=()=>void this.assignVaultItemHere(l.dataset.vaultAssign)}),this.rail.querySelectorAll("[data-vault-restore]").forEach(l=>{l.onclick=()=>{this.vaultStore.restoreToOrigin(l.dataset.vaultRestore),this.render()}}),this.rail.querySelectorAll("[data-vault-note-edit]").forEach(l=>{l.onclick=()=>{this.editingVaultNoteId=l.dataset.vaultNoteEdit,this.renderRail()}}),this.rail.querySelectorAll("[data-vault-note-cancel]").forEach(l=>{l.onclick=()=>{this.editingVaultNoteId=null,this.renderRail()}}),this.rail.querySelectorAll("[data-vault-note-save]").forEach(l=>{l.onclick=()=>{const c=l.dataset.vaultNoteSave,h=this.rail.querySelector(`[data-vault-note-input="${c}"]`)?.value??"";this.vaultStore.updateNote(c,h),this.editingVaultNoteId=null,this.renderRail()}})}renderTransport(){const e=this.activeSceneId(),a=this.recordedCfgFor(e),s=Zt(this.ctx.id,this.cfg,_e(this.ctx.id,{},this.ctx.briefingPhase,this.ctx.activeMinigameId),this.ctx.activeMinigameId),o=a?Zt(this.ctx.id,this.cfg,a,this.ctx.activeMinigameId):!1,i=o?"recorded":s?"live":"preview",r=this.comparing?"LIVE · COMPARING":o?"RECORDED":s?"LIVE":"PREVIEW",n=Ya(this.ctx,this.cfg),d=this.frameDimensions();this.transport.innerHTML=nl({statusKind:i,statusText:r,sceneLabel:this.activeSceneSpec()?.label??this.ctx.label,frameReadout:`${d.width}×${d.height} · ${Math.round(this.currentScale*100)}%`,canCompare:!s,comparing:this.comparing,canReplay:qn(this.ctx.id,this.cfg,this.ctx.briefingPhase),parkableLabel:n?.label??null});const l=this.transport.querySelector("[data-ds-compare]");if(l){const c=()=>{this.compareBackupCfg=this.cfg,this.comparing=!0,this.syncPreview(),this.renderTransport()},h=()=>{this.comparing&&(this.comparing=!1,this.compareBackupCfg&&(this.cfg=this.compareBackupCfg),this.syncPreview(),this.renderTransport())};l.onpointerdown=c,l.onpointerup=h,l.onpointerleave=h,l.onpointercancel=h}this.transport.querySelector("[data-ds-replay]")?.addEventListener("click",()=>{this.bridge.replayAnimation(this.ctx,this.cfg)}),this.transport.querySelector("[data-ds-park-active]")?.addEventListener("click",()=>{this.parkActiveItem()}),this.transport.querySelector("[data-ds-quick-f8]")?.addEventListener("click",()=>{this.openF8Fn("capture")})}renderInspector(){const e=this.activeSceneSpec(),a=e?.typeId??ws(this.ctx.id),s=ss.find(x=>x.id===a),o=ls(a),i=Math.max(0,o.findIndex(x=>x.id===e?.id)),r=this.activeSceneId(),d=this.lastRenderedPanelMode==="inspector"&&this.lastRenderedInspectorSceneId===r?this.panel.querySelector(".ds-insp-scroll")?.scrollTop??0:0,l=document.activeElement instanceof HTMLTextAreaElement&&document.activeElement.matches("[data-tune-scene-note]")&&this.panel.contains(document.activeElement)?{start:document.activeElement.selectionStart,end:document.activeElement.selectionEnd}:null,c=this.recordedDecisionFor(r),h=this.recordedCfgFor(r),p=this.currentLook(),u=Zt(this.ctx.id,this.cfg,_e(this.ctx.id,{},this.ctx.briefingPhase,this.ctx.activeMinigameId),this.ctx.activeMinigameId),m=h?Zt(this.ctx.id,this.cfg,h,this.ctx.activeMinigameId):!1,f=m?"recorded":u?"live":"preview",v=c?m?`RECORDED · ${c.directorReview?.lookLabel??p.label}`:`PREVIEWING ${p.label} · ${c.directorReview?.lookLabel} recorded`:u?"LIVE · Current build default":`PREVIEW · ${p.label}`,g=c?m?"Update Decision Note":`Replace Decision with ${p.label.split(" · ")[0]}`:"Record Decision",y=Fn(this.ctx.id),b=ns(this.ctx.id,this.cfg,this.ctx.activeMinigameId).filter(x=>!y.includes(x)),w=kt(this.ctx.id,this.cfg,this.ctx.activeMinigameId),S=Ya(this.ctx,this.cfg)??null,P=this.store.getState().activeDreamPersonaId,z=this.store.getState().prunedPersonas.includes(P);this.panel.innerHTML=ll({areaTitle:s?.title??this.ctx.id,sceneLabel:e?.label??this.ctx.label,sceneIndex:i,sceneCount:Math.max(1,o.length),ctx:this.ctx,cfg:this.cfg,statusLine:v,statusTone:f,looks:this.curatedLooks().map(x=>({id:x.id,label:x.label,isSelected:p.id===x.id,isRecorded:!!(h&&Zt(this.ctx.id,x.cfg,h,this.ctx.activeMinigameId)),isParked:!!(x.vaultId&&this.vaultStore.isParked(x.vaultId)),vaultId:x.vaultId})),primaryFields:y,advancedFields:b,fineControls:w,fieldOptionsHtml:x=>Qs(x,this.cfg,this.ctx.briefingPhase,this.ctx.activeMinigameId).map(q=>`<option value="${B(String(q.id))}" ${this.cfg[x]===q.id?"selected":""}>${B(q.label)}</option>`).join(""),fieldMeta:x=>{const C=Qs(x,this.cfg,this.ctx.briefingPhase,this.ctx.activeMinigameId);return{count:C.length,selectedIndex:Math.max(0,C.findIndex(q=>q.id===this.cfg[x]))}},advancedOpen:this.advancedOpen,warmthPct:this.ctx.warmthPct,showWarmth:["sky","comms","dream_dialogue","dream_hub","minigames"].includes(a),activePruned:z,showPruned:a==="dream_dialogue",skyTargets:a==="sky"?[...io.entries()].map(([x,C])=>({id:x,label:C})):[],showTransitions:a==="cryo",noteDraft:this.draftNotesByScene.get(r)??c?.comment??"",primaryCtaLabel:g,hasRecordedDecision:!!c,recordedNoteMatches:!0,parkableItem:S,toast:this.toast,canUndo:!!this.lastUndoNoteId});const T=this.panel.querySelector(".ds-insp-scroll");if(T&&d>0&&(T.scrollTop=d),l){const x=this.panel.querySelector("[data-tune-scene-note]");x&&(x.focus(),x.setSelectionRange(l.start,l.end))}this.lastRenderedInspectorSceneId=r,this.lastRenderedPanelMode="inspector",this.panel.querySelectorAll("[data-tune-look]").forEach(x=>{x.onclick=()=>{const C=this.curatedLooks().find(q=>q.id===x.dataset.tuneLook);C&&(this.cfg=C.cfg,this.syncPreview(),this.renderTransport(),this.renderInspector())}}),this.panel.querySelectorAll("[data-tune-field]").forEach(x=>{x.onchange=()=>{const C=x.dataset.tuneField,q=x.value,re=C==="dreamLens"?Number(q):q;this.cfg=_e(this.ctx.id,{...this.cfg,[C]:re},this.ctx.briefingPhase,this.ctx.activeMinigameId),this.syncPreview(),this.renderTransport(),this.renderInspector()}}),this.panel.querySelectorAll("[data-tune-field-step]").forEach(x=>{x.onclick=()=>{const[C,q]=(x.dataset.tuneFieldStep??"").split(":"),re=C,Z=Number(q),oe=Qs(re,this.cfg,this.ctx.briefingPhase,this.ctx.activeMinigameId);if(oe.length===0||!Number.isFinite(Z))return;const Ce=(Math.max(0,oe.findIndex(Re=>Re.id===this.cfg[re]))+Z+oe.length)%oe.length;this.cfg=_e(this.ctx.id,{...this.cfg,[re]:oe[Ce].id},this.ctx.briefingPhase,this.ctx.activeMinigameId),this.syncPreview(),this.renderTransport(),this.renderInspector()}}),this.panel.querySelectorAll("[data-tune-fine]").forEach(x=>{x.oninput=()=>{const C=x.dataset.tuneFine;this.cfg=_e(this.ctx.id,{...this.cfg,[C]:Number(x.value)},this.ctx.briefingPhase,this.ctx.activeMinigameId);const q=kt(this.ctx.id,this.cfg,this.ctx.activeMinigameId).find(Z=>Z.key===C),re=this.panel.querySelector(`[data-tune-fine-out="${C}"]`);q&&re&&(re.textContent=co(q,this.cfg[C])),this.syncPreview(),this.renderTransport()}}),this.panel.querySelectorAll("[data-tune-toggle]").forEach(x=>{x.onclick=()=>{const C=x.dataset.tuneToggle;this.cfg=_e(this.ctx.id,{...this.cfg,[C]:!this.cfg[C]},this.ctx.briefingPhase,this.ctx.activeMinigameId),this.syncPreview(),this.renderTransport(),this.renderInspector()}}),this.panel.querySelector("[data-ds-toggle-adv]")?.addEventListener("click",()=>{this.advancedOpen=!this.advancedOpen,this.renderInspector()});const L=this.panel.querySelector("[data-tune-scene-note]");L&&(L.oninput=()=>{this.draftNotesByScene.set(r,L.value)}),this.panel.querySelector("[data-tune-warmth]")?.addEventListener("input",x=>{const C=Number(x.target.value);this.nav?.setWarmth(C);const q=this.panel.querySelector("[data-tune-warmth-out]");q&&(q.textContent=`${C}%`)}),this.panel.querySelector("[data-tune-pruned]")?.addEventListener("click",()=>{this.nav?.setDreamPersona(P,!z),this.renderInspector()}),this.panel.querySelector("[data-tune-sky-target]")?.addEventListener("change",x=>{const C=x.target.value;C&&(this.lastSkyTargetIndex=[...io.keys()].indexOf(C),this.nav?.slewToSkyTarget(C))}),this.panel.querySelectorAll("[data-tune-sky-target-step]").forEach(x=>{x.onclick=()=>{const C=[...io.keys()];if(C.length===0)return;const q=Number(x.dataset.tuneSkyTargetStep);if(!Number.isFinite(q))return;const re=this.lastSkyTargetIndex<0?q>0?0:C.length-1:(this.lastSkyTargetIndex+q+C.length)%C.length;this.lastSkyTargetIndex=re;const Z=C[re],oe=this.panel.querySelector("[data-tune-sky-target]");oe&&(oe.value=Z),this.nav?.slewToSkyTarget(Z)}}),this.panel.querySelectorAll("[data-tune-transition]").forEach(x=>{x.onclick=()=>this.bridge.playTransition(x.dataset.tuneTransition)}),this.panel.querySelector("[data-ds-record-decision]")?.addEventListener("click",()=>void this.recordDecision()),this.panel.querySelector("[data-ds-add-note]")?.addEventListener("click",()=>void this.addNoteOnly()),this.panel.querySelector("[data-ds-park-active]")?.addEventListener("click",()=>void this.parkActiveItem()),this.panel.querySelector("[data-ds-undo]")?.addEventListener("click",()=>{if(!this.lastUndoNoteId)return;const x=this.lastUndoNoteId;this.lastUndoNoteId=null,this.toast="",this.feedbackStore.deleteNote(x)}),this.panel.querySelectorAll("[data-tune-scene-step]").forEach(x=>{x.onclick=()=>this.stepScene(Number(x.dataset.tuneSceneStep))})}revokeQueueThumbs(){for(const e of this.queueThumbUrls.values())URL.revokeObjectURL(e);this.queueThumbUrls.clear()}renderQueue(){const e=this.lastRenderedPanelMode==="queue"?this.panel.querySelector(".ds-insp-scroll")?.scrollTop??0:0;this.revokeQueueThumbs();for(const s of this.notesCache)s.screenshotBlob&&s.screenshotBlob.size>0&&this.queueThumbUrls.set(s.id,URL.createObjectURL(s.screenshotBlob));this.panel.innerHTML=cl({items:this.notesCache,thumbUrls:this.queueThumbUrls,workspaceAvailable:this.workspaceAvailable,editingId:this.editingQueueId,statusBanner:this.queueStatus});const a=this.panel.querySelector(".ds-insp-scroll");a&&e>0&&(a.scrollTop=e),this.lastRenderedPanelMode="queue",this.panel.querySelector("[data-ds-toggle-queue]")?.addEventListener("click",()=>{this.queueOpen=!1,this.applyBodyClasses(),this.renderTopBar(),this.renderInspector(),this.requestViewportResize()}),this.panel.querySelectorAll("[data-ds-q-jump]").forEach(s=>{s.onclick=()=>{const o=s.dataset.dsQJump;Ki(o)&&this.jumpToScene(o)}}),this.panel.querySelectorAll("[data-ds-q-del]").forEach(s=>{s.onclick=()=>void this.feedbackStore.deleteNote(s.dataset.dsQDel)}),this.panel.querySelectorAll("[data-ds-q-edit]").forEach(s=>{s.onclick=()=>{this.editingQueueId=s.dataset.dsQEdit,this.renderQueue()}}),this.panel.querySelectorAll("[data-ds-q-cancel]").forEach(s=>{s.onclick=()=>{this.editingQueueId=null,this.renderQueue()}}),this.panel.querySelectorAll("[data-ds-q-save]").forEach(s=>{s.onclick=()=>{const o=s.dataset.dsQSave,i=this.panel.querySelector(`[data-ds-q-input="${o}"]`)?.value??"";this.editingQueueId=null,this.feedbackStore.updateNote(o,{comment:i.trim()})}}),this.panel.querySelector("[data-ds-export-prompt]")?.addEventListener("click",async()=>{const s=xn(this.notesCache),o=await Ii(s);this.queueStatus=o?`Copied prompt (${this.notesCache.length} item${this.notesCache.length===1?"":"s"})! Queue unchanged.`:"Clipboard blocked — use Download .zip instead.",this.renderQueue()}),this.panel.querySelector("[data-ds-export-zip]")?.addEventListener("click",async()=>{const{filename:s,blob:o}=await Or(this.notesCache,{sessionId:this.feedbackStore.getSessionId(),appVersion:Pi,telemetrySummary:this.getTelemetryFn()});Ci.exportBlobFile(s,o),this.queueStatus=`Downloaded ${s}.`,this.renderQueue()}),this.panel.querySelector("[data-ds-export-workspace]")?.addEventListener("click",async()=>{const s=await Br(this.notesCache,{sessionId:this.feedbackStore.getSessionId(),appVersion:Pi,telemetrySummary:this.getTelemetryFn()}),o=await Promise.all(s.screenshots.map(async d=>({filename:d.filename,dataUrl:await Wr(d.blob)}))),i=await fetch("/__dev/feedback/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sessionId:s.sessionId,markdown:s.markdown,json:s.jsonText,screenshots:o})});if(!i.ok){this.queueStatus=`Workspace save failed (${i.status}).`,this.renderQueue();return}const n=(await i.json()).markdownPath??`.feedback-sessions/${s.sessionId}/FEEDBACK.md`;await Ii(Hr(n,this.notesCache.length)),this.queueStatus=`Saved to ${n} & prompt copied!`,this.renderQueue()})}dispose(){this.toastTimer!==null&&window.clearTimeout(this.toastTimer),window.clearInterval(this.timer),window.removeEventListener("keydown",this.handleShortcut),window.removeEventListener("resize",this.onWindowResizeBound),window.removeEventListener("i1419:qa-drawer-state",this.handleQaState),this.slotObserver?.disconnect(),this.unsubFeedback(),this.revokeQueueThumbs(),this.store.setPersistenceSuppressed(!1),document.body.classList.remove("ds-studio-active","ds-lod-director","ds-lod-qa","ds-rail-collapsed","ds-queue-open"),document.body.style.removeProperty("--ds-virtual-w"),document.body.style.removeProperty("--ds-virtual-h"),document.body.style.removeProperty("--ds-stage-scale"),document.body.style.removeProperty("--ds-vp-cx"),document.body.style.removeProperty("--ds-vp-cy"),this.bridge.dispose(),this.topbar.remove(),this.rail.remove(),this.viewportSlot.remove(),this.transport.remove(),this.panel.remove(),this.trigger.remove()}}function Wd(t,e,a,s){return new Ld(t,e,a,s)}export{Ld as LiveGameTuner,Wd as mountLiveGameTuner};

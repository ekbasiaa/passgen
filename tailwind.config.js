module.exports={content:["./index.html","./ru/index.html"],theme:{extend:{
  screens:{xs:'420px'},
  fontFamily:{
    sans:['-apple-system','BlinkMacSystemFont','Inter','Segoe UI','Roboto','sans-serif'],
    mono:['ui-monospace','SFMono-Regular','JetBrains Mono','Menlo','Consolas','monospace']
  },
  colors:{
    bg:'var(--bg)',surface:'var(--surface)',sub:'var(--sub)',fg:'var(--text)',muted:'var(--muted)',
    line:'var(--border)',line2:'var(--border2)',track:'var(--track)',hover:'var(--hover)',
    primary:'var(--primary)','primary-h':'var(--primary-h)',tint:'var(--pl)','tint-b':'var(--pb)',
    ok:'var(--green)','ok-bg':'var(--cbg)','ok-line':'var(--cb)','ok-soft':'var(--cok)',
    warn:'var(--amber)',bad:'var(--red)',digit:'var(--digit)',sym:'var(--sym)',
    shape:'var(--shape)',off:'var(--off)',inv:'var(--inv)','inv-fg':'var(--inv-fg)'
  },
  keyframes:{floatUp:{
    '0%':{translate:'0 0',rotate:'-18deg',opacity:'0'},
    '15%':{opacity:'.85'},
    '85%':{opacity:'.7'},
    '100%':{translate:'0 calc(-100vh - 140px)',rotate:'36deg',opacity:'0'}
  }},
  animation:{float:'floatUp var(--d) linear var(--y) infinite'}
}}};

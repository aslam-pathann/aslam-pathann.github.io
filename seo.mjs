import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readdirSync, renameSync} from 'node:fs';
import {readFileSync, writeFileSync} from 'node:fs';
const pages=[
  [
    "",
    "Aslam Pathan | Bug Bounty Hunter & Web and API Security Researcher",
    "Aslam Pathan (Pathan Aslam, 0xaslam_xploit) is a bug bounty hunter from Bhavnagar, India. Explore his web and API security research, Hall of Fame and certificates."
  ],
  [
    "hall-of-fame",
    "Hall of Fame | Pathan Aslam",
    "Explore security Hall of Fame acknowledgements earned by Aslam Pathan for responsible vulnerability disclosure, with links to the organizations."
  ],
  [
    "certificates",
    "Certificates | Pathan Aslam",
    "Browse security certificates awarded to Aslam Pathan by Quick Heal, LG Electronics, TOLVYN and other organizations for responsible disclosure."
  ],
  [
    "appreciation-letters",
    "Appreciation Letters | Pathan Aslam",
    "Read letters from DSCI, Whir, PodBanter and iAudit Global recognizing Aslam Pathan for responsibly reporting web and API security issues."
  ]
];
const base="https://aslam-pathann.github.io/";
// Extract shared assets once, retaining their positions in the Vite template.
function asset(ext, source) {
  const hash=createHash('sha256').update(source).digest('hex').slice(0,12);
  const path='/assets/shell-'+hash+'.'+ext;
  writeFileSync('dist'+path,source);
  return path;
}
const template=readFileSync('dist/index.html','utf8')
  .replace(/<style>([\s\S]*?)<\/style>/g,(_,css)=>'<link rel="stylesheet" href="'+asset('css',css)+'">')
  .replace(/<script>([\s\S]*?)<\/script>/g,(tag,js)=>js.includes('pa-intro')?'<script defer src="'+asset('js',js)+'"></script>':tag);
const topics={
  '':'web application security, API security, bug bounty hunter, Bhavnagar',
  'hall-of-fame':'security hall of fame, responsible disclosure, researcher acknowledgments',
  'certificates':'security certificates, bug bounty awards, certificates of appreciation',
  'appreciation-letters':'appreciation letters, DSCI, iAudit Global, Whir, PodBanter'
};
const escape=s=>s.replaceAll("&","&amp;");
const links=pages.map(([slug,title])=>'<a href="/'+(slug?slug+'.html':'')+'">'+escape(title.split(' | ')[0])+'</a>').join('');
// Critical styles stay in the HTML so a missing asset cannot expose bare text.
const critical = `<style>
  body{margin:0;background:#070a08}
  #pa-intro{position:fixed;inset:0;display:grid;place-content:center;background:#050908;z-index:2147483646;animation:pa-safe-exit .2s 1.6s forwards}
  @keyframes pa-safe-exit{to{visibility:hidden;opacity:0}}
  #pa-intro button{border:0;background:transparent;cursor:pointer}
  #pa-intro img{max-width:40vw;height:auto}
  #pa-recovery{min-height:100vh;min-height:100svh;display:grid;place-items:center;box-sizing:border-box;padding:24px;color:#f3f6ef;text-align:center;font:16px/1.6 system-ui,sans-serif;background:radial-gradient(ellipse at top,#1a2714,transparent 68%),#070a08}
  #pa-recovery .pa-panel{width:min(100%,620px);min-width:0;animation:pa-center .24s 10s backwards}
  @keyframes pa-center{from{transform:translateY(calc(50% - 52px))}}
  #pa-recovery img{display:block;margin:auto;width:104px;height:104px;position:static}

  #pa-recovery .pa-copy{visibility:visible;animation:pa-reveal .24s 10s backwards}
  @keyframes pa-reveal{from{visibility:hidden;opacity:0}to{visibility:visible;opacity:1}}
  #pa-recovery h1{font:700 clamp(24px,5vw,38px)/1.15 system-ui,sans-serif;letter-spacing:-.02em;margin:18px 0}
  #pa-recovery p{color:#cad4c4;margin:12px auto;max-width:52ch}
  #pa-recovery nav{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:24px;border-top:1px solid #33432d;padding-top:16px}
  #pa-recovery a{display:inline-block;color:#c0ff42;padding:10px;font:600 14px/1.5 monospace;text-decoration:none}
  #pa-recovery .pa-retry{background:#c0ff42;color:#101609;padding:12px 22px;border-radius:7px;margin:10px}
  #pa-recovery a:is(:hover,:focus-visible){text-decoration:underline}
  @media(prefers-reduced-motion:reduce){#pa-intro{display:none}#pa-recovery .pa-panel{animation:none}#pa-recovery .pa-copy{animation-duration:1ms}}
</style><noscript><style>#pa-recovery .pa-panel{animation:none}#pa-intro{display:none}#pa-recovery img{position:static;animation:none}#pa-recovery .pa-copy{visibility:visible;animation:none}</style></noscript>`;
function recovery(title,description,url){
  return `<div id="root"><main id="pa-recovery"><div class="pa-panel">
    <img src="/assets/hunter.svg" alt="Pathan Aslam" width="104" height="104">
    <div class="pa-copy"><h1>${escape(title.split(' | ')[0])}</h1>
    <p>${escape(description)}</p>
    <p role="status">Loading portfolio…</p>
    <noscript>Enable JavaScript to view the full portfolio.</noscript>
    <a class="pa-retry" href="${url}?retry=1">Reload page ↻</a>
    <a href="mailto:pathanaslam1280@gmail.com">Email Aslam ↗</a>
    <nav aria-label="Portfolio">${links}</nav></div>
  </div></main></div>`;
}

for(const [slug,title,description] of pages){
  const file=slug?slug+'.html':'index.html';
  const url=base+(slug?file:'');
  const keywords='Aslam Pathan, '+topics[slug];
  const html=template
    .replace(/(<meta\s+name="keywords"\s+content=")[^"]*/,(_,prefix)=>prefix+keywords)
    .replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/,(_,raw)=>{
      const person={'@id':base+'#person'};
      if(!slug) Object.assign(person,JSON.parse(raw));
      const data={'@context':'https://schema.org','@type':slug?'CollectionPage':'ProfilePage','@id':url+'#page',url,name:title,description,keywords,
        ...(slug?{about:person,author:person}:{mainEntity:person})};
      return '<script type="application/ld+json">'+JSON.stringify(data)+'</script>';
    })
    .replace(/<title>.*?<\/title>/,'<title>'+escape(title)+'</title>')
    .replace(/(<meta\s+(?:name|property)="(?:og:title|twitter:title)"\s+content=")[^"]*/g,(_,prefix)=>prefix+escape(title))
    .replace(/(<meta\s+(?:name|property)="(?:description|og:description|twitter:description)"\s+content=")[^"]*/g,(_,prefix)=>prefix+escape(description))
    .replace(/(<link\s+rel="canonical"\s+href="|<meta\s+property="og:url"\s+content=")[^"]*/g,(_,prefix)=>prefix+url)
    .replace('<head>', `<head><script>
    (() => {
      const url = new URL(location.href);
      if (url.searchParams.has('retry')) {
        url.searchParams.delete('retry');
        window.addEventListener('load', () => {
          if (document.querySelector('#main-content')) history.replaceState(history.state, '', url.href);
        }, {once:true});
        return;
      }
      window.addEventListener('error', event => {
        const tag = event.target;
        if (!(tag instanceof Element) || !tag.matches('script[type="module"][src],link[rel="stylesheet"][href]')) return;
        const assetURL = new URL(tag.src || tag.href);
        if (assetURL.origin !== location.origin || !assetURL.pathname.startsWith('/assets/') || url.searchParams.has('retry')) return;
        url.searchParams.set('retry', Date.now().toString());
        location.replace(url.href);
      }, true);
    })();
    </script>`)
    .replace('</head>',critical+'</head>')
    .replace(/<div id="root">\s*<\/div>/,()=>recovery(title,description,url));
  if(!html.includes('href="'+url+'"')||!html.includes('id="pa-recovery"')||!html.includes('id="pa-intro"')||!html.includes(links)||!html.includes('content="'+escape(description)+'"')) throw Error('Missing metadata for '+file);
  writeFileSync("dist/"+file,html);
}

// Only resize the published copies. Keep larger originals byte-for-byte.
if (process.env.GITHUB_ACTIONS === 'true') {
  const run = (cmd, args) => execFileSync(cmd, args, {encoding:'utf8'}).trim();
  for (const folder of ['certificates','letters']) {
    for (const file of readdirSync('dist/'+folder)) {
      if (!/\.(webp|jpe?g|png)$/i.test(file)) continue;
      const path = 'dist/'+folder+'/'+file;
      const [width,height] = run('identify',['-format','%w %h',path]).split(' ').map(Number);
      const factor = Math.max(1920/Math.max(width,height),1080/Math.min(width,height));
      if (factor <= 1) continue;
      const output = 'dist/'+folder+'/hd-'+file;
      run('convert',[path,'-filter','Lanczos','-resize',Math.ceil(width*factor)+'x','-unsharp','0x0.8+0.48+0.02','-quality','96',output]);
      renameSync(output,path);
    }
  }
}

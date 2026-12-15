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
const template=readFileSync("dist/index.html","utf8");
const escape=s=>s.replaceAll("&","&amp;");
const links=pages.map(([slug,title])=>'<a href="/'+(slug?slug+'.html':'')+'">'+escape(title.split(' | ')[0])+'</a>').join(' · ');
for(const [slug,title,description] of pages){
  const file=slug?slug+'.html':'index.html';
  const url=base+(slug?file:'');
  const html=template.replace(/<title>.*?<\/title>/,'<title>'+escape(title)+'</title>')
    .replace(/(<meta\s+(?:name|property)="(?:og:title|twitter:title)"\s+content=")[^"]*/g,(_,prefix)=>prefix+escape(title))
    .replace(/(<meta\s+(?:name|property)="(?:description|og:description|twitter:description)"\s+content=")[^"]*/g,(_,prefix)=>prefix+escape(description))
    .replace(/(<link\s+rel="canonical"\s+href="|<meta\s+property="og:url"\s+content=")[^"]*/g,(_,prefix)=>prefix+url)
    .replace(/<div id="root">\s*<\/div>/,'<div id="root"><main><h1>'+escape(title)+'</h1><p>'+escape(description)+'</p><nav>'+links+'</nav></main></div>');
  if(!html.includes('href="'+url+'"')||!html.includes('<nav>'+links)||!html.includes('content="'+escape(description)+'"')) throw Error('Missing metadata for '+file);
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

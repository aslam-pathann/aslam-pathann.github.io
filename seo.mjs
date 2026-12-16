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
const links=pages.map(([slug,title])=>'<a href="/'+(slug?slug+'.html':'')+'">'+escape(title.split(' | ')[0])+'</a>').join(' · ');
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
    .replace(/<div id="root">\s*<\/div>/,'<div id="root"><main><h1>'+escape(title)+'</h1><p>'+escape(description)+'</p><nav>'+links+'</nav><a href="mailto:pathanaslam1280@gmail.com">Contact Aslam</a></main></div>');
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

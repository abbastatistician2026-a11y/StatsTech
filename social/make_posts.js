const { chromium } = require('playwright'); const fs=require('fs');
const icon = fs.readFileSync(require('path').join(__dirname,'../logo/statstech-solutions-icon.svg'),'utf8').replace('<svg ','<svg width="64" height="64" ');
const posts = JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const OUT = process.argv[3];
const art = {
 web:`<div class="card" style="width:360px"><div class="bar"><i></i><i></i><i></i><span>yourbusiness.in</span></div><div style="padding:22px"><div style="height:110px;border-radius:14px;background:linear-gradient(135deg,#7C3AED,#2DD4BF)"></div><div class="ln" style="width:80%"></div><div class="ln" style="width:60%"></div><div style="display:flex;gap:10px;margin-top:16px"><div class="tile"></div><div class="tile"></div><div class="tile"></div></div></div></div>`,
 social:`<div class="card" style="width:300px;padding:20px"><div style="display:flex;align-items:center;gap:12px"><div style="width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#F59E0B,#EC4899,#8B5CF6)"></div><div><div class="ln" style="width:120px;margin:0"></div><div class="ln" style="width:70px;margin-top:8px"></div></div></div><div style="height:200px;border-radius:14px;margin-top:16px;background:linear-gradient(135deg,#EC4899,#8B5CF6)"></div><div style="display:flex;gap:14px;margin-top:14px;font-size:26px">♥ 💬 ↗</div></div>`,
 app:`<div style="display:flex;gap:18px">${[0,1].map(i=>`<div class="card" style="width:170px;height:340px;border-radius:30px;padding:14px;border:6px solid #14112B"><div style="height:90px;border-radius:16px;background:linear-gradient(135deg,${i?'#2DD4BF,#2563EB':'#7C3AED,#EC4899'})"></div><div class="ln"></div><div class="ln" style="width:70%"></div><div class="tile" style="height:70px;margin-top:16px"></div></div>`).join('')}</div>`,
 chart:`<div class="card" style="width:340px;padding:24px"><div style="display:flex;align-items:flex-end;gap:14px;height:190px">${[45,70,58,95,120,160].map(h=>`<div style="flex:1;height:${h}px;border-radius:8px;background:linear-gradient(#2DD4BF,#7C3AED)"></div>`).join('')}</div><div class="ln" style="width:60%"></div><div class="ln" style="width:40%"></div></div>`,
 plans:`<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;width:380px">${['Monthly','Quarterly','Half-yearly','Annual'].map((t,i)=>`<div class="card" style="padding:20px;${i==3?'outline:4px solid #FBBF24':''}"><div style="font-weight:800;font-size:22px;color:#14112B">${t}</div><div style="color:#7C3AED;font-weight:700;font-size:16px;margin-top:10px">Ask for price</div></div>`).join('')}</div>`,
};
const html = (x) => `<html><head><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;700;800&display=swap" rel="stylesheet"><style>
*{box-sizing:border-box}body{margin:0;font-family:'Plus Jakarta Sans',sans-serif}
#x{width:1080px;height:1080px;position:relative;overflow:hidden;color:#fff;padding:80px;display:flex;flex-direction:column;
background:radial-gradient(60% 60% at 90% 15%, ${x.b}cc, transparent 70%),radial-gradient(40% 50% at 0% 100%, rgba(251,191,36,.12), transparent 70%),linear-gradient(135deg, ${x.a}, ${x.a} 40%, ${x.b} 160%)}
.brand{display:flex;align-items:center;gap:16px}.brand b{font-size:32px;font-weight:800;letter-spacing:-.03em}.brand b span{color:#5EEAD4}.brand small{display:block;font-size:14px;letter-spacing:.4em;color:#DDD6FE;font-weight:700;margin-top:4px}
.k{margin-top:70px;display:inline-block;align-self:flex-start;padding:10px 20px;border-radius:999px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.25);font-weight:700;font-size:22px}
h1{font-size:76px;line-height:1.04;letter-spacing:-.035em;margin:28px 0 0;font-weight:800;max-width:560px}h1 em{font-style:normal;color:#FBBF24}
p{font-size:27px;line-height:1.45;color:rgba(255,255,255,.85);max-width:540px;margin:28px 0 0}
.chips{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px;max-width:560px}.chips span{padding:10px 18px;border-radius:12px;background:rgba(255,255,255,.12);font-size:20px;font-weight:700}
.art{position:absolute;right:70px;top:300px}
.card{background:#fff;border-radius:22px;box-shadow:0 40px 80px -30px rgba(0,0,0,.6);overflow:hidden;color:#14112B}
.bar{display:flex;align-items:center;gap:8px;padding:14px 18px;background:#F1EEFB}.bar i{width:12px;height:12px;border-radius:50%;background:#CFC6EE}.bar span{margin-left:10px;font-size:15px;color:#7D7998}
.ln{height:14px;border-radius:7px;background:#E7E3F3;margin-top:16px}.tile{flex:1;height:60px;border-radius:12px;background:#F1EEFB}
.foot{position:absolute;left:80px;right:80px;bottom:70px;display:flex;justify-content:space-between;align-items:center}
.cta{background:#FBBF24;color:#1A1300;font-weight:800;font-size:26px;padding:20px 30px;border-radius:16px}
.ct{text-align:right;font-size:23px;font-weight:700;line-height:1.5}
</style></head><body><div id="x"><div class="brand">${icon}<div><b>Stats<span>Tech</span></b><small>SOLUTIONS</small></div></div>
<div class="k">${x.kicker}</div><h1>${x.h}</h1><p>${x.p}</p><div class="chips">${x.chips.map(c=>`<span>${c}</span>`).join('')}</div>
<div class="art">${art[x.art]}</div>
<div class="foot"><div class="cta">Get a free quote →</div><div class="ct">💬 WhatsApp +91 96292 41132<br>🌐 solutions.statstech.in</div></div></div></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080}});
for(const x of posts){await p.setContent(html(x),{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.locator('#x').screenshot({path:`${OUT}/${x.f}.png`});console.log(x.f);}
await b.close();})();

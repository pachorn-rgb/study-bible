//@include _micro-helpers.js
Object.assign(S,{w:'<b class="sbb wheat">W</b>',j:'<b class="sbb junq">J</b>'});
/* ---------------------------------------------------------------------
   Skin drawing kit — one shared wave per cross-section, a real rete-ridged
   dermo-epidermal junction, grain in every ground. Nothing straight.
   --------------------------------------------------------------------- */

/* the junction line: a long wave with rete ridges cut into it */
function skDEJ(x0, x1, y, o = {}) {
  const amp = o.amp == null ? 16 : o.amp, per = o.per || 86, w = mwob(o.seed || 3, o.roll == null ? 3 : o.roll);
  return x => y + w(x) + amp * Math.pow(Math.sin((x - x0) / per * Math.PI), 2) * (o.flip ? -1 : 1);
}
/* a band between two y-functions, closed and filled */
function skBand(x0, x1, a, b, cls) {
  let d = `M${x0},${a(x0).toFixed(1)}`;
  for (let x = x0; x <= x1; x += 4) d += `L${x.toFixed(1)},${a(x).toFixed(1)}`;
  for (let x = x1; x >= x0; x -= 4) d += `L${x.toFixed(1)},${b(x).toFixed(1)}`;
  return `<path class="${cls}" d="${d}Z"/>`;
}
/* keratinocytes packed between two surfaces, flattening towards the top */
function skCells(x0, x1, top, bot, rows, seed, o = {}) {
  const q = rng(seed); let b = "";
  for (let r = 0; r < rows; r++) {
    const t = (r + .5) / rows;
    for (let x = x0 + 8 + (r % 2 ? 11 : 0); x < x1 - 6; x += 22) {
      const yT = top(x), yB = bot(x), y = yT + (yB - yT) * t;
      const rx = 9 - t * 1.5, ry = (3.4 + t * 4.2);
      b += `<path class="m-kcell" d="${mblob(x, y, rx, ry, Math.round(x * 3 + r * 17 + seed), .13, 16)}"/>`;
      if (o.nuclei !== false && t > .25) b += `<ellipse class="m-nuc" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(rx * .42).toFixed(1)}" ry="${(ry * .44).toFixed(1)}"/>`;
    }
  }
  return b;
}
/* dermis: grain + collagen bundles that follow the surface, never a flat tint */
function skDermis(x0, x1, top, bot, seed, n) {
  const q = rng(seed); let b = "";
  for (let i = 0; i < (n || 30); i++) {
    const x = x0 + q() * (x1 - x0 - 70), f = .1 + q() * .8;
    const y = top(x) + (bot(x) - top(x)) * f, L = 34 + q() * 70;
    b += `<path class="m-coll" d="M${x.toFixed(1)},${y.toFixed(1)} q${(L / 2).toFixed(0)},${(q() * 9 - 4.5).toFixed(1)} ${L.toFixed(0)},${(q() * 5 - 2.5).toFixed(1)}"/>`;
  }
  for (let i = 0; i < 46; i++) {
    const x = x0 + q() * (x1 - x0), f = .06 + q() * .9, y = top(x) + (bot(x) - top(x)) * f;
    b += `<circle class="m-gr2" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(.7 + q() * .8).toFixed(2)}"/>`;
  }
  return b;
}
/* an organic tube wall — a follicle, a duct: two wobbling sides, never parallel rules */
function skTube(x, yTop, yBot, half, seed, o = {}) {
  const w = mwob(seed, o.rough == null ? 1.5 : o.rough), bulb = o.bulb || 0;
  const side = (s) => {
    let d = "";
    for (let y = yTop; y <= yBot - bulb; y += 5) {
      const k = bulb ? 1 + bulb * .016 * Math.pow(Math.max(0, (y - (yBot - bulb - 46)) / 46), 2) : 1;
      const xx = x + s * (half * k) + w(y);
      d += (d ? "L" : "M") + xx.toFixed(1) + "," + y.toFixed(1);
    }
    return d;
  };
  let d = side(-1);
  if (bulb) {
    const yb = yBot - bulb, hw = half * (1 + bulb * .016);
    d += `Q${(x - hw * 1.25 + w(yb)).toFixed(1)},${(yBot + bulb * .5).toFixed(1)} ${x.toFixed(1)},${(yBot + bulb * .55).toFixed(1)}`
      + `Q${(x + hw * 1.25 + w(yb)).toFixed(1)},${(yBot + bulb * .5).toFixed(1)} ${(x + hw + w(yb)).toFixed(1)},${yb.toFixed(1)}`;
  } else d += `L${(x + half + w(yBot)).toFixed(1)},${yBot.toFixed(1)}`;
  const up = [];
  for (let y = yBot - bulb; y >= yTop; y -= 5) up.push(`L${(x + half + w(y)).toFixed(1)},${y.toFixed(1)}`);
  return `<path class="${o.cls || "m-foll"}" d="${d}${up.join("")}Z"/>`;
}

Object.assign(GN,{a:"The three layers",b:"The cells that are not keratinocytes",c:"Appendages",d:"Dermis, vessels and function"});

/* ===================================================================
 Skin structure and function — B4.1
 Wheater ch 9 · Junqueira ch 18 · Guyton for thermoregulation.
 =================================================================== */

SEC.push({id:"skin-arch",k:"a",t:"Skin architecture",mm:"Three layers",leg:[],
draw:()=>{let b="";const x0=28,x1=612,W=640;
 const wv=mwob(5,4.2);
 const ySurf=x=>36+wv(x)*1.1;
 const yCorn=x=>54+wv(x);
 const yGran=x=>66+wv(x);
 const yDEJ=skDEJ(x0,x1,138,{amp:17,per:84,seed:5,roll:4});
 const yPapR=x=>yDEJ(x)+34;
 const ySub=x=>250+wv(x)*.7;
 const yBot=x=>306+wv(x)*.5;
 b+=skBand(x0,x1,ySurf,yCorn,"m-corn")+skBand(x0,x1,yCorn,yGran,"m-gran")
  +skBand(x0,x1,yGran,yDEJ,"m-spin")+skBand(x0,x1,yDEJ,yPapR,"m-papd")
  +skBand(x0,x1,yPapR,ySub,"m-derm")+skBand(x0,x1,ySub,yBot,"m-subq");
 /* corneum squames riding the same wave */
 for(let x=x0+5;x<x1-6;x+=12)b+=`<path class="m-kera" d="M${x.toFixed(1)},${(ySurf(x)+5).toFixed(1)} q6,-1.7 12,0"/>`;
 b+=skCells(x0,x1,yGran,yDEJ,3,21,{nuclei:true});
 b+=skDermis(x0,x1,yPapR,ySub,7,34);
 /* fat lobules with a specular highlight */
 for(let x=x0+16;x<x1-10;x+=31){const cy=(ySub(x)+yBot(x))/2;
  b+=`<path class="m-fat" d="${mblob(x,cy,14,10,Math.round(x),.11,20)}"/>`
   +`<ellipse class="m-spec" cx="${(x-4).toFixed(1)}" cy="${(cy-3.5).toFixed(1)}" rx="3.6" ry="2.2"/>`;}
 b+=skTube(188,ySurf(188),yPapR(188)+42,8,33,{bulb:16});
 b+=`<path class="m-hair" d="M188,${(yPapR(188)+40).toFixed(1)} L188,${(ySurf(188)-20).toFixed(1)}"/>`;
 /* the teaching point: name the interdigitation itself */
 b+=mlead(96,yDEJ(96),44,yBot(44)+30,"Rete ridge",{a:"start"})
  +mlead(138,yDEJ(138)-15,206,yBot(206)+62,"Dermal papilla",{a:"start"})
  +mlead2(400,yGran(400)-6,352,yBot(352)+26,["Epidermis","stratified squamous ที่สร้าง keratin คลุมตัวเอง"],{a:"start"})
  +mlead2(470,(yPapR(470)+ySub(470))/2,352,yBot(352)+62,["Dermis","collagen กับ elastin ที่รับแรงและพา vessel กับ nerve"],{a:"start"})
  +mlead2(560,(ySub(560)+yBot(560))/2,352,yBot(352)+98,["Subcutis","adipose ที่กันกระแทก เก็บความร้อนและสะสมไขมัน"],{a:"start"});
 return psvg(b,"0 0 640 470")},
notes:()=>`<h3>Three layers, in order from the outside</h3><ul>
 <li>ชั้นที่สัมผัสโลกภายนอกคือ epidermis · <b>เป็น stratified squamous epithelium ที่สร้างตัวเองใหม่ได้ตลอด และสร้างพื้นผิวที่ไม่มีชีวิตซึ่งอุดมด้วย keratin ที่เหนียว ปกป้อง และกันน้ำได้บางส่วน</b> ${S.w}</li>
 <li>และ epidermis ไม่ได้มีแต่ keratinocyte: <b>ยังมี melanocyte ที่สร้าง melanin เพื่อกัน UV, Langerhans cell ที่ทำหน้าที่ antigen presenting cell และชักนำ immune response ต่อ antigen ใหม่ และ Merkel cell ที่ทำหน้าที่เป็น touch receptor</b> ${S.w}</li>
 <li>ชั้นกลางคือ dermis · <b>ส่วนที่ติดกับ epidermis เรียกว่า papillary dermis ซึ่งมี collagen เส้นค่อนข้างละเอียด และมี blood vessel เล็ก ๆ จำนวนมาก sensory nerve ending กับโครงสร้างรับความรู้สึก · ส่วน reticular dermis เป็นชั้นลึกที่เหนียวกว่า ประกอบด้วย collagen กับ elastin ที่เรียงตัวตามแนวนอน พร้อม fibroblast</b> ${S.w}</li>
 <li>ชั้นลึกสุดคือ subcutis · <b>เรียกอีกชื่อว่า panniculus หรือ hypodermis เป็นชั้น adipose tissue ที่มักถูกแบ่งเป็นช่องด้วย fibrous septa ทอดลงจาก dermis ไปถึง fascia ที่เป็น connective tissue โครงสร้างด้านล่าง · subcutis ทำหน้าที่กันกระแทก เป็นฉนวนความร้อน และเป็นที่เก็บไขมัน</b> ${S.w}</li>
 <li>และของที่ฝังอยู่ในสองชั้นล่าง: <b>dermis กับ subcutis มี skin adnexa หรือ appendage หลายอย่าง เช่น hair follicle, sebaceous gland, eccrine gland กับ duct และในบางบริเวณมี apocrine gland</b> ${S.w}</li></ul>
 <h3>Why the junction is folded, not flat</h3><ul>
 <li>การยึด: <b>epidermis ถูกยึดแน่นกับ dermis ด้วย basement membrane ที่จำเพาะ</b> ${S.w}</li>
 <li>และสิ่งที่เพิ่มแรงยึด: <b>มี epidermal downgrowth เรียกว่า rete ridge ที่ยื่นลงไปใน superficial dermis โดยมี dermal papilla ซึ่งเป็นภาพกระจกของมันยื่นขึ้นมา เพื่อให้การยึดแน่นขึ้น</b> ${S.w}</li>
 <li>และกฎที่ใช้คาดเดาได้: <b>rete ridge พัฒนามากที่สุดในที่ที่เจอแรงเฉือนแทบตลอดเวลา เช่นฝ่าเท้าและฝ่ามือ</b> ${S.w}</li>
 <li>ข้อนี้อธิบายภาพทางคลินิกต่อมาได้มาก: รอยต่อที่พับไปมาคือเหตุที่ blister ซึ่งแยกที่ระดับ basement membrane จึงตึงและไม่แตกง่าย ขณะที่รอยแยกเหนือชั้นนั้นจะหย่อนและแตกเร็ว</li></ul>
 <h3>Thick skin and thin skin</h3>${tbl(["Feature","Thin skin","Thick skin"],[
 ["Where","ผิวส่วนใหญ่ของร่างกาย","ฝ่ามือและฝ่าเท้า"],
 ["Epidermal layers","สี่ชั้น คือ basale, spinosum, granulosum และ corneum","ห้าชั้น มี stratum lucidum เพิ่มมา"],
 ["Hair follicles","มี","ไม่มี"],
 ["Rete ridges","ตื้นกว่า","ลึกและเด่น"],
 ["Melanocytes","มากกว่าและทำงานมากกว่าราวสี่เท่า","น้อยกว่า"],
 ["Dermis","มี cell และ vessel มากกว่า มี elastin และมัด collagen ที่หยาบน้อยกว่า","มัด collagen หนากว่า"]])}
 <ul><li><b>epidermis ของ thin skin มักแสดงเพียงสี่ชั้น และ dermis ของ thin skin ทั้งมี cell และ vessel มากกว่าของ thick skin โดยมี elastin กับมัด collagen ที่หยาบน้อยกว่า</b> ${S.j}</li>
 <li>และ<b>melanocyte มีจำนวนและทำงานมากกว่าราวสี่เท่าใน thin skin เมื่อเทียบกับ thick skin ที่ฝ่ามือและฝ่าเท้า</b> ${S.j}</li></ul>`});

SEC.push({id:"epidermis",k:"a",t:"Epidermal layers and keratinisation",mm:"Basale to corneum",leg:[],
draw:()=>{let b="";const x0=28,x1=612;
 const wv=mwob(9,5);
 const ySurf=x=>28+wv(x)*1.1, yCorn=x=>78+wv(x), yLuc=x=>92+wv(x), yGran=x=>116+wv(x);
 const yDEJ=skDEJ(x0,x1,232,{amp:15,per:96,seed:9,roll:4});
 const yBot=x=>yDEJ(x)+46;
 b+=skBand(x0,x1,ySurf,yCorn,"m-corn")+skBand(x0,x1,yCorn,yLuc,"m-lucid")
  +skBand(x0,x1,yLuc,yGran,"m-gran")+skBand(x0,x1,yGran,yDEJ,"m-spin")+skBand(x0,x1,yDEJ,yBot,"m-derm");
 /* corneum: overlapping squames in a basket weave, no nuclei */
 for(let r=0;r<4;r++)for(let x=x0+4+(r%2?7:0);x<x1-6;x+=14)
   b+=`<path class="m-kera" d="M${x.toFixed(1)},${(ySurf(x)+6+r*12).toFixed(1)} q7,-2 14,0"/>`;
 /* granular layer: keratohyaline granules and lamellar granules being extruded */
 const q=rng(12);
 for(let x=x0+10;x<x1-8;x+=23){const y=(yLuc(x)+yGran(x))/2;
   b+=`<path class="m-kcell" d="${mblob(x,y,10,5,Math.round(x),.12,16)}"/>`;
   for(let i=0;i<4;i++)b+=`<circle class="m-khg" cx="${(x-6+q()*12).toFixed(1)}" cy="${(y-2+q()*5).toFixed(1)}" r="${(1.3+q()*.8).toFixed(1)}"/>`;
   b+=`<path class="m-lam" d="M${(x-5).toFixed(1)},${(yLuc(x)+1).toFixed(1)} l10,0"/>`;}
 /* spinous: polygonal cells with nuclei and visible desmosomal spines */
 b+=skCells(x0,x1,yGran,x=>yDEJ(x)-13,4,33,{nuclei:true});
 /* basal layer: a single row of columnar cells on the junction */
 for(let x=x0+8;x<x1-6;x+=16){const y=yDEJ(x)-7;
   b+=`<path class="m-basal" d="${mblob(x,y,6.4,7.2,Math.round(x*7),.1,16)}"/>`
    +`<ellipse class="m-nuc" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3" ry="3.6"/>`;}
 b+=skDermis(x0,x1,yDEJ,yBot,19,10);
 b+=mlead2(150,ySurf(150)+22,x0+4,yBot(x0)+26,["Stratum corneum","squame ไม่มี nucleus สานกันเป็น basket weave"],{a:"start"})
  +mlead(300,(yCorn(300)+yLuc(300))/2,x0+4,yBot(x0)+62,"Stratum lucidum · เฉพาะฝ่ามือฝ่าเท้า",{a:"start"})
  +mlead2(430,(yLuc(430)+yGran(430))/2,x0+4,yBot(x0)+94,["Stratum granulosum","keratohyaline granule กับ lamellar granule ที่ปล่อย lipid"],{a:"start"})
  +mlead2(520,(yGran(520)+yDEJ(520))/2,x0+330,yBot(x0)+26,["Stratum spinosum","prickle cell · desmosome ที่เห็นเป็นหนาม"],{a:"start"})
  +mlead2(220,yDEJ(220)-7,x0+330,yBot(x0)+62,["Stratum basale","ชั้นเดียวที่ยังแบ่งตัว เกาะ basement membrane"],{a:"start"});
 return psvg(b,"0 0 640 460")},
notes:()=>`<h3>The cell that becomes the barrier</h3><ul>
 <li>ชื่อของ cell: <b>cell ของ epidermis เรียกว่า keratinocyte</b> ${S.w}</li>
 <li>จุดเริ่ม: <b>basal layer หรือ stratum basale แบ่งตัวต่อเนื่องด้วย mitosis ซ้ำ ๆ ซึ่งเป็นแหล่งของ cell ที่ถูกดันขึ้นไปทางผิวทีละน้อย พร้อมกับการเจริญเต็มวัยเพื่อสร้างชั้นอื่นขึ้นใหม่</b> ${S.w}</li>
 <li>และรูปร่าง: <b>basal cell เรียงเป็นชั้นเดียวของ cuboidal หรือ low columnar cell เกาะกับ basement membrane ที่ด้านล่าง · ผิวด้านล่างนี้ไม่เรียบ เพราะ basal cell มี basal cell membrane ที่หยักและพับมาก พร้อม hemidesmosome จำนวนมาก</b> ${S.w}</li></ul>
 <h3>Stratum spinosum — where the spines come from</h3><ul>
 <li>สัดส่วน: <b>basal cell เจริญขึ้นไปเป็น cell ของ stratum spinosum ซึ่งเป็นส่วนใหญ่ของ epidermis · เรียกอีกชื่อว่า prickle cell layer เป็นหลายชั้นของ keratinocyte รูป polyhedral ที่มี nucleus กลมรี nucleolus ชัด และ cytoplasm ที่เรียงเป็นลายทางเท้า</b> ${S.w}</li>
 <li>สิ่งที่มันสร้าง: <b>cell เหล่านี้สร้าง cytoplasmic intermediate filament ที่เรียกว่า cytokeratin ซึ่งสะสมรวมกันเป็นมัดเรียกว่า tonofibril ที่ประกอบจากมัดของ tonofilament</b> ${S.w}</li>
 <li>และที่มาของชื่อ: <b>tonofibril เหล่านี้ยึดกับ desmosome จำนวนมากที่สร้างการเกาะกันอย่างแข็งแรงระหว่าง keratinocyte ข้างเคียง · ในการเตรียมสไลด์ที่เหมาะสม รอยต่อ desmosome จึงเห็นเป็นหนามหรือ spine ระหว่าง cell จึงเป็นที่มาของชื่อชั้นนี้</b> ${S.w}</li></ul>
 <h3>Stratum granulosum — the barrier is built here</h3><ul>
 <li>granule แรก: <b>keratinocyte เจริญเป็น stratum granulosum หรือ granular layer ซึ่งมันได้ keratohyaline granule ที่ติดสี basophilic เข้ม บรรจุ protein ที่อุดมด้วย amino acid ที่มี sulphur คือ cysteine และ protein เช่น involucrin ซึ่งทำปฏิกิริยากับ cytokeratin tonofibril ในการเจริญเต็มวัยขั้นสุดท้าย</b> ${S.w}</li>
 <li>และผลของมัน: <b>การรวมกันของ tonofibril กับ protein ใน keratohyaline granule สร้าง keratin ขึ้น ในกระบวนการที่เรียกว่า keratinisation</b> ${S.w}</li>
 <li>รายละเอียดที่ Junqueira เติม: <b>granular layer มีสามถึงห้าชั้นของ cell ที่แบนลง · keratohyaline granule เป็นมวลที่หนาแน่นและไม่มีเยื่อหุ้มของ filaggrin กับ protein อื่นที่สัมพันธ์กับ keratin ของ tonofibril ซึ่งเชื่อมมันเข้าเป็นโครงสร้างใหญ่ใน cytoplasm</b> ${S.j}</li>
 <li>granule ที่สองซึ่งเป็นหัวใจของ barrier: <b>lamellar granule ที่มาจาก Golgi เป็นโครงสร้างรูปไข่เล็กขนาด 100 คูณ 300 นาโนเมตร มีแผ่นซ้อนกันหลายชั้นที่บรรจุ lipid กับ glycolipid</b> ${S.j}</li>
 <li>และสิ่งที่มันทำเป็นงานสุดท้าย: <b>ในบรรดากิจกรรมสุดท้ายของ keratinocyte คือ lamellar granule ทำ exocytosis เพื่อสร้างชั้นที่อุดมด้วย lipid และไม่ยอมให้น้ำผ่านขึ้นรอบ cell · สารนี้เป็นส่วนสำคัญของ barrier ของผิวหนังที่กันการสูญเสียน้ำ</b> ${S.j}</li>
 <li>และความสำคัญเชิงวิวัฒนาการ: <b>การสร้าง barrier นี้ปรากฏครั้งแรกใน reptile บรรพบุรุษ และวิวัฒน์เป็นกระบวนการสำคัญที่ทำให้สัตว์เจริญบนบกได้ · keratinisation ร่วมกับการสร้างชั้นที่อุดมด้วย lipid ยังมีผลปิดผนึกที่สำคัญยิ่ง คือสร้าง barrier ที่กันการแทรกผ่านของสารแปลกปลอมส่วนใหญ่</b> ${S.j}</li></ul>
 <h3>Stratum lucidum and stratum corneum</h3><ul>
 <li>ชั้นที่มีเฉพาะบางที่: <b>clear layer หรือ stratum lucidum พบเฉพาะใน thick skin ที่ฝ่ามือกับฝ่าเท้า เป็นแผ่นบางที่หักเหแสง ประกอบด้วย keratinocyte ที่แบนและติดสี acidophilic ยึดกันด้วย desmosome · nucleus กับ organelle หายไปแล้ว และ cytoplasm แทบทั้งหมดเป็น keratin filament ที่อัดแน่นใน matrix ที่ทึบอิเล็กตรอน</b> ${S.j}</li>
 <li>ชั้นบนสุด: <b>cornified layer หรือ stratum corneum ประกอบด้วย 15 ถึง 20 ชั้นของ cell ที่แบน keratinised และเต็มไปด้วย keratin ที่เป็นเส้นใย</b> ${S.j}</li>
 <li>และปลายทางของ cell: <b>เมื่อเคลื่อนขึ้นสู่ผิว cell จะสูญเสีย nucleus กับ cytoplasm กลายเป็น keratin squame ที่แบนและเชื่อมต่อกัน ซึ่งเป็นชั้นเคลือบผิวของผิวหนัง</b> ${S.w}</li>
 <li>และรูปแบบที่จำได้ใน section: <b>keratin squame เชื่อมกันที่ขอบ และใน transverse section จะเรียงเป็นรูปแบบสานตะกร้าที่พับไปมา เรียกว่า basket weave</b> ${S.w}</li>
 <li>การหลุดลอก: <b>cell ที่ keratinised หรือ cornified สมบูรณ์แล้วเรียกว่า squame ซึ่งสลายและหลุดลอกต่อเนื่องที่ผิว เมื่อ desmosome กับเปลือกที่อุดมด้วย lipid สลายตัวลง</b> ${S.j}</li></ul>
 <h3>Clinical hook</h3><ul>
 <li><b>ใน psoriasis ซึ่งเป็นภาวะเรื้อรังของผิวหนัง keratinocyte ถูกสร้างและเจริญเต็มวัยในอัตราที่เร็วขึ้น ทำให้ชั้นของ epidermis หนาขึ้นอย่างน้อยเล็กน้อย และมี keratinisation กับการหลุดลอกเพิ่มขึ้น</b> ${S.j}</li>
 <li>และกลไก: <b>เกิดจาก T lymphocyte ที่ทำงานมากเกินไปกระตุ้นปฏิกิริยา autoimmune ในผิวหนัง · psoriasis ยังนำไปสู่ inflammation ที่มีผื่นแดง การระคาย อาการคันและการลอกเป็นขุย พร้อม barrier ของผิวหนังที่เสียหน้าที่</b> ${S.j}</li></ul>`});

SEC.push({id:"dej",k:"a",t:"The dermo-epidermal junction",mm:"Where blisters split",leg:[],
draw:()=>{let b="";const x0=36,x1=604;
 const wv=mwob(17,2.6);
 const yPM=x=>62+wv(x), yLL=x=>108+wv(x), yLD=x=>148+wv(x), yLF=x=>192+wv(x), yD=x=>268+wv(x);
 b+=skBand(x0,x1,x=>18+wv(x),yPM,"m-spin")+skBand(x0,x1,yPM,yLL,"m-lucida")
  +skBand(x0,x1,yLL,yLD,"m-densa")+skBand(x0,x1,yLD,yLF,"m-fibro")+skBand(x0,x1,yLF,yD,"m-derm");
 /* basal cytoplasm with its tonofibrils running down into the hemidesmosomes */
 for(let x=x0+16;x<x1-8;x+=28){const y=yPM(x);
   b+=`<path class="m-tono" d="M${x},${(24+wv(x)).toFixed(1)} L${x},${(y-9).toFixed(1)}"/>`
    +`<rect class="m-hemi" x="${(x-7).toFixed(1)}" y="${(y-8).toFixed(1)}" width="14" height="8" rx="2.5"/>`;
   for(let k=-4;k<=4;k+=4)b+=`<path class="m-anch" d="M${x+k},${y.toFixed(1)} L${(x+k*1.5).toFixed(1)},${yLL(x).toFixed(1)}"/>`;}
 /* type VII loops from the lamina densa around dermal collagen */
 for(let x=x0+24;x<x1-30;x+=40){const y=yLD(x);
   b+=`<path class="m-fib7" d="M${x},${y.toFixed(1)} q8,32 22,28 q14,-4 8,-28"/>`;}
 for(let i=0;i<10;i++){const x=x0+26+i*58,y=yLF(x)+16+(i%3)*13;
   b+=`<path class="m-coll2" d="${mblob(x,y,10,5.4,60+i,.12,18)}"/>`;}
 b+=skDermis(x0,x1,yLF,yD,23,8);
 b+=mlead2(x0+60,32,x0+2,yD(x0)+26,["Tonofibril · cytokeratin 5 and 14","เส้นใยใน cytoplasm ที่ยึดลงมาที่ hemidesmosome"],{a:"start"})
  +mlead2(x0+150,yPM(x0+150)-5,x0+2,yD(x0)+62,["Hemidesmosome","type XVII collagen และ integrin"],{a:"start"})
  +mlead2(x0+300,(yPM(x0+300)+yLL(x0+300))/2,x0+2,yD(x0)+98,["Lamina lucida","laminin กับ nidogen-1 · ชั้นที่ถูกรบกวนง่ายที่สุด"],{a:"start"})
  +mlead2(x0+420,(yLL(x0+420)+yLD(x0+420))/2,x0+330,yD(x0)+26,["Lamina densa","type IV collagen"],{a:"start"})
  +mlead2(x0+480,yLD(x0+480)+26,x0+330,yD(x0)+62,["Anchoring fibril","type VII collagen ที่คล้องรอบ collagen ของ dermis"],{a:"start"});
 return psvg(b,"0 0 640 460")},
notes:()=>`<h3>Five structures, outside in</h3><ul>
 <li>นิยาม: <b>basement membrane ที่รอยต่อของ epidermis กับ dermis เรียกว่า dermo-epidermal junction เป็นโครงสร้างจำเพาะที่ยึด epidermis กับ dermis เข้าด้วยกัน</b> ${S.w}</li>
 <li>ชั้นในสุด: <b>cytoplasmic tonofibril ซึ่งประกอบด้วย cytokeratin 5 กับ 14 ยึดกับ hemidesmosome ใน plasma membrane ที่ฐานของ basal cell ของ epidermis</b> ${S.w}</li>
 <li>และสิ่งที่อยู่ใน hemidesmosome: <b>hemidesmosome บรรจุ transmembrane protein กับ binding protein หลายตัว รวมถึง type XVII collagen และ integrin</b> ${S.w}</li>
 <li>ชั้นถัดออกมา: <b>สิ่งที่ยึดกับโครงสร้างเหล่านี้ที่ด้านนอกของ plasma membrane คือ anchoring filament ซึ่งรวม nidogen-1 กับ laminin · เส้นใยเหล่านี้ตรงกับชั้นที่โปร่งอิเล็กตรอนเมื่อดูด้วย electron microscopy เรียกว่า lamina lucida</b> ${S.w}</li>
 <li>และข้อที่สำคัญที่สุดทางคลินิก: <b>lamina lucida ดูเป็นชั้นที่ถูกรบกวนได้ง่ายที่สุดในบรรดาชั้นของ basement membrane</b> ${S.w}</li>
 <li>ชั้นกลาง: <b>protein ของ anchoring filament ยึดกับชั้น type IV collagen ซึ่งเป็น basement membrane collagen ที่จำเพาะและสร้างเป็นร่างแห · เมื่อดูด้วย EM ชั้นนี้ตรงกับ lamina densa ซึ่งเป็นชั้นที่ทึบอิเล็กตรอน</b> ${S.w}</li>
 <li>ชั้นนอกสุด: <b>type VII collagen เป็น basement membrane collagen จำเพาะที่สร้างห่วงยื่นจากชั้น type IV collagen ไปคล้องรอบเส้นใยของ type I กับ type III collagen ที่เป็นโครงสร้างใน dermis จึงผูก basement membrane ไว้กับ dermis · ห่วงเหล่านี้คือ anchoring fibril</b> ${S.w}</li>
 <li>และชั้นที่มันสร้าง: <b>anchoring fibril สร้าง lamina fibroreticularis ซึ่งเป็นชั้นที่มีขอบเขตไม่ชัดเมื่อดูด้วย EM</b> ${S.w}</li></ul>
 <h3>Why this figure is worth memorising</h3>${tbl(["Level of the split","What sits there","The disease that attacks it"],[
 ["ภายใน epidermis เหนือ basal layer","desmosome ระหว่าง keratinocyte","pemphigus vulgaris"],
 ["Hemidesmosome และ lamina lucida","type XVII collagen และ integrin","bullous pemphigoid"],
 ["Lamina densa","type IV collagen","—"],
 ["ใต้ lamina densa","type VII collagen ที่เป็น anchoring fibril","epidermolysis bullosa acquisita และ dystrophic epidermolysis bullosa"]])}
 <ul><li>กฎที่ใช้ตอนดู blister: ยิ่งรอยแยกอยู่<b>ลึก</b>เท่าไร ตุ่มน้ำยิ่ง<b>ตึง</b>และหายโดยทิ้ง scar ได้ · ยิ่งแยก<b>ตื้น</b> ตุ่มยิ่งหย่อน แตกง่าย และหายโดยไม่เป็น scar</li>
 <li>นี่คือเหตุที่ pemphigus ซึ่งแยกใน epidermis ให้ erosion ที่เจ็บและ Nikolsky sign บวก ขณะที่ pemphigoid ซึ่งแยกใต้ epidermis ให้ตุ่มน้ำตึงที่ยังคงรูปอยู่ได้</li></ul>`});

SEC.push({id:"melanocyte",k:"b",t:"Melanocytes and the epidermal-melanin unit",mm:"Pigment",leg:[],
draw:()=>{let b="";const x0=28,x1=612;
 const wv=mwob(23,2.6);
 const yTop=x=>44+wv(x);
 const yDEJ=skDEJ(x0,x1,214,{amp:11,per:150,seed:23,roll:2.6});
 const yBot=x=>yDEJ(x)+92;
 b+=skBand(x0,x1,yTop,yDEJ,"m-spin")+skBand(x0,x1,yDEJ,yBot,"m-derm");
 b+=skCells(x0,x1,yTop,yDEJ,4,41,{nuclei:true});
 b+=skDermis(x0,x1,yDEJ,yBot,9,16);
 /* the melanocyte sits ON the junction, pale, with no desmosomes to anyone */
 const mx=250,my=x=>yDEJ(x)-15;
 b+=`<path class="m-mela" d="${mblob(mx,my(mx),19,14,77,.09,26)}"/>`
  +`<ellipse class="m-nuc2" cx="${mx}" cy="${my(mx).toFixed(1)}" rx="7" ry="5.2"/>`;
 const dend=[[-62,-104],[-24,-130],[20,-126],[62,-96]];
 dend.forEach(d=>{b+=`<path class="m-dend" d="M${mx},${(my(mx)-10).toFixed(1)} q${(d[0]/2).toFixed(0)},${(d[1]*.55).toFixed(0)} ${d[0]},${d[1]}"/>`;});
 const q=rng(5);
 dend.forEach(d=>{for(let t=.3;t<=1;t+=.2){
   const px=mx+d[0]*t*.92,py=my(mx)-10+d[1]*t*.92;
   b+=`<ellipse class="m-msome" cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" rx="3.3" ry="2.1" transform="rotate(${(q()*70-35).toFixed(0)} ${px.toFixed(1)} ${py.toFixed(1)})"/>`;}});
 /* supranuclear caps: drawn over the nucleus of nearby keratinocytes */
 [[192,-74],[246,-96],[300,-72],[160,-44],[330,-48]].forEach(c=>{
   b+=`<path class="m-cap" d="M${c[0]-10},${(yDEJ(c[0])+c[1]).toFixed(1)} q10,-8 20,0"/>`;});
 b+=mlead2(mx,my(mx),x0+4,yBot(x0+4)+26,["Melanocyte","neural crest · ซีด เกาะ basal lamina ด้วย hemidesmosome แต่ไม่เกาะ keratinocyte"],{a:"start"})
  +mlead2(mx+56,my(mx)-96,330,yBot(330)+26,["Dendritic process","ปลายถูก keratinocyte 10 ถึง 30 ตัวกลืนเข้าไป"],{a:"start"})
  +mlead(246,yDEJ(246)-96,330,yBot(330)+52,"Supranuclear cap over the nucleus",{a:"start"});
 return psvg(b,"0 0 640 430")},
notes:()=>`<h3>Where they come from and how many</h3><ul>
 <li>ตำแหน่งและสิ่งที่สร้าง: <b>melanocyte เป็น epidermal cell จำเพาะที่พบในหมู่ basal keratinocyte ของผิวหนังกับ hair follicle และสร้าง pigment สีน้ำตาลดำที่เรียกว่า eumelanin · pheomelanin เป็น pigment ที่คล้ายกันแต่เป็นสีแดงเหลือง</b> ${S.j}</li>
 <li>ที่มา: <b>melanocyte เจริญจาก neural crest cell ที่ย้ายเข้ามาใน basal layer ของ epidermis ในระยะ embryo ซึ่งในที่สุดจะมี melanocyte หนึ่งตัวต่อ keratinocyte ทุกห้าถึงหกตัว คือ 600 ถึง 1200 ตัวต่อตารางมิลลิเมตรใน thin skin</b> ${S.j}</li>
 <li>การเกาะที่ต่างจาก keratinocyte: <b>melanocyte มีตัว cell กลมที่ติดสีซีด เกาะกับ basal lamina ด้วย hemidesmosome แต่ไม่มีการเกาะกับ keratinocyte ข้างเคียง</b> ${S.j}</li>
 <li>และ dendrite: <b>มี cytoplasmic extension ที่ยาวและไม่สม่ำเสมอหลายเส้นจากตัว cell แต่ละตัว แทรกไปในหมู่ cell ของ basal กับ spinous layer และไปสิ้นสุดใน invagination ของ keratinocyte 10 ถึง 30 ตัว</b> ${S.j}</li>
 <li>และสิ่งที่เห็นใน H&E: <b>melanocyte ดูเหมือนมีตัว cell กลมและ cytoplasm ใส แต่จริง ๆ มี dendritic process ที่ละเอียดและแตกแขนงหลายเส้นซึ่งไม่เห็นในการย้อม H&E</b> ${S.w}</li></ul>
 <h3>The synthesis</h3><ul>
 <li>enzyme ที่เริ่มทุกอย่าง: <b>tyrosinase ซึ่งเป็น transmembrane enzyme ใน vesicle ที่มาจาก Golgi เร่งขั้นแรกของการสร้าง melanin</b> ${S.j}</li>
 <li>ลำดับปฏิกิริยา: <b>tyrosine ถูกเปลี่ยนเป็น dihydroxyphenylalanine หรือ DOPA แล้ว polymerise ต่อไปเป็น melanin ซึ่งภายหลังเชื่อมกับ protein เป็น melanoprotein</b> ${S.w}</li>
 <li>และที่เก็บ: <b>melanin pigment เชื่อมกับ matrix ของ structural protein และสะสมใน Golgi vesicle ซึ่งพัฒนาเป็น granule รูปรีที่เรียกว่า melanosome</b> ${S.j}</li>
 <li>รูปที่เห็นใน EM: <b>premelanosome เป็นโครงสร้างกลมหรือทรงกระบอกที่ทึบอิเล็กตรอน มีลายขวางชัดเจนและบางครั้งมีลายตามยาวจาง ๆ</b> ${S.w}</li></ul>
 <h3>The transfer — two motors in two directions</h3><ul>
 <li>ขาออก: <b>melanosome เคลื่อนด้วย kinesin ไปยังปลายของ cytoplasmic extension ของ melanocyte</b> ${S.j}</li>
 <li>ขารับ: <b>keratinocyte ข้างเคียงกลืนปลายของ process เหล่านี้ รับ melanosome เข้าไป แล้วขนส่งมันด้วย dynein เข้าหา nucleus ของตัวเอง</b> ${S.j}</li>
 <li>และสิ่งที่เกิดขึ้นตรงนั้น: <b>melanosome สะสมใน keratinocyte เป็น supranuclear cap ซึ่งก่อน keratinisation จะดูดซับและกระเจิงแสงแดด เพื่อปกป้อง DNA ของ cell ที่ยังมีชีวิตจากผลก่อ mutation ของ UV radiation</b> ${S.j}</li>
 <li>และข้อที่พลิกความเข้าใจ: <b>แม้ melanocyte เป็นผู้สร้าง melanosome แต่ keratinocyte คือคลังของ melanin และมี pigment นี้มากกว่า cell ที่สร้างมันเสียอีก</b> ${S.j}</li>
 <li>นิยามที่ต้องจำ: <b>melanocyte หนึ่งตัวบวกกับ keratinocyte ที่มันส่ง melanosome ให้ รวมกันเป็น epidermal-melanin unit</b> ${S.j}</li>
 <li>และสิ่งที่กำหนดสีผิวจริง ๆ: <b>สีผิวเกิดจากหลายปัจจัย คือการมี carotene ร่วมกับปริมาณและชนิดของ melanin ใน keratinocyte, การได้รับแสงแดดเป็นเวลานานเมื่อไม่นานมานี้ และความหนาแน่นของ microvasculature ใน dermis</b> ${S.j}</li>
 <li>ข้อที่มักเข้าใจผิด: ผิวสีเข้มกับผิวสีอ่อน<b>ไม่ได้</b>ต่างกันที่จำนวน melanocyte แต่ต่างที่ปริมาณ ชนิดและการกระจายของ melanosome ที่ถูกส่งต่อ</li></ul>
 <h3>Vitiligo</h3><ul>
 <li><b>vitiligo เป็นโรคที่พบบ่อย ซึ่งเกิดบริเวณที่สูญเสีย pigment อย่างสมมาตร มักที่มือ นิ้วมือและใบหน้า</b> ${S.w}</li>
 <li>และสิ่งที่ถูกทำลาย: <b>โรคนี้ทำลาย melanocyte ทั้งหมดในผิวหนังบริเวณที่เป็น และผิวหนังกลายเป็นสีขาวจัด โดย keratinocyte ไม่ถูกกระทบ</b> ${S.w}</li>
 <li>กลไกและโรคร่วม: <b>vitiligo เกิดจากการทำลาย melanocyte แบบ autoimmune และสัมพันธ์กับโรค autoimmune อื่น เช่น thyroiditis, pernicious anaemia, type I diabetes mellitus และ Addison disease</b> ${S.w}</li></ul>`});

SEC.push({id:"langerhans",k:"b",t:"Langerhans cells",mm:"The sentinel",leg:[],
notes:()=>`<h3>An antigen-presenting cell inside the epithelium</h3><ul>
 <li>นิยาม: <b>Langerhans cell เป็น intra-epidermal antigen presenting cell ซึ่งในอดีตเรียกว่า histiocyte</b> ${S.w}</li>
 <li>ที่อยู่: <b>พบในทุกชั้นของ epidermis แต่จำง่ายที่สุดใน prickle cell layer · ยังพบใน dermis ส่วนบน โดยเฉพาะรอบ blood vessel เล็ก ๆ</b> ${S.w}</li>
 <li>และสิ่งที่มันทำเมื่อถูกกระตุ้น: <b>เมื่อถูกกระตุ้น มันย้ายไปที่ dermis แล้วผ่าน lymphatic ไปยัง lymph node</b> ${S.w}</li>
 <li>รูปร่าง: <b>เป็น cell ที่ติดสีซีด มี nucleus ที่เป็นพูไม่สม่ำเสมอ และ cytoplasm ที่แทบใส · มี cytoplasmic process ยื่นจากตัว cell แทรกไประหว่าง keratinocyte ของทุกชั้น</b> ${S.w}</li>
 <li>marker ที่ใช้ย้อม: <b>CD1a ซึ่งทำให้เห็นร่างแหของ cytoplasmic process ที่กว้างขวาง</b> ${S.w}</li>
 <li>และอีกตัวที่ใช้แยกจาก melanocyte: <b>langerin · การย้อม immunoperoxidase คู่แสดง melanocyte เป็นสีแดงและ Langerhans cell เป็นสีน้ำตาล โดยเห็น dendritic process ของทั้งสองชนิด</b> ${S.w}</li></ul>
 <h3>The Birbeck granule</h3><ul>
 <li>รูปร่างที่เป็นลายเซ็น: <b>organelle ที่เป็นลักษณะเฉพาะของ Langerhans cell คือ Birbeck granule เป็นโครงสร้างคล้ายแท่งที่มีลายขวางสม่ำเสมอ ซึ่งปลายข้างหนึ่งมักพองออกเป็น vesicle จนดูเหมือนไม้เทนนิส</b> ${S.w}</li>
 <li>ที่มาและหน้าที่: <b>มันเป็นส่วนหนึ่งของระบบ endosome · หน้าที่ที่แน่นอนยังไม่ทราบ</b> ${S.w}</li></ul>
 <h3>Why it matters clinically</h3><ul>
 <li>Langerhans cell คือ cell ที่ทำให้ <b>contact dermatitis</b> เป็นไปได้ คือรับ hapten ที่ผิว แล้วพาไปเสนอที่ lymph node จึงเกิด sensitisation ก่อน แล้วปฏิกิริยาจึงเกิดเมื่อสัมผัสซ้ำ</li>
 <li>และเป็นเหตุที่ <b>imiquimod</b> ซึ่งเป็น TLR7 agonist จึงได้ผลเฉพาะที่ คือมันกระตุ้นระบบ antigen presenting ที่มีอยู่แล้วใน epidermis</li></ul>`});

SEC.push({id:"merkel",k:"b",t:"Merkel cells",mm:"Touch",leg:[],
notes:()=>`<h3>A touch receptor that lives in the epidermis</h3><ul>
 <li>หน้าที่และสิ่งที่บรรจุ: <b>Merkel cell เป็น intra-epidermal touch receptor และบรรจุ vesicle ที่มีเยื่อหุ้มแบบ neuroendocrine หรือ dense core granule ใน cytoplasm โดยเฉพาะใกล้ฐานของมัน</b> ${S.w}</li>
 <li>และสิ่งที่ฐานไปเชื่อม: <b>ที่ฐานนั้นมันสร้าง synaptic junction กับแขนง sensory nerve ที่มี myelin ใน dermis ส่วนบน</b> ${S.w}</li>
 <li>ตำแหน่งและรูปร่าง: <b>อยู่ใน basal layer ของ epidermis เป็น cell กลมที่มี cytoplasm ติดสีซีด</b> ${S.w}</li>
 <li>ข้อจำกัดในการมองหา: <b>ตรวจพบได้ยากใน H&E section ตามปกติ</b> ${S.w}</li>
 <li>marker ที่ใช้: <b>CK20 ซึ่งทำให้เห็น Merkel cell ได้ชัดเจน</b> ${S.w}</li></ul>
 <h3>The three epidermal non-keratinocytes side by side</h3>${tbl(["Cell","Origin","Where in the epidermis","Marker","Signature organelle","Job"],[
 ["Melanocyte","neural crest","stratum basale","melanA","melanosome","สร้างและส่ง melanin ให้ keratinocyte"],
 ["Langerhans cell","bone marrow","ทุกชั้น เด่นที่ prickle cell layer","CD1a และ langerin","Birbeck granule","antigen presentation"],
 ["Merkel cell","เป็นที่ถกเถียง · มีลักษณะ neuroendocrine","stratum basale","CK20","dense core granule","touch receptor"]])}
 <ul><li>ทั้งสามตัว<b>ไม่ได้</b> keratinise และไม่ได้เป็นส่วนของ barrier · มันอาศัยอยู่ในชั้นที่ keratinocyte สร้างขึ้น</li>
 <li>และทั้งสามตัวมี neoplasm ของตัวเอง — melanoma, Langerhans cell histiocytosis และ Merkel cell carcinoma — ซึ่งเป็นเหตุที่ marker ในตารางนี้ถูกใช้จริงในห้อง pathology</li></ul>`});

SEC.push({id:"hair",k:"c",t:"The hair follicle",mm:"Five layers",leg:[],
draw:()=>{let b="";const cx=250,x0=24,x1=470;
 const wv=mwob(31,2.4);
 const ySurf=x=>30+wv(x)*.8, yDEJ=skDEJ(x0,x1,62,{amp:9,per:70,seed:31,roll:2});
 const yBulb=326, yBot=x=>372+wv(x)*.4;
 b+=skBand(x0,x1,ySurf,yDEJ,"m-spin")+skBand(x0,x1,yDEJ,yBot,"m-derm");
 b+=skDermis(x0,x1,yDEJ,yBot,13,26);
 /* the follicle: four nested organic tubes widening into the bulb */
 b+=skTube(cx,ySurf(cx),yBulb,30,51,{bulb:30,cls:"m-foll"});
 b+=skTube(cx,ySurf(cx),yBulb-6,19,52,{bulb:22,cls:"m-irs"});
 b+=skTube(cx,ySurf(cx)-20,yBulb-16,11,53,{bulb:10,cls:"m-cut",rough:.9});
 b+=skTube(cx,ySurf(cx)-20,yBulb-20,7,54,{bulb:7,cls:"m-cx",rough:.7});
 b+=skTube(cx,ySurf(cx)-20,yBulb-24,2.6,55,{bulb:3,cls:"m-med",rough:.5});
 /* glassy membrane hugging the outer wall */
 let gm="";for(let y=ySurf(cx);y<=yBulb-30;y+=6)gm+=(gm?"L":"M")+(cx-33+mwob(51,1.5)(y)).toFixed(1)+","+y.toFixed(1);
 let gm2="";for(let y=ySurf(cx);y<=yBulb-30;y+=6)gm2+=(gm2?"L":"M")+(cx+33+mwob(51,1.5)(y)).toFixed(1)+","+y.toFixed(1);
 b+=`<path class="m-gm" d="${gm}"/><path class="m-gm" d="${gm2}"/>`;
 /* papilla pushed up into the bulb, with its vessel, ringed by germinative cells */
 b+=`<path class="m-pap" d="${mblob(cx,yBulb+28,15,22,67,.09,24)}"/>`
  +`<path class="m-vessel" d="M${cx},${yBulb+48} L${cx},${yBulb+16}"/>`;
 for(let i=0;i<=11;i++){const a=Math.PI*(.06+i*.08),r=25;
  b+=`<ellipse class="m-germ" cx="${(cx-Math.cos(a)*r).toFixed(1)}" cy="${(yBulb+10-Math.sin(a)*r*.78).toFixed(1)}" rx="4.6" ry="3.3" transform="rotate(${(a*57).toFixed(0)} ${(cx-Math.cos(a)*r).toFixed(1)} ${(yBulb+10-Math.sin(a)*r*.78).toFixed(1)})"/>`;}
 [[-15,-6],[1,-12],[15,-5]].forEach((d,i)=>{b+=`<path class="m-mela" d="${mblob(cx+d[0],yBulb+4+d[1],5.2,4,40+i,.1,14)}"/>`;});
 /* sebaceous gland emptying into the follicle, arrector pili below it */
 [[52,128,25,19,61],[42,164,17,13,62]].forEach(g=>{
   const d=mblob(cx+g[0],g[1],g[2],g[3],g[4],.12,24);
   b+=`<path class="m-seb" d="${d}"/>`+mgrainIn("hg"+g[4],d,cx+g[0]-g[2],g[1]-g[3],g[2]*2,g[3]*2,20,g[4],"m-lip",1.6);});
 b+=`<path class="m-duct" d="M${cx+30},140 q-8,-4 -${0},-6"/>`
  +`<path class="m-musc2" d="M${cx-32},186 q-46,18 -64,64"/>`;
 /* labels: right column for the shaft layers, left column for the sheaths */
 b+=mlead(cx,ySurf(cx)-16,x1-150,74,"Hair shaft",{a:"start"})
  +mlead2(cx+7,150,x1-150,106,["Medulla · cortex · cuticle","สามชั้นในที่ keratinise เป็นเส้นผม"],{a:"start"})
  +mlead(cx+52,128,x1-150,160,"Sebaceous gland",{a:"start"})
  +mlead(cx-72,222,x1-150,192,"Arrector pili",{a:"start"})
  +mlead2(cx-20,240,x0+4,yBot(x0)+26,["Internal root sheath","keratinise เบา ๆ ล็อกกับ cuticle แล้วแตกสลาย"],{a:"start"})
  +mlead2(cx-31,276,x0+4,yBot(x0)+62,["External root sheath","ต่อเนื่องกับ epidermis ที่ระดับ sebaceous gland"],{a:"start"})
  +mlead(cx,yBulb+30,x0+250,yBot(x0)+26,"Hair papilla",{a:"start"})
  +mlead(cx-22,yBulb+4,x0+250,yBot(x0)+62,"Germinative cells of the matrix",{a:"start"});
 return psvg(b,"0 0 500 500")},
notes:()=>`<h3>The bulb builds everything</h3><ul>
 <li>โครงสร้างรวม: <b>hair follicle เป็นโครงสร้างรูปท่อที่สร้างจาก peri-follicular connective tissue กับ epithelium จำเพาะ · ที่ฐานมีส่วนที่พองเป็นกระเปาะคือ hair bulb ซึ่งห่อหุ้ม hair papilla ไว้</b> ${S.w}</li>
 <li>สิ่งที่เกิดระหว่างการงอก: <b>ระหว่างที่ผมงอก epithelial cell รอบ hair papilla แบ่งตัวเพื่อสร้างชั้นต่าง ๆ ของ follicle · ใน hair bulb ทุกชั้นเริ่มจากมวล cell ที่แบ่งตัวซึ่งแยกจากกันไม่ได้ เรียกว่า hair matrix</b> ${S.w}</li>
 <li>และการแบ่งชั้น: <b>เมื่อมันโตขึ้น cell ถูกดันขึ้นไปทางผิวหนังจาก hair bulb แล้วเกิดเป็นห้าชั้นของ epithelium · สามชั้นในสุด keratinise เป็น hair shaft หรือเส้นผม ส่วนสองชั้นนอกสร้างเป็นปลอกหุ้มชั้นในกับชั้นนอก</b> ${S.w}</li></ul>
 <h3>The five layers, inside out</h3>${tbl(["Layer","What it becomes","Degree of keratinisation"],[
 ["Medulla","แกนกลางของ hair shaft · ในเส้นผมละเอียดอาจแยกไม่ออก","keratinise"],
 ["Cortex","ส่วนใหญ่ของ hair shaft","keratinise สูง"],
 ["Cuticle","แผ่น keratin ซ้อนเหลื่อมกันที่ผิวของเส้นผม ซึ่งว่ากันว่ากันผมพันกัน","keratinise เป็นชั้นแข็งและบาง"],
 ["Internal root sheath","ล็อกกับ cuticle ที่กำลังสร้าง แล้วแตกและแยกเป็นชิ้น","keratinise เพียงเล็กน้อย"],
 ["External root sheath","ปลอกชั้นนอกที่ต่อเนื่องกับ epidermis ที่ระดับ sebaceous gland","—"]])}
 <ul><li><b>cell ของชั้นในสุดของ follicle keratinise เป็น medulla หรือแกนของ hair shaft · medulla ล้อมด้วย cortex ซึ่งเป็นชั้นกว้างที่ keratinise สูงและเป็นส่วนใหญ่ของ hair shaft · ชั้นที่สาม keratinise เป็น cuticle ที่แข็งและบางบนผิวของเส้นผม ประกอบด้วยแผ่น keratin ซ้อนเหลื่อมกัน</b> ${S.w}</li>
 <li>และสิ่งที่เกิดกับ internal root sheath: <b>cell ของชั้นนี้ keratinise เพียงเล็กน้อยและล็อกกับ cuticle ที่กำลังสร้าง เพื่อรักษาให้เส้นผมที่กำลังโตเป็นหน่วยเดียวกัน · หลัง keratinisation ชั้นนี้แตกและแยกเป็นชิ้น ทิ้งให้ hair shaft อิสระอยู่ใน lumen ของ follicle เกิดเป็นช่องที่ sebum ถูกหลั่งเข้ามารอบเส้นผมที่กำลังเจริญ</b> ${S.w}</li>
 <li>และขอบนอกสุด: <b>มี basement membrane ที่หนาและจำเพาะเรียกว่า glassy membrane กับปลอก perifollicular connective tissue จำเพาะล้อมอยู่</b> ${S.w}</li></ul>
 <h3>The papilla and the matrix</h3><ul>
 <li>สิ่งที่อยู่ใน papilla: <b>hair papilla เป็นแกน connective tissue ที่ยื่นเข้ามา บรรจุ blood vessel เล็ก ๆ และแขนง nerve ทั้งที่มีและไม่มี myelin</b> ${S.w}</li>
 <li>และสิ่งที่ล้อมรอบมัน: <b>ล้อมด้วยชั้น basal ของ germinative cell ที่เรียงตัวเป็นแนวรั้ว · germinative epithelium นี้คือสิ่งที่สร้าง follicle ขึ้นมา</b> ${S.w}</li>
 <li>จังหวะที่เห็นชัด: <b>ในระยะที่งอกจริงหรือ anagen hair bulb จะเด่น มี hair papilla ที่สร้างตัวดี และอยู่ใน subcutis</b> ${S.w}</li>
 <li>และสีผม: <b>ในผู้ที่ผมสีเข้ม melanocyte กระจายอยู่ในหมู่ cell ที่แบ่งตัวใน hair bulb โดย melanin ถูกใส่เข้าไปใน cell ที่จะกลายเป็น hair shaft · melanin รูปสีดำ น้ำตาลและเหลืองถูกสร้างในสัดส่วนต่าง ๆ กันและกำหนดสีผมสุดท้าย</b> ${S.w}</li>
 <li>ข้อที่ต่อยอดทางคลินิก: เพราะ matrix แบ่งตัวเร็วมาก มันจึงเป็นเป้าของ chemotherapy ซึ่งอธิบาย anagen effluvium ได้โดยตรง · และเพราะ melanocyte ของ bulb แยกจากของ epidermis ผมจึงหงอกได้โดยที่สีผิวไม่เปลี่ยน</li></ul>`});

SEC.push({id:"nail",k:"c",t:"The nail",mm:"Plate, bed and matrix",leg:[],
notes:()=>`<h3>A keratinised plate on an epithelium</h3><ul>
 <li>นิยาม: <b>ผิวหนังด้านหลังที่ปลายนิ้วมือและนิ้วเท้าแต่ละนิ้วสร้าง appendage จำเพาะคือ nail ซึ่งประกอบด้วยแผ่น keratin ที่หนาแน่นเรียกว่า nail plate วางอยู่บน stratified squamous epithelium คือ nail bed</b> ${S.w}</li>
 <li>ส่วนที่ซ่อนอยู่: <b>ปลายด้านต้นของเล็บคือ nail root และ nail bed ที่อยู่ใต้มันยื่นลึกเข้าไปใน dermis จนอยู่ชิดกับ distal interphalangeal joint</b> ${S.w}</li>
 <li>และการยึดกับกระดูก: <b>dermis ใต้ nail plate ยึดแน่นกับ periosteum ของ distal phalanx</b> ${S.w}</li></ul>
 <h3>Only the matrix grows</h3><ul>
 <li>กฎข้อเดียวที่ต้องจำ: <b>การงอกของเล็บเกิดจากการแบ่งตัวและเจริญเต็มวัยของ epithelium ที่อยู่ใต้ nail root ซึ่งเรียกว่า nail matrix</b> ${S.w}</li>
 <li>และสิ่งที่ nail bed ไม่ได้ทำ: <b>nail plate เลื่อนไปทางปลายข้าม nail bed ส่วนที่เหลือ ซึ่งไม่ได้มีส่วนร่วมในการงอกของเล็บ</b> ${S.w}</li>
 <li>สิ่งที่ยืนยันว่ามันแบ่งตัว: <b>nail matrix หนากว่า epithelium ของ nail bed ส่วนที่เหลือ และมี epidermal ridge ที่เด่นชัด</b> ${S.w}</li>
 <li>และสิ่งที่มองเห็นจากภายนอก: <b>ที่ผิว ส่วนปลายของ nail matrix ถูกทำเครื่องหมายด้วย lunula รูปเสี้ยวสีขาวที่โคนเล็บ</b> ${S.w}</li></ul>
 <h3>The names around the edge</h3>${tbl(["Term","What it is"],[
 ["Nail plate","แผ่น keratin ที่หนาแน่น"],
 ["Nail bed","stratified squamous epithelium ใต้แผ่นเล็บ ซึ่งไม่ทำให้เล็บงอก"],
 ["Nail matrix","epithelium ใต้ nail root ที่แบ่งตัวและทำให้เล็บงอก"],
 ["Lunula","ส่วนปลายของ matrix ที่เห็นเป็นเสี้ยวสีขาว"],
 ["Nail fold","ผิวหนังที่คลุม nail root"],
 ["Eponychium","ขอบอิสระที่ keratinise สูงของ nail fold"],
 ["Hyponychium","ผิวหนังใต้ปลายอิสระของเล็บ"]])}
 <ul><li><b>ผิวหนังที่คลุม root ของเล็บเรียกว่า nail fold และขอบอิสระที่ keratinise สูงของมันเรียกว่า eponychium · ผิวหนังใต้ปลายอิสระของเล็บเรียกว่า hyponychium</b> ${S.w}</li>
 <li>สองข้อที่ใช้ตอนตรวจ: ความผิดปกติที่เกิดใน<b>matrix</b> ปรากฏเป็นความผิดปกติของตัวแผ่นเล็บ เช่น pitting ใน psoriasis หรือ Beau line หลังเจ็บป่วยหนัก · ส่วนความผิดปกติของ<b>nail bed</b> ปรากฏเป็นสีที่เปลี่ยนใต้แผ่นที่ยังปกติ เช่น splinter haemorrhage</li>
 <li>และเพราะ matrix อยู่ลึกใต้ nail fold การบาดเจ็บหรือการผ่าตัดที่บริเวณนั้นจึงทิ้งความผิดปกติถาวรของเล็บได้ ต่างจากการบาดเจ็บที่ nail bed</li></ul>`});

SEC.push({id:"glands",k:"c",t:"Sebaceous, eccrine and apocrine glands",mm:"Three glands",leg:[],
draw:()=>{let b="";const x0=24,x1=616;
 const wv=mwob(45,3.2);
 const ySurf=x=>30+wv(x)*.8, yDEJ=skDEJ(x0,x1,64,{amp:10,per:92,seed:45,roll:2.4});
 const yBot=x=>330+wv(x)*.5;
 b+=skBand(x0,x1,ySurf,yDEJ,"m-spin")+skBand(x0,x1,yDEJ,yBot,"m-derm");
 b+=skDermis(x0,x1,yDEJ,yBot,17,34);
 /* 1 · sebaceous on a follicle — acini converging on one short duct */
 const a=136;
 b+=skTube(a,ySurf(a),212,10,71,{bulb:12});
 b+=`<path class="m-hair" d="M${a},208 L${a},${(ySurf(a)-22).toFixed(1)}"/>`;
 [[34,122,23,18,81],[28,158,16,12,82],[-28,138,16,12,83]].forEach(g=>{
   const d=mblob(a+g[0],g[1],g[2],g[3],g[4],.12,24);
   b+=`<path class="m-seb" d="${d}"/>`+mgrainIn("gg"+g[4],d,a+g[0]-g[2],g[1]-g[3],g[2]*2,g[3]*2,20,g[4],"m-lip",1.6);});
 b+=`<path class="m-duct" d="M${a+13},128 L${a+10},124"/><path class="m-duct" d="M${a-14},138 L${a-10},134"/>`;
 /* 2 · eccrine — coiled secretory portion, duct spiralling to the surface */
 const e=342;
 b+=`<path class="m-ecc" d="${mloop(e,268,32,19,.36,210,.82)}"/>`;
 let dd=`M${e},236`;for(let t=0;t<=1;t+=.016){const y=236-(236-ySurf(e)-4)*t,x=e+Math.sin(t*22)*8;dd+=`L${x.toFixed(1)},${y.toFixed(1)}`;}
 b+=`<path class="m-duct2" d="${dd}"/>`;
 /* 3 · apocrine — dilated coiled tubules, duct into the follicle above the sebaceous duct */
 const pz=524;
 b+=skTube(pz,ySurf(pz),198,10,73,{bulb:12});
 b+=`<path class="m-hair" d="M${pz},194 L${pz},${(ySurf(pz)-20).toFixed(1)}"/>`;
 for(let i=0;i<4;i++){const cx2=pz-28+i*21,cy2=276+(i%2)*18;
   b+=`<path class="m-apo" d="${mblob(cx2,cy2,16,10,90+i,.1,20)}"/>`
    +`<ellipse class="m-spec" cx="${(cx2-5).toFixed(1)}" cy="${(cy2-3).toFixed(1)}" rx="3.6" ry="2"/>`;}
 b+=`<path class="m-duct" d="M${pz},262 L${pz},200"/>`;
 b+=mlead2(a+34,122,x0+4,yBot(x0)+26,["Sebaceous gland","holocrine · cell ทั้งตัวสลายเป็น sebum ลงรูขุมขน"],{a:"start"})
  +mlead2(e,268,x0+216,yBot(x0)+26,["Eccrine sweat gland","ขดอยู่ลึก ท่อเปิดที่ผิวโดยตรง ไม่ผ่านรูขุมขน"],{a:"start"})
  +mlead2(pz-20,282,x0+430,yBot(x0)+26,["Apocrine gland","lumen กว้าง เปิดเหนือ sebaceous duct"],{a:"start"})
  +mlead(a-28,138,x0+4,yBot(x0)+62,"Acini converge on one short duct",{a:"start"});
 return psvg(b,"0 0 640 440")},
notes:()=>`<h3>Sebaceous — the gland that dies to secrete</h3><ul>
 <li>ตำแหน่ง: <b>ที่ราวกลาง dermis hair follicle แต่ละเส้นถูกล้อมด้วย sebaceous gland ที่ปล่อยสารคัดหลั่งลงบน hair follicle แล้วออกสู่ผิวหนัง · ส่วนตื้นของ follicle เรียกว่า infundibulum</b> ${S.w}</li>
 <li>ที่มาของต่อม: <b>sebaceous gland อยู่ภายในปลอก fibrous ที่ล้อม hair follicle และ glandular epithelium ของมันเป็นการงอกออกมาของ external root sheath</b> ${S.w}</li>
 <li>โครงสร้าง: <b>แต่ละต่อมมีรูปแบบ branched acinar โดย acini มาบรรจบที่ duct สั้นหนึ่งอันที่เปิดเข้า hair follicle ข้าง hair shaft</b> ${S.w}</li>
 <li>สิ่งที่อยู่ใน acinus: <b>แต่ละ acinus ประกอบด้วยมวลของ cell กลมที่อัดแน่นด้วย vacuole ที่เต็มไปด้วย lipid · ระหว่างการเตรียมเนื้อเยื่อ lipid ถูกเอาออกไปเกือบหมด เหลือเป็นช่องใสใน cytoplasm ของ cell เหล่านี้</b> ${S.w}</li>
 <li>และกลไกการหลั่งที่ต้องจำ: <b>เมื่อเข้าใกล้ duct ปริมาณ lipid ของ cell ใน acinus เพิ่มขึ้น แล้ว cell ที่พองนั้นสลายตัว ปล่อยสิ่งที่อยู่ข้างในคือ sebum เข้าสู่ duct · กระบวนการนี้เรียกว่า holocrine secretion</b> ${S.w}</li>
 <li>และการทดแทน: <b>cell ที่เสียไปจาก holocrine secretion ถูกทดแทนด้วย mitosis ใน basal layer ของ acinus</b> ${S.w}</li>
 <li>กล้ามเนื้อที่มาด้วยกัน: <b>arrector pili ยึดกับ follicle ที่ต่ำกว่า sebaceous gland เล็กน้อย</b> ${S.w}</li>
 <li>ข้อที่ใช้ต่อในบท acne: หน่วยที่เกิดโรคคือ <b>pilosebaceous unit</b> ทั้งหน่วย ไม่ใช่ต่อมเดี่ยว ๆ จึงอธิบายว่าทำไม comedo, papule และ nodule จึงเกิดที่ตำแหน่งเดียวกันเสมอ</li></ul>
 <h3>Eccrine — the thermoregulatory gland</h3><ul>
 <li>การกระจาย: <b>eccrine gland พบทั่วทุกที่ในผิวหนัง และพบบ่อยเป็นพิเศษที่ฝ่ามือ ฝ่าเท้า หน้าผากและรักแร้</b> ${S.w}</li>
 <li>ที่มา: <b>มันเกิดเป็นการงอกลงจาก epidermis ระหว่าง trimester ที่สองของชีวิตในครรภ์</b> ${S.w}</li>
 <li>หน้าที่: <b>หน้าที่ของมันคือหลั่งเหงื่อ · การระเหยของเหงื่อเป็นวิธีลดอุณหภูมิร่างกายและเป็นองค์ประกอบสำคัญของระบบควบคุมอุณหภูมิ</b> ${S.w}</li>
 <li>องค์ประกอบของเหงื่อ: <b>นอกจากน้ำ เหงื่อบรรจุ sodium กับ chloride ion ในปริมาณมีนัยสำคัญ, ion อื่นบางชนิด, urea และ metabolite ที่มีน้ำหนักโมเลกุลต่ำบางตัว</b> ${S.w}</li>
 <li>โครงสร้าง: <b>ในทาง histology eccrine gland มีสององค์ประกอบหลัก</b> คือส่วนหลั่งที่ขดอยู่ลึก และ duct ที่พาสารขึ้นไปเปิดที่ผิวโดยตรง ${S.w}</li>
 <li>และข้อที่แยกมันจากอีกสองต่อม: eccrine เปิดที่<b>ผิวหนังโดยตรง</b> ไม่ผ่าน hair follicle · ส่วน sebaceous กับ apocrine เปิดเข้า follicle ทั้งคู่</li></ul>
 <h3>Apocrine — the one with no clear job</h3><ul>
 <li>การกระจาย: <b>apocrine gland จำกัดอยู่ในไม่กี่บริเวณ โดยหลักคือรักแร้กับขาหนีบ</b> ${S.w}</li>
 <li>ตำแหน่งและทางออก: <b>ส่วนหลั่งอยู่ใน reticular dermis ส่วนลึกหรือใน subcutis และระบบ duct พาสารคัดหลั่งไปปล่อยเข้าส่วนบนของ hair follicle เหนือ sebaceous duct</b> ${S.w}</li>
 <li>หน้าที่: <b>สารคัดหลั่งของ apocrine gland ในคนไม่มีหน้าที่ที่กำหนดไว้ แต่ใน mammal อื่นมันรับผิดชอบการสร้างกลิ่น ซึ่งใช้ทำเครื่องหมายอาณาเขตและเป็นสิ่งดึงดูดทางเพศ</b> ${S.w}</li>
 <li>โครงสร้าง: <b>ส่วนหลั่งของต่อมเป็นแบบ coiled tubular ที่มี lumen ขยายกว้าง · secretory cell มักเป็น low cuboidal ที่มี cytoplasm ติดสี eosinophilic</b> ${S.w}</li>
 <li>และข้อที่ชื่อของมันทำให้เข้าใจผิด: <b>ลักษณะที่ apical cytoplasm ของบาง cell ดูเหมือนปูดออกมา ทำให้เคยเชื่อว่าวิธีหลั่งเป็นแบบ apocrine แต่หลักฐานเมื่อไม่นานมานี้ชี้ว่าลักษณะนี้อาจเกิดจาก artifact ของการตรึงเนื้อเยื่อ</b> ${S.w}</li>
 <li>ข้อที่ใช้ทางคลินิก: การกระจายของ apocrine gland คือเหตุที่ <b>hidradenitis suppurativa</b> เกิดที่รักแร้ ขาหนีบและใต้ราวนม และแทบไม่เกิดที่อื่น</li></ul>`});

SEC.push({id:"dermis",k:"d",t:"Papillary and reticular dermis",mm:"The two dermal layers",leg:[],
notes:()=>`<h3>What the dermis is made of</h3><ul>
 <li>องค์ประกอบ: <b>dermis ประกอบด้วยมัดของ collagen fibre กับเส้นใยของ elastic fibre ฝังอยู่ใน ground substance ที่ไม่มี cell ในปริมาณเล็กน้อย ร่วมกับ fibroblast ประปรายซึ่งสังเคราะห์ collagen, elastic fibre และ matrix</b> ${S.w}</li>
 <li>สิ่งที่มันพา: <b>dermis บรรจุ vascular supply และ innervation ของผิวหนัง</b> ${S.w}</li>
 <li>และสองชั้นของมัน: <b>dermis มีสองชั้น คือ papillary dermis ตื้นใต้ epidermis และ reticular dermis ที่ลึกกว่าซึ่งติดกับ subcutis</b> ${S.w}</li></ul>
 <h3>The two layers side by side</h3>${tbl(["Feature","Papillary dermis","Reticular dermis"],[
 ["Position","ใต้ epidermis โดยตรง","ลึกกว่า ติดกับ subcutis"],
 ["Thickness","แคบ","หนากว่ามากโดยทั่วไป"],
 ["Collagen and elastic fibres","ละเอียดมาก สานไขว้กัน","มัดและเส้นใยหนากว่ามาก"],
 ["Vessels","arteriole, capillary loop และ venule","blood vessel และ nerve"],
 ["Sensory structures","Meissner corpuscle และแขนง nerve ละเอียด","skin appendage ทั้งหมด"],
 ["Immune cells","—","lymphocyte, mast cell และ macrophage ที่พบประปราย"]])}
 <ul><li><b>papillary dermis หลวมและบรรจุ collagen กับ elastic fibre ที่ละเอียดมากและสานไขว้กัน ซึ่งติดสีแดงและดำตามลำดับในการย้อม EVG · มันบรรจุ arteriole, capillary loop และ venule รวมทั้ง lymphatic และแขนง nerve ละเอียดจาก sensory nerve ending เช่น Meissner corpuscle</b> ${S.w}</li>
 <li>และชั้นลึก: <b>ใต้ papillary dermis ที่แคบคือ reticular dermis ซึ่งโดยทั่วไปเป็นชั้นที่หนากว่ามาก · รอยต่ออาจมีขอบเขตไม่ชัด</b> ${S.w}</li>
 <li>สิ่งที่อยู่ใน reticular dermis: <b>มัด collagen กับ elastic fibre หนากว่าใน papillary dermis มาก · reticular dermis ยังบรรจุ blood vessel, nerve และ skin appendage</b> ${S.w}</li>
 <li>และ cell ภูมิคุ้มกัน: <b>lymphocyte, mast cell และ macrophage มีอยู่แต่พบประปรายใน dermis ปกติ ทว่าเพิ่มจำนวนขึ้นในโรคผิวหนังหลายโรค</b> ${S.w}</li>
 <li>ความหนาที่ต่างกันตามตำแหน่ง: <b>reticular dermis หนาต่างกันมากในแต่ละตำแหน่ง คือหนาที่สุดที่หลังและบางที่สุดที่เปลือกตา</b> ${S.w}</li>
 <li>ข้อนี้ใช้จริงสองทาง: มันกำหนดความแรงของ <b>topical corticosteroid</b> ที่เลือกใช้ตามตำแหน่ง และกำหนดว่ารอยโรคที่ลึกถึง reticular dermis จะหายโดยทิ้ง scar เสมอ</li></ul>
 <h3>Subcutis</h3><ul>
 <li>สามหน้าที่ที่ต้องจำ: <b>subcutis ทำหน้าที่กันกระแทก เป็นฉนวนความร้อน และเป็นที่เก็บไขมัน</b> ${S.w}</li>
 <li>และโครงสร้าง: <b>เป็นชั้น adipose tissue ที่มักถูกแบ่งเป็นช่องด้วย fibrous septa ทอดลงจาก dermis ไปถึง fascia</b> ${S.w}</li>
 <li>การแบ่งเป็นช่องนี้คือเหตุที่ panniculitis จึงถูกจำแนกทาง pathology เป็นชนิด <b>septal</b> กับ <b>lobular</b> ซึ่งแยก erythema nodosum ออกจากกลุ่มอื่นได้</li></ul>`});

SEC.push({id:"circulation",k:"d",t:"The skin circulation",mm:"Two plexuses",leg:[],
draw:()=>{let b="";const x0=28,x1=612;
 const wv=mwob(29,3);
 const ySurf=x=>28+wv(x)*.8, yDEJ=skDEJ(x0,x1,70,{amp:12,per:88,seed:29,roll:2.6});
 const yPap=x=>112+wv(x), ySub=x=>268+wv(x)*.7, yBot=x=>322+wv(x)*.5;
 b+=skBand(x0,x1,ySurf,yDEJ,"m-spin")+skBand(x0,x1,yDEJ,yPap,"m-papd")
  +skBand(x0,x1,yPap,ySub,"m-derm")+skBand(x0,x1,ySub,yBot,"m-subq");
 b+=skDermis(x0,x1,yPap,ySub,31,26);
 /* subpapillary plexus with a capillary loop into every papilla */
 let sp="";for(let x=x0+10;x<=x1-10;x+=6)sp+=(sp?"L":"M")+x+","+(yPap(x)).toFixed(1);
 b+=`<path class="m-plex" d="${sp}"/>`;
 for(let i=0;i<13;i++){const x=x0+30+i*44,yt=yDEJ(x)-4;
   b+=`<path class="m-cap3" d="M${x-5},${yPap(x).toFixed(1)} C${x-6},${yt.toFixed(1)} ${x+6},${yt.toFixed(1)} ${x+5},${yPap(x).toFixed(1)}"/>`;}
 /* cutaneous plexus at the dermis-subcutis junction, fed from below */
 let cp="";for(let x=x0+10;x<=x1-10;x+=6)cp+=(cp?"L":"M")+x+","+(ySub(x)).toFixed(1);
 b+=`<path class="m-plex" d="${cp}"/>`;
 [120,310,500].forEach(x=>{b+=`<path class="m-art" d="M${x},${yBot(x).toFixed(1)} L${x},${ySub(x).toFixed(1)}"/>`;});
 [84,206,330,452,566].forEach(x=>{b+=`<path class="m-conn" d="M${x},${ySub(x).toFixed(1)} L${x},${yPap(x).toFixed(1)}"/>`;});
 /* a follicle and a sweat gland hanging off the deep plexus */
 b+=skTube(258,ySurf(258),232,9,61,{bulb:12});
 b+=`<path class="m-ecc" d="${mloop(410,246,22,19,.32,170,.8)}"/>`;
 /* glomus body — the arteriovenous shunt */
 b+=`<path class="m-glom" d="${mblob(556,172,24,13,91,.1,22)}"/>`
  +`<path class="m-shunt" d="M530,174 L534,172"/><path class="m-shunt" d="M578,172 L584,174"/>`;
 b+=mlead2(200,yPap(200),x0+2,yBot(x0)+26,["Subpapillary plexus","ที่รอยต่อ papillary กับ reticular dermis · ส่ง capillary loop เข้าทุก papilla"],{a:"start"})
  +mlead2(350,ySub(350),x0+2,yBot(x0)+62,["Cutaneous plexus","ที่รอยต่อ subcutis กับ dermis · เลี้ยง follicle, ต่อมและไขมัน"],{a:"start"})
  +mlead(556,172,x0+400,yBot(x0)+26,"Glomus body · arteriovenous shunt",{a:"start"});
 return psvg(b,"0 0 640 440")},
notes:()=>`<h3>Three jobs that pull against each other</h3><ul>
 <li>ข้อตั้งต้น: <b>การไหลเวียนของผิวหนังต้องรองรับความต้องการด้านหน้าที่หลายอย่างที่บางครั้งขัดกันเอง คือการเลี้ยงผิวหนังกับ appendage, การเพิ่ม blood flow เพื่อให้ระบายความร้อนได้ในสภาพอากาศร้อน และการลด blood flow เพื่อลดการสูญเสียความร้อนในสภาพอากาศเย็น ขณะที่ยังคงรักษาการไหลเพื่อการเลี้ยงให้เพียงพอ</b> ${S.w}</li>
 <li>ข้อนี้คือเหตุที่ผิวหนังต้องมี<b>สองระบบ</b> คือ capillary ที่เลี้ยงเนื้อเยื่อ และ shunt ที่เปิดปิดได้เพื่อระบายความร้อนโดยไม่กระทบการเลี้ยง</li></ul>
 <h3>Two arterial plexuses</h3><ul>
 <li>จุดเริ่ม: <b>artery ที่เลี้ยงผิวหนังอยู่ลึกใน subcutis ซึ่งแตกแขนงขึ้นไปสร้าง plexus ของ vessel ที่เชื่อมต่อกันสองชั้น</b> ${S.w}</li>
 <li>plexus ลึก: <b>plexus ที่ลึกกว่าอยู่ที่รอยต่อของ subcutis กับ dermis เรียกว่า cutaneous plexus</b> ${S.w}</li>
 <li>plexus ตื้น: <b>plexus ที่ตื้นกว่าอยู่ที่รอยต่อระหว่าง papillary กับ reticular dermis เรียกว่า subpapillary หรือ superficial plexus</b> ${S.w}</li>
 <li>สิ่งที่แต่ละชั้นเลี้ยง: <b>subpapillary plexus เลี้ยงด้านบนของ dermis และส่ง capillary loop เข้าไปใน dermal papilla ทุกอัน</b> ${S.w}</li>
 <li>และ<b>cutaneous plexus ที่ลึกเลี้ยงเนื้อเยื่อไขมันของ subcutis, ด้านลึกของ dermis และร่างแห capillary ที่ห่อหุ้ม hair follicle, sebaceous gland ที่ลึกและ sweat gland</b> ${S.w}</li>
 <li>ฝั่งขากลับ: <b>การระบาย venous ของผิวหนังจัดเป็น plexus ที่สอดคล้องกับการเลี้ยงของ artery โดยกว้าง · ผิวหนังมีการระบาย lymphatic ที่อุดมสมบูรณ์ ซึ่งสร้างเป็น plexus ที่สอดคล้องกันเช่นกัน</b> ${S.w}</li>
 <li>ข้อที่ใช้ตีความรอยโรค: รอยโรคที่เป็น <b>perivascular infiltrate แบบ superficial</b> อยู่รอบ subpapillary plexus ส่วนแบบ <b>superficial and deep</b> กินถึง cutaneous plexus ด้วย ซึ่งเป็นคำที่พยาธิแพทย์ใช้รายงานจริง</li></ul>`});

SEC.push({id:"function",k:"d",t:"What the skin actually does",mm:"Function",leg:[],
notes:()=>`<h3>Barrier</h3><ul>
 <li>สองสิ่งที่ประกอบกันเป็น barrier: ชั้น<b>keratin</b>จาก keratinisation และชั้น<b>lipid</b>จาก lamellar granule · <b>keratinisation ร่วมกับการสร้างชั้นที่อุดมด้วย lipid มีผลปิดผนึกที่สำคัญยิ่ง คือสร้าง barrier ที่กันการแทรกผ่านของสารแปลกปลอมส่วนใหญ่</b> ${S.j}</li>
 <li>และด้านที่กันน้ำออก: <b>สารที่ lamellar granule ปล่อยออกมาเป็นส่วนสำคัญของ barrier ของผิวหนังที่กันการสูญเสียน้ำ</b> ${S.j}</li>
 <li>ข้อที่ตามมาโดยตรง: ถ้า barrier เสีย ทั้งสองทิศทางเสียพร้อมกัน คือ<b>น้ำออกมาก</b>และ<b>สารกับ antigen เข้าได้ง่าย</b> ซึ่งเป็นแกนของ atopic dermatitis และเป็นเหตุผลที่ emollient เป็นการรักษาพื้นฐาน ไม่ใช่แค่การบรรเทา</li>
 <li>และข้อที่กำหนดการดูดซึมยา: การดูดซึมขึ้นกับความหนาของ stratum corneum ที่ตำแหน่งนั้น ซึ่งเป็นเหตุที่ยาทาตัวเดียวกันให้ผลและผลข้างเคียงต่างกันมากระหว่างฝ่ามือกับเปลือกตา</li></ul>
 <h3>Protection against ultraviolet light</h3><ul>
 <li>กลไก: <b>melanosome ที่สะสมใน keratinocyte เป็น supranuclear cap ดูดซับและกระเจิงแสงแดด เพื่อปกป้อง DNA ของ cell ที่ยังมีชีวิตจากผลก่อ mutation ของ UV radiation</b> ${S.j}</li>
 <li>และตำแหน่งของมันคือคำอธิบาย: cap อยู่<b>เหนือ nucleus</b> ด้านที่หันเข้าหาแสง ไม่ใช่กระจายทั่ว cytoplasm</li></ul>
 <h3>Thermoregulation</h3><ul>
 <li>ทางที่หนึ่งคือเหงื่อ: <b>การระเหยของเหงื่อเป็นวิธีลดอุณหภูมิร่างกายและเป็นองค์ประกอบสำคัญของระบบควบคุมอุณหภูมิ</b> ${S.w}</li>
 <li>ทางที่สองคือ blood flow: <b>การไหลเวียนของผิวหนังต้องเพิ่ม blood flow เพื่อให้ระบายความร้อนได้ในสภาพอากาศร้อน และลด blood flow เพื่อลดการสูญเสียความร้อนในสภาพอากาศเย็น</b> ${S.w}</li>
 <li>ทางที่สามคือฉนวน: <b>subcutis ทำหน้าที่เป็นฉนวนความร้อน</b> ${S.w}</li>
 <li>และข้อที่ทำให้ eccrine gland สำคัญกว่าที่คิด: เหงื่อ<b>ที่ระเหย</b>เท่านั้นที่ระบายความร้อน เหงื่อที่ไหลหยดลงไปไม่ช่วย ซึ่งอธิบายว่าทำไมความชื้นสูงจึงทำให้ร่างกายระบายความร้อนไม่ได้</li></ul>
 <h3>Sensation</h3>${tbl(["Receptor","Where it sits","What it reports"],[
 ["Merkel cell","stratum basale ของ epidermis","สัมผัสและแรงกดที่คงอยู่"],
 ["Meissner corpuscle","dermal papilla ใน papillary dermis","สัมผัสเบาและการเคลื่อนที่"],
 ["Free nerve endings","papillary dermis และ epidermis","ความเจ็บ อุณหภูมิและคัน"],
 ["Hair papilla nerves","hair papilla ที่ฐานของ follicle","การขยับของเส้นผม"]])}
 <ul><li><b>Merkel cell สร้าง synaptic junction กับแขนง sensory nerve ที่มี myelin ใน dermis ส่วนบน</b> ${S.w}</li>
 <li><b>papillary dermis บรรจุ lymphatic และแขนง nerve ละเอียดจาก sensory nerve ending เช่น Meissner corpuscle</b> ${S.w}</li>
 <li>และ<b>hair papilla บรรจุ blood vessel เล็ก ๆ และแขนง nerve ทั้งที่มีและไม่มี myelin</b> ${S.w}</li></ul>
 <h3>Immune surveillance</h3><ul>
 <li>cell ที่เฝ้าระวัง: <b>Langerhans cell ทำหน้าที่ antigen presenting cell และชักนำ immune response ต่อ antigen ใหม่</b> ${S.w}</li>
 <li>และเส้นทางของมัน: <b>เมื่อถูกกระตุ้น มันย้ายไปที่ dermis แล้วผ่าน lymphatic ไปยัง lymph node</b> ${S.w}</li>
 <li>และกองหนุนใน dermis: <b>lymphocyte, mast cell และ macrophage มีอยู่ประปรายใน dermis ปกติ แต่เพิ่มจำนวนขึ้นในโรคผิวหนังหลายโรค</b> ${S.w}</li>
 <li>mast cell ที่อยู่รอบ vessel ของ dermis คือ cell ที่ทำให้ <b>urticaria</b> เกิดขึ้นได้ในเวลาไม่กี่นาที เพราะ histamine ที่มันปล่อยออกมาออกฤทธิ์ที่ venule ของ subpapillary plexus โดยตรง</li></ul>`});

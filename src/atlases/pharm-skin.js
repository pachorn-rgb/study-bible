/* ================= Skin pharmacology ================= */
function skinMap(){let b="";
 b+=`<rect class="p-lum" fill="url(#gLum)" x="10" y="10" width="740" height="26" rx="8"/>`+T(24,28,"Stratum corneum",{a:"start",c:"s"});
 for(let i=0;i<12;i++)b+=`<rect class="p-epi" fill="url(#gEpi)" x="${10+i*61.6}" y="40" width="58" height="34" rx="8"/>`;
 b+=T(24,62,"Epidermis (keratinocytes)",{a:"start",c:"s"})+`<rect class="p-cellm" fill="url(#gCell)" x="10" y="80" width="740" height="200" rx="14"/>`+T(24,268,"Dermis",{a:"start",c:"s m"});
 b+=`<path class="p-tube" fill="url(#gTube)" d="M210,40 L210,190 C210,214 250,214 250,190 L250,40 Z"/>`+`<ellipse class="p-imm" cx="286" cy="168" rx="30" ry="22" fill="url(#gGr)"/>`+T(286,172,"sebum",{c:"s"})+T(230,232,"follicle",{c:"s m"})+T(230,120,"C. acnes",{c:"s"});
 b+=glow(230,120,"cacnes",14)+glow(286,168,"seb",22)+glow(420,58,"kera",18)+glow(470,170,"dc",28)+glow(620,170,"th17",28);
 b+=cellC(470,170,28,"gTh2","DC","TLR7")+cellC(620,170,28,"gEos","Th17","IL-17 · IL-23")+arr("M498,170 L590,170")+T(544,160,"IL-23",{c:"s"});
 b+=pill(420,100,"Retinoids · Calcipotriene","ag","kera")+pill(110,128,"BPO · Clindamycin","mod","cacnes")+pill(330,232,"Isotretinoin","ag","seb");
 b+=pill(480,250,"Topical corticosteroids","st","tcs")+pill(470,122,"Imiquimod","ag","dc")+pill(640,116,"IL-17 · IL-23 · IL-12/23 mAb","mab","th17")+pill(620,232,"Apremilast (PDE4)","inh","th17b");
 if(on("tcs"))b+=`<rect class="hring" x="14" y="84" width="732" height="192" rx="12"/>`;
 return psvg(b,"0 0 760 290")}
const SM=MAPOF(skinMap);
const MT=[["all","Show all drugs"]];

Object.assign(GN,{a:"Dermatologic drugs",b:"Biologics for psoriasis"});

/* ---------- a · dermatologic drugs ---------- */
SEC.push({id:"skinmap",k:"a",t:"Skin drug target map",mm:"Skin drug map",drugs:"",act:[],tools:MT,leg:["ag","mod","st","mab","inh"],draw:SM(["kera","cacnes","seb","tcs","dc","th17","th17b"]),
notes:()=>`<h3>ยาผิวหนังทำงานตรงไหน</h3>${tbl(["เป้าหมาย","ยา"],[["Keratinocyte differentiation","retinoids, calcipotriene (vitamin D)"],["Follicle: C. acnes","benzoyl peroxide, clindamycin, erythromycin"],["Sebaceous gland","isotretinoin, (spironolactone, OCP)"],["Inflammation ทั่วไป","topical corticosteroids, calcineurin inhibitors"],["Dendritic cell TLR7","imiquimod"],["Th17 / IL-23","IL-17, IL-23 mAb · apremilast (PDE4)"]])}${S.k}
 <h3>หลักการให้ยาทางผิวหนัง</h3><ul><li>การดูดซึมขึ้นกับความหนาของ stratum corneum และตำแหน่ง: หน้า, ตา, ขาหนีบ, อวัยวะเพศ ดูดซึมมาก · ฝ่ามือฝ่าเท้าน้อย ${S.k}</li><li>Occlusion และ ointment เพิ่มการดูดซึม · เด็กมี surface area/น้ำหนักสูง → systemic effect ง่าย ${S.k}</li></ul>`});

SEC.push({id:"tcs",k:"a",t:"Topical corticosteroids",mm:"Topical corticosteroids",drugs:"clobetasol · betamethasone · triamcinolone · hydrocortisone",act:["st"],tools:MT,leg:["st"],draw:SM(["tcs"]),
notes:()=>`<h3>ความแรง</h3>${tbl(["Class","ตัวอย่าง","ใช้ที่"],[["I super-high","clobetasol propionate","plaque หนา ฝ่ามือฝ่าเท้า ระยะสั้น"],["II–III high","betamethasone dipropionate, fluocinonide","ลำตัว แขนขา"],["IV–V medium","triamcinolone acetonide","ลำตัว"],["VI–VII low","hydrocortisone, desonide","หน้า ข้อพับ เด็ก"]])}${S.k}
 <h3>ADR</h3><ul><li>Local: <b>skin atrophy</b>, striae, telangiectasia, perioral dermatitis, acneiform, hypopigmentation ${S.k}</li><li>Systemic: HPA axis suppression (ใช้มาก, occlusion, เด็ก) · glaucoma/cataract ถ้าใช้รอบตา ${S.k}</li></ul>
 <div class="pearl">ใช้ตัวอ่อนที่สุดที่ได้ผล · เลี่ยงตัวแรงที่หน้าและข้อพับ ${S.k}</div>`});

SEC.push({id:"acne",k:"a",t:"Acne drugs",mm:"Acne drugs",drugs:"tretinoin · adapalene · benzoyl peroxide · clindamycin · isotretinoin",act:["ag","mod"],tools:MT,leg:["ag","mod"],draw:SM(["kera","cacnes","seb"]),
notes:()=>`${tbl(["ยา","กลไก","ADR"],[["Tretinoin, adapalene, tazarotene (topical retinoids)","ปรับ differentiation ของ keratinocyte → comedolytic","ระคายเคือง แพ้แดด · tazarotene ห้ามในครรภ์"],["Benzoyl peroxide","ฆ่า C. acnes (oxidizing) · ไม่ดื้อยา","ระคายเคือง ผ้า/ผมซีด"],["Clindamycin, erythromycin (topical)","antibacterial","ดื้อยา → ใช้คู่ BPO"],["Doxycycline, minocycline (oral)","antibacterial + anti-inflammatory","photosensitivity, ฟันเปลี่ยนสี"],["Isotretinoin (oral)","ลดขนาดและการสร้าง sebum มาก","<b>teratogen</b> (iPLEDGE, ต้องคุมกำเนิด 2 วิธี), ผิว/ปากแห้ง, TG และ LFT ↑"]])}${S.k}
 <ul><li>Isotretinoin สำหรับ acne รุนแรงแบบ nodulocystic ที่ดื้อยาอื่น ${S.k}</li><li>ผู้หญิง: OCP หรือ spironolactone ลด androgen ${S.k}</li></ul>`});

SEC.push({id:"psotop",k:"a",t:"Psoriasis: topical & systemic",mm:"Psoriasis non-biologics",drugs:"calcipotriene · methotrexate · acitretin · cyclosporine · apremilast",act:["ag","inh"],tools:MT,leg:["ag","inh"],draw:SM(["kera","th17b","tcs"]),
notes:()=>`<h3>Topical</h3><ul><li>Corticosteroid · <b>calcipotriene</b> (vitamin D analog ยับยั้ง keratinocyte proliferation; ระวัง hypercalcemia ถ้าใช้มาก) · tazarotene · coal tar, anthralin ${S.k}</li></ul>
 <h3>Phototherapy & systemic</h3><ul><li>NB-UVB, PUVA ${S.k}</li><li><b>Methotrexate</b> · <b>cyclosporine</b> (nephrotoxic, HTN) · <b>acitretin</b> (retinoid; teratogen นาน หลังหยุดต้องคุมกำเนิด 3 ปี) ${S.k}</li><li><b>Apremilast</b>: oral PDE4 inhibitor → cAMP ↑ → cytokine ↓ · ท้องเสีย น้ำหนักลด depression ${S.k}</li></ul>
 <div class="pearl">หลีกเลี่ยง systemic steroid ใน psoriasis: หยุดแล้ว flare รุนแรง (pustular) ${S.x}</div>`});

SEC.push({id:"imiq",k:"a",t:"Imiquimod & actinic keratosis drugs",mm:"Imiquimod · AK",drugs:"imiquimod · 5-fluorouracil · podofilox",act:["ag","inh"],tools:MT,leg:["ag"],draw:SM(["dc"]),
notes:()=>`<h3>Imiquimod</h3><ul><li><b>TLR7 agonist</b> → IFN-α, TNF, IL-12 → ภูมิคุ้มกันเฉพาะที่ ${S.k}</li><li>ใช้: <b>genital/perianal warts</b>, actinic keratosis, <b>superficial BCC</b> ${S.k}</li><li>ADR: ผิวอักเสบ แดง ลอก ณ ที่ทา ${S.k}</li></ul>
 <h3>อื่น ๆ</h3><ul><li><b>Topical 5-FU</b>: actinic keratosis, superficial BCC (ยับยั้ง thymidylate synthase) ${S.k}</li><li>Podofilox: warts (antimitotic) · ห้ามในครรภ์ ${S.k}</li></ul>`});

/* ---------- b · biologics ---------- */
SEC.push({id:"psobio",k:"b",t:"Psoriasis biologics",mm:"Psoriasis biologics",drugs:"ustekinumab · secukinumab · ixekizumab · guselkumab · risankizumab",act:["mab"],tools:MT,leg:["mab"],draw:SM(["th17"]),
notes:()=>`<h3>แกน IL-23 → Th17 → IL-17</h3><ul><li>IL-23 จาก dendritic cell ทำให้ Th17 สร้าง IL-17 → keratinocyte แบ่งตัวมาก ${S.k}</li></ul>
 ${tbl(["เป้าหมาย","ยา","ระวัง"],[["IL-12/23 (p40)","ustekinumab","infection, TB"],["IL-23 (p19)","guselkumab, tildrakizumab, risankizumab","infection"],["IL-17A","secukinumab, ixekizumab","<b>candidiasis</b>, IBD แย่ลง"],["IL-17 receptor","brodalumab","suicidality"],["TNF-α","etanercept, adalimumab, infliximab","ดูหัวข้อ TNF"]])}${S.k}
 <ul><li>ตรวจ TB ก่อนเริ่มทุกตัว ${S.k}</li></ul>`});

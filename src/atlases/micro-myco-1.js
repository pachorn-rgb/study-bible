//@include _micro-helpers.js
Object.assign(S,{mu:'<b class="sbb murray">Mu</b>'});
Object.assign(GN,{a:"The fungal cell",b:"Pathogenesis",c:"Laboratory diagnosis",d:"Antifungal agents"});

/* ===================================================================
 Fungal classification, pathogenesis, laboratory diagnosis and
 antifungal agents — Murray ch 57, 58, 60 and 61.
 =================================================================== */

SEC.push({id:"myco-kingdom",k:"a",t:"Two features define Kingdom Fungi",mm:"Kingdom Fungi",leg:[],
draw:()=>tbl(["Phylum","Sexual spore","Share of medical importance"],[
 ["Ascomycota","ascospore ที่สร้างในถุงเรียกว่า ascus","มีเกือบ 50% ของ fungus ที่ถูกตั้งชื่อทั้งหมด และคิดเป็นราว 80% ของ fungus ที่สำคัญทางการแพทย์"],
 ["Basidiomycota","basidiospore","—"],
 ["Glomeromycota ซึ่งคือ Mucormycetes","—","—"],
 ["Microspora ซึ่งคือ Microsporidia","—","—"]]),
notes:()=>`<h3>What makes a fungus a fungus</h3><ul>
 <li><b>fungus ถูกจัดอยู่ในอาณาจักรของตัวเองเรียกว่า Kingdom Fungi</b> ${S.mu}</li>
 <li>และสองข้อที่แยกมันจาก eukaryote อื่น: <b>wallcell แข็งที่ประกอบจาก chitin กับ glucan และ membranecell ที่ใช้ ergosterol แทน cholesterol เป็น sterol หลัก</b> ${S.mu}</li>
 <li>นั่นคือเหตุที่ drug ทั้งหมดในบทนี้มีเป้าอยู่สองที่ — wall และ membrane ${S.mu}</li>
 <li>หน้าที่ในธรรมชาติ: <b>fungus เป็นกลุ่มสิ่งมีชีวิตที่พบทั่วไปและหลากหลาย ซึ่งจุดประสงค์หลักคือย่อยสลายสารอินทรีย์</b> ${S.mu}</li>
 <li>รูปแบบการอยู่: <b>fungus ทุกตัวดำรงชีวิตแบบ heterotroph ในฐานะ saprobe คือสิ่งมีชีวิตที่อยู่บนสิ่งที่ตายหรือเน่า, symbiont, commensal หรือ parasite</b> ${S.mu}</li>
 <li>growth: <b>เทียบกับ bacteria แล้ว fungus โตช้า โดยเวลาที่ cell เพิ่มเป็นสองเท่าวัดเป็นชั่วโมง ไม่ใช่นาที</b> ${S.mu}</li>
 <li>การหายใจ: <b>fungus ส่วนใหญ่หายใจแบบ aerobic แต่บางตัวเป็น facultative anaerobe ที่หมักได้ และบางตัวเป็น anaerobe โดยเคร่งครัด</b> ${S.mu}</li>
 <li>สิ่งที่มันสร้าง: <b>metabolite ขั้นต้นเช่น citric acid, ethanol และ glycerol และ metabolite ขั้นที่สองเช่น penicillin, ergot alkaloid และ aflatoxin</b> ${S.mu}</li></ul>
 <h3>How many actually cause disease</h3><ul>
 <li><b>จาก fungus ที่ประมาณว่ามีหลายแสนชนิด มีน้อยกว่า 500 ชนิดที่ทราบว่าก่อโรคในคน แม้จำนวนนี้ดูจะเพิ่มขึ้น</b> ${S.mu}</li>
 <li>และเหตุที่เพิ่ม: <b>fungus กลายเป็นสาเหตุสำคัญของโรคในคนในสองทศวรรษที่ผ่านมา โดยเฉพาะในผู้ที่ immunocompromised หรือนอนโรงพ drug บาลด้วยโรคพื้นฐานที่รุนแรง</b> ${S.mu}</li>
 <li>กลุ่ม patient ที่เพิ่มขึ้นเรื่อย ๆ: <b>ผู้รับการปลูกถ่าย, ผู้ที่มี acquired immunodeficiency syndrome, patient มะเร็งที่ได้ chemotherapy และผู้ที่นอนโรงพ drug บาลด้วยโรคพื้นฐานรุนแรงอื่นและได้รับหัตถการรุกล้ำ</b> ${S.mu}</li>
 <li>และข้อสรุปที่ Murray เขียนไว้ตรง ๆ: <b>พูดสั้น ๆ คือไม่มี fungus ตัวใดที่ไม่ก่อโรค</b> ${S.mu}</li></ul>
 <h3>Taxonomy, old and new</h3><ul>
 <li><b>taxonomy แบบคลาสสิกของ fungus พึ่งพารูปร่างและวิธีสร้าง spore อย่างมาก</b> ${S.mu}</li>
 <li>แต่<b>ลักษณะระดับโครงสร้างละเอียดและลักษณะทางชีวเคมีกับอณูถูกนำมาใช้มากขึ้น ซึ่งมักทำให้ชื่อเดิมถูกเปลี่ยน</b> ${S.mu}</li>
 <li>และนิ drug มที่ใช้ปัจจุบัน: <b>species คือกลุ่มสิ่งมีชีวิตที่สอดคล้องกันในลำดับสายพันธุ์ของ gene หลายตัว ไม่ใช่กลุ่มที่มีรูปร่างเหมือนกันหรือผสมพันธุ์กันได้</b> ${S.mu}</li></ul>`});

SEC.push({id:"yeast-mold",k:"a",t:"Yeast, mold and the forms in between",mm:"Yeast · Mold",leg:[],
draw:()=>tbl(["","Yeast","Mold"],[
 ["Definition","cell ที่สืบพันธุ์ด้วย budding หรือ fission โดย cell แม่บีบส่วนของตัวเองออกเป็น cell ลูก","สิ่งมีชีวิตหลาย cell ที่ประกอบจากท่อคล้ายเส้นด้ายเรียกว่า hyphae"],
 ["Growth","มักเป็น cell เดียว","hyphae ยืดที่ปลายด้วยกระบวนการ apical extension แล้วรวมกันเป็นแผ่นเรียกว่า mycelium"],
 ["Colony on agar","กลม เป็นแป้งเปียกหรือเป็นเมือก","มักถูกอธิบายว่าเป็นเส้นใย เป็นขนหรือเป็นปุยขนสัตว์"]]),
notes:()=>`<h3>The shapes to recognise</h3><ul>
 <li><b>การแบ่งกลุ่มที่ง่ายที่สุดโดยอาศัยรูปร่าง รวม fungus เป็นสองพวกคือ yeast และ mold</b> ${S.mu}</li>
 <li><b>cell ลูกของ yeast อาจยืดออกเป็น pseudohyphae ที่มีรูปคล้ายไส้กรอก</b> ${S.mu}</li>
 <li>hyphae มีสองแบบ: <b>coenocytic คือกลวงและมีหลาย nucleus หรือ septate คือถูกแบ่งด้วย wall ขวาง</b> ${S.mu}</li>
 <li>สอง hyphae ที่แยกตามตำแหน่ง: <b>vegetative hyphae ที่โตบนหรือใต้ surfaceculture medium และ aerial hyphae ที่ยื่นเหนือ surface อาหาร</b> ${S.mu}</li>
 <li>และ<b>aerial hyphae อาจสร้างโครงสร้างพิเศษคือ conidia ซึ่งเป็นหน่วยสืบพันธุ์แบบไม่อาศัยเพศ</b> ${S.mu}</li>
 <li>สองวิธีที่ conidia ถูกสร้าง: <b>แบบ blastic ซึ่งคือ budding หรือแบบ thallic ซึ่ง hyphae แตกเป็น cell เดี่ยวหรือ arthroconidia</b> ${S.mu}</li>
 <li>หน้าที่ของ conidia: <b>มันลอยไปในอากาศได้ง่ายและทำหน้าที่กระจาย fungus</b> ${S.mu}</li>
 <li>และ<b>ขนาด รูปร่างและลักษณะการพัฒนาบางอย่างของ conidia ถูกใช้ระบุ fungus ถึงระดับ genus และ species</b> ${S.mu}</li>
 <li>คำที่ต้องจำ: <b>fungus ที่สำคัญทางการแพทย์หลายตัวเรียกว่า dimorphic เพราะมันอยู่ได้ทั้งในรูป yeast และรูป mold</b> ${S.mu}</li></ul>`});

SEC.push({id:"myco-spores",k:"a",t:"Teleomorph, anamorph and why one fungus had two names",mm:"Spores",leg:[],
notes:()=>`<h3>Sexual and asexual</h3><ul>
 <li><b>fungus สืบพันธุ์ด้วยการสร้าง spore ซึ่งอาจเป็นแบบอาศัยเพศที่มี meiosis โดยนำหน้าด้วยการรวม protoplasm และ nucleus ของสองคู่ผสมที่เข้ากันได้ หรือแบบไม่อาศัยเพศที่มีแต่ mitosis</b> ${S.mu}</li>
 <li>และ<b>fungus ใน Ascomycota, Basidiomycota, Glomeromycota และ Microspora สร้าง spore ทั้งสองแบบ</b> ${S.mu}</li>
 <li>สองชื่อของรูป: <b>รูปที่สร้าง spore แบบอาศัยเพศเรียกว่า teleomorph และรูปที่สร้าง spore แบบไม่อาศัยเพศเรียกว่า anamorph</b> ${S.mu}</li>
 <li>และสิ่งที่ทำให้สับสน: <b>teleomorph กับ anamorph ของ fungus ตัวเดียวกันมีชื่อต่างกัน เช่น Ajellomyces capsulatum ซึ่งเป็น teleomorph และ Histoplasma capsulatum ซึ่งเป็น anamorph</b> ${S.mu}</li>
 <li>สิ่งที่แก้ปัญหานี้: <b>กฎการตั้งชื่อทาง mycology ถูกแก้ให้ fungus หนึ่งตัวมีชื่อเดียว จึงไม่ต้องตั้งชื่อต่างกันสำหรับรูปร่างต่างกันของ fungus เดียวกันอีก</b> ${S.mu}</li>
 <li>และกฎที่ใช้ตอนนี้: <b>เรียก fungus ด้วยชื่อของรูปแบบไม่อาศัยเพศได้ ถ้านั่นเป็นรูปที่มักได้จาก cultureorganism</b> ${S.mu}</li>
 <li>ตัวอย่างที่ให้: <b>Histoplasma capsulatum เป็น anamorph ของ ascomycete คือ Ajellomyces capsulatum · anamorph เป็นระยะที่พบใน cultureorganism บ่อยที่สุด และระยะอาศัยเพศเกิดเฉพาะในเงื่อนไขพิเศษ ดังนั้น organism ที่แยกได้ทางคลินิกจึงรู้จักในชื่อ Histoplasma capsulatum</b> ${S.mu}</li></ul>
 <h3>Two kinds of asexual spore</h3><ul>
 <li><b>sporangiospore คือ spore แบบไม่อาศัยเพศที่สร้างในโครงสร้างที่ห่อหุ้มคือ sporangia และเป็นลักษณะของ genus ใน Mucorales เช่น Rhizopus และ Mucor</b> ${S.mu}</li>
 <li>และ<b>conidia คือ spore แบบไม่อาศัยเพศที่อยู่เปลือยบนโครงสร้างพิเศษ อย่างที่เห็นใน Aspergillus, Penicillium และ dermatophyte</b> ${S.mu}</li></ul>`});

SEC.push({id:"myco-primary",k:"b",t:"Primary pathogens versus opportunists",mm:"Pathogenesis",leg:[],
draw:()=>tbl(["Group","Organisms"],[
 ["Primary pathogen","ascomycete สี่ตัวที่เป็น endemic dimorphic pathogen — Blastomyces dermatitidis, Coccidioides immitis และ Coccidioides posadasii, Histoplasma capsulatum และ Paracoccidioides brasiliensis"],
 ["Opportunistic pathogen","Candida, Cryptococcus neoformans และ Aspergillus"]]),
notes:()=>`<h3>What a primary pathogen can do</h3><ul>
 <li>สิ่งที่ยังรู้น้อย: <b>แม้จะรู้มากเรื่องพื้นฐานระดับอณูและพันธุกรรมของพ drug ธิกำเนิดของ bacteria กับ virus แต่ความเข้าใจพ drug ธิกำเนิดของ infection fungus ยังจำกัด</b> ${S.mu}</li>
 <li><b>มี fungus ไม่มากที่รุนแรงพอจะถูกนับเป็น primary pathogen</b> ${S.mu}</li>
 <li>นิ drug ม: <b>primary pathogen เริ่ม infection ใน host ปกติที่ดูเหมือนมี immunity ปกติได้</b> ${S.mu}</li>
 <li>สี่สิ่งที่มันทำได้: <b>ตั้งรังใน host, หาที่อยู่ระดับจุลภาคที่มีสารอาหารพอ, หลบหรือพลิกกลไกป้องกันปกติของ host แล้วเพิ่มจำนวนในที่นั้น</b> ${S.mu}</li>
 <li>และสิ่งที่เกิดขึ้นเมื่อสูดเข้าไปมาก: <b>เมื่อคนสูด conidia ของ fungus สี่ตัวนี้เข้าไปจำนวนมาก แม้ผู้นั้นแข็งแรงและมี immunity ปกติ infection กับการตั้งรัง การรุกล้ำ tissue และการแพร่ทั้งระบบก็มักเกิดขึ้น</b> ${S.mu}</li>
 <li>แต่<b>เหมือน primary pathogen ส่วนใหญ่ มันก็เป็น opportunistic pathogen ได้ด้วย เพราะรูปที่รุนแรงกว่าของแต่ละโรคพบมากที่สุดในผู้ที่ immunity ทั้งแบบ innate หรือแบบ acquired บกพร่อง</b> ${S.mu}</li></ul>
 <h3>Thermal dimorphism is the trick</h3><ul>
 <li><b>primary systemic fungal pathogen ทุกตัวเป็นตัวก่อ infection ทางเดินหายใจ และไม่มีตัวใดเป็น obligate parasite</b> ${S.mu}</li>
 <li>สองระยะของมัน: <b>ระยะ saprobe ที่มี septate hyphae เป็นเส้นใย มักพบในดินหรือพืชที่เน่า และสร้าง cell ที่ก่อ infection ซึ่งลอยในอากาศ</b> ${S.mu}</li>
 <li>และ<b>ระยะ parasite ของแต่ละตัวปรับให้โตที่ 37 °C และสืบพันธุ์แบบไม่อาศัยเพศในที่อยู่ทางเลือกคือ respiratory mucosa ของ host</b> ${S.mu}</li>
 <li>ข้อสรุป: <b>ความสามารถอยู่ในรูปที่ต่างกันคือ dimorphism เป็นหนึ่งใน virulence factor ที่ให้ fungus เหล่านี้รับมือกับสภาพที่เป็นศัตรูใน host</b> ${S.mu}</li>
 <li>สามสิ่งที่จำเป็นต่อการอยู่รอด: <b>ความสามารถของ organism ที่สูดเข้าไปในการไปถึง alveoli, การเปลี่ยนเป็นระยะทางเลือกคือ yeast หรือ spherule ที่เพิ่มจำนวนได้ที่ 37 °C และการตั้งรังที่ respiratory mucosa</b> ${S.mu}</li>
 <li>ตัวอย่างที่ชัดที่สุด: <b>หลังสูด conidia หรือชิ้นส่วน hyphae ของ Blastomyces dermatitidis organism ระยะ saprobe สัมผัสและเกาะชั้น epithelium ของ alveolus แล้วเปลี่ยนเป็นระยะ yeast ที่เป็น parasite ในกระบวนการที่เรียกว่า thermal dimorphism</b> ${S.mu}</li>
 <li>และเหตุที่การเปลี่ยนรูปนั้นช่วยมัน: <b>การเปลี่ยนจาก conidia ขนาด 2 ถึง 10 μm เป็นรูป yeast ที่ใหญ่กว่าคือ 8 ถึง 30 μm ให้ข้อได้เปรียบในการอยู่รอด — conidia เล็กพอที่ neutrophil ของคนจะกลืนและฆ่าได้ ส่วน cell yeast ต้านการถูกกลืนของ neutrophil และ mononuclear cell ในระยะต้นของการตอบสนองที่มี inflammation ได้</b> ${S.mu}</li>
 <li>และกรณีของ Blastomyces: <b>blastomycosis ต่างจาก endemic mycosis อื่นตรงที่มีอัตราการเกิดโรคทางคลินิกสูง เทียบกับรูปที่อ่อนหรือไม่มีอาการในผู้ติด organism ระหว่างการระบาด</b> ${S.mu}</li></ul>
 <h3>What the opportunists need</h3><ul>
 <li><b>คนที่แข็งแรงและมี immunity ปกติมีความต้านทานแบบ innate ต่อ infection fungus สูง แม้จะสัมผัสรูปที่ก่อ infection ของ fungus หลายตัวอยู่ตลอด ทั้งที่เป็นส่วนของ commensal flora ปกติและที่อยู่ในสิ่งแวดล้อม</b> ${S.mu}</li>
 <li>เงื่อนไขที่ opportunist ต้องรอ: <b>มันก่อ infection เมื่อมีการขัดขวางของกำแพงป้องกันที่ skin และ mucous membrane หรือเมื่อความบกพร่องของระบบ immunity ของ host ให้มันเจาะ ตั้งรังและเพิ่มจำนวนใน host ได้</b> ${S.mu}</li>
 <li>แต่<b>แม้กับ opportunist เหล่านี้ ก็มีปัจจัยที่เป็นของตัว organism เอง ไม่ใช่ของ host ที่มีส่วนในความสามารถก่อโรค</b> ${S.mu}</li></ul>`});

SEC.push({id:"mycotoxin",k:"b",t:"Mycotoxicosis is not an infection",mm:"Mycotoxin",leg:[],
notes:()=>`<h3>Poisoning, not invasion</h3><ul>
 <li>นอกจากบทบาทเป็น opportunistic pathogen <b>fungus ที่เป็นเส้นใยสร้าง toxin ที่ถูกเชื่อมกับความเจ็บป่วยและกลุ่มอาการหลายอย่างในคนและในสัตว์ได้</b> ${S.mu}</li>
 <li>นิ drug ม: <b>mycotoxin เป็น metabolite ขั้นที่สองของ fungus ที่ก่อโรคซึ่งเรียกรวมว่า mycotoxicosis หลังการกิน การสูดดม หรือการสัมผัส toxin โดยตรง</b> ${S.mu}</li>
 <li>ช่วงของความรุนแรง: <b>mycotoxicosis แสดงออกได้ทั้งแบบเฉียบพลันและเรื้อรัง ตั้งแต่เสียชีวิตอย่างรวดเร็วถึงการเกิดเนื้องอก</b> ${S.mu}</li>
 <li>การเทียบที่ Murray ใช้: <b>ในแง่นี้ mycotoxicosis คล้ายพ drug ธิสภาพที่เกิดจากสาร toxicity อื่นเช่น pesticide หรือสารตกค้างที่เป็นโลหะหนัก</b> ${S.mu}</li>
 <li>ตัวกำหนดความรุนแรง: <b>ชนิดของ mycotoxin, ปริมาณและระยะเวลาที่สัมผัส, ทางที่สัมผัส และอายุ เพศกับสุขภาพของผู้ที่สัมผัส</b> ${S.mu}</li>
 <li>และสิ่งที่เสริมกัน: <b>ภาวะทุพโภชนาการ, การใช้สุราในทางที่ผิด, สถานะ infection และการสัมผัส toxin อื่น อาจทำงานร่วมกันจนเพิ่มผลและความรุนแรงของการเป็น toxicity จาก mycotoxin</b> ${S.mu}</li></ul>`});

SEC.push({id:"myco-stain",k:"c",t:"Choosing the stain",mm:"Stains",leg:[],
draw:()=>tbl(["Stain","Use and what to remember"],[
 ["Calcofluor white","ตรวจ fungus ทุกตัวรวมถึง Pneumocystis jirovecii · เร็วคือ 1 ถึง 2 นาที · ตรวจ chitin ใน wallcell ด้วย fluorescence สว่าง · ใช้ร่วมกับ potassium hydroxide · ต้องมีกล้อง fluorescence ที่มี filter เหมาะสม"],
 ["Fluorescent monoclonal antibody","ตรวจ specimen ทางเดินหายใจหา Pneumocystis jirovecii · ไวและจำ culture ต่อ cyst แต่ไม่ stain รูป trophic ที่อยู่นอก cyst"],
 ["Giemsa","bone marrow, peripheral blood smear, touch preparation ของ tissue และ specimen ทางเดินหายใจ · ตรวจ Histoplasma capsulatum ที่อยู่ใน cell และทั้งรูป intracystic กับ trophic ของ Pneumocystis · ไม่ stainwall cyst"],
 ["Gram","stain yeast และ hyphae ส่วนใหญ่ · fungus ส่วนใหญ่ติดสีแบบ gram-positive แต่บางตัวเช่น Cryptococcus neoformans เห็นเป็นจุดกระหรือดูเป็น gram-negative"],
 ["Hematoxylin and eosin","stain ทาง histology ทั่วไป · ดีที่สุดในการแสดงการตอบสนองของ host ใน tissue ที่ติด organism · stain fungus ส่วนใหญ่แต่ถ้ามี organism น้อยอาจแยกจากพื้นหลัง drug ก · มีประโยชน์ในการแสดงเม็ดสีธรรมชาติใน dematiaceous fungus"],
 ["Gomori methenamine silver","สีที่ดีที่สุดในการตรวจ fungus ทุกตัว · stain hyphae และรูป yeast เป็นสีดำบนพื้นเขียว"],
 ["Mucicarmine","stain mucin · มีประโยชน์ในการแสดงสาร capsule ของ Cryptococcus neoformans · อาจ stainwallcell ของ Blastomyces dermatitidis และ Rhinosporidium seeberi ด้วย"],
 ["Periodic acid-Schiff","stain ทั้ง yeast และ hyphae ใน tissue · สิ่งแปลกปลอมที่ติดสีอาจดูคล้าย cell yeast"]]),
notes:()=>`<h3>What histology adds</h3><ul>
 <li><b>hematoxylin and eosin, Gomori methenamine silver และ periodic acid-Schiff ทำในห้องปฏิบัติการ cytology หรือ histopathology และใช้ตรวจ fungus ใน cytologic preparation, fine-needle aspirate, tissue, สารน้ำของร่างกายและ exudate</b> ${S.mu}</li>
 <li>สิ่งที่สีเหล่านี้ตรวจได้: <b>Blastomyces dermatitidis, Histoplasma capsulatum, Coccidioides, Candida, Cryptococcus neoformans และ hyphae ของ Mucormycetes, Aspergillus กับ mold อื่น</b> ${S.mu}</li>
 <li>และข้อเตือน: <b>เห็น fungus ด้วย hematoxylin and eosin ได้ แต่ถ้ามี organism จำนวนน้อยอาจพลาด</b> ${S.mu}</li>
 <li>สองสีที่จำ culture ต่อ fungus กว่า: <b>Gomori methenamine silver และ periodic acid-Schiff ซึ่งมีประโยชน์ในการตรวจ organism จำนวนน้อยและในการแสดงลักษณะรูปร่างของ fungus อย่างชัดเจน</b> ${S.mu}</li>
 <li>และประโยชน์ที่ histology เท่านั้นให้ได้: <b>การตรวจ tissue ที่ตรึงแล้วให้โอกาสตัดสินว่า fungus รุกล้ำ tissue หรือเพียงอยู่ที่ surface ซึ่งช่วยแยก infection ออกจากการตั้งรัง</b> ${S.mu}</li></ul>`});

SEC.push({id:"myco-culture",k:"c",t:"Culture and identification",mm:"Culture",leg:[],
notes:()=>`<h3>Two media, never one</h3><ul>
 <li><b>วิธีที่ไวที่สุดในการวินิจฉัย infection fungus มักถือว่าเป็นการแยก organism ด้วย culture และ culture ยังจำเป็นในกรณีส่วนใหญ่เพื่อระบุ agent</b> ${S.mu}</li>
 <li>สิ่งที่การแยก organism ขึ้นอยู่กับ: <b>การได้ specimen ทางคลินิกที่เพียงพอ แล้วใช้วิธี culture ที่รับประกันการได้ organism ซึ่งมักมีอยู่น้อยและโตช้า</b> ${S.mu}</li>
 <li>กฎที่ยอมรับกันทั่วไป: <b>ไม่มี culture medium เดียวที่พอจะแยก fungus ที่สำคัญทางการแพทย์ได้ทุกตัว จึงควรใช้อาหารอย่างน้อยสองชนิดคือแบบ selective และแบบ nonselective</b> ${S.mu}</li>
 <li>สิ่งที่อาหารแบบ nonselective ให้: <b>growth ของ yeast และ mold ที่โตเร็ว รวมถึง fungus ที่โตช้าและเลี้ยง drug ก</b> ${S.mu}</li>
 <li>และ<b>fungus โตได้ในอาหารส่วนใหญ่ที่ใช้เลี้ยง bacteria แต่โตช้า จึงแนะนำอาหารที่เสริมคุณค่ากว่าเช่น brain heart infusion agar หรือ Sabouraud dextrose กับ brain heart infusion agar</b> ${S.mu}</li>
 <li>organism ที่เลี้ยง drug ก: <b>dimorphic fungus ที่เลี้ยง drug กเช่น Histoplasma capsulatum และ Blastomyces dermatitidis มักต้องใช้อาหารที่มี blood เช่น brain heart infusion ที่มี sheep blood 5% ถึง 10%</b> ${S.mu}</li></ul>
 <h3>The cycloheximide trap</h3><ul>
 <li><b>cycloheximide มักถูกเติมในอาหารนี้เพื่อยับยั้ง yeast และ mold ที่โตเร็วซึ่งอาจปนเปื้อน specimen</b> ${S.mu}</li>
 <li>แต่<b>แม้ cycloheximide ไม่กระทบ endemic dimorphic pathogen มันยับยั้ง growth ของ opportunistic pathogen หลายตัวเช่น Candida และ Aspergillus ซึ่งอาจเป็น agent ของ infection นั้นเอง</b> ${S.mu}</li>
 <li>ดังนั้น<b>ควรคู่อาหารที่มี cycloheximide กับอาหารที่ไม่มีเสมอ</b> ${S.mu}</li>
 <li>เมื่อสงสัยการปนเปื้อนด้วย bacteria: <b>culture ลงอาหาร selective เช่น Sabouraud dextrose กับ brain heart infusion หรือ brain heart infusion ที่เสริม drug ปฏิชีวนะ ซึ่งมักใช้ penicillin ร่วมกับ streptomycin</b> ${S.mu}</li>
 <li>และอาหารจำ culture ตัวหนึ่ง: <b>Malassezia furfur ซึ่งก่อ infection ที่ surface skin และ infection ของ vascular catheter ต้องใช้อาหารที่มี olive oil หรือแหล่ง long-chain fatty acid อื่น</b> ${S.mu}</li></ul>
 <h3>Conditions and time</h3><ul>
 <li><b>fungus ส่วนใหญ่โตได้ดีที่สุดที่ 25 °C ถึง 30 °C แม้ Candida ส่วนใหญ่แยกได้จาก blood culture ที่บ่มที่ 35 °C ถึง 37 °C</b> ${S.mu}</li>
 <li>และ<b>จาน culture ควรถูกปิดด้วยเทปที่ยอมให้ก๊าซผ่านเพื่อกันการแห้ง</b> ${S.mu}</li>
 <li>เวลา: <b>specimen ที่ส่ง culture fungus มักบ่ม 2 สัปดาห์ แต่ blood culture ส่วนใหญ่ขึ้นภายใน 5 ถึง 7 วัน</b> ${S.mu}</li>
 <li>และข้อสุดท้ายที่สำคัญทางคลินิก: <b>การตัดสินความสำคัญทางคลินิกของ fungus ที่แยกได้ต้องทำร่วมกับแพทย์ผู้รับผิดชอบในบริบทของ patient รายนั้น</b> ${S.mu}</li></ul>
 <h3>Fungemia</h3><ul>
 <li><b>การตรวจ fungemia เป็นมาตรการสำคัญในการวินิจฉัย infection fungus แบบรุกล้ำ</b> ${S.mu}</li>
 <li>และ<b>แม้ blood culture อาจปนเปื้อนด้วย fungus ได้ แต่โดยส่วนใหญ่ blood culture ที่ขึ้น fungus มีความสำคัญ</b> ${S.mu}</li>
 <li>ข้อจำกัด: <b>blood culture มักเป็นลบแม้มีโรคที่แพร่กระจายแล้ว โดยเฉพาะเมื่อ organism ที่ก่อโรคเป็น mold</b> ${S.mu}</li>
 <li>และสิ่งที่ช่วย: <b>เครื่อง blood culture ที่ติดตามต่อเนื่องและสูตรอาหารที่ดีขึ้นซึ่งคำนึงถึงความต้องการของ fungus ด้วย · นอกจากระบบที่ใช้ broth วิธี lysis-centrifugation ที่ใช้ agar ให้วิธีที่ยืดหยุ่นและไวในการตรวจ fungemia จาก yeast, mold และ dimorphic pathogen</b> ${S.mu}</li></ul>`});

SEC.push({id:"myco-id",k:"c",t:"From colony to species name",mm:"Identification",leg:[],
notes:()=>`<h3>Why the name matters</h3><ul>
 <li><b>การระบุ agent จำ culture ของโรค fungus อาจมีผลโดยตรงต่อการพ drug กรณ์โรคและการพิจารณา treatment</b> ${S.mu}</li>
 <li>และ<b>ชัดขึ้นเรื่อย ๆ ว่าวิธี treat เดียวเช่นการใช้ amphotericin B ไม่เพียงพอสำหรับ infection fungus หลายอย่าง</b> ${S.mu}</li>
 <li>ประโยชน์อื่น: <b>การรู้ genus กับ species ของ organism ให้เข้าถึงทะเบียน fungus และวรรณกรรมซึ่งประสบการณ์ของผู้อื่นเป็นแนวทางเรื่องการดำเนินโรคและการตอบสนองต่อ treatment โดยเฉพาะใน opportunistic mycosis ที่พบไม่บ่อย</b> ${S.mu}</li></ul>
 <h3>The order of steps</h3><ul>
 <li><b>ขั้นแรกของการระบุ organism ที่แยกได้คือการแยก fungus ที่คล้าย yeast ออกจาก mold</b> ${S.mu}</li>
 <li>สิ่งที่ตาเปล่าบอกได้: <b>fungus ที่คล้าย yeast สร้าง colony ที่เป็นแป้งเปียกและทึบ ส่วน mold สร้าง colony ใหญ่ที่เป็นเส้นใยซึ่งต่างกันใน surface สัมผัส สีและรูปทรง</b> ${S.mu}</li>
 <li>แล้ว<b>การตรวจด้วยกล้องจุลทรรศน์แยกได้ละเอียดขึ้น และมักเพียงพอต่อการระบุ fungus หลายตัว</b> ${S.mu}</li>
 <li>และ<b>yeast มักต้องการการทดสอบทางชีวเคมีและสรีรวิท drug เพิ่ม ส่วนทั้ง yeast และ mold อาจระบุได้ดีขึ้นด้วยการจำแนกทาง immunology, อณู และ proteomic</b> ${S.mu}</li></ul>
 <h3>The chromogenic shortcut</h3><ul>
 <li><b>มีอาหารที่ถูกคิดสูตรให้ระบุ yeast เบื้องต้นจากลักษณะ colony</b> ${S.mu}</li>
 <li>กลไก: <b>การเติม substrate หรือ chromogen บางตัวในอาหารให้ตรวจฤทธิ์ enzyme จำ culture ที่เป็นลักษณะของ yeast บาง species ได้โดยตรง</b> ${S.mu}</li>
 <li>และ<b>CHROMagar Candida เป็นอาหารแบบนั้น ซึ่งใช้แยก organism และระบุเบื้องต้นของ Candida albicans, Candida tropicalis และ Candida krusei ได้พร้อมกัน</b> ${S.mu}</li>
 <li>ข้อดี: <b>CHROMagar เป็น selective ต่อ fungus และย่นเวลาถึงการระบุเบื้องต้น และให้ตรวจ yeast หลาย species ใน specimen เดียวได้ง่ายขึ้นจากสีของ colony ที่ต่างกัน</b> ${S.mu}</li>
 <li>และ<b>CHROMagar อาจคู่กับ rapid trehalose test เพื่อระบุ Candida glabrata และแสดงว่ามีประโยชน์ในการระบุและการดู sensitivity ต่อ fluconazole ของ Candida ได้เร็วจาก blood culture ที่เป็นบวกโดยตรง</b> ${S.mu}</li></ul>
 <h3>The two rapid methods</h3><ul>
 <li><b>วิธีเร็วที่ใหม่กว่าสำหรับระบุ Candida และ yeast อื่นคือ peptide nucleic acid fluorescence in situ hybridization และ matrix-assisted laser desorption ionization time of flight mass spectrometry</b> ${S.mu}</li>
 <li>หลักการของตัวแรก: <b>probe ที่ติดฉลาก fluorescein ตรวจ Candida albicans, Candida tropicalis หรือ Candida glabrata เป็น species เดี่ยว หรือตรวจเป็นกลุ่ม species โดยมุ่งที่ลำดับ rRNA ที่จำ culture ต่อ species</b> ${S.mu}</li>
 <li>ตัวอย่างชุดตรวจ: <b>Candida albicans กับ Candida parapsilosis เรืองสีเขียวและ Candida glabrata กับ Candida krusei เรืองสีแดง</b> ${S.mu}</li>
 <li>วิธีทำและเวลา: <b>เติม probe ลง smear ที่ทำจากขวด blood culture โดยตรงและ hybridize 90 นาที · การปรับ probe กับน้ำ drug ทำให้ได้การตรวจรุ่นที่สองซึ่งย่นเวลาเป็น 30 นาที</b> ${S.mu}</li>
 <li>สมรรถนะ: <b>sensitivity 99%, ความจำ culture 100%, positive predictive value 100% และ negative predictive value 99.3%</b> ${S.mu}</li>
 <li>และ<b>วิธีนี้ประหยัดเวลา 24 ถึง 48 ชั่วโมงเทียบกับวิธีเดิม จึงให้แจ้งแพทย์ชื่อของ yeast ไปพร้อมผล blood culture ที่เป็นบวก</b> ${S.mu}</li>
 <li>หลักการของตัวที่สอง: <b>matrix-assisted laser desorption ionization time of flight mass spectrometry ใช้รูปแบบของมวล peptide กับ protein ที่จำ culture ต่อ species เพื่อระบุจุลชีพ</b> ${S.mu}</li>
 <li>ขั้นตอน: <b>สกัด protein จาก cell fungus, หยด specimen บน grid แล้วคลุมด้วย matrix · spectrum ถูกสร้างเร็วคือราว 10 นาทีต่อ specimen แล้วถูกเทียบกับฐานข้อมูลอ้างอิง</b> ${S.mu}</li>
 <li>และ<b>ข้อจำกัดคือฐานข้อมูลยังไม่แข็งแรงสำหรับ yeast ที่พบไม่บ่อย และสมรรถนะค่อนข้างแย่ในการระบุ mold นอกจาก Aspergillus</b> ${S.mu}</li></ul>`});

SEC.push({id:"af-classes",k:"d",t:"Every antifungal drug by its target",mm:"Antifungal classes",leg:[],
draw:()=>tbl(["Class","Agents","Route","Mechanism"],[
 ["Allylamines","naftifine · terbinafine","naftifine ทา · terbinafine กินและทา","ยับยั้ง squalene epoxidase"],
 ["Antimetabolite","flucytosine","กิน","ยับยั้งการสร้าง DNA และ RNA"],
 ["Imidazoles","ketoconazole, bifonazole, clotrimazole, econazole, miconazole, oxiconazole, sulconazole, terconazole, tioconazole","กินและทา","ยับยั้ง lanosterol 14-α-demethylase ซึ่งเป็น enzyme ที่อาศัย cytochrome P450"],
 ["Triazoles","fluconazole · itraconazole · voriconazole · posaconazole · isavuconazole","กิน และบางตัวให้ทางหลอด blood","เหมือน imidazole แต่จับเป้าได้จำ culture กว่า"],
 ["Echinocandins","caspofungin · anidulafungin · micafungin","ทางหลอด blood","ยับยั้งการสร้าง glucan ใน wallcell"],
 ["Polyenes","amphotericin B และสูตรที่เป็น lipid · nystatin","amphotericin B ทางหลอด blood และทา · nystatin กินเป็น drug น้ำแขวนตะกอนและทา","จับ ergosterol จึงทำลาย membrane ด้วย oxidative damage โดยตรง"],
 ["Other","griseofulvin กิน · amorolfine, butenafine, ciclopirox olamine, haloprogin, tolnaftate และ undecylenate ทา","—","หลายกลไก"]]),
notes:()=>`<h3>Three words to get right</h3><ul>
 <li><b>antifungal spectrum คือช่วงฤทธิ์ของ drug ต่อ fungus — drug ที่มี spectrum กว้างยับยั้ง fungus หลายชนิดทั้ง yeast และ mold ส่วน drug ที่แคบมีฤทธิ์ต่อ fungus จำนวนจำกัด</b> ${S.mu}</li>
 <li><b>fungistatic activity คือระดับฤทธิ์ที่ยับยั้ง growth · วัดใน vitro โดยทดสอบ concentration มาตรฐานของ organism กับ drug ที่เจือจางเป็นลำดับ และ concentration ต่ำสุดที่ยับยั้ง growth เรียกว่า minimum inhibitory concentration</b> ${S.mu}</li>
 <li>และ<b>fungicidal activity คือความสามารถฆ่า organism · concentration ต่ำสุดที่ฆ่า 99.9% ของประชากรที่ทดสอบเรียกว่า minimum fungicidal concentration</b> ${S.mu}</li>
 <li>เหตุที่ใช้ drug ร่วมกัน: <b>เพื่อเพิ่มประสิทธิผลใน treatmentinfection ที่ดื้อ, เพื่อข drug ย spectrum ของ treatment แบบ empiric, เพื่อกันการเกิด organism ดื้อ drug และเพื่อให้เกิดผลฆ่า organism แบบเสริมกัน</b> ${S.mu}</li>
 <li>และ<b>antifungal antagonism คือการใช้ drug ร่วมกันที่ฤทธิ์ของตัวหนึ่งไปขัดฤทธิ์ของอีกตัว</b> ${S.mu}</li>
 <li>กลไกดื้อ drug ที่ต้องรู้: <b>efflux pump คือกลุ่มของตัวขนส่ง drug ที่สูบ drug ต้าน fungus ออกจาก cell จึงลดปริมาณ drug ใน cell ที่จะจับเป้าได้</b> ${S.mu}</li></ul>
 <h3>Fungistatic or fungicidal</h3><ul>
 <li><b>การยับยั้งการสร้าง ergosterol ทำให้ cell หยุดโตหรือ cell ตาย ขึ้นกับ organism และ azole ตัวนั้น</b> ${S.mu}</li>
 <li>โดยทั่วไป: <b>azole มีฤทธิ์ fungistatic ต่อ fungus ที่คล้าย yeast เช่น Candida และ Cryptococcus neoformans</b> ${S.mu}</li>
 <li>แต่<b>itraconazole, voriconazole, posaconazole และ isavuconazole ดูจะเป็น fungicidal ต่อ Aspergillus</b> ${S.mu}</li>
 <li>และ<b>echinocandin มีฤทธิ์ fungicidal ต่อ Candida</b> ${S.mu}</li></ul>`});

SEC.push({id:"af-azoles",k:"d",t:"The azoles, drug by drug",mm:"Azoles",leg:[],
notes:()=>`<h3>Ketoconazole, the one that got left behind</h3><ul>
 <li><b>ketoconazole เป็น imidazole ที่ดูดซึม oral และชอบ lipid</b> ${S.mu}</li>
 <li>ขอบเขตฤทธิ์: <b>endemic dimorphic pathogen, Candida, Cryptococcus neoformans และ Malassezia แม้โดยทั่วไปจะมีฤทธิ์น้อยกว่า triazole</b> ${S.mu}</li>
 <li>และสิ่งที่มันทำไม่ได้: <b>มีฤทธิ์ไม่สม่ำเสมอต่อ Scedosporium และมีฤทธิ์ทางคลินิกน้อยหรือไม่มีเลยต่อ Mucormycetes, Aspergillus, Lomentospora prolificans หรือ Fusarium</b> ${S.mu}</li>
 <li>absorption: <b>absorptionoral ไม่สม่ำเสมอและต้องมี pH ในกระ culture ที่เป็นกรด</b> ${S.mu}</li>
 <li>การกระจาย: <b>ความชอบ lipid ทำให้มันเข้าและสะสมใน tissue lipid กับ exudate ที่เป็นหนอง แต่เพราะจับ protein มากกว่า 99% มันเข้า central nervous system ได้ไม่ดี</b> ${S.mu}</li>
 <li>toxicity: <b>toxicity ต่อกระ culture และ liver, nausea, vomiting และ rash · ที่ขนาดสูงพบผลด้าน endocrine ที่สำคัญจากการกด testosterone กับ cortisol</b> ${S.mu}</li>
 <li>และสถานะปัจจุบัน: <b>เพราะมี drug ที่แรงกว่าและ toxicity น้อยกว่า ข้อบ่งใช้ทางคลินิกของ ketoconazole จำกัดมาก — อย่างดีที่สุดคือ drug ลำดับที่สองสำหรับ histoplasmosis, blastomycosis, coccidioidomycosis และ paracoccidioidomycosis รูปที่ไม่คุกคามชีวิตและไม่ลง meninges ในผู้ที่มี immunity ปกติ</b> ${S.mu}</li>
 <li>และ<b>อาจใช้ treat mucocutaneous candidiasis และ lymphocutaneous sporotrichosis</b> ${S.mu}</li></ul>
 <h3>Fluconazole</h3><ul>
 <li><b>fluconazole เป็น triazole รุ่นแรกที่มี bioavailability oral ดีเยี่ยมและ toxicity ต่ำ</b> ${S.mu}</li>
 <li>ขอบเขตฤทธิ์: <b>Candida ส่วนใหญ่, Cryptococcus neoformans, dermatophyte, Trichosporon, Histoplasma capsulatum, Coccidioides immitis และ Paracoccidioides brasiliensis</b> ${S.mu}</li>
 <li>Candida ที่ไวลดลง: <b>Candida auris, Candida krusei, Candida glabrata, Candida guilliermondii และ Candida rugosa</b> ${S.mu}</li>
 <li>และความต่างที่สำคัญทางคลินิก: <b>Candida krusei กับ Candida auris ต้องถือว่าดื้อ fluconazole โดยธรรมชาติ ส่วน infection Candida glabrata อาจ treat สำเร็จด้วย fluconazole ขนาดสูงเช่น 800 mg ต่อวัน</b> ${S.mu}</li>
 <li>ข้อจำกัดอื่น: <b>organism ดื้อ drug อาจเกิดขึ้นเมื่อใช้ fluconazole treat histoplasmosis และมันมีฤทธิ์จำกัดต่อ Blastomyces dermatitidis</b> ${S.mu}</li>
 <li>และ<b>fluconazole ไม่มีฤทธิ์ต่อ opportunistic mold รวมถึง Aspergillus, Fusarium และ Mucormycetes</b> ${S.mu}</li>
 <li>เภสัชจลนศาสตร์: <b>ละลายน้ำ จึงให้ oral หรือทางหลอด blood ได้ · จับ protein ต่ำและกระจายไปทุกอวัยวะและ tissue รวมถึง central nervous system</b> ${S.mu}</li>
 <li>toxicity: <b>ผลข้างเคียงรุนแรงเช่น exfoliative dermatitis หรือ liver failure พบไม่บ่อย</b> ${S.mu}</li>
 <li>และบทบาท: <b>เพราะ toxicity ต่ำ ให้ง่าย และมีฤทธิ์ fungistatic ต่อ fungus ที่คล้าย yeast ส่วนใหญ่ fluconazole มีบทบาทสำคัญใน treatment candidiasis, cryptococcosis และ coccidioidomycosis</b> ${S.mu}</li></ul>
 <h3>The broad-spectrum triazoles</h3><ul>
 <li><b>itraconazole ให้ oral มี spectrum กว้าง แต่ absorption ไม่สม่ำเสมอ และ toxicity กับปฏิกิริ drug ระหว่าง drug เป็นปัญหา</b> ${S.mu}</li>
 <li><b>voriconazole ให้ oral หรือทางหลอด blood มี spectrum กว้างทั้ง yeast และ mold, มีฤทธิ์ต่อ Candida krusei, มีปฏิกิริ drug ระหว่าง drug หลายอย่าง และเป็น drug ตัวแรกที่เลือกสำหรับ invasive aspergillosis</b> ${S.mu}</li>
 <li><b>posaconazole ให้ oral หรือทางหลอด blood มี spectrum กว้างรวมถึงฤทธิ์ต่อ Mucormycetes</b> ${S.mu}</li>
 <li>และ<b>isavuconazole ให้ oral หรือทางหลอด blood มี spectrum กว้างทั้ง yeast และ mold และได้รับการรับรองสำหรับ invasive aspergillosis กับ invasive mucormycosis</b> ${S.mu}</li></ul>`});

SEC.push({id:"af-others",k:"d",t:"Polyenes, echinocandins and flucytosine",mm:"Other classes",leg:[],
notes:()=>`<h3>The three remaining mechanisms</h3><ul>
 <li><b>amphotericin B ให้ทางหลอด blood และทา · จับ ergosterol จึงทำลาย membrane ด้วย oxidative damage โดยตรง · เป็น drug ที่ใช้มานาน มี spectrum กว้าง และมี toxicity</b> ${S.mu}</li>
 <li>และ<b>สูตรที่เป็น lipid คือ amphotericin B lipid complex, colloidal dispersion และ liposomal amphotericin B มีกลไกเดียวกัน มี spectrum กว้าง toxicity น้อยกว่าและแพง</b> ${S.mu}</li>
 <li><b>nystatin ให้เป็น drug น้ำแขวนตะกอน oral และทา มีกลไกเดียวกับ amphotericin B</b> ${S.mu}</li>
 <li><b>echinocandin คือ caspofungin, anidulafungin และ micafungin ให้ทางหลอด blood และยับยั้งการสร้าง glucan ใน wallcell</b> ${S.mu}</li>
 <li>ข้อบ่งใช้ที่ได้รับการรับรอง: <b>caspofungin สำหรับ invasive candidiasis กับ aspergillosis, anidulafungin สำหรับ invasive candidiasis และ micafungin สำหรับ invasive candidiasis</b> ${S.mu}</li>
 <li><b>flucytosine ให้ oral และยับยั้งการสร้าง DNA กับ RNA</b> ${S.mu}</li>
 <li>และข้อสำคัญ: <b>flucytosine ถูกใช้ร่วมกับ amphotericin B และ fluconazole เพราะ toxicity และการดื้อ drug แบบที่เกิดขึ้นภายหลังเป็นปัญหา</b> ${S.mu}</li>
 <li><b>terbinafine ให้ oral และทา ยับยั้ง squalene epoxidase มี spectrum กว้างมากและทำงานเสริมกับ drug ต้าน fungus อื่น</b> ${S.mu}</li>
 <li>และ drug ที่กำลังพัฒนาซึ่งน่าสนใจเพราะเป้าใหม่: <b>nikkomycin Z ให้ทางหลอด blood และยับยั้งการสร้าง chitin ใน wallcell · APX001 ให้ oral และยับยั้งการสร้าง glycosylphosphatidylinositol</b> ${S.mu}</li></ul>`});

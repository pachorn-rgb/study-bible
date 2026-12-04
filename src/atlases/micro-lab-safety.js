//@include _micro-helpers.js
Object.assign(S,{mu:'<b class="sbb murray">Mu</b>'});
Object.assign(GN,{a:"The human microbiome",b:"Sterilization",c:"Disinfection and antisepsis",d:"Safety, vectors and emergence"});

/* ===================================================================
 Infection control, laboratory safety and the microbiome
 — Murray ch 1–3, with Harrison for biosafety and emerging infections.
 =================================================================== */

SEC.push({id:"microbiome-what",k:"a",t:"Core and secondary microbiome",mm:"What lives on us",leg:[],
notes:()=>`<h3>An organ made of other organisms</h3><ul>
 <li>ขนาดของมัน: <b>ร่างกายคนมี bacteria หลายพัน species อาศัยอยู่ บางตัวอยู่ชั่วคราวและบางตัวอยู่ใน relationship แบบ parasite อย่างถาวร</b> ${S.mu}</li>
 <li>และกรอบคิดที่ควรใช้: <b>ประชากร microbe ที่อยู่ใน intestine บน skin และบนผิว mucoepithelium อื่น ซึ่งเรียกว่า human microbiome ทำหน้าที่แทบเหมือน organ หนึ่งของร่างกาย</b> ${S.mu}</li>
 <li>ความเป็นปัจเจก: <b>เราแต่ละคนมี microbiome ที่ไม่ซ้ำกัน ซึ่งเหมือนลายนิ้วมือคือมีความคล้ายแต่ก็มีความต่างของแต่ละบุคคล</b> ${S.mu}</li>
 <li>และสิ่งที่กำหนดมัน: <b>แม้ถูกอิทธิพลโดย genetics ของเราและถูกกำกับโดย immune system ของเรา microbiome ยังไวต่อ environment อาหาร antibiotic และ drug อื่นที่เรากิน</b> ${S.mu}</li></ul>
 <h3>Core versus secondary</h3><ul>
 <li>ความเหลื่อมกันระหว่างคน: <b>species ที่คนมีร่วมกันมากที่สุดอยู่ในปาก ตามด้วยจมูก intestine และ skin และ species ที่มีร่วมกันน้อยที่สุดอยู่ใน vagina</b> ${S.mu}</li>
 <li>core microbiome: <b>species จำนวนน้อยที่ประกอบเป็น core microbiome มีจำนวนตัวมากที่สุด คิดเป็นส่วนใหญ่ของประชากรทั้งหมด</b> ${S.mu}</li>
 <li>และ secondary microbiome: <b>ส่วนที่เหลือของประชากรประกอบด้วยตัวจำนวนน้อยของ species จำนวนมาก ซึ่งอาจไม่ถูกมีร่วมกันกว้างระหว่างบุคคล</b> ${S.mu}</li>
 <li>สิ่งที่สองอย่างนี้บอก: <b>สมาชิกของ core microbiome สำคัญอย่างยิ่ง เพราะให้หน้าที่ที่จำเป็นซึ่งต้องคงไว้เพื่อกิจกรรมทาง metabolism กับ immunology ที่ปกติ · หน้าที่ที่ secondary microbiome ให้ก็สำคัญอย่างยิ่งเช่นกัน แต่ organism หลายแบบให้หน้าที่นั้นแทนกันได้</b> ${S.mu}</li>
 <li>และบทสรุปที่เป็นหัวใจ: <b>แม้มีความแปรผันของ species ระหว่างบุคคลอย่างมาก แต่มีความแปรผันของ composition ทาง genetics ที่แต่ละตำแหน่งน้อยกว่า · diversity ทาง taxonomy ของประชากรสูง แต่คุณสมบัติด้านหน้าที่ถูกอนุรักษ์ไว้สูง ซึ่งเรียกว่า functional redundancy ใน microbiome ที่สัมพันธ์กับสุขภาพ</b> ${S.mu}</li>
 <li>และเหตุที่มันเป็นเช่นนั้น: <b>ไม่น่าแปลกใจถ้าคิดว่า microbiome เป็นชุมชนที่อยู่ใน relationship แบบ symbiosis กับ host ของมัน โดยให้หน้าที่ทาง metabolism ที่จำเป็น กระตุ้น innate immunity และป้องกันการถูก pathogen ที่ไม่ต้องการเข้ามาตั้งรัง</b> ${S.mu}</li>
 <li>และสิ่งที่ตามมาทางคลินิก: <b>ความแปรผันของ microbiome ระหว่างบุคคลมีได้ในคนที่สุขภาพดี เท่าที่หน้าที่ที่จำเป็นยังถูกเติมเต็ม</b> ${S.mu}</li></ul>
 <h3>Each site has its own microenvironment</h3><ul>
 <li>ที่ skin: <b>การกระจายของ skin microbiome ขึ้นกับ microenvironment ของตำแหน่งที่เก็บ specimen เช่นตำแหน่งที่เป็น sebaceous หรือมัน ตำแหน่งที่ชื้น และตำแหน่งที่แห้งและแบน</b> ${S.mu}</li>
 <li>phylum ที่พบ: <b>Actinobacteria ซึ่งรวม Corynebacteriaceae, Propionibacteriaceae กับ Micrococciaceae, Proteobacteria, Firmicutes ซึ่งรวม Staphylococcaceae, Bacteroidetes และ Cyanobacteria</b> ${S.mu}</li>
 <li>และกฎที่ใช้คาดเดา: <b>bacteria ที่เป็น anaerobe หรือ facultative anaerobe เข้ามาตั้งรังที่ตำแหน่งส่วนใหญ่ของร่างกาย เพราะการขาด oxygen ในตำแหน่งเช่นปาก intestine และ genitourinary tract</b> ${S.mu}</li></ul>`});

SEC.push({id:"microbiome-flora",k:"a",t:"How normal flora is established",mm:"Symbiosis and competition",leg:[],
notes:()=>`<h3>The bargain</h3><ul>
 <li>นิยาม: <b>normal flora ของตำแหน่งหนึ่งของร่างกายประกอบด้วยชุมชนเฉพาะของ core กับ secondary microbiota ที่วิวัฒน์ผ่าน relationship แบบ symbiosis กับ host และ relationship แบบแข่งขันกับ species อื่น</b> ${S.mu}</li>
 <li>host ให้อะไร: <b>host ให้ที่ตั้งรัง nutrient และ prevention บางส่วนจาก species ที่ไม่ต้องการ ซึ่งคือ innate immune response</b> ${S.mu}</li>
 <li>และ microbe ให้อะไร: <b>microbe ให้หน้าที่ทาง metabolism ที่จำเป็น กระตุ้น innate กับ regulatory immunity และป้องกันการตั้งรังของ pathogen ที่ไม่ต้องการ</b> ${S.mu}</li>
 <li>สิ่งที่ตัดสินว่าใครอยู่ได้: <b>ความสามารถทนปริมาณ oxygen หรือการขาด oxygen ซึ่งคือ redox state, ค่า pH กับ concentration ของเกลือ รวมทั้งความสามารถเก็บ mineral ที่จำเป็นและเก็บเกี่ยวกับเผาผลาญ nutrient ที่มีอยู่ เป็นสิ่งที่กำหนดจำนวนและชนิดของ species ที่อยู่ในตำแหน่งนั้น</b> ${S.mu}</li></ul>
 <h3>What disturbs it</h3><ul>
 <li>รายการปัจจัย: <b>composition ของ microbiota ถูกอิทธิพลโดย hygiene ส่วนบุคคล เช่นการใช้สบู่ สารระงับกลิ่น น้ำยาบ้วนปาก การผลัดผิว การสวนลำไส้ การสวนล้างช่องคลอด รวมทั้งอาหาร แหล่งน้ำ ยา โดยเฉพาะ antibiotic และการได้รับสารพิษจาก environment</b> ${S.mu}</li>
 <li>specimen ที่ชัด: <b>การดื่มน้ำบ่อแทนน้ำประปาที่เติมคลอรีน หรืออาหารที่มีใยอาหาร น้ำตาลหรือไขมันมากหรือน้อย อาจคัดเลือก bacteria ใน intestine ที่ต่างกัน โดยอาศัยความสามารถใช้ mineral ที่จำเป็นเช่น iron และ nutrient</b> ${S.mu}</li>
 <li>และเกณฑ์ตัดสินว่าการเปลี่ยนนั้นอันตรายหรือไม่: <b>การเปลี่ยน environment ด้วยอาหารหรือยาเปลี่ยน microbiota ได้ · การเปลี่ยนเหล่านี้ยอมรับได้ถ้า core microbiome กับคุณสมบัติด้านหน้าที่ที่สำคัญยังคงอยู่ แต่อาจก่อ disease ถ้าหน้าที่เหล่านั้นสูญไป</b> ${S.mu}</li>
 <li>และข้อที่กลับความเข้าใจเดิม: <b>ในอดีตความห่วงใหญ่ที่สุดของการใช้ broad spectrum antibiotic คือการคัดเลือก bacteria ที่ดื้อยา แต่ความห่วงที่ใหญ่กว่าควรเป็นการรบกวน microbiome และการสูญเสียหน้าที่ที่จำเป็น</b> ${S.mu}</li></ul>`});

SEC.push({id:"microbiome-gut",k:"a",t:"The gut microbiome and its therapeutic use",mm:"Fecal transplant",leg:[],
notes:()=>`<h3>Who lives in the gut</h3><ul>
 <li>จำนวนและ composition: <b>จาก species ของ bacteria ราว 200 species ที่ตั้งรังใน gut ส่วนใหญ่เป็นสมาชิกของ Actinobacteria เช่น Bifidobacterium, Bacteroidetes เช่น Bacteroides และ Firmicutes เช่น Eubacterium, Ruminococcus, Faecalibacterium กับ Blautia</b> ${S.mu}</li>
 <li>และข้อสังเกตที่น่าสนใจ: <b>ความสำคัญของ bacteria เหล่านี้หลายตัวไม่ได้รับการตระหนักก่อนที่จะใช้ gene sequencing ระบุและวัดปริมาณ gut microbiota</b> ${S.mu}</li></ul>
 <h3>What antibiotics do to it</h3><ul>
 <li>หลักฐานที่ตรงที่สุด: <b>specimen feces เก็บจาก patient สี่รายที่ได้รับ antibiotic คือ moxifloxacin, penicillin ร่วมกับ clindamycin, cefazolin ตามด้วย ampicillin กับ sulbactam และ amoxicillin</b> ${S.mu}</li>
 <li>และผลที่พบ: <b>specimen ที่เก็บก่อน ระหว่างและหลัง treatment ใช้ประเมิน microbiota ทั้งหมด · พบการเปลี่ยนแปลงทั้งระหว่าง treatment และหลังหยุด treatment</b> ${S.mu}</li>
 <li>สิ่งที่วัด: <b>microbiota ทั้งหมดวัดด้วย 16S rRNA gene และ microbiota ที่ยังทำงานทาง metabolism วัดด้วย 16S rRNA transcript</b> ${S.mu}</li></ul>
 <h3>Turning the microbiome into a treatment</h3><ul>
 <li>ที่ใช้อยู่แล้ว: <b>การปลูกถ่าย feces เป็น treatment Clostridium difficile colitis ที่กลับเป็นซ้ำ</b> ${S.mu}</li>
 <li>และทิศทางที่กำลังมา: <b>อนาคตใกล้จะเห็นการใช้การปรับ intestinal microbiome เพื่อ treatment มากขึ้น เกินกว่า treatment Clostridium difficile colitis ที่กลับเป็นซ้ำ ไปสู่การแก้ inflammatory bowel disease, metabolic syndrome ที่สัมพันธ์กับ type 2 diabetes และ disease อื่น</b> ${S.mu}</li>
 <li>และเหตุที่มันเป็นไปได้ตอนนี้: <b>เมื่อวิธีวิเคราะห์ทาง genetics เร็วและถูกลง อิทธิพลของ microbe ชนิดจำเพาะใน microbiome ต่อ immune system, metabolism, การเผาผลาญยา พฤติกรรมและสุขภาพโดยรวมของเราก็ถูกเปิดเผย</b> ${S.mu}</li></ul>`});

SEC.push({id:"steril-defs",k:"b",t:"Four words that are not interchangeable",mm:"The definitions",leg:[],
draw:()=>tbl(["Term","What it does","What survives"],[
 ["Sterilization","ใช้วิธีทาง physical หรือสารเคมีทำลาย microbial form ทุกแบบ รวม bacterial spore","ไม่มี"],
 ["High-level disinfectant","germicide ที่ฆ่า microbial pathogen ทุกตัว","bacterial spore จำนวนมาก"],
 ["Intermediate-level disinfectant","germicide ที่ฆ่า microbial pathogen ทุกตัว","bacterial endospore"],
 ["Low-level disinfectant","germicide ที่ฆ่า vegetative bacteria ส่วนใหญ่ และ virus ที่มีเปลือก lipid กับ virus ขนาดกลาง","spore, mycobacteria, virus ที่ไม่มีเปลือก"],
 ["Antisepsis","ใช้สารเคมีบน skin หรือ tissue ที่ยังมีชีวิตเพื่อยับยั้งหรือกำจัด microbe","ไม่มีนัยว่าฆ่า spore ได้"]]),
notes:()=>`<h3>The words as the book defines them</h3><ul>
 <li><b>sterilization คือการใช้วิธีทาง physical หรือสารเคมีทำลาย microbial form ทุกแบบ รวมถึง bacterial spore</b> ${S.mu}</li>
 <li><b>disinfection คือการใช้วิธีทาง physical หรือสารเคมีทำลาย microbial form ส่วนใหญ่ · bacterial spore กับ organism ที่ค่อนข้างทนอื่นเช่น mycobacteria, virus และ fungi อาจยังมีชีวิตอยู่ · disinfectant แบ่งย่อยเป็นระดับสูง กลางและต่ำ</b> ${S.mu}</li>
 <li><b>antisepsis คือการใช้สารเคมีบน skin หรือ tissue ที่ยังมีชีวิตเพื่อยับยั้งหรือกำจัด microbe โดยไม่มีนัยว่ามีฤทธิ์ฆ่า spore</b> ${S.mu}</li>
 <li><b>germicide คือสารเคมีที่สามารถฆ่า microbe ซึ่งรวม virucide, bactericide, sporicide, tuberculocide และ fungicide</b> ${S.mu}</li>
 <li>และความต่างระหว่างสามระดับที่ต้องจำให้แม่น: <b>high level disinfectant ฆ่า microbial pathogen ทุกตัวยกเว้น bacterial spore จำนวนมาก · intermediate level ฆ่า microbial pathogen ทุกตัวยกเว้น bacterial endospore · low level ฆ่า vegetative bacteria ส่วนใหญ่กับ virus ที่มีเปลือก lipid และ virus ขนาดกลาง</b> ${S.mu}</li></ul>
 <h3>Why the distinction is clinical, not academic</h3><ul>
 <li>instrument กำหนดระดับ: <b>intermediate level disinfectant ซึ่งได้แก่ alcohol, iodophor กับ phenolic compound ใช้ทำความสะอาด surface หรือ instrument ที่ไม่น่าจะปนเปื้อน bacterial spore กับ organism ที่ทนทานสูงอื่น</b> ${S.mu}</li>
 <li>และ<b>instrument กลุ่มนั้นเรียกว่า semicritical instrument และรวม flexible fiberoptic endoscope, laryngoscope, vaginal speculum, anesthesia breathing circuit และของอื่น</b> ${S.mu}</li>
 <li>กลุ่มล่าง: <b>low level disinfectant ซึ่งได้แก่ quaternary ammonium compound ใช้กับ noncritical instrument เช่น blood pressure cuff, electrocardiogram electrode และ stethoscope</b> ${S.mu}</li>
 <li>และเหตุผล: <b>แม้ของเหล่านี้สัมผัส patient มันไม่ทะลุผ่านผิว mucosa หรือเข้าไปใน tissue ที่ปลอดเชื้อ</b> ${S.mu}</li>
 <li>surface ใน environment: <b>ระดับของ disinfectant ที่ใช้กับ surface ใน environment ถูกกำหนดโดย risk เปรียบเทียบที่ surface นั้นเป็นแหล่งของ pathogen · ควรใช้ disinfectant ระดับสูงกว่าทำความสะอาดผิว instrument ที่ปนเปื้อน blood มากกว่าที่ใช้ทำความสะอาด surface ที่สกปรกเช่นพื้น อ่างและเคาน์เตอร์</b> ${S.mu}</li>
 <li>และข้อยกเว้นของกฎนั้น: <b>ถ้า surface หนึ่งเกี่ยวข้องกับ nosocomial infection เช่นห้องน้ำที่ปนเปื้อน Clostridium difficile ซึ่งเป็น anaerobic bacterium ที่สร้าง spore หรืออ่างที่ปนเปื้อน Pseudomonas aeruginosa ในกรณีเหล่านี้ควรเลือก disinfectant ที่มีฤทธิ์เหมาะสมต่อ pathogen นั้น</b> ${S.mu}</li></ul>`});

SEC.push({id:"steril-methods",k:"b",t:"Methods of sterilization and how each kills",mm:"Autoclave to plasma gas",leg:[],
draw:()=>tbl(["Method","Concentration or level"],[
 ["Steam under pressure","121 degrees Celsius หรือ 132 degrees Celsius ตามช่วงเวลาที่กำหนด"],
 ["Filtration","รูขนาด 0.22 ถึง 0.45 ไมโครเมตร และ HEPA filter"],
 ["Ultraviolet radiation","การได้รับคลื่นยาว 254 นาโนเมตรในปริมาณที่ต่างกัน"],
 ["Ionizing radiation","การได้รับ microwave หรือ gamma radiation ในปริมาณที่ต่างกัน"],
 ["Ethylene oxide","450 ถึง 1,200 มิลลิกรัมต่อลิตร ที่ 29 ถึง 65 degrees Celsius เป็นเวลา 2 ถึง 5 ชั่วโมง"],
 ["Hydrogen peroxide vapor","30% ที่ 55 ถึง 60 degrees Celsius"],
 ["Plasma gas","hydrogen peroxide gas ที่แตกตัวเป็น ion สูง"],
 ["Peracetic acid","0.2%"],
 ["Glutaraldehyde","2%"]]),
notes:()=>`<h3>Moist heat</h3><ul>
 <li>เหตุที่การต้มไม่พอ: <b>การพยายามทำให้ของปลอดเชื้อด้วยน้ำเดือดไม่มี efficacy เพราะคง temperature ได้เพียงระดับค่อนข้างต่ำคือ 100 degrees Celsius</b> ${S.mu}</li>
 <li>และหลักฐานที่ตรงที่สุด: <b>การสร้าง spore ของ bacterium มักแสดงได้ด้วยการต้มสารละลาย organism แล้วเพาะต่อ · การต้มฆ่า vegetative organism แต่ spore ยังมีชีวิตอยู่</b> ${S.mu}</li>
 <li>autoclave: <b>ในทางตรงข้าม steam under pressure ใน autoclave เป็นรูปการทำให้ปลอดเชื้อที่ได้ผลมาก · temperature ที่สูงกว่าทำให้ protein ของ microbe เสียสภาพ</b> ${S.mu}</li>
 <li>ตัวแปรที่กำหนดผล: <b>อัตราการฆ่า organism ระหว่างกระบวนการ autoclave รวดเร็ว แต่ถูกอิทธิพลโดย temperature กับระยะเวลา ขนาดของ autoclave อัตราไหลของ steam ความหนาแน่นกับขนาดของสิ่งที่ใส่ และการจัดวางในห้อง</b> ${S.mu}</li>
 <li>และข้อผิดพลาดที่ต้องเลี่ยง: <b>ต้องระวังไม่ให้เกิดโพรงอากาศ ซึ่งขัดขวางการแทรกของ steam เข้าไปในของที่ใส่ · โดยทั่วไป autoclave ส่วนใหญ่ทำงานที่ 121 ถึง 132 degrees Celsius เป็นเวลา 15 นาทีหรือนานกว่า</b> ${S.mu}</li>
 <li>การตรวจสอบว่าได้ผลจริง: <b>การใส่สูตรการค้าของ spore Bacillus stearothermophilus ช่วยติดตาม efficacy ของการทำให้ปลอดเชื้อได้ · วาง ampule ของ spore เหล่านี้กลางของที่ใส่ เอาออกเมื่อจบกระบวนการ แล้วบ่มที่ 37 degrees Celsius · ถ้ากระบวนการสำเร็จ spore ถูกฆ่าและ organism ไม่ขึ้น</b> ${S.mu}</li></ul>
 <h3>Ethylene oxide</h3><ul>
 <li>บทบาท: <b>ethylene oxide เป็น gas ไม่มีสี ละลายในน้ำกับตัวทำละลายอินทรีย์ทั่วไป และใช้ทำให้ของที่ไวต่อความร้อนปลอดเชื้อ</b> ${S.mu}</li>
 <li>ตัวแปร: <b>กระบวนการค่อนข้างช้า และถูกอิทธิพลโดย concentration ของ gas, relative humidity กับปริมาณ humidity ของของที่จะทำให้ปลอดเชื้อ ระยะเวลาที่ได้รับ และ temperature</b> ${S.mu}</li>
 <li>และกฎที่เป็นตัวเลข: <b>ระยะเวลาที่ได้รับลดลง 50% ทุกครั้งที่ concentration ของ ethylene oxide เพิ่มเป็นสองเท่า · เช่นเดียวกัน ฤทธิ์ของ ethylene oxide เพิ่มราวสองเท่าทุกครั้งที่ temperature เพิ่มขึ้น 10 degrees Celsius</b> ${S.mu}</li>
 <li>humidity ที่เหมาะ: <b>การทำให้ปลอดเชื้อด้วย ethylene oxide ดีที่สุดที่ relative humidity ราว 30% และฤทธิ์ลดลงที่ humidity สูงหรือต่ำกว่านั้น · เป็นปัญหาเป็นพิเศษถ้า organism ที่ปนเปื้อนถูกทำให้แห้งบน surface หรือถูก lyophilize</b> ${S.mu}</li>
 <li>กลไก: <b>ethylene oxide ออกฤทธิ์ฆ่า spore ด้วยการ alkylate หมู่ hydroxyl, carboxyl, amino และ sulfhydryl ที่ปลาย · กระบวนการนี้ปิดกั้นหมู่ที่ว่องไวซึ่งจำเป็นต่อกระบวนการ metabolism ที่สำคัญหลายอย่าง</b> ${S.mu}</li>
 <li>และ gas ที่ทำงานแบบเดียวกัน: <b>specimen gas ที่ alkylate แรงอื่นที่ใช้เป็น sterilant คือ formaldehyde กับ beta propiolactone</b> ${S.mu}</li>
 <li>ข้อควรระวัง: <b>เพราะ ethylene oxide ทำลาย tissue ที่ยังมีชีวิตได้ ต้องระบาย gas ออกก่อนใช้ของนั้น · ช่วงระบายอากาศนี้โดยทั่วไป 16 ชั่วโมงหรือนานกว่า · efficacy ติดตามด้วยการทดสอบ spore Bacillus subtilis</b> ${S.mu}</li></ul>
 <h3>Aldehydes and oxidizing agents</h3><ul>
 <li>aldehyde: <b>เหมือน ethylene oxide คือ aldehyde ออกฤทธิ์ด้วยการ alkylate · aldehyde ที่รู้จักดีสองตัวคือ formaldehyde กับ glutaraldehyde ซึ่งทั้งสองใช้เป็น sterilant หรือ high level disinfectant ได้</b> ${S.mu}</li>
 <li>formalin: <b>formaldehyde gas ละลายในน้ำได้ เกิดสารละลายที่เรียกว่า formalin · formalin concentration ต่ำเป็น bacteriostatic คือยับยั้งแต่ไม่ฆ่า organism ขณะที่ concentration สูงกว่าเช่น 20% ฆ่า organism ทุกตัวได้ · การผสม formaldehyde กับ alcohol เพิ่มฤทธิ์ฆ่า microbe นี้ได้</b> ${S.mu}</li>
 <li>และเหตุที่เลิกใช้: <b>การที่ skin หรือ mucous membrane ได้รับ formaldehyde อาจเป็นพิษ และไออาจก่อ cancer · ด้วยเหตุนี้ formaldehyde จึงใช้น้อยมากแล้วในสถานพยาบาล</b> ${S.mu}</li>
 <li>glutaraldehyde: <b>เป็นพิษต่อ tissue ที่ยังมีชีวิตน้อยกว่า แต่ยังก่อแผลไหม้บน skin หรือ mucous membrane ได้ · มีฤทธิ์มากกว่าที่ pH เป็นด่าง ซึ่งถูกกระตุ้นด้วย sodium hydroxide แต่เสถียรน้อยกว่า · ถูกทำให้หมดฤทธิ์โดย organic matter จึงต้องทำความสะอาดของก่อน</b> ${S.mu}</li>
 <li>oxidant: <b>specimen ได้แก่ ozone, peracetic acid และ hydrogen peroxide ซึ่งตัวหลังพบบ่อยที่สุด</b> ${S.mu}</li>
 <li>และตัวเลขของ hydrogen peroxide: <b>ฆ่า bacteria ส่วนใหญ่ได้ที่ concentration 3% ถึง 6% และฆ่า organism ทุกตัวรวม spore ที่ concentration สูงกว่าคือ 10% ถึง 25%</b> ${S.mu}</li>
 <li>และกลไกที่แท้: <b>รูปที่ oxidize จริงไม่ใช่ hydrogen peroxide แต่เป็น free hydroxyl radical ที่เกิดจากการสลายตัวของ hydrogen peroxide · hydrogen peroxide ใช้ทำลายเชื้อใน plastic implant, contact lens และ surgical prosthesis</b> ${S.mu}</li></ul>`});

SEC.push({id:"disinfect-methods",k:"c",t:"Methods of disinfection",mm:"Level by level",leg:[],
draw:()=>tbl(["Method","Concentration","Level"],[
 ["Moist heat","75 ถึง 100 degrees Celsius 30 นาที","high"],
 ["Glutaraldehyde","2% ถึง 3.2%","high"],
 ["Hydrogen peroxide","3% ถึง 25%","high"],
 ["Chlorine compounds","free chlorine 100 ถึง 1,000 ppm","high"],
 ["Alcohol คือ ethyl และ isopropyl","70% ถึง 95%","intermediate"],
 ["Iodophor compounds","free iodine 30 ถึง 50 ppm ต่อลิตร","intermediate"],
 ["Phenolic compounds","0.4% ถึง 5.0%","intermediate ถึง low"],
 ["Quaternary ammonium compounds","0.4% ถึง 1.6%","low"]]),
notes:()=>`<h3>Reading the table clinically</h3><ul>
 <li>กฎที่ใช้เลือก: ระดับของ disinfectant ถูกเลือกจาก<b>สิ่งที่ instrument นั้นจะไปสัมผัส</b> ไม่ใช่จากความสะดวก · semicritical device ที่ผ่าน mucosa ต้องได้ high หรือ intermediate level · noncritical device ที่สัมผัสเพียง skin ที่ไม่มีแผลได้ low level</li>
 <li>และสิ่งที่ตารางบอกเป็นนัย: alcohol ที่ 70% ถึง 95% เป็นเพียง intermediate level จึง<b>ไม่ฆ่า bacterial spore</b> ซึ่งอธิบายว่าเหตุใด alcohol hand rub จึงไม่พอสำหรับ Clostridium difficile</li>
 <li>และ moist heat: <b>ที่ 75 ถึง 100 degrees Celsius 30 นาทีถือเป็น high level disinfection ไม่ใช่ sterilization</b> ${S.mu}</li>
 <li>chlorine: <b>วัดเป็น free chlorine 100 ถึง 1,000 ppm และเป็น high level · ppm หมายถึงส่วนในล้านส่วน</b> ${S.mu}</li></ul>`});

SEC.push({id:"antiseptics",k:"c",t:"Antiseptic agents",mm:"What goes on skin",leg:[],
draw:()=>tbl(["Agent","Concentration","Spectrum","Residual activity","Inactivated by organic matter"],[
 ["Alcohol คือ ethyl และ isopropyl","70% ถึง 90%","ดีเยี่ยมทุกกลุ่มยกเว้น spore","ไม่มี","ใช่"],
 ["Iodophors","free iodine 1 ถึง 2 มิลลิกรัมต่อลิตร หรือ available iodine 1% ถึง 2%","ใกล้เคียง alcohol","จำกัด","ใช่"],
 ["Chlorhexidine","0.5% ถึง 4.0%","กว้าง แต่ฆ่าช้ากว่า alcohol มาก","คงอยู่","ลดฤทธิ์ และ pH สูงก็ลดฤทธิ์"],
 ["Parachlorometaxylenol","0.50% ถึง 3.75%","จำกัดที่ gram positive bacteria เป็นหลัก","มี","—"],
 ["Triclosan","0.3% ถึง 2.0%","ออกฤทธิ์ต่อ bacteria แต่ไม่ต่อ organism อื่นหลายกลุ่ม","—","—"]]),
notes:()=>`<h3>Each agent's trade-off</h3><ul>
 <li>เป้าหมาย: <b>antiseptic agent ใช้ลดจำนวน microbe บนผิว skin · สารเหล่านี้ถูกเลือกเพราะความปลอดภัยและ efficacy</b> ${S.mu}</li>
 <li>alcohol: <b>มีฤทธิ์ดีเยี่ยมต่อ organism ทุกกลุ่มยกเว้น spore และไม่เป็นพิษ แม้มันมีแนวโน้มทำให้ผิว skin แห้งเพราะมันเอา lipid ออก</b> ${S.mu}</li>
 <li>และข้อจำกัดที่กำหนดวิธีใช้: <b>alcohol ไม่มีฤทธิ์คงเหลือและถูกทำให้หมดฤทธิ์โดย organic matter · ดังนั้นควรทำความสะอาดผิว skin ก่อนทา alcohol</b> ${S.mu}</li>
 <li>iodophor: <b>เป็น antiseptic ของ skin ที่ดีเยี่ยมเช่นกัน มีช่วงฤทธิ์ใกล้เคียง alcohol · เป็นพิษต่อ skin มากกว่า alcohol เล็กน้อย มีฤทธิ์คงเหลือจำกัด และถูกทำให้หมดฤทธิ์โดย organic matter · iodophor กับสูตร iodine มักใช้ร่วมกับ alcohol เพื่อทำลายเชื้อที่ผิว skin</b> ${S.mu}</li>
 <li>chlorhexidine: <b>มีฤทธิ์ต้าน microbe กว้าง แม้ฆ่า organism ในอัตราที่ช้ากว่า alcohol มาก · ฤทธิ์ของมันคงอยู่ แม้ organic matter กับ pH ที่สูงจะลด efficacy</b> ${S.mu}</li>
 <li>parachlorometaxylenol: <b>ฤทธิ์จำกัดอยู่ที่ gram positive bacteria เป็นหลัก · เพราะไม่เป็นพิษและมีฤทธิ์คงเหลือ จึงถูกใช้ในผลิตภัณฑ์ล้างมือ</b> ${S.mu}</li>
 <li>triclosan: <b>ออกฤทธิ์ต่อ bacteria แต่ไม่ต่อ organism อื่นหลายกลุ่ม · เป็น antiseptic ที่พบบ่อยในสบู่ระงับกลิ่นและยาสีฟันบางชนิด</b> ${S.mu}</li></ul>
 <h3>Germicidal properties side by side</h3><ul>
 <li>alcohol: <b>ออกฤทธิ์ต่อ bacteria, mycobacteria และ fungi · ไม่ออกฤทธิ์ต่อ bacterial spore · ผลต่อ virus ไม่แน่นอน</b> ${S.mu}</li>
 <li>hydrogen peroxide: <b>ออกฤทธิ์ต่อ bacteria, mycobacteria, fungi และ virus · ผลต่อ bacterial spore ไม่แน่นอน ซึ่งขึ้นกับ concentration ตามที่กล่าวไว้</b> ${S.mu}</li>
 <li>และ phenolic: <b>ออกฤทธิ์ต่อ bacteria กับ mycobacteria แต่ไม่ต่อ bacterial spore</b> ${S.mu}</li>
 <li>กฎที่ตามมาจากตารางทั้งหมด: สิ่งที่<b>ไม่มี</b> agent ใดในกลุ่ม antiseptic ทำได้คือฆ่า spore · การกำจัด spore ต้องอาศัย sterilization ไม่ใช่ antisepsis</li></ul>`});

SEC.push({id:"lab-safety",k:"d",t:"Laboratory safety and containment",mm:"Biosafety levels",leg:[],
draw:()=>tbl(["Organism","Containment the books specify","Why"],[
 ["Francisella tularensis","แยกที่ BSL-2 โดยใช้มาตรการ BSL-3 ใน biosafety cabinet · การเพาะต้องทำที่ BSL-3","ก่อ airborne laboratory acquired infection และ laboratory acquired case พบมากเกินสัดส่วน"],
 ["Coxiella burnetii","ต้องมี laboratory ระดับ BSL-3 จึงไม่ใช้ในทางคลินิก","การเพาะจาก buffy coat หรือ tissue ทำได้แต่อันตราย"],
 ["SARS coronavirus","ต้องมีสภาพ BSL-3 ที่เข้มงวด","—"],
 ["Arenavirus","ส่ง specimen ไปทำที่ laboratory ระดับ 3 หรือ 4 ไม่ใช่ virology laboratory ตามปกติ","ลดอัตรา laboratory acquired case"],
 ["Filovirid","Risk Group 4 · ทำงานใน maximum containment หรือ BSL-4 หรือทำให้ virus หมดฤทธิ์ก่อนนำไปทำที่ BSL-2 หรือ 3","ต้องใช้ personnel ที่มีประสบการณ์สวม PPE ที่เหมาะสม"],
 ["Mold และ dimorphic fungi","ทุกงานกับ mold ทำใน biosafety cabinet ที่เหมาะสม","การเพาะที่ 25 degrees Celsius ใช้เวลาหลายวันและเสี่ยงต่อผู้ปฏิบัติงาน"]]),
notes:()=>`<h3>Containment is chosen per organism</h3><ul>
 <li>specimen ที่ชัดที่สุด: <b>Francisella tularensis มี virulence สูงต่อคนและ mammal หลายชนิด · ทราบว่ามันก่อ airborne laboratory acquired infection ดังนั้นงาน laboratory รวมถึงการเพาะ bacterium ต้องทำโดย personnel ที่ได้รับการฝึก ใน biologic safety cabinet ภายใต้สภาพ biosafety level 3</b> ${S.h}</li>
 <li>และระดับที่ใช้จริงในห้องปฏิบัติการคลินิก: <b>เพราะ Francisella tularensis เป็น risk ที่ทราบของ laboratory acquired infection isolate ที่ต้องสงสัยควรถูกจัดการอย่างน้อยที่ BSL-2 โดยใช้มาตรการ BSL-3 ใน biosafety cabinet</b> ${S.h}</li>
 <li>และสิ่งที่ Murray เสริม: <b>การเก็บกับการจัดการ specimen เพื่อแยก Francisella tularensis เป็นอันตรายทั้งต่อแพทย์และผู้ปฏิบัติงาน laboratory · organism นี้ด้วยขนาดที่เล็กสามารถทะลุ skin ที่ไม่มีแผลและ mucous membrane ระหว่างการเก็บ specimen หรืออาจถูกสูดเข้าไปถ้าเกิด aerosol ซึ่งเป็นความห่วงเฉพาะระหว่างการจัดการ specimen ใน laboratory</b> ${S.mu}</li>
 <li>และ<b>ควรสวม gloves ระหว่างเก็บ specimen เช่นการดูด ulcer หรือ lymph node และงาน laboratory ทั้งหมดทั้งการจัดการเริ่มต้นกับการทดสอบระบุชนิดควรทำใน biohazard hood</b> ${S.mu}</li></ul>
 <h3>The highest tiers</h3><ul>
 <li>virus ที่ต้องการระดับสูงสุด: <b>filovirid เป็น Risk Group 4 pathogen · งานทั้งหมดกับวัสดุที่อาจมี filovirid ที่ยังเพิ่มจำนวนได้ควรทำใน maximum containment laboratory หรือ biosafety level 4 หรือทำให้ virus หมดฤทธิ์ก่อนนำไปทำกิจกรรมใน laboratory ระดับ biosafety 2 หรือ 3</b> ${S.h}</li>
 <li>และ personnel: <b>virus เหล่านี้ต้องถูกจัดการโดย personnel ที่มีประสบการณ์ซึ่งสวม personal protective equipment ที่เหมาะสม</b> ${S.h}</li>
 <li>arenavirus: <b>อัตรา laboratory acquired case ลดได้ถ้า specimen ที่ส่งมาเพื่อแยก arenavirus ถูกจัดการในสถานที่ระดับ biosafety 3 หรือ 4 และไม่ใช่ใน clinical virology laboratory ตามปกติ</b> ${S.mu}</li>
 <li>และ coronavirus: <b>ต้องมีสภาพ biosafety level 3 ที่เข้มงวด</b> ${S.mu}</li></ul>
 <h3>Select agents</h3><ul>
 <li>นิยาม: <b>Tier 1 select agent คือ agent ที่มี risk สูงสุดต่อการนำไปใช้ผิดโดยเจตนา และมีศักยภาพสำคัญที่จะก่อความสูญเสียจำนวนมาก หรือผลร้ายแรงต่อเศรษฐกิจ โครงสร้างพื้นฐานที่สำคัญ หรือความเชื่อมั่นของสาธารณะ · Tier 1 agent เป็นภัยรุนแรงต่อสุขภาพและความปลอดภัยของสาธารณะ</b> ${S.h}</li>
 <li>specimen: <b>botulinum neurotoxin ถูกกำหนดเป็น Tier 1 select agent · Yersinia pestis ถูกกำหนดเป็น Tier 1 select agent ด้วย</b> ${S.h}</li>
 <li>และสิ่งที่ laboratory ทั่วไปควรทำ: <b>laboratory ระดับ sentinel ระบุ isolate Yersinia pestis ที่ต้องสงสัยแล้วส่งต่อ specimen ไปยัง reference laboratory เพื่อการทดสอบยืนยัน · ในสหรัฐอเมริกาควรปรึกษาและให้ specialized reference laboratory มีส่วนร่วมเสมอในการพยายามระบุชนิดและทดสอบความไวต่อยาของ Francisella tularensis</b> ${S.h}</li></ul>
 <h3>Personal protective equipment at the bedside</h3><ul>
 <li>specimen ที่ตารางของ Harrison ให้: <b>แนะนำ standard precaution สำหรับ infection control และ prevention ในคลินิก · ควรใช้ prevention ใบหน้าด้วย goggle หรือ face shield และ medical mask ที่กันของเหลว ในหัตถการที่มี risk ของการกระเด็นจาก body fluid ที่อาจติด organism</b> ${S.h}</li>
 <li>และเมื่อใดจึงต้องการ respirator: <b>เฉพาะหัตถการที่มี risk สูงมากของการเกิด aerosol ที่อาจมี Francisella tularensis ที่ยังมีชีวิต เช่นการระบาย pus จาก abscess ด้วยการใช้แรงดันสูง หรืองานชันสูตรด้วย instrument หมุน จึงต้องการ prevention ทางเดินหายใจด้วย N95 mask</b> ${S.h}</li>
 <li>และสิ่งที่ไม่ต้องทำ: <b>patient tularemia ไม่ต้องถูกแยก เพราะไม่มีการส่งต่อจากคนสู่คน</b> ${S.h}</li>
 <li>และ postexposure prophylaxis: <b>แนะนำสำหรับการได้รับ risk สูง ซึ่งรวมการทำหัตถการที่สร้าง aerosol กับ culture Francisella tularensis นอก biologic safety cabinet หรือการจัดการสัตว์ที่ติด organism · มีข้อมูลในคนอย่างกว้างขวางแสดงว่า doxycycline ได้ผล</b> ${S.h}</li></ul>`});

SEC.push({id:"vector-control",k:"d",t:"Principles of vector control",mm:"Breaking the cycle",leg:[],
notes:()=>`<h3>Four points where a cycle can be broken</h3><ul>
 <li>จุดแรกคือ<b>ตัดการสัมผัสระหว่างคนกับ vector</b> · มาตรการที่ตำราใช้ซ้ำทุกบทคือมุ้งลวด มุ้ง เสื้อผ้าป้องกันที่รัดกระชับรอบข้อเท้า ข้อมือ เอวกับคอ และสารไล่แมลงเช่น DEET ${S.mu}</li>
 <li>จุดที่สองคือ<b>ลดประชากร vector ที่แหล่งเพาะพันธุ์</b> · <b>มาตรการควบคุม mosquito ที่ใช้ insecticide ได้ผลในบางพื้นที่</b> ${S.mu}</li>
 <li>และเหตุที่บางครั้งทำไม่ได้: <b>blackfly เพาะพันธุ์ในลำธารที่ไหลเชี่ยว ซึ่งทำให้การควบคุมหรือกำจัดด้วย insecticide แทบเป็นไปไม่ได้ เพราะสารเคมีถูกชะออกจาก egg กับ larva อย่างรวดเร็ว</b> ${S.mu}</li>
 <li>และทางออกในกรณีนั้น: <b>การควบคุมทาง biologic บางรูปอาจลดการสืบพันธุ์ของ fly และการส่งต่อ disease</b> ${S.mu}</li>
 <li>จุดที่สามคือ<b>กำจัด intermediate host ที่ไม่ใช่ insect</b> · สำหรับ fluke คือ <b>molluscicide เช่น copper sulfate ซึ่งลดประชากร snail ได้บ้าง</b> ${S.mu}</li>
 <li>และจุดที่สี่คือ<b>ลดจำนวน parasite ในคน จนไม่มีอะไรให้ vector พาต่อ</b> · <b>การกด microfilaria ที่ skin ด้วย ivermectin ลดการส่งต่อ disease ที่มีพาหะนี้ จึงอาจทำให้ mass chemotherapy เป็นกลยุทธ์ที่สำเร็จใน prevention onchocerciasis</b> ${S.mu}</li></ul>
 <h3>Why some cycles resist every measure</h3><ul>
 <li>เหตุแรกคือ<b>animal reservoir</b> · <b>การควบคุม Brugia malayi ยากกว่า Wuchereria bancrofti เพราะมี disease ใน animal reservoir</b> ${S.mu}</li>
 <li>และ<b>การมี disease ใน animal reservoir เช่นลิงจำกัดความเป็นไปได้ในการควบคุม Loa loa</b> ${S.mu}</li>
 <li>เหตุที่สองคือ<b>ประชากรคนที่ย้ายถิ่นและโครงการพัฒนา</b> · <b>ปัญหาพื้นฐานของโครงการชลประทานเช่นการสร้างเขื่อน ประชากรคนที่ย้ายถิ่น และ reservoir host หลายตัว ทำให้ prevention กับควบคุม Schistosoma haematobium ยากอย่างยิ่ง</b> ${S.mu}</li>
 <li>และข้อสังเกตที่ควรจำ: <b>schistosomiasis อาจถือเป็น disease ของความก้าวหน้าทางเศรษฐกิจ เพราะการพัฒนาโครงการชลประทานขนาดใหญ่ในพื้นที่ทะเลทรายกับเขตร้อนทำให้คนที่ติด organism กับ snail กระจายไปยังพื้นที่ที่ก่อนหน้านี้ไม่มี disease</b> ${S.mu}</li>
 <li>เหตุที่สามคือ<b>การเคลื่อนย้ายของ host ตามธรรมชาติ</b> · <b>การควบคุม cercarial dermatitis ยากเพราะการย้ายถิ่นของนกและการเคลื่อนย้าย snail ที่ยังมีชีวิตจากทะเลสาบหนึ่งไปอีกแห่ง</b> ${S.mu}</li>
 <li>และเหตุที่สี่คือ<b>resistance</b> · <b>การควบคุมการมี bedbug ยากขึ้นเพราะการเกิด resistance ต่อ insecticide ที่ใช้กันทั่วไป</b> ${S.mu}</li></ul>
 <h3>The one disease this nearly eradicated</h3><ul>
 <li>specimen ความสำเร็จ: <b>ความพยายามอย่างต่อเนื่องและเข้มข้นของ WHO รัฐบาลท้องถิ่นและองค์กรมนุษยธรรมอื่นลดอัตราการเกิด dracunculiasis ต่อปีลงมากกว่า 99% ในช่วงหลัง · จาก 20 ประเทศที่มี disease endemic ในกลางทศวรรษ 1980 เหลือเพียง 2 ประเทศที่รายงานรายใหม่ในปี 2019</b> ${S.mu}</li>
 <li>และสิ่งที่ทำให้มันเป็นไปได้: วงจรของ Dracunculus medinensis ขึ้นกับ<b>การดื่มน้ำนิ่งที่มี Cyclops</b> เท่านั้น จึงมีจุดตัดที่ชัดจุดเดียว ${S.mu}</li>
 <li>และสิ่งที่ยังขัดขวาง: <b>ความไม่สงบทางการเมืองกับสงคราม และการพบ infection ใน canine กับการส่งต่อผ่านการกินเนื้อจาก paratenic host เช่น fish กับกบ ทำให้การกำจัดซับซ้อนขึ้นมาก</b> ${S.mu}</li></ul>`});

SEC.push({id:"emerging",k:"d",t:"Emerging infections and One Health",mm:"Where new pathogens come from",leg:[],
notes:()=>`<h3>What an emerging infection does to practice</h3><ul>
 <li>ปัญหาหลัก: <b>disease ที่เพิ่งปรากฏและที่กลับมาปรากฏสร้างความท้าทายต่อ travel ระหว่างประเทศ</b> ${S.h}</li>
 <li>และสิ่งที่ยากที่สุด: <b>ระหว่าง outbreak ของ infection ที่ใหม่หรือเพิ่งปรากฏ ข้อมูลอาจมีจำกัดหรือเปลี่ยนอย่างรวดเร็ว</b> ${S.h}</li>
 <li>specimen ที่ตำราใช้: <b>outbreak ใหญ่ของ COVID-19 ในปี 2020 outbreak ของ Ebola virus disease ในแอฟริกาตะวันตกกับแอฟริกากลางเมื่อไม่นานนี้ และการปรากฏของ Zika ในทวีปอเมริกาในปี 2015 ถึง 2016</b> ${S.h}</li>
 <li>และรูปที่สองของการปรากฏ: <b>การรบกวน travel อย่างมีนัยสำคัญเกิดได้เมื่อมี outbreak ของ infection ที่รู้จักดีอยู่แล้วในพื้นที่ที่ก่อนหน้านี้ไม่ได้รับผลกระทบ เช่น outbreak ของ yellow fever ในบราซิลตะวันออกเฉียงใต้ปี 2017 ถึง 2018 ซึ่งรวมเขตมหานครรีโอเดจาเนโรกับเซาเปาโล ซึ่งเป็นสองจุดหมาย travel หลักที่ก่อนหน้านี้ไม่ได้แนะนำการให้ vaccine</b> ${S.h}</li>
 <li>และสิ่งที่แพทย์ทำได้: <b>ผู้ให้คำแนะนำ traveler ช่วยให้เขาตัดสินใจอย่างมีข้อมูลได้ด้วยการทบทวน travel health notice รายงาน surveillance และ risk ที่อาจมีต่อ traveler อย่างรอบคอบ · บางรายอาจได้รับคำแนะนำไม่ให้เดินทางไปพื้นที่บางแห่งเมื่อ risk มีนัยสำคัญ</b> ${S.h}</li></ul>
 <h3>One Health and the resistance reservoir</h3><ul>
 <li>ที่มาของ resistance ที่อยู่นอก hospital: <b>แหล่งของ bacteria ที่ดื้อยาและของ resistance gene บน mobile genetic element มีอยู่ใน agriculture การผลิตอาหารและ pet และมีศักยภาพที่จะเข้าสู่คน</b> ${S.h}</li>
 <li>และผลที่ตามมา: <b>การใช้ antibiotic ในสภาพแวดล้อมเหล่านี้จึงขยายแหล่งของ resistance และเพิ่มโอกาสที่คนจะได้รับ</b> ${S.h}</li>
 <li>และกรอบที่ใช้แก้: <b>การแทรกแซงทางสาธารณสุขที่จัดการประเด็นเหล่านี้ใช้แนวทาง One Health</b> ${S.h}</li>
 <li>และด้านที่เป็น instrument: <b>บริษัทวินิจฉัยหลายแห่งกำลังพัฒนาเทคโนโลยีใหม่สำหรับการตรวจ resistance กับความไวต่อยาอย่างรวดเร็ว เพื่อให้เลือก antimicrobial ที่เหมาะสมได้เร็วขึ้นในการดำเนินโรค ซึ่งเป็น instrument สำคัญของ antimicrobial stewardship program</b> ${S.h}</li>
 <li>และด้านนโยบาย: <b>องค์การอาหารและยาของสหรัฐอเมริการวมถึงหน่วยงานในประเทศอื่นได้พัฒนาแรงจูงใจและเส้นทางกำกับดูแลที่เอื้อต่อการอนุมัติยา ซึ่งบริษัทยาใช้เพื่อพัฒนา antimicrobial ที่มุ่ง pathogen ที่ดื้อยาเฉพาะตัวได้</b> ${S.h}</li></ul>
 <h3>The same pressure inside the hospital</h3><ul>
 <li>ที่ bacteria: <b>การใช้ antimicrobial อย่างไม่เหมาะสมและปัจจัยอื่นนำไปสู่การคัดเลือก bacteria ที่ดื้อ antimicrobial หลายตัวซึ่งรักษาไม่ได้</b> ${S.mu}</li>
 <li>ที่ fungi: <b>เหมือน bacteria คือการใช้ antifungal agent อย่างกว้างขวางใน hospital ทำให้เกิด yeast กับ mold ที่แสดง resistance ทั้งแบบที่มีอยู่เดิมและแบบที่ได้มา ต่อ antifungal agent หลาย class</b> ${S.mu}</li>
 <li>และที่ parasite: <b>มี treatment สำหรับ parasite บางตัวแต่ไม่ทุกตัว และการเกิด resistance ต่อ antiparasitic agent ทำให้ prevention กับ treatment infection จาก parasite หลายโรคซับซ้อนขึ้น</b> ${S.mu}</li></ul>`});

SEC.push({id:"four-questions",k:"d",t:"Exogenous versus endogenous infection",mm:"The four questions",leg:[],
draw:()=>tbl(["Question","What it decides"],[
 ["เป็น infection หรือไม่","แยก infection จากโรคอื่น · ภาพที่พบหลายอย่างเกิดจาก inflammatory response ซึ่ง syndrome อื่นก็ก่อได้"],
 ["infection อยู่ที่ไหน","ให้เงื่อนงำว่า microbe ตัวใดเป็นเหตุ และสำคัญต่อการเลือก antimicrobial ที่ไปถึง tissue นั้น"],
 ["microbe ตัวใดเป็นเหตุ และก่อโรคอย่างไร","เป็นเนื้อหาหลักของวิชานี้ · นำไปสู่การเลือก confirmatory test"],
 ["ควรรักษาหรือไม่ และถ้ารักษา อะไรดีที่สุด","การเลือกยาและการตัดสินใจไม่รักษา"]]),
notes:()=>`<h3>Where the organism came from</h3><ul>
 <li>กลุ่มที่ก่อโรคเสมอ: <b>organism ค่อนข้างน้อยที่จัดว่าก่อโรคเสมอ เช่น rabies virus, Bacillus anthracis, Shigella และ Sporothrix schenckii</b> ${S.mu}</li>
 <li>และกลุ่มที่ก่อโรคตามเงื่อนไข: <b>บางตัวก่อ disease เฉพาะภายใต้สภาพที่กำหนดชัดหรือภายใต้เงื่อนไขบางอย่าง เช่น opportunistic infection ของผู้ที่ภูมิคุ้มกันบกพร่อง</b> ${S.mu}</li>
 <li>exogenous infection: <b>disease บางโรคเกิดเมื่อคนได้รับ organism จากแหล่งภายนอก ซึ่งเรียกว่า exogenous infection เช่น influenza virus, Clostridium tetani, Neisseria gonorrhoeae, Coccidioides immitis และ Entamoeba histolytica</b> ${S.mu}</li>
 <li>และข้อที่สำคัญกว่าในทางคลินิก: <b>disease ของคนส่วนใหญ่เกิดจาก organism ของ microbial flora ของคนนั้นเองที่แพร่ไปยังตำแหน่งที่ปกติปลอดเชื้อ เช่น blood, brain, lung และ peritoneal cavity ซึ่ง disease จึงเกิดขึ้นได้ · เรียกว่า endogenous infection</b> ${S.mu}</li>
 <li>และสิ่งที่ข้อนี้เชื่อมกับหัวข้อแรกของบทนี้: endogenous infection เป็นเหตุให้ <b>microbiome</b> ไม่ใช่เรื่องรอบข้าง แต่เป็นแหล่งของ pathogen ที่พบบ่อยที่สุดในทางคลินิก</li></ul>
 <h3>One organism, many diseases and the reverse</h3><ul>
 <li>แบบหนึ่งต่อหนึ่ง: <b>infection บางโรคก่อ disease เดียวที่กำหนดชัด ซึ่งมักเกิดจากการทำงานของ virulence factor เช่น toxin ของ Clostridium tetani ที่ก่อ tetanus</b> ${S.mu}</li>
 <li>และแบบหนึ่งต่อหลาย: <b>ตัวอื่นก่อ disease ได้หลายรูป เช่น Staphylococcus aureus ก่อ endocarditis, pneumonia, wound infection และ food poisoning</b> ${S.mu}</li>
 <li>และแบบหลายต่อหนึ่ง: <b>disease เดียวกันอาจเกิดจาก microbe ต่างกันได้ เช่น meningitis เกิดจาก virus, bacteria, fungi และ parasite</b> ${S.mu}</li>
 <li>และ bacteria โดยเฉพาะ: <b>disease จาก bacteria มักถูกกำหนดโดย virulence factor ของ microbe · สำหรับบางตัวเป็น relationship หนึ่งต่อหนึ่ง เช่น Corynebacterium diphtheriae, Vibrio cholerae และ Clostridium botulinum ที่สร้าง toxin · สำหรับตัวอื่น disease อาจเกิดจากการตั้งรัง จากผลพลอยได้ที่เป็นพิษ หรือจาก immune กับ inflammatory response ต่อ microbe</b> ${S.mu}</li></ul>
 <h3>What the laboratory needs from the clinician</h3><ul>
 <li>ข้อที่กำหนดคุณภาพผลทุกอย่าง: <b>การทดสอบวินิจฉัยหลายอย่างต้องใช้ specimen ที่ยังมีชีวิต และคุณภาพของผลขึ้นกับคุณภาพของ specimen ที่เก็บจาก patient วิธีที่มันถูกขนส่งจาก patient ถึง laboratory และเทคนิคที่ใช้แสดง microbe ใน specimen</b> ${S.mu}</li>
 <li>และข้อที่สอง: <b>specimen ที่เก็บต้องเป็นตัวแทนของตำแหน่งที่ติด organism และไม่ถูกปนเปื้อนระหว่างการเก็บด้วย organism อื่นที่ตั้งรังบนผิว skin กับ mucosa</b> ${S.mu}</li>
 <li>susceptibility testing: <b>การหาความไวต่อ antimicrobial ต้องใช้ microbe ที่ยังมีชีวิตและเป็นตัวแทน ซึ่งทำให้บริสุทธิ์จาก specimen ทางคลินิก · การทราบ concentration ต่ำสุดที่ยับยั้งหรือที่ฆ่าได้สำหรับยาจำเพาะสำคัญต่อการสั่ง treatment ที่ดีที่สุด</b> ${S.mu}</li>
 <li>และสิ่งที่เปลี่ยนไป: <b>ขั้นตอนสำหรับการวิเคราะห์ genome กับ antigen ถูกลงและมีให้ใช้กับ pathogen มากขึ้น · ขั้นตอนเหล่านี้อาจไม่ต้องใช้ specimen ที่ยังมีชีวิต · assay เหล่านี้ sensitive กับ specific มากและเร่งการวิเคราะห์ได้</b> ${S.mu}</li>
 <li>และสิ่งที่ยังต้องรู้คู่กัน: <b>นอกจากทราบการทดสอบที่เหมาะสมที่สุดสำหรับ microbe หรือ syndrome หนึ่ง ยังสำคัญที่จะทราบข้อจำกัด sensitivity และ specificity ของการทดสอบนั้น</b> ${S.mu}</li>
 <li>และตัวช่วยคัดกรองเบื้องต้น: <b>infection จาก bacteria มักมาพร้อมการเพิ่มของระดับ C-reactive protein กับ procalcitonin ใน serum ซึ่งเป็น composition ของ inflammatory response</b> ${S.mu}</li></ul>`});

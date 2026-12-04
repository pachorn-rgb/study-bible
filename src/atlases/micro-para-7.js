//@include _micro-helpers.js
Object.assign(S,{mu:'<b class="sbb murray">Mu</b>'});
Object.assign(GN,{a:"How arthropods cause disease",b:"Arachnida",c:"The bloodsucking insects",d:"Bites, stings and maggots"});

/* ===================================================================
 Arthropods — Murray ch 77.
 =================================================================== */

SEC.push({id:"arthropod-group",k:"a",t:"Arthropods in medicine",mm:"Four ways they harm",leg:[],
draw:()=>tbl(["Arthropod","Agent transmitted","Disease"],[
 ["Ixodes tick","Borrelia burgdorferi และ Babesia","Lyme disease และ babesiosis"],
 ["Dermacentor tick","Rickettsia rickettsii, Francisella tularensis, Coxiella burnetii","Rocky Mountain spotted fever, tularemia, Q fever"],
 ["Amblyomma americanum และ Dermacentor variabilis","Ehrlichia","ehrlichiosis"],
 ["Amblyomma tick ใน Africa","Rickettsia africae","African tick bite fever"],
 ["Ornithodoros soft tick","Borrelia","relapsing fever"],
 ["Leptotrombidium chigger","Orientia tsutsugamushi","scrub typhus หรือ tsutsugamushi fever"],
 ["Anopheles mosquito","Plasmodium","malaria"],
 ["Aedes aegypti","yellow fever virus และ dengue virus","yellow fever และ dengue"],
 ["Culicoides biting midge","filaria","filariasis"],
 ["Phlebotomine sandfly","Leishmania","leishmaniasis"],
 ["Simulium blackfly","Onchocerca volvulus","onchocerciasis"],
 ["tsetse fly","Trypanosoma brucei","African trypanosomiasis"],
 ["Pediculus humanus หรือ body louse","Rickettsia prowazekii, Bartonella quintana, Borrelia","epidemic typhus, trench fever, relapsing fever"],
 ["flea","Yersinia pestis และ Rickettsia typhi","plague และ murine typhus"],
 ["triatomid bug","Trypanosoma cruzi","Chagas disease"]]),
notes:()=>`<h3>Four separate mechanisms</h3><ul>
 <li>ทางแรกและสำคัญที่สุดคือเป็น <b>vector</b> · <b>insect อาจเป็น vector ของ pathogen ที่เป็น bacteria, virus, protozoa และ metazoa จำนวนมาก</b> ${S.mu}</li>
 <li>และมีสองแบบ: <b>insect บางตัวเป็นเพียง mechanical vector ที่พา pathogen ไป ขณะที่ใน insect ตัวอื่น pathogen เพิ่มจำนวนหรือเจริญตามวงจรภายใน insect host</b> ${S.mu}</li>
 <li>ทางที่สองถึงสี่คือ arthropod เป็น pathogen เอง: <b>insect ก่อ disease เองได้ ด้วยการบาดเจ็บทางกลจาก bite การบาดเจ็บทางเคมีจากการฉีด toxin และ allergic reaction ต่อสารที่ส่งเข้ามาจาก bite หรือ sting</b> ${S.mu}</li>
 <li>และทางที่ห้าที่แยกออกมาเป็นหัวข้อของตัวเองคือ arthropod ที่เข้าไปอยู่ในตัวคนโดยตรง คือ scabies mite, Tunga penetrans และ maggot ที่ก่อ myiasis</li></ul>
 <h3>The two classes that matter</h3><ul>
 <li>Arachnida ได้แก่ spider, scorpion, mite และ tick · <b>mite เป็น arthropod ขนาดเล็กแปดขาที่มี body คล้ายถุงและไม่มี antenna</b> ${S.mu}</li>
 <li>และลักษณะของ tick: <b>ระบุ adult tick ได้จากการเห็นว่า body แบนจากหลังไปท้อง มีขาสี่คู่ และไม่เห็นการแบ่งปล้อง</b> ${S.mu}</li>
 <li>Hexapoda หรือ Insecta: <b>insect หรือ hexapod เป็น class ที่ใหญ่ที่สุดและสำคัญที่สุดในบรรดา class ของ arthropod คิดเป็นราว 70% ของ species สัตว์ที่รู้จักทั้งหมด</b> ${S.mu}</li>
 <li>สมาชิก: <b>insect รวมสัตว์เช่น mosquito, fly, flea, louse, cockroach, bee, wasp, beetle และ moth เป็นเพียงบางส่วน</b> ${S.mu}</li>
 <li>โครงร่าง: <b>body insect แบ่งเป็นสามส่วนคือ head, thorax และ abdomen และมี antenna หนึ่งคู่ ขาสามคู่ และ wing หนึ่งหรือสองคู่หรือไม่มี wing เลย</b> ${S.mu}</li>
 <li>และกฎที่ใช้คาดเดาความสำคัญทางการแพทย์: <b>ความสำคัญทางการแพทย์ของ insect ใดสัมพันธ์กับวิถีชีวิตของมัน โดยเฉพาะ mouthpart กับนิสัยการกิน</b> ${S.mu}</li>
 <li>และ<b>มี insect มากกว่า 30 order แต่กล่าวเฉพาะ order ที่สำคัญทางการแพทย์</b> ${S.mu}</li>
 <li>ข้อสังเกตทาง taxonomy: <b>Pentastomida ปัจจุบันผู้เชี่ยวชาญบางคนถือว่าเป็น subclass ภายใน Crustacea</b> ${S.mu}</li></ul>
 <h3>How to use the vector table</h3><ul>
 <li>กฎที่ใช้สอบได้: ถามว่า<b>patient ถูกอะไรกัดและที่ไหน</b> แล้วตารางให้ pathogen · tick ในป่า North America ให้ rickettsia กับ Borrelia · mosquito ใน the tropics ให้ Plasmodium กับ arbovirus · sandfly ให้ Leishmania · blackfly ที่ลำธารเชี่ยวให้ Onchocerca</li>
 <li>และกลุ่มที่ต้องแยกให้ชัด: <b>louse สามตัวต่างกัน แต่เฉพาะ body louse ที่สำคัญทางการแพทย์ในฐานะ vector ของ rickettsia ของ typhus กับ trench fever และ vector ของ spirochete ของ relapsing fever</b> ${S.mu}</li>
 <li>และ flea มีสองบทบาท: <b>flea สำคัญทั้งในฐานะ vector ของ plague กับ murine typhus และในฐานะ intermediate host ของ tapeworm ของ dog คือ Dipylidium caninum และของ rodent คือ Hymenolepis species ที่บางครั้งติดคน</b> ${S.mu}</li></ul>`});

SEC.push({id:"spiders",k:"b",t:"Spiders — Latrodectus and Loxosceles",mm:"Two venoms",leg:[],
draw:()=>tbl(["Feature","Latrodectus mactans","Loxosceles species"],[
 ["Common name","black widow spider","brown recluse spider"],
 ["Marking","body ดำเงาทรงกลม มีรูปนาฬิกาทรายสีส้มหรือแดงที่ด้านท้อง","รอยรูปซอหรือไวโอลินสีเข้มบนหลังของ cephalothorax และ eye หกดวงเรียงสามคู่"],
 ["Venom","potent peripheral neurotoxin","necrotoxin ที่อาจมีฤทธิ์ hemolytic ด้วย"],
 ["Which sex bites","เฉพาะ female","ทั้ง male และ female"],
 ["Local lesion","ปวดแหลมทันที บวมน้อยหรือไม่บวม","ไม่ปวดตอนแรก แล้วเกิด bleb และ necrosis ที่ลามต่อ"],
 ["Systemic syndrome","muscular cramp, boardlike abdomen","intravascular coagulation และ hemolysis หรือ visceral loxoscelism"],
 ["Mortality","ราว 4% ถึง 5%","รายส่วนใหญ่ไม่มีผลร้าย"]]),
notes:()=>`<h3>Latrodectus mactans — the neurotoxin</h3><ul>
 <li>ที่ยืน: <b>systemic arachnidism เกิดจาก tarantula กับ black widow spider เป็นหลัก</b> ${S.mu}</li>
 <li>และ tarantula: <b>tarantula ใน family Theraphosidae เป็น spider ขนาดใหญ่มีขนของ the tropics และ subtropics · มีความสำคัญน้อยเพราะไม่ค่อยดุและเลี่ยงที่อยู่ของคน · bite ก่อ pain รุนแรงและช่วงกระวนกระวาย ตามด้วยซึมและง่วง</b> ${S.mu}</li>
 <li>region: <b>black widow spider หรือ Latrodectus mactans กระจายกว้างใน the United States ภาคใต้กับภาคตะวันตก · Latrodectus species ที่เกี่ยวข้องพบในเขตอบอุ่นและ the tropics ของทุกทวีป แต่ไม่มีตัวใดอยู่ในบ้านเป็นหลัก exposure กับคนจึงจำกัด</b> ${S.mu}</li>
 <li>การจำตัว: <b>spider female จำได้ง่ายจากการมี abdomen ทรงกลมเงาสีดำที่มีรอยรูปนาฬิกาทรายสีส้มหรือแดงเป็น characteristic ที่ด้านท้อง · female ยาว 5 ถึง 13.5 มิลลิเมตร แต่ male เล็กกว่ามาก</b> ${S.mu}</li>
 <li>venom: <b>venom ของ black widow spider เป็น peripheral neurotoxin ที่แรง ซึ่งส่งผ่านโครงสร้างคล้ายขากรรไกรคู่หนึ่งหรือ chelicera</b> ${S.mu}</li>
 <li>และข้อสำคัญ: <b>เฉพาะ Latrodectus female ที่อันตรายต่อคน · male ที่เล็กและอ่อนแรงกัดได้ไม่มีผล</b> ${S.mu}</li>
 <li>ลำดับ symptom: <b>เหมือนรายที่ได้รับ venom ส่วนใหญ่คือ clinical picture ขึ้นกับปริมาณ venom ที่ฉีด site ที่ถูกกัด และอายุ น้ำหนักกับความไวของ patient</b> ${S.mu}</li>
 <li>และ<b>หลังถูกกัดไม่นานมีปวดแหลมแต่บวมน้อยหรือไม่บวมทันที ตามด้วยแดง บวมและแสบร้อนเฉพาะที่</b> ${S.mu}</li>
 <li>symptom systemic: <b>มักเกิดภายในหนึ่ง hour หลังถูกกัดและได้แก่ muscular cramp เจ็บอก คลื่นไส้ อาเจียน เหงื่อแตก การเกร็งของ intestine และความผิดปกติของการมองเห็น</b> ${S.mu}</li>
 <li>และสัญญาณที่จำเพาะที่สุด: <b>abdominal tetanic cramp ที่ทำให้ท้องแข็งเหมือนกระดานเป็น characteristic อย่างมาก และอาจเลียนภาพของ acute surgical abdomen</b> ${S.mu}</li>
 <li>ปลายทาง: <b>symptom เฉียบพลันมักทุเลาภายใน 48 hour แต่ในรายรุนแรง paralysis กับ coma อาจมาก่อน cardiac หรือ respiratory failure · mortality rate จากการถูก black widow spider กัดประมาณ 4% ถึง 5%</b> ${S.mu}</li></ul>
 <h3>Loxosceles — the necrotoxin</h3><ul>
 <li>รูปร่าง: <b>ขนาดกลาง ยาว 5 ถึง 10 มิลลิเมตร มีขาค่อนข้างยาว และมีสองลักษณะที่ใช้แยก คือรอยรูปซอหรือไวโอลินสีเข้มบนด้านหลังของ cephalothorax และ eye หกดวงเรียงเป็นสามคู่เป็นครึ่งวงกลม</b> ${S.mu}</li>
 <li>venom: <b>venom ที่ฉีดโดย spider female หรือ male เป็น necrotoxin ซึ่งอาจมีฤทธิ์ hemolytic ด้วย และก่อ lesion แบบ necrosis ที่มีการทำลาย tissue ลึก</b> ${S.mu}</li>
 <li>region: <b>พบ Loxosceles สี่ species ใน the Americas · Loxosceles reclusa พบใน the United States ภาคใต้กับภาคกลาง, Loxosceles arizonica ในรัฐตะวันตก และ Loxosceles laeta ใน South America</b> ${S.mu}</li>
 <li>ที่อยู่: <b>Loxosceles reclusa พบนอกบ้านในกองฟืนกับเศษซากในภูมิอากาศอุ่น และในห้องใต้ดินหรือห้องเก็บของในเขตเย็นกว่า · Loxosceles laeta พบในตู้ clothing และมุมห้อง · คนถูกกัดเฉพาะเมื่อ spider ถูกคุกคามหรือรบกวน</b> ${S.mu}</li>
 <li>ลำดับ symptom: <b>ตอนแรก bite ของ Loxosceles มักไม่ปวด แต่หลาย hour ต่อมาอาจเกิดคัน บวมและเจ็บใน area ที่ถูกกัด · มักเกิด vesicle หรือ bleb ที่ site นั้น</b> ${S.mu}</li>
 <li>symptom systemic: <b>symptom ทั่วร่างกายไม่ปกติ แต่เมื่อมีอาจได้แก่หนาวสั่น ปวดศีรษะและคลื่นไส้</b> ${S.mu}</li>
 <li>และสิ่งที่ตามมา: <b>ภายใน 3 ถึง 4 วัน bleb หลุด และอาจตามด้วย ulceration กับ necrosis ที่แผ่เป็นรัศมี ซึ่งไม่หายแต่ลามต่อไปเป็น week หรือเป็น month</b> ${S.mu}</li>
 <li>และ syndrome ที่ถึงชีวิต: <b>intravascular coagulation กับ hemolysis อาจเกิดและมาพร้อม hemoglobinuria กับ cardiac และ renal failure · hemolytic syndrome นี้อาจคุกคามชีวิตและพบบ่อยกว่าหลังถูก Loxosceles laeta กัด · ใน South America เรียก syndrome นี้ว่า visceral loxoscelism</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li>ข้อจำกัด: <b>แยก species ของ spider จากลักษณะของ lesion อย่างเดียวไม่ได้ แต่ working diagnosis มักตั้งจากการเกิด bleb รอบรอยเจาะและธรรมชาติของ lesion ที่กำลังดำเนินไป</b> ${S.mu}</li>
 <li>และกับดักที่ควรรู้: <b>lesion ของ skin ที่เป็น necrosis มักถูกจัดว่าเป็น loxoscelism แม้ไม่ทราบว่ามี species ที่เหมาะสมใน region นั้น · มีการพัฒนา ELISA เพื่อยืนยัน diagnosis ของการถูก brown recluse spider กัด แต่ยังไม่มีใช้กว้าง</b> ${S.mu}</li>
 <li>treatment: <b>treatment การถูก brown recluse spider กัดแตกต่างกันและขึ้นกับ severity ของปฏิกิริยา necrosis · การถูกกัดส่วนใหญ่ใน the United States ไม่มีผลร้ายและไม่ต้องรักษาจำเพาะ</b> ${S.mu}</li>
 <li>และสิ่งที่ควรทำ: <b>การล้างแผล การให้ tetanus prophylaxis และ antibiotic เพื่อป้องกัน secondary infection อาจมีข้อบ่งชี้ทั้งหมด</b> ${S.mu}</li>
 <li>จังหวะของการผ่าตัดที่ต้องจำ: <b>การหายมักไม่ซับซ้อน และไม่ควรทำ debridement หรือตัดออกเป็นเวลา 3 ถึง 6 week เพื่อให้การหายตามธรรมชาติเริ่มขึ้น · การตัดออกและการปลูก skin อาจจำเป็นในรายที่ยังไม่หายใน 6 ถึง 8 week</b> ${S.mu}</li>
 <li>และ steroid: <b>การให้ corticosteroid ทั่วร่างกายอาจมีประโยชน์ใน treatment hemolytic syndrome แต่มีค่าที่พิสูจน์แล้วน้อยใน prevention หรือรักษา necrosis ของ skin · antivenin ไม่มีใน the United States แต่ใช้ใน South America สำหรับ visceral loxoscelism</b> ${S.mu}</li></ul>`});

SEC.push({id:"scorpions",k:"b",t:"Scorpions",mm:"Two kinds of venom",leg:[],
notes:()=>`<h3>Structure</h3><ul>
 <li>รูปร่าง: <b>scorpion ทั่วไปมี body ยาว มีก้ามคล้ามคีมที่เห็นชัดหรือ pedipalp ที่ปลายด้านหน้าของ body ขาเดินสี่คู่ และ abdomen ที่แบ่งปล้องชัดซึ่งเรียวลงเป็น stinger กลวงโค้งคล้ายเข็มเรียกว่า aculeus</b> ${S.mu}</li>
 <li>การใช้: <b>เมื่อ scorpion ถูกรบกวน มันใช้ stinger เพื่อป้องกันตัว · ทั้ง male และ female ต่อยได้ · venom ถูกฉีดผ่าน stinger จาก venom gland สองต่อมใน abdomen</b> ${S.mu}</li>
 <li>และสัดส่วนที่อันตราย: <b>scorpion ส่วนใหญ่เจาะ skin ของคนไม่ได้หรือฉีด venom ไม่พอที่จะก่อ damage จริง แต่บาง species ก่อแผลที่ปวดซึ่งอาจทำให้เสียชีวิต</b> ${S.mu}</li></ul>
 <h3>Epidemiology</h3><ul>
 <li>region: <b>scorpion ที่ถือว่าอันตรายพบใน the United States ภาคตะวันตกเฉียงใต้ เม็กซิโกและเวเนซุเอลา · รวมถึงหลาย species ของ genus Centruroides ซึ่งเป็นเหตุของ death มากถึง 1,000 รายต่อปี</b> ${S.mu}</li>
 <li>และ<b>Tityus หลาย species ที่พบในตรินิแดด อาร์เจนตินา บราซิล กายอานาและเวเนซุเอลาก็สำคัญ · เด็กอายุน้อยกว่า 5 ปีมีโอกาสถูกต่อยถึงแก่ชีวิตมากที่สุด</b> ${S.mu}</li>
 <li>พฤติกรรม: <b>scorpion ออกหากินกลางคืน และกลางวันมันซ่อนอยู่ใต้ขอนไม้หรือหิน และในที่มืดชื้นอื่น</b> ${S.mu}</li>
 <li>และสิ่งที่อธิบายรายที่พบในบ้าน: <b>กลางคืนมันอาจเข้ามาในที่อยู่ของคน ซึ่งมันอาจซ่อนในรองเท้า ผ้าเช็ดตัว clothing และตู้</b> ${S.mu}</li></ul>
 <h3>Two toxins, two pictures</h3><ul>
 <li>ข้อตั้งต้น: <b>แม้ sting ของ scorpion หลายตัวค่อนข้างไม่เป็นพิษและก่อ symptom เฉพาะที่เท่านั้น sting อื่นอาจรุนแรงมาก · scorpion สร้าง venom สองแบบคือ neurotoxin และ hemorrhagic หรือ hemolytic toxin</b> ${S.mu}</li>
 <li>hemolytic toxin: <b>รับผิดชอบปฏิกิริยาเฉพาะที่ site ที่ถูกต่อย ได้แก่ปวดแสบร้อนที่แผ่เป็นรัศมี บวม สีเปลี่ยนและ necrosis</b> ${S.mu}</li>
 <li>neurotoxin: <b>ก่อปฏิกิริยาเฉพาะที่น้อยที่สุด แต่มีผลทั่วร่างกายที่รุนแรง ได้แก่หนาวสั่น เหงื่อแตก น้ำลายไหลมาก พูดและกลืนลำบาก muscle spasm, tachycardia และ seizure ทั่วร่างกาย</b> ${S.mu}</li>
 <li>และกลไกการตาย: <b>ในรายรุนแรง death อาจเกิดจาก pulmonary edema และ respiratory paralysis</b> ${S.mu}</li></ul>`});

SEC.push({id:"mites",k:"b",t:"Mites — Sarcoptes, Demodex and chiggers",mm:"Scabies",leg:[],
notes:()=>`<h3>Which mites matter</h3><ul>
 <li>กรอบใหญ่: <b>mite species จำนวนมากอยู่อิสระหรือสัมพันธ์กับ vertebrate อื่นเช่นนกกับ rodent และบางครั้งก่อ dermatitis ในคน</b> ${S.mu}</li>
 <li>และรายชื่อที่สำคัญจริง: <b>จำนวน mite ที่ถือเป็น parasite ของคนจริงหรือเป็นปัญหาทางการแพทย์จริงมีน้อยมาก และได้แก่ house mouse mite คือ Liponyssoides sanguineus, human itch mite คือ Sarcoptes scabiei, human follicle mite คือ Demodex folliculorum และ chigger mite คือ Leptotrombidium deliense หรือ Leptotrombidium akamushi</b> ${S.mu}</li></ul>
 <h3>Sarcoptes scabiei</h3><ul>
 <li>ชื่อโรค: <b>itch mite หรือ Sarcoptes scabiei ก่อ infectious skin disease ที่เรียกได้หลายชื่อคือ scabies, mange หรือ the itch</b> ${S.mu}</li>
 <li>รูปร่าง: <b>adult mite ยาวเฉลี่ย 300 ถึง 400 ไมโครเมตร body รูปไข่คล้ายถุง ซึ่งขาคู่ที่หนึ่งกับสองแยกห่างจากคู่ที่สามกับสี่ · body มีสันขวางขนานกันด้านหลัง มีหนามและขน</b> ${S.mu}</li>
 <li>พฤติกรรม: <b>adult mite เข้าไปใน skin สร้างอุโมงค์คดเคี้ยวในชั้นบนของ epidermis · mite female วาง egg ในอุโมงค์ใน skin และระยะ larva กับ nymph ที่เกิดขึ้นก็ขุดใน skin ด้วย</b> ${S.mu}</li>
 <li>และอายุ: <b>mite female อยู่และวาง egg กับ feces ในอุโมงค์ที่ epidermis ได้นานถึง 2 month</b> ${S.mu}</li>
 <li>site ที่ต้องตรวจ: <b>site ที่มันชอบอยู่คือร่องระหว่างนิ้วและร่องข้อพับเข่า area ข้อมือกับขาหนีบ และร่องใต้เต้านม</b> ${S.mu}</li>
 <li>และกลไกของ symptom: <b>การมี mite กับสารที่มันหลั่งก่อการคันอย่างรุนแรงใน area ที่เกี่ยวข้อง · mite เป็น obligate parasite และสืบต่อตัวเองใน host เดียวได้ไม่สิ้นสุด</b> ${S.mu}</li>
 <li>ระบาดวิทยา: <b>scabies กระจาย worldwide โดยประมาณความชุก worldwide ราว 300 ล้านราย</b> ${S.mu}</li>
 <li>transmission: <b>mite เป็น obligate parasite ของ pet กับคน แต่อาจอยู่รอดนอก host ได้เป็น hour ถึงเป็นวัน ซึ่งเอื้อต่อการแพร่ · transmission เกิดจาก exposure โดยตรงหรือ exposure วัตถุที่ปนเปื้อนเช่น clothing · transmission ทางเพศมีบันทึกไว้ชัดเจน</b> ${S.mu}</li>
 <li>และ<b>การแพร่ไป area อื่นของร่างกายเกิดจากการเกาและการย้าย mite ด้วยมือของผู้ที่เป็น · scabies อาจเกิดเป็น outbreak ในผู้ที่อยู่ในสภาพแออัด เช่น day care center, บ้านพักคนชรา military camp และ prison</b> ${S.mu}</li>
 <li>lesion: <b>lesion ที่ไม่ซับซ้อนดูเป็นอุโมงค์ใน skin ที่สั้นและนูนเล็กน้อย · ที่ปลายอุโมงค์มักมี vesicle ที่บรรจุ mite female</b> ${S.mu}</li>
 <li>และสิ่งที่ตามมา: <b>การคันอย่างรุนแรงมักนำไปสู่การถลอกของ skin จากการเกา ซึ่งทำให้เกิดสะเก็ดและ secondary bacterial infection</b> ${S.mu}</li>
 <li>ระยะฟักตัว: <b>patient มี symptom ครั้งแรกภายใน week ถึง month หลังได้รับ แต่ระยะฟักตัวอาจสั้นเพียง 1 ถึง 4 วันในผู้ที่ถูกทำให้ไวจากการได้รับก่อนหน้า</b> ${S.mu}</li>
 <li>และกลไก: <b>host hypersensitivity แบบล่าช้าหรือ type IV น่าจะมีบทบาทสำคัญในการกำหนด symptom ที่หลากหลายของ scabies</b> ${S.mu}</li>
 <li>รูปที่ต้องรู้: <b>ผู้ที่มีภูมิคุ้มกันบกพร่องบางรายอาจเกิดรูปแปรของ scabies ที่เรียกว่า Norwegian scabies ซึ่งมีลักษณะเป็น dermatitis ทั่วร่างกายที่มีสะเก็ดและการลอกเป็นวงกว้าง และมี mite หลายพันตัวใน epidermis</b> ${S.mu}</li>
 <li>diagnosis: <b>การ diagnose scabies ทางคลินิกอาศัย lesion ที่เป็น characteristic และการกระจายของมัน · diagnosis ที่แน่นอนขึ้นกับการแสดงให้เห็น mite ใน skin scraping</b> ${S.mu}</li>
 <li>วิธีขูดที่ถูกต้อง: <b>เพราะ adult mite พบบ่อยที่สุดในส่วนปลายของอุโมงค์ที่ยังใหม่ จึงควรขูดใน area เหล่านี้ · วาง scraping บนสไลด์ที่สะอาด ทำให้ใสด้วยการหยด potassium hydroxide 20% หนึ่งถึงสองหยด ปิด coverslip แล้วส่องด้วยกำลังขยายต่ำ</b> ${S.mu}</li>
 <li>และ<b>เมื่อมีประสบการณ์จะจำ mite กับ ova ได้ · skin biopsy อาจแสดง mite กับ ova ในชิ้น tissue ด้วย</b> ${S.mu}</li>
 <li>drug: <b>permethrin cream 5% ได้แทนที่ lindane lotion เป็น treatment ที่เลือกสำหรับ scabies · การทดลองทางคลินิกแสดงว่า permethrin ได้ผลกว่าและเป็นพิษน้อยกว่า lindane</b> ${S.mu}</li>
 <li>และทางเลือกอื่น: <b>ivermectin ทางปาก, crotamiton, สูตร sulfur 6%, benzyl benzoate และ tetraethylthiuram monosulfide · สองตัวสุดท้ายไม่มีใน the United States</b> ${S.mu}</li></ul>
 <h3>Demodex</h3><ul>
 <li>สอง species: <b>human follicle mite มีสอง species ของ genus Demodex คือ Demodex folliculorum กับ Demodex brevis</b> ${S.mu}</li>
 <li>รูปร่าง: <b>mite เหล่านี้เล็กมากคือ 0.1 ถึง 0.4 มิลลิเมตร มี body คล้าย worm ขาสั้นสี่คู่ และ abdomen ที่มีปล้องเป็นวง</b> ${S.mu}</li>
 <li>ที่อยู่: <b>Demodex folliculorum เป็น parasite ใน hair follicle ของใบหน้าของคนวัยผู้ใหญ่ส่วนใหญ่ ขณะที่ Demodex brevis พบใน sebaceous gland ของศีรษะกับ body</b> ${S.mu}</li>
 <li>ความชุก: <b>ผู้ใหญ่เกือบ 100% มี mite เหล่านี้อยู่</b> ${S.mu}</li>
 <li>และปัจจัยที่ทำให้มี symptom: <b>สุขอนามัยส่วนบุคคลที่ไม่ดี การสร้าง sebum ที่มากขึ้น hypersensitivity ต่อ mite และ immunosuppression อาจเพิ่มความไวของ host และทำให้ clinical picture ของการมี Demodex ชัดขึ้น · ผู้ที่มี mite เหล่านี้ส่วนใหญ่ยังไม่มี symptom</b> ${S.mu}</li>
 <li>และตัวอย่างที่อธิบายกลไก: <b>ในรายหนึ่งคุณสมบัติกด immune ของ tacrolimus เอื้อให้ follicular Demodex เพิ่มจำนวนมากเกิน ทำให้เกิด pustular dermatitis</b> ${S.mu}</li></ul>
 <h3>Chigger mites</h3><ul>
 <li>นิยาม: <b>chigger คือ larva ของ mite ใน family Trombiculidae · adult trombiculid mite อยู่ในหญ้ากับพุ่มไม้ และ larva ของมันคือ chigger โจมตีคนกับ vertebrate อื่น ก่อ dermatitis รุนแรง</b> ${S.mu}</li>
 <li>รูปร่าง: <b>larva มีขาสามคู่และปกคลุมด้วยขนแตกแขนงคล้ายขนนกที่เป็น characteristic · larva ดูเป็นจุดแดงเล็กจนแทบมองไม่เห็นที่เกาะอยู่บน skin ซึ่งมันใช้ mouthpart ที่มีตะขอดูดกินน้ำใน tissue</b> ${S.mu}</li>
 <li>site ที่ต้องตรวจ: <b>chigger มักเกาะ area skin ที่ clothing รัดหรือคับ เช่นข้อมือ ข้อเท้า รักแร้ ขาหนีบและแนวเอว · หลังกิน larva ที่อิ่มจะตกลงพื้นแล้วลอกคราบและเจริญเป็น nymph กับ adult</b> ${S.mu}</li>
 <li>species: <b>chigger ที่สำคัญใน North America ได้แก่ larva ของ Eutrombicula alfreddugesi กับ Eutrombicula splendens · ใน Europe species ที่สำคัญคือ harvest mite หรือ Trombicula autumnalis</b> ${S.mu}</li>
 <li>และบทบาทที่ต่างกันตามภูมิภาค: <b>chigger เป็นปัญหาเฉพาะของผู้ที่ทำกิจกรรมนอกบ้านเช่นผู้ตั้งแคมป์กับผู้ปิกนิก · ใน Europe กับ the Americas มันสัมพันธ์กับ lesion ที่คันอย่างรุนแรง แต่ใน Asia Australia และขอบแปซิฟิกตะวันตก มันเป็น vector ของ rickettsial disease คือ scrub typhus หรือ tsutsugamushi fever จาก Orientia tsutsugamushi</b> ${S.mu}</li>
 <li>symptom: <b>saliva ที่ฉีดเข้า skin ตอน mite เกาะก่อการคันอย่างรุนแรงกับ dermatitis · lesion ของ skin ดูเป็นรอยแดงเล็กที่ลุกลามเป็น papule และอาจคงอยู่เป็น week · อาจเห็น larva ของ mite อยู่กลาง area ที่แดงและบวม</b> ${S.mu}</li>
 <li>และ severity: <b>การระคายอาจรุนแรงจนก่อ fever และรบกวนการนอน · secondary bacterial infection ของ lesion ที่ถลอกอาจเกิดได้</b> ${S.mu}</li>
 <li>drug: <b>treatment dermatitis จาก chigger ส่วนใหญ่เป็นการบรรเทา symptom ประกอบด้วย antipruritic, antihistamine และ steroid · การใช้ insect repellent เช่น DEET อาจช่วยป้องกันในผู้ที่จะเข้าไปใน region ที่มี chigger</b> ${S.mu}</li></ul>`});

SEC.push({id:"ticks",k:"b",t:"Ticks",mm:"Hard and soft",leg:[],
notes:()=>`<h3>Hard versus soft</h3><ul>
 <li>ที่ยืน: <b>tick เป็น ectoparasite ที่ดูด blood ของ vertebrate หลายชนิดรวมถึงคน · tick เป็นพวกฉวยโอกาสมากกว่าจำเพาะต่อ host และมักดูด blood จากสัตว์ใหญ่กับเล็กหลายชนิด</b> ${S.mu}</li>
 <li>วงจรชีวิต: <b>tick มีวงจรชีวิตสี่ระยะคือ egg, larva, nymph และ adult · แม้ larva, nymph และ adult ดูด blood ทั้งหมด แต่ adult tick เป็นตัวที่มักกัดคน</b> ${S.mu}</li>
 <li>สอง family: <b>tick ประกอบด้วยสอง family ใหญ่คือ Ixodidae หรือ hard tick และ Argasidae หรือ soft tick</b> ${S.mu}</li>
 <li>soft tick: <b>มี body คล้ายหนังที่ไม่มี hard dorsal scutum และ mouthpart อยู่ด้านท้องซึ่งมองจากด้านบนไม่เห็น</b> ${S.mu}</li>
 <li>hard tick: <b>มี hard dorsal plate หรือ scutum และ mouthpart มองเห็นชัดจากด้านบน</b> ${S.mu}</li>
 <li>และความต่างที่สำคัญทางคลินิก: <b>soft tick ต่างจาก hard tick หลักที่พฤติกรรมการกิน คือ soft tick กินจนอิ่มในไม่กี่นาทีหรือมากที่สุดไม่กี่ hour ขณะที่ hard tick กินช้า โดยใช้ 7 ถึง 9 วันจึงอิ่ม</b> ${S.mu}</li></ul>
 <h3>Which tick, which disease</h3><ul>
 <li>region: <b>tick พบใน region ป่าและชนบท worldwide</b> ${S.mu}</li>
 <li>species ใน North America: <b>hard tick ที่สำคัญได้แก่ Dermacentor variabilis หรือ American dog tick, Dermacentor andersoni หรือ Rocky Mountain wood tick, Amblyomma americanum หรือ lone star tick, Rhipicephalus sanguineus หรือ brown dog tick และ Ixodes dammini หรือ deer tick</b> ${S.mu}</li>
 <li>และ disease ที่แต่ละตัวพา: <b>Rocky Mountain spotted fever จาก Dermacentor species, tularemia จาก Dermacentor species, Q fever จาก Dermacentor species, Lyme disease จาก Ixodes species, babesiosis จาก Ixodes species และ ehrlichiosis จาก Dermacentor variabilis กับ Amblyomma americanum</b> ${S.mu}</li>
 <li>soft tick: <b>soft tick ของ genus Ornithodoros ส่งต่อ spirochete ของ relapsing fever คือ Borrelia species ใน region จำกัดทางตะวันตก</b> ${S.mu}</li>
 <li>และ disease อื่น: <b>tick ยังเกี่ยวข้องกับ transmission infection เช่น Lyme disease, Rocky Mountain spotted fever, ehrlichiosis, Colorado tick fever, relapsing fever, tularemia, Q fever และ babesiosis</b> ${S.mu}</li>
 <li>และตัวอย่างที่กำลังสำคัญขึ้น: <b>African tick bite fever เป็น illness จาก Rickettsia africae ที่เพิ่งปรากฏเป็น disease ที่สำคัญในผู้เดินทางระหว่างประเทศ · vector คือ Amblyomma tick ซึ่งเป็น disease endemic ใน Africa ใต้สะฮารา</b> ${S.mu}</li>
 <li>ใครเสี่ยง: <b>โดยทั่วไปผู้ที่เสี่ยงต่อ exposure tick ทำกิจกรรมนอกบ้านใน region ป่า · exposure tick อาจเกิดระหว่างพักในกระท่อมชนบทที่มี rodent เล็กอาศัย ซึ่งมักเป็น host ของ tick และ ectoparasite อื่น</b> ${S.mu}</li></ul>
 <h3>Tick paralysis and red meat allergy</h3><ul>
 <li>site ที่เกาะ: <b>tick อาจเกาะที่จุดใดของร่างกายก็ได้ แต่มักชอบหนังศีรษะ แนวไรผม หู รักแร้และขาหนีบ</b> ${S.mu}</li>
 <li>และสิ่งที่ทำให้พบช้า: <b>bite ครั้งแรกมักไม่ปวด และอาจไม่พบว่ามี tick จนหลาย hour หลังสัมผัส</b> ${S.mu}</li>
 <li>แผล: <b>หลัง tick หลุดไปเองหรือถูกเอาออกด้วยมือ area นั้นอาจแดง ปวดและคัน · แผลอาจติด bacteria แทรกซ้อนและเป็น necrosis จนต้องให้ antibiotic</b> ${S.mu}</li>
 <li>และข้อที่ควรรู้: <b>เมื่อเอา tick ออก mouthpart มักยังฝังอยู่ใน skin</b> ${S.mu}</li>
 <li>ผลร้ายกว่า: <b>การถูก tick กัดโดยทั่วไปมีผลน้อยและจำกัดอยู่ที่ papule แดงเล็ก ๆ · ผลร้ายกว่านั้นได้แก่การเกิด paralysis ชนิดหนึ่งเรียกว่า tick paralysis หรือปฏิกิริยา hypersensitivity ที่เรียกว่า red meat allergy ซึ่งเกิดจากสารที่ tick ปล่อยระหว่างการกิน และ transmission disease จาก rickettsia, bacteria, virus, spirochete และ protozoa หลายโรคของคนกับสัตว์อื่น</b> ${S.mu}</li></ul>
 <h3>Removal is the treatment</h3><ul>
 <li>วิธีที่ถูกต้อง: <b>การเอา tick ที่เกาะอยู่ออกเร็วเป็นเรื่องสำคัญที่สุด และทำได้ด้วยการดึงอย่างสม่ำเสมอที่ body tick ซึ่งจับด้วย forceps ให้ใกล้ skin ที่สุด</b> ${S.mu}</li>
 <li>และสิ่งที่ต้องเลี่ยง: <b>ต้องระวังไม่บิดหรือบีบ tick ซึ่งอาจทำให้ mouthpart ติดอยู่ใน skin หรือฉีดสารที่อาจ infective เข้าแผล · การดึงอย่างสม่ำเสมอดีกว่าการใช้สิ่งกระตุ้นที่ไม่พึงใจหรือเทคนิคปิดกั้นอากาศ</b> ${S.mu}</li>
 <li>หลังเอาออก: <b>ควรล้างแผลและสังเกต secondary infection · เพราะ tick อาจพา agent ที่ infective สูง แพทย์ควรใช้มาตรการ infection control ที่เหมาะสมเช่นสวมถุงมือ ล้างมือ และกำจัด tick กับวัสดุปนเปื้อนอย่างเหมาะสมระหว่างเอา tick ออก</b> ${S.mu}</li>
 <li>และกรณีที่การเอาออกเป็นเรื่องชีวิต: <b>การเอา tick ออกจำเป็นอย่างยิ่งในราย tick paralysis · ถ้าไม่เอา tick ออกอาจเกิด quadriplegia กับ respiratory paralysis และ mortality rate เมื่อไม่เอา tick ออกเข้าใกล้ 10% · การหายสมบูรณ์มักเห็นภายใน 48 hour หลังเอาออก</b> ${S.mu}</li>
 <li>prevention: <b>มาตรการใน region ที่มี tick ได้แก่การสวม clothing ป้องกันที่รัดกระชับรอบข้อเท้า ข้อมือ เอวและคอ เพื่อให้ tick เข้าถึง skin ไม่ได้ · insect repellent เช่น DEET โดยทั่วไปได้ผล · ควรตรวจคนกับ pet หา tick หลังไปใน region ที่มี tick</b> ${S.mu}</li></ul>`});

SEC.push({id:"diptera",k:"c",t:"Bloodsucking Diptera",mm:"Mosquitoes to tsetse",leg:[],
notes:()=>`<h3>The order</h3><ul>
 <li>ที่ยืน: <b>Diptera เป็น order ใหญ่ของ insect ที่บินได้ · dipteran ทุกตัวมี membranous wing ที่ใช้งานได้หนึ่งคู่ และมี mouthpart ที่ดัดแปลงไปหลายแบบเพื่อเจาะ skin และดูด blood หรือน้ำใน tissue</b> ${S.mu}</li>
 <li>ความสำคัญ: <b>ลักษณะที่สำคัญที่สุดคือบทบาทเป็น mechanical หรือ biologic vector ของ infection หลายโรค ได้แก่ leishmaniasis, trypanosomiasis, malaria, filariasis, onchocerciasis, tularemia, bartonellosis และ viral encephalitis</b> ${S.mu}</li>
 <li>และกลุ่มที่ดูด blood: <b>fly ที่ดูด blood ได้แก่ mosquito, sandfly และ blackfly ซึ่งทั้งหมดส่งต่อ disease ให้คนได้</b> ${S.mu}</li>
 <li>และกลุ่มที่กัดเจ็บแต่ไม่ส่งโรค: <b>dipteran อื่นเช่น horsefly กับ stable fly กัดได้เจ็บ แต่ไม่ทราบว่าส่งต่อ pathogen ของคน</b> ${S.mu}</li>
 <li>และ housefly: <b>แม้ housefly ทั่วไปไม่กัด มันก็สามารถส่งต่อ infection จาก virus, bacteria และ protozoa หลายโรคไปยัง host ที่เป็นคนได้ทางกลไกแน่นอน</b> ${S.mu}</li></ul>
 <h3>Mosquitoes</h3><ul>
 <li>รูปร่าง: <b>adult mosquito เล็ก มีขาบอบบาง wing หนึ่งคู่ antenna ยาว และ mouthpart ที่ยืดยาวมากซึ่งดัดแปลงเพื่อเจาะและดูด</b> ${S.mu}</li>
 <li>สอง subfamily: <b>subfamily ใหญ่สองกลุ่มของ mosquito ใน family Culicidae คือ Anophelinae กับ Culicidae ซึ่งคล้ายกันหลายอย่างในวงจรชีวิตและพัฒนาการ</b> ${S.mu}</li>
 <li>พฤติกรรม: <b>มันวาง egg บนหรือใกล้น้ำ บินเก่ง และกินน้ำหวานกับน้ำตาล · female ของ species ส่วนใหญ่กิน blood ด้วย ซึ่งจำเป็นต่อ egg แต่ละชุดจำนวน 100 ถึง 200 egg · female อาจกิน blood ทุก 2 ถึง 4 วัน</b> ${S.mu}</li>
 <li>และกลไกสองชั้นของ bite: <b>ในการกิน mosquito female ฉีด saliva ซึ่งก่อ damage ทางกลต่อ host แต่ยังอาจส่งต่อ disease และก่อปฏิกิริยาทาง immune ทั้งแบบทันทีและแบบล่าช้า</b> ${S.mu}</li>
 <li>Anopheles: <b>ภายใน subfamily Anophelinae genus Anopheles มี species ที่รับผิดชอบ transmission malaria ของคน · ใน the tropics mosquito เหล่านี้ breed ต่อเนื่องสัมพันธ์กับปริมาณฝน</b> ${S.mu}</li>
 <li>และ<b>species เหล่านี้มีความสามารถส่งต่อ malaria ต่างกัน และในแต่ละ region จำนวน species ที่เป็น vector ของ malaria มีน้อย · Anopheles gambiae เป็น vector สำคัญของ malaria ใน Africa ใต้สะฮารา</b> ${S.mu}</li>
 <li>Aedes: <b>mosquito จาก Aedes ซึ่งเป็น genus ใหญ่ที่สุดของ subfamily Culicidae พบในทุกถิ่นอาศัยตั้งแต่ the tropics ถึงอาร์กติก · species นี้อาจมีประชากรมากมายในที่ลุ่ม ทุนดรา ทุ่งหญ้าหรือ region น้ำท่วม และมีผลรุนแรงต่อสัตว์ป่า ปศุสัตว์และคน</b> ${S.mu}</li>
 <li>และตัวที่ต้องจำ: <b>Aedes aegypti หรือ yellow fever mosquito มัก breed ในภาชนะที่คนทำขึ้นเช่นกระถาง รางน้ำและกระป๋อง และเป็น vector หลักของ yellow fever กับ dengue ในสภาพแวดล้อมเมือง worldwide</b> ${S.mu}</li>
 <li>symptom และ treatment: <b>damage ทางกลจาก mosquito ที่กินมักเล็กน้อยแต่อาจมาพร้อม pain กับการระคายเล็กน้อย · bite มักตามด้วยตุ่มแบนเล็กที่ล้อมด้วยวงแดงภายในไม่กี่นาที · ปฏิกิริยาล่าช้าประกอบด้วยคัน บวมและแดงรอบแผล · secondary infection อาจตามมาจากการเกา</b> ${S.mu}</li>
 <li>และ<b>มักไม่มีผู้มาพบแพทย์เพราะการถูกกัดเว้นแต่เกิด secondary infection · ยาชาเฉพาะที่หรือ antihistamine อาจมีประโยชน์ใน treatment ปฏิกิริยาต่อการถูก mosquito กัด · มาตร prevention ได้แก่มุ้งลวด มุ้ง clothing ป้องกันและ insect repellent เช่น DEET</b> ${S.mu}</li></ul>
 <h3>Gnats, biting midges and sandflies</h3><ul>
 <li>Ceratopogonid: <b>เป็นกลุ่ม fly ขนาดจิ๋วหลายแบบเช่น gnat, midge และ punky · fly ส่วนใหญ่ที่โจมตีคนอยู่ใน genus Culicoides ซึ่งเล็กมากคือยาว 0.5 ถึง 4 มิลลิเมตร และเพรียวพอที่จะลอดตะแกรงมุ้งลวดธรรมดาได้</b> ${S.mu}</li>
 <li>และพฤติกรรม: <b>female ดูด blood และมักกินตอนพลบค่ำ ซึ่งมันอาจโจมตีเป็นจำนวนมาก</b> ${S.mu}</li>
 <li>ความสำคัญ: <b>biting midge อาจเป็นศัตรูพืชสำคัญใน region ชายหาดกับแหล่งพักผ่อนใกล้ที่ลุ่มน้ำเค็ม · ตัวใน genus Culicoides เป็น vector หลักของ filariasis ใน Africa และ the tropics ของโลกใหม่</b> ${S.mu}</li>
 <li>symptom: <b>mouthpart ของ biting midge คล้ายใบมีดและก่อ bite ที่ปวด · bite อาจก่อ lesion เฉพาะที่ที่คงอยู่เป็น hour หรือเป็นวัน · treatment เฉพาะที่เป็นการบรรเทาด้วยโลชัน ยาชาและมาตรการ antiseptic</b> ${S.mu}</li>
 <li>sandfly: <b>sandfly หรือ moth fly อยู่ใน subfamily เดียวของ Psychodidae คือ Phlebotominae · เป็น insect ขนาดเล็ก 1 ถึง 3 มิลลิเมตร บอบบาง มีขน บินได้ไม่แข็ง และดูด blood ของคน dog กับ rodent</b> ${S.mu}</li>
 <li>และ<b>มันส่งต่อ infection หลายโรครวมถึง leishmaniasis · fly female ติด organism เมื่อมันกินจากผู้ที่ติด organism</b> ${S.mu}</li></ul>
 <h3>Blackflies and the tsetse fly</h3><ul>
 <li>blackfly: <b>มี mouthpart แบบใบมีดที่สามารถฉีก skin ได้ · blackfly เป็น insect ที่ดูด blood และ breed ในลำธารกับแม่น้ำที่ไหลเชี่ยว · มีความสำคัญมากในฐานะ vector ของ onchocerciasis</b> ${S.mu}</li>
 <li>tsetse fly: <b>เป็น vector ของ African trypanosomiasis</b> ${S.mu}</li>
 <li>และกฎที่ใช้จำทั้งกลุ่ม: ลำธารเชี่ยวให้ blackfly กับ Onchocerca · ที่ลุ่มน้ำเค็มให้ Culicoides กับ filaria · ที่แห้งแล้งกับโพรงให้ sandfly กับ Leishmania · Africa ที่มีสัตว์ป่าให้ tsetse กับ Trypanosoma brucei</li></ul>`});

SEC.push({id:"lice",k:"c",t:"Sucking lice",mm:"Pediculosis",leg:[],
draw:()=>tbl(["Louse","Where it lives","How it spreads","Vector role"],[
 ["Pediculus humanus capitis หรือ head louse","เส้นผมบนศีรษะ","exposure ทางกาย หรือการใช้แปรงกับหมวกร่วมกัน","ไม่มี"],
 ["Pediculus humanus หรือ body louse","บน clothing แล้วย้ายมาที่ตัวเพื่อกิน","clothing","epidemic typhus, trench fever, relapsing fever"],
 ["Phthirus pubis หรือ crab louse","ขน area pubic กับ perianal","exposure ทางเพศ ที่นั่งโถส้วมหรือ clothing ที่ปนเปื้อน","ไม่มี"]]),
notes:()=>`<h3>Three lice, one vector</h3><ul>
 <li>ข้อหลัก: <b>แม้ louse หรือ Anoplura หลาย species อยู่บนคนในฐานะ parasite ที่กิน blood เฉพาะ body louse ที่สำคัญทางการแพทย์ในฐานะ vector ของ rickettsia ของ typhus กับ trench fever และ vector ของ spirochete ของ relapsing fever</b> ${S.mu}</li>
 <li>รูปร่าง: <b>body louse หรือ Pediculus humanus และ head louse หรือ Pediculus humanus capitis เป็น insect ที่ยืดยาว ไม่มี wing แบน มีขาสามคู่และ mouthpiece ที่ดัดแปลงเพื่อเจาะเนื้อและดูด blood</b> ${S.mu}</li>
 <li>และตัวที่สาม: <b>pubic louse หรือ crab louse คือ Phthirus pubis มี abdomen สั้นคล้ามปูและขาคู่ที่สองกับสามมีเล็บ</b> ${S.mu}</li>
 <li>ระบาดวิทยา: <b>มีรายงาน outbreak ของ head louse บ่อยใน the United States โดยเฉพาะในเด็กนักเรียน · head louse อยู่ในเส้นผมบนศีรษะและส่งต่อด้วย exposure ทางกายหรือการใช้แปรงผมกับหมวกร่วมกัน</b> ${S.mu}</li>
 <li>และ<b>crab louse อยู่รอดด้วย blood meal รอบขน area pubic กับ perianal · ส่งต่อจากคนหนึ่งไปอีกคนบ่อยด้วย exposure ทางเพศ และที่นั่งโถส้วมหรือ clothing ที่ปนเปื้อน</b> ${S.mu}</li>
 <li>และ body louse ที่ต่างจากทั้งสอง: <b>มักพบบน clothing · ไม่เหมือน head หรือ crab louse คือมันย้ายมาที่ตัวเพื่อกินแล้วกลับไปที่ clothing หลังได้ blood meal</b> ${S.mu}</li>
 <li>และกลไกของ symptom: <b>louse ทุกตัวฉีดน้ำจาก salivary gland เข้าร่างกายระหว่างดูด blood ซึ่งทำให้ host ที่เป็นคนไวในระดับต่าง ๆ</b> ${S.mu}</li></ul>
 <h3>Clinical picture and diagnosis</h3><ul>
 <li>symptom: <b>การคันอย่างรุนแรงเป็นลักษณะปกติของการมี louse หรือ pediculosis · patient อาจมี papule แดงที่คันรอบหู ใบหน้า คอหรือไหล่ · secondary infection กับต่อมน้ำเหลืองโตใน area นั้นอาจมี</b> ${S.mu}</li>
 <li>diagnosis: <b>ทำโดยแสดง louse หรือ egg จาก patient ที่บ่นว่าคัน · patient มักสังเกตเห็น insect เอง และ diagnosis อาจทำได้ทางโทรศัพท์</b> ${S.mu}</li>
 <li>และสิ่งที่มองหา: <b>egg หรือ nit เป็นวัตถุสีขาวกลมที่พบเกาะกับเส้นผมในกรณี head กับ crab louse หรือพบบน clothing ในกรณี body louse</b> ${S.mu}</li></ul>
 <h3>Treatment</h3><ul>
 <li>drug: <b>gamma benzene hexachloride หรือ lindane lotion ที่ทาทั่วร่างกายและทิ้งไว้ 24 hour เป็น treatment ที่ได้ผลสำหรับ louse · การโกนขนใน area ที่เป็นเป็นสิ่งเสริมที่พึงทำ</b> ${S.mu}</li>
 <li>และสิ่งที่มักถูกลืม: <b>adult louse ใน clothing ต้องถูกทำลายด้วยการใช้ lindane หรือผง dichlorodiphenyltrichloroethane หรือโดยการต้ม</b> ${S.mu}</li>
 <li>และอายุนอก host: <b>louse อาจอยู่รอดใน environment ได้ถึง 2 week ดังนั้นของเช่นแปรง หวีและเครื่องนอนต้องได้รับการจัดการด้วย pediculicide หรือโดยการต้ม</b> ${S.mu}</li>
 <li>prevention: <b>กลยุทธ์ที่ดีที่สุดของ prevention ระดับต้นคือการให้ความรู้และการปฏิบัติสุขอนามัยที่ดี · prevention ระดับที่สองทำได้ด้วยนโยบายเฝ้าระวังเป็นประจำเช่นการตรวจหนังศีรษะใน school day care center military camp และสถาบันอื่น · insect repellent อาจจำเป็นสำหรับผู้ที่มีความเสี่ยงสูงในสภาพแออัด</b> ${S.mu}</li></ul>`});

SEC.push({id:"fleas",k:"c",t:"Fleas and Tunga penetrans",mm:"Tungiasis",leg:[],
notes:()=>`<h3>The flea</h3><ul>
 <li>รูปร่าง: <b>flea หรือ Siphonaptera เป็น insect ขนาดเล็กที่ไม่มี wing มี body บีบด้านข้างและขายาวที่ดัดแปลงเพื่อกระโดด · mouthpart ของมันดัดแปลงเพื่อดูดหรือสูบ blood จาก host</b> ${S.mu}</li>
 <li>region และ host: <b>flea กระจาย worldwide · species ส่วนใหญ่ปรับตัวเข้ากับ host หนึ่งโดยเฉพาะ แต่มันกิน blood คนได้ง่าย โดยเฉพาะเมื่อขาด host ที่มันชอบ</b> ${S.mu}</li>
 <li>สองบทบาท: <b>flea สำคัญในฐานะ vector ของ plague กับ murine typhus และในฐานะ intermediate host ของ tapeworm ของ dog คือ Dipylidium caninum และของ rodent คือ Hymenolepis species ที่บางครั้งติดคน</b> ${S.mu}</li>
 <li>symptom: <b>เหมือนการถูก arthropod ที่ดูด blood ตัวอื่นกัด คือการถูก flea กัดให้ lesion ที่คันและแดงซึ่งรุนแรงต่างกัน ขึ้นกับความหนาแน่นของการมี flea และความไวของผู้ที่ถูกกัด</b> ${S.mu}</li>
 <li>และ<b>การระคายจาก saliva ของ flea อาจให้ภาพที่ตรวจพบตั้งแต่ตุ่มแดงเล็กไปถึงผื่นแดงกระจาย · secondary infection อาจเป็นภาวะแทรกซ้อน</b> ${S.mu}</li>
 <li>diagnosis: <b>การ diagnose การมี flea อนุมานได้ใน patient ที่ถูกกัดรบกวนและเป็น owner pet คือ dog หรือ cat · การตรวจ patient กับ pet มักพบ insect ที่เป็น characteristic</b> ${S.mu}</li>
 <li>drug: <b>treatment บรรเทาด้วย antipruritic กับ antihistamine มีข้อบ่งชี้สำหรับการถูก flea กัดส่วนใหญ่ · insecticide ที่มีขายอาจควบคุม flea ที่แหล่งได้ · insect repellent ที่ทาเฉพาะที่ป้องกันคนจากการถูก flea กัดได้ · ปลอกคอกัน flea หรือผงบน pet เป็นมาตร prevention ที่ได้ผลด้วย</b> ${S.mu}</li></ul>
 <h3>Tunga penetrans</h3><ul>
 <li>ข้อที่ต่างจาก flea ทั่วไป: <b>ต่าง flea ส่วนใหญ่ที่ไม่บุกเข้า integument ของคน คือ chigoe flea หรือ Tunga penetrans อาจก่อ damage มากโดยการบุกเข้า skin อย่างจริงจัง</b> ${S.mu}</li>
 <li>พฤติกรรม: <b>chigoe flea female ขุดเข้าไปใน skin มักใต้เล็บเท้าหรือระหว่างนิ้วเท้า ซึ่งมันดูด blood และวาง egg</b> ${S.mu}</li>
 <li>region: <b>chigoe flea พบใน the tropics และ subtropics ของ the Americas และใน Africa กับตะวันออกไกล · ไม่ทราบว่ามันส่งต่อ pathogen ของคน</b> ${S.mu}</li>
 <li>symptom: <b>การบุกเข้า skin โดย chigoe flea ก่อ papule แดงที่ปวดและคัน · tissue ที่ถูกบุกอาจอักเสบรุนแรงและเป็นแผล · secondary infection พบบ่อย</b> ${S.mu}</li>
 <li>และปลายทางที่ร้ายที่สุด: <b>ในรายรุนแรงการมี flea อาจซับซ้อนด้วย tetanus หรือ gas gangrene จนต้องตัดอวัยวะ</b> ${S.mu}</li>
 <li>diagnosis และ treatment: <b>diagnose tungiasis จากการเห็นส่วน abdomen สีเข้มของ chigoe flea ที่ยื่นออกจากผิว skin ที่กลาง lesion ที่อักเสบ · การผ่าเอา chigoe flea ออกมีข้อบ่งชี้</b> ${S.mu}</li></ul>`});

SEC.push({id:"bugs",k:"d",t:"Bedbugs and triatomid bugs",mm:"Romaña sign",leg:[],
notes:()=>`<h3>Two bugs</h3><ul>
 <li>นิยาม: <b>bug หมายถึง insect ที่ดูด blood สองตัวโดยเฉพาะคือ bedbug กับ triatomid bug · ทั้งสองมี proboscis ยาวที่พับไว้ใต้ body ด้านท้องเมื่อไม่ใช้</b> ${S.mu}</li>
 <li>bedbug: <b>Cimex lectularius เป็น insect สีน้ำตาลแดงยาวราว 4 ถึง 5 มิลลิเมตร · มี wing pad สั้นแต่บินไม่ได้</b> ${S.mu}</li>
 <li>triatomid: <b>triatomid หรือ kissing bug มีรอยสีเหลืองหรือส้มบน body และมีหัวยืดยาว · triatomid bug มี wing และบินได้</b> ${S.mu}</li>
 <li>พฤติกรรม: <b>ทั้ง bedbug กับ triatomid bug ออกหากินกลางคืนและกินจาก mammal ส่วนใหญ่โดยไม่เลือก</b> ${S.mu}</li>
 <li>region: <b>bedbug กระจาย worldwide ขณะที่ triatomid bug จำกัดอยู่ใน the Americas</b> ${S.mu}</li>
 <li>ที่ซ่อน: <b>bedbug ซ่อนกลางวันในรอยแตกและซอกของเฟอร์นิเจอร์ไม้ ใต้วอลเปเปอร์ที่หลุด ในปุ่มของที่นอนและในสปริงกล่อง · triatomid bug อยู่ในรอยแตกและซอกของผนังและในหลังคามุงจาก</b> ${S.mu}</li>
 <li>และความต่างที่สำคัญที่สุด: <b>bedbug ไม่มีบทบาทใน transmission disease ของคน แต่ triatomid bug เป็น vector สำคัญของ Chagas disease</b> ${S.mu}</li></ul>
 <h3>The bite pattern tells which</h3><ul>
 <li>lesion: <b>bite ของ bedbug กับ triatomid bug ก่อ lesion ตั้งแต่รอยแดงเล็กไปถึง hemorrhagic bulla</b> ${S.mu}</li>
 <li>รูปแบบที่แยกได้: <b>bedbug มักกัดเป็นแนวเส้นตรงบน body กับแขน ขณะที่ triatomid bug กัดที่ใบหน้าด้วยความถี่สูงกว่า</b> ${S.mu}</li>
 <li>และสัญญาณที่มีชื่อ: <b>periorbital edema แบบคลาสสิกที่ตามหลังการถูก triatomid กัดเรียกว่า Romaña sign</b> ${S.mu}</li>
 <li>severity: <b>severity ของปฏิกิริยาต่อการถูกกัดขึ้นกับระดับความไวของ patient</b> ${S.mu}</li>
 <li>และนอกจาก lesion เฉพาะที่: <b>การได้รับ bite ของ bedbug ซ้ำ ๆ อาจนำไปสู่ anaphylactic reaction ซึ่งพบน้อย หรือที่พบบ่อยกว่าคือสัมพันธ์กับความผิดปกติทาง nervous และการนอนไม่หลับในเด็กกับผู้ใหญ่</b> ${S.mu}</li>
 <li>diagnosis: <b>รูปแบบและ site ของการถูกกัดชี้ไปที่ bedbug หรือ triatomid bug · การพบจุด blood เล็ก ๆ บนเครื่องนอนหรือพบ insect ที่ตายเองมักเป็นสัญญาณแรกของการมี bedbug</b> ${S.mu}</li>
 <li>treatment: <b>การบรรเทาเฉพาะที่เหมาะสำหรับการบรรเทา symptom คัน · antihistamine อาจมีข้อบ่งชี้ถ้า dermatitis รุนแรง</b> ${S.mu}</li>
 <li>และการควบคุมที่ยากขึ้น: <b>การควบคุมประกอบด้วยสุขอนามัยที่เหมาะสมและการใช้ insecticide ใน environment · การควบคุมการมี bedbug ยากขึ้นเพราะการเกิด resistance ต่อ insecticide ที่ใช้กันทั่วไป</b> ${S.mu}</li></ul>`});

SEC.push({id:"myiasis",k:"d",t:"Myiasis",mm:"Maggots in tissue",leg:[],
draw:()=>tbl(["Type","Does the fly need a host?","Example","How man is infested"],[
 ["Specific myiasis","ต้องมี host สำหรับการเจริญของ larva","Dermatobia hominis หรือ human botfly","larva เข้า skin ทางแผลที่ insect ที่กัดสร้างไว้"],
 ["Semispecific myiasis","ปกติวาง egg บนสัตว์หรือพืชที่เน่า","Phaenicia, Cochliomyia, Phormia และ flesh fly","วาง egg บนแผลเปิดหรือแผลกดทับ"],
 ["Accidental myiasis","ไม่ต้องมี host","Musca domestica หรือ housefly","วาง egg ที่ช่องปากหรือช่องปัสสาวะ แล้ว larva เข้า tract"]]),
notes:()=>`<h3>Definition</h3><ul>
 <li>นิยาม: <b>myiasis เป็นคำที่ใช้เรียก disease ที่เกิดจาก maggot ที่อยู่เป็น parasite ใน tissue ของคน</b> ${S.mu}</li>
 <li>การจัดกลุ่มทางคลินิก: <b>myiasis จัดกลุ่มได้ตามส่วนของร่างกายที่เกี่ยวข้อง เช่น nasal, intestinal หรือ urinary myiasis</b> ${S.mu}</li>
 <li>และขอบเขต: <b>จำนวน fly ที่ก่อ myiasis และความหลากหลายของความต้องการในวิถีชีวิตมีมากมหาศาล · ที่กล่าวถึงคือความสัมพันธ์กับ host และ site ที่ชอบของ species ที่สำคัญกว่าบางตัว</b> ${S.mu}</li></ul>
 <h3>Specific myiasis — the botfly</h3><ul>
 <li>นิยาม: <b>specific myiasis หมายถึง myiasis จาก fly ที่ต้องมี host สำหรับการเจริญของ larva</b> ${S.mu}</li>
 <li>ตัวอย่างสำคัญ: <b>human botfly หรือ Dermatobia hominis ซึ่งพบในเขตชื้นของเม็กซิโกและ Central America กับ South America</b> ${S.mu}</li>
 <li>กลยุทธ์ที่ชาญฉลาด: <b>adult botfly ติด egg ของมันไว้ที่ abdomen ของ fly ที่ดูด blood หรือของ mosquito ซึ่งต่อมากระจาย egg ขณะที่มันได้ blood meal จากสัตว์หรือคน</b> ${S.mu}</li>
 <li>แล้ว<b>larva เข้า skin ทางแผลที่ insect ที่กัดสร้างขึ้น</b> ${S.mu}</li>
 <li>ลำดับเวลา: <b>larva เจริญในช่วง 40 ถึง 50 วัน ซึ่งระหว่างนั้นจะมี lesion ที่ปวดเรียกว่า warble ปรากฏ · เมื่อ larva โตเต็มที่ มันออกจาก host เพื่อเข้าดักแด้</b> ${S.mu}</li>
 <li>และปลายทาง: <b>lesion ที่เกิดอาจใช้เวลาเป็น week ถึงเป็น month จึงหาย และอาจติด bacteria แทรกซ้อน · ถ้า larva ตายก่อนออกจาก skin จะเกิด abscess</b> ${S.mu}</li>
 <li>และบทเรียนทางคลินิกจากรายที่มีรายงาน: <b>furuncular myiasis จาก Dermatobia hominis เป็น disease ที่พบบ่อยในประเทศ the tropics ของ the Americas · ควรคิดถึง diagnosis ของ furuncular myiasis ในทุก lesion ที่เหมือนฝีซึ่งไม่ตอบสนองต่อ treatment ปกติ โดยเฉพาะในผู้เดินทางที่กลับจากประเทศ the tropics</b> ${S.mu}</li>
 <li>และวิธีเอาออกที่ได้ผลในรายนั้น: <b>ปิด lesion ด้วยพลาสเตอร์สองชั้น 24 hour แล้วเอา larva ที่ตายและไม่เคลื่อนไหวออกด้วย forceps กับการบีบเบา ๆ</b> ${S.mu}</li></ul>
 <h3>Semispecific and accidental myiasis</h3><ul>
 <li>semispecific: <b>เกิดจาก fly ที่ปกติวาง egg บนสัตว์หรือพืชที่กำลังเน่า และเกิดใน host ถ้าการเข้าได้รับการเอื้อโดยการมีแผลหรือแผลกดทับ</b> ${S.mu}</li>
 <li>ตัวแทนของกลุ่มนี้: <b>greenbottle fly คือ Phaenicia, bluebottle fly คือ Cochliomyia และ black bottle fly คือ Phormia · fly เหล่านี้กระจาย worldwide และการมีอยู่ของมันได้รับการส่งเสริมโดย sanitation ที่ไม่ดี · บางครั้งมันวาง egg บนแผลเปิดของสัตว์กับคน</b> ${S.mu}</li>
 <li>และอีกกลุ่ม: <b>flesh fly หรือ sarcophagid ซึ่งกระจาย worldwide และปกติ breed ในสิ่งที่กำลังย่อยสลาย · มันอาจวาง larva บนอาหาร ซึ่งถ้าถูกกินเข้าไปอาจเป็นแหล่งของ infection</b> ${S.mu}</li>
 <li>accidental: <b>fly ที่ก่อ accidental myiasis ไม่ต้องการการเจริญใน host · infection โดยอุบัติเหตุอาจเกิดเมื่อ egg ถูกวางที่ช่องปากหรือช่องปัสสาวะและ larva ที่เกิดขึ้นเข้าสู่ intestinal หรือ genitourinary tract</b> ${S.mu}</li>
 <li>และตัวที่พบบ่อยที่สุด: <b>fly ที่อาจก่อ accidental myiasis ได้แก่ Musca domestica ซึ่งเป็น housefly ทั่วไป</b> ${S.mu}</li></ul>`});

SEC.push({id:"hymenoptera",k:"d",t:"Stinging insects",mm:"Hymenoptera",leg:[],
notes:()=>`<h3>The order</h3><ul>
 <li>สมาชิก: <b>order Hymenoptera ประกอบด้วย bee, wasp, hornet และ ant</b> ${S.mu}</li>
 <li>อวัยวะที่ต่อย: <b>ovipositor ที่ดัดแปลงของ female ซึ่งเป็นอุปกรณ์สำหรับวาง egg ทำหน้าที่เป็น organ ที่ต่อย และใช้เพื่อป้องกันตัวหรือจับเหยื่อเป็นอาหาร</b> ${S.mu}</li>
 <li>และ<b>สมาชิกของ Hymenoptera เป็นที่รู้จักจากระบบสังคมที่ซับซ้อน วรรณะ และโครงสร้างรังที่วิจิตร</b> ${S.mu}</li>
 <li>bee: <b>ในบรรดา hymenopteran ตัว bee หรือ Apidae อยู่ในองค์กรสังคมที่ซับซ้อนเช่นรังผึ้งหรือรังใต้ดินที่มีโครงสร้างน้อยกว่า · เฉพาะ honeybee กับ bumblebee ที่เป็นเรื่องน่าห่วงสำหรับคนเพราะความสามารถใน sting</b> ${S.mu}</li>
 <li>Vespidae: <b>รวม wasp, hornet และ yellow jacket ซึ่งทั้งหมดเป็น insect ที่ดุและเป็นเหตุหลักของการถูกต่อยในคน</b> ${S.mu}</li>
 <li>และกลไก sting: <b>ใน sting insect ที่ถูกกระตุ้นสอดปลอกเข้าไปเพื่อเปิดแผล · การกระทุ้งของ stylet และการฉีด venom ตามมาทันที</b> ${S.mu}</li>
 <li>fire ant: <b>กลุ่ม ant ที่น่าห่วงใน the United States คือ fire ant หรือ Solenopsis invicta ซึ่งพบบ่อยเฉพาะในรัฐตะวันออกเฉียงใต้</b> ${S.mu}</li>
 <li>และพฤติกรรม: <b>มันพรางตัวได้ดีในจอมปลวกขนาดใหญ่ที่มีเปลือกแข็ง และโจมตีเมื่อถูกรบกวน · มันกัดเหยื่อด้วย mandible ที่แข็งแรงแล้วต่อยซ้ำ ๆ</b> ${S.mu}</li></ul>
 <h3>Allergy is the danger</h3><ul>
 <li>ตัวเลข: <b>ประมาณว่ามีคน 50 ถึง 100 รายเสียชีวิตทุกปีใน the United States จากปฏิกิริยาต่อการถูก hymenopteran ต่อย</b> ${S.mu}</li>
 <li>พิษตรง: <b>ปฏิกิริยาเป็นพิษที่รุนแรงเช่น fever กับ muscle cramp เกิดจากการถูกต่อยเพียง 10 ครั้งได้</b> ${S.mu}</li>
 <li>และสิ่งที่ร้ายที่สุด: <b>allergic reaction เป็นผลที่ร้ายที่สุด แต่ผลอื่นได้แก่ pain edema คัน และความรู้สึกร้อนที่ site ที่ถูกต่อย · anaphylactic shock จากการถูก bee ต่อยเป็นเหตุให้เสียชีวิตในบางราย</b> ${S.mu}</li></ul>
 <h3>Treatment</h3><ul>
 <li>ข้อตั้งต้นที่ตรงไปตรงมา: <b>ยังไม่พบ treatment ที่น่าพอใจสำหรับการถูกต่อย</b> ${S.mu}</li>
 <li>สิ่งแรกที่ทำ: <b>ถ้าอุปกรณ์ต่อยยังอยู่ในแผล ควรเอาออกทันที</b> ${S.mu}</li>
 <li>และสิ่งที่ช่วยชีวิต: <b>การฉีด epinephrine บางครั้งจำเป็นเพื่อต้าน anaphylaxis · ชุดฉุกเฉินมีให้โดยใบสั่งแพทย์สำหรับผู้ที่ไว</b> ${S.mu}</li>
 <li>และเฉพาะที่: <b>สำหรับการบรรเทาความไม่สบายเฉพาะที่ calamine lotion หรือ corticosteroid cream ทาเฉพาะที่สำหรับ lesion เฉพาะที่ที่รุนแรงกว่าช่วยได้</b> ${S.mu}</li></ul>`});

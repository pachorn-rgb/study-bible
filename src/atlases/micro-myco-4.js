//@include _micro-helpers.js
Object.assign(S,{mu:'<b class="sbb murray">Mu</b>'});
Object.assign(GN,{a:"Who gets them",b:"Candida",c:"Cryptococcus",d:"Aspergillus",e:"Mucormycetes and other molds",f:"Pneumocystis and the odd ones"});

/* ===================================================================
 Opportunistic mycoses — Murray ch 65 and 66.
 =================================================================== */

SEC.push({id:"oppo-risk",k:"a",t:"The factors that open the door",mm:"Risk factors",leg:[],
draw:()=>tbl(["Factor","Role in infection","Major pathogens"],[
 ["Antimicrobial agents ทั้งจำนวนและระยะเวลา","ส่งเสริมการตั้งรังของ fungus","Candida และ fungus คล้าย yeast อื่น"],
 ["Adrenal corticosteroid","กด immunity","Cryptococcus neoformans, Aspergillus, Mucormycetes, mold อื่น และ Pneumocystis"],
 ["Chemotherapy","กด immunity","Candida, Aspergillus, Pneumocystis"],
 ["มะเร็งทางโลหิตวิท drug หรือของอวัยวะ","กด immunity","Candida, Aspergillus, Mucormycetes, mold และ fungus คล้าย yeast อื่น, Pneumocystis"],
 ["การตั้งรังมาก่อน","organism ย้ายข้าม mucosa","Candida"],
 ["Indwelling catheter","ทางเข้าหลอด blood โดยตรง · ผลิตภัณฑ์ที่ปนเปื้อน","Candida และ fungus คล้าย yeast อื่น"],
 ["Total parenteral nutrition","ทางเข้าหลอด blood โดยตรง · การปนเปื้อนของสารที่ให้","Candida, Malassezia และ fungus คล้าย yeast อื่น"],
 ["Neutropenia ที่เม็ด blood ขาวต่ำกว่า 500 ต่อลูกบาศก์มิลลิเมตร","กด immunity","Aspergillus, Candida, mold และ fungus คล้าย yeast อื่น"],
 ["การผ่าตัดใหญ่หรือ wound ไหม้กว้าง","ทางเข้าของ organism และทางเข้าหลอด blood โดยตรง","—"]]),
notes:()=>`<h3>Why this chapter keeps growing</h3><ul>
 <li><b>ความถี่ของ invasive mycosis ที่เกิดจาก opportunistic fungal pathogen เพิ่มขึ้นอย่างมีนัยสำคัญในสองทศวรรษที่ผ่านมา</b> ${S.mu}</li>
 <li>และสาเหตุ: <b>การเพิ่มนี้สัมพันธ์โดยตรงกับจำนวน patient กลุ่มเสี่ยงที่เพิ่มขึ้น</b> ${S.mu}</li>
 <li>กลุ่มเสี่ยงสูง: <b>ผู้รับการปลูกถ่าย blood และ bone marrow, ผู้รับการปลูกถ่ายอวัยวะ, ผู้ที่ผ่าตัดใหญ่โดยเฉพาะทาง gastrointestinal tract, ผู้ที่มี acquired immunodeficiency syndrome, disease มะเร็ง, treatment ที่กด immunity, ผู้สูงอายุและทารกคลอดก่อนกำหนด</b> ${S.mu}</li>
 <li>สามตัวที่รู้จักดีที่สุด: <b>Candida albicans, Cryptococcus neoformans และ Aspergillus fumigatus</b> ${S.mu}</li>
 <li>ตัวเลขต่อปี: <b>Candida มากกว่า 700,000 ราย · Cryptococcus neoformans มากกว่า 1,000,000 ราย · Aspergillus มากกว่า 300,000 ราย</b> ${S.mu}</li>
 <li>และรายการที่ drug วขึ้นทุกปี: <b>Candida กับ Aspergillus species อื่น, microsporidia, fungus คล้าย yeast อย่าง Trichosporon, Malassezia, Rhodotorula และ Saprochaete capitata, Mucormycetes, hyaline mold อย่าง Fusarium, Sarocladium, Scopulariopsis, Purpureocillium และ Trichoderma และ dematiaceous fungus หลากหลายรวมถึง Scedosporium กับ Lomentospora prolificans</b> ${S.mu}</li>
 <li>อุบัติการณ์ของกลุ่มที่พบน้อยกว่า: <b>mucormycosis 1.7 ถึง 3.4 รายต่อประชากรล้านคนต่อปี · hyalohyphomycosis 1.2 รายต่อล้านต่อปี · phaeohyphomycosis 1.0 รายต่อล้านต่อปี</b> ${S.mu}</li>
 <li>สิ่งที่ diagnosis ขึ้นอยู่กับ: <b>ความระแวงทางคลินิกที่สูงขึ้น คือการนึกถึง fungus ไว้ก่อน และการได้ specimen ที่เหมาะสมสำหรับ culture และ histopathology</b> ${S.mu}</li>
 <li>และเหตุที่การระบุชนิดสำคัญมาก: <b>organism บางตัวไม่ไวต่อ azole, echinocandin หรือ polyene มาตรฐานโดยธรรมชาติ จึงอาจต้องใช้ drug ทางเลือก ร่วมกับการผ่าตัดและการแก้ไขความบกพร่องของ host</b> ${S.mu}</li></ul>`});

SEC.push({id:"candida",k:"b",t:"Candida",mm:"Candida",leg:[],
notes:()=>`<h3>The organism</h3><ul>
 <li><b>Candida เป็นกลุ่ม opportunistic fungal pathogen ที่สำคัญที่สุด</b> ${S.mu}</li>
 <li>ช่วงของ disease: <b>ตั้งแต่ disease ที่ surface ของ mucosa และ skin ถึง infection ที่ spread ทาง blood ซึ่งมักถึงตาย</b> ${S.mu}</li>
 <li>ห้า species ที่ก่อ disease เกือบทั้งหมด: <b>Candida albicans, Candida glabrata, Candida parapsilosis, Candida tropicalis และ Candida krusei</b> ${S.mu}</li>
 <li>รูปร่าง: <b>ตั้งแต่ yeast ที่ bud ถึง pseudohyphae และ hyphae แท้ · สืบพันธุ์ด้วยการสร้าง blastoconidia ซึ่งคือ bud</b> ${S.mu}</li>
 <li>สิ่งที่แยก Candida albicans ได้เร็ว: <b>มันสร้าง germ tube ได้</b> ${S.mu}</li>
 <li>และข้อที่ต่างชัดเจน: <b>Candida glabrata ซึ่งเป็น species ที่พบมากเป็นอันดับสองในหลายสถานที่ สร้าง pseudohyphae, germ tube หรือ hyphae แท้ไม่ได้ในเงื่อนไขส่วนใหญ่</b> ${S.mu}</li>
 <li>การ stain: <b>Candida ทุก species ติดสี hematoxylin and eosin ได้ไม่ดี แต่ติดสี periodic acid-Schiff, Gomori methenamine silver และ Gridley fungus ได้ดี</b> ${S.mu}</li></ul>
 <h3>Where it comes from</h3><ul>
 <li><b>Candida เป็นผู้ตั้งรังที่รู้จักกันดีในคนและในสัตว์ blood อุ่นอื่น</b> ${S.mu}</li>
 <li>ตำแหน่งหลัก: <b>gastrointestinal tract · และเป็น commensal ที่ vagina, urethra, skin และ nail</b> ${S.mu}</li>
 <li>ข้อที่เป็นหัวใจของระบาดวิท drug: <b>infection ส่วนใหญ่เป็น endogenous คือมาจาก commensal flora ของ patient เอง แต่ spread จากภายนอกในโรงพ drug บาลก็เกิดขึ้น</b> ${S.mu}</li>
 <li>และ<b>Candida albicans เด่นที่สุดใน infection เกือบทุกชนิด</b> ${S.mu}</li>
 <li>แหล่งที่ได้มา: <b>อาจได้จากชุมชนซึ่งคือ infection ที่ mucosa หรือจากโรงพ drug บาลซึ่งคือ disease ที่รุกล้ำ</b> ${S.mu}</li>
 <li>ความรุนแรงของ infection ในกระแส blood: <b>ผลของ Candida bloodstream infection รุนแรง · ปัจจัยเสี่ยงคือมะเร็งทางโลหิตวิท drug กับ neutropenia, การผ่าตัดช่องท้อง, การคลอดก่อนกำหนดในทารก และอายุมากกว่า 70 ปี</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li><b>diagnose จากลักษณะทางคลินิก การส่องกล้องจุลทรรศน์โดยตรง และ culture</b> ${S.mu}</li>
 <li>แต่<b>infection ที่ spread ทาง blood และ candidemia diagnose จากลักษณะทางคลินิกอย่างเดียวได้ drug ก</b> ${S.mu}</li>
 <li>และ<b>diagnosis ทางห้องปฏิบัติการใช้การได้ specimen ที่เหมาะสม แล้วส่องกล้องจุลทรรศน์โดยตรง cultureorganism และใช้การวิเคราะห์ทางอณู antigen และ proteomic มากขึ้นเรื่อย ๆ</b> ${S.mu}</li>
 <li>infection ที่ mucosa และ skin: <b>drug ทาและ drug ที่ออกฤทธิ์ทั้งระบบ คือ azole เช่น itraconazole, fluconazole และ miconazole และ polyene คือ amphotericin B กับ nystatin</b> ${S.mu}</li>
 <li>และ invasive candidiasis กับ candidemia: <b>ให้ทางปากหรือทางหลอด blood ขึ้นกับ drug และความรุนแรงของ disease — azole คือ fluconazole, voriconazole, posaconazole และ isavuconazole · echinocandin คือ anidulafungin, caspofungin และ micafungin · amphotericin B ทั้งสูตร deoxycholate และ lipid · และ flucytosine</b> ${S.mu}</li></ul>`});

SEC.push({id:"crypto",k:"c",t:"Cryptococcus",mm:"Cryptococcus",leg:[],
draw:()=>tbl(["","Cryptococcus neoformans","Cryptococcus gattii"],[
 ["Serotype","A, D และ AD · var. grubii คือ serotype A และ var. neoformans คือ serotype D","B และ C"],
 ["Where","พบทั่วโลกใน soil ที่ปนเปื้อนมูลนก","ภูมิ air เขตร้อนและกึ่งเขตร้อน สัมพันธ์กับต้น eucalyptus · จุดระบาดใน Pacific Northwest สัมพันธ์กับต้น Douglas fir"],
 ["Host","มักพบเป็น opportunistic pathogen","มักเกิดในผู้ที่ immunity ปกติ และอัตราตายต่ำกว่า"]]),
notes:()=>`<h3>The capsule</h3><ul>
 <li><b>cryptococcosis เป็น systemic mycosis ที่เกิดจาก Cryptococcus neoformans และ Cryptococcus gattii</b> ${S.mu}</li>
 <li>รูปร่าง: <b>เป็นสิ่งมีชีวิตคล้าย yeast ทรงกลมถึงรูปไข่ที่มี capsule และเพิ่มจำนวนด้วย bud</b> ${S.mu}</li>
 <li>สิ่งที่เห็นด้วย India ink: <b>cell มีขนาดต่างกัน เป็นทรงกลม รูปไข่หรือรูปรี และถูกล้อมด้วยเขตทรงกลมที่ใสทางแสงและมีขอบเรียบ</b> ${S.mu}</li>
 <li>และสิ่งที่เห็นด้วย Gram stain: <b>มันเห็นได้เช่นกัน โดยมีลายจุดจากการติดสี crystal violet ที่ไม่สม่ำเสมอ</b> ${S.mu}</li>
 <li>ทางเข้า: <b>มักได้รับจากการสูด cell ที่ลอยใน air</b> · และ<b>ทั้งสอง species ก่อ disease ในผู้ที่ immunity ปกติได้</b> ${S.mu}</li>
 <li>และทั้งคู่<b>ก่อ disease ที่ lung disease ที่ spread ทาง blood และ disease ของ central nervous system ได้</b> ${S.mu}</li></ul>
 <h3>Neurotropic</h3><ul>
 <li>ข้อที่กำหนดภาพทางคลินิกทั้งหมด: <b>Cryptococcus neoformans และ Cryptococcus gattii มุ่งไปที่ระบบประสาทอย่างมาก และรูปของ disease ที่พบบ่อยที่สุดคือที่ brain กับ meninges</b> ${S.mu}</li>
 <li>การดำเนิน disease: <b>หลากหลายและอาจเรื้อรังมาก แต่ถึงตายแน่นอนถ้าไม่ treat</b> ${S.mu}</li>
 <li>สิ่งที่ถูกกระทบ: <b>ทั้ง meninges และเนื้อ brain ที่อยู่ข้างใต้</b> ${S.mu}</li>
 <li>symptom: <b>fever, headache, meningismus, การมองเห็นผิดปกติ, สภาพจิตผิดปกติ และ seizure</b> ${S.mu}</li>
 <li>และ<b>ภาพทางคลินิกขึ้นกับสถานะ immunity ของ patient อย่างมาก และมักรุนแรงอย่างมากใน patient acquired immunodeficiency syndrome และผู้ที่ถูกกด immunity อย่างหนักด้วย steroid หรือ drug อื่น</b> ${S.mu}</li>
 <li>แนวโน้ม: <b>อุบัติการณ์ลดลงเรื่อย ๆ ตั้งแต่ต้นทศวรรษ 1990 เพราะการใช้ fluconazole อย่างกว้างขวางและ treatmentinfection HIV ที่ได้ผล</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li><b>อาจมาด้วยกระบวนการที่ lung หรือซึ่งพบบ่อยกว่าคือ infection ของ central nervous system</b> ${S.mu}</li>
 <li>diagnosis: <b>cultureblood cerebrospinal fluid หรือ specimen อื่น · การส่องกล้องจุลทรรศน์ cerebrospinal fluid อาจเห็น cell yeast ที่มี capsule และ bud ซึ่งเป็นลักษณะเฉพาะ</b> ${S.mu}</li>
 <li>และสำหรับ cryptococcal meningitis: <b>diagnose ด้วยการตรวจ polysaccharide antigen ใน serum หรือ cerebrospinal fluid</b> ${S.mu}</li>
 <li>ชุดตรวจ: <b>latex agglutination หรือ enzyme immunoassay ที่มีขาย · และ lateral flow antigen detection assay ซึ่งอาจใช้เป็น point-of-care test ในภาคสนาม — ทั้งหมดเร็ว ไว และจำ culture ต่อทั้งสอง species</b> ${S.mu}</li>
 <li>treatment: <b>amphotericin B ทั้งสูตร deoxycholate และ lipid ร่วมกับ flucytosine แล้วตามด้วย fluconazole ซึ่งเป็นตัวที่นิยม หรือ itraconazole เป็น treatment ต่อเนื่อง</b> ${S.mu}</li>
 <li>และสองสิ่งที่ชี้ขาดความสำเร็จ: <b>การจัดการความดันใน central nervous system และการจัดการ immune reconstitution inflammatory syndrome</b> ${S.mu}</li>
 <li>การติดตาม: <b>ต้องเจาะหลังซ้ำเมื่อจบ treatment นำ 2 สัปดาห์เพื่อยืนยันว่า cerebrospinal fluid ปลอด organism, เมื่อจบ treatment ต่อเนื่อง และเมื่อสภาพทางคลินิกเปลี่ยน</b> ${S.mu}</li>
 <li>และตัวบ่งชี้พ drug กรณ์ที่ชัดที่สุด: <b>การที่ cerebrospinal fluid ยังไม่ปลอด organism ในวันที่ 14 บ่งว่าโอกาสที่ treatment ต่อเนื่องจะล้มเหลวสูงกว่ามาก</b> ${S.mu}</li></ul>`});

SEC.push({id:"asperg",k:"d",t:"Aspergillus: one fungus, a whole spectrum",mm:"Aspergillus",leg:[],
draw:()=>tbl(["Form","What it is"],[
 ["Allergic reactions","nasal cavity, paranasal sinus และ lower respiratory tract"],
 ["Colonization","paranasal sinus ที่อุดตัน, bronchus และโพรงใน lung ที่มีอยู่ก่อน"],
 ["Superficial cutaneous infections","wound และตำแหน่งของ catheter"],
 ["Limited invasive infections","bronchus และเนื้อ lung ในผู้ที่ immunity บกพร่องเล็กน้อย"],
 ["Frankly invasive pulmonary infection","ในผู้ที่ immunity บกพร่องอย่างหนัก · spread ทั้งระบบและเสียชีวิต"]]),
notes:()=>`<h3>The organism</h3><ul>
 <li><b>การสัมผัส Aspergillus ในสิ่งแวดล้อมอาจก่อปฏิกิริ drug ภูมิแพ้ใน host ที่ไวเกิน หรือก่อ disease ของ lung ที่ทำลายและรุกล้ำและ disease ที่ spread กระจายในผู้ที่ถูกกด immunity อย่างหนัก</b> ${S.mu}</li>
 <li>สี่ species ที่ก่อ disease ส่วนใหญ่: <b>Aspergillus fumigatus ซึ่งพบบ่อยที่สุด, Aspergillus flavus, Aspergillus niger และ Aspergillus terreus</b> ${S.mu}</li>
 <li>โครงสร้างที่ใช้ระบุชนิด: <b>conidial head ประกอบด้วย conidiophore ที่มี vesicle ที่ปลาย ซึ่งมี phialide หนึ่งหรือสองชั้นเกาะอยู่ และ phialide สร้างแถวของ conidia ทรงกลม ซึ่งเป็นหน่วยที่ก่อ infection</b> ${S.mu}</li>
 <li>สิ่งที่เห็นใน tissue: <b>hyphae สม่ำเสมอ กว้างเท่ากันที่ 3 ถึง 6 μm มีขอบขนาน มี septum สม่ำเสมอ และแตกแขนงเป็นแบบก้าวหน้าคล้ายต้นไม้</b> ${S.mu}</li>
 <li>และมุมที่ต้องจำ: <b>การแตกแขนงเป็นแบบแยกสอง และมักออกที่มุมแหลมราว 45 องศา</b> ${S.mu}</li>
 <li>สิ่งที่ตามมา: <b>อาจเห็น hyphae อยู่ในหลอด blood ซึ่งคือ angioinvasion และก่อ thrombosis</b> ${S.mu}</li>
 <li>การ stain: <b>hyphae ติดสี hematoxylin and eosin ไม่ดี แต่เห็นได้ดีด้วย periodic acid-Schiff, Gomori methenamine silver และ Gridley</b> ${S.mu}</li>
 <li>และข้อยกเว้นเดียวที่ระบุชนิดได้จาก tissue: <b>Aspergillus terreus ระบุได้จาก aleurioconidia ทรงกลมหรือรูปไข่ที่เกิดจากผนังด้านข้างของ mycelium · นอกนั้น hyphae ของ Aspergillus ที่ก่อ disease แยกจากกันไม่ได้ใน tissue</b> ${S.mu}</li></ul>
 <h3>Where it is</h3><ul>
 <li><b>Aspergillus พบทั่วโลก และ conidia ของมันพบทั่วไปใน air soil และสารที่กำลังเน่า</b> ${S.mu}</li>
 <li>ในโรงพ drug บาล: <b>พบได้ใน air หัวฝักบัว ถังเก็บน้ำและกระถางต้นไม้</b> ${S.mu}</li>
 <li>และข้อที่เป็นหัวใจ: <b>conidia ถูกสูดเข้าไปตลอดเวลา และ respiratory tract เป็นทางเข้าที่บ่อยและสำคัญที่สุด</b> ${S.mu}</li>
 <li>สิ่งที่กำหนดผลลัพธ์: <b>ปฏิกิริ drug ของ host, พ drug ธิสภาพที่พบ และผลของ infection ขึ้นกับปัจจัยของ host มากกว่าความรุนแรงหรือพ drug ธิกำเนิดของแต่ละ species</b> ${S.mu}</li></ul>
 <h3>The clinical forms</h3><ul>
 <li>รูปที่ bronchopulmonary: <b>asthma, infiltrate ที่ lung, eosinophilia ใน blood, IgE ใน serum สูง และหลักฐานการไวเกินต่อ antigen ของ Aspergillus จาก skin test</b> ${S.mu}</li>
 <li>allergic sinusitis: <b>มีหลักฐานการไวเกินทางห้องปฏิบัติการร่วมกับ symptom ทางเ soil หายใจส่วนบน คือ nasal obstruction และน้ำมูก, headache และปวด face</b> ${S.mu}</li>
 <li>Aspergillus bronchitis: <b>มักเกิดในผู้ที่มี disease ของ lung อยู่เดิม เช่น cystic fibrosis, chronic bronchitis หรือ bronchiectasis · มีการสร้างปลั๊กใน bronchus ที่ประกอบจาก hyphae และสารเมือก แต่ไม่มีการทำลาย tissue</b> ${S.mu}</li>
 <li>aspergilloma: <b>เกิดได้ทั้งใน paranasal sinus หรือในโพรงของ lung ที่มีอยู่ก่อนจาก tuberculosis เก่าหรือ disease ของ lung ที่เป็นโพรงเรื้อรังอื่น</b> ${S.mu}</li>
 <li>และ<b>aspergilloma มักเห็นจากภาพรังสีแต่มักไม่มี symptom · ไม่ต้อง treat เว้นแต่มี blood ออกใน lung ซึ่งอาจรุนแรงถึงชีวิต และต้องผ่าตัดเอาโพรงกับ nodule fungus ออก</b> ${S.mu}</li>
 <li>invasive aspergillosis: <b>มีลักษณะเด่นคือการรุกล้ำหลอด blood และการทำลาย tissue จาก infarction</b> ${S.mu}</li>
 <li>และ<b>spread ทาง blood ไปนอก lung พบบ่อยเพราะธรรมชาติที่รุกล้ำหลอด blood โดยไปที่ brain, หัวใจ, kidney, gastrointestinal tract, liver และ spleen บ่อยที่สุด</b> ${S.mu}</li></ul>
 <h3>Treatment</h3><ul>
 <li>รูปภูมิแพ้: <b>ให้ corticosteroid ร่วมกับการระบายเสมหะ</b> ${S.mu}</li>
 <li>chronic pulmonary aspergillosis: <b>steroid และ drug ต้าน fungus ระยะ drug ว ซึ่งมักเป็น azole</b> ${S.mu}</li>
 <li>การป้องกันในผู้ที่เสี่ยงสูงคือผู้ที่ neutropenic: <b>azole ที่ออกฤทธิ์ต่อ mold คือ itraconazole, posaconazole หรือ voriconazole</b> ${S.mu}</li>
 <li>invasive aspergillosis: <b>voriconazole หรือ amphotericin B สูตร lipid · isavuconazole ได้รับการรับรองสำหรับ invasive aspergillosis</b> ${S.mu}</li>
 <li>และ<b>voriconazole ได้ผลดีกว่าและพิษน้อยกว่า amphotericin B</b> ${S.mu}</li>
 <li>สิ่งที่สำคัญไม่แพ้ drug: <b>ความพ drugdrug มลดการกด immunity หรือฟื้นการป้องกันของ host และการผ่าตัดเอา tissue ที่ติด organism ออกถ้าทำได้</b> ${S.mu}</li>
 <li>การดื้อ drug: <b>การดื้อ triazole ที่ออกฤทธิ์ต่อ mold พบไม่บ่อยแต่มีรายงานจากหลายแห่งทั่วโลก และมีรายงานจากเนเธอร์แลนด์ว่าอาจเชื่อมกับการใช้ azole fungicide ในเกษตรกรรม</b> ${S.mu}</li></ul>`});

SEC.push({id:"mucor",k:"e",t:"Mucormycosis",mm:"Mucormycetes",leg:[],
draw:()=>tbl(["","Aspergillus","Mucormycetes"],[
 ["Hyphal width","สม่ำเสมอที่ 3 ถึง 6 μm","มักกว้างเกิน 10 μm และขอบไม่สม่ำเสมอ"],
 ["Septa","มี septum สม่ำเสมอ","แทบไม่มี septum หรือไม่มีเลย"],
 ["Branching","แยกสองที่มุมราว 45 องศา แบบก้าวหน้า","ไม่เป็นระเบียบและไม่ก้าวหน้า · แขนงมักออกจาก hyphae แม่ที่มุมฉาก"],
 ["Shape","ขอบขนาน","เป็นริบบิ้น มีรูปร่างหลากหลาย มักพับและบิดกลับทับตัวเอง"],
 ["Staining","เห็นดีด้วย Gomori methenamine silver","ผนังบาง ติดสี Gomori methenamine silver ได้อ่อน และมักเห็นง่ายกว่าด้วย hematoxylin and eosin"],
 ["Angioinvasion","มี","มี"]]),
notes:()=>`<h3>The organisms</h3><ul>
 <li><b>mucormycosis หมายถึง disease ที่เกิดจาก fungus ใน subphylum Mucoromycotina และ Entomophthoromycotina</b> ${S.mu}</li>
 <li>สกุลที่ก่อ disease ในอันดับ Mucorales: <b>Rhizopus, Mucor, Lichtheimia ซึ่งเดิมคือ Absidia, Rhizomucor, Saksenaea, Cunninghamella, Syncephalastrum และ Apophysomyces</b> ${S.mu}</li>
 <li>ความถี่และความร้ายแรง: <b>infection พบน้อยคือ 1.7 ถึง 3.4 รายต่อประชากรล้านคนต่อปีในสหรัฐ แต่เมื่อเกิดขึ้นมักเฉียบพลันและลุกลามเร็ว โดยอัตราตาย 70% ถึง 100%</b> ${S.mu}</li>
 <li>ลักษณะใน colony: <b>Mucorales ที่ก่อ disease โตเร็วมาก สร้าง colony สีเทาถึงน้ำตาลเป็นปุยขนสัตว์ภายใน 12 ถึง 18 ชั่วโมง</b> ${S.mu}</li>
 <li>ใต้กล้อง: <b>เป็น mold ที่มี hyphae กว้าง ใส มี septum น้อยและเป็น coenocytic</b> ${S.mu}</li>
 <li>โครงสร้างสืบพันธุ์: <b>spore แบบไม่อาศัยเพศอยู่ใน sporangium จึงเรียกว่า sporangiospore · sporangium เกาะที่ปลายของ sporangiophore ซึ่งจบด้วยส่วนบวมเรียกว่า columella</b> ${S.mu}</li>
 <li>และสิ่งที่ช่วยแยกสกุล: <b>การมีโครงสร้างคล้ายราก เรียกว่า rhizoid</b> ${S.mu}</li></ul>
 <h3>How it is acquired</h3><ul>
 <li><b>Rhizopus arrhizus เป็นสาเหตุที่พบบ่อยที่สุดของ mucormycosis ในคน</b> ${S.mu}</li>
 <li>แหล่ง: <b>organism พบทั่วไปใน soil และพืชที่เน่า และ infection อาจได้จากการสูด การกิน หรือการที่ wound ปนเปื้อน sporangiospore จากสิ่งแวดล้อม</b> ${S.mu}</li>
 <li>ในโรงพ drug บาล: <b>spread อาจผ่านระบบปรับ air โดยเฉพาะระหว่างการก่อสร้าง · และมีการระบาดเฉพาะจุดที่สัมพันธ์กับพลาสเตอร์หรือเทปที่ปนเปื้อนในการปิด wound ผ่าตัด</b> ${S.mu}</li>
 <li>ข้อที่มักถูกมองข้าม: <b>ผู้ที่ immunity ปกติอาจเกิด infection ที่ skin หลังบาดเจ็บได้ ซึ่งคิดเป็นถึง 18% ของ patient mucormycosis ทั้งหมดในการศึกษาหนึ่งในฝรั่งเศส</b> ${S.mu}</li>
 <li>และตัวอย่างที่ชัด: <b>มีรายงาน infection ที่ skin แบบ necrotizing หลังพายุทอร์นาโดที่ Joplin รัฐ Missouri และหลังการบาดเจ็บจากการรบในอัฟกานิสถาน</b> ${S.mu}</li>
 <li>ปัจจัยเสี่ยงใน patient ที่ถูกกด immunity: <b>corticosteroid และ deferoxamine, diabetic ketoacidosis, ไตวาย, มะเร็งทางโลหิตวิท drug, การกดไขกระดูก และการสัมผัสกิจกรรมก่อสร้างในโรงพ drug บาล</b> ${S.mu}</li>
 <li>และข้อที่สำคัญทางคลินิกมาก: <b>พบ mucormycosis หลังการปลูกถ่ายไขกระดูกในผู้ที่ได้รับ voriconazole ป้องกัน เพราะ voriconazole ไม่มีฤทธิ์ต่อ Mucormycetes</b> ${S.mu}</li></ul>
 <h3>Clinical forms and treatment</h3><ul>
 <li><b>การกระทบ sinus ซึ่งมีรูป isolated sinusitis, rhinocerebral และ sinoorbital เป็นรูปที่พบบ่อยที่สุดใน patient diabetes และผู้ใช้ drug เสพติดทางหลอด blood</b> ${S.mu}</li>
 <li>และ<b>infection ที่ lung เป็นรูปที่พบบ่อยเป็นอันดับสอง — ใน patient ทางโลหิตวิท drug ลำดับนี้กลับกัน</b> ${S.mu}</li>
 <li>รูปที่ skin: <b>cutaneous mucormycosis อาจเป็นสัญญาณของ spread ทาง blood · lesion มักเป็น nodule ที่มีจุดกลางเป็นรอยช้ำ</b> ${S.mu}</li>
 <li>และ<b>primary cutaneous mucormycosis อาจเกิดหลังบาดเจ็บ ในผ้าปิด wound ผ่าตัด หรือเป็นการตั้งรังบน wound ไหม้ · infection อาจอยู่ที่ surface หรือลามลงใต้ skin อย่างรวดเร็ว</b> ${S.mu}</li>
 <li>specimen ที่เหมาะสม: <b>การขูด nasal mucosa, การดูดเนื้อใน sinus, bronchoalveolar lavage และการ biopsy tissue ที่ตายและติด organism ทุกชิ้น</b> ${S.mu}</li>
 <li>ข้อที่ต้องรู้เรื่อง culture: <b>tissue สำหรับ culture ต้องสับ ไม่ใช่บด และวางบนอาหารมาตรฐานที่ไม่มี cycloheximide</b> ${S.mu}</li>
 <li>และ<b>culture เป็นลบพบบ่อย คือราว 40% แม้จะเห็น hyphae ใน tissue · diagnosis mucormycosis ตั้งหรือตัดออกจาก culture อย่างเดียวไม่ได้</b> ${S.mu}</li>
 <li>ดังนั้น<b>การแสดง organism ที่เป็นลักษณะเฉพาะใน tissue มีน้ำหนักมากกว่าการแยก organism ได้จาก culture เพราะ Mucormycetes พบทั่วไปมาก</b> ${S.mu}</li>
 <li>treatment: <b>amphotericin B ยังเป็น treatment ลำดับแรก มักเสริมด้วยการตัดเนื้อตายออกและการฟื้น immunity</b> ${S.mu}</li>
 <li>และความไวต่อ drug: <b>Mucormycetes ส่วนใหญ่ไวต่อ amphotericin B มากแต่มักไม่ไวต่อ azole หรือ echinocandin · ยกเว้น posaconazole และ isavuconazole ที่มีฤทธิ์ต่อมัน ส่วน voriconazole ไม่มีฤทธิ์เลย</b> ${S.mu}</li></ul>`});

SEC.push({id:"hyaline",k:"e",t:"Fusarium and the other hyaline molds",mm:"Hyalohyphomycetes",leg:[],
notes:()=>`<h3>What they share</h3><ul>
 <li><b>hyalohyphomycosis คือ infection ที่เกิดจาก mold ที่ไม่มีเม็ดสี</b> ${S.mu}</li>
 <li>สิ่งที่ตัวการหลากหลายเหล่านี้มีร่วมกัน: <b>หลายตัวไวต่อ drug ต้าน fungus หลายชนิดลดลง และเมื่ออยู่ใน tissue มันดูเป็น fungus ที่ใส มี septum และแตกแขนง ซึ่งอาจแยกจาก Aspergillus ไม่ได้</b> ${S.mu}</li>
 <li>ดังนั้น<b>culture จำเป็นต่อการระบุ organism เหล่านี้ และอาจชี้ขาดการเลือก treatment</b> ${S.mu}</li>
 <li>ทางได้มา: <b>infection ที่ spread กระจายส่วนใหญ่คิดว่าได้จากการสูด spore หรือจากการลุกลามของ lesion ที่ skin ที่เคยอยู่เฉพาะที่</b> ${S.mu}</li>
 <li>ลักษณะร่วมทางคลินิก: <b>มันมักก่อ infection ใน patient neutropenic, มัก spread กระจาย และเกือบทุกรายถึงตายถ้า immunity ไม่ฟื้น</b> ${S.mu}</li>
 <li>และกลไกที่ทำให้มันต่างจาก Aspergillus: <b>หลายตัวสร้าง spore ใน tissue ได้ ซึ่งเรียกว่า adventitious conidiation จึง spread ทาง blood ทำให้ blood culture เป็นบวกและมี lesion ที่ skin หลายแห่ง</b> ${S.mu}</li></ul>
 <h3>Fusarium</h3><ul>
 <li><b>Fusarium ถูกพบเป็นสาเหตุของ infection ที่ spread กระจายในผู้ที่ immunocompromised บ่อยขึ้น</b> ${S.mu}</li>
 <li>และ<b>มันเป็นสาเหตุสำคัญของ fungal keratitis โดยเฉพาะในผู้ใช้ contact lens</b> ${S.mu}</li>
 <li>mycotoxin: <b>Fusarium สร้าง metabolite ขั้นที่สองที่เป็นพิษหลายตัวซึ่งถูกเชื่อมกับ disease ในคน โดยเฉพาะที่สัมพันธ์กับการกินธัญพืชที่ปนเปื้อน</b> ${S.mu}</li>
 <li>ลักษณะที่ต้องจำ: <b>เครื่องหมายของ disseminated fusariosis คือ nodule ที่ skin หลาย nodule ที่เป็นจ้ำ blood และมีจุดกลางตาย</b> ${S.mu}</li>
 <li>และสิ่งที่พบใน biopsy: <b>hyphae ที่แตกแขนง ใสและมี septum รุกล้ำหลอด blood ใน dermis</b> ${S.mu}</li>
 <li>ข้อที่แยกจาก Aspergillus ได้ทันที: <b>blood culture เป็นลบเกือบเสมอใน invasive aspergillosis แต่ patient fusariosis ราว 75% มี blood culture เป็นบวก</b> ${S.mu}</li>
 <li>ใต้กล้อง: <b>Fusarium สร้างทั้ง macroconidia และ microconidia · microconidia cell เดียวหรือสอง cell รูปไข่ถึงทรงกระบอก · macroconidia รูปกระสวยหรือรูปเคียวและมีหลาย cell</b> ${S.mu}</li>
 <li>treatment: <b>Fusarium มักดื้อ amphotericin B ใน vitro และ infection ทะลุผ่านพบบ่อยในผู้ที่ได้ drug นี้ · voriconazole และ posaconazole ใช้ได้ผลในบางราย</b> ${S.mu}</li>
 <li>และสูตรที่แนะนำ: <b>amphotericin B สูตร lipid, voriconazole หรือ posaconazole ร่วมกับความพ drugdrug มอย่างหนักที่จะฟื้น immunity</b> ${S.mu}</li></ul>
 <h3>The rest of the list</h3><ul>
 <li><b>Sarocladium ซึ่งเดิมคือ Acremonium ก่อ infection ที่รุกล้ำเกือบเฉพาะในผู้ที่ neutropenic, ผู้รับการปลูกถ่ายหรือผู้ที่ immunity บกพร่องอื่น และเกิดในลักษณะเดียวกับ Fusarium คือมี lesion ที่ skin จาก spread ทาง blood และ blood culture เป็นบวก</b> ${S.mu}</li>
 <li>และ<b>มันดื้อ amphotericin B, itraconazole และ echinocandin · triazole รุ่นใหม่อาจมีประโยชน์</b> ${S.mu}</li>
 <li><b>Paecilomyces และ Purpureocillium ก่อ disease ที่รุกล้ำในผู้รับการปลูกถ่ายอวัยวะและ hematopoietic stem cell, ผู้ที่มี acquired immunodeficiency syndrome และผู้ที่ immunocompromised อื่น · ทางเข้ามักเป็นรอยแตกที่ skin หรือ catheter ในหลอด blood</b> ${S.mu}</li>
 <li>และ<b>ความไวต่อ amphotericin B ไม่แน่นอน โดยพบการดื้อใน Purpureocillium lilacinum · voriconazole ใช้ได้ผลทั้งใน infection ที่ skin รุนแรงและ disease ที่ spread กระจาย</b> ${S.mu}</li>
 <li><b>Trichoderma เป็นตัวอย่างที่ดีของ fungus ที่เคยถูกเรียกว่าไม่ก่อ disease แล้วกลายเป็น opportunistic pathogen สำคัญในผู้ที่ immunocompromised และผู้ที่ทำ peritoneal dialysis</b> ${S.mu}</li>
 <li>และ<b>Trichoderma ส่วนใหญ่ไวลดลงต่อ amphotericin B, itraconazole, fluconazole และ flucytosine ส่วน voriconazole ดูจะมีฤทธิ์</b> ${S.mu}</li>
 <li><b>Scopulariopsis เป็น saprobe ของ soil ที่พบทั่วไปและนาน ๆ ครั้งจึงก่อ disease ที่รุกล้ำ · Scopulariopsis brevicaulis พบบ่อยที่สุด และ infection มักจำกัดอยู่ที่ nail</b> ${S.mu}</li>
 <li>แต่<b>infection ลึกที่รุนแรงพบใน patient leukemia ที่ neutropenic และหลังการปลูกถ่ายไขกระดูก โดยกระทบ nasal septum, skin และเนื้อเยื่ออ่อน, blood, lung และ brain</b> ${S.mu}</li></ul>`});

SEC.push({id:"pcp",k:"f",t:"Pneumocystis jirovecii",mm:"Pneumocystis",leg:[],
notes:()=>`<h3>A fungus that will not grow</h3><ul>
 <li><b>Pneumocystis jirovecii ซึ่งเดิมคือ Pneumocystis carinii ก่อ infection เกือบเฉพาะใน patient ที่ทรุดโทรมและถูกกด immunity</b> ${S.mu}</li>
 <li>ตำแหน่งทาง taxonomy: <b>มันเคยถูกถือว่าเป็น protozoa และปัจจุบันถูกจัดเป็น fungus ในชั้น Pneumocystidomycetes จากหลักฐานทางอณู</b> ${S.mu}</li>
 <li>และสิ่งที่ทำให้การจำแนก drug ก: <b>Pneumocystis jirovecii culture ในอาหารเทียมไม่ขึ้น</b> ${S.mu}</li>
 <li>วงจรชีวิต: <b>มีทั้งส่วนที่อาศัยเพศและไม่อาศัยเพศ · ในคนมันอยู่เป็น trophic form อิสระขนาด 1.5 ถึง 5 μm, เป็น sporocyst ที่มี nucleus เดียวขนาด 4 ถึง 5 μm หรือเป็น cyst ขนาด 5 μm ที่บรรจุ intracystic body รูปไข่ถึงรูปกระสวยได้ถึงแปดอัน</b> ${S.mu}</li>
 <li>และ<b>หลัง cyst แตก ผนัง cyst อาจเห็นเป็นโครงสร้างเปล่าที่ยุบตัว</b> ${S.mu}</li>
 <li>สิ่งที่ยังไม่ทราบ: <b>แหล่งของ Pneumocystis jirovecii ในธรรมชาติ</b> ${S.mu}</li></ul>
 <h3>The illness</h3><ul>
 <li><b>เครื่องหมายของ infection คือ interstitial pneumonitis ที่มีการแทรกของ mononuclear cell ซึ่งส่วนใหญ่เป็น plasma cell</b> ${S.mu}</li>
 <li>การเริ่ม: <b>ค่อยเป็นค่อยไป โดยมี dyspnea, cyanosis, tachypnea, cough ที่ไม่มีเสมหะ และ fever</b> ${S.mu}</li>
 <li>ภาพรังสี: <b>มักเป็น interstitial infiltrate กระจายที่มีลักษณะ ground-glass แผ่จากบริเวณ hilum แต่ภาพรังสีอาจปกติหรือแสดง nodule หรือโพรงได้</b> ${S.mu}</li>
 <li>และ<b>อัตราตายสูงในผู้ที่ไม่ได้รับ treatment โดยเสียชีวิตจากการหายใจล้มเหลว</b> ${S.mu}</li></ul>
 <h3>Diagnosis</h3><ul>
 <li><b>diagnosis อาศัยการส่องกล้องจุลทรรศน์ specimen เกือบทั้งหมด คือ bronchoalveolar lavage, bronchial brushing, induced sputum และ transbronchial หรือ open-lung biopsy</b> ${S.mu}</li>
 <li>ความไว: <b>การตรวจ bronchoalveolar lavage ไว 90% ถึง 100% และมักทำให้ไม่ต้อง biopsy</b> ${S.mu}</li>
 <li>แต่<b>การส่อง induced sputum มีประโยชน์ใน patient acquired immunodeficiency syndrome ที่มี organism จำนวนมาก แต่ให้ผลลบลวง 20% ถึง 25%</b> ${S.mu}</li>
 <li>stain ที่ใช้: <b>Gomori methenamine silver, Giemsa, periodic acid-Schiff, toluidine blue, calcofluor white และ immunofluorescence</b> ${S.mu}</li>
 <li>และสิ่งที่ต้องจำว่าสีไหน stain อะไร: <b>Giemsa แสดง trophic form แต่ไม่ stain ผนัง cyst · Gomori methenamine silver จำ culture ต่อผนัง cyst · ส่วนเทคนิค immunofluorescence stain ทั้ง trophic form และผนัง cyst</b> ${S.mu}</li></ul>`});

SEC.push({id:"unusual",k:"f",t:"The fungal-like infections that will not grow either",mm:"Unusual etiology",leg:[],
draw:()=>tbl(["Infection","Agent","What is seen in tissue"],[
 ["Chlorellosis","Chlorella ซึ่งเป็นสาหร่ายสีเขียว cell เดียว","cell รูปไข่ที่สร้าง endospore และมีเม็ดสีเขียวหักเหแสงใน cytoplasm ซึ่งคือ chloroplast · ติดสี Gomori methenamine silver และ periodic acid-Schiff แต่ไม่ติด hematoxylin and eosin"],
 ["Lacaziosis","Lacazia loboi ซึ่งเป็น ascomycete","cell ทรงกลมถึงรูปไข่ที่ต่อกันเป็นสายด้วยสะพานคล้ายท่อแคบ จากการ bud ตามลำดับ"],
 ["Rhinosporidiosis","Rhinosporidium seeberi ซึ่งหลักฐานทางอณูบ่งว่าเป็น protist ไม่ใช่ fungus","สองรูปคือ sporangium ทรงกลมขนาดใหญ่ และ trophocyte ที่เล็กกว่า · culture ไม่ขึ้น"]]),
notes:()=>`<h3>Why they are grouped together</h3><ul>
 <li><b>infection เหล่านี้ถูกถือว่าเป็นกระบวนการของ fungus หรือคล้าย fungus จากลักษณะทางคลินิกและ histopathology แต่จำแนก drug กเพราะ culture ในอาหารเทียมไม่ขึ้น เหมือน Pneumocystis jirovecii</b> ${S.mu}</li>
 <li>และ<b>ทั้งหมด diagnose จากการพบโครงสร้างที่เป็นลักษณะเฉพาะใน histopathology ของ tissue</b> ${S.mu}</li></ul>
 <h3>Lacaziosis</h3><ul>
 <li><b>เป็น infection fungus ที่ skin แบบเรื้อรังจาก Lacazia loboi</b> ${S.mu}</li>
 <li>lesion: <b>nodule ที่ skin ที่ค่อย ๆ โต ขนาดและรูปร่างต่างกัน · nodule ที่คล้าย keloid พบบ่อยที่สุด และเกิดที่ face, ear, arm, leg และ foot</b> ${S.mu}</li>
 <li>และระยะเวลา: <b>lesion ใหญ่ขึ้นและมากขึ้นในช่วง 40 ถึง 50 ปี · patient ส่วนใหญ่ไม่มี symptom และไม่มี symptom ทั้งระบบ</b> ${S.mu}</li>
 <li>ระบาดวิท drug: <b>เป็น disease ประจำถิ่นในเขตร้อนของอเมริกากลางและอเมริกาใต้ · Lacazia loboi ถือเป็น saprophyte ของ soil และพืช และเข้าทางการบาดเจ็บที่ skin ในผู้ที่ทำเกษตรและถางป่า</b> ${S.mu}</li>
 <li>และเบาะแสเรื่องแหล่ง: <b>lacaziosis เกิดในโลมาทั้งในทะเลและน้ำจืด ซึ่งบ่งว่าอาจมีแหล่งในน้ำ</b> ${S.mu}</li>
 <li>treatment: <b>ตัด lesion ที่อยู่เฉพาะที่ออก · มันไม่ตอบสนองต่อ drug ต้าน fungus</b> ${S.mu}</li></ul>
 <h3>Rhinosporidiosis</h3><ul>
 <li><b>เป็น disease แบบ granuloma ในคนและสัตว์จาก Rhinosporidium seeberi</b> ${S.mu}</li>
 <li>ลักษณะ: <b>มีการเกิด polyp ที่ nasopharynx และที่ conjunctiva ของตา</b> ${S.mu}</li>
 <li>การกระจาย: <b>ราว 90% ของ patient ที่ทราบทั้งหมดเกิดในอินเดียและศรีลังกา · ที่อยู่ตามธรรมชาติยังไม่ทราบ</b> ${S.mu}</li>
 <li>และ<b>เกิดในผู้ชายอายุ 20 ถึง 40 ปีเป็นหลัก สัมพันธ์กับทั้งสิ่งแวดล้อมชนบทและสิ่งแวดล้อมทางน้ำ และไม่มีหลักฐานว่าติดต่อได้</b> ${S.mu}</li>
 <li>diagnosis: <b>ลักษณะที่เป็นเอกลักษณ์ของ trophocyte และ sporangium ใน tissue ที่ stain hematoxylin and eosin ตามปกติก็ diagnose ได้</b> ${S.mu}</li>
 <li>treatment: <b>การตัด lesion ออกเป็น treatment ที่ได้ผลเพียงอย่างเดียว และการกลับเป็นซ้ำพบบ่อย</b> ${S.mu}</li></ul>
 <h3>Adiaspiromycosis</h3><ul>
 <li><b>ในคน adiaspiromycosis เป็น infection ที่ lung ที่พบน้อยและหายเอง ซึ่งเกิดจากการสูด conidia แบบไม่อาศัยเพศของ saprophyte ใน soil คือ Adiaspiromyces crescens และ Blastomyces parvus</b> ${S.mu}</li>
 <li>และ<b>ชื่อพ้องคือ haplomycosis หรือ adiaspirosis</b> ${S.mu}</li></ul>`});

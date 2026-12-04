//@include _micro-helpers.js
Object.assign(S,{mu:'<b class="sbb murray">Mu</b>'});
Object.assign(GN,{a:"Classification",b:"Pathogenesis",c:"Laboratory diagnosis",d:"Antiparasitic agents"});

/* ===================================================================
 Parasite classification, pathogenesis, laboratory diagnosis and
 antiparasitic agents — Murray ch 67, 68, 70 and 71.
 =================================================================== */

SEC.push({id:"para-burden",k:"a",t:"How big the problem is",mm:"Burden",leg:[],
draw:()=>tbl(["Infection","Estimated number infected","Deaths per year"],[
 ["Ascariasis","800 ล้าน","4,500"],
 ["Malaria","มากกว่า 500 ล้าน","2.5 ล้าน"],
 ["Hookworm","400 ล้าน","—"],
 ["Trichuriasis","400 ล้าน","0"],
 ["Schistosomiasis","290 ล้าน","5,500"],
 ["Lymphatic filariasis","44 ล้าน","0"],
 ["Onchocerciasis","17.7 ล้าน โดยตาบอด 270,000","0"],
 ["Chagas disease","9.4 ล้าน","10,600"],
 ["Leishmaniasis","4 ล้าน","62,500"],
 ["African trypanosomiasis","20,000","6,900"]]),
notes:()=>`<h3>Why a doctor anywhere needs this</h3><ul>
 <li><b>medical parasitology คือการศึกษาสัตว์ไม่มีกระดูกสันหลังที่ก่อ disease ในคนและสัตว์อื่นได้</b> ${S.mu}</li>
 <li>ข้อโต้แย้งที่ Murray ตั้งไว้: <b>แม้ disease parasite มักถูกมองว่าเป็น disease เขตร้อนและจึงไม่สำคัญต่อแพทย์ในประเทศเขตอบอุ่นที่พัฒนาแล้ว แต่ชัดว่าโลกเล็กลงมาก และความรู้เรื่อง disease parasite ของแพทย์จำเป็น</b> ${S.mu}</li>
 <li>สามกลุ่มที่ทำให้มันใกล้ตัว: <b>นักท่องเที่ยว มิชชันนารีและอาสาสมัครที่ไปทำงานระยะ drug วในพื้นที่ห่างไกล · ผู้ลี้ภัยจากประเทศกำลังพัฒนาที่มากขึ้นเรื่อย ๆ · และผู้ที่ถูกกด immunity อย่างลึกจาก treatment ทางการแพทย์ที่ก้าวหน้าเช่นการปลูกถ่ายอวัยวะ และผู้ติด organism HIV</b> ${S.mu}</li></ul>`});

SEC.push({id:"para-class",k:"a",t:"Supergroups and the old names they replaced",mm:"Taxonomy",leg:[],
notes:()=>`<h3>The new scheme</h3><ul>
 <li><b>parasite ที่เป็น eukaryote ของคนถูกแบ่งเป็นห้าสายวิวัฒนาการเรียกว่า supergroup ซึ่งสี่สายมี parasite ของคน คือ SAR, Excavata, Amoebozoa และ Opisthokonta</b> ${S.mu}</li>
 <li>แบบเดิม: <b>การจัดกลุ่ม parasite เคยอาศัยสัณฐานของโครงสร้างใน cytoplasm เช่น nucleus, ชนิดของอวัยวะเคลื่อนที่ และวิธีสืบพันธุ์</b> ${S.mu}</li>
 <li>และสิ่งที่เปลี่ยนมัน: <b>การเทียบลำดับ small subunit ribosomal RNA และลำดับโปรตีนทำให้จัดสิ่งมีชีวิตตามระยะห่างทางวิวัฒนาการได้</b> ${S.mu}</li></ul>
 <h3>Metamonada</h3><ul>
 <li><b>Giardia, Enteromonas, Chilomastix, Retortamonas, Dientamoeba, Trichomonas และ Pentatrichomonas อยู่ใน supergroup Excavata และอยู่ในกลุ่ม Metamonada</b> ${S.mu}</li>
 <li>ชีววิท drug: <b>เป็น anaerobe หรือ microaerophile · เคยถูกเรียกด้วยคำที่เลิกใช้แล้วว่า flagellate · มี mitochondria ที่ลดรูป และกินด้วย pinocytosis</b> ${S.mu}</li>
 <li>ตำแหน่ง: <b>ก่อ infection ใน intestine ยกเว้น Trichomonas vaginalis ซึ่งเป็น parasite ของ genitourinary tract และ Trichomonas tenax ซึ่งเป็น parasite ในปาก</b> ${S.mu}</li>
 <li>และข้อที่ต้องจำ: <b>Dientamoeba กับ Trichomonas ไม่สร้าง cyst และ Dientamoeba ไม่มี cilia · สมาชิกอื่นทั้งหมดมี cilia เพื่อการเคลื่อนที่และสร้าง cyst เพื่ออยู่รอดในสภาพที่ไม่เอื้อและเพื่อช่วยการแพร่</b> ${S.mu}</li></ul>
 <h3>Discicristata</h3><ul>
 <li><b>Naegleria, Leishmania และ Trypanosoma อยู่ใน Excavata กลุ่ม Discicristata ซึ่งมี mitochondria ที่ cristae แบนหรือเป็นแผ่นกลม</b> ${S.mu}</li>
 <li><b>Naegleria เป็น amoeba ที่อยู่อิสระและกิน bacteria มักพบในดินหรือเป็น cyst ในตะกอนน้ำจืด · บางสายพันธุ์ของ Naegleria fowleri เป็น opportunistic parasite ที่ก่อ primary amoebic meningoencephalitis</b> ${S.mu}</li>
 <li><b>Leishmania และ Trypanosoma ติด organism ใน host ที่มีกระดูกสันหลังและแพร่โดยแมลงที่ดูด blood</b> ${S.mu}</li>
 <li>สองรูปของ Leishmania: <b>promastigote ซึ่งเป็นรูปที่ก่อ infection มี cilium และอยู่ใน intestine ของ sandfly · amastigote ซึ่งไม่มี cilia พบเป็น parasite ใน cell ของ mononuclear phagocyte ใน blood</b> ${S.mu}</li>
 <li>และ<b>Leishmania มีราว 53 species โดยราว 20 species ก่อ infection ในคน</b> ${S.mu}</li>
 <li>สอง trypanosome ที่ต้องแยก: <b>Trypanosoma brucei species complex ก่อ sleeping sickness และแพร่โดย tsetse fly คือ Glossina ผ่านต่อมน้ำลาย โดยตัวการคือ Trypanosoma brucei rhodesiense และ Trypanosoma brucei gambiense</b> ${S.mu}</li>
 <li>และ<b>Trypanosoma cruzi ก่อ Chagas disease และแพร่โดยแมลงในวงศ์ย่อย Triatominae หรือ kissing bug ซึ่ง stool ของแมลงบน skin ของ host บรรจุ cell ที่ก่อ infection และเจาะเข้า tissue ได้</b> ${S.mu}</li></ul>
 <h3>Amoebozoa</h3><ul>
 <li><b>Acanthamoeba, Balamuthia, Entamoeba, Endolimax และ Iodamoeba อยู่ใน supergroup Amoebozoa</b> ${S.mu}</li>
 <li>การเคลื่อนที่: <b>ด้วยการยื่น pseudopodia หรือเท้าเทียม · amoeba กลืนกินได้และมี mitochondria ที่ cristae เป็นท่อ</b> ${S.mu}</li>
 <li><b>Acanthamoeba และ Balamuthia แบนและ drug ว มี pseudopodia และ subpseudopodia ที่เป็นลักษณะเฉพาะ · มันกิน bacteria ในดินและสร้าง cyst ที่ทนทาน และทั้งสองสกุลมี species ที่ก่อ granulomatous amoebic encephalitis ในคนได้</b> ${S.mu}</li>
 <li>และ<b>สกุล Entamoeba บรรจุ parasite สำคัญของคนคือ Entamoeba histolytica · มันกิน bacteria ใน intestine ด้วยการกลืนกิน และกระจายด้วย cyst ที่เกิดใน stool</b> ${S.mu}</li></ul>
 <h3>SAR</h3><ul>
 <li><b>supergroup SAR มีสามกลุ่มที่หลากหลายมาก คือ Stramenopiles, Alveolata และ Rhizaria</b> ${S.mu}</li>
 <li><b>Stramenopiles มี Blastocystis ร่วมกับสาหร่ายสีน้ำตาลและ parasite ของพืช</b> ${S.mu}</li>
 <li><b>Alveolata มี Ciliophora เช่น Balantidium, Dinoflagellata และ Apicomplexa ซึ่งเป็นสกุล parasite ที่เดิมเรียกว่า Sporozoa</b> ${S.mu}</li>
 <li>และ apicomplexan ที่สำคัญ: <b>Cryptosporidium, Toxoplasma, Cyclospora, Sarcocystis, Babesia และ Plasmodium</b> ${S.mu}</li>
 <li>ส่วน<b>Rhizaria ไม่มี parasite ของคน</b> ${S.mu}</li></ul>`});

SEC.push({id:"para-forms",k:"a",t:"Protozoa, helminths and arthropods compared",mm:"Comparison",leg:[],
draw:()=>tbl(["Class","Morphology","Reproduction","Organelle of locomotion","Nutrition"],[
 ["Amoeba","cell เดียว · มีรูป cyst และ trophozoite","binary fission","pseudopod","pinocytosis หรือ phagocytosis"],
 ["Ciliates","cell เดียว · มีรูป cyst และ trophozoite และอาจอยู่ใน cell","binary fission หรือ conjugation","cilia","การแพร่อย่างง่าย หรือกินผ่าน cytostome"],
 ["Sporozoa","cell เดียว มักอยู่ใน cell · หลายรูปคือ trophozoite, sporozoite, oocyst และ gamete","schizogony และ sporogony","ไม่มี","การแพร่อย่างง่าย"],
 ["Nematodes","หลาย cell · กลม เรียบ รูปกระสวย มีทางเดินอาหารเป็นท่อ · อาจมีฟันหรือแผ่นสำหรับเกาะ","แยกเพศ","ไม่มี organelle เดี่ยว · ใช้กล้ามเนื้อ","กินหรือดูดซึมสารน้ำ tissue หรือสิ่งที่ย่อยแล้ว"],
 ["Trematodes","หลาย cell · รูปใบไม้ มี oral และ ventral sucker · ทางเดินอาหารปลายตัน","hermaphrodite ยกเว้นกลุ่ม Schistosoma ที่แยกเพศ","ไม่มี organelle เดี่ยว · ใช้กล้ามเนื้อ","เหมือน nematode"],
 ["Cestodes","หลาย cell · หัวพร้อมลำตัวที่แบ่งเป็นปล้องคือ proglottid · ไม่มีทางเดินอาหาร · หัวมี hook หรือ sucker สำหรับเกาะ","hermaphrodite","ไม่มี organelle เดี่ยว · มักเกาะ mucosa","ดูดซึมสารอาหารจาก intestine"]]),
notes:()=>`<h3>Protozoa</h3><ul>
 <li><b>protozoa เป็นจุลชีพอย่างง่ายขนาด 2 ถึง 100 μm</b> ${S.mu}</li>
 <li>โครงสร้าง: <b>protoplasm ถูกหุ้มด้วย cell membrane และบรรจุ organelle หลายชนิด รวมถึง nucleus ที่มี membrane, endoplasmic reticulum, เม็ดสะสมอาหาร และ vacuole ที่หดตัวกับที่ย่อยอาหาร</b> ${S.mu}</li>
 <li>และ<b>nucleus บรรจุ chromatin ที่เป็นก้อนหรือกระจาย และ karyosome ที่อยู่ตรงกลาง</b> ${S.mu}</li>
 <li>การสืบพันธุ์: <b>โดยทั่วไปเป็น binary fission และเป็น facultative anaerobe</b> ${S.mu}</li></ul>
 <h3>Helminths</h3><ul>
 <li>พลังงาน: <b>การเคลื่อนที่ด้วยกล้ามเนื้อของ helminth หลายตัวใช้พลังงานมาก และ worm เผาผลาญ carbohydrate อย่างรวดเร็ว · สารอาหารถูกเก็บเป็น glycogen ซึ่งมีปริมาณสูงใน helminth ส่วนใหญ่</b> ${S.mu}</li>
 <li>การหายใจ: <b>เหมือน protozoa คือเป็น anaerobic เป็นหลัก แม้รูป larva อาจต้องการ oxygen</b> ${S.mu}</li>
 <li>การสืบพันธุ์: <b>พลังงานส่วนใหญ่ทุ่มไปที่การสืบพันธุ์ · worm หลายชนิดออกลูกมาก โดยสร้างได้ถึง 200,000 ตัวต่อวัน</b> ${S.mu}</li>
 <li>และ<b>โดยทั่วไป helminth วาง egg แม้บางชนิดออกลูกเป็นตัว · larva ที่ได้มีสัณฐานต่างจากตัวเต็มวัยเสมอ และต้องผ่านหลายระยะหรือหลายครั้งของการลอกคราบก่อนเป็นตัวเต็มวัย</b> ${S.mu}</li>
 <li>กำแพงป้องกันหลัก: <b>ชั้นนอกที่เหนียวคือ cuticle หรือ tegument</b> ${S.mu}</li>
 <li>และ<b>worm อาจหลั่ง enzyme ที่ทำลาย cell ของ host และลบกลไกป้องกันทาง immunity และระดับ cell</b> ${S.mu}</li>
 <li>กลไกหลบ immunity ที่สำคัญที่สุด: <b>เหมือน protozoa บาง helminth เปลี่ยนคุณสมบัติทางแอนติเจนของ surface นอกได้ ส่วนหนึ่งด้วยการรวมแอนติเจนของ host เข้าในชั้น cuticle ของมัน</b> ${S.mu}</li>
 <li>และผลที่ตามมา: <b>worm จึงเลี่ยงการถูกจำได้ทาง immunity และในบาง disease เช่น schistosomiasis มันทำให้ parasite อยู่รอดใน host ได้หลายสิบปี</b> ${S.mu}</li></ul>
 <h3>Arthropods</h3><ul>
 <li><b>arthropod มีลำตัวเป็นปล้อง มีร drug งค์เป็นคู่ที่มีข้อต่อ และมีระบบย่อยอาหารกับระบบประสาทที่พัฒนาดี</b> ${S.mu}</li>
 <li>และ<b>แยกเพศ · พวกที่อยู่ในน้ำหายใจด้วยเหงือกและพวกที่อยู่บนบกหายใจด้วยโครงสร้างที่เป็นท่อ · ทั้งหมดมีเปลือกแข็งที่เป็น chitin เป็นโครงกระดูกภายนอก</b> ${S.mu}</li></ul>`});

SEC.push({id:"para-patho",k:"b",t:"Why parasitic disease is a dose problem",mm:"Pathogenesis",leg:[],
draw:()=>tbl(["Route","Examples"],[
 ["Ingestion","Giardia, Entamoeba histolytica, Cryptosporidium, cestode, nematode"],
 ["Direct penetration — arthropod bite","malaria, Babesia, filaria, Leishmania, trypanosome"],
 ["Direct penetration — transplacental","Toxoplasma gondii"],
 ["Direct penetration — organism-directed","hookworm, Strongyloides, schistosome"]]),
notes:()=>`<h3>The central idea</h3><ul>
 <li><b>ในกรณีส่วนใหญ่ ตัว parasite เองไม่ได้รุนแรงมาก เพิ่มจำนวนใน host ไม่ได้ หรือเป็นทั้งสองอย่าง</b> ${S.mu}</li>
 <li>และสิ่งที่ตามมา: <b>ความรุนแรงของ disease จาก parasite หลายตัวสัมพันธ์กับปริมาณ organism ที่ได้รับและจำนวน organism ที่สะสมตามเวลา</b> ${S.mu}</li>
 <li>ข้อที่ต่างจาก bacteria และ virus: <b>infection parasite มักเรื้อรัง กินเวลาเป็นเดือนถึงเป็นปี และการสัมผัสซ้ำทำให้ปริมาณ parasite เพิ่มขึ้นเรื่อย ๆ</b> ${S.mu}</li>
 <li>และ<b>เมื่อ infection ตัวหนึ่งสัมพันธ์กับการตอบสนองทาง immunity ที่แรง ก็มีส่วนของพ drug ธิสภาพจาก immunity อย่างมากในอาการที่เกิด</b> ${S.mu}</li>
 <li>ทางเข้า: <b>parasite เกือบทุกตัวมาจากภายนอก host จึงต้องเข้าร่างกายด้วยการถูกกินหรือด้วยการเจาะกำแพงทางกายวิภาค</b> ${S.mu}</li>
 <li>และ specimen ที่ชัด: <b>Entamoeba histolytica สายพันธุ์ก่อ disease ไม่น่าก่อ disease เมื่อสัมผัส skin ที่ไม่มีแผล แต่ก่อ dysentery รุนแรงได้หลังถูกกิน</b> ${S.mu}</li></ul>
 <h3>Adherence</h3><ul>
 <li><b>infection ส่วนใหญ่เริ่มจากการที่ organism เกาะ tissue ของ host แล้วเพิ่มจำนวนเพื่อตั้งรัง</b> ${S.mu}</li>
 <li>และ<b>วงจรชีวิตของ parasite อาศัย species และ tissue tropism ซึ่งกำหนดว่าอวัยวะหรือ tissue ใดที่ parasite อยู่รอดได้</b> ${S.mu}</li>
 <li>specimen ที่ดีที่สุดของ adhesin: <b>พ drug ธิกำเนิดของ invasive amebiasis ต้องการการเกาะของ amoeba กับชั้น mucin ของ colon, การเกาะและสลาย epithelium กับ cell อักเสบเฉียบพลัน และการต้านกลไก immunity ของ host</b> ${S.mu}</li>
 <li>และ<b>การเกาะนั้นอาศัย lectin ที่ surface ซึ่งถูกยับยั้งด้วย galactose หรือ N-acetyl-d-galactosamine · การจับของ lectin นี้กับ carbohydrate ที่ surfacecell host จำเป็นต่อการที่ trophozoite จะสลาย cell ได้</b> ${S.mu}</li>
 <li>ข้อที่ใช้แยกสายพันธุ์: <b>การมี galactose-inhibitable adherence lectin เป็นลักษณะหนึ่งที่แยกสายพันธุ์ที่ก่อ disease จากที่ไม่ก่อ disease ของ Entamoeba histolytica</b> ${S.mu}</li>
 <li>specimen ที่อธิบายภูมิศาสตร์ของ disease: <b>Duffy blood group antigen เป็นตำแหน่งเกาะของ Plasmodium vivax · เม็ด blood แดงของคนแอฟริกาตะวันตกส่วนใหญ่ไม่มี Duffy antigen ต่างจากของคนยุโรป ดังนั้น malaria จาก Plasmodium vivax จึงแทบไม่มีในแอฟริกาตะวันตก</b> ${S.mu}</li>
 <li>แต่<b>มีรายงาน vivax malaria ทางคลินิกในผู้ที่ไม่มี Duffy antigen ในมาดากัสการ์ และยังไม่พบโมเลกุลที่ทำให้มันเข้า cell ได้โดยไม่ผ่าน Duffy</b> ${S.mu}</li>
 <li>การเกาะเชิงกล: <b>Giardia duodenalis ใช้ ventral disk เกาะ epithelium ของ intestine ด้วยกลไกคล้ายหนีบหรือดูด · แรงหดตัวและแรงดูดจาก ventral disk ซึ่งเป็นโครงสร้างที่อาศัย microtubule น่าจะมีบทบาทหลักในการเกาะ</b> ${S.mu}</li>
 <li>และความต่างระหว่างกลุ่ม: <b>protozoa ส่วนใหญ่เพิ่มจำนวนทั้งในและนอก cell ใน host ขณะที่ helminth ที่ก่อ infection ในคนโดยทั่วไปไม่เพิ่มจำนวน</b> ${S.mu}</li>
 <li>specimen ที่อุณหภูมิเป็นตัวกำหนด: <b>Leishmania donovani เพิ่มจำนวนได้ดีที่ 37 °C จึงก่อ visceral leishmaniasis ที่ bone marrow, liver และ spleen · ส่วน Leishmania tropica โตดีที่ 25 °C ถึง 30 °C แต่โตไม่ดีที่ 37 °C จึงก่อ infection ที่ skin โดยไม่ลงอวัยวะลึก</b> ${S.mu}</li></ul>`});

SEC.push({id:"para-stool",k:"c",t:"The stool examination done properly",mm:"Stool O and P",leg:[],
draw:()=>tbl(["Number of specimens per patient","% of infected patients detected"],[
 ["1","71.5%"],
 ["2","86.9%"],
 ["3","100%"]]),
notes:()=>`<h3>Why one specimen is not enough</h3><ul>
 <li><b>ใน infection ที่ intestine และ urogenital tract การทำ wet mount อย่างง่ายหรือ smear ที่ stain สีมักไม่เพียงพอ</b> ${S.mu}</li>
 <li>และ<b>การเก็บและตรวจ specimen ซ้ำมักจำเป็น เพื่อให้ตรวจพบ organism ที่ถูกปล่อยออกเป็นช่วงหรือในจำนวนที่ผันผวน</b> ${S.mu}</li>
 <li>และ<b>อาจต้องเข้มข้น specimen ด้วยการตกตะกอนหรือการลอย เพื่อตรวจ eggworm หรือ cyst ของ protozoa ที่มีจำนวนน้อย</b> ${S.mu}</li>
 <li>จำนวนที่แนะนำ: <b>สำหรับการตรวจตามปกติแนะนำ stool สาม specimen · การตรวจสาม specimen ด้วยหลายเทคนิครวมกันรับประกันการตรวจพบมากกว่า 99% ของ infection</b> ${S.mu}</li>
 <li>แต่<b>ถ้าแพทย์สนใจเพียงว่ามี helminth หรือไม่ หนึ่งหรือสอง specimen อาจพอ ถ้าใช้วิธีเข้มข้น</b> ${S.mu}</li>
 <li>และข้อที่มักสั่งผิด: <b>การส่ง stool ตรวจ parasite จาก patient ที่ถ่ายเหลวที่เกิดในโรงพ drug บาล คือเริ่มหลังรับไว้เกิน 3 วัน มักไม่เหมาะสม เพราะการได้ protozoa หรือ helminth ในโรงพ drug บาลพบน้อยมาก</b> ${S.mu}</li>
 <li>ดังนั้น<b>คำสั่งตรวจ ova and parasite ใน patient ในควรมาพร้อมข้อบ่งชี้ทางคลินิกที่ชัดเจน และทำหลังจากตัดสาเหตุที่พบบ่อยกว่าเช่นจาก drug ปฏิชีวนะออกแล้ว</b> ${S.mu}</li></ul>
 <h3>How it is done</h3><ul>
 <li><b>stool ทุก specimen ควรใส่ใน formalin 10% เพื่อ treat สัณฐานของ parasite และควรถูกเข้มข้นด้วยวิธีเช่น formalin ethyl acetate sedimentation หรือ zinc sulfate flotation</b> ${S.mu}</li>
 <li>และ<b>วิธีเหล่านี้แยก cyst ของ protozoa กับ egg helminth ออกจากเนื้อ stool จึงเพิ่มความสามารถตรวจ organism จำนวนน้อยที่มักพลาดเมื่อใช้ smear โดยตรงอย่างเดียว · หลังเข้มข้นแล้ว stain ด้วย iodine และส่องกล้อง</b> ${S.mu}</li>
 <li>สิ่งที่การระบุ protozoa ขึ้นอยู่กับ: <b>การตรวจ smear ที่ stain ถาวร ซึ่งให้บันทึกถาวรของ organism ที่ระบุได้</b> ${S.mu}</li>
 <li>และกฎที่สำคัญ: <b>รายละเอียดทาง cytology ที่วิธี stain ถาวรเผยให้เห็นจำเป็นต่อการระบุที่ถูกต้อง และการระบุส่วนใหญ่ควรถือว่าเป็นเพียงการคาดเดาจนกว่าจะยืนยันด้วย slide ที่ stain ถาวร</b> ${S.mu}</li>
 <li>stain ถาวรที่ใช้บ่อย: <b>trichrome, iron hematoxylin และ phosphotungstic acid-hematoxylin</b> ${S.mu}</li>
 <li>และกับดักที่ต้องระวังเวลาสั่งตรวจ: <b>คำสั่ง ova and parasite ตามปกติไม่จำเป็นต้องรวม stain พิเศษที่ต้องใช้ตรวจ Cryptosporidium หรือ Cyclospora · ถ้าคิดถึง organism เหล่านี้ ต้องระบุชัดเจนในคำสั่งเพื่อให้ทำ acid-fast stain และ immunoassay ได้</b> ${S.mu}</li>
 <li>และข้อที่ Murray วิจารณ์ไว้: <b>แพทย์มักนิยมใช้การส่อง stool หา ova and parasite เป็นวิธีคัดกรอง parasite ใน intestine และใช้ immunoassay สำหรับ Giardia กับ Cryptosporidium น้อยเกินไป ทั้งที่มันเหนือกว่าทั้งทางระบาดวิท drug และทางสมรรถนะใน patient ที่เสี่ยงต่ำต่อ parasite อื่น</b> ${S.mu}</li></ul>`});

SEC.push({id:"para-other",k:"c",t:"Specimens other than stool",mm:"Other specimens",leg:[],
notes:()=>`<h3>Perianal</h3><ul>
 <li><b>การเก็บ specimen รอบทวารมักจำเป็นต่อ diagnosis pinworm และบางครั้ง Taenia</b> ${S.mu}</li>
 <li>และ<b>การเตรียม slide ด้วยเทปใสเป็นวิธีที่เลือกสำหรับตรวจ egg pinworm</b> ${S.mu}</li>
 <li>เวลาที่เก็บ: <b>ต้องเก็บในตอนเช้าก่อน patient อาบน้ำหรือเข้าห้องน้ำ</b> ${S.mu}</li>
 <li>และวิธี: <b>กดด้านที่มีกาวของเทปให้แน่นกับรอยพับรอบทวารทั้งซ้ายและขวา แล้วแปะลงบน surface slide</b> ${S.mu}</li></ul>
 <h3>Sigmoidoscopy, duodenum and liver</h3><ul>
 <li><b>วัสดุจาก sigmoidoscopy ช่วย diagnose Entamoeba histolytica ที่การตรวจ stool ตามปกติไม่พบ · ควรเก็บอย่างน้อยหกบริเวณ, ใส่ใน saline 0.85%, treat ความอุ่นระหว่างขนส่ง และตรวจทันทีเพื่อหา trophozoite ที่เคลื่อนไหว</b> ${S.mu}</li>
 <li><b>การเก็บและตรวจเนื้อใน duodenum เป็นวิธีได้ larva ของ Strongyloides, egg ของ Clonorchis, Opisthorchis และ Fasciola และ parasite อื่นของ intestine เล็กเช่น Giardia, Cystoisospora และ Cryptosporidium</b> ${S.mu}</li>
 <li>และวิธีเก็บ: <b>การส่องกล้อง หรือการใช้แคปซูลที่มีสายคือ Entero-Test</b> ${S.mu}</li>
 <li>liver abscess: <b>รอย disease ที่เป็นหนองของ liver และช่องใต้กะบังลมอาจเกิดจาก Entamoeba histolytica ซึ่งคือ extraintestinal amebiasis และอาจเกิดโดยไม่มีประวัติ infection ใน intestine ที่มีอาการ</b> ${S.mu}</li>
 <li>และเทคนิคที่สำคัญ: <b>ต้องเก็บจากขอบของ abscess ไม่ใช่จากใจกลางที่เนื้อตาย · ส่วนแรกที่ดูดออกมักเป็นสีขาวอมเหลืองและแทบไม่มี amoeba ส่วนหลังที่เป็นสีแดงมีโอกาสพบ organism มากกว่า และควรดูดอย่างน้อยสองส่วนแยกกัน</b> ${S.mu}</li></ul>
 <h3>Sputum, urine and urogenital</h3><ul>
 <li><b>parasite ของ intestine ที่อาจพบใน sputum คือ larva ของ Ascaris, Strongyloides และ hookworm, hooklet ของ cestode และ protozoa เช่น Entamoeba histolytica กับ Cryptosporidium</b> ${S.mu}</li>
 <li><b>การตรวจ urine มีประโยชน์ใน diagnosis Schistosoma haematobium และ Trichomonas vaginalis</b> ${S.mu}</li>
 <li>และรายละเอียดที่เพิ่มโอกาสพบ egg: <b>egg อาจติดอยู่ในเมือกหรือหนอง และมักพบในหยดสุดท้ายของ specimen มากกว่าส่วนแรก · การผลิต egg ของ Schistosoma ผันผวน จึงควรตรวจหลายวัน</b> ${S.mu}</li>
 <li>และ<b>Trichomonas vaginalis อาจพบในตะกอน urine ของ patient ทั้งชายและหญิง</b> ${S.mu}</li></ul>
 <h3>Blood films</h3><ul>
 <li><b>diagnosis malaria, leishmaniasis, trypanosomiasis และ filariasis ส่วนใหญ่อาศัยการเก็บ blood ในเวลาที่เหมาะสมและการส่องฟิล์ม blood หนากับบางที่เตรียมและ stain อย่างถูกต้อง</b> ${S.mu}</li>
 <li>ความเร่งด่วนของ malaria: <b>เพราะ malaria เป็นหนึ่งในไม่กี่ infection parasite ที่คุกคามชีวิตได้เฉียบพลัน ต้องเก็บ blood และส่องฟิล์มทันทีเมื่อสงสัย และห้องปฏิบัติการที่ให้บริการนี้ควรพร้อมทำตลอด 24 ชั่วโมงทุกวัน</b> ${S.mu}</li>
 <li>และ<b>เพราะระดับ parasite ใน blood อาจต่ำหรือผันผวน แนะนำให้เก็บและตรวจฟิล์มซ้ำที่ 6, 12 และ 24 ชั่วโมงหลัง specimen แรก</b> ${S.mu}</li>
 <li>เวลาที่ต้องจำสำหรับ filaria: <b>specimenblood เพื่อตรวจ microfilaria ที่ออกกลางคืนคือ Wuchereria bancrofti และ Brugia malayi ควรเก็บระหว่าง 22 นาฬิกาถึง 4 นาฬิกา · ส่วน Loa loa ซึ่งออกกลางวันเก็บราวเที่ยง</b> ${S.mu}</li>
 <li>และของ trypanosome: <b>trypomastigote ของ African trypanosomiasis แสดงได้ดีกว่าใน cerebrospinal fluid มากกว่าใน blood หลังผ่านไปหลายเดือนถึงหนึ่งปี</b> ${S.mu}</li>
 <li>สองชนิดของฟิล์ม: <b>ในฟิล์มบาง blood ถูกเกลี่ยเป็นชั้นบางชั้นเดียว และเม็ด blood แดงยังสมบูรณ์หลังตรึงและ stain · ในฟิล์มหนา เม็ด blood แดงถูกสลายก่อน stain จึงเห็นเพียงเม็ด blood ขาว เกล็ด blood และ parasite</b> ${S.mu}</li>
 <li>การแลกกัน: <b>ฟิล์มหนาให้ตรวจ blood ปริมาณมากกว่า จึงเพิ่มโอกาสพบ infection ที่มี organism น้อย แต่การบิดเบี้ยวของ parasite ที่มากขึ้นทำให้ระบุ species จากฟิล์มหนาได้ drug กเป็นพิเศษ</b> ${S.mu}</li>
 <li>stain: <b>การ stain ที่เชื่อถือได้ที่สุดใช้ Giemsa ที่ buffer ไว้ที่ pH 7.0 ถึง 7.2</b> ${S.mu}</li>
 <li>และข้อยกเว้นที่ต้องรู้: <b>Giemsa มีประโยชน์มากกับ protozoa คือ malaria และ trypanosome แต่ sheath ของ microfilaria อาจไม่ติด Giemsa เสมอไป จึงอาจต้องใช้สีที่อาศัย hematoxylin</b> ${S.mu}</li>
 <li>วิธีเข้มข้นทางเลือก: <b>microhematocrit centrifugation, การตรวจ buffy coat, การปั่นสามครั้งสำหรับ trypanosome จำนวนน้อย และ membrane filtration สำหรับ microfilaria</b> ${S.mu}</li></ul>
 <h3>Tissue and cerebrospinal fluid</h3><ul>
 <li><b>smear และส่วนเข้มข้นของ cerebrospinal fluid จำเป็นต่อการตรวจ trophozoite ของ Naegleria fowleri, trypanosome และ larva ของ Angiostrongylus cantonensis ใน central nervous system</b> ${S.mu}</li>
 <li>และความเร่งด่วน: <b>ต้องตรวจ cerebrospinal fluid ทันที เพราะ trophozoite ไม่เสถียรมากในกรณี trypanosome หรือมักหดกลมและหยุดเคลื่อนไหวในกรณี Naegleria fowleri</b> ${S.mu}</li>
 <li><b>การตรวจ impression smear ของ lymph node, liver biopsy, spleen หรือ bone marrow ที่ stain Giemsa มีประโยชน์มากในการตรวจ parasite ใน cell เช่น Leishmania และ Toxoplasma gondii</b> ${S.mu}</li>
 <li>และ<b>saline mount ของการตัด surface skin บาง ๆ มีประโยชน์มากในการตรวจ microfilaria ของ Onchocerca volvulus</b> ${S.mu}</li>
 <li>sputum: <b>บ่งชี้เมื่อสงสัย pulmonary paragonimiasis หรือ abscess จาก Entamoeba histolytica · และอาจพบ larva ของ Strongyloides ใน sputum ใน hyperinfection syndrome</b> ${S.mu}</li></ul>`});

SEC.push({id:"para-drugs",k:"d",t:"Why antiparasitic drugs are hard",mm:"Antiparasitic agents",leg:[],
draw:()=>tbl(["Class","Agents","Mechanism"],[
 ["Heavy metals","melarsoprol · sodium stibogluconate · meglumine antimonate","คิดว่าออกซิไดซ์หมู่ sulfhydryl ของ enzyme ที่เป็นตัวเร่งสำคัญในการเผาผลาญ carbohydrate · melarsoprol ยับยั้ง pyruvate kinase ของ parasite จึงลด ATP, pyruvate และ phosphoenolpyruvate และยับยั้ง sn-glycerol-3-phosphate oxidase"],
 ["Nitroimidazoles","metronidazole · benznidazole · tinidazole","กลไกยังไม่ชัด · มีการเสนอว่ายับยั้งการสร้าง DNA กับ RNA, ยับยั้งการเผาผลาญ glucose และรบกวนการทำงานของ mitochondria · metronidazole จับ guanine กับ cytosine ของ parasite จึงทำให้เสียโครงสร้างเกลียวและสาย DNA ขาด"],
 ["Benzimidazoles","mebendazole · flubendazole · thiabendazole · triclabendazole · albendazole","สามกลไกที่เสนอคือยับยั้ง fumarate reductase, ยับยั้งการขนส่ง glucose จึงทำให้ glycogen หมด ATP หยุดสร้างและเกิดอัมพาตหรือตาย และรบกวนการทำงานของ microtubule"],
 ["Ivermectin","ivermectin","ปฏิกิริ drug กับ tubulin ที่จำเพาะต่อ parasite · ใช้ใน filarial infection, strongyloidiasis, ascariasis และ scabies"],
 ["Pyrazinoisoquinoline","praziquantel","เป็น calcium agonist · เป็น anthelmintic ที่ออกฤทธิ์กว้างต่อ cestode และ trematode"],
 ["Artemisinins","artemisinin · artemether · artesunate","ใช้ใน malaria"]]),
notes:()=>`<h3>The core difficulty</h3><ul>
 <li><b>drug ต้าน infection ที่ได้ผลดีมากกับ bacteria มีน้อยตัวที่ได้ผลกับ parasite · แพทย์ยังต้องพึ่ง drug ต้าน parasite จากยุคก่อนมี drug ปฏิชีวนะในหลายกรณี</b> ${S.mu}</li>
 <li>และ<b>drug เหล่านั้นยังได้ผลจำกัดและค่อนข้างมี toxicity · หลายตัวต้องให้นานหรือให้ทางหลอด blood และอาจได้ผลเฉพาะบางภาวะ</b> ${S.mu}</li>
 <li>เหตุผลที่แท้จริง: <b>ความ drug กของ treatmentdisease parasite ส่วนใหญ่มาจากการที่ parasite เป็น eukaryote จึงคล้าย host ที่เป็นคนมากกว่า bacteria ที่เป็น prokaryote ซึ่ง treat ได้สำเร็จกว่า</b> ${S.mu}</li>
 <li>และสิ่งที่เพิ่มความ drug ก: <b>การดำเนิน disease ที่เรื้อรังและ drug วนาน, วงจรชีวิตที่ซับซ้อน และหลายระยะพัฒนาการของ parasite</b> ${S.mu}</li>
 <li>ผลที่ตามมาทางเภสัชวิท drug: <b>drug ต้าน parasite หลายตัวออกฤทธิ์ต่อวิถีเช่นการสร้างกรดนิวคลิอิกและการเผาผลาญ carbohydrate หรือเป้าเช่นการทำงานของประสาทและกล้ามเนื้อ ซึ่ง parasite กับ host มีร่วมกัน</b> ${S.mu}</li>
 <li>และสิ่งที่ทำให้ toxicity ต่างกันได้: <b>การที่ parasite รับ drug เข้ามากกว่า, การที่ parasite เปลี่ยนแปลง drug ทางเมแทบอลิซึม หรือความต่างของความไวที่ตำแหน่งที่ทำหน้าที่เทียบเท่ากันใน parasite กับ host</b> ${S.mu}</li></ul>
 <h3>Four more problems in the places the diseases are</h3><ul>
 <li><b>การมี infection หลายอย่างพร้อมกันและโอกาสติด organism ซ้ำที่สูง</b> ${S.mu}</li>
 <li><b>การเข้าไม่ถึงการตรวจ diagnose</b> ${S.mu}</li>
 <li><b>จำนวนผู้ที่ถูกกด immunity จากทุพโภชนาการและ infection HIV ที่มาก</b> ${S.mu}</li>
 <li>และ<b>อิทธิพลท่วมท้นของความ drug กจนและสุขาภิบาลที่ไม่ดี ซึ่งเอื้อการแพร่ของ infection parasite หลายอย่าง</b> ${S.mu}</li>
 <li>และราคา: <b>drug ต้าน parasite ส่วนใหญ่แพงเกินกว่าจะใช้อย่างกว้างขวางในประเทศที่ทรัพ drug กรน้อย</b> ${S.mu}</li>
 <li>สิ่งที่ได้ผลจริงในระดับประชากร: <b>การให้ drug ขนาดใหญ่ปีละหนึ่งถึงสามครั้งในพื้นที่ประจำถิ่นลดการแพร่ ความเจ็บป่วยและการตายจากบาง infection ได้ คือ lymphatic filariasis, onchocerciasis, schistosomiasis และ nematode ใน intestine</b> ${S.mu}</li></ul>
 <h3>The goal is not always cure</h3><ul>
 <li><b>ในหลายกรณี drug และสูตรที่ใช้ใน disease parasite ถูกออกแบบเพียงเพื่อลดปริมาณ parasite หรือเพื่อกันภาวะแทรกซ้อนทั้งระบบของ infection เรื้อรัง หรือทั้งสองอย่าง</b> ${S.mu}</li>
 <li>และกฎที่ตามมา: <b>เพราะ drug หลายตัวมี toxicity มาก ทุกกรณีต้องชั่งความจำเป็นของ treatment กับ toxicity ของ drug · การตัดสินใจไม่ treat อาจถูกต้อง โดยเฉพาะเมื่อ drug อาจก่อผลข้างเคียงรุนแรง</b> ${S.mu}</li>
 <li>ในผู้ที่ immunocompromised: <b>การให้ drug ป้องกันเช่นที่ให้สำหรับ toxoplasmosis อาจกัน infection ได้ แต่เมื่อ infection ตั้งตัวแล้ว treatment ให้หายขาดอาจทำไม่ได้ และอาจต้องให้ drug กด disease ระยะ drug ว</b> ${S.mu}</li>
 <li>และ<b>ในบาง disease เช่น cryptosporidiosis และ microsporidiosis ไม่มี treatment ที่ทำให้หายขาด จึงต้องระวังไม่ให้เกิด toxicity โดยไม่จำเป็นขณะให้การดูแลแบบประคับประคอง</b> ${S.mu}</li></ul>
 <h3>Resistance</h3><ul>
 <li><b>ความเข้าใจพื้นฐานระดับโมเลกุลและพันธุกรรมของการดื้อ drug ต้าน parasite ส่วนใหญ่ยังจำกัดมาก</b> ${S.mu}</li>
 <li>แต่<b>มีการพบ molecular marker ของการดื้อ chloroquine, sulfadoxine-pyrimethamine และ atovaquone-proguanil ใน Plasmodium falciparum</b> ${S.mu}</li>
 <li>กลไกที่ทราบ: <b>สำหรับ chloroquine และ sulfadoxine-pyrimethamine marker เป็น single nucleotide polymorphism ใน gene ที่เข้ารหัส vacuolar membrane transporter protein และ enzyme ในการสร้าง folate ตามลำดับ</b> ${S.mu}</li>
 <li>นิ drug มที่ต้องจำ: <b>parasite ที่ดื้อทั้ง chloroquine และ sulfadoxine-pyrimethamine แล้วต่อมาดื้อ drug ตัวที่สามเรียกว่า multidrug resistant</b> ${S.mu}</li>
 <li>และ<b>ผู้ติด organism Plasmodium ที่มีจำนวนสำเนาของ gene pfmdr1 เพิ่มขึ้น ซึ่งเข้ารหัสปั๊มขนส่ง ตอบสนองต่อ mefloquine, quinine, lumefantrine และสูตรที่มี artemisinin ลดลง</b> ${S.mu}</li>
 <li>ยีนอีกตัว: <b>gene pfcrt หรือ chloroquine-resistant transporter สัมพันธ์กับการสูบ drug ออกใน parasite ที่เลี้ยงไว้ และพบ single nucleotide polymorphism ใน pfcrt ใน infection ที่กลับเป็นซ้ำหลัง treat ด้วย artemether-lumefantrine</b> ${S.mu}</li>
 <li>และข้อที่เชื่อมสอง disease เข้าด้วยกัน: <b>การดื้อ atovaquone ของ Plasmodium falciparum อยู่ที่ locus เดียวกับที่กำหนดการดื้อ atovaquone ใน Pneumocystis jirovecii</b> ${S.mu}</li>
 <li>การดื้อ drug ใน organism อื่น: <b>Trichomonas ต่อ metronidazole, Leishmania ต่อ pentavalent antimonial, African trypanosome ต่อ melarsoprol และ pentamidine และ schistosome ต่อ oxamniquine</b> ${S.mu}</li></ul>
 <h3>What the drugs target</h3><ul>
 <li><b>drug ต้าน protozoa โดยทั่วไปมุ่งไปที่ cell ที่เพิ่มจำนวนเร็ว อายุน้อยและกำลังโต</b> ${S.mu}</li>
 <li>และ<b>ส่วนใหญ่มุ่งที่การสร้างกรดนิวคลิอิก การสร้างโปรตีน หรือวิถีเมแทบอลิซึมจำเพาะเช่นการเผาผลาญ folate</b> ${S.mu}</li>
 <li>nitroimidazole: <b>เข้าสู่ tissue ของร่างกายได้ดีเยี่ยม จึงได้ผลเป็นพิเศษใน treatment amebiasis ที่แพร่กระจาย</b> ${S.mu}</li>
 <li>และข้อบ่งใช้: <b>metronidazole เป็น drug ที่เลือกสำหรับ trichomoniasis และได้ผลใน treatment giardiasis · benznidazole ใช้ treat Chagas disease ระยะเฉียบพลันและอาจมีประโยชน์ใน disease เรื้อรังด้วย</b> ${S.mu}</li>
 <li>benzimidazole: <b>โครงสร้างพื้นฐานคือวง imidazole ต่อกับวง benzene</b> ${S.mu}</li>
 <li>และกลไกที่สำคัญที่สุด: <b>benzimidazole ขัดขวางการประกอบ tubulin dimer เป็น tubulin polymer ซึ่งเลียนแบบ colchicine · เพราะ tubulin สำคัญต่อการเคลื่อนที่ของ parasite drug ที่จับ tubulin ของมันจึงคิดว่าออกฤทธิ์ต่อ nematode ด้วยการลดหรือกำจัดการเคลื่อนที่</b> ${S.mu}</li></ul>`});

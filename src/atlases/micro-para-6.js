//@include _micro-helpers.js
Object.assign(S,{mu:'<b class="sbb murray">Mu</b>'});
Object.assign(GN,{a:"The group",b:"Taenia and cysticercosis",c:"Fish, dwarf and flea tapeworms",d:"Echinococcus"});

/* ===================================================================
 Cestodes — Murray ch 76.
 =================================================================== */

SEC.push({id:"cestode-group",k:"a",t:"What a tapeworm is",mm:"Cestodes",leg:[],
draw:()=>tbl(["Cestode","Common name","Reservoir for larvae","Reservoir for adults"],[
 ["Taenia solium","pork tapeworm","hog และคน","คน"],
 ["Taenia saginata","beef tapeworm","cattle","คน"],
 ["Diphyllobothrium latum","fish tapeworm","freshwater crustacean และ fish","คน, dog, cat, bear"],
 ["Echinococcus granulosus","unilocular hydatid cyst","herbivore และคน","canine"],
 ["Echinococcus multilocularis","alveolar hydatid cyst","herbivore และคน","fox, wolf, dog, cat"],
 ["Hymenolepis nana","dwarf tapeworm","rodent และคน","rodent และคน"],
 ["Hymenolepis diminuta","dwarf tapeworm","insect","rodent และคน"],
 ["Dipylidium caninum","pumpkin seed tapeworm","flea","dog และ cat"]]),
notes:()=>`<h3>Scolex, proglottid, strobila</h3><ul>
 <li>รูปร่าง: <b>ลำตัวของ cestode หรือ tapeworm แบนและเป็นริบบิ้น และส่วนหัวมี organ of attachment</b> ${S.mu}</li>
 <li>ส่วนหัว: <b>head หรือ scolex ของ worm มักมี muscular cup shaped sucker สี่อันและมีวง hooklet</b> ${S.mu}</li>
 <li>และข้อยกเว้น: <b>Diphyllobothrium latum หรือ fish tapeworm ซึ่ง scolex มี muscular groove ยาวด้านข้างคู่หนึ่งและไม่มี hooklet</b> ${S.mu}</li>
 <li>ปล้องและสาย: <b>ปล้องแต่ละปล้องเรียกว่า proglottid และสายของ proglottid เรียกว่า strobila</b> ${S.mu}</li>
 <li>การเจริญ: <b>เมื่อ proglottid ใหม่เกิดขึ้น ปล้องที่มีอยู่จะแก่ขึ้นเมื่อมันถูกดันไปทางปลาย</b> ${S.mu}</li>
 <li>และปล้องที่ปลาย: <b>proglottid ที่อยู่ไกลออกไปเป็น gravid คือถูกครอบครองเกือบทั้งปล้องด้วย uterus ที่เต็มด้วย egg ซึ่งออกมากับ stool ของผู้เป็นพาหะ ทั้งอยู่ใน proglottid ที่ครบปล้องหรือออกมาอิสระหลัง proglottid แตก</b> ${S.mu}</li>
 <li>การแยก species: <b>แยก adult cestode ต่าง ๆ ได้ด้วยการส่องโครงสร้างของ proglottid ที่หลุดออกมา คือความยาว ความกว้าง จำนวน uterine branch หรือพบน้อยกว่าคือดู scolex คือจำนวนและตำแหน่งของ sucker และการมีหรือไม่มี hooklet</b> ${S.mu}</li></ul>
 <h3>Biology that follows from having no gut</h3><ul>
 <li>เพศ: <b>tapeworm ทุกตัวเป็น hermaphrodite โดยมี reproductive organ ทั้งเพศผู้และเพศเมียอยู่ในแต่ละ mature proglottid</b> ${S.mu}</li>
 <li>egg: <b>egg ของ tapeworm ส่วนใหญ่ไม่มี operculum และมี hexacanth embryo ที่มีตะขอหกอัน</b> ${S.mu}</li>
 <li>และข้อยกเว้นเดียว: <b>Diphyllobothrium latum ซึ่งมี egg ที่ยังไม่พัฒนาและมี operculum คล้าย egg ของ fluke</b> ${S.mu}</li>
 <li>การกินอาหาร: <b>tapeworm ไม่มี digestive system และดูดซับอาหารจาก intestine ของ host ผ่านผนังลำตัวที่นุ่ม</b> ${S.mu}</li>
 <li>วงจรชีวิต: <b>tapeworm ส่วนใหญ่ที่พบใน intestine ของคนมีวงจรชีวิตซับซ้อนที่ต้องมี intermediate host</b> ${S.mu}</li>
 <li>และกรณีที่คนกลายเป็น intermediate host: <b>ในบางกรณีคือ cysticercosis, echinococcosis และ sparganosis คนทำหน้าที่เป็น intermediate host รูปหนึ่งที่เก็บระยะ larva ไว้</b> ${S.mu}</li>
 <li>และกฎที่สำคัญที่สุดของบทนี้: <b>การมี larva อยู่นอก intestine บางครั้งร้ายแรงกว่าการมี adult worm ใน intestine</b> ${S.mu}</li></ul>
 <h3>How to read the group clinically</h3><ul>
 <li>adult worm ใน intestine มักเงียบ · อาการที่ patient ส่วนใหญ่สังเกตได้คือการเห็น proglottid ออกมากับ stool ไม่ใช่อาการทาง gastrointestinal</li>
 <li>สิ่งที่อันตรายคือการที่คนกิน <b>egg</b> ของ Taenia solium หรือ Echinococcus เข้าไป เพราะคนจะกลายเป็น intermediate host และ larva จะไปอยู่ใน brain, eye, liver หรือ lung</li>
 <li>ดังนั้นในทางคลินิกการแยกจึงไม่ใช่ว่า tapeworm ตัวไหน แต่คือ<b>patient กินอะไรเข้าไป</b> คือกินเนื้อที่มี larva จึงได้ adult worm ใน intestine หรือกิน egg จึงได้ larva ใน tissue</li></ul>`});

SEC.push({id:"taenia-solium",k:"b",t:"Taenia solium",mm:"Pork tapeworm",leg:[],
draw:()=>tbl(["Feature","Taenia solium","Taenia saginata"],[
 ["Common name","pork tapeworm","beef tapeworm"],
 ["Scolex","มี sucker สี่อันและวง hooklet","มี sucker สี่อัน ไม่มี hooklet"],
 ["Gravid proglottid","กว้างเท่ากับยาว ราว 1 คูณ 1 เซนติเมตร","ยาวกว่ากว้าง 18 ถึง 20 คูณ 5 ถึง 7 มิลลิเมตร"],
 ["Lateral uterine branch","7 ถึง 12","15 ถึง 30"],
 ["Egg","แยกจากอีกตัวไม่ได้","แยกจากอีกตัวไม่ได้"],
 ["Cysticercosis in man","เกิดได้","ไม่เกิด"],
 ["Adult worm lifespan","หลายเมตร","ถึง 25 ปี ยาวถึง 10 เมตร"]]),
notes:()=>`<h3>The larva and the adult</h3><ul>
 <li>รูป larva: <b>ระยะ larva หรือ cysticercus ซึ่งเรียกว่า bladder worm ของ Taenia ประกอบด้วย scolex ที่พับเข้าไปในถุงที่มี fluid</b> ${S.mu}</li>
 <li>ที่อยู่และขนาด: <b>larval cyst เจริญใน tissue ของ intermediate host มีขนาดยาว 4 ถึง 6 มิลลิเมตรและกว้าง 7 ถึง 11 มิลลิเมตร และดูเหมือนไข่มุกใน tissue</b> ${S.mu}</li>
 <li>จุดเริ่มในคน: <b>หลังคนกิน pork muscle ที่มี larval worm การเกาะของ scolex ด้วย muscular sucker สี่อันและวง hooklet เริ่ม infection ใน small bowel</b> ${S.mu}</li>
 <li>แล้ว<b>worm สร้าง proglottid จนเกิด strobila ที่อาจยาวหลายเมตร</b> ${S.mu}</li>
 <li>นอกตัวคน: <b>proglottid ที่สมบูรณ์ทางเพศมี egg และเมื่อ proglottid ออกจาก host ไปกับ feces มันปนเปื้อนน้ำกับพืชที่ swine กิน</b> ${S.mu}</li>
 <li>และใน swine: <b>egg ใน swine กลายเป็นรูป larva ที่มีตะขอหกอันเรียกว่า oncosphere ซึ่งไชผ่านผนัง intestine ของ pig ย้ายใน circulation ไปสู่ tissue และกลายเป็น cysticercus เพื่อให้วงจรสมบูรณ์</b> ${S.mu}</li>
 <li>ระบาดวิทยา: <b>infection Taenia solium สัมพันธ์โดยตรงกับการกิน pork ที่ปรุงไม่สุกพอ และมีความชุกในแอฟริกา อินเดีย เอเชียตะวันออกเฉียงใต้ จีน เม็กซิโก ประเทศละตินอเมริกาและประเทศสลาฟ · พบไม่บ่อยในสหรัฐอเมริกา</b> ${S.mu}</li></ul>
 <h3>The adult worm is the quiet one</h3><ul>
 <li>ข้อหลัก: <b>adult Taenia solium ใน intestine แทบไม่ก่ออาการที่สังเกตได้</b> ${S.mu}</li>
 <li>และสิ่งที่พบได้: <b>intestine อาจระคายที่ตำแหน่งเกาะ และอาจมี abdominal discomfort อาหารไม่ย่อยเรื้อรังและ diarrhea</b> ${S.mu}</li>
 <li>และสิ่งที่ทำให้ patient มาพบแพทย์: <b>patient ส่วนใหญ่รู้ตัวว่าติด organism เมื่อเห็น proglottid หรือ strobila ของ proglottid ใน feces เท่านั้น</b> ${S.mu}</li></ul>
 <h3>Why the egg alone is not enough</h3><ul>
 <li>รูป egg: <b>egg ทรงกลม ขนาด 30 ถึง 40 ไมโครเมตร และมีเปลือกหนาที่มีลายรัศมี บรรจุ hexacanth embryo ที่มีตะขอหกอัน</b> ${S.mu}</li>
 <li>ข้อจำกัด: <b>egg เหมือน egg ของ Taenia saginata หรือ beef tapeworm ทุกอย่าง ดังนั้น egg อย่างเดียวไม่พอสำหรับระบุ species</b> ${S.mu}</li>
 <li>สิ่งที่ใช้แยก: <b>การส่อง proglottid อย่างละเอียดเผยโครงสร้างภายใน ซึ่งสำคัญสำหรับการแยก Taenia solium จาก Taenia saginata · gravid proglottid ของ Taenia solium เล็กกว่าและมี lateral uterine branch เพียง 7 ถึง 12 อัน เทียบกับ 15 ถึง 30 อันของ beef tapeworm</b> ${S.mu}</li>
 <li>serology: <b>เมื่อไม่นานมานี้มีการพัฒนา serologic assay ที่จำเพาะต่อระยะ adult tapeworm ซึ่งมี sensitivity กับ specificity สูง · การตรวจ antibody ด้วย enzyme linked immunoelectrotransfer blot assay เป็นวิธีที่เลือก โดยมี sensitivity 98% และ specificity 100%</b> ${S.mu}</li>
 <li>coproantigen: <b>การตรวจ coproantigen ด้วย ELISA sensitive กว่าการส่องกล้องมาก จึงแนะนำอย่างยิ่งสำหรับ diagnose taeniasis ในคน โดยเฉพาะในกรณี Taenia solium เพราะความเสี่ยงของการส่งต่อ cysticercosis และใช้ติดตามผลการรักษา แต่ความพร้อมใช้ยังจำกัด</b> ${S.mu}</li>
 <li>และ<b>มีรายงานเทคนิค polymerase chain reaction ที่จำเพาะ species ซึ่งแยก Taenia saginata จาก Taenia solium · assay ส่วนใหญ่ต้องใช้เนื้อ parasite จริง แม้บางวิธีดูจะแยกได้จาก DNA ของ egg ใน feces</b> ${S.mu}</li></ul>
 <h3>Treatment and prevention</h3><ul>
 <li>drug: <b>drug ที่เลือกคือ niclosamide · praziquantel, paromomycin หรือ quinacrine เป็นทางเลือกที่ได้ผล</b> ${S.mu}</li>
 <li>การปรุงและการแช่แข็ง: <b>การป้องกัน infection pork tapeworm ต้องปรุง pork จนเนื้อข้างในเป็นสีเทา หรือแช่แข็งที่ลบ 20 องศาเซลเซียสอย่างน้อย 12 ชั่วโมง</b> ${S.mu}</li>
 <li>และ sanitation: <b>เป็นเรื่องสำคัญ ต้องพยายามทุกทางให้ feces ของคนที่มี egg Taenia solium อยู่ห่างจากน้ำและพืชที่ pig กิน</b> ${S.mu}</li></ul>`});

SEC.push({id:"cysticercosis",k:"b",t:"Cysticercosis",mm:"When man eats the egg",leg:[],
notes:()=>`<h3>Man as the intermediate host</h3><ul>
 <li>นิยาม: <b>cysticercosis คือ infection ของคนด้วยระยะ larva ของ Taenia solium หรือ cysticercus ซึ่งปกติติด pig</b> ${S.mu}</li>
 <li>ทางได้รับหลัก: <b>การที่คนกินน้ำหรือพืชที่ปนเปื้อน egg Taenia solium จาก feces ของคนเริ่ม infection</b> ${S.mu}</li>
 <li>และทางที่สอง: <b>autoinfection เกิดได้เมื่อ egg จากผู้ที่ติด adult worm ถูกส่งจาก perianal area เข้าปากด้วยนิ้วที่ปนเปื้อน</b> ${S.mu}</li>
 <li>และทางที่สามที่แปลกที่สุด: <b>autoinfection อาจเกิดเมื่อ proglottid ที่มี egg ถูกขย้อนจาก small bowel กลับเข้า stomach ซึ่งทำให้ egg ฟักและปล่อย oncosphere ที่ infective</b> ${S.mu}</li>
 <li>สิ่งที่เกิดต่อ: <b>เมื่อถูกกินเข้าไป egg ฟักใน stomach ของ intermediate host ปล่อย hexacanth embryo หรือ oncosphere · oncosphere ไชผ่านผนัง intestine และย้ายใน circulation ไปสู่ tissue ซึ่งมันเจริญเป็น cysticercus ใน 3 ถึง 4 เดือน</b> ${S.mu}</li>
 <li>ที่ไป: <b>cysticercus อาจเจริญใน muscle, connective tissue, brain, lung และ eye และคงมีชีวิตได้นานถึง 5 ปี</b> ${S.mu}</li>
 <li>ระบาดวิทยา: <b>cysticercosis พบในพื้นที่ที่ Taenia solium มีความชุก และสัมพันธ์โดยตรงกับการปนเปื้อนของ feces คน</b> ${S.mu}</li></ul>
 <h3>Where the cyst sits decides the disease</h3><ul>
 <li>ตำแหน่งที่เงียบ: <b>cysticercus ไม่กี่อันในบริเวณที่ไม่สำคัญเช่น subcutaneous tissue อาจไม่ก่ออาการ</b> ${S.mu}</li>
 <li>และตำแหน่งที่ร้าย: <b>disease ที่รุนแรงตามมาเมื่อ cysticercus ไปอยู่ในบริเวณสำคัญเช่น brain กับ eye</b> ${S.mu}</li>
 <li>ที่ brain: <b>อาจก่อ hydrocephalus, meningitis, การบาดเจ็บของ cranial nerve, ชัก reflex ไวเกิน และความผิดปกติของการมองเห็น</b> ${S.mu}</li>
 <li>ที่ eye: <b>อาจเสีย visual acuity และถ้า larva ไปอยู่ตาม optic tract จะเกิด visual field defect</b> ${S.mu}</li>
 <li>และกลไกที่อธิบายช่วงเวลาของอาการ: <b>ปฏิกิริยาของ tissue ต่อ larva ที่ยังมีชีวิตอาจเป็นเพียงปานกลาง จึงทำให้อาการน้อย · แต่การตายของ larva ปล่อยสาร antigen ที่กระตุ้นปฏิกิริยา inflammation ที่ชัดเจน · อาการจึงกำเริบเป็น fever ปวด muscle และ eosinophilia</b> ${S.mu}</li></ul>
 <h3>Diagnosis</h3><ul>
 <li>วิธีพื้นฐาน: <b>การมี cysticercus มักยืนยันจากการเห็น cysticercus ที่เกิด calcification ใน radiograph ของ soft tissue การผ่าเอา subcutaneous nodule ออก และการเห็น cyst ใน eye</b> ${S.mu}</li>
 <li>ที่ central nervous system: <b>lesion ตรวจพบได้ด้วย computed tomography, radioisotope scanning หรือ ultrasonography</b> ${S.mu}</li>
 <li>serology: <b>มุ่งตรวจ antibody ต่อ Taenia solium สำหรับ diagnose neurocysticercosis · อาจเกิดผลบวกลวงในผู้ที่มี helminthic infection อื่น</b> ${S.mu}</li>
 <li>antigen: <b>มีการตรวจ antigen ของ Taenia solium ใน serum หรือ cerebrospinal fluid ในราย cysticercosis ของคน · แม้ assay เหล่านี้ตรวจภาระ parasite ที่น้อยกว่า 50 cyst ในสัตว์ที่ติด organism ได้ แต่ยังไม่ถูกใช้เป็นประจำนอกงานวิจัย</b> ${S.mu}</li>
 <li>และที่ที่มันน่าจะมีประโยชน์: <b>การตรวจ antigen Taenia solium น่าจะเป็นเครื่องมือที่ช่วยติดตามการดำเนินโรคของ patient ที่มี subarachnoid neurocysticercosis รุนแรง ซึ่งระดับ antigen สูง</b> ${S.mu}</li></ul>
 <h3>Treatment</h3><ul>
 <li>drug: <b>drug ที่เลือกสำหรับ cysticercosis คือ praziquantel หรือ albendazole</b> ${S.mu}</li>
 <li>และสิ่งที่ต้องให้ร่วม: <b>การให้ steroid ร่วมอาจจำเป็นเพื่อลดการตอบสนองทาง inflammation ต่อ larva ที่กำลังตาย</b> ${S.mu}</li>
 <li>การ surgery: <b>การผ่าเอา cerebral และ ocular cyst ออกอาจจำเป็น</b> ${S.mu}</li>
 <li>และกุญแจของการควบคุม: <b>สิ่งสำคัญต่อการป้องกันและควบคุม infection ในคนคือการรักษาผู้ที่มี adult Taenia solium เพื่อลดการส่งต่อ egg และการกำจัด feces ของคนอย่างมีการควบคุม · มาตรการเหล่านี้ลดโอกาสเกิด infection ใน pig ด้วย</b> ${S.mu}</li></ul>`});

SEC.push({id:"taenia-saginata",k:"b",t:"Taenia saginata",mm:"Beef tapeworm",leg:[],
notes:()=>`<h3>The cycle and the one thing it does not do</h3><ul>
 <li>ทางได้รับ: <b>วงจรชีวิตของ Taenia saginata หรือ beef tapeworm คล้าย Taenia solium โดย infection เกิดหลังกิน cysticercus ในเนื้อ beef ที่ปรุงไม่สุกพอ</b> ${S.mu}</li>
 <li>แล้ว<b>หลังออกจากถุง larva เจริญเป็น adult ใน small bowel และเริ่มสร้าง egg ใน proglottid ที่กำลังแก่</b> ${S.mu}</li>
 <li>ขนาดและอายุ: <b>adult worm อาจเป็น parasite ใน jejunum กับ small bowel ของคนได้นานถึง 25 ปี และยาวถึง 10 เมตร</b> ${S.mu}</li>
 <li>และข้อที่สำคัญที่สุดในการเทียบกับ Taenia solium: <b>ต่างจาก infection Taenia solium คือ cysticercosis จาก Taenia saginata ไม่เกิดในคน</b> ${S.mu}</li>
 <li>และความต่างทางโครงสร้าง: <b>adult Taenia saginata ต่างจาก Taenia solium ที่ไม่มีวง hooklet บน scolex และมีโครงสร้าง uterine branch ของ proglottid ที่ต่างกัน · gravid proglottid ยาวกว่ากว้าง คือ 18 ถึง 20 คูณ 5 ถึง 7 มิลลิเมตร และมี lateral uterine branch 15 ถึง 30 อัน</b> ${S.mu}</li>
 <li>และข้อที่ควรรู้ในทางปฏิบัติ: <b>ข้อเท็จจริงเหล่านี้สำคัญในการแยก tapeworm สองตัว แต่ไม่มีผลต่อการรักษา</b> ${S.mu}</li></ul>
 <h3>Epidemiology and clinical picture</h3><ul>
 <li>พื้นที่: <b>Taenia saginata พบทั่วโลกและเป็นเหตุหนึ่งที่พบบ่อยที่สุดของ cestode infection ในสหรัฐอเมริกา</b> ${S.mu}</li>
 <li>วงจรในชุมชน: <b>คนกับ cattle สืบวงจรชีวิตต่อกัน คือ feces ของคนปนเปื้อนน้ำและพืชด้วย egg ซึ่งถูก cattle กิน · cysticercus ใน cattle สร้าง adult tapeworm ในคนเมื่อกิน beef ที่ดิบหรือปรุงไม่สุกพอ</b> ${S.mu}</li>
 <li>อาการ: <b>syndrome ที่เกิดจาก infection Taenia saginata คล้าย intestinal infection จาก Taenia solium · patient มักไม่มีอาการ หรืออาจบ่นปวด abdomen ไม่ชัดเจน อาหารไม่ย่อยเรื้อรังและปวดหิว</b> ${S.mu}</li>
 <li>และสัญญาณที่จำเพาะ: <b>proglottid อาจเคลื่อนออกทางทวารหนักเองโดยตรง</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li>วิธี: <b>การ diagnose คล้าย Taenia solium คือการได้ proglottid กับ egg หรือได้ worm ทั้งตัวที่ scolex ไม่มี hooklet · การศึกษา uterine branch ใน proglottid แยก Taenia saginata จาก Taenia solium</b> ${S.mu}</li>
 <li>การตรวจอื่น: <b>มีการตรวจ antigen ใน stool หรือ coproantigen ด้วย ELISA ตั้งแต่ปี 1990 แต่ assay นี้ใช้ในงานวิจัยเป็นหลักเพราะความพร้อมใช้จำกัด · มีรายงานเทคนิค polymerase chain reaction ที่จำเพาะ species เพื่อตรวจ DNA ของ parasite และแยก Taenia saginata จาก Taenia solium</b> ${S.mu}</li>
 <li>drug: niclosamide โดยมี praziquantel เป็นทางเลือก เหมือน Taenia solium</li>
 <li>การควบคุม: <b>การให้ความรู้เรื่องการปรุง beef และการควบคุมการกำจัด feces ของคนเป็นมาตรการที่สำคัญ</b> ${S.mu}</li></ul>`});

SEC.push({id:"diphyllobothrium",k:"c",t:"Diphyllobothrium latum",mm:"Fish tapeworm",leg:[],
notes:()=>`<h3>Two intermediate hosts and the longest worm</h3><ul>
 <li>ขนาด: <b>Diphyllobothrium latum หรือ fish tapeworm เป็น tapeworm ตัวใหญ่ที่สุดตัวหนึ่ง คือยาว 20 ถึง 30 ฟุต · สาย proglottid หรือ strobila อาจยาวถึง 10 เมตร</b> ${S.mu}</li>
 <li>วงจร: <b>มีวงจรชีวิตซับซ้อนที่ต้องมี intermediate host สองตัว คือ freshwater crustacean กับ freshwater fish</b> ${S.mu}</li>
 <li>ชื่อของ larva: <b>larval worm รูปริบบิ้นในเนื้อ freshwater fish เรียกว่า sparganum · การกิน sparganum นี้ใน fish ที่ดิบหรือปรุงไม่สุกพอเริ่ม infection</b> ${S.mu}</li>
 <li>scolex ที่จำได้: <b>scolex ของ Diphyllobothrium latum รูปเหมือนปลายหลาวและมี groove ยาวด้านข้างที่เรียกว่า bothria ซึ่งทำหน้าที่เป็น organ of attachment</b> ${S.mu}</li>
 <li>proglottid ที่จำได้: <b>proglottid ของ Diphyllobothrium latum กว้างกว่ายาวมาก คือราว 8 คูณ 4 มิลลิเมตร มีโครงสร้าง uterus กลางที่เหมือนดอกกุหลาบ และสร้าง egg ที่มี operculum คล้าย egg ของ fluke พร้อมปุ่มบนเปลือกที่ก้น egg</b> ${S.mu}</li>
 <li>กำลังผลิต: <b>adult worm อาจสร้าง egg ได้เป็นเดือนหรือเป็นปี · มีการปล่อย egg มากกว่า 1 ล้าน egg ต่อวันเข้าสู่กระแส feces</b> ${S.mu}</li></ul>
 <h3>The sequence outside man</h3><ul>
 <li><b>เมื่อถึง fresh water egg ที่ยังไม่พัฒนาและมี operculum ต้องใช้เวลา 2 ถึง 4 สัปดาห์เพื่อพัฒนารูป larva ที่มี cilia และว่ายได้อิสระ เรียกว่า coracidium</b> ${S.mu}</li>
 <li>แล้ว<b>coracidium ที่พัฒนาเต็มที่ออกจาก egg ทาง operculum และถูก crustacean เล็ก ๆ ที่เรียกว่า copepod เช่น Cyclops กับ Diaptomus species กินเข้าไป · จากนั้น coracidium เจริญเป็น procercoid</b> ${S.mu}</li>
 <li>แล้ว<b>crustacean ที่มีระยะ larva ถูก fish กิน และ plerocercoid ที่ infective หรือ sparganum เจริญใน muscle ของ fish</b> ${S.mu}</li>
 <li>และสิ่งที่ขยายวงจร: <b>ถ้า fish ตัวนั้นถูก fish อีกตัวกิน sparganum ก็ย้ายเข้าไปใน muscle ของ fish ตัวที่สอง</b> ${S.mu}</li></ul>
 <h3>Epidemiology</h3><ul>
 <li>พื้นที่: <b>infection Diphyllobothrium latum พบทั่วโลก และมีความชุกสูงสุดในเขตทะเลสาบเย็นที่นิยมกิน fish ดิบหรือดอง</b> ${S.mu}</li>
 <li>พฤติกรรมที่เป็นเหตุ: <b>การปรุงไม่พอบนกองไฟตั้งแคมป์ และการชิมกับปรุงรส gefilte fish เป็นเหตุของ infection หลายราย</b> ${S.mu}</li>
 <li>reservoir: <b>สัตว์ป่าที่ติด organism เช่น bear, mink, walrus และสมาชิกของตระกูล canine กับ feline ที่กิน fish เป็นแหล่งของ infection ในคนด้วย</b> ${S.mu}</li>
 <li>และสิ่งที่ค้ำวงจรไว้: <b>การทิ้ง sewage ดิบลงในทะเลสาบน้ำจืดมีส่วนทำให้ tapeworm นี้แพร่ต่อ</b> ${S.mu}</li>
 <li>และบริบทปัจจุบัน: <b>การบริโภค salmon ดิบ โดยเฉพาะที่มาจากการเพาะเลี้ยง เป็นความเสี่ยงของ diphyllobothriasis ในคน</b> ${S.mu}</li></ul>
 <h3>Vitamin B12</h3><ul>
 <li>ส่วนใหญ่: <b>เหมือน infection จาก adult tapeworm ส่วนใหญ่คือ infection Diphyllobothrium latum ส่วนใหญ่ไม่มีอาการ</b> ${S.mu}</li>
 <li>เมื่อมีอาการ: <b>บางครั้ง patient บ่นปวดลิ้นปี่ ปวดเกร็งท้อง nausea vomiting และ weight loss</b> ${S.mu}</li>
 <li>และกลไกที่ทำให้ tapeworm ตัวนี้พิเศษ: <b>มากถึง 40% ของผู้ที่เป็นพาหะ Diphyllobothrium latum อาจมีระดับ vitamin B12 ใน serum ต่ำ ซึ่งน่าจะเกิดจากการแข่งขันระหว่าง host กับ worm เพื่อ vitamin B12 จากอาหาร</b> ${S.mu}</li>
 <li>และสัดส่วนที่แสดงอาการจริง: <b>เพียง 0.1% ถึง 2% ของผู้ที่ติด Diphyllobothrium latum เกิดอาการทางคลินิกของการขาด vitamin B12 ได้แก่ megaloblastic anemia และอาการทาง neurologic เช่น ชา เสียวแปลบและการเสียความรู้สึกสั่นสะเทือน</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li><b>การส่อง stool พบ egg ที่ย้อมติดสี bile มี operculum และมีปุ่มที่ก้นเปลือก · ขนาด 45 คูณ 90 ไมโครเมตร และต่างจาก egg ของ tapeworm อื่นคือมี operculum</b> ${S.mu}</li>
 <li>และ<b>อาจพบ proglottid แบบที่มีโครงสร้าง uterus รูปดอกกุหลาบใน specimen stool ด้วย · เทคนิคทำให้เข้มข้นมักไม่จำเป็นเพราะ worm สร้าง egg จำนวนมาก</b> ${S.mu}</li>
 <li>สิ่งที่ไม่ช่วย: <b>ทั้ง serologic และ molecular based detection ไม่เกี่ยวข้องกับการ diagnose infection จาก Diphyllobothrium latum</b> ${S.mu}</li>
 <li>drug: <b>drug ที่เลือกคือ niclosamide โดยมี praziquantel กับ paromomycin เป็นทางเลือกที่ยอมรับได้</b> ${S.mu}</li>
 <li>และสิ่งที่ต้องให้ร่วม: <b>การเสริม vitamin B12 อาจจำเป็นในผู้ที่มีหลักฐานของการขาด vitamin B12 ทางคลินิก</b> ${S.mu}</li>
 <li>การควบคุม: <b>ความชุกของ infection นี้ลดได้ด้วยการเลี่ยงการกิน fish ที่ปรุงไม่สุกพอ การควบคุมการกำจัด feces ของคน โดยเฉพาะการบำบัด sewage อย่างเหมาะสมก่อนทิ้งลงทะเลสาบ และการรักษา infection ทันที</b> ${S.mu}</li></ul>`});

SEC.push({id:"sparganosis",k:"c",t:"Sparganosis",mm:"The larva in the wrong place",leg:[],
notes:()=>`<h3>How it happens</h3><ul>
 <li>ตัวการ: <b>รูป larva ของ tapeworm หลายตัวที่ใกล้ชิดกับ Diphyllobothrium latum ซึ่งส่วนใหญ่คือ Spirometra species ก่อ disease ในคนที่ subcutaneous site และใน eye</b> ${S.mu}</li>
 <li>บทบาทของคน: <b>ในกรณีเหล่านี้คนทำหน้าที่เป็น end stage host ของระยะ larva หรือ sparganum</b> ${S.mu}</li>
 <li>ทางได้รับหลัก: <b>infection ได้รับเป็นหลักจากการดื่มน้ำบ่อหรือน้ำในคูที่มี crustacean หรือ copepod ซึ่งพา larval tapeworm</b> ${S.mu}</li>
 <li>แล้ว<b>รูป larva นี้ไชผ่านผนัง intestine และย้ายไปยังตำแหน่งต่าง ๆ ในร่างกาย ซึ่งมันเจริญเป็น sparganum</b> ${S.mu}</li>
 <li>และทางได้รับที่สองซึ่งแปลก: <b>infection เกิดได้ถ้ากินลูกอ๊อด กบและงูแบบดิบ หรือถ้าเอาเนื้อของสัตว์เหล่านี้มาพอกแผล</b> ${S.mu}</li>
 <li>และกลไกของทางนั้น: <b>larval worm ออกจากเนื้อที่ค่อนข้างเย็นของสัตว์ที่ตายแล้ว และย้ายเข้าสู่เนื้อที่อุ่นของคน</b> ${S.mu}</li>
 <li>พื้นที่: <b>มีรายงานรายจากหลายส่วนของโลกรวมถึงสหรัฐอเมริกา แต่ infection มีความชุกสูงสุดในเอเชีย · ไม่ว่าที่ใด การดื่มน้ำที่ปนเปื้อนและการกินเนื้อลูกอ๊อด กบและงูดิบนำไปสู่ infection</b> ${S.mu}</li></ul>
 <h3>Clinical picture</h3><ul>
 <li>ที่ subcutaneous site: <b>sparganosis ก่อปฏิกิริยา inflammation ของ tissue ที่ปวดและเกิดก้อน</b> ${S.mu}</li>
 <li>ที่ eye: <b>ปฏิกิริยาของ tissue ปวดอย่างรุนแรง และ periorbital edema พบบ่อย · corneal ulcer อาจเกิดเมื่อมีการเกี่ยวข้องของ eye</b> ${S.mu}</li>
 <li>และบริบทที่อธิบาย ocular disease: <b>disease ที่ eye มักสัมพันธ์กับการใช้เนื้อกบหรืองูพอกแผลใกล้ eye</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li>พยาธิวิทยา: <b>ชิ้น tissue ที่ตัดออกด้วยการ surgery แสดงลักษณะเฉพาะของ tapeworm ได้แก่ parenchyma ที่คดเคี้ยวมากและ calcareous corpuscle ที่ย้อมติดสีเข้ม</b> ${S.mu}</li>
 <li>treatment: <b>การผ่าออกเป็นแนวทางที่ใช้กันมา · อาจใช้ praziquantel แต่ไม่มีข้อมูลทางคลินิกสนับสนุนประสิทธิภาพ</b> ${S.mu}</li>
 <li>การป้องกัน: <b>การให้ความรู้เรื่องการปนเปื้อนที่อาจเกิดใน drinking water ด้วย crustacean ที่พา larval worm เป็นสิ่งจำเป็น และการปนเปื้อนมักเกิดในน้ำบ่อกับน้ำในคู · ควรเลี่ยงการกินเนื้อกบกับงูดิบและการใช้เนื้อเหล่านั้นพอกแผล</b> ${S.mu}</li></ul>`});

SEC.push({id:"echinococcus-granulosus",k:"d",t:"Echinococcus granulosus",mm:"Unilocular hydatid cyst",leg:[],
notes:()=>`<h3>A dead-end cycle</h3><ul>
 <li>บทบาทของคน: <b>infection Echinococcus granulosus เป็นอีกตัวอย่างของ infection ในคนโดยอุบัติเหตุ โดยคนทำหน้าที่เป็น intermediate host ที่เป็นทางตัน ในวงจรชีวิตที่เกิดตามธรรมชาติในสัตว์อื่น</b> ${S.mu}</li>
 <li>วงจรธรรมชาติ: <b>adult Echinococcus granulosus พบในธรรมชาติใน intestine ของ canine คือ dog, fox, wolf, coyote, jackal และ dingo · ระยะ larval cyst อยู่ใน viscera ของ herbivore คือ sheep, cattle, swine, deer, moose และ elk</b> ${S.mu}</li>
 <li>โครงสร้าง worm: <b>worm ประกอบด้วย scolex คล้าย Taenia ที่มี sucking disk สี่อันและ hooklet สองแถว กับ strobila ที่มี proglottid เพียงสามปล้อง คือ immature หนึ่ง mature หนึ่งและ gravid หนึ่ง</b> ${S.mu}</li>
 <li>egg: <b>adult tapeworm ใน intestine ของ canine สร้าง egg ที่ infective ซึ่งออกมากับ feces · egg มีลักษณะเหมือน egg ของ Taenia species</b> ${S.mu}</li>
 <li>ในคน: <b>เมื่อคนกิน egg เหล่านี้ larval stage ที่มีตะขอหกอันเรียกว่า oncosphere จะฟัก · oncosphere ไชผ่านผนัง intestine ของคนและเข้า circulation เพื่อถูกพาไปยังตำแหน่ง tissue ต่าง ๆ โดยหลักคือ liver กับ lung แต่ยังรวม central nervous system กับ bone</b> ${S.mu}</li>
 <li>และสิ่งที่ปิดวงจรในธรรมชาติ: <b>วงจรเดียวกันเกิดใน viscera ของ herbivore · เมื่อ herbivore ถูก canine ล่า หรือ viscera ถูกให้ canine กิน การกิน cyst สร้าง adult tapeworm ใน intestine ของ canine เพื่อปิดวงจรและเริ่มสร้าง egg ใหม่</b> ${S.mu}</li>
 <li>และข้อที่ต้องไม่สับสน: <b>adult tapeworm ไม่เจริญใน intestine ของ herbivore หรือของคน</b> ${S.mu}</li></ul>
 <h3>The unilocular cyst</h3><ul>
 <li>โครงสร้าง: <b>ในคน larva สร้าง unilocular hydatid cyst ซึ่งเป็นโครงสร้างที่โตช้า คล้าย tumor และกินที่ ล้อมด้วย laminated germinative membrane</b> ${S.mu}</li>
 <li>สิ่งที่ membrane สร้าง: <b>membrane นี้สร้างโครงสร้างบนผนังที่เรียกว่า brood capsule ซึ่งเป็นที่ที่หัว tapeworm หรือ protoscolex เจริญขึ้น</b> ${S.mu}</li>
 <li>และ<b>daughter cyst อาจเจริญใน mother cyst เดิมและสร้าง brood capsule กับ protoscolex ด้วย · cyst กับ daughter cyst สะสม fluid ขณะโต</b> ${S.mu}</li>
 <li>อันตรายของ fluid นั้น: <b>fluid นี้อาจเป็นพิษ และถ้าหลั่งเข้าโพรงร่างกายอาจเกิด anaphylactic shock และเสียชีวิต</b> ${S.mu}</li>
 <li>และอันตรายที่สอง: <b>การหลั่งและการหลุดของ protoscolex นำไปสู่การเกิด cyst ในตำแหน่งอื่น เพราะ protoscolex มีศักยภาพในการเจริญเป็น cyst ใหม่</b> ${S.mu}</li>
 <li>hydatid sand: <b>สุดท้าย brood capsule กับ daughter cyst สลายใน mother cyst ปล่อย protoscolex ที่สะสมไว้ออกมา ซึ่งเรียกว่า hydatid sand</b> ${S.mu}</li>
 <li>ขนาด: <b>cyst แบบนี้เรียกว่า unilocular cyst เพื่อแยกจาก cyst ที่เกี่ยวข้องซึ่งโตต่างกัน · โดยทั่วไป unilocular cyst มีขนาดราว 5 เซนติเมตร แต่มีรายงานบางอันใหญ่ถึง 20 เซนติเมตรและมี fluid เกือบ 2 ลิตร · cyst อาจตายและเกิด calcification ในเวลายาวนาน</b> ${S.mu}</li>
 <li>ระบาดวิทยา: <b>infection ของคนด้วย unilocular cyst Echinococcus granulosus สัมพันธ์โดยตรงกับการเลี้ยง sheep ในหลายประเทศในยุโรป อเมริกาใต้ แอฟริกา เอเชีย ออสเตรเลียและนิวซีแลนด์ · พบในแคนาดาและในสหรัฐอเมริกา โดยมีรายงานในอะแลสกา ยูทาห์ นิวเมกซิโก แอริโซนา แคลิฟอร์เนียและลุ่มแม่น้ำมิสซิสซิปปีตอนล่าง</b> ${S.mu}</li>
 <li>และทางได้รับ: <b>infection ของคนตามหลังการกินน้ำหรือพืชที่ปนเปื้อน รวมถึงการส่งจากมือเข้าปากของ feces canine ที่พา egg ที่ infective</b> ${S.mu}</li></ul>
 <h3>Pressure, then rupture</h3><ul>
 <li>ช่วงเวลา: <b>เพราะ unilocular cyst โตช้า อาจผ่านไป 5 ถึง 20 ปีก่อนจะมีอาการ · ในหลายกรณีดูเหมือน cyst มีอายุเท่ากับ host ของมัน</b> ${S.mu}</li>
 <li>สัญญาณแรก: <b>แรงกดของ cyst ที่ขยายตัวใน organ มักเป็นสัญญาณแรกของ infection · ในรายส่วนใหญ่ cyst อยู่ที่ liver หรือ lung</b> ${S.mu}</li>
 <li>ที่ liver: <b>cyst อาจกดทั้ง bile duct กับ blood vessel และก่อความปวดกับการแตกของ biliary tract</b> ${S.mu}</li>
 <li>ที่ lung: <b>cyst อาจก่อไอ dyspnea และเจ็บอก</b> ${S.mu}</li>
 <li>การแตก: <b>การแตกของ cyst เกิดได้ใน 20% ของราย ก่อ fever, urticaria และบางครั้ง anaphylactic shock กับการเสียชีวิต ซึ่งเกิดจากการปล่อยสิ่งที่อยู่ใน cyst ที่เป็น antigen</b> ${S.mu}</li>
 <li>และผลที่สอง: <b>การแตกอาจนำไปสู่การกระจายของ infection จากการปล่อย protoscolex นับพันตัว</b> ${S.mu}</li>
 <li>ที่ bone และ brain: <b>ใน bone cyst ทำให้โพรง marrow และ bone เองสึก · ใน brain อาจเกิดความเสียหายรุนแรงจากการโตแบบ tumor ของ cyst เข้าไปใน brain tissue</b> ${S.mu}</li></ul>
 <h3>Diagnosis without aspirating</h3><ul>
 <li>ข้อหลัก: <b>การ diagnose hydatid disease ยาก และขึ้นกับการตรวจทางคลินิก radiograph และ serology เป็นหลัก</b> ${S.mu}</li>
 <li>ภาพ: <b>การตรวจทางรังสี การ scan, computed tomography และ ultrasound มีค่าทั้งหมดและอาจให้หลักฐานแรกของการมี cyst</b> ${S.mu}</li>
 <li>และสิ่งที่ห้ามทำ: <b>การเจาะดูดสิ่งใน cyst อาจแสดง protoscolex หรือ hydatid sand ได้ แต่เป็นข้อห้ามเพราะความเสี่ยงของ anaphylaxis และการกระจายของ infection</b> ${S.mu}</li>
 <li>serology: <b>อาจมีประโยชน์ แต่ผลลบใน 10% ถึง 40% ของ infection · sensitive กว่าในรายที่ cyst อยู่ที่ liver มากกว่ารายที่อยู่ที่ lung</b> ${S.mu}</li>
 <li>และสิ่งที่พบใน specimen ที่ตัดออก: <b>การย้อมผนัง cyst ด้วย hematoxylin and eosin หลังตัดขวางแสดงชั้น laminated ที่ไม่มีเซลล์ และการส่องสิ่งที่อยู่ใน cyst แสดง protoscolex ที่มี hooklet กับ sucker</b> ${S.mu}</li></ul>
 <h3>Treatment</h3><ul>
 <li>วิธีหลัก: <b>การ surgery เอา cyst ออกเป็น treatment ที่เลือก</b> ${S.mu}</li>
 <li>เทคนิค: <b>ในบางกรณีเจาะดูด cyst ก่อนเพื่อเอา fluid กับ hydatid sand ออก แล้วหยอด formalin เพื่อฆ่าและทำลายพิษของ fluid ที่เหลือ สุดท้ายม้วนเข้าเป็นถุงแบบ marsupial และเย็บปิด</b> ${S.mu}</li>
 <li>เมื่อผ่าไม่ได้: <b>ถ้า surgery ไม่ได้เพราะตำแหน่งของ cyst อาจพิจารณาการรักษาด้วย albendazole, mebendazole หรือ praziquantel ขนาดสูง</b> ${S.mu}</li>
 <li>การควบคุม: <b>ปัจจัยที่สำคัญที่สุดในการป้องกันและควบคุม echinococcosis คือการให้ความรู้เรื่องการส่งต่อ infection และบทบาทของ canine ในวงจรชีวิต</b> ${S.mu}</li>
 <li>และมาตรการที่เจาะจง: <b>สุขอนามัยส่วนบุคคลที่เหมาะสมกับการล้างมือและเครื่องครัวในสภาพแวดล้อมที่มี dog อยู่เป็นเรื่องสำคัญ · ไม่ควรให้ dog อยู่ใกล้บริเวณที่ชำแหละสัตว์ และไม่ควรให้ viscera ของสัตว์ที่ถูกฆ่าเป็นอาหารของ dog เลย · ในบางพื้นที่การกำจัด dog จรจัดลดอัตราการเกิด infection</b> ${S.mu}</li></ul>`});

SEC.push({id:"echinococcus-multilocularis",k:"d",t:"Echinococcus multilocularis",mm:"Alveolar hydatid cyst",leg:[],
notes:()=>`<h3>A cyst that behaves like a carcinoma</h3><ul>
 <li>วงจร: <b>เหมือน infection Echinococcus granulosus คือ infection ของคนด้วย Echinococcus multilocularis เกิดโดยอุบัติเหตุ</b> ${S.mu}</li>
 <li>host ของ adult: <b>adult Echinococcus multilocularis พบหลักใน fox กับ wolf แม้ dog กับ cat ในฟาร์มเก็บมันไว้ในบางสภาพแวดล้อมชนบท</b> ${S.mu}</li>
 <li>intermediate host: <b>ที่เก็บระยะ cyst คือ rodent ได้แก่ mouse, vole, shrew และ lemming</b> ${S.mu}</li>
 <li>ทางได้รับในคน: <b>คนติดระยะ cyst จากการสัมผัส feces ของ fox, dog หรือ cat ที่ปนเปื้อน egg</b> ${S.mu}</li>
 <li>และกลุ่มอาชีพที่เสี่ยง: <b>ผู้ดักสัตว์และคนงานที่จับหนังสัตว์อาจติด organism จากการสูดฝุ่น feces ที่พา egg</b> ${S.mu}</li>
 <li>เส้นทาง: <b>egg ที่ infective ฟักและไชผ่าน intestinal tract เพื่อกลายเป็น oncosphere · รูปเหล่านี้เข้า circulation และไปอยู่หลักที่ liver กับ lung แต่อาจไปที่ brain ได้ด้วย</b> ${S.mu}</li>
 <li>โครงสร้างที่ต่างจาก granulosus: <b>alveolar hydatid cyst เจริญเป็นโครงสร้างแบบ alveolar หรือรังผึ้ง ที่ไม่มี unilocular limiting mother cyst laminated membrane คลุม</b> ${S.mu}</li>
 <li>และกลไกการโต: <b>cyst โตด้วย exogenous budding และสุดท้ายดูคล้าย carcinoma</b> ${S.mu}</li>
 <li>พื้นที่: <b>Echinococcus multilocularis พบหลักในพื้นที่เหนือ เช่นแคนาดา อดีตสหภาพโซเวียต ญี่ปุ่นตอนเหนือ ยุโรปกลาง และในสหรัฐอเมริกาคืออะแลสกา มอนแทนา นอร์ทกับเซาท์ดาโคตา มินนิโซตาและไอโอวา</b> ${S.mu}</li>
 <li>และสัญญาณการขยายตัว: <b>มีหลักฐานว่าวงจรชีวิตอาจขยายไปยังรัฐอื่นในภาคกลางตะวันตก ซึ่ง fox กับ mouse ส่งต่อ organism ไปยัง dog กับ cat และสุดท้ายถึงคน</b> ${S.mu}</li></ul>
 <h3>The most lethal worm infection</h3><ul>
 <li>ช่วงเวลา: <b>เพราะโตช้า Echinococcus multilocularis อาจอยู่ใน tissue ของคนหลายปีก่อนที่อาการจะปรากฏ</b> ${S.mu}</li>
 <li>ที่ liver: <b>cyst สุดท้ายเลียน carcinoma โดยมี liver โตและการอุดกั้นทาง biliary กับ portal</b> ${S.mu}</li>
 <li>และ<b>การโตมักกระจายไปที่ lung กับ brain</b> ${S.mu}</li>
 <li>ภาพรวม: <b>ภาวะขาดสารอาหาร ascites และ portal hypertension ที่เกิดจาก Echinococcus multilocularis สร้างภาพที่เหมือน hepatic cirrhosis</b> ${S.mu}</li>
 <li>และข้อที่ต้องจำ: <b>ในบรรดา infection จาก worm ทั้งหมดของคน Echinococcus multilocularis เป็นหนึ่งในตัวที่ถึงแก่ชีวิตมากที่สุด · ถ้าไม่รักษา อัตราตายราว 70%</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li>ข้อที่ต่างจาก granulosus: <b>ต่างจาก Echinococcus granulosus คือรูปใน tissue ของ Echinococcus multilocularis ไม่มี protoscolex และเนื้อนั้นคล้าย neoplasm มากจนแม้พยาธิแพทย์ก็เข้าใจผิดว่าเป็น carcinoma</b> ${S.mu}</li>
 <li>และสิ่งที่ช่วย: <b>วิธีทางรังสีกับเทคนิค scan ช่วยได้ และมีวิธีทาง serology</b> ${S.mu}</li>
 <li>การ surgery: <b>การผ่าเอา cyst ออกมีข้อบ่งชี้ โดยเฉพาะถ้าตัดบริเวณ hepatic ได้ทั้งส่วน · แนวทาง surgery เดียวกันใช้กับ lesion ที่ lung ซึ่งตัด lobe ได้</b> ${S.mu}</li>
 <li>drug: <b>mebendazole กับ albendazole ที่ใช้รักษา Echinococcus granulosus ให้ clinical cure ได้</b> ${S.mu}</li>
 <li>และการควบคุม: <b>เหมือน Echinococcus granulosus คือการให้ความรู้ สุขอนามัยส่วนบุคคลที่เหมาะสม และการถ่ายพยาธิ dog กับ cat ในฟาร์มเป็นเรื่องสำคัญ · สำคัญอย่างยิ่งที่จะรักษาสัตว์ที่มีการสัมผัสกับเด็ก</b> ${S.mu}</li></ul>`});

SEC.push({id:"hymenolepis",k:"c",t:"Hymenolepis and Dipylidium",mm:"Dwarf and flea tapeworms",leg:[],
draw:()=>tbl(["Feature","Hymenolepis nana","Hymenolepis diminuta","Dipylidium caninum"],[
 ["Length","2 ถึง 4 เซนติเมตร","20 ถึง 60 เซนติเมตร","ราว 15 เซนติเมตร"],
 ["Intermediate host","ไม่ต้องมี · beetle ได้ด้วย","larval insect หรือ mealworm","dog และ cat flea"],
 ["Scolex","มี hooklet","ไม่มี hooklet","—"],
 ["Egg","30 ถึง 45 ไมโครเมตร มี polar filament","70 ถึง 85 ไมโครเมตร ย้อมติดสี bile ไม่มี polar filament","อยู่เป็นห่อ มีได้ถึง 25 egg"],
 ["Autoinfection","เกิดได้","ไม่","ไม่"],
 ["Drug of choice","praziquantel","niclosamide","—"]]),
notes:()=>`<h3>Hymenolepis nana — the only tapeworm with no intermediate host</h3><ul>
 <li>ขนาด: <b>Hymenolepis nana หรือ dwarf tapeworm ยาวเพียง 2 ถึง 4 เซนติเมตร ไม่เหมือน Taenia ที่ยาวหลายเมตร</b> ${S.mu}</li>
 <li>ข้อที่ทำให้มันพิเศษ: <b>วงจรชีวิตเรียบง่ายและไม่ต้องมี intermediate host แม้ mouse กับ beetle อาจติด organism และเข้ามาในวงจรได้</b> ${S.mu}</li>
 <li>เส้นทาง: <b>infection เริ่มเมื่อ embryonated egg ถูกกินเข้าไปและเจริญใน intestinal villi เป็นระยะ larval cysticercoid</b> ${S.mu}</li>
 <li>แล้ว<b>cysticercoid larva นี้เกาะ small bowel ด้วย muscular sucker สี่อันและวง hooklet และเมื่อโตเต็มที่ adult worm สร้าง strobila ของ proglottid ที่เต็มด้วย egg</b> ${S.mu}</li>
 <li>และวงจรที่ปิดตัวเอง: <b>egg ที่ออกมากับ feces infective ทันทีและโดยตรง จึงเริ่มรอบใหม่ · infection อาจได้รับจากการกิน insect intermediate host ที่ติด organism ด้วย</b> ${S.mu}</li>
 <li>autoinfection: <b>Hymenolepis nana ก่อ autoinfection ได้ ซึ่งทำให้ worm burden เพิ่มขึ้นตามมา · egg ฟักใน intestine เจริญเป็น cysticercoid larva แล้วโตเป็น adult worm ได้โดยไม่ออกจาก host</b> ${S.mu}</li>
 <li>และผล: <b>นำไปสู่ hyperinfection ที่มี worm burden หนักมากและอาการทางคลินิกรุนแรง</b> ${S.mu}</li>
 <li>ระบาดวิทยา: <b>Hymenolepis nana พบทั่วโลกในคนและเป็น parasite ที่พบบ่อยของ mouse · เป็น tapeworm infection ที่พบบ่อยที่สุดในอเมริกาเหนือ และบางครั้งเจริญระยะ cysticercoid ใน beetle ซึ่งคนกับ mouse อาจกิน beetle เหล่านี้ใน grain กับแป้งที่ปนเปื้อน</b> ${S.mu}</li>
 <li>และใครเสี่ยง: <b>เด็กเสี่ยงเป็นพิเศษ และเพราะวงจรชีวิตเรียบง่ายของ parasite ครอบครัวที่มีเด็กใน day care center จึงมีปัญหาในการควบคุมการส่งต่อ organism นี้</b> ${S.mu}</li>
 <li>อาการ: <b>เมื่อมี worm ใน intestine เพียงไม่กี่ตัวจะไม่มีอาการ · ใน infection ที่หนัก โดยเฉพาะถ้าเกิด autoinfection กับ hyperinfection patient มี diarrhea ปวด abdomen headache anorexia และอาการไม่ชัดเจนอื่น</b> ${S.mu}</li>
 <li>diagnosis: <b>การส่อง stool พบ egg Hymenolepis nana ที่เป็นลักษณะเฉพาะ คือมี embryo ที่มีตะขอหกอันและมี polar filament · ขนาด 30 ถึง 45 ไมโครเมตร เปลือกบาง · ทั้ง culture, serology, การตรวจ antigen และการตรวจกรดนิวคลีอิกไม่เกี่ยวข้องกับการตรวจและระบุ Hymenolepis nana</b> ${S.mu}</li>
 <li>drug: <b>drug ที่เลือกคือ praziquantel โดยมี niclosamide เป็นทางเลือก · การรักษาราย sanitation ที่ดีขึ้นและสุขอนามัยส่วนบุคคลที่เหมาะสม โดยเฉพาะในครอบครัวและสถานสงเคราะห์ เป็นสิ่งจำเป็นในการควบคุมการส่งต่อ</b> ${S.mu}</li></ul>
 <h3>Hymenolepis diminuta — the mealworm tapeworm</h3><ul>
 <li>ที่ยืน: <b>Hymenolepis diminuta ซึ่งใกล้ชิดกับ Hymenolepis nana เป็น tapeworm ของ rat กับ mouse เป็นหลัก แต่พบในคนด้วย</b> ${S.mu}</li>
 <li>ความต่าง: <b>ต่างจาก Hymenolepis nana ที่ความยาว คือ 20 ถึง 60 เซนติเมตร · scolex ไม่มี hooklet และ egg ใหญ่กว่า ย้อมติดสี bile และไม่มี polar filament · ขนาด egg 70 ถึง 85 ไมโครเมตร</b> ${S.mu}</li>
 <li>และวงจร: <b>วงจรชีวิตซับซ้อนกว่า Hymenolepis nana และต้องมี larval insect หรือ mealworm เพื่อถึงระยะ cysticercoid ที่ infective</b> ${S.mu}</li>
 <li>ทางได้รับ: <b>มีรายงาน infection ทั่วโลกรวมถึงในสหรัฐอเมริกา · larval beetle กับ larval insect อื่นติด organism เมื่อกิน feces ของ rat ที่พา egg Hymenolepis diminuta · คนติด organism จากการกิน larval insect หรือ mealworm ในผลิตภัณฑ์ grain ที่ปนเปื้อนเช่นแป้งกับซีเรียล</b> ${S.mu}</li>
 <li>อาการและ diagnosis: <b>infection เบาไม่ก่ออาการ แต่ worm burden ที่หนักกว่าก่อ nausea abdominal discomfort anorexia และ diarrhea · การส่อง stool แสดง egg ที่ย้อมติดสี bile ซึ่งไม่มี polar filament</b> ${S.mu}</li>
 <li>drug และการควบคุม: <b>drug ที่เลือกคือ niclosamide โดยมี praziquantel เป็นทางเลือก · การควบคุม rodent ในพื้นที่ผลิตหรือเก็บผลิตภัณฑ์ grain เป็นสิ่งจำเป็น และการตรวจผลิตภัณฑ์ grain ที่ไม่ปรุงสุกอย่างละเอียดเพื่อหา mealworm ก็สำคัญ</b> ${S.mu}</li></ul>
 <h3>Dipylidium caninum — the one the pet gives the child</h3><ul>
 <li>ที่ยืน: <b>Dipylidium caninum เป็น tapeworm ขนาดเล็กที่ยาวเฉลี่ยราว 15 เซนติเมตร เป็น parasite ของ dog กับ cat เป็นหลัก แต่ติดคนได้ โดยเฉพาะเด็กที่ถูก pet เลียปาก</b> ${S.mu}</li>
 <li>วงจรที่ต้องนึกออก: <b>วงจรชีวิตมีการเจริญของ larval worm ใน flea ของ dog กับ cat · flea เหล่านี้เมื่อถูกฟันของ pet ที่ติด organism ขยี้ จะถูกพาไปบนลิ้นเข้าสู่ปากของเด็กเมื่อเด็กจูบ pet หรือสัตว์เลียเด็ก · การกลืน flea ที่ติด organism นำไปสู่ intestinal infection</b> ${S.mu}</li>
 <li>ชื่อสามัญ: <b>เพราะขนาดและรูปของ mature กับ terminal proglottid จึงมักเรียก Dipylidium caninum ว่า pumpkin seed tapeworm</b> ${S.mu}</li>
 <li>egg ที่จำได้: <b>egg มีลักษณะเฉพาะเพราะอยู่เป็นห่อที่คลุมด้วยเยื่อเหนียวใส · ในห่อหนึ่งอาจมีได้ถึง 25 egg และ egg เดี่ยวที่หลุดจากห่อพบได้น้อย</b> ${S.mu}</li>
 <li>ระบาดวิทยา: <b>Dipylidium caninum พบทั่วโลก โดยเฉพาะในเด็ก · การกระจายและการส่งต่อสัมพันธ์โดยตรงกับ dog กับ cat ที่มี flea</b> ${S.mu}</li>
 <li>อาการ: <b>infection เบาไม่มีอาการ · worm burden ที่หนักกว่าก่อ abdominal discomfort anal pruritus และ diarrhea · anal pruritus เกิดจากการเคลื่อนที่ของ proglottid ที่ขยับได้</b> ${S.mu}</li>
 <li>diagnosis: <b>การส่อง stool พบห่อ egg ที่ไม่มีสี และอาจพบ proglottid ใน feces ที่ patient นำมาให้แพทย์</b> ${S.mu}</li>
 <li>drug และการควบคุม: praziquantel หรือ niclosamide · การควบคุมอยู่ที่การกำจัด flea ใน pet ไม่ใช่ที่คน</li></ul>`});

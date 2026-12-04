//@include _micro-helpers.js
Object.assign(S,{mu:'<b class="sbb murray">Mu</b>'});
Object.assign(GN,{a:"Intestinal nematodes",b:"Larvae that penetrate skin",c:"Tissue nematodes",d:"The filariae"});

/* ===================================================================
 Nematodes — Murray ch 74.
 =================================================================== */

SEC.push({id:"nematode-group",k:"a",t:"Nematodes of medical importance",mm:"The roundworms",leg:[],
draw:()=>tbl(["Parasite","Common name","Disease","Route into man"],[
 ["Enterobius vermicularis","pinworm","enterobiasis","กิน embryonated egg"],
 ["Ascaris lumbricoides","roundworm","ascariasis","กิน egg จาก soil"],
 ["Trichuris trichiura","whipworm","trichuriasis","กิน egg จาก soil"],
 ["Ancylostoma duodenale","Old World hookworm","hookworm infection","filariform larva ไช skin"],
 ["Necator americanus","New World hookworm","hookworm infection","filariform larva ไช skin"],
 ["Ancylostoma braziliense","dog หรือ cat hookworm","cutaneous larva migrans","filariform larva ไช skin"],
 ["Strongyloides stercoralis","threadworm","strongyloidiasis","filariform larva ไช skin หรือ autoinfection"],
 ["Toxocara canis และ Toxocara cati","dog และ cat ascarid","visceral และ ocular larva migrans","กิน egg จาก soil"],
 ["Baylisascaris procyonis","raccoon ascarid","neural larva migrans","กิน egg จาก soil"],
 ["Trichinella spiralis","pork worm","trichinosis","กิน encysted larva ใน meat"],
 ["Wuchereria bancrofti","Bancroft filaria","lymphatic filariasis","mosquito"],
 ["Brugia malayi","Malayan filaria","lymphatic filariasis","mosquito"],
 ["Loa loa","African eye worm","loiasis","Chrysops หรือ mango fly"],
 ["Onchocerca volvulus","—","onchocerciasis หรือ river blindness","Simulium หรือ blackfly"],
 ["Dirofilaria immitis","dog heartworm","dirofilariasis","mosquito"],
 ["Dracunculus medinensis","guinea worm","dracunculosis","ดื่ม water ที่มี Cyclops"]]),
notes:()=>`<h3>How to hold the group in mind</h3><ul>
 <li>แกนที่ใช้จัดกลุ่ม nematode ทางคลินิกไม่ใช่สายวิวัฒนาการ แต่เป็น<b>ตำแหน่งที่ adult worm อยู่ และทางที่ larva เข้าตัวคน</b> ${S.mu}</li>
 <li>กลุ่มแรกคือ intestinal nematode ที่คนได้รับจากการ<b>กิน egg</b> คือ Enterobius, Ascaris และ Trichuris · egg จึงเป็นสิ่งที่ laboratory มองหาใน stool</li>
 <li>กลุ่มที่สองคือกลุ่มที่ larva <b>ไชผ่าน skin ที่ยังไม่มีแผล</b> คือ hookworm และ Strongyloides · ความสำคัญคือมันผ่าน lung เสมอ จึงก่อ pneumonitis กับ eosinophilia ระหว่างทาง</li>
 <li>กลุ่มที่สามคือ tissue nematode ที่ adult หรือ larva อยู่ใน muscle, subcutaneous tissue หรือ lymphatic vessel ไม่ใช่ใน intestinal lumen · stool จึง diagnose ไม่ได้ ต้องใช้ blood film, skin snip, muscle biopsy หรือ serology</li>
 <li>และกลุ่มสุดท้ายคือ accidental infection จาก nematode ของ animal ซึ่ง larva เข้าตัวคนได้แต่โตต่อไม่ได้ จึงเดินหลงอยู่ใน tissue เป็น larva migrans</li></ul>
 <h3>Why worm burden decides everything</h3><ul>
 <li>nematode <b>ไม่เพิ่มจำนวนในตัวคน</b> ยกเว้น Strongyloides กับ Trichinella · จำนวน adult worm ที่ patient มีจึงเท่ากับจำนวนครั้งที่ได้รับ infective stage</li>
 <li>ผลคือ<b>infection ส่วนใหญ่ไม่มี symptom</b> และ symptom จะปรากฏเมื่อ worm burden สูงพอ ซึ่งต้องอยู่ในพื้นที่ที่ sanitation ไม่ดีเป็นเวลานาน</li>
 <li>eosinophilia เป็นเงาของ<b>ระยะ larva ที่เดินอยู่ใน tissue</b> ไม่ใช่ของ adult worm ใน lumen · ดังนั้น ascariasis เงียบ ๆ อาจไม่มี eosinophilia แต่ larva migrans กับ trichinosis มีสูง</li></ul>`});

SEC.push({id:"enterobius",k:"a",t:"Enterobius vermicularis",mm:"Pinworm",leg:[],
notes:()=>`<h3>The cycle that stays in the house</h3><ul>
 <li>Enterobius เป็น<b>helminthic infection ที่พบบ่อยที่สุดในอเมริกาเหนือ และมี patient ราว 500 ล้านรายทั่วโลก</b> ${S.mu}</li>
 <li>จุดเริ่ม: <b>infection เกิดเมื่อกิน egg เข้าไป แล้ว larva หลุดออกมาเติบโตใน intestinal mucosa</b> ${S.mu}</li>
 <li>และสิ่งที่ทำให้มันอยู่ในบ้านได้ไม่จบ: <b>egg ถูกส่งจากมือเข้าปากเมื่อเด็กเกา perianal fold เพราะคันจาก female worm ที่ออกมาวาง egg หรือ egg ติดไปกับเสื้อผ้าและของเล่นใน day care</b> ${S.mu}</li>
 <li>egg ยัง<b>อยู่ได้นานในฝุ่นที่สะสมบนขอบประตู ขอบหน้าต่าง และใต้เตียงในห้องของผู้ที่ติด organism · ฝุ่นที่มี egg ถูกสูดเข้าไปแล้วกลืนลงไปทำให้ติด organism ได้</b> ${S.mu}</li>
 <li>และทางที่สาม: <b>autoinfection หรือ retrofection คือ egg ฟักที่ perianal fold แล้ว larva กลับเข้า rectum และ colon</b> ${S.mu}</li>
 <li>จังหวะเวลา: <b>larva ฟักใน small bowel แล้วโตเป็น adult ใน 2 ถึง 6 สัปดาห์ · female วาง egg บน perianal skin ได้ถึง 20,000 egg และ egg นั้น infective ภายในไม่กี่ชั่วโมง</b> ${S.mu}</li>
 <li><b>ไม่มี animal reservoir ที่รู้จักสำหรับ Enterobius</b> ${S.mu}</li>
 <li>ของแถมที่ควรรู้: <b>Dientamoeba fragilis สัมพันธ์กับการมี Enterobius vermicularis โดยเชื่อว่ามันถูกพาไปในเปลือก egg ของ pinworm</b> ${S.mu}</li></ul>
 <h3>What it does and what it does not do</h3><ul>
 <li>symptom หลักคือ<b>perianal pruritus</b> ซึ่งรุนแรงตอนกลางคืน ทำให้เด็กนอนไม่หลับ หงุดหงิด และเกาจนเกิด secondary bacterial infection</li>
 <li><b>worm ที่เกาะ bowel wall ก่อ inflammation และ granuloma รอบ egg</b> ${S.mu}</li>
 <li>และข้อที่มักถูกถามผิด: <b>adult worm อาจเข้า appendix ได้ แต่ยังไม่มีหลักฐานยืนยันความสัมพันธ์ระหว่าง pinworm กับ appendicitis</b> ${S.mu}</li>
 <li><b>การไชผ่าน bowel wall เข้า peritoneal cavity, liver และ lung มีรายงานแต่น้อยมาก</b> ${S.mu}</li></ul>
 <h3>Diagnosis is a tape, not a stool</h3><ul>
 <li>วิธีที่เลือกใช้: <b>anal swab ที่มีผิวเหนียวเพื่อเก็บ egg ไปส่องกล้อง · เก็บได้ด้วยเทปใสหรือ swab ที่มีขาย</b> ${S.mu}</li>
 <li>จังหวะเก็บ: <b>เก็บเมื่อเด็กเพิ่งลุกจากที่นอน ก่อนอาบและก่อนถ่าย เพื่อให้ได้ egg ที่ worm ออกมาวางไว้ตอนกลางคืน</b> ${S.mu}</li>
 <li>จำนวนครั้ง: <b>อาจต้องใช้ swab สามอัน คือวันละอันสามวันติดกัน</b> ${S.mu}</li>
 <li>และสิ่งที่จะไม่พบ: <b>egg พบใน stool ได้ยากมาก และ systemic sign อย่าง eosinophilia พบน้อย</b> ${S.mu}</li>
 <li>รูป egg ที่จำได้: <b>ผนังบาง ขนาด 50 ถึง 60 คูณ 20 ถึง 30 ไมโครเมตร รูปไข่ และแบนด้านหนึ่ง</b> ${S.mu}</li></ul>
 <h3>Treatment</h3><ul>
 <li>drug: albendazole, mebendazole หรือ pyrantel pamoate · ให้ซ้ำอีกครั้งหลังสองสัปดาห์เพื่อครอบคลุม egg ที่ฟักหลังรอบแรก และรักษาทุกคนในบ้านพร้อมกัน</li>
 <li>การควบคุม: <b>สุขอนามัยส่วนบุคคล การตัดเล็บ การซัก bed clothes ให้สะอาด และการรักษาผู้ที่ติด organism ทันที</b> ${S.mu}</li>
 <li>และรายละเอียดเล็ก ๆ ที่สำคัญ: <b>การทำความสะอาดบ้านของครอบครัวที่ติด organism ควรปัดฝุ่นใต้เตียง ขอบหน้าต่างและเหนือประตูด้วยผ้าชุบน้ำ เพื่อไม่ให้สูด egg ที่ infective เข้าไป</b> ${S.mu}</li></ul>`});

SEC.push({id:"ascaris",k:"a",t:"Ascaris lumbricoides",mm:"The giant roundworm",leg:[],
notes:()=>`<h3>The biggest intestinal nematode of man</h3><ul>
 <li>ขนาดและภาระ: <b>adult worm สีชมพูยาว 20 ถึง 35 เซนติเมตร และ ascariasis เป็น helminthic infection ที่พบบ่อยที่สุดในโลก โดยประมาณว่ามีผู้ติด organism ราว 1 พันล้านคน</b> ${S.mu}</li>
 <li>เหตุที่กระจายได้มาก: <b>egg ของ Ascaris ทนทานมาก ทนอุณหภูมิที่สุดขั้วได้ และอยู่ใน feces กับ sewage ได้หลายเดือน</b> ${S.mu}</li>
 <li>และ<b>egg อยู่ใน soil ที่ปนเปื้อนได้ 3 ปีหรือมากกว่า</b> ${S.mu}</li>
 <li><b>ไม่มี animal reservoir ที่รู้จัก</b> ${S.mu}</li></ul>
 <h3>The route through the lung</h3><ul>
 <li><b>egg ที่ infective ซึ่งถูกกินเข้าไปปล่อย larva ที่ไชผ่าน duodenal wall เข้า bloodstream ถูกพาไป liver และ heart แล้วเข้า pulmonary circulation</b> ${S.mu}</li>
 <li><b>larva หลุดออกมาใน alveoli ซึ่งมันเติบโตและลอกคราบ · ราว 3 สัปดาห์ larva ออกจาก respiratory system โดยถูกไอขึ้นมา กลืนลงไป และกลับเข้า small bowel</b> ${S.mu}</li>
 <li>แล้ว<b>adult worm โตใน small bowel โดยหลักคือ jejunum · female วาง egg ได้ถึง 200,000 egg ต่อวันเป็นเวลาหนึ่งปี และสร้าง egg ที่ไม่ถูกผสมได้แม้ไม่มี male</b> ${S.mu}</li>
 <li>จังหวะเวลาที่ใช้ตีความ stool: <b>พบ egg ใน feces 60 ถึง 75 วันหลังติด organism และ egg ที่ถูกผสมจะ infective หลังอยู่ใน soil ราวสองสัปดาห์</b> ${S.mu}</li></ul>
 <h3>What a heavy burden does</h3><ul>
 <li>pulmonary phase: <b>หลังติด larva จำนวนมาก การย้ายของ worm ไปที่ lung ก่อ pneumonitis ที่เหมือนการจับของ asthma · ความรุนแรงขึ้นกับระดับ hypersensitivity จาก infection ครั้งก่อนและปริมาณที่ได้รับครั้งนี้ และอาจมี eosinophilia กับ oxygen desaturation</b> ${S.mu}</li>
 <li>intestinal phase: <b>กลุ่มก้อน adult worm ที่พันกันใน bowel ก่อ obstruction, perforation และการอุด appendix</b> ${S.mu}</li>
 <li>ข้อที่น่ากลัวที่สุด: <b>แม้มี adult Ascaris เพียงตัวเดียวก็อันตราย เพราะมันย้ายเข้า bile duct ได้ ทำให้ liver และ tissue เสียหาย</b> ${S.mu}</li>
 <li>และสิ่งที่กระตุ้นให้มันย้าย: <b>fever, drug อื่นที่ไม่ใช่ drug ที่ใช้รักษา ascariasis และ anesthetic บางตัว</b> ${S.mu}</li>
 <li>ปลายทางของการย้ายผิดที่: <b>Ascaris lumbricoides ที่เข้า pancreatobiliary tree แล้ววาง egg ไว้ ต่อมา worm กับ egg ตายและสลาย กลายเป็นแกนให้เกิด calculus และ secondary bacterial infection</b> ${S.mu}</li>
 <li>และ<b>hepatic ascariasis ประมาณว่าเป็นเหตุของ biliary และ pancreatic disease มากกว่า 35% ในอนุทวีปอินเดียและบางส่วนของเอเชียตะวันออกเฉียงใต้</b> ${S.mu}</li>
 <li>อื่น ๆ: <b>patient ที่ติด larva จำนวนมากอาจมีกดเจ็บท้อง fever ท้องอืดและอาเจียน</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li><b>การส่องตะกอน stool ที่ทำให้เข้มข้นพบ egg ที่มีเปลือกขรุขระและย้อมติดสี bile ทั้งแบบถูกผสมและไม่ถูกผสม · egg รูปไข่ ยาว 55 ถึง 75 ไมโครเมตร กว้าง 50 ไมโครเมตร และเปลือกนอกที่หนาอาจหลุดไปได้ เรียกว่า decorticated egg</b> ${S.mu}</li>
 <li><b>บางครั้ง adult worm ออกมากับ feces ซึ่งเห็นชัดเพราะขนาดใหญ่ · นักรังสีวิทยาอาจเห็น worm ใน bowel และ cholangiogram มักเผยการมีอยู่ใน biliary tract</b> ${S.mu}</li>
 <li>และ<b>pulmonary phase diagnose ได้จากการพบ larva กับ eosinophil ใน sputum</b> ${S.mu}</li>
 <li>drug: <b>drug ที่เลือกคือ albendazole หรือ mebendazole · pyrantel pamoate กับ piperazine เป็นทางเลือก</b> ${S.mu}</li>
 <li>และกฎที่ต้องจำสำหรับ mixed infection: <b>patient ที่มี parasite หลายตัวใน stool คือ Ascaris lumbricoides, helminth อื่น, Giardia duodenalis และ Entamoeba histolytica ควรได้รับการรักษา ascariasis ก่อน เพื่อไม่ให้กระตุ้นการย้ายของ worm และ intestinal perforation</b> ${S.mu}</li></ul>`});

SEC.push({id:"trichuris",k:"a",t:"Trichuris trichiura",mm:"Whipworm",leg:[],
notes:()=>`<h3>The cycle</h3><ul>
 <li>ชื่อมาจากรูป: <b>เรียกว่า whipworm เพราะมันเหมือนด้ามและสายของแส้</b> ${S.mu}</li>
 <li>เส้นทาง: <b>egg ที่ถูกกินฟักเป็น larva ใน small bowel แล้วย้ายไปที่ cecum ซึ่งมันไชเข้า mucosa และโตเป็น adult</b> ${S.mu}</li>
 <li>จังหวะเวลา: <b>ราว 3 เดือนหลังติด organism ครั้งแรก female ที่ถูกผสมเริ่มวาง egg และอาจวางได้ 3,000 ถึง 10,000 egg ต่อวัน · female อยู่ได้นานถึง 8 ปี</b> ${S.mu}</li>
 <li>และ<b>egg ที่ลงไปใน soil จะเจริญและ infective ใน 3 สัปดาห์</b> ${S.mu}</li>
 <li>รูป egg: <b>egg ของ Trichuris trichiura ย้อมติดสี bile เข้ม รูปทรงถัง และมี polar plug อยู่ที่เปลือก · ขนาด 50 คูณ 24 ไมโครเมตร ผนังหนา และมี polar plug ชัดสองข้าง</b> ${S.mu}</li>
 <li>ระบาดวิทยา: <b>เหมือน Ascaris lumbricoides คือกระจายทั่วโลก และความชุกสัมพันธ์โดยตรงกับ sanitation ที่ไม่ดีและการใช้ feces ของคนเป็นปุ๋ย · ไม่มี animal reservoir</b> ${S.mu}</li></ul>
 <h3>Clinical picture scales with worm burden</h3><ul>
 <li>ข้อหลัก: <b>อาการของ trichuriasis สัมพันธ์กับความหนาแน่นของ worm burden · infection ส่วนใหญ่มี Trichuris จำนวนน้อยและมักไม่มี symptom แม้จะเกิด secondary bacterial infection ได้เพราะหัวของ worm ไชลึกเข้าไปใน intestinal mucosa</b> ${S.mu}</li>
 <li>และเมื่อ burden หนัก: <b>infection ที่มี larva จำนวนมากทำให้ปวดท้อง ท้องอืด ถ่ายเป็น blood อ่อนแรงและน้ำหนักลด · appendicitis อาจเกิดได้</b> ${S.mu}</li>
 <li>ข้อที่พบในเด็กที่ติด organism หนัก: rectal prolapse ซึ่งเกิดจาก inflammation และการเบ่งถ่ายซ้ำ ๆ จน rectal mucosa ที่มี worm เกาะอยู่ยื่นออกมา</li>
 <li>diagnosis: การส่อง stool หา egg รูปถังที่มี polar plug ซึ่งเป็นรูปที่แยกจาก nematode ตัวอื่นได้ทันที</li>
 <li>drug: albendazole หรือ mebendazole · ให้หลายวันเพราะ worm ฝังหัวใน mucosa จึงตอบสนองช้ากว่า Ascaris</li></ul>`});

SEC.push({id:"hookworm",k:"b",t:"Ancylostoma duodenale and Necator americanus",mm:"Hookworms",leg:[],
draw:()=>tbl(["Feature","Ancylostoma duodenale","Necator americanus"],[
 ["Common name","Old World hookworm","New World hookworm"],
 ["Mouthparts","chitinous teeth","shearing chitinous plate"],
 ["Blood loss per adult worm per day","0.15 ถึง 0.25 มิลลิลิตร","0.03 มิลลิลิตร"],
 ["Egg in stool","แยกจากอีกตัวไม่ได้","แยกจากอีกตัวไม่ได้"]]),
notes:()=>`<h3>Two worms, one disease</h3><ul>
 <li>ข้อตั้งต้น: <b>hookworm ของคนมีสองตัวคือ Ancylostoma duodenale ซึ่งเป็น Old World hookworm และ Necator americanus ซึ่งเป็น New World hookworm · ต่างกันเพียงการกระจายทางภูมิศาสตร์ โครงสร้าง mouthpart และขนาดเปรียบเทียบ จึงกล่าวถึงพร้อมกันในฐานะเหตุของ hookworm infection</b> ${S.mu}</li>
 <li>mouthpart ออกแบบมาเพื่องานเดียว: <b>ทั้งสองมี mouthpart ที่ออกแบบมาดูด blood จาก intestinal tissue ที่ถูกทำให้บาดเจ็บ · Ancylostoma duodenale มี chitinous teeth และ Necator americanus มี shearing chitinous plate</b> ${S.mu}</li></ul>
 <h3>The route through the skin</h3><ul>
 <li><b>ระยะของคนในวงจรชีวิตเริ่มเมื่อ filariform larva ซึ่งเป็นรูป infective ไชผ่าน skin ที่ยังไม่มีแผล</b> ${S.mu}</li>
 <li>จากนั้น<b>larva เข้า circulation ถูกพาไป lung แล้วเหมือน Ascaris lumbricoides คือถูกไอขึ้นมา กลืนลงไป และโตเป็น adult ใน small bowel</b> ${S.mu}</li>
 <li>จำนวน egg: <b>adult worm วาง egg ได้ 10,000 ถึง 20,000 egg ต่อวันซึ่งออกมากับ feces · การวาง egg เริ่ม 4 ถึง 8 สัปดาห์หลังได้รับครั้งแรกและอยู่ได้นานถึง 5 ปี</b> ${S.mu}</li>
 <li>และนอกตัวคน: <b>เมื่อสัมผัส soil ตัว rhabditiform larva ซึ่งไม่ infective จะหลุดจาก egg และภายในสองสัปดาห์เจริญเป็น filariform larva ซึ่งไชผ่าน skin ที่เปิดอยู่ เช่นเท้าเปล่า และเริ่มรอบใหม่</b> ${S.mu}</li>
 <li>เงื่อนไขการระบาด: <b>การส่งต่อ hookworm ต้องมีการถ่าย feces ที่มี egg ลงบน soil ที่ร่มและระบายดี และเอื้อโดยสภาพอากาศร้อนชื้นแบบเขตร้อน</b> ${S.mu}</li>
 <li>ภาระ: <b>ประมาณว่ามีผู้ติด hookworm มากกว่า 900 ล้านคนทั่วโลก รวมถึง 700,000 รายในสหรัฐอเมริกา</b> ${S.mu}</li></ul>
 <h3>Anemia is the disease</h3><ul>
 <li>ที่ skin: <b>larva ที่ไชผ่าน skin อาจก่อ allergic reaction กับผื่นที่จุดเข้า</b> ${S.mu}</li>
 <li>ที่ lung: <b>larva ที่ย้ายผ่าน lung ก่อ pneumonitis กับ eosinophilia</b> ${S.mu}</li>
 <li>ที่ bowel: <b>adult worm ทำให้คลื่นไส้ อาเจียนและถ่ายเหลว</b> ${S.mu}</li>
 <li>และปลายทาง: <b>เมื่อ blood ถูกเสียไปจาก worm ที่ดูดกิน จะเกิด microcytic hypochromic anemia · ประมาณการเสีย blood ต่อวันคือ 0.15 ถึง 0.25 มิลลิลิตรต่อ adult Ancylostoma duodenale หนึ่งตัว และ 0.03 มิลลิลิตรต่อ adult Necator americanus หนึ่งตัว</b> ${S.mu}</li>
 <li>ในระยะยาว: <b>infection ที่รุนแรงและเรื้อรังทำให้ร่างกายผอมแห้งและมีพัฒนาการทาง mental กับ physical ช้า ซึ่งสัมพันธ์กับ anemia จากการเสีย blood และภาวะขาดสารอาหาร</b> ${S.mu}</li>
 <li>และ<b>ตำแหน่งใน bowel อาจติด bacteria แทรกซ้อนเมื่อ worm ย้ายไปตาม intestinal mucosa</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li><b>การส่อง stool พบ egg ที่มีผนังบาง ไม่ย้อมติดสี bile และมีตัวอ่อนแบ่งเป็น segment ข้างใน</b> ${S.mu}</li>
 <li><b>adult worm พบได้ยากเพราะมันเกาะแน่นกับ intestinal mucosa · larva จะไม่พบใน stool เว้นแต่ specimen ถูกทิ้งไว้ที่อุณหภูมิห้องหนึ่งวันหรือนานกว่า</b> ${S.mu}</li>
 <li>และข้อที่ไม่ต้องกังวล: <b>egg ของ Ancylostoma duodenale กับ Necator americanus แยกจากกันไม่ได้ · ต้องดู larva เพื่อระบุ species แต่ในทางคลินิกไม่จำเป็น</b> ${S.mu}</li>
 <li>drug: <b>drug ที่เลือกคือ albendazole หรือ mebendazole · pyrantel pamoate เป็นทางเลือก</b> ${S.mu}</li>
 <li>และสิ่งที่ต้องทำควบคู่: <b>นอกจากกำจัด worm เพื่อหยุดการเสีย blood ต้องให้ iron เพื่อให้ hemoglobin กลับสู่ปกติ และ blood transfusion อาจจำเป็นในราย anemia รุนแรง</b> ${S.mu}</li>
 <li>การป้องกัน: <b>การให้ความรู้ sanitation ที่ดีขึ้น และการกำจัด feces ของคนอย่างมีการควบคุม · การใส่รองเท้าในพื้นที่ที่มี disease ช่วยลดความชุก</b> ${S.mu}</li></ul>`});

SEC.push({id:"strongyloides",k:"b",t:"Strongyloides stercoralis",mm:"Threadworm",leg:[],
notes:()=>`<h3>Three ways it differs from hookworm</h3><ul>
 <li>ตั้งต้นจากความเหมือน: <b>รูปร่างของ worm กลุ่มนี้และระบาดวิทยาของ infection คล้าย hookworm</b> ${S.mu}</li>
 <li>แต่วงจรชีวิตของ Strongyloides stercoralis ต่างสามข้อ · ข้อแรก: <b>egg ฟักเป็น larva ใน bowel ก่อนที่จะถูกถ่ายออกมากับ feces</b> ${S.mu}</li>
 <li>ข้อสอง: <b>larva โตเป็น filariform ได้ใน bowel และก่อ autoinfection</b> ${S.mu}</li>
 <li>ข้อสาม: <b>มีวงจรแบบอยู่อิสระที่ไม่เป็น parasite ตั้งอยู่ได้นอกตัวคน</b> ${S.mu}</li>
 <li>และกลไกของ autoinfection: <b>rhabditiform larva ใน bowel ไม่ออกมากับ feces แต่กลายเป็น filariform larva ซึ่งไชผ่าน intestinal mucosa หรือ perianal skin แล้วไปตามเส้นทางผ่าน circulation และ pulmonary structure ถูกไอขึ้นมา กลืนลงไป แล้วกลายเป็น adult ที่สร้าง larva เพิ่มใน bowel</b> ${S.mu}</li>
 <li>และผลของวงจรนั้น: <b>วงจรนี้คงอยู่ได้หลายปีและนำไปสู่ hyperinfection กับ infection ที่กระจายตัวเป็นวงกว้าง ซึ่งมักถึงแก่ชีวิต</b> ${S.mu}</li>
 <li>รูป larva: <b>larva ยาว 180 ถึง 380 ไมโครเมตรและกว้าง 14 ถึง 24 ไมโครเมตร · แยกจาก larva ของ hookworm ได้จากความยาวของ buccal cavity กับ esophagus และจากโครงสร้างของ genital primordium</b> ${S.mu}</li></ul>
 <h3>Chronic strongyloidiasis</h3><ul>
 <li><b>autoinfection ก่อ chronic strongyloidiasis ที่อยู่ได้หลายปี แม้ในพื้นที่ที่ไม่มี disease ประจำถิ่น</b> ${S.mu}</li>
 <li>และ<b>แม้ infection เรื้อรังหลายรายไม่มี symptom แต่มากถึงสองในสามของ patient มี symptom เป็นช่วง ๆ ซ้ำ ๆ ที่ skin, lung และ intestinal tract</b> ${S.mu}</li>
 <li>ที่ skin คือ larva currens ซึ่งเป็นผื่นนูนคันที่เคลื่อนที่เร็วบริเวณลำตัวและก้น ต่างจาก cutaneous larva migrans ที่ช้ากว่ามาก</li></ul>
 <h3>Hyperinfection syndrome</h3><ul>
 <li>เงื่อนไขที่ทำให้เกิด: <b>ผู้ที่มี chronic strongyloidiasis เสี่ยงเกิด hyperinfection syndrome ที่รุนแรงถึงชีวิต ถ้าดุลระหว่าง host กับ parasite ถูกรบกวนด้วย drug หรือ illness ที่ลดภูมิคุ้มกัน</b> ${S.mu}</li>
 <li>กลุ่มที่พบบ่อยที่สุด: <b>ผู้ที่ภูมิคุ้มกันถูกกดจาก malignancy โดยเฉพาะ hematologic malignancy, corticosteroid therapy หรือทั้งสอง</b> ${S.mu}</li>
 <li>และ<b>ยังพบในผู้ที่ได้รับ solid organ transplantation และในผู้ขาดสารอาหาร</b> ${S.mu}</li>
 <li>กลไก: <b>การเสียหน้าที่ของ cellular immune function อาจสัมพันธ์กับการเปลี่ยน rhabditiform larva ไปเป็น filariform larva แล้ว larva กระจายผ่าน circulation ไปได้แทบทุก organ</b> ${S.mu}</li>
 <li>ที่ lung: <b>extraintestinal infection พบที่ lung บ่อยที่สุด และรวม bronchospasm, infiltrate แบบกระจายและบางครั้งเกิดโพรง</b> ${S.mu}</li>
 <li>การกระจายวงกว้าง: <b>พบบ่อยและกินทั้ง abdominal lymph node, liver, spleen, kidney, pancreas, thyroid, heart, brain และ meninges</b> ${S.mu}</li>
 <li>ที่ bowel: <b>ถ่ายเหลวรุนแรง malabsorption และความผิดปกติของ electrolyte</b> ${S.mu}</li>
 <li>อัตราตาย: <b>hyperinfection syndrome สัมพันธ์กับอัตราตายราว 86%</b> ${S.mu}</li>
 <li>และเหตุตายที่พบบ่อย: <b>bacterial sepsis, meningitis, peritonitis และ endocarditis จากการที่ larva พา bacteria ออกจาก bowel ซึ่งเป็นภาวะแทรกซ้อนที่พบบ่อยและมักถึงแก่ชีวิต</b> ${S.mu}</li></ul>
 <h3>Treatment and the screening rule</h3><ul>
 <li>ข้อหลัก: <b>patient ที่ติด organism ทุกรายควรได้รับการรักษาเพื่อป้องกัน autoinfection และการกระจายตัว · drug ที่เลือกคือ ivermectin โดยมี albendazole หรือ mebendazole เป็นทางเลือก</b> ${S.mu}</li>
 <li>กฎก่อนให้ immunosuppression: <b>ควรทำ serology ของ Strongyloides และส่อง stool อย่างน้อยสามครั้งเพื่อตัด infection Strongyloides stercoralis ออก ในทุก patient ในพื้นที่ที่มี disease ประจำถิ่นและผู้มีความเสี่ยงอื่นที่เตรียมรับ immunosuppressive therapy เช่นก่อน organ transplant หรือก่อนรักษา malignancy เพื่อหลีกเลี่ยงความเสี่ยงของ hyperinfection syndrome</b> ${S.mu}</li>
 <li>การควบคุมการติดต่อในโรงพยาบาล: <b>ต้องใช้มาตรการ infection control อย่างเคร่งครัดเมื่อดูแล patient ที่มี hyperinfection syndrome เพราะ stool, saliva, อาเจียนและ body fluid อาจมี filariform larva ที่ infective</b> ${S.mu}</li>
 <li>และในชุมชน: <b>เหมือน hookworm คือการควบคุม Strongyloides ต้องมีการให้ความรู้ sanitation ที่เหมาะสม และการรักษา infection ที่มีอยู่ทันที</b> ${S.mu}</li></ul>`});

SEC.push({id:"larva-migrans",k:"b",t:"Larva migrans — Toxocara, Baylisascaris and Ancylostoma braziliense",mm:"Worms in the wrong host",leg:[],
draw:()=>tbl(["Parasite","Natural host","Syndrome","Where the larva goes"],[
 ["Toxocara canis","dog","visceral และ ocular larva migrans","liver, lung, eye"],
 ["Toxocara cati","cat","visceral และ ocular larva migrans","liver, lung, eye"],
 ["Baylisascaris procyonis","raccoon","neural larva migrans","brain และ spinal cord"],
 ["Ancylostoma braziliense","dog และ cat","cutaneous larva migrans","subcutaneous tissue เท่านั้น"]]),
notes:()=>`<h3>Why a wrong host matters</h3><ul>
 <li>ข้อตั้งต้น: <b>Toxocara canis, Toxocara cati และ Baylisascaris procyonis เป็น ascarid worm ที่เป็น parasite ตามธรรมชาติใน bowel ของ dog, cat และ raccoon ตามลำดับ</b> ${S.mu}</li>
 <li>และสิ่งที่เกิดในคน: <b>เมื่อคนกิน egg ของ worm เหล่านี้ egg ฟักเป็น larva ที่ไม่สามารถไปตามวงจรปกติเหมือนใน natural host ได้ · larva ไชผ่าน gut ของคนเข้า bloodstream แล้วย้ายในฐานะ larva ไปยัง tissue ต่าง ๆ</b> ${S.mu}</li>
 <li>แบ่งตาม syndrome: <b>Toxocara เป็นเหตุที่พบบ่อยที่สุดของ visceral larva migrans กับ ocular larva migrans ส่วน Baylisascaris procyonis ถูกยอมรับมากขึ้นว่าเป็นเหตุของ neural larva migrans ที่ถึงแก่ชีวิต</b> ${S.mu}</li>
 <li>และความต่างที่อธิบายความรุนแรง: <b>Toxocara ไม่เติบโตเกินระยะ larva ที่ย้ายอยู่ แต่ larva ของ Baylisascaris procyonis โตต่อไปจนมีขนาดใหญ่ใน host ที่เป็นคน</b> ${S.mu}</li>
 <li>ใครติด: <b>ที่ใดมี dog กับ cat ที่ติด organism egg ก็เป็นภัยต่อคน · การสัมผัส raccoon หรือ feces ของมันเป็นความเสี่ยงสำคัญของ Baylisascaris procyonis · โดยเฉพาะในเด็กที่สัมผัส soil ที่ปนเปื้อนง่ายกว่าและมักเอาของเข้าปาก</b> ${S.mu}</li>
 <li>ขนาดของความเสี่ยง: <b>ในหลายภูมิภาคของอเมริกาเหนือมีประชากร raccoon จำนวนมากที่มีอัตรา infection Baylisascaris procyonis ประจำถิ่นสูงคือ 60% ถึง 80% อาศัยอยู่ใกล้คน ซึ่งชี้ว่าความเสี่ยงของ infection ในคนน่าจะมีมาก</b> ${S.mu}</li></ul>
 <h3>Diagnosis of visceral and neural larva migrans</h3><ul>
 <li>ภาพทางคลินิกคือ fever, hepatomegaly, wheeze และ eosinophilia สูงในเด็กเล็กที่เล่นดิน · ocular larva migrans ให้ก้อนใน retina ที่อาจถูกเข้าใจผิดว่าเป็น retinoblastoma</li>
 <li>การยืนยัน: serology เป็นหลัก เพราะ larva ไม่วาง egg ในคน จึงไม่มี egg ใน stool ให้ตรวจ</li>
 <li>ตัวอย่างการยืนยัน neural larva migrans: <b>antibody ต่อ third stage Baylisascaris procyonis ใน CSF และ serum ตรวจพบด้วย indirect immunofluorescence assay โดย titer เพิ่มจาก 1 ต่อ 4 เป็น 1 ต่อ 1,024 ในเวลาสองสัปดาห์</b> ${S.mu}</li>
 <li>drug: <b>การรักษาเน้นบรรเทาอาการเป็นหลัก เพราะยังไม่มีหลักฐานยืนยันประโยชน์ของ antiparasitic agent · มักใช้ anthelmintic คือ albendazole, mebendazole, diethylcarbamazine หรือ thiabendazole</b> ${S.mu}</li>
 <li>และจุดที่เปลี่ยนผลลัพธ์ได้: <b>corticosteroid อาจช่วยชีวิตได้ถ้า patient มี pulmonary, myocardial หรือ CNS involvement ที่รุนแรง เพราะองค์ประกอบสำคัญของ infection คือ inflammatory response ต่อ organism</b> ${S.mu}</li></ul>
 <h3>Cutaneous larva migrans</h3><ul>
 <li>ตัวการ: <b>Ancylostoma braziliense เป็น hookworm species ที่เป็น parasite ตามธรรมชาติใน bowel ของ dog กับ cat และติดคนโดยอุบัติเหตุ · ก่อ disease ที่เรียกถูกต้องว่า cutaneous larva migrans และเรียกอีกชื่อว่า ground itch กับ creeping eruption</b> ${S.mu}</li>
 <li>กลไก: <b>filariform larva ของ hookworm ตัวนี้ไชผ่าน skin ที่ยังไม่มีแผล แต่เติบโตต่อไปในคนไม่ได้ · larva จึงติดอยู่ใน skin ของ host ที่ผิดตัวเป็นสัปดาห์หรือเป็นเดือน ย้ายอยู่ใน subcutaneous tissue และสร้างอุโมงค์คดเคี้ยว</b> ${S.mu}</li>
 <li>ใครติด: <b>เหมือน Ascaris คือความเสี่ยงสูงสุดอยู่ในเด็กที่สัมผัส soil หรือ sandbox ที่ปนเปื้อน feces ของ animal ที่มี hookworm egg</b> ${S.mu}</li>
 <li>และพื้นที่: <b>infection พบตลอดปีบนชายหาดในเขตกึ่งเขตร้อนและเขตร้อน และในฤดูร้อนมีรายงานไกลขึ้นไปถึงพรมแดนแคนาดากับสหรัฐอเมริกา</b> ${S.mu}</li>
 <li>อาการ: <b>larva ที่ย้ายอาจกระตุ้นปฏิกิริยา erythematous และ vesicular ที่รุนแรง · การคันและเกา skin ที่ระคายอาจนำไปสู่ secondary bacterial infection</b> ${S.mu}</li>
 <li>และสิ่งที่เกิดที่ lung: <b>ราวครึ่งหนึ่งของ patient เกิด pulmonary infiltrate ชั่วคราวพร้อม eosinophilia ในเลือดรอบนอก ซึ่งเรียกว่า Löffler syndrome และเชื่อว่าเกิดจากการย้ายของ larva ใน lung</b> ${S.mu}</li>
 <li>diagnosis: <b>บางครั้งพบ larva จาก skin biopsy หรือหลังการแช่แข็ง skin แต่การ diagnose ส่วนใหญ่อาศัยลักษณะทางคลินิกของอุโมงค์และประวัติสัมผัส feces ของ dog กับ cat · larva พบใน sputum ได้ยาก</b> ${S.mu}</li>
 <li>drug: <b>drug ที่เลือกคือ albendazole · ivermectin กับ thiabendazole เป็นทางเลือก และ antihistamine อาจช่วยคุมอาการคัน</b> ${S.mu}</li>
 <li>การป้องกัน: <b>zoonosis นี้เหมือน Ascaris ของ animal คือลดได้ด้วยการให้ความรู้เจ้าของสัตว์ให้รักษา worm ในสัตว์ของตนและเก็บ feces ออกจากสนาม ชายหาดและ sandbox · ในพื้นที่ที่มี disease ประจำถิ่นควรใส่รองเท้าหรือรองเท้าแตะ</b> ${S.mu}</li></ul>`});

SEC.push({id:"trichinella",k:"c",t:"Trichinella spiralis",mm:"Trichinosis",leg:[],
notes:()=>`<h3>A cycle that ends in muscle</h3><ul>
 <li>species: <b>Trichinella spiralis เป็นเหตุสำคัญที่สุดของ disease ในคน แต่ species อื่นเช่น Trichinella pseudospiralis กับ Trichinella britovi ก็ก่อ trichinosis ได้</b> ${S.mu}</li>
 <li>ที่อยู่ของแต่ละระยะ: <b>รูป adult อยู่ใน duodenal กับ jejunal mucosa ของ mammal ที่กินเนื้อทั่วโลก ส่วนรูป larva ที่ infective อยู่ใน striated muscle ของ mammal ที่กินเนื้อและกินทั้งพืชและเนื้อ · ในสัตว์เลี้ยง swine เกี่ยวข้องบ่อยที่สุด</b> ${S.mu}</li>
 <li>และทางตันของวงจร: <b>วงจรชีวิตเรียบง่ายและตรง สิ้นสุดที่ muscle ของคน ซึ่ง larva จะตายและกลายเป็นหินปูนในที่สุด</b> ${S.mu}</li>
 <li>ลำดับเหตุการณ์: <b>infection เริ่มเมื่อเนื้อที่มี encysted larva ถูกย่อย · larva ออกจากเนื้อใน small bowel และภายในสองวันเจริญเป็น adult</b> ${S.mu}</li>
 <li><b>female ที่ถูกผสมตัวเดียวสร้าง larva ได้มากกว่า 1,500 ตัวใน 1 ถึง 3 เดือน</b> ${S.mu}</li>
 <li>แล้ว<b>larva เคลื่อนจาก intestinal mucosa เข้า bloodstream ถูกพาไปตาม circulation ไปยัง muscle หลายแห่งทั่วร่างกาย ซึ่งมันขดตัวอยู่ใน striated muscle fiber และสร้างถุงหุ้ม</b> ${S.mu}</li>
 <li>muscle ที่ถูกบุกบ่อยที่สุด: <b>extraocular muscle, tongue, deltoid, pectoral และ intercostal muscle, diaphragm และ gastrocnemius muscle</b> ${S.mu}</li>
 <li>และความทนทาน: <b>encysted larva ยังมีชีวิตได้หลายปีและ infective ถ้าถูก animal host ตัวใหม่กินเข้าไป</b> ${S.mu}</li>
 <li>ข้อยกเว้นที่น่าสนใจ: <b>muscle larva ของ Trichinella pseudospiralis ไม่กระตุ้นการสร้างถุงหุ้มและก่อ inflammation น้อยกว่าของ Trichinella spiralis</b> ${S.mu}</li></ul>
 <h3>Epidemiology</h3><ul>
 <li><b>trichinosis พบในคนทั่วโลก และความชุกสูงสุดสัมพันธ์กับการบริโภคผลิตภัณฑ์จาก pork</b> ${S.mu}</li>
 <li>และนอกจาก swine: <b>animal ที่กินเนื้อและกินทั้งพืชและเนื้อหลายชนิดเป็นแหล่ง organism และเป็นแหล่ง infection ของคนได้</b> ${S.mu}</li>
 <li>ข้อที่ควรจำสำหรับเขตหนาว: <b>polar bear กับ walrus ในอาร์กติกเป็นเหตุของการระบาดในประชากรคน โดยเฉพาะสายพันธุ์ของ Trichinella spiralis ที่เรียกว่า Trichinella nativa ซึ่งทนการแช่แข็งได้ดีกว่าสายพันธุ์ที่พบในสหรัฐอเมริกาภาคพื้นทวีปและเขตอบอุ่นอื่น</b> ${S.mu}</li>
 <li>ขนาดปัญหา: <b>ประมาณว่าชาวอเมริกันมากกว่า 1.5 ล้านคนมี Trichinella cyst ที่ยังมีชีวิตอยู่ใน muscle และ 150,000 ถึง 300,000 คนติด organism ใหม่ทุกปี</b> ${S.mu}</li></ul>
 <h3>Dose decides outcome</h3><ul>
 <li>กรอบคิด: <b>trichinosis เป็นหนึ่งใน tissue parasitic disease ไม่กี่โรคที่ยังพบในสหรัฐอเมริกา · เหมือน parasitic infection อื่นคือ patient ส่วนใหญ่มี symptom น้อยหรือไม่มีเลย และภาพทางคลินิกขึ้นกับภาระ organism ใน tissue กับตำแหน่งที่ larva ย้ายไป</b> ${S.mu}</li>
 <li>เส้นแบ่งเป็นตัวเลข: <b>patient ที่มี larva ฝังไม่เกิน 10 ตัวต่อ tissue หนึ่งกรัมมักไม่มี symptom · ผู้ที่มีอย่างน้อย 100 ตัวมี disease ที่มีนัยสำคัญ · และผู้ที่มี 1,000 ถึง 5,000 ตัวมีโรคที่รุนแรงมากซึ่งบางครั้งจบด้วยการเสียชีวิต</b> ${S.mu}</li>
 <li>ระยะเบา: <b>ใน infection ที่เบาและมี larva ย้ายน้อย patient อาจมีเพียง syndrome คล้าย influenza พร้อม fever ต่ำและถ่ายเหลวเล็กน้อย</b> ${S.mu}</li>
 <li>ระยะที่ larva ย้ายมาก: <b>fever ที่คงอยู่ อาการทาง gastrointestinal, eosinophilia ที่ชัด ปวด muscle และ periorbital edema</b> ${S.mu}</li>
 <li>และสัญญาณที่พบบ่อย: <b>splinter hemorrhage ใต้เล็บ ซึ่งน่าจะเกิดจาก vasculitis จากสารพิษที่ larva ที่ย้ายหลั่งออกมา</b> ${S.mu}</li>
 <li>เมื่อ burden หนัก: <b>อาการทาง neurologic ที่รุนแรงรวมถึง psychosis, meningoencephalitis และ cerebrovascular accident</b> ${S.mu}</li>
 <li>ผู้ที่รอด: <b>patient ที่ผ่านระยะการย้ายของ larva การทำลาย muscle และการสร้างถุงหุ้มใน infection ระดับกลาง จะมีอาการลดลงใน 5 ถึง 6 สัปดาห์</b> ${S.mu}</li>
 <li>และกลไกการตาย: <b>trichinosis ที่ถึงแก่ชีวิตเกิดเมื่อ myocarditis, encephalitis และ pneumonitis รวมกัน โดย patient เสียชีวิต 4 ถึง 6 สัปดาห์หลังติด organism · respiratory arrest มักตามหลังการบุกรุกหนักและการทำลาย muscle ที่ diaphragm</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li><b>การ diagnose มักตั้งจากการสังเกตทางคลินิก โดยเฉพาะเมื่อสืบการระบาดย้อนไปถึงการบริโภค pork หรือเนื้อ bear ที่ปรุงไม่สุก</b> ${S.mu}</li>
 <li>การยืนยัน: <b>laboratory ยืนยันได้ถ้าพบ encysted larva ในเนื้อที่ต้องสงสัยหรือใน muscle biopsy ของ patient</b> ${S.mu}</li>
 <li>และ<b>eosinophilia ที่ชัดเจนเป็นลักษณะเฉพาะใน patient ที่มี trichinosis</b> ${S.mu}</li>
 <li>serology: <b>มีให้ใช้เพื่อยืนยัน · titer ของ antibody ที่มีนัยสำคัญมักไม่พบก่อนสัปดาห์ที่สามของ illness แต่หลังจากนั้นอยู่ได้หลายปี</b> ${S.mu}</li>
 <li>drug: <b>การรักษา trichinosis เน้นบรรเทาอาการเป็นหลัก เพราะไม่มี antiparasitic agent ที่ดีสำหรับ larva ใน tissue</b> ${S.mu}</li>
 <li>และสิ่งที่ยังทำได้: <b>การรักษา adult worm ใน bowel ด้วย mebendazole อาจหยุดการสร้าง larva ตัวใหม่ · steroid ร่วมกับ thiabendazole หรือ mebendazole แนะนำในรายที่อาการรุนแรง · ใน infection จาก Trichinella pseudospiralis albendazole อาจได้ผล</b> ${S.mu}</li>
 <li>การป้องกัน: <b>การให้ความรู้เรื่องการติดต่อจาก pork กับเนื้อ bear เป็นสิ่งจำเป็น โดยเฉพาะคำแนะนำให้ปรุง pork และเนื้อ bear จนเนื้อข้างในเป็นสีเทา</b> ${S.mu}</li>
 <li>และสิ่งที่ไม่ได้ผล: <b>การปรุงด้วยไมโครเวฟ การรมควันและการทำแห้งไม่ฆ่า larva ได้ทั้งหมด</b> ${S.mu}</li></ul>`});

SEC.push({id:"lymphatic-filariae",k:"d",t:"Wuchereria bancrofti and Brugia malayi",mm:"Lymphatic filariasis",leg:[],
notes:()=>`<h3>The cycle through the mosquito</h3><ul>
 <li>เหตุที่กล่าวร่วมกัน: <b>เพราะความเหมือนหลายอย่าง Wuchereria bancrofti กับ Brugia malayi จึงกล่าวถึงพร้อมกัน</b> ${S.mu}</li>
 <li>จุดเริ่ม: <b>infection ในคนเริ่มจากการที่ infective larva ซึ่งอยู่ใน saliva ของ mosquito ที่กัด ถูกนำเข้าสู่แผลที่ถูกกัด</b> ${S.mu}</li>
 <li>พาหะ: <b>mosquito หลาย species ในสกุล Anopheles, Aedes และ Culex เป็นพาหะของ Bancroft และ Malayan filariasis</b> ${S.mu}</li>
 <li>เส้นทางในตัวคน: <b>larva ย้ายจากตำแหน่งที่ถูกกัดไปยัง lymphatic system โดยหลักที่แขน ขาหรือขาหนีบ ซึ่ง larva โตเป็น adult</b> ${S.mu}</li>
 <li>จังหวะเวลา: <b>3 ถึง 12 เดือนหลังติด organism ครั้งแรก adult male ผสม female ซึ่งต่อมาสร้าง microfilaria ที่มี sheath และเข้าสู่ circulation</b> ${S.mu}</li>
 <li>และความหมายของ microfilaria ใน blood: <b>การมี microfilaria ใน blood เป็นสิ่งที่ diagnose disease ในคนได้ และ infective ต่อ mosquito ที่มาดูด</b> ${S.mu}</li>
 <li>ใน mosquito: <b>larva เคลื่อนผ่าน stomach และ thoracic muscle ตามระยะพัฒนาการ แล้วย้ายไปที่ proboscis ซึ่งมันกลายเป็น infective third stage larva และถูกส่งต่อโดย mosquito ที่มาดูด</b> ${S.mu}</li>
 <li>อายุ: <b>รูป adult ในคนอยู่ได้นานถึง 10 ปี</b> ${S.mu}</li>
 <li>และข้อที่เปลี่ยนการรักษา: <b>organism เหล่านี้มี bacterial endosymbiont ในสกุล Wolbachia และต้องอาศัย endosymbiont นี้สำหรับ metabolic กับ reproductive activity ปกติ</b> ${S.mu}</li>
 <li>ที่อยู่: <b>infection Wuchereria bancrofti พบในเขตร้อนและกึ่งเขตร้อน และเป็น disease ประจำถิ่นในแอฟริกากลาง ตามชายฝั่งเมดิเตอร์เรเนียน และในหลายส่วนของเอเชียรวมถึงจีน เกาหลี ญี่ปุ่นและฟิลิปปินส์ · ไม่มี animal reservoir</b> ${S.mu}</li>
 <li>และ<b>Brugia malayi พบหลักในมาเลเซีย อินเดีย ไทย เวียดนามและบางส่วนของจีน เกาหลี ญี่ปุ่นกับหมู่เกาะแปซิฟิกหลายแห่ง · มี animal reservoir ที่รู้จักคือ cat กับลิง</b> ${S.mu}</li></ul>
 <h3>From lymphangitis to elephantiasis</h3><ul>
 <li>ระยะเริ่ม: <b>patient บางรายไม่มีสัญญาณของ disease แม้ specimen blood จะมี microfilaria จำนวนมาก · รายอื่นมี symptom เฉียบพลันช่วงต้นคือ fever, lymphangitis กับ lymphadenitis พร้อมหนาวสั่น และการจับไข้ซ้ำ ๆ</b> ${S.mu}</li>
 <li>กลไกของระยะเฉียบพลัน: <b>เชื่อว่าเกิดจาก inflammatory response ต่อ worm วัยรุ่นที่กำลังลอกคราบ และ adult ที่ตายหรือกำลังตายภายใน lymphatic vessel</b> ${S.mu}</li>
 <li>ระยะลุกลาม: <b>lymph node โตขึ้น อาจกินหลายส่วนของร่างกายรวมถึงแขนขา scrotum และ testis โดยบางครั้งเกิด abscess · เกิดจากการอุดกั้นทาง physical ของ lymph ในหลอดโดย adult worm และปฏิกิริยาของ host ใน lymphatic system</b> ${S.mu}</li>
 <li>และสิ่งที่ทำให้แย่ลง: <b>กระบวนการนี้อาจซับซ้อนขึ้นจาก bacterial infection ซ้ำ ๆ ซึ่งมีส่วนทำให้ tissue เสียหาย</b> ${S.mu}</li>
 <li>ปลายทาง: <b>การหนาตัวและ hypertrophy ของ tissue ที่มี worm อาจทำให้ tissue ขยายใหญ่ โดยเฉพาะที่แขนขา ลุกลามเป็น filarial elephantiasis · filariasis แบบนี้จึงเป็น disease เรื้อรังที่บั่นทอนและเสียรูป ซึ่งต้อง diagnose และรักษาให้ทันท่วงที</b> ${S.mu}</li>
 <li>และบางครั้ง: <b>พบ ascites กับ pleural effusion จากการแตกของ lymphatic vessel ที่ขยายเข้าสู่ peritoneal หรือ pleural cavity</b> ${S.mu}</li></ul>
 <h3>Tropical pulmonary eosinophilia</h3><ul>
 <li>กลไก: <b>tropical pulmonary eosinophilia เป็น syndrome ที่เกิดจาก immune hyperresponsiveness ต่อ microfilaria ที่ติดอยู่ใน lung</b> ${S.mu}</li>
 <li>ใครเป็น: <b>พบในเพศชายบ่อยกว่าเพศหญิง และพบมากที่สุดในผู้ใหญ่วัยต้น โดยเฉพาะในทศวรรษที่สามของชีวิต</b> ${S.mu}</li>
 <li>ลักษณะหลัก: <b>ประวัติอยู่ในพื้นที่ที่มี filaria ประจำถิ่น ไอและหายใจมีเสียงหวีดเป็นช่วง ๆ ซึ่งมักเกิดกลางคืน น้ำหนักลด fever ต่ำ ต่อมน้ำเหลืองโต และ eosinophilia ใน blood ที่ชัดเจนคือตั้งแต่ 3,000 eosinophil ต่อไมโครลิตร</b> ${S.mu}</li>
 <li>และข้อที่ขัดกับความคาดหมาย: <b>patient พบ microfilaria ใน blood ได้น้อยมาก</b> ${S.mu}</li>
 <li>ภาพรังสี: <b>chest radiograph อาจปกติใน 20% ถึง 30% ของราย แต่โดยทั่วไปแสดง bronchoalveolar marking ที่เพิ่มขึ้น interstitial lesion แบบกระจาย และหรือ opacity เป็นจุด ๆ ที่เด่นในส่วนล่างของ lung</b> ${S.mu}</li>
 <li>และวิธีตั้ง diagnosis: <b>ไม่มีเกณฑ์ทางคลินิกหรือทาง laboratory ข้อเดียวที่แยก tropical pulmonary eosinophilia จาก pulmonary disease อื่น แต่การอยู่ในเขตร้อน การมีระดับ antifilarial antibody สูง และการตอบสนองทางคลินิกอย่างรวดเร็วต่อ diethylcarbamazine สนับสนุน diagnosis นี้</b> ${S.mu}</li></ul>
 <h3>Finding the microfilaria</h3><ul>
 <li>ข้อหลัก: <b>eosinophilia มักพบระหว่างช่วง inflammation เฉียบพลัน แต่การแสดงให้เห็น microfilaria ใน blood จำเป็นสำหรับ diagnosis ที่แน่นอน</b> ${S.mu}</li>
 <li>วิธี: <b>เหมือน malaria คือแสดง microfilaria ได้ในฟิล์ม blood ย้อม Giemsa ใน infection จาก Wuchereria bancrofti กับ Brugia malayi</b> ${S.mu}</li>
 <li>เวลาเจาะ: <b>ทั้งสองมี periodicity แบบ nocturnal และแบบ subperiodic ในการสร้าง microfilaria · nocturnal periodicity ทำให้มี microfilaria ใน blood มากกว่าในเวลากลางคืน ส่วนแบบ subperiodic มี microfilaria อยู่เสมอโดยสูงสุดในช่วงบ่าย</b> ${S.mu}</li>
 <li>การทำให้เข้มข้น: <b>buffy coat film ทำให้ cell เม็ด blood ขาวเข้มข้นขึ้นและมีประโยชน์ในการตรวจหา microfilaria</b> ${S.mu}</li>
 <li>และเมื่อมีน้อยมาก: <b>ตรวจได้ด้วย membrane filtration คือผสม blood ที่กันเลือดแข็งกับ saline แล้วดันผ่าน membrane filter ขนาด 5 ไมโครเมตร · หลังล้างด้วย saline หรือน้ำกลั่นหลายครั้ง ส่องกล้องดู filter เพื่อหา microfilaria ที่ยังมีชีวิต หรือทำให้แห้ง ตรึงและย้อมเหมือนฟิล์ม blood แบบบาง</b> ${S.mu}</li>
 <li>การแยก species: <b>Wuchereria bancrofti, Brugia malayi และ Loa loa มี sheath บน microfilaria · sheath ของ Brugia malayi ย้อม Giemsa ติดสีชมพูสด ส่วน sheath ของ Wuchereria bancrofti กับ Loa loa มักไม่ติดสี ซึ่งเป็นขั้นแรกในการระบุชนิดของ filariasis</b> ${S.mu}</li>
 <li>และ<b>การระบุต่อไปอาศัยการศึกษาโครงสร้างส่วนหัวกับหาง · แต่ในทางคลินิกการระบุ species ที่แน่นอนไม่สำคัญ เพราะการรักษา filarial infection ทุกตัวเหมือนกันยกเว้น Onchocerca volvulus</b> ${S.mu}</li>
 <li>serology และ antigen: <b>การตรวจ antifilarial antibody มีให้ใช้ผ่าน reference laboratory · assay สำหรับ circulating antigen ของ Wuchereria bancrofti ทำให้ diagnose ได้ทั้งราย microfilaremic และราย cryptic ที่ไม่มี microfilaria ใน blood</b> ${S.mu}</li>
 <li>และข้อดีที่ใช้งานจริง: <b>การตรวจ antigen มีขายสำหรับใช้กับ whole blood, plasma หรือ serum แม้ไม่มีในสหรัฐอเมริกา · มี sensitivity 96% ถึง 100% และ specificity ใกล้ 98% · ตรวจ circulating antigen ได้จาก blood ที่เจาะเวลาใดก็ได้ทั้งวันทั้งคืน จึงไม่ต้องกำหนดเวลาเจาะตาม periodicity</b> ${S.mu}</li>
 <li>ข้อจำกัด: <b>ไม่มีการตรวจใดได้รับอนุมัติจาก FDA และปัจจุบันไม่มีการตรวจ circulating antigen สำหรับ brugian filariasis · NAAT ตรวจ DNA ของ parasite ได้และเป็นเทคนิคที่ sensitive ที่สุดสำหรับ diagnosis ที่แน่นอน แต่ยังไม่มี platform ที่มีขาย</b> ${S.mu}</li></ul>
 <h3>Treatment</h3><ul>
 <li>ข้อที่ต้องยอมรับ: <b>การรักษาได้ประโยชน์น้อยในราย chronic lymphatic filariasis ส่วนใหญ่ เพราะมี scar กับ lymphedema แล้ว · ปัจจุบันการรักษามุ่งที่ระยะ microfilaria</b> ${S.mu}</li>
 <li>ทางที่เปิดโดย Wolbachia: <b>การค้นพบ bacterial endosymbiont Wolbachia เปิดโอกาสใช้ antibiotic เช่น doxycycline รักษา adult worm · Wolbachia จำเป็นต่อการพัฒนาของ larva กับความสามารถสืบพันธุ์และการมีชีวิตของ adult worm</b> ${S.mu}</li>
 <li>และหลักฐาน: <b>การใช้ antibiotic เช่น tetracycline ที่มุ่ง Wolbachia แสดงว่าลดระดับ microfilaria และ circulating filarial antigen ได้</b> ${S.mu}</li>
 <li>drug ที่เลือก: <b>drug ที่เลือกสำหรับ microfilaria ของ Wuchereria bancrofti กับ Brugia malayi คือ diethylcarbamazine · ivermectin กับ albendazole ใช้ได้ด้วย และมักใช้ร่วมกับ diethylcarbamazine</b> ${S.mu}</li>
 <li>และส่วนที่เหลือ: <b>การรักษาแบบประคับประคองและการผ่าตัดสำหรับการอุดกั้นของ lymph อาจช่วยด้านความสวยงามได้บ้าง</b> ${S.mu}</li>
 <li>การควบคุม: <b>การให้ความรู้เรื่อง filarial infection การควบคุม mosquito การใช้เสื้อผ้าป้องกันกับสารไล่แมลง และการรักษา infection เพื่อหยุดการส่งต่อเป็นสิ่งจำเป็น · การควบคุม Brugia malayi ยากกว่าเพราะมี disease ใน animal reservoir</b> ${S.mu}</li></ul>`});

SEC.push({id:"loa-mansonella",k:"d",t:"Loa loa and Mansonella",mm:"Subcutaneous filariae",leg:[],
notes:()=>`<h3>Loa loa</h3><ul>
 <li>วงจรและพาหะ: <b>วงจรชีวิตของ Loa loa คล้าย Wuchereria bancrofti ยกเว้นพาหะเป็นแมลงกัดชื่อ Chrysops หรือ mango fly</b> ${S.mu}</li>
 <li>จังหวะเวลา: <b>ราว 6 เดือนหลังติด organism การสร้าง microfilaria เริ่มขึ้นและอยู่ได้ 17 ปีหรือมากกว่า</b> ${S.mu}</li>
 <li>รูป microfilaria: <b>microfilaria มี sheath และต่างจาก filaria ที่อยู่ใน lymph คือ nucleus เรียงตัวค่อนข้างไม่สม่ำเสมอและยาวไปถึงปลายหาง · sheath ไม่ย้อมติด Giemsa</b> ${S.mu}</li>
 <li>และสิ่งที่ adult ทำ: <b>adult worm ย้ายได้ผ่าน subcutaneous tissue ผ่าน muscle และผ่านหน้าลูกตา</b> ${S.mu}</li>
 <li>ที่อยู่: <b>Loa loa จำกัดอยู่ในป่าฝนเขตศูนย์สูตรของแอฟริกา และเป็น disease ประจำถิ่นในแอฟริกาตะวันตกเขตร้อน แอ่ง Congo และบางส่วนของไนจีเรีย · ลิงในพื้นที่เหล่านี้เป็น reservoir host โดยมี mango fly เป็นพาหะ</b> ${S.mu}</li></ul>
 <h3>Calabar swellings and the worm in the eye</h3><ul>
 <li>จังหวะเริ่มอาการ: <b>อาการมักไม่ปรากฏจนราวหนึ่งปีหลังถูก fly กัด เพราะ worm โตเป็น adult ช้า</b> ${S.mu}</li>
 <li>สัญญาณแรก: <b>สิ่งที่เรียกว่า fugitive หรือ Calabar swelling · การบวมนี้เกิดชั่วคราวและมักปรากฏที่แขนขา</b> ${S.mu}</li>
 <li>กลไก: <b>เกิดขึ้นเมื่อ worm ย้ายผ่าน subcutaneous tissue สร้างบริเวณนูนเป็นก้อนที่ปวดและคัน · เพราะพบ eosinophilia 50% ถึง 70% จึงเชื่อว่า Calabar swelling เกิดจาก allergic reaction ต่อ worm หรือต่อผลผลิตทาง metabolism ของมัน</b> ${S.mu}</li>
 <li>ที่ eye: <b>adult Loa loa ย้ายใต้ conjunctiva ได้ ทำให้ระคายเคือง คั่ง blood และปวด มี edema ของเปลือกตาและการมองเห็นแย่ลง · การมี worm ใน eye ทำให้ patient กังวลอย่างยิ่ง</b> ${S.mu}</li>
 <li>และ<b>infection อาจอยู่นานและในบางรายไม่มี symptom</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li><b>การสังเกต Calabar swelling หรือการย้ายของ adult worm ใน eye ร่วมกับ eosinophilia ควรทำให้แพทย์คิดถึง infection Loa loa</b> ${S.mu}</li>
 <li>และ<b>พบ microfilaria ได้ใน blood · ต่างจาก filaria ตัวอื่นคือ Loa loa อยู่ใน blood ช่วงกลางวันเป็นหลัก</b> ${S.mu}</li>
 <li>serology: <b>antifilarial IgG กับ IgG4 แม้ไม่จำเพาะ อาจช่วยยืนยัน diagnosis ของ loiasis ในผู้มาเยือนพื้นที่ที่มี disease ประจำถิ่นซึ่งมีอาการชวนสงสัยหรือมี eosinophilia ที่อธิบายไม่ได้</b> ${S.mu}</li>
 <li>และ<b>assay แบบ NAAT สำหรับตรวจและวัดปริมาณ DNA ของ Loa loa ใน blood มีใน research laboratory แล้ว และ sensitive กับ specific สูง</b> ${S.mu}</li>
 <li>drug: <b>diethylcarbamazine ได้ผลทั้งกับ adult และ microfilaria แต่การทำลาย parasite อาจกระตุ้น allergic reaction รุนแรงที่ต้องรักษาด้วย corticosteroid</b> ${S.mu}</li>
 <li>และทางเลือก: <b>albendazole หรือ ivermectin ซึ่งไม่ได้รับอนุมัติจาก FDA แสดงว่าลดภาระ microfilaria ได้</b> ${S.mu}</li>
 <li>การผ่าตัด: <b>การเอา worm ที่ย้ายข้าม eye หรือสันจมูกออกทำได้โดยทำให้ worm อยู่นิ่งด้วยการหยอด cocaine 10% ไม่กี่หยด</b> ${S.mu}</li>
 <li>การควบคุม: <b>การให้ความรู้เรื่อง infection กับพาหะเป็นสิ่งจำเป็น โดยเฉพาะสำหรับผู้ที่เข้าไปในพื้นที่ที่มี disease ประจำถิ่น · การป้องกันการถูก fly กัดด้วยมุ้งลวด เสื้อผ้าที่เหมาะสมและสารไล่แมลง ร่วมกับการรักษา เป็นสิ่งสำคัญในการลดอัตราการเกิด · แต่การมี disease ใน animal reservoir เช่นลิงจำกัดความเป็นไปได้ในการควบคุม</b> ${S.mu}</li></ul>
 <h3>Mansonella</h3><ul>
 <li>ที่ยืนในบท: <b>filarial infection จาก Mansonella species คือ Mansonella ozzardi, Mansonella perstans กับ Mansonella streptocerca สำคัญน้อยกว่าตัวอื่น แต่แพทย์ควรรู้ชื่อเพราะอาจพบ patient ที่มี infection เหล่านี้</b> ${S.mu}</li>
 <li>อาการ: <b>infection จาก organism เหล่านี้โดยทั่วไปไม่มี symptom แต่อาจก่อ dermatitis, lymphadenitis, hydrocele และในบางรายที่พบน้อยเกิดการอุดกั้นของ lymph จนเป็น elephantiasis</b> ${S.mu}</li>
 <li>รูปและพาหะ: <b>Mansonella ทุก species สร้าง microfilaria ที่ไม่มี sheath ใน blood สำหรับ Mansonella ozzardi กับ Mansonella perstans และใน subcutaneous tissue สำหรับ Mansonella streptocerca · ทุกตัวส่งต่อโดยริ้นที่กัดคือ Culicoides species หรือ blackfly คือ Simulium species</b> ${S.mu}</li>
 <li>drug: <b>ivermectin เป็น treatment ที่เลือกสำหรับ Mansonella ozzardi กับ Mansonella streptocerca ส่วน diethylcarbamazine ใช้กับ Mansonella perstans</b> ${S.mu}</li>
 <li>และ<b>สอดคล้องกับการพบ Wolbachia species ใน Mansonella perstans การทดลองแบบสุ่มในมาลีแสดงประโยชน์ของ doxycycline สำหรับ infection นี้</b> ${S.mu}</li>
 <li>ที่อยู่ของตัวที่พบบ่อย: <b>Mansonella perstans พบหลักในบางส่วนของแอฟริกาเขตร้อนและอเมริกากลางกับอเมริกาใต้ · อาจก่อ allergic skin reaction, edema และ Calabar swelling คล้าย infection Loa loa · reservoir host คือชิมแปนซีกับกอริลลา</b> ${S.mu}</li></ul>`});

SEC.push({id:"onchocerca",k:"d",t:"Onchocerca volvulus and Dirofilaria immitis",mm:"River blindness",leg:[],
notes:()=>`<h3>The blackfly and the river</h3><ul>
 <li>ที่อยู่และภาระ: <b>Onchocerca volvulus เป็น disease ประจำถิ่นในหลายส่วนของแอฟริกา โดยเฉพาะแอ่ง Congo และแอ่งแม่น้ำ Volta · ในซีกโลกตะวันตกพบในหลายประเทศของอเมริกากลางกับอเมริกาใต้ · onchocerciasis กระทบคนมากกว่า 18 ล้านคนทั่วโลกและทำให้ตาบอดในราว 5% ของผู้ติด organism</b> ${S.mu}</li>
 <li>พาหะ: <b>blackfly หลาย species ในสกุล Simulium เป็นพาหะ แต่ไม่มีตัวใดได้ชื่อเหมาะกว่าพาหะหลักคือ Simulium damnosum</b> ${S.mu}</li>
 <li>และเหตุที่กำจัดยาก: <b>blackfly เหล่านี้เพาะพันธุ์ในลำธารที่ไหลเชี่ยว ซึ่งทำให้การควบคุมหรือกำจัดด้วย insecticide แทบเป็นไปไม่ได้ เพราะสารเคมีถูกชะออกจาก egg กับ larva อย่างรวดเร็ว</b> ${S.mu}</li>
 <li>ใครติด: <b>ความชุกในเพศชายสูงกว่าเพศหญิงในพื้นที่ที่มี disease ประจำถิ่น เพราะงานของเขาอยู่ในหรือใกล้ลำธารที่ blackfly เพาะพันธุ์</b> ${S.mu}</li>
 <li>และตัวเลขที่ให้ชื่อโรค: <b>การศึกษาในพื้นที่ประจำถิ่นในแอฟริกาแสดงว่า 50% ของผู้ชายตาบอดสนิทก่อนอายุ 50 ปี ซึ่งเป็นที่มาของคำว่า river blindness</b> ${S.mu}</li>
 <li>ผลทางสังคม: <b>ความกลัวตาบอดสร้างปัญหาเพิ่มในหลายส่วนของแอฟริกา เพราะหมู่บ้านทั้งหมดย้ายออกจากพื้นที่ใกล้ลำธารและพื้นที่เพาะปลูกที่ผลิตอาหารได้ · ประชากรที่ย้ายจึงไปอยู่ในพื้นที่ที่เผชิญความอดอยาก</b> ${S.mu}</li></ul>
 <h3>Skin, nodules and the eye</h3><ul>
 <li>ขอบเขต: <b>onchocerciasis ทางคลินิกมีลักษณะเป็น infection ที่กิน skin, subcutaneous tissue, lymph node และ eye · อาการเกิดจากปฏิกิริยา inflammation ทั้งเฉียบพลันและเรื้อรังต่อ antigen ที่ microfilaria ปล่อยออกมาขณะย้ายผ่าน tissue</b> ${S.mu}</li>
 <li>ระยะฟักตัว: <b>จาก infectious larva ถึง adult worm ใช้เวลาหลายเดือนถึงหนึ่งปี · สัญญาณแรกคือ fever, eosinophilia และ urticaria</b> ${S.mu}</li>
 <li>แล้ว<b>เมื่อ worm โต ผสมพันธุ์และสร้าง microfilaria subcutaneous nodule เริ่มปรากฏที่ส่วนใดของร่างกายก็ได้</b> ${S.mu}</li>
 <li>และตำแหน่งที่อันตรายที่สุด: <b>nodule ที่ศีรษะกับคอ เพราะ microfilaria อาจย้ายไปที่ eye และทำให้ tissue เสียหายรุนแรงจนตาบอด</b> ${S.mu}</li>
 <li>กลไกที่ eye: <b>เชื่อว่าเป็นการรวมกันของการบุกรุกโดยตรงของ microfilaria กับการตกตะกอนของ antigen antibody complex ใน ocular tissue</b> ${S.mu}</li>
 <li>และบทบาทของ Wolbachia: <b>ปัจจุบันชัดเจนว่า bacterial endosymbiont Wolbachia มีบทบาทสำคัญใน inflammatory pathogenesis ของ onchocerciasis · การปล่อย Wolbachia หลัง microfilaria ตายใน cornea ก่อ corneal edema กับความขุ่น โดยชักนำให้ neutrophil กับ macrophage แทรกและถูกกระตุ้นใน corneal stroma</b> ${S.mu}</li>
 <li>ลำดับของ eye disease: <b>patient เปลี่ยนจาก conjunctivitis ที่กลัวแสงไปเป็น punctate กับ sclerosing keratitis · disease ภายใน eye คือ anterior uveitis, chorioretinitis และ optic neuritis เกิดได้ด้วย</b> ${S.mu}</li>
 <li>ที่ skin: <b>กระบวนการ inflammation ทำให้สูญเสียความยืดหยุ่นและเกิดบริเวณที่สีซีด หนาตัวและฝ่อ · ภาวะ skin หลายอย่างรวมถึงคัน hyperkeratosis และการหนาตัวแบบ myxedematous สัมพันธ์กับการมี parasite นี้</b> ${S.mu}</li>
 <li>และรูปหนึ่งที่มีชื่อเฉพาะ: <b>elephantiasis รูปหนึ่งที่เรียกว่า hanging groin เกิดเมื่อ nodule อยู่ใกล้อวัยวะเพศ</b> ${S.mu}</li></ul>
 <h3>Skin snip, not blood film</h3><ul>
 <li>วิธีหลัก: <b>diagnose onchocerciasis ด้วยการแสดง microfilaria ใน skin snip ที่เตรียมจากบริเวณ infrascapular หรือ gluteal</b> ${S.mu}</li>
 <li>วิธีเก็บ: <b>ยก skin ขึ้นด้วยเข็มแล้วโกนชั้น epidermis ด้วยใบมีด · แช่ specimen ใน saline หลายชั่วโมงแล้วส่อง dissecting microscope หา microfilaria ที่ไม่มี sheath</b> ${S.mu}</li>
 <li>รูป microfilaria: <b>ยาว 300 ถึง 315 ไมโครเมตรและกว้าง 5 ถึง 9 ไมโครเมตร ย้อม Giemsa และไม่มี sheath</b> ${S.mu}</li>
 <li>และในราย eye disease: <b>อาจเห็น organism ใน anterior chamber ด้วย slit lamp</b> ${S.mu}</li>
 <li>วิธีอื่น: <b>serology ที่ใช้ recombinant antigen มีประโยชน์ ร่วมกับ assay ที่ใช้ polymerase chain reaction ตรวจ DNA ของ Onchocerca ใน skin snip</b> ${S.mu}</li></ul>
 <h3>Ivermectin and the nodule</h3><ul>
 <li>การผ่าตัด: <b>การผ่าเอา nodule ที่มีถุงหุ้มออกมักทำเพื่อกำจัด adult worm และหยุดการสร้าง microfilaria</b> ${S.mu}</li>
 <li>drug: <b>แนะนำการรักษาด้วย ivermectin · ivermectin ขนาดเดียวทางปากลดจำนวน microfilaria ใน skin กับ eye ได้มาก และลดโอกาสเกิด onchocerciasis ที่ทำให้พิการ</b> ${S.mu}</li>
 <li>การให้ซ้ำ: <b>ในพื้นที่ที่มี disease ประจำถิ่น ให้ ivermectin ซ้ำทุก 6 ถึง 12 เดือนเพื่อคง microfilaria ที่ skin กับ eye ให้ถูกกดไว้</b> ${S.mu}</li>
 <li>และผลต่อการส่งต่อ: <b>การกด microfilaria ที่ skin ลดการส่งต่อ disease ที่มีพาหะนี้ จึงอาจทำให้ mass chemotherapy เป็นกลยุทธ์ที่สำเร็จในการป้องกัน onchocerciasis</b> ${S.mu}</li>
 <li>เรื่อง resistance: <b>ปัจจุบันยังไม่มีหลักฐานแน่ชัดว่า Onchocerca volvulus ดื้อ ivermectin แต่เมื่อใช้ยาตัวเดียวควบคุม disease ด้วยขนาดที่ต่างกันเป็นเวลานาน ควรระวังความเป็นไปได้ที่จะเกิด resistance</b> ${S.mu}</li>
 <li>และ antiwolbachial: <b>การทดลองในคนด้วย drug ต้าน Wolbachia เช่น doxycycline แสดงฤทธิ์ทั้งทำให้เป็นหมันและฆ่า adult worm · จากการทดลองเหล่านี้ แนะนำ doxycycline 200 มิลลิกรัมต่อวันเป็นเวลา 6 สัปดาห์สำหรับ patient ที่ต้องการฤทธิ์ฆ่า adult worm สูงสุดและย้ายออกจากพื้นที่ที่ยังมีการส่งต่อแล้ว</b> ${S.mu}</li>
 <li>การควบคุมพาหะ: <b>การป้องกันการถูก blackfly กัดด้วยเสื้อผ้าป้องกัน มุ้งลวดและสารไล่แมลง ร่วมกับการ diagnose และรักษาเร็วเป็นสิ่งสำคัญ · แม้การควบคุมการเพาะพันธุ์ของ blackfly ยากเพราะ insecticide ถูกชะไปในลำธาร การควบคุมทาง biologic บางรูปอาจลดการสืบพันธุ์ของ fly และการส่งต่อ disease</b> ${S.mu}</li></ul>
 <h3>Dirofilaria immitis</h3><ul>
 <li>ที่ยืน: <b>filaria หลายตัวที่ mosquito ส่งต่อติด dog, cat, raccoon กับ bobcat ในธรรมชาติ และบางครั้งพบในคน</b> ${S.mu}</li>
 <li>ในสัตว์: <b>Dirofilaria immitis หรือ dog heartworm เป็นที่รู้จักจากการสร้างก้อน worm ที่ถึงแก่ชีวิตใน heart ของ dog</b> ${S.mu}</li>
 <li>ในคน: <b>nematode นี้ติดคนได้ ก่อ nodule ที่เรียกว่า coin lesion ใน lung · มีเพียงน้อยมากที่พบ worm เหล่านี้ใน heart ของคน</b> ${S.mu}</li>
 <li>ปัญหาทางคลินิก: <b>coin lesion ใน lung เป็นปัญหาสำหรับรังสีแพทย์กับศัลยแพทย์ เพราะเหมือน malignancy ที่ต้องผ่าออก</b> ${S.mu}</li>
 <li>และข้อจำกัด: <b>ไม่มีการตรวจทาง laboratory ใดที่ diagnose dirofilariasis ได้แม่นยำ · eosinophilia ในเลือดรอบนอกพบน้อย และลักษณะทางภาพรังสีไม่พอให้แพทย์แยก pulmonary dirofilariasis จาก bronchogenic carcinoma · serology ไม่ sensitive หรือ specific พอที่จะเลี่ยงการผ่าตัด</b> ${S.mu}</li>
 <li>การยืนยัน: <b>diagnosis ที่แน่นอนเกิดเมื่อส่องกล้องดู specimen จาก thoracotomy แล้วเห็นภาคตัดขวางของ parasite ที่เป็นลักษณะเฉพาะ</b> ${S.mu}</li>
 <li>และการควบคุม: <b>ควบคุมการส่งต่อได้ด้วยการควบคุม mosquito และการใช้ ivermectin ป้องกันใน dog</b> ${S.mu}</li></ul>`});

SEC.push({id:"dracunculus",k:"c",t:"Dracunculus medinensis",mm:"Guinea worm",leg:[],
notes:()=>`<h3>A cycle that needs drinking water</h3><ul>
 <li>ชื่อ: <b>Dracunculus medinensis หมายถึงมังกรน้อยแห่งเมดินา · เป็น infection จาก worm ที่เก่าแก่มาก ซึ่งนักวิชาการบางคนเชื่อว่าเป็นงูไฟที่โมเสสบันทึกไว้กับชาวอิสราเอลที่ทะเลแดง</b> ${S.mu}</li>
 <li>ที่ยืนทาง taxonomy: <b>Dracunculus medinensis ไม่ใช่ filarial worm แต่เป็น nematode ที่บุกรุก tissue และมีความสำคัญทางการแพทย์ในหลายส่วนของโลก</b> ${S.mu}</li>
 <li>วงจร: <b>worm มีวงจรชีวิตที่เรียบง่ายมาก ขึ้นกับ fresh water และ microcrustacean หรือ copepod ในสกุล Cyclops</b> ${S.mu}</li>
 <li>จุดเริ่ม: <b>เมื่อ Cyclops species ที่มี larva ของ Dracunculus medinensis ถูกกินเข้าไปใน drinking water infection เริ่มด้วยการปล่อย larva ใน stomach</b> ${S.mu}</li>
 <li>แล้ว<b>larva ไชผ่านผนัง digestive tract และย้ายไปที่ retroperitoneal space ซึ่งมันโตเต็มวัย · larva เหล่านี้ไม่ใช่ microfilaria และไม่ปรากฏใน blood หรือ tissue อื่น</b> ${S.mu}</li>
 <li>การผสมพันธุ์และการออก: <b>male กับ female ผสมพันธุ์ใน retroperitoneum แล้ว female ที่ถูกผสมย้ายไปที่ subcutaneous tissue มักที่แขนขา</b> ${S.mu}</li>
 <li>และ<b>เมื่อ female ที่ถูกผสมตั้งท้อง จะเกิดถุงน้ำใน tissue ของ host ซึ่งจะแตกเป็นแผล · เมื่อแผลเกิดสมบูรณ์ worm ยื่นห่วงของ uterus ออกมาทางแผล · เมื่อสัมผัส water larva จะถูกปล่อยออกมา</b> ${S.mu}</li>
 <li>แล้ว<b>larva ถูก Cyclops species ใน fresh water กินเข้าไป ซึ่งทำให้มัน infective ต่อคนหรือ animal ที่ดื่ม water ที่มี Cyclops นั้น</b> ${S.mu}</li></ul>
 <h3>On the verge of eradication</h3><ul>
 <li>ที่อยู่: <b>Dracunculus medinensis พบในหลายส่วนของเอเชียและแอฟริกาเขตศูนย์สูตร</b> ${S.mu}</li>
 <li>สถานะ: <b>dracunculiasis เป็น parasitic disease ที่ทำให้พิการและอยู่บนขอบของการกำจัด โดยมีรายงานเพียง 19 รายในคนในปี 2019</b> ${S.mu}</li>
 <li>การส่งต่อ: <b>disease มักส่งต่อเมื่อผู้ที่เข้าถึงแหล่ง drinking water ที่ปรับปรุงแล้วได้น้อยหรือไม่ได้เลย กลืน water นิ่งที่ปนเปื้อน water flea คือ Cyclops ที่ติด parasite และพา infective larva</b> ${S.mu}</li>
 <li>ความก้าวหน้า: <b>ความพยายามอย่างต่อเนื่องและเข้มข้นของ WHO รัฐบาลท้องถิ่นและองค์กรมนุษยธรรมอื่นลดอัตราการเกิดต่อปีลงมากกว่า 99% ในช่วงหลัง · จาก 20 ประเทศที่มี disease ประจำถิ่นในกลางทศวรรษ 1980 เหลือเพียง 2 ประเทศที่รายงานรายใหม่ในปี 2019 คือชาด 18 รายและแองโกลา 1 ราย</b> ${S.mu}</li>
 <li>อุปสรรค: <b>ความไม่สงบทางการเมืองกับสงครามขัดขวางความพยายามกำจัด · นอกจากนี้การพบ infection ใน canine และเมื่อไม่นานนี้การส่งต่อผ่านการกินเนื้อจาก paratenic host เช่น fish กับกบ ทำให้การกำจัดซับซ้อนขึ้นมาก</b> ${S.mu}</li>
 <li>และบริบทที่อธิบายการระบาด: <b>infection ในคนมักเกิดจากการดื่ม water จากบ่อขั้นบันไดที่คนยืนหรืออาบอยู่ในนั้น ซึ่งเป็นเวลาที่ female ที่ตั้งท้องปล่อย larva จากแผลที่แขน ขา เท้าและข้อเท้าไปติด Cyclops species ใน water · บ่อและ water นิ่งเป็นแหล่ง infection ได้เมื่อคนใช้เป็น drinking water</b> ${S.mu}</li></ul>
 <h3>The ulcer and the stick</h3><ul>
 <li>จังหวะอาการ: <b>อาการมักไม่ปรากฏจน female ที่ตั้งท้องสร้างถุงน้ำกับแผลใน skin เพื่อปล่อย larva ซึ่งมักเกิดหนึ่งปีหลังได้รับครั้งแรก</b> ${S.mu}</li>
 <li>ที่แผล: <b>มี erythema กับความปวด และ allergic reaction ต่อ worm · ยังมีโอกาสเกิด abscess กับ secondary bacterial infection ซึ่งนำไปสู่การทำลาย tissue เพิ่มและปฏิกิริยา inflammation ที่ปวดรุนแรงพร้อม skin หลุดลอก</b> ${S.mu}</li>
 <li>และสิ่งที่เกิดถ้าทำผิดวิธี: <b>ถ้า worm ขาดระหว่างพยายามดึงออก อาจเกิดปฏิกิริยาเป็นพิษ และถ้า worm ตายและกลายเป็นหินปูน อาจเกิดก้อนกับ allergic reaction บางอย่าง</b> ${S.mu}</li>
 <li>ปลายทางตามธรรมชาติ: <b>เมื่อ female ที่ตั้งท้องปล่อย larva หมดแล้ว มันอาจถอยกลับเข้า tissue ชั้นลึกซึ่งค่อย ๆ ถูกดูดซึม หรืออาจถูกขับออกจากตำแหน่งนั้น</b> ${S.mu}</li>
 <li>diagnosis: <b>ตั้งจากการสังเกตแผลที่เป็นลักษณะเฉพาะ และจากการราด water ลงบนแผลเพื่อเก็บ larva เมื่อมันถูกปล่อยออกมา · บางครั้งภาพรังสีเผยให้เห็น worm ในส่วนต่าง ๆ ของร่างกาย</b> ${S.mu}</li>
 <li>treatment: <b>วิธีโบราณคือการค่อย ๆ พัน worm กับกิ่งไม้ ซึ่งยังใช้อยู่ในหลายพื้นที่ที่มี disease ประจำถิ่น · การผ่าออกก็เป็นวิธีที่ใช้ได้จริงและเชื่อถือได้สำหรับ patient</b> ${S.mu}</li>
 <li>และเรื่อง drug: <b>ไม่มีหลักฐานว่า chemotherapeutic agent ใดมีผลโดยตรงต่อ Dracunculus medinensis แม้ benzimidazole ต่าง ๆ อาจมีฤทธิ์ต้าน inflammation และอาจกำจัด worm หรือทำให้การผ่าออกง่ายขึ้น</b> ${S.mu}</li>
 <li>และคำเตือนที่สำคัญ: <b>การรักษาด้วย mebendazole สัมพันธ์กับการย้ายผิดที่ของ worm ซึ่งทำให้มันมีโอกาสออกมาที่ตำแหน่งอื่นนอกจากขาส่วนล่างมากขึ้น</b> ${S.mu}</li></ul>`});

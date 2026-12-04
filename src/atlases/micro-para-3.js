//@include _micro-helpers.js
Object.assign(S,{mu:'<b class="sbb murray">Mu</b>'});
Object.assign(GN,{a:"Plasmodium",b:"Babesia and Toxoplasma",c:"Leishmania and Trypanosoma",d:"Free-living amebae"});

/* ===================================================================
 Blood and tissue protozoa — Murray ch 73.
 =================================================================== */

SEC.push({id:"malaria-species",k:"a",t:"Five species, five diseases",mm:"Plasmodium",leg:[],
draw:()=>tbl(["Parasite","Disease","Liver stage","Periodicity"],[
 ["Plasmodium vivax","benign tertian malaria","มี hypnozoite จึงกลับเป็นซ้ำได้","ทุก 48 ชั่วโมง"],
 ["Plasmodium ovale","benign tertian หรือ ovale malaria","มี hypnozoite จึงกลับเป็นซ้ำได้","ทุก 48 ชั่วโมง"],
 ["Plasmodium malariae","quartan หรือ malarial malaria","ไม่มี hypnozoite","ทุก 72 ชั่วโมง"],
 ["Plasmodium falciparum","malignant tertian malaria","ไม่มี hypnozoite","ทุกวันก่อน แล้วเปลี่ยนเป็นทุก 36 ถึง 48 ชั่วโมง"],
 ["Plasmodium knowlesi","simian หรือ quotidian malaria","ไม่มี hypnozoite","ทุกวัน"]]),
notes:()=>`<h3>The cycle</h3><ul>
 <li><b>Plasmodium เป็น coccidia หรือ sporozoa ที่เป็น parasite ของ cell เม็ด blood และเหมือน coccidia อื่นคือมันต้องการ host สองตัว คือ mosquito สำหรับระยะสืบพันธุ์แบบอาศัยเพศ และคนกับ animal อื่นสำหรับระยะแบบไม่อาศัยเพศ</b> ${S.mu}</li>
 <li>ภาระ disease: <b>infection Plasmodium คิดเป็น 216 ล้านครั้งต่อปี โดยเสียชีวิตราว 500,000 ราย ซึ่ง 90% อยู่ในแอฟริกา</b> ${S.mu}</li>
 <li>พาหะ: <b>Anopheles mosquito ซึ่งกระจายกว้างในเขตร้อน กึ่งเขตร้อนและเขตอบอุ่น</b> ${S.mu}</li>
 <li>ทางได้รับอื่น: <b>การให้ blood, การใช้เข็มร่วมกัน และจากมารดาสู่ทารก</b> ${S.mu}</li>
 <li>และข้อที่สำคัญที่สุดสำหรับ treatment: <b>บาง species เช่น Plasmodium vivax และ Plasmodium ovale ตั้งระยะสงบที่ liver ซึ่ง sporozoite ที่เรียกว่า hypnozoite หรือรูปหลับไม่แบ่งตัว</b> ${S.mu}</li>
 <li>และ<b>การมี Plasmodium ที่ยังมีชีวิตเหล่านี้ทำให้ infection กลับเป็นซ้ำได้เป็นเดือนถึงเป็นปีหลัง disease ครั้งแรก ซึ่งเรียกว่า relapsing malaria</b> ${S.mu}</li></ul>
 <h3>Where each species is</h3><ul>
 <li><b>Plasmodium falciparum พบเกือบเฉพาะในเขตร้อนและกึ่งเขตร้อน · infection HIV ร่วมพบบ่อยในภูมิภาคเหล่านี้และอาจเป็นปัจจัยเสี่ยงต่อ malaria ที่รุนแรง</b> ${S.mu}</li>
 <li><b>Plasmodium vivax กระจายกว้างที่สุด คือทั้งเขตร้อน กึ่งเขตร้อนและเขตอบอุ่น โดย 80% ของ patient อยู่ในอเมริกาใต้และเอเชียตะวันออกเฉียงใต้</b> ${S.mu}</li>
 <li><b>Plasmodium ovale กระจายหลักในแอฟริกาเขตร้อน และพบในเอเชียกับอเมริกาใต้ด้วย</b> ${S.mu}</li>
 <li><b>Plasmodium malariae พบในพื้นที่เดียวกับตัวอื่นแต่ความชุกน้อยกว่า</b> ${S.mu}</li>
 <li>และ<b>Plasmodium knowlesi ติด organism ใน Old World monkey และในคนมากขึ้นเรื่อย ๆ ในมาเลเซียและประเทศใกล้เคียงทั่วเอเชียตะวันออกเฉียงใต้</b> ${S.mu}</li></ul>`});

SEC.push({id:"falciparum",k:"a",t:"Why falciparum is the one that kills",mm:"P. falciparum",leg:[],
notes:()=>`<h3>What the blood film shows</h3><ul>
 <li>ข้อที่อธิบายทุกอย่าง: <b>ระยะ trophozoite ที่กำลังโตและ schizont ของ Plasmodium falciparum แทบไม่พบในฟิล์ม blood เพราะมันถูกกักอยู่ที่ liver และ spleen · พบใน blood รอบนอกเฉพาะเมื่อติด organism หนักมาก</b> ${S.mu}</li>
 <li>ดังนั้น<b>ฟิล์ม blood ของ patient จึงมีแต่ ring form ที่ยังอ่อนและบางครั้งมี gametocyte</b> ${S.mu}</li>
 <li>และสิ่งที่ diagnose ได้: <b>gametocyte รูปเสี้ยวที่เป็นลักษณะเฉพาะ diagnose species นี้ได้</b> ${S.mu}</li>
 <li>สองรายละเอียดที่ต้องจำ: <b>ring form มักพบหลายอันใน cell เดียว และอยู่ในตำแหน่ง accolé ซึ่งเป็นลักษณะเฉพาะของ species นี้</b> ${S.mu}</li>
 <li>และ<b>cell เม็ด blood แดงที่ติด organism ไม่โตขึ้นและไม่ผิดรูป ต่างจากใน Plasmodium vivax กับ Plasmodium ovale · บางครั้งพบเม็ดสีแดงที่เรียกว่า Maurer dot</b> ${S.mu}</li>
 <li>และสัญญาณอันตราย: <b>parasitemia ระดับสูงคือเกิน 10% ของ cell เม็ด blood แดงที่ประกอบด้วย ring form อย่างเดียว บ่งชี้ species นี้</b> ${S.mu}</li></ul>
 <h3>The illness</h3><ul>
 <li>ระยะฟักตัว: <b>สั้นที่สุดในบรรดา Plasmodium คือ 7 ถึง 10 วัน และไม่ยืดเป็นเดือนหรือเป็นปี</b> ${S.mu}</li>
 <li>ลำดับ symptom: <b>หลัง symptom คล้าย influenza ช่วงแรก มันทำให้หนาวสั่นและมี fever ทุกวันอย่างรวดเร็ว พร้อมคลื่นไส้ อาเจียนและถ่ายเหลวรุนแรง แล้วรอบของการจับไข้เปลี่ยนเป็นทุก 36 ถึง 48 ชั่วโมงและ disease ลุกลาม</b> ${S.mu}</li>
 <li>และข้อสังเกตที่ Murray ให้ไว้: <b>เพราะ symptom คล้าย infection ในลำไส้ จึงมีคำกล่าวว่า malaria เป็นตัวเลียนแบบที่ร้ายกาจ</b> ${S.mu}</li>
 <li>กลไกที่ทำให้ตาย: <b>จำนวน cell เม็ด blood แดงที่ติด organism และถูกทำลายที่เพิ่มขึ้นทำให้เกิดเศษ cell ที่เป็นพิษ, การเกาะของ cell เม็ด blood แดงกับ endothelium และกับ cell เม็ด blood แดงข้างเคียง และการอุดตันหลอด blood ฝอยด้วยก้อนของ cell เม็ด blood แดง เกล็ด blood เม็ด blood ขาวและเม็ดสีของ malaria</b> ${S.mu}</li>
 <li>cerebral malaria: <b>การกระทบ brain พบมากที่สุดใน infection species นี้ · การอุดตันหลอด blood ฝอยจากการสะสมของเม็ดสีและก้อน cell ทำให้เกิด coma และเสียชีวิต</b> ${S.mu}</li>
 <li>blackwater fever: <b>การทำลาย kidney สัมพันธ์กับ species นี้ · hemolysis ในหลอด blood ที่ทำลาย cell เม็ด blood แดงอย่างรวดเร็วทำให้มี hemoglobinuria ชัดเจน และอาจทำให้ไตวายเฉียบพลัน, tubular necrosis, nephrotic syndrome และเสียชีวิต</b> ${S.mu}</li>
 <li>และการกระทบ liver: <b>ปวดท้อง, อาเจียนเป็น water ดี, ถ่ายเหลวรุนแรงและขาด water อย่างรวดเร็ว</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li><b>วิธีที่ใช้กว้างที่สุดคือการตรวจ parasite ในฟิล์ม blood หนาและบางที่ย้อม Giemsa หรือ Wright</b> ${S.mu}</li>
 <li>และ<b>การตรวจ antigen ด้วย rapid diagnostic test ใช้ทั้งในภาคสนามและในห้องปฏิบัติการเป็นตัวเสริมการส่องฟิล์ม blood</b> ${S.mu}</li>
 <li>สิ่งที่ treatment อาศัย: <b>ประวัติการเ soil ทางไปพื้นที่ประจำถิ่น, การทบทวนทางคลินิกและ diagnosis แยก disease อย่างรวดเร็ว, งานห้องปฏิบัติการที่แม่นยำและเร็ว และการใช้ drug ต้าน malaria อย่างถูกต้อง</b> ${S.mu}</li>
 <li>drug: <b>chloroquine หรือ quinine ทางหลอด blood เป็น drug ที่เลือกสำหรับสายพันธุ์ที่ยังไว · การดื้อ chloroquine พบกว้างขวางใน Plasmodium falciparum และ Plasmodium vivax</b> ${S.mu}</li>
 <li>prevention: <b>การให้ drug ป้องกันด้วย chloroquine, doxycycline, Malarone หรือ mefloquine ร่วมกับการเลี่ยงการถูก mosquito กัดด้วยมุ้ง drug ไล่แมลงและเสื้อผ้า และการกำจัดแหล่งเพาะพันธุ์ mosquito</b> ${S.mu}</li>
 <li>การเปลี่ยนถ่าย blood: <b>ควรพิจารณาในรายที่รุนแรงซึ่งมี symptom ของ cerebral malaria, acute lung injury, hemolysis รุนแรงที่มีกรดใน blood, shock หรือระดับ parasitemia ที่สูงหรือสูงขึ้นแม้ให้ drug ทางหลอด blood อย่างเพียงพอ</b> ${S.mu}</li>
 <li>และสิ่งที่ไม่ควรให้: <b>การใช้ drug กันชักคือ phenobarbitone และ dexamethasone ใน cerebral malaria น่าจะไม่ได้ผลหรือเป็นอันตราย และไม่แนะนำ</b> ${S.mu}</li></ul>`});

SEC.push({id:"babesia-toxo",k:"b",t:"Babesia and Toxoplasma",mm:"Babesia · Toxoplasma",leg:[],
notes:()=>`<h3>Babesia</h3><ul>
 <li><b>เป็น sporozoa ที่อยู่ใน cell และมีสัณฐานคล้าย Plasmodium</b> ${S.mu}</li>
 <li>และ<b>เป็น zoonosis ที่ติด organism ใน animal หลายชนิด · Babesia microti เป็นสาเหตุปกติของ babesiosis ในสหรัฐ และ transmit โดย tick สกุล Ixodes</b> ${S.mu}</li>
 <li>ระยะฟักตัว: <b>1 ถึง 4 สัปดาห์</b> ${S.mu}</li>
 <li>symptom: <b>อ่อนเพลียทั่วไป, fever ที่ไม่เป็นรอบ, headache, หนาวสั่น, เหงื่อออก, เหนื่อยและอ่อนแรง</b> ${S.mu}</li>
 <li>และข้อที่ต่างจาก malaria อย่างชัดเจน: <b>fever ไม่มีรอบ</b> ${S.mu}</li>
 <li>ภาวะแทรกซ้อน: <b>hemolytic anemia ร่วมกับไตวายเกิดได้</b> ${S.mu}</li>
 <li>กลุ่มที่เสี่ยงต่อ disease รุนแรง: <b>ผู้ที่ตัดม้ามหรือม้ามไม่ทำงาน, ผู้ที่ถูกกด immunity, ผู้ติด organism HIV และผู้สูงอายุ</b> ${S.mu}</li>
 <li>แหล่งรัง: <b>หนูนา, vole และ animal ฟันแทะเล็กอื่น · พาหะที่ชายฝั่งตะวันออกเฉียงเหนือของสหรัฐคือ Ixodes dammini</b> ${S.mu}</li>
 <li>และแนวโน้มใหม่: <b>Babesia microti transmit ผ่านการให้ blood มากขึ้นเรื่อย ๆ</b> ${S.mu}</li>
 <li>diagnosis: <b>การตรวจ blood smear เป็นวิธีที่เลือก · และใช้ serology กับ PCR ได้ด้วย</b> ${S.mu}</li>
 <li>treatment: <b>disease อ่อนถึงปานกลางใช้ atovaquone ร่วมกับ azithromycin · disease รุนแรงใช้ clindamycin, quinine และการเปลี่ยนถ่าย blood</b> ${S.mu}</li>
 <li>และ prevention: <b>เสื้อผ้าที่ป้องกัน, drug ไล่แมลง และการเอา tick ออกทันที</b> ${S.mu}</li></ul>
 <h3>Toxoplasma gondii</h3><ul>
 <li><b>เป็น coccidia ที่อยู่ใน cell แบบทั่วไป พบใน animal หลากหลายรวมถึงนกและคน</b> ${S.mu}</li>
 <li>และข้อที่ขาดไม่ได้: <b>แหล่งรังที่จำเป็นคือ cat บ้านและ cat ชนิดอื่น</b> ${S.mu}</li>
 <li>ทางได้รับ: <b>การกินเนื้อจาก animal ที่เป็น host ตัวกลางซึ่งปรุงไม่สุกพอ หรือการกิน oocyst ที่ก่อ infection จากอุจจาระ cat ที่ปนเปื้อน</b> ${S.mu}</li>
 <li>และ<b>infection ผ่านรกเกิดได้ระหว่างการตั้งครรภ์</b> ${S.mu}</li>
 <li>symptom: <b>infection ส่วนใหญ่ไม่มี symptom · symptom เกิดเมื่อ parasite ย้ายจาก blood เข้า tissue คือ fever, หนาวสั่น, headache, myalgia, lymphadenitis และเหนื่อย</b> ${S.mu}</li>
 <li>disease เรื้อรัง: <b>มี hepatitis, encephalomyelitis และ myocarditis · chorioretinitis อาจนำไปสู่ตาบอด</b> ${S.mu}</li>
 <li>และสองกลุ่มที่สำคัญที่สุด: <b>infection แต่กำเนิดมีผลตามหลังที่ร้ายแรง และการกลับมาทำงานของ cerebral toxoplasmosis เป็นสาเหตุสำคัญของ encephalitis ใน patient AIDS</b> ${S.mu}</li>
 <li>และข้อที่สำคัญทางพ drug ธิกำเนิด: <b>เชื่อว่า disease ใน host ที่ immunocompromised เกิดจากการกลับมาทำงานของ infection ที่แฝงอยู่เดิม ไม่ใช่การสัมผัส organism ใหม่</b> ${S.mu}</li>
 <li>diagnosis: <b>titer ของ antibody ที่สูงขึ้นใน blood ที่เก็บเป็นชุด · ชุดการตรวจที่เรียกว่า Toxoplasma serologic profile ใช้แยก infection ที่เพิ่งได้รับจากที่ได้รับมานาน</b> ${S.mu}</li>
 <li>และ<b>diagnosis Toxoplasma encephalitis มักใช้การถ่ายภาพ brain · อาจต้องใช้กล้องจุลทรรศน์ serology และวิธีทางอณูเพื่อ diagnosis ที่แน่นอน</b> ${S.mu}</li>
 <li>treatment: <b>สูตรที่เลือกคือ pyrimethamine ขนาดสูงร่วมกับ sulfadiazine ในตอนแรก แล้วตามด้วยขนาดต่ำกว่าของ drug ทั้งสองไปอย่างไม่มีกำหนดใน patient AIDS และผู้ที่ immunocompromised อื่น</b> ${S.mu}</li>
 <li>และในไตรมาสแรกของการตั้งครรภ์: <b>ใช้ clindamycin หรือ spiramycin</b> ${S.mu}</li>
 <li>prevention: <b>เลี่ยงการกินและการจับเนื้อดิบหรือเนื้อที่ปรุงไม่สุก และเลี่ยงการสัมผัสอุจจาระ cat</b> ${S.mu}</li></ul>`});

SEC.push({id:"leish-tryp",k:"c",t:"Leishmania and the trypanosomes",mm:"Leishmania · Trypanosoma",leg:[],
draw:()=>tbl(["Form","Main species","Where"],[
 ["Cutaneous leishmaniasis","Leishmania tropica","กระจายกว้างกว่ามากทั่วตะวันออกกลางและในบางจุดของอเมริกาใต้"],
 ["Mucocutaneous leishmaniasis","Leishmania braziliensis","พบบ่อยที่สุดในโบลิเวีย บราซิลและเปรู"],
 ["Visceral leishmaniasis ซึ่งคือ kala-azar หรือ Dumdum fever","Leishmania donovani และ Leishmania infantum","ราว 50,000 รายต่อปี โดย 90% อยู่ในบังกลาเทศ บราซิล อินเดีย เนปาลและซูดาน"],
 ["Post kala-azar dermal leishmaniasis","Leishmania donovani","—"]]),
notes:()=>`<h3>Leishmania</h3><ul>
 <li><b>เป็น parasite ที่ต้องอยู่ใน cell และ transmit จาก animal สู่คนหรือจากคนสู่คนด้วยการกัดของ sandfly ตัวเมียที่ติด organism</b> ${S.mu}</li>
 <li>และ<b>หลาย species ติด organism ในคนได้ โดยก่อ disease หลายแบบคือ cutaneous, diffuse cutaneous, mucocutaneous และ visceral</b> ${S.mu}</li>
 <li>แหล่งรังตามธรรมชาติ: <b>animal ฟันแทะ, possum, ตัวกินมด, sloth, สุนัขและ cat</b> ${S.mu}</li>
 <li>ทาง transmit: <b>วงจร animal ถึงพาหะถึงคน หรือคนถึงพาหะถึงคน, การสัมผัสรอย disease ที่ติด organism โดยตรง หรือทางกลผ่านแมลงวัน</b> ${S.mu}</li>
 <li>diagnosis: <b>ในพื้นที่ประจำถิ่น diagnose จากลักษณะทางคลินิกได้ · diagnosis ที่แน่นอนอาศัยการพบ amastigote ในสิ่งส่งตรวจหรือ promastigote ในการเพาะ</b> ${S.mu}</li>
 <li>และ<b>วิธีทางอณูถูกใช้ทั้งใน diagnosis การพ drug กรณ์ disease และการระบุ species</b> ${S.mu}</li>
 <li>treatment: <b>drug ที่เลือกสำหรับทุกรูปคือสาร pentavalent antimonial คือ sodium stibogluconate</b> ${S.mu}</li>
 <li>และ<b>fluconazole กับ miltefosine ได้ผลใน disease ที่ skin ส่วน stibogluconate ยังเป็น drug ที่เลือกสำหรับ mucocutaneous leishmaniasis</b> ${S.mu}</li>
 <li>prevention: <b>treatmentinfection ในคนโดยเร็ว การควบคุม host ที่เป็นแหล่งรัง และการควบคุมพาหะ</b> ${S.mu}</li></ul>
 <h3>African trypanosomiasis</h3><ul>
 <li><b>Trypanosoma เป็น hemoflagellate ที่ก่อ disease สองแบบที่ต่างกันชัดเจน คือ African และ American trypanosomiasis</b> ${S.mu}</li>
 <li><b>African trypanosomiasis หรือ sleeping sickness เป็น disease เรื้อรังที่กินเวลาหลายปี transmit โดย tsetse fly และถึงตายถ้าไม่ treat</b> ${S.mu}</li>
 <li>สอง subspecies: <b>Trypanosoma brucei gambiense จำกัดอยู่ในแอฟริกาตะวันตกและกลางเขตร้อน ซึ่งตรงกับพิสัยของ tsetse fly · Trypanosoma brucei rhodesiense พบในแอฟริกาตะวันออก โดยเฉพาะประเทศที่เลี้ยงวัว</b> ${S.mu}</li>
 <li>และ<b>animal เลี้ยงและ animal ป่าเป็น host ที่เป็นแหล่งรังของ Trypanosoma brucei rhodesiense</b> ${S.mu}</li>
 <li>diagnosis: <b>แสดง organism ได้ในฟิล์ม blood, สิ่งที่ดูดจาก lymph node และ water ไขสันหลังที่เข้มข้นแล้ว</b> ${S.mu}</li>
 <li>treatment: <b>suramin เป็น drug ที่เลือกสำหรับระยะเฉียบพลันใน blood และ lymphatic ของทั้งรูป Gambian และ Rhodesian โดยมี pentamidine เป็นทางเลือก</b> ${S.mu}</li>
 <li>และ<b>melarsoprol เป็น drug ที่เลือกสำหรับ disease ที่ลง central nervous system</b> ${S.mu}</li>
 <li>การควบคุม: <b>แนวทางผสมผสานเพื่อลดแหล่งรังในคน, การใช้กับดักแมลงวันและ drug ฆ่าแมลง</b> ${S.mu}</li></ul>
 <h3>American trypanosomiasis</h3><ul>
 <li><b>American trypanosomiasis หรือ Chagas disease มีทั้งรูปที่ไม่มี symptom เฉียบพลันและเรื้อรัง และ transmit โดย reduviid bug</b> ${S.mu}</li>
 <li>การกระจาย: <b>Trypanosoma cruzi พบกว้างทั้งใน reduviid bug และใน animal ที่เป็นแหล่งรังหลากหลายในอเมริกาเหนือ กลางและใต้</b> ${S.mu}</li>
 <li>และสิ่งที่ตามมาจากความเรื้อรังของมัน: <b>การคัดกรองผู้บริจาคอวัยวะและผู้บริจาค blood สำหรับ Chagas disease กลายเป็นเรื่องสำคัญ</b> ${S.mu}</li>
 <li>diagnosis: <b>แสดง Trypanosoma cruzi ได้ในฟิล์ม blood ในช่วงต้นของระยะเฉียบพลัน</b> ${S.mu}</li>
 <li>treatment: <b>drug ที่เลือกคือ benznidazole และ nifurtimox</b> ${S.mu}</li>
 <li>และการควบคุมพาหะที่สำคัญ: <b>drug ฆ่าแมลง, การกำจัดรังของแมลง และการสร้างบ้านที่ไม่ให้แมลงทำรังได้</b> ${S.mu}</li></ul>`});

SEC.push({id:"free-ameba",k:"d",t:"The amebae that live without us",mm:"Free-living amebae",leg:[],
notes:()=>`<h3>Where they come from</h3><ul>
 <li><b>Naegleria, Acanthamoeba, Balamuthia, Sappinia pedata, Paravahlkampfia francinae และ amoeba ที่อยู่อิสระอื่น พบใน soil และในทะเลสาบ ลำธารและแหล่ง water อื่นที่ปนเปื้อน</b> ${S.mu}</li>
 <li>และ<b>infection ในคนส่วนใหญ่ได้รับระหว่างเดือนที่อากาศอุ่น โดยผู้ที่สัมผัส amoeba ขณะว่าย water ใน water ที่ปนเปื้อน</b> ${S.mu}</li>
 <li>ทางอื่น: <b>การสูด cyst ที่อยู่ในฝุ่นอาจอธิบาย infection บางราย</b> ${S.mu}</li>
 <li>และสาเหตุที่สำคัญทางคลินิก: <b>infection ที่ตาจาก Acanthamoeba สัมพันธ์กับการปนเปื้อนของ contact lens ด้วย waterdrug ล้างที่ไม่ปลอด organism</b> ${S.mu}</li></ul>
 <h3>Primary amebic meningoencephalitis</h3><ul>
 <li><b>Naegleria, Acanthamoeba, Balamuthia, Sappinia และ Paravahlkampfia เป็น opportunistic pathogen</b> ${S.mu}</li>
 <li>และ<b>แม้การตั้งรังในโพรงจมูกมักไม่มี symptom amoeba เหล่านี้รุกล้ำ nasal mucosa และลามเข้า brain ได้</b> ${S.mu}</li>
 <li>ตัวการหลัก: <b>primary amebic meningoencephalitis แบบเฉียบพลันเกิดจาก Naegleria fowleri บ่อยที่สุด</b> ${S.mu}</li>
 <li>ลักษณะ disease: <b>การทำลายเนื้อ brain เป็นแบบ meningoencephalitis ที่รุนแรงและถึงตายอย่างรวดเร็ว</b> ${S.mu}</li>
 <li>symptom: <b>headache ที่หน้าผากอย่างรุนแรง, เจ็บคอ, fever, จมูกตันร่วมกับการรับรสและกลิ่นที่เปลี่ยนไป, คอแข็ง และ Kernig sign</b> ${S.mu}</li>
 <li>water ไขสันหลัง: <b>เป็นหนอง และอาจมี cell เม็ด blood แดงจำนวนมากกับ amoeba ที่เคลื่อนไหว</b> ${S.mu}</li>
 <li>การดำเนิน disease: <b>รวดเร็ว โดยมักเสียชีวิตภายใน 4 ถึง 5 วัน</b> ${S.mu}</li>
 <li>สิ่งที่พบหลังเสียชีวิต: <b>trophozoite ของ Naegleria ใน brain แต่ไม่พบ cyst</b> ${S.mu}</li>
 <li>และความหวังที่มีอยู่: <b>แม้ patient ทุกรายก่อนปี 1970 เสียชีวิต ปัจจุบันมีรายงานการรอดชีวิตในบางรายที่ diagnose และ treat ได้อย่างรวดเร็ว</b> ${S.mu}</li></ul>`});

//@include _micro-helpers.js
Object.assign(S,{mu:'<b class="sbb murray">Mu</b>'});
Object.assign(GN,{a:"Superficial mycoses",b:"Dermatophytes",c:"Subcutaneous mycoses"});

/* ===================================================================
 Superficial, cutaneous and subcutaneous mycoses — Murray ch 62, 63.
 =================================================================== */

SEC.push({id:"pityriasis",k:"a",t:"Pityriasis versicolor",mm:"Malassezia",leg:[],
notes:()=>`<h3>The organism</h3><ul>
 <li>Malassezia furfur complex มีหลาย species <b>และในการรายงานทางคลินิกตามปกติ การเรียกมันว่าสมาชิกของ Malassezia furfur complex มักเพียงพอ</b> ${S.mu}</li>
 <li>what เห็นใน skin scraping: <b>กลุ่มของ cell คล้าย yeast ที่เป็นทรงกลมหรือรูปไข่ ผนังหนา ขนาด 3 ถึง 8 μm</b> ${S.mu}</li>
 <li>และ<b>cell คล้าย yeast อาจผสมกับ hyphae สั้นที่แตกแขนงไม่บ่อย ซึ่งมักเรียงต่อกันปลายต่อปลาย</b> ${S.mu}</li>
 <li>รายละเอียดที่เป็นลักษณะเฉพาะ: <b>cell คล้าย yeast คือ phialoconidia และแสดง bud ที่ขั้ว โดยมีริมหรือ collarette รอบจุดที่ bud เริ่มบน cell แม่</b> ${S.mu}</li>
 <li>ใน cultureorganism: <b>บน medium มาตรฐานที่มีหรือราดด้วย olive oil มันโตเป็น colony คล้าย yeast สีครีมถึงสีน้ำตาลอ่อน ที่ประกอบจาก cell คล้าย yeast ที่ bud และสร้าง hyphae ไม่บ่อย</b> ${S.mu}</li></ul>
 <h3>Epidemiology and lesions</h3><ul>
 <li><b>pityriasis versicolor เป็นโรคของคนแข็งแรงที่พบทั่วโลก แต่พบมากที่สุดในเขตร้อนและกึ่งเขตร้อน และผู้ใหญ่วัยหนุ่มสาวเป็นมากที่สุด</b> ${S.mu}</li>
 <li>และข้อที่น่าสังเกต: <b>Malassezia furfur และสมาชิกอื่นของ complex ไม่พบเป็น saprophyte ในธรรมชาติ และไม่มีการบันทึก pityriasis versicolor ในสัตว์</b> ${S.mu}</li>
 <li>การแพร่: <b>คิดว่า infection ในคนเกิดจากการถ่ายทอดสาร keratin ที่ติด organism จากคนหนึ่งไปอีกคน ทั้งโดยตรงและโดยอ้อม</b> ${S.mu}</li>
 <li>รอยโรค: <b>macule เล็กที่สีจางลงหรือเข้มขึ้น · ส่วนบนของลำตัว, arm, chest, shoulder, face และ neck เป็นบ่อยที่สุด แต่ส่วนใดของร่างกายก็เป็นได้</b> ${S.mu}</li>
 <li>ลักษณะรอยโรค: <b>เป็นหย่อมสีผิดปกติที่ไม่สม่ำเสมอแต่ขอบชัด อาจนูนและคลุมด้วยสะเก็ดละเอียด</b> ${S.mu}</li>
 <li>และเหตุที่สีต่างกันตาม surface: <b>เพราะ Malassezia furfur complex มักรบกวนการสร้าง melanin รอยโรคจึงจางลงในคน surface เข้ม ส่วนในคน surface อ่อนรอยโรคเป็นสีชมพูถึงน้ำตาลอ่อน และเห็นชัดขึ้นเมื่อมันไม่คล้ำตาม surface รอบ ๆ หลังโดนแดด</b> ${S.mu}</li>
 <li>อาการ: <b>มีการตอบสนองของ host น้อยหรือไม่มีเลย และรอยโรคไม่มีอาการ ยกเว้น pruritus เล็กน้อยในรายรุนแรง</b> ${S.mu}</li>
 <li>และโรคอื่นที่ complex นี้ถูกเชื่อมกับ: <b>folliculitis, obstructive dacryocystitis, infection ทั้งระบบในผู้ที่ได้รับ lipid infusion ทางหลอดเลือด และ seborrheic dermatitis โดยเฉพาะในผู้ที่มี acquired immunodeficiency syndrome</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li><b>วินิจฉัยจากการเห็น organism โดยตรงด้วยกล้องจุลทรรศน์จากสะเก็ดของ epidermis ใน potassium hydroxide 10% โดยมีหรือไม่มี calcofluor white</b> ${S.mu}</li>
 <li>และ<b>organism มักมีจำนวนมากและเห็นได้ด้วย hematoxylin and eosin หรือ periodic acid-Schiff</b> ${S.mu}</li>
 <li>what ช่วยที่เตียง: <b>รอยโรคเรืองสีออกเหลืองเมื่อส่องด้วย Wood lamp</b> ${S.mu}</li>
 <li>cultureorganism: <b>มักไม่จำเป็นต่อการวินิจฉัย แต่ทำได้ด้วย medium สังเคราะห์ที่เสริม olive oil เป็นแหล่ง lipid · colony คล้าย yeast ขึ้นหลังบ่มที่ 30 °C เป็นเวลา 5 ถึง 7 วัน</b> ${S.mu}</li>
 <li>การดำเนินโรค: <b>มีรายงานการหายเอง แต่โดยทั่วไปโรคเรื้อรังและคงอยู่</b> ${S.mu}</li>
 <li>treatment: <b>azole ทาหรือ selenium sulfide shampoo · ถ้าเป็นกว้างใช้ ketoconazole หรือ itraconazole กิน</b> ${S.mu}</li></ul>`});

SEC.push({id:"tinea-nigra",k:"a",t:"Tinea nigra and the two piedras",mm:"Tinea nigra · Piedra",leg:[],
draw:()=>tbl(["","Tinea nigra","White piedra","Black piedra"],[
 ["Organism","Hortaea werneckii ซึ่งเดิมคือ Exophiala werneckii","Trichosporon ovoides ที่ scalp hair, Trichosporon inkin ที่ pubic hair ซึ่งเป็นสาเหตุส่วนใหญ่ และ Trichosporon asahii","Piedraia hortae"],
 ["Site","macule เดี่ยวที่ไม่สม่ำเสมอ สีน้ำตาลถึงดำ มักที่ palm หรือ sole","hair ที่ groin และ axilla","nodule เล็กสีเข้มรอบ hair shaft มักที่ scalp"],
 ["Microscopy","hyphae ที่มี septum และมี pigment กว้าง 1.5 ถึง 3.0 μm แตกแขนงบ่อย พร้อม arthroconidia และ cell ที่ bud แบบยืด drug ว","hyphae, arthroconidia ซึ่งเป็น cell สี่เหลี่ยมจากการแตกของ hyphae และ blastoconidia","hyphae ที่มี pigment และแตกแขนง ยึดกันด้วยสารคล้าย cement พร้อม ascus และ ascospore"],
 ["Treatment","ตอบสนองดีต่อการทาคือ Whitfield ointment, azole cream และ terbinafine","azole ทา แต่สุขอนามัยที่ดีขึ้นและการโกน hair ที่ติด organism ก็ได้ผล","ตัด hair และล้างอย่างถูกวิธีสม่ำเสมอ"]]),
notes:()=>`<h3>Tinea nigra</h3><ul>
 <li><b>tinea nigra เป็น superficial phaeohyphomycosis ที่เกิดจาก fungus สีดำคือ Hortaea werneckii</b> ${S.mu}</li>
 <li>คำที่ต้องรู้: <b>dematiaceous หมายถึงมี pigment melanin ซึ่งเป็นสีน้ำตาลถึงดำ</b> ${S.mu}</li>
 <li>ใน cultureorganism: <b>มันโตบน medium มาตรฐานที่ 25 °C เป็น mold สีดำที่สร้าง annelloconidia คือ conidia ที่มี annelid หรือวงแหวน ซึ่งมักไถลลงด้านข้างของ conidiophore</b> ${S.mu}</li>
 <li>ระบาดวิท drug: <b>เป็นภาวะของเขตร้อนหรือกึ่งเขตร้อน และน่าจะได้รับ organism จากการถูกทิ่มเข้าชั้น surface ของ epidermis</b> ${S.mu}</li>
 <li>และ<b>พบมากที่สุดในแอฟริกา เอเชีย และอเมริกากลางกับอเมริกาใต้ · children และผู้ใหญ่วัยหนุ่มสาวเป็นบ่อยที่สุด โดยพบในหญิงมากกว่า</b> ${S.mu}</li>
 <li>ลักษณะทางคลินิก: <b>ไม่มีสะเก็ดและไม่รุกล้ำ hair follicle และ infection ไม่ติดต่อ · เพราะอยู่ที่ชั้น surface จึงมีความไม่สบายหรือการตอบสนองของ host น้อยหรือไม่มี</b> ${S.mu}</li>
 <li>และกับดักทางคลินิกที่สำคัญ: <b>เพราะรอยโรคอาจดูคล้าย malignant melanoma จึงอาจมีการพิจารณา biopsy หรือการตัดออก — ซึ่งหัตถการรุกล้ำเหล่านั้นหลีกเลี่ยงได้ด้วยการตรวจ skin scraping ด้วยกล้องจุลทรรศน์อย่างง่าย</b> ${S.mu}</li>
 <li>what เห็น: <b>hyphae ที่มี pigment และรูป yeast จำกัดอยู่ที่ชั้นนอกของ stratum corneum และตรวจพบได้ง่ายในชิ้นที่ย้อม hematoxylin and eosin</b> ${S.mu}</li></ul>
 <h3>The piedras</h3><ul>
 <li><b>white piedra เป็น infection ที่ surface ของ hair ที่เกิดจาก fungus คล้าย yeast ในสกุล Trichosporon</b> ${S.mu}</li>
 <li>ลักษณะ: <b>fungus ล้อม hair shaft และสร้างบวมสีขาวถึงน้ำตาลตามเส้น hair · บวมนั้นนุ่มเป็นแป้งเปียกและถูออกได้ง่ายด้วยการรูด hair ระหว่างนิ้ว</b> ${S.mu}</li>
 <li>และข้อสำคัญ: <b>infection ไม่ทำลาย hair shaft</b> ${S.mu}</li>
 <li>ข้อที่พลาดได้ในห้องปฏิบัติการ: <b>hair ที่ติด organism ต้องวางบน medium ที่ไม่มี cycloheximide เพราะ cycloheximide ยับยั้ง Trichosporon</b> ${S.mu}</li>
 <li>และ<b>Trichosporon สร้าง colony สีครีม แห้ง ย่น ภายใน 48 ถึง 72 ชั่วโมงที่อุณหภูมิห้อง</b> ${S.mu}</li>
 <li>การระบุ: <b>sugar assimilation, potassium nitrate assimilation ซึ่งเป็นลบ, การสร้าง urease ซึ่งเป็นบวก และรูปร่างบน cornmeal agar ซึ่งมีทั้ง arthroconidia และ blastoconidia</b> ${S.mu}</li>
 <li>ส่วน<b>black piedra พบไม่บ่อย และมีรายงานจากเขตร้อนในแอฟริกา เอเชีย และอเมริกากลางกับอเมริกาใต้ · คิดว่าเป็นภาวะของสุขอนามัยที่ไม่ดี เช่นเดียวกับ white piedra</b> ${S.mu}</li>
 <li>และ what พิเศษใน black piedra: <b>ก้อน hyphae แข็งเหมือนหินที่ล้อม hair shaft บรรจุ ascus กับ ascospore ซึ่งเป็นระยะอาศัยเพศของ fungus</b> ${S.mu}</li></ul>`});

SEC.push({id:"derm-bio",k:"b",t:"Keratinophilic and keratinolytic",mm:"Dermatophytes",leg:[],
draw:()=>tbl(["Ecologic niche","Habitat and transmission","Examples"],[
 ["Geophilic","อยู่ใน soil และเป็น pathogen ของทั้งสัตว์และคนเป็นครั้งคราว","—"],
 ["Zoophilic","เป็น parasite ของ hair และ skin ของสัตว์ แต่ถ่ายทอดมาถึงคนได้","Microsporum canis จาก cat, dog และ horse · Microsporum nanum จาก swine · Microsporum persicolor จาก vole"],
 ["Anthropophilic","ติด organism ในคน และถ่ายทอดจากคนถึงคนได้ทั้งโดยตรงและโดยอ้อม","Trichophyton rubrum, Trichophyton tonsurans, Trichophyton mentagrophytes complex, Epidermophyton floccosum และ Microsporum audouinii ซึ่งพบทั่วโลก"]]),
notes:()=>`<h3>What defines the group</h3><ul>
 <li><b>dermatophytosis หมายถึงกลุ่มโรคที่เกิดจาก fungus ที่เป็นเส้นใยหลาย species ซึ่งเกี่ยวข้องกันทาง taxonomy ในสกุล Trichophyton, Epidermophyton และ Microsporum</b> ${S.mu}</li>
 <li>และ<b>fungus เหล่านี้รู้จักรวมกันในชื่อ dermatophyte และทุกตัวก่อโรคในคนหรือในสัตว์ได้</b> ${S.mu}</li>
 <li>what ทุกตัวมีร่วมกัน: <b>ความสามารถรุกล้ำ skin, hair หรือ nail</b> ${S.mu}</li>
 <li>และกลไก: <b>ในแต่ละกรณี fungus เหล่านี้ keratinophilic และ keratinolytic จึงย่อย surface keratin ของโครงสร้างเหล่านั้นได้</b> ${S.mu}</li>
 <li>ขอบเขตการรุกล้ำ: <b>ใน infection ที่ skin dermatophyte รุกล้ำเฉพาะชั้นนอกสุดของ epidermis คือ stratum corneum · การเจาะลงต่ำกว่า granular layer พบน้อย และใน hair กับ nail ซึ่งเป็นส่วนของ skin ก็มีเพียงชั้น keratin ที่ถูกรุกล้ำ</b> ${S.mu}</li>
 <li>ชื่อโรค: <b>รูปต่าง ๆ ของ dermatophytosis เรียกว่า tinea หรือ ringworm</b> ${S.mu}</li>
 <li>และ<b>อาการและอาการแสดงทางคลินิกของ dermatophytosis ต่างกันตาม agent, การตอบสนองของ host และตำแหน่งที่ติด organism</b> ${S.mu}</li></ul>
 <h3>How it is caught</h3><ul>
 <li><b>infection อาจได้จากการถ่ายทอด arthroconidia หรือ hyphae หรือสาร keratin ที่บรรจุสิ่งเหล่านั้น จาก host ที่ติด organism ถึง host ที่ยังไม่ติด organism และไวต่อโรค</b> ${S.mu}</li>
 <li>และ what ทำให้มันคงอยู่: <b>dermatophyte อยู่รอดในสะเก็ด skin ที่หลุดหรือใน hair ได้นาน และ infection อาจเกิดจากการสัมผัสโดยตรงหรือโดยอ้อมผ่านของใช้</b> ${S.mu}</li>
 <li>ใครเป็น: <b>ทั้งสองเพศและทุกวัยไวต่อ dermatophytosis แต่ tinea capitis พบบ่อยกว่าใน children ก่อนวัยรุ่น และ tinea cruris กับ tinea pedis เป็นโรคของผู้ชายผู้ใหญ่เป็นหลัก</b> ${S.mu}</li>
 <li>การกระจาย: <b>dermatophytosis พบทั่วโลกโดยเฉพาะในเขตร้อนและกึ่งเขตร้อน แต่แต่ละ species ต่างกันทั้งการกระจายทางภูมิศาสตร์และความรุนแรงต่อคน</b> ${S.mu}</li>
 <li>สองตัวอย่างที่ Murray ให้: <b>Trichophyton concentricum ซึ่งเป็นสาเหตุของ tinea imbricata จำกัดอยู่ที่หมู่เกาะแปซิฟิกใต้และเอเชีย · และ Trichophyton tonsurans แทนที่ Microsporum audouinii เป็น agent หลักของ tinea capitis ในสหรัฐ</b> ${S.mu}</li>
 <li>และรูปแบบการระบาด: <b>infection จาก dermatophyte มักเป็นโรคประจำถิ่น แต่อาจเป็นการระบาดขนาดใหญ่ในบางสถานที่ เช่น tinea capitis ใน children นักเรียน</b> ${S.mu}</li></ul>`});

SEC.push({id:"derm-tinea",k:"b",t:"The tineas by site, and what the hair looks like",mm:"Tineas",leg:[],
draw:()=>tbl(["Tinea","Site"],[
 ["Tinea capitis","scalp, eyebrow และ eyelash"],
 ["Tinea barbae","beard"],
 ["Tinea corporis","skin ที่เรียบหรือ glabrous skin"],
 ["Tinea cruris","groin"],
 ["Tinea pedis","foot"],
 ["Tinea unguium","nail ซึ่งเรียกอีกชื่อว่า onychomycosis"]]),
notes:()=>`<h3>The scalp</h3><ul>
 <li>what เห็นใน tinea capitis รายรุนแรง: <b>vesicle และ kerion ซึ่งคือ inflammation รุนแรงที่กระทบ hair shaft</b> ${S.mu}</li>
 <li>สามรูปของ infection ที่ hair: <b>ectothrix, endothrix และ favic</b> ${S.mu}</li>
 <li>และ what เห็นใน ectothrix: <b>arthroconidia ล้อมรอบ hair shaft</b> ${S.mu}</li>
 <li>Wood lamp: <b>hair ที่ติด organism บาง species เช่น Microsporum canis, Microsporum audouinii และ Trichophyton schoenleinii มักเรืองสีเหลืองอมเขียวเมื่อส่องด้วย Wood lamp</b> ${S.mu}</li></ul>
 <h3>Smooth skin, foot and nail</h3><ul>
 <li><b>infection ที่ skin เรียบมักมาด้วยหย่อมที่แดงและเป็นสะเก็ด ซึ่งข drug ยออกแบบ centripetal โดยมีส่วนกลางที่หายไปแล้ว</b> ${S.mu}</li>
 <li>และ<b>dermatophytosis ที่ foot กับ hand มักซับซ้อนขึ้นด้วย onychomycosis ซึ่ง nail plate ถูกรุกล้ำและทำลายโดย fungus</b> ${S.mu}</li>
 <li>ระบาดวิท drug ของ onychomycosis: <b>ประมาณว่ากระทบราว 3% ของประชากรในประเทศเขตอบอุ่นส่วนใหญ่ · พบในผู้ใหญ่เป็นหลัก และ nail ของ toe เป็นบ่อยกว่าของ finger</b> ${S.mu}</li>
 <li>ลักษณะ: <b>infection มักเรื้อรัง และ nail หนาขึ้น สีเปลี่ยน ยกตัว เปราะและผิดรูป</b> ${S.mu}</li>
 <li>และ<b>Trichophyton rubrum เป็น agent ที่พบบ่อยที่สุดในประเทศส่วนใหญ่</b> ${S.mu}</li>
 <li>รูปที่ต้องนึกถึงใน patient เฉพาะกลุ่ม: <b>onychomycosis รูปที่ลุกลามเร็วซึ่งเริ่มจาก proximal nail fold และกระทบทั้งด้านบนกับด้านล่างของ nail พบใน patient acquired immunodeficiency syndrome</b> ${S.mu}</li></ul>
 <h3>Onychomycosis that is not a dermatophyte</h3><ul>
 <li><b>mold ที่ไม่ใช่ dermatophyte หลายตัวและ Candida ถูกเชื่อมกับ infection ที่ nail</b> ${S.mu}</li>
 <li>สามตัวที่พิสูจน์แล้วว่าก่อโรคที่ nail: <b>Scopulariopsis brevicaulis, Neoscytalidium dimidiatum และ Scytalidium hyalinum</b> ${S.mu}</li>
 <li>และข้อเตือนในการตีความ: <b>ควรตีความผล culture nail ที่ขึ้น fungus เหล่านี้อย่างระมัดระวัง เพราะมันอาจเป็นเพียงการตั้งรังแบบ saprophyte บนสาร nail ที่ผิดปกติ</b> ${S.mu}</li>
 <li>เกณฑ์ที่ใช้: <b>การแยก organism ได้หลายครั้ง และการพบโครงสร้าง hyphae หรือ conidia ที่ผิดปกติในการตรวจสาร nail ด้วยกล้องจุลทรรศน์</b> ${S.mu}</li>
 <li>และ treatment ที่ drug ก: <b>infection จากสามตัวนั้น treatdrug กขึ้นชื่อ เพราะมันมักไม่ไวต่อ drug ต้าน fungus ใดเลย</b> ${S.mu}</li>
 <li>what อาจช่วย: <b>การตัด nail ที่ติด organism ออกบางส่วน ร่วมกับ itraconazole หรือ terbinafine กิน หรือ treatment เข้มข้นด้วย amorolfine nail lacquer 5% หรือ Whitfield ointment</b> ${S.mu}</li></ul>`});

SEC.push({id:"derm-lab",k:"b",t:"Diagnosis and treatment of dermatophytosis",mm:"Diagnosis",leg:[],
notes:()=>`<h3>Microscopy and culture</h3><ul>
 <li><b>การวินิจฉัยทางห้องปฏิบัติการอาศัยการแสดง hyphae ด้วยกล้องจุลทรรศน์โดยตรงจากตัวอย่าง skin, hair หรือ nail และการแยก organism ด้วย culture</b> ${S.mu}</li>
 <li>วิธีทำ: <b>ตัวอย่างถูกวางในหยด potassium hydroxide 10% ถึง 20% บน slide แล้วตรวจด้วยกล้องจุลทรรศน์</b> ${S.mu}</li>
 <li>what เห็น: <b>hyphae ที่เป็นเส้นใยและใสซึ่งเป็นลักษณะของ dermatophyte ใน skin scraping, nail scraping และ hair</b> ${S.mu}</li>
 <li>และ<b>calcofluor white ถูกใช้ร่วมกับผลที่ดีเยี่ยมในการตรวจหา organism</b> ${S.mu}</li>
 <li>culture: <b>มีประโยชน์เสมอ และทำได้โดยขูดบริเวณที่เป็นแล้ววาง skin, hair หรือชิ้น nail บน medium มาตรฐานเช่น Sabouraud agar ทั้งที่มีและไม่มี drug ปฏิชีวนะ หรือ dermatophyte test medium</b> ${S.mu}</li>
 <li>เวลา: <b>colony ขึ้นภายใน 7 ถึง 28 วัน</b> ${S.mu}</li>
 <li>และ what ใช้ระบุ: <b>ลักษณะที่เห็นด้วยตาเปล่ากับด้วยกล้องจุลทรรศน์และความต้องการสาร medium · ล่าสุดวิธีทางอณูกับ proteomic ถูกใช้เพื่อระบุ organism ที่ระบุ drug กด้วยวิธี phenotype แบบเดิมอย่างเร็วและจำ culture</b> ${S.mu}</li></ul>
 <h3>Topical or oral</h3><ul>
 <li>กฎที่ใช้ตัดสิน: <b>dermatophytosis ที่เป็นเฉพาะที่และไม่กระทบ hair หรือ nail มัก treat ได้ผลด้วย drug ทา ส่วนที่เหลือทั้งหมดต้องให้ drug กิน</b> ${S.mu}</li>
 <li>drug ทา: <b>azole คือ miconazole, clotrimazole, econazole, tioconazole และ itraconazole รวมถึง terbinafine และ haloprogin</b> ${S.mu}</li>
 <li>และ<b>Whitfield ointment ซึ่งคือ benzoic acid กับ salicylic acid เป็นทางเลือก แต่การตอบสนองมักช้ากว่า drug ที่มีฤทธิ์ต้าน fungus จำ culture</b> ${S.mu}</li>
 <li>drug กิน: <b>griseofulvin, itraconazole, fluconazole และ terbinafine</b> ${S.mu}</li>
 <li>และข้อเทียบที่สำคัญ: <b>azole กับ terbinafine ได้ผลเร็วกว่าและกว้างกว่า griseofulvin โดยเฉพาะใน treatment onychomycosis</b> ${S.mu}</li></ul>`});

SEC.push({id:"sporo",k:"c",t:"Lymphocutaneous sporotrichosis",mm:"Sporothrix",leg:[],
notes:()=>`<h3>What subcutaneous means here</h3><ul>
 <li><b>fungus ที่ก่อโรคหลายตัวสร้างรอยโรคใต้ skin ได้เป็นส่วนของโรค แต่ fungus บางตัวมักถูกนำเข้าโดยการถูกทิ่มผ่าน skin และมีแนวโน้มกระทบชั้นลึกของ dermis, tissue ใต้ skin และ bone</b> ${S.mu}</li>
 <li>และ<b>แม้สุดท้ายมันอาจมาด้วยรอยโรคที่ surface skin มันแพร่ไปอวัยวะไกลได้น้อย</b> ${S.mu}</li>
 <li>การดำเนินโรค: <b>โดยทั่วไปเรื้อรังและค่อยเป็นค่อยไป และเมื่อตั้งตัวแล้ว infection ดื้อต่อ treatment ด้วย drug ต้าน fungus ส่วนใหญ่</b> ${S.mu}</li>
 <li>ห้าโรคหลัก: <b>lymphocutaneous sporotrichosis, chromoblastomycosis, eumycotic mycetoma, subcutaneous entomophthoromycosis และ subcutaneous phaeohyphomycosis</b> ${S.mu}</li>
 <li>และ whatagent เหล่านี้มีร่วมกัน: <b>มันถือว่ามีศักยภาพก่อโรคต่ำ และมักแยกได้จาก soil ไม้ หรือพืชที่เน่า · การสัมผัสมักเกี่ยวกับอาชีพหรืองานอดิเรกเช่นการทำสวนและการเก็บไม้ และผู้ติด organism มักไม่มีความบกพร่องทางภูมิคุ้มกัน</b> ${S.mu}</li></ul>
 <h3>Sporothrix</h3><ul>
 <li><b>lymphocutaneous sporotrichosis เกิดจาก Sporothrix schenckii ซึ่งเป็น dimorphic fungus ที่พบทั่วไปใน soil และพืชที่เน่า</b> ${S.mu}</li>
 <li>และ<b>การศึกษาทางอณูล่าสุดแสดงว่า Sporothrix schenckii sensu lato เป็น complex ของ phylogenetic species หลายตัว</b> ${S.mu}</li>
 <li>species อื่นที่เกี่ยวข้อง: <b>Sporothrix brasiliensis ซึ่งรุนแรงมากและทำให้เกิดการระบาดใหญ่ในบราซิลโดยแพร่ผ่าน cat จรเป็นพิเศษ · Sporothrix globosa ซึ่งดูรุนแรงน้อยกว่าและพบมากในเอเชียซึ่ง children มักติด organism · และ Sporothrix luriei ซึ่งพบน้อยและมีรายงานจากแอฟริกาใต้ อินเดียและอิตาลีเท่านั้น</b> ${S.mu}</li>
 <li>ลักษณะของโรค: <b>infection เรื้อรัง และมี nodule กับแผลที่เกิดตาม lymphatic ที่ระบายจากตำแหน่งที่ organism เข้า</b> ${S.mu}</li>
 <li>และ<b>การแพร่ไปที่อื่นเช่น bone, eye, lung และ central nervous system พบน้อยมากคือน้อยกว่า 1% ของ patient ทั้งหมด</b> ${S.mu}</li>
 <li>thermal dimorphism: <b>ที่อุณหภูมิห้องเช่น 25 °C มันโตเป็น mold และที่ 37 °C กับใน tissue มันเป็น yeast ที่มีรูปร่างหลากหลาย</b> ${S.mu}</li>
 <li>what พบใน tissue: <b>asteroid body — cell ทรงกลมคล้าย yeast ที่ล้อมด้วยสาร Splendore-Hoeppli</b> ${S.mu}</li>
 <li>ระบาดวิท drug: <b>เกิดประปราย พบบ่อยที่สุดในภูมิอากาศอุ่น คือญี่ปุ่น อเมริกาเหนือและอเมริกาใต้ · การระบาดเกี่ยวกับงานป่า การทำเหมืองและการทำสวน</b> ${S.mu}</li>
 <li>infection แบบคลาสสิก: <b>สัมพันธ์กับการถูกทิ่มด้วย soil พืช หรือสารอินทรีย์ที่ปนเปื้อน fungus</b> ${S.mu}</li>
 <li>และ<b>มีรายงานการแพร่แบบ zoonosis ในนักล่า armadillo และสัมพันธ์กับ cat ที่ติด organism</b> ${S.mu}</li>
 <li>การวินิจฉัย: <b>infection ใต้ skin ที่แพร่ตาม lymphatic · การวินิจฉัยที่แน่นอนต้อง culture หนองหรือ tissue ที่ติด organism</b> ${S.mu}</li>
 <li>treatment: <b>treatment แบบคลาสสิกคือ potassium iodide กินในรูปสารละลายอิ่มตัว · itraconazole ปลอดภัย ได้ผลสูงและเป็น treatment ที่เลือก · ทางเลือกคือ terbinafine, fluconazole และ posaconazole · และการให้ความร้อนเฉพาะที่แสดงว่าได้ผล</b> ${S.mu}</li></ul>`});

SEC.push({id:"chromo",k:"c",t:"Chromoblastomycosis and the Medlar body",mm:"Chromoblastomycosis",leg:[],
notes:()=>`<h3>The disease</h3><ul>
 <li><b>chromoblastomycosis ซึ่งเรียกอีกชื่อว่า chromomycosis เป็น infection fungus เรื้อรังที่กระทบ skin และ tissue ใต้ skin</b> ${S.mu}</li>
 <li>ลักษณะ: <b>มี nodule หรือ plaque ที่เป็นตุ่มหูดและโตช้า</b> ${S.mu}</li>
 <li>และเหตุที่พบในเขตร้อน: <b>สภาพอุ่นและชื้นร่วมกับการไม่มีรองเท้าและเสื้อผ้าป้องกัน ทำให้คนเสี่ยงต่อการถูกนำ organism เข้าโดยตรงจาก soil หรือสารอินทรีย์ที่ติด organism</b> ${S.mu}</li>
 <li>agent: <b>fungus ที่มี pigment คือ dematiaceous ในสกุล Fonsecaea, Exophiala, Cladosporium, Cladophialophora, Rhinocladiella และ Phialophora</b> ${S.mu}</li>
 <li>ชื่อที่ต้องจำ: <b>Cladophialophora carrionii, Fonsecaea pedrosoi และ Phialophora verrucosa</b> ${S.mu}</li></ul>
 <h3>Diverse in culture, uniform in tissue</h3><ul>
 <li><b>fungus ที่ก่อ chromoblastomycosis ทั้งหมดเป็น mold ที่มี pigment ตามธรรมชาติ แต่รูปร่างหลากหลาย และส่วนใหญ่สร้างได้หลายรูปเมื่อเลี้ยงใน medium</b> ${S.mu}</li>
 <li>ตัวอย่าง: <b>Exophiala อาจโตเป็น mold และสร้าง cell ที่มี conidia เรียกว่า annelid และโตเป็นรูปคล้าย yeast ที่อาจพบใน colony ที่เพิ่งแยกได้</b> ${S.mu}</li>
 <li>แต่ใน tissue: <b>fungus ที่ก่อ chromoblastomycosis ทั้งหมดสร้าง muriform cell ซึ่งเรียกอีกชื่อว่า sclerotic body หรือ Medlar body ที่เป็นสีน้ำตาลเกาลัดเพราะ melanin ในผนัง cell</b> ${S.mu}</li>
 <li>ขนาดและรูป: <b>ใหญ่คือ 6 ถึง 12 μm ทรงกลม ผนังหนา สีน้ำตาล และมี septum ตามระนาบหนึ่งหรือสองระนาบ</b> ${S.mu}</li>
 <li>วิธีแบ่งตัว: <b>muriform cell แบ่งด้วยการสร้าง septum ภายใน จึงเห็นเป็น cell ที่มีเส้นตั้งและเส้นนอนในระนาบเดียวกันหรือต่างระนาบ</b> ${S.mu}</li>
 <li>และตำแหน่งใน tissue: <b>นอกจาก muriform cell อาจมี hyphae ที่มี pigment ด้วย · cell ของ fungus อาจอยู่อิสระใน tissue แต่มักอยู่ใน macrophage หรือ giant cell</b> ${S.mu}</li>
 <li>พ drug ธิสภาพของ host: <b>ปฏิกิริ drug แบบผสมคือมีทั้ง suppurative และ granuloma ร่วมกับ pseudoepitheliomatous hyperplasia</b> ${S.mu}</li>
 <li>การวินิจฉัย: <b>ลักษณะทางคลินิก, การพบ muriform cell สีน้ำตาลเกาลัดทาง histopathology และการแยก organismagent ตัวหนึ่งด้วย culture</b> ${S.mu}</li>
 <li>และ what แยกจาก phaeohyphomycosis: <b>subcutaneous phaeohyphomycosis เกิดจาก fungus ที่มี pigment เช่นกัน แต่อยู่ใน tissue ในรูป hyphae ที่ไม่สม่ำเสมอ ไม่ใช่ sclerotic muriform cell</b> ${S.mu}</li></ul>`});

SEC.push({id:"mycetoma",k:"c",t:"Eumycotic mycetoma",mm:"Mycetoma",leg:[],
notes:()=>`<h3>The grain in the sinus tract</h3><ul>
 <li>ข้อแรกที่ต้องแยก: <b>eumycotic mycetoma เกิดจาก fungus จริงหลายชนิด ต่างจาก actinomycotic mycetoma ซึ่งเกิดจาก bacteria</b> ${S.mu}</li>
 <li>สกุลที่ก่อโรค: <b>Phaeoacremonium, Curvularia, Fusarium, Madurella, Mediacopsis, Nigrograna, Trematosphaeria, Exophiala, Falciformispora และ Scedosporium</b> ${S.mu}</li>
 <li>ลักษณะโรค: <b>กระบวน infection เรื้อรังแบบ granuloma ที่อยู่เฉพาะที่ ซึ่งกระทบ tissue ของ skin และใต้ skin</b> ${S.mu}</li>
 <li>การดำเนินโรค: <b>nodule ใต้ skin ที่ไม่เจ็บ ซึ่งโตขึ้นช้าแต่ต่อเนื่อง</b> ${S.mu}</li>
 <li>และความเสียหายที่ตามมา: <b>การแพร่เฉพาะที่อาจทะลุระนาบของ tissue และทำลาย muscle, fascia และ bone</b> ${S.mu}</li>
 <li>แต่<b>การแพร่ทางเลือดหรือทาง lymphatic พบน้อย</b> ${S.mu}</li>
 <li>ระบาดวิท drug: <b>พบในเขตร้อนที่ฝนน้อยเป็นหลัก และพบบ่อยที่สุดในแอฟริกาและอินเดีย</b> ${S.mu}</li>
 <li>การเข้าของ organism: <b>การถูกทิ่มเข้าส่วนของร่างกายที่เปิด โดย foot และ hand พบบ่อยที่สุด ส่วน back, shoulder และผนัง chest ก็เป็นได้</b> ${S.mu}</li>
 <li>และ<b>ผู้ชายเป็นบ่อยกว่าผู้หญิง · agent ต่างกันไปในแต่ละประเทศ · และ mycetoma ไม่ติดต่อ</b> ${S.mu}</li>
 <li>การวินิจฉัย: <b>การแสดง grain หรือ granule ที่เห็นได้ด้วยตาเปล่าใน sinus tract ที่ระบายออก ซึ่งอาจเห็นใน tissue biopsy ด้วย · การตรวจ granule ด้วยกล้องจุลทรรศน์ · และ culture ซึ่งมักจำเป็นต่อการระบุ organism</b> ${S.mu}</li>
 <li>treatment: <b>มักไม่สำเร็จ และตอบสนองต่อ drug ต้าน fungus ส่วนใหญ่ไม่ดี</b> ${S.mu}</li>
 <li>และ<b>drug จำ culture อาจชะลอการลุกลามคือ terbinafine, voriconazole และ posaconazole · การตัดออกเฉพาะที่มักไม่ได้ผล และการตัดอวัยวะเป็น treatment เดียวที่ขาด</b> ${S.mu}</li></ul>`});

SEC.push({id:"entomo",k:"c",t:"Subcutaneous entomophthoromycosis",mm:"Entomophthorales",leg:[],
draw:()=>tbl(["","Basidiobolus ranarum","Conidiobolus coronatus"],[
 ["Presentation","ก้อนรูปจานที่ยืดหยุ่นและเคลื่อนได้ อยู่ที่ shoulder, pelvis, hip และ thigh · อาจใหญ่มากและเป็นแผล","จำกัดอยู่ที่บริเวณ rhinofacial · ความผิดรูปของ face อาจมากอย่างชัดเจน"],
 ["How it is acquired","หลังการถูกทิ่มของ fungus เข้า tissue ใต้ skin ที่ thigh, buttock และลำตัว","หลังการสูด spore ของ fungus แล้วรุกล้ำ tissue ของ nasal cavity, paranasal sinus และเนื้อเยื่ออ่อนของ face"],
 ["Who","เกิดใน children เป็นหลัก · อัตราชายต่อหญิง 3 ต่อ 1","พบในผู้ใหญ่วัยหนุ่มสาวเป็นหลัก · อัตราชายต่อหญิง 10 ต่อ 1"]]),
notes:()=>`<h3>A chronic form of mucormycosis</h3><ul>
 <li><b>subcutaneous entomophthoromycosis เกิดจาก Mucormycetes ในอันดับ Entomophthorales คือ Conidiobolus coronatus และ Basidiobolus ranarum</b> ${S.mu}</li>
 <li>และนิ drug ม: <b>มันเป็น mucormycosis รูปเรื้อรังที่อยู่ใต้ skin</b> ${S.mu}</li>
 <li>การเกิด: <b>เกิดประปรายจากการถูกฝังใต้ skin หรือการสูด fungus ที่อยู่ในซากพืช</b> ${S.mu}</li>
 <li>ข้อที่ต่างจาก mucormycosis แบบเฉียบพลันอย่างชัดเจน: <b>มันไม่รุกล้ำหลอดเลือด และการแพร่หรือการกระทบโครงสร้างลึกพบน้อย</b> ${S.mu}</li>
 <li>การกระจาย: <b>ทั้งสองแบบพบบ่อยที่สุดในแอฟริกาและอินเดีย</b> ${S.mu}</li>
 <li>แหล่ง organism: <b>fungus ทั้งสองเป็น saprophyte ที่อยู่ในซากใบไม้และซากพืช</b> ${S.mu}</li>
 <li>และ<b>ทั้งสองเป็นโรคที่พบน้อยและไม่มีปัจจัยเสี่ยงที่ทราบ</b> ${S.mu}</li>
 <li>การวินิจฉัย: <b>การวินิจฉัยทางคลินิกมักชัดจากลักษณะที่เห็นด้วยตาเปล่า แต่ทั้งสองแบบต้อง biopsy เพื่อการวินิจฉัยที่แน่นอน</b> ${S.mu}</li>
 <li>treatment: <b>ทั้งสองแบบ treat ได้ด้วย itraconazole และอาจใช้ potassium iodide กินในรูปสารละลายอิ่มตัว</b> ${S.mu}</li>
 <li>และ<b>การผ่าตัดสร้าง face ใหม่อาจจำเป็นในกรณี infection Conidiobolus coronatus</b> ${S.mu}</li></ul>`});

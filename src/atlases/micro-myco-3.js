//@include _micro-helpers.js
Object.assign(S,{mu:'<b class="sbb murray">Mu</b>'});
Object.assign(GN,{a:"The group",b:"Blastomycosis",c:"Coccidioidomycosis",d:"Histoplasmosis",e:"Paracoccidioidomycosis and talaromycosis"});

/* ===================================================================
 Systemic mycoses caused by dimorphic fungi — Murray ch 64.
 =================================================================== */

SEC.push({id:"dimorph-group",k:"a",t:"Mold in the soil, yeast in the host",mm:"Endemic mycoses",leg:[],
draw:()=>tbl(["Mycosis","Organism","Endemic area"],[
 ["Blastomycosis","Blastomyces dermatitidis, Blastomyces gilchristii และ species อื่น","รัฐทางตะวันออกเฉียงใต้และตอนกลางใต้ของสหรัฐ โดยเฉพาะที่ติดลุ่มน้ำ Ohio และ Mississippi · รัฐ Midwest และจังหวัดของแคนาดาที่ติด Great Lakes · พื้นที่ใน New York และแคนาดาตามแม่น้ำ St. Lawrence"],
 ["Coccidioidomycosis","Coccidioides immitis และ Coccidioides posadasii","ทะเลทรายตะวันตกเฉียงใต้ของสหรัฐ เม็กซิโกตอนเหนือ และบางพื้นที่ในอเมริกากลางกับอเมริกาใต้ · Coccidioides immitis อยู่เฉพาะในแคลิฟอร์เนีย"],
 ["Histoplasmosis","Histoplasma capsulatum var. capsulatum และ var. duboisii","var. capsulatum อยู่ที่ลุ่มน้ำ Ohio และ Mississippi และพบทั่วเม็กซิโก อเมริกากลางกับอเมริกาใต้ · var. duboisii จำกัดอยู่ในแอฟริกาเขตร้อน"],
 ["Paracoccidioidomycosis","Paracoccidioides brasiliensis และ Paracoccidioides lutzii","ทั่วละตินอเมริกา ในพื้นที่ที่ชื้นมาก พืชอุดมสมบูรณ์ อุณหภูมิปานกลางและ soil เป็นกรด"],
 ["Talaromycosis","Talaromyces marneffei ซึ่งเดิมคือ Penicillium marneffei","เอเชียตะวันออกเฉียงใต้"],
 ["Emergomycosis","Emergomyces หลาย species","ยุโรป อินเดีย จีนและแอฟริกาใต้"]]),
notes:()=>`<h3>What defines the group</h3><ul>
 <li><b>dimorphic fungal pathogen คือสิ่งมีชีวิตที่อยู่ในรูป mold ในธรรมชาติหรือในห้องปฏิบัติการที่ 25 °C ถึง 30 °C และอยู่ในรูป yeast หรือ spherule ใน tissue หรือเมื่อเลี้ยงในอาหารที่เสริมคุณค่าที่ 37 °C</b> ${S.mu}</li>
 <li>และเหตุที่มันถูกนับเป็น primary pathogen: <b>ส่วนใหญ่ของกลุ่มนี้ถือเป็น primary systemic pathogen เพราะมันก่อ infection ได้ทั้งใน host ปกติและ host ที่ immunocompromised และเพราะมันมีแนวโน้มลงอวัยวะลึกหลัง spread จาก lung ที่สูดมันเข้าไป</b> ${S.mu}</li>
 <li>ชื่ออีกชื่อของกลุ่ม: <b>มันเรียกว่า endemic pathogen เพราะที่อยู่ตามธรรมชาติของมันจำกัดอยู่ในภูมิภาคจำ culture และ infection เกิดจากการสูด spore จากสิ่งแวดล้อมและตำแหน่งทางภูมิศาสตร์นั้น</b> ${S.mu}</li>
 <li>ตัวที่กลายเป็น opportunist สำคัญ: <b>Histoplasma capsulatum, Coccidioides, Emergomyces และ Talaromyces marneffei กลายเป็น opportunistic pathogen สำคัญในผู้ที่มี acquired immunodeficiency syndrome และในภาวะกด immunity รูปอื่น</b> ${S.mu}</li>
 <li>และกับดักทางคลินิกที่สำคัญที่สุด: <b>การรู้จัก endemic mycosis อาจซับซ้อนขึ้นเพราะมันอาจปรากฏหลัง patient ออกจากพื้นที่ประจำถิ่นไปแล้ว · infection อาจสงบอยู่ แล้วกลับมาทำงานเมื่อ patient ถูกกด immunity และอาศัยอยู่ในพื้นที่ที่ fungus นั้นไม่ใช่ disease ประจำถิ่น</b> ${S.mu}</li>
 <li>สองตัวที่พิเศษ: <b>Adiaspiromyces crescens และ Blastomyces parvus ซึ่งเดิมอยู่ในสกุล Emmonsia อยู่ในรูป mold ที่เป็นเส้นใยในธรรมชาติที่ 25 °C และอยู่ในรูป adiaspore ที่ไม่เพิ่มจำนวนใน lung ของสัตว์และคน</b> ${S.mu}</li></ul>`});

SEC.push({id:"blasto",k:"b",t:"Blastomycosis",mm:"Blastomyces",leg:[],
notes:()=>`<h3>The organism</h3><ul>
 <li><b>เป็น thermally dimorphic fungus — ใน tissue และใน culture ที่ 37 °C เป็น cell yeast ขนาดใหญ่ที่ bud และไม่มี capsule ส่วนที่ 25 °C ได้ colony ที่เป็น mold</b> ${S.mu}</li>
 <li>สิ่งที่ต้องเห็นเพื่อ diagnose: <b>yeast ผนังหนาที่ bud แบบฐานกว้าง ขนาด 8 ถึง 15 μm</b> ${S.mu}</li>
 <li>ที่อยู่: <b>สารอินทรีย์ที่กำลังเน่า</b> และ<b>การระบาดสัมพันธ์กับการสัมผัส soil จากงานหรือจากการพักผ่อน</b> ${S.mu}</li>
 <li>ทางเข้า: <b>การสูด conidia</b> ${S.mu}</li></ul>
 <h3>The illness</h3><ul>
 <li><b>ความรุนแรงของ symptom และการดำเนิน disease ขึ้นกับปริมาณที่สัมผัสและสถานะ immunity ของผู้สัมผัส และผู้ติด organism ส่วนใหญ่ไม่มี symptom</b> ${S.mu}</li>
 <li>จากการศึกษาการระบาด: <b>ดูเหมือนว่า disease ที่มี symptom เกิดในผู้ติด organism น้อยกว่าครึ่ง</b> ${S.mu}</li>
 <li>สองรูปใหญ่: <b>disease ของ lung หรือ disease ที่ spread นอก lung</b> ${S.mu}</li>
 <li>ตำแหน่งที่ spread ไป: <b>ในผู้ที่ spread นอก lung สองในสามมี skin และ bone ถูกกระทบ · ตำแหน่งอื่นที่ spread ทางเลือดคือ prostate, liver, spleen, kidney และ central nervous system</b> ${S.mu}</li>
 <li>ภาพของ lung: <b>อาจไม่มี symptom หรือมาด้วย disease คล้าย influenza อย่างอ่อน · ที่รุนแรงกว่าคล้าย bacterial pneumonia ที่เริ่มเฉียบพลัน มี fever สูง, lobar infiltrate และ cough · อาจลุกลามเป็น adult respiratory distress syndrome แบบรุนแรง</b> ${S.mu}</li>
 <li>และรูปกึ่งเฉียบพลันหรือเรื้อรัง: <b>อาจคล้าย tuberculosis หรือ lung cancer โดยภาพรังสีเป็นก้อนใน lung หรือ fibronodular infiltrate</b> ${S.mu}</li>
 <li>รูปคลาสสิก: <b>การกระทบ skin แบบเรื้อรัง ซึ่งเกือบทุกครั้งเป็นผลจาก spread ทางเลือดจาก lung โดยส่วนใหญ่ไม่มี lesion ที่ lung ที่เห็นได้หรือ symptom ทั้งระบบ</b> ${S.mu}</li>
 <li>ลักษณะ lesion: <b>เป็นตุ่มนูน ตุ่มหนอง หรือเป็นแผลและก้อนที่ค่อยเป็นค่อยไป มี surface เป็นสะเก็ดและขอบนูนคดเคี้ยว · มักไม่เจ็บและอยู่ที่บริเวณที่เปิดออก เช่น face, scalp, neck และ hand</b> ${S.mu}</li>
 <li>และกับดัก: <b>มันอาจถูกเข้าใจผิดว่าเป็น squamous cell carcinoma</b> ${S.mu}</li>
 <li>ถ้าไม่ treat: <b>cutaneous blastomycosis ดำเนินแบบเรื้อรัง มีช่วงสงบสลับกำเริบ และ lesion ค่อย ๆ ใหญ่ขึ้น</b> ${S.mu}</li>
 <li>ในผู้ที่ immunity บกพร่อง: <b>blastomycosis พบไม่บ่อยในผู้ที่มี acquired immunodeficiency syndrome แต่เมื่อเกิดขึ้น มันมักเฉียบพลัน ลง central nervous system และพ drug กรณ์ disease แย่กว่ามาก</b> ${S.mu}</li></ul>
 <h3>The adiaspore</h3><ul>
 <li><b>disease ของ lung ที่พบน้อยมากซึ่งเกิดจาก Blastomyces parvus ตามหลังการสูด conidia ที่ลอยในอากาศจากระยะ mycelium ใน soil</b> ${S.mu}</li>
 <li>สิ่งที่เกิดขึ้นใน lung: <b>conidia ข drug ยใหญ่ขึ้นอย่างมาก จาก 2 ถึง 4 μm เป็น 40 ถึง 500 μm · cell ที่บวมเหล่านี้เรียกว่า adiaspore และมันไม่เพิ่มจำนวนหรือ spread กระจายใน vivo</b> ${S.mu}</li>
 <li>สิ่งที่ host ทำกับมัน: <b>adiaspore กระตุ้นปฏิกิริ drug ต่อสิ่งแปลกปลอม จึงเกิด disease ของ lung แบบ granuloma</b> ${S.mu}</li>
 <li>และ diagnosis แยก: <b>adiaspore ต้องแยกจาก spherule ของ Coccidioides immitis — adiaspore ไม่บรรจุ endospore และมักใหญ่กว่า spherule เปล่าของ Coccidioides มาก</b> ${S.mu}</li>
 <li>ตัวกำหนดความรุนแรง: <b>การสูด conidia จำนวนน้อยมักไม่มีผลทางคลินิกเพราะ adiaspore ไม่เพิ่มจำนวน แต่ความรุนแรงขึ้นกับขนาดของ organism ที่ได้รับและการตอบสนองของ host</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li><b>diagnosis อาศัยการตรวจพบ fungus ด้วยกล้องจุลทรรศน์ใน tissue หรือ specimen อื่น และยืนยันด้วย culture</b> ${S.mu}</li>
 <li>specimen ที่มีประโยชน์ที่สุดสำหรับ pulmonary blastomycosis: <b>sputum, bronchoalveolar lavage หรือ lung biopsy</b> ${S.mu}</li>
 <li>และ<b>เมื่อพบ yeast ที่ bud แบบฐานกว้างตามแบบฉบับ ก็ diagnose ได้แน่นอน</b> ${S.mu}</li>
 <li>culture: <b>รูป mycelium เลี้ยงได้ง่ายที่ 25 °C ถึง 30 °C แต่โตช้า มักต้องใช้ 4 สัปดาห์ขึ้นไป</b> ${S.mu}</li>
 <li>และข้อสำคัญ: <b>รูป mycelium ไม่ใช่สิ่งที่ diagnose ได้ ต้องยืนยันด้วยการเปลี่ยนเป็นรูป yeast ที่ 37 °C, ด้วย exoantigen testing หรือด้วย nucleic acid probe hybridization</b> ${S.mu}</li>
 <li>ความปลอดภัย: <b>ต้องจัดการ culture ในตู้ biosafety ที่เหมาะสม เพราะ conidia ก่อ infection ได้</b> ${S.mu}</li>
 <li>serology: <b>การตรวจ antibody ไม่ไวและไม่จำ culture จึงมีประโยชน์น้อยใน diagnosis · การตรวจ antigen ใน serum กับปัสสาวะมีขาย แต่ไขว้กับ endemic mycosis อื่นมาก</b> ${S.mu}</li>
 <li>และ<b>real-time PCR มีคุณค่าเมื่อทำกับเลือด tissue หรือ specimen ทางเ soil หายใจ</b> ${S.mu}</li>
 <li>ใครต้อง treat: <b>pulmonary blastomycosis ในผู้ที่ immunocompromised และผู้ที่ disease ของ lung ลุกลามต้อง treat และผู้ที่มีหลักฐาน spread ทางเลือดทุกรายต้องได้ drug ต้าน fungus</b> ${S.mu}</li>
 <li>drug: <b>amphotericin B สูตร lipid เป็น drug ที่เลือกสำหรับ disease ที่คุกคามชีวิตหรือลง meninges · disease อ่อนถึงปานกลางใช้ itraconazole โดยมี fluconazole, posaconazole หรือ voriconazole เป็นทางเลือก</b> ${S.mu}</li>
 <li>และอัตราสำเร็จ: <b>70% ถึง 95% ขึ้นกับความรุนแรงและสถานะของ host ส่วนการรอดชีวิตใน patient acquired immunodeficiency syndrome อยู่ราวครึ่งหนึ่งของตัวเลขนั้น</b> ${S.mu}</li></ul>`});

SEC.push({id:"cocci",k:"c",t:"Coccidioidomycosis, the great imitator",mm:"Coccidioides",leg:[],
notes:()=>`<h3>Two species, one disease</h3><ul>
 <li><b>coccidioidomycosis เกิดจาก species ที่แยกจากกันไม่ได้สองตัวคือ Coccidioides immitis และ Coccidioides posadasii</b> ${S.mu}</li>
 <li>ความต่างเดียวที่สำคัญ: <b>ทั้งสองต่างกันที่การกระจายทางภูมิศาสตร์และ genotype — Coccidioides immitis อยู่เฉพาะในแคลิฟอร์เนีย ส่วน Coccidioides posadasii เป็นเหตุของ infection ส่วนใหญ่นอกแคลิฟอร์เนีย · นอกจากนั้นดูจะไม่ต่างกันใน phenotype หรือความสามารถก่อ disease</b> ${S.mu}</li>
 <li>ชื่อเล่นที่บอกธรรมชาติของ disease: <b>เหมือน syphilis และ tuberculosis coccidioidomycosis ก่อ lesion ได้หลากหลายมาก จึงถูกเรียกว่า great imitator</b> ${S.mu}</li>
 <li>ชื่อพ้อง: <b>coccidioidal granuloma และ San Joaquin Valley fever</b> ${S.mu}</li></ul>
 <h3>Morphology</h3><ul>
 <li><b>มันอยู่ในรูป mold ในธรรมชาติและเมื่อเลี้ยงที่ 25 °C และอยู่ในรูป spherule ที่สร้าง endospore ใน tissue และในเงื่อนไขจำ culture มากใน vitro</b> ${S.mu}</li>
 <li>ใน colony: <b>การเจริญเริ่มต้นเป็นสีขาวถึงเทา ชื้นและเรียบ ภายใน 3 ถึง 4 วัน แล้วสร้าง aerial mycelium มากอย่างรวดเร็ว และ colony ข drug ยเป็นวงคล้ายดอกไม้บาน · colony ที่โตเต็มที่มักเป็นสีน้ำตาลอ่อนถึงน้ำตาลหรือม่วงอ่อน</b> ${S.mu}</li>
 <li>ใต้กล้อง: <b>hyphae ที่เจริญสร้าง fertile hyphae ซึ่งสร้าง hyaline arthroconidia ที่สลับกันโดยคั่นด้วย disjunctor cell</b> ${S.mu}</li>
 <li>และรูปที่ต้องจำ: <b>เมื่อถูกปล่อยออกมา conidia ที่ก่อ infection มีรูปคล้ายถังและมีขอบเป็นวงที่ปลายทั้งสอง</b> ${S.mu}</li>
 <li>เมื่อ culture อายุมากขึ้น: <b>vegetative hyphae ก็แตกเป็น arthroconidia ด้วย</b> ${S.mu}</li>
 <li>สิ่งที่เห็นใน tissue: <b>spherule ขนาด 20 ถึง 60 μm ที่บรรจุ endospore</b> ${S.mu}</li></ul>
 <h3>The illness</h3><ul>
 <li><b>Coccidioides immitis น่าจะเป็น pathogen ที่รุนแรงที่สุดในบรรดา fungus ที่ก่อ disease ในคนทั้งหมด</b> ${S.mu}</li>
 <li>และ<b>การสูด arthroconidia เพียงไม่กี่อันก็ก่อ primary coccidioidomycosis ได้</b> ${S.mu}</li>
 <li>ภาพของ disease แรก: <b>อาจเป็น disease ของ lung ที่ไม่มี symptom ซึ่งพบราว 60% ของ patient หรือ disease คล้าย influenza ที่หายเองซึ่งมี fever, cough, chest pain และน้ำหนักลด</b> ${S.mu}</li>
 <li>ปฏิกิริ drug ภูมิแพ้: <b>patient primary coccidioidomycosis ราว 10% มีปฏิกิริ drug ภูมิแพ้หลายแบบที่ตามมาจาก immune complex รวมถึงผื่น maculopapular ที่แดง, erythema multiforme และ erythema nodosum</b> ${S.mu}</li>
 <li>การหาย: <b>disease แรกมักหายโดยไม่ต้อง treat และให้ immunity ที่แข็งแรงและจำ culture ต่อ infection ซ้ำ ซึ่งตรวจได้ด้วย coccidioidin skin test</b> ${S.mu}</li>
 <li>ตัวเลขที่น่าจำในพื้นที่ประจำถิ่น: <b>primary coccidioidal pneumonia อาจเป็นเหตุของ community-acquired pneumonia ถึง 17% ถึง 29%</b> ${S.mu}</li>
 <li>การลุกลาม: <b>ในผู้ที่มี symptom นาน 6 สัปดาห์ขึ้นไป disease ลุกลามเป็น secondary coccidioidomycosis ซึ่งอาจมีก้อน โพรง หรือ disease ของ lung ที่ลุกลาม คิดเป็น 25% ถึง 30% ของ patient</b> ${S.mu}</li>
 <li>และ<b>spread ไประบบเดียวหรือหลายระบบตามมาในราว 1% ของกลุ่มนั้น · ตำแหน่งนอก lung คือ skin, เนื้อเยื่ออ่อน, bone, joint และที่อื่น</b> ${S.mu}</li>
 <li>กลุ่มเสี่ยง: <b>ผู้ที่อายุ 65 ปีขึ้นไปและผู้ติด organism HIV ได้รับผลกระทบมากเกินสัดส่วน</b> ${S.mu}</li>
 <li>และความเสี่ยงต่อ spread กระจายสูงสุดใน: <b>บางกลุ่มชาติพันธุ์คือ Filipino, African American, Native American และ Hispanic · ผู้ชายในอัตรา 9 ต่อ 1 · หญิงตั้งครรภ์ไตรมาสที่สาม · ผู้ที่บกพร่อง immunity ระดับ cell และผู้ที่อายุน้อยมากหรือมากมาก</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li><b>การพบ spherule ที่สร้าง endospore ใน sputum, exudate หรือ tissue เพียงพอต่อ diagnosis</b> ${S.mu}</li>
 <li>ความเสี่ยงของห้องปฏิบัติการ: <b>culture ที่ 25 °C ใช้เวลาหลายวันและเป็นอันตรายต่อเจ้าหน้าที่ · งานกับ mold ทุกอย่างต้องทำในตู้ biosafety ที่เหมาะสม</b> ${S.mu}</li>
 <li>serology: <b>การตรวจ antigen และ antibody มีประโยชน์ทั้งในการคัดกรองเริ่มต้น การยืนยัน และการประเมินพ drug กรณ์ disease</b> ${S.mu}</li>
 <li>ใครไม่ต้อง treat: <b>ผู้ที่มี infection แรกส่วนใหญ่ไม่ต้องการ treatment</b> ${S.mu}</li>
 <li>ผู้ที่มีปัจจัยเสี่ยงร่วมหรือ symptom รุนแรง: <b>amphotericin B สูตร lipid แล้วตามด้วย azole กินเป็น treatment ต่อเนื่อง</b> ${S.mu}</li>
 <li>และตามรูปของ disease: <b>chronic cavitary pulmonary disease ใช้ azole อย่างน้อย 1 ปี · spread นอก lung ที่ไม่ลง meninges ใช้ azole กิน · meningeal coccidioidomycosis ใช้ fluconazole โดยมี itraconazole, posaconazole หรือ voriconazole เป็นทางเลือกรอง</b> ${S.mu}</li></ul>`});

SEC.push({id:"histo",k:"d",t:"Histoplasmosis",mm:"Histoplasma",leg:[],
notes:()=>`<h3>Two varieties</h3><ul>
 <li><b>histoplasmosis เกิดจาก Histoplasma capsulatum สองพันธุ์</b> ${S.mu}</li>
 <li><b>var. capsulatum ก่อ infection ที่ lung และ infection ที่ spread กระจาย</b> ส่วน<b>var. duboisii ก่อ lesion ที่ skin และ bone เป็นหลัก</b> ${S.mu}</li>
 <li>ทางเข้า: <b>การสูด microconidia ที่ก่อ infection</b> ${S.mu}</li>
 <li>dimorphism: <b>เป็น mold ที่ใสในธรรมชาติและใน culture ที่ 25 °C และเป็น yeast ที่ bud ใน tissue ซึ่งอยู่ใน cell และใน culture ที่ 37 °C</b> ${S.mu}</li>
 <li>สิ่งที่เห็นใน culture ที่ 25 °C: <b>mold ที่มี tuberculate macroconidia ขนาด 8 ถึง 15 μm และ microconidia รูปไข่เล็ก ๆ ขนาด 2 ถึง 4 μm</b> ${S.mu}</li>
 <li>และใน tissue: <b>yeast ที่ bud ขนาดเล็กคือ 2 ถึง 4 μm ซึ่งอยู่ใน cell</b> ${S.mu}</li></ul>
 <h3>Where it lives</h3><ul>
 <li><b>พบใน soil ที่มี nitrogen สูง เช่นพื้นที่ที่ปนเปื้อนมูลนกหรือมูลค้างคาว</b> ${S.mu}</li>
 <li>และการระบาดสัมพันธ์กับ: <b>การสัมผัสที่เกาะของนก, ถ้ำ และอาคารที่ทรุดโทรมหรือโครงการปรับปรุงเมืองที่มีการขุดและรื้อถอน</b> ${S.mu}</li>
 <li>ใครเป็นมากที่สุด: <b>ผู้ที่ immunocompromised และเด็กมีแนวโน้มเกิด disease ที่มี symptom มากที่สุด</b> ${S.mu}</li>
 <li>และ<b>การกลับมาทำงานของ disease และ spread กระจายพบบ่อยในผู้ที่ถูกกด immunity โดยเฉพาะผู้ที่มี acquired immunodeficiency syndrome</b> ${S.mu}</li></ul>
 <h3>What happens after inhalation</h3><ul>
 <li><b>microconidia งอกเป็น yeast ภายใน lung แล้วอาจอยู่เฉพาะที่หรือ spread ทางเลือดหรือทาง lymphatic</b> ${S.mu}</li>
 <li>และสิ่งที่เป็นหัวใจของพ drug ธิกำเนิด: <b>microconidia ถูก macrophage ของ lung และ neutrophil กลืนอย่างรวดเร็ว และคิดว่าการเปลี่ยนเป็นรูป yeast ที่เป็น parasite เกิดขึ้นภายใน cell</b> ${S.mu}</li>
 <li>สัดส่วนที่ไม่มี symptom: <b>infection ที่ไม่มี symptom เกิดใน 90% ของผู้ที่สัมผัส organism ปริมาณน้อย</b> ${S.mu}</li>
 <li>แต่<b>เมื่อสัมผัส organism ปริมาณมาก คนส่วนใหญ่จะมี symptom บ้าง</b> ${S.mu}</li>
 <li>รูปเฉียบพลันที่หายเอง: <b>disease คล้าย influenza ที่มี fever, หนาวสั่น, headache, cough, myalgia และ chest pain · ภาพรังสีอาจเห็นต่อมโตที่ hilum หรือ mediastinum และ infiltrate เป็นหย่อม</b> ${S.mu}</li>
 <li>และ<b>infection เฉียบพลันส่วนใหญ่หายด้วยการดูแลประคับประคองและไม่ต้องการ drug ต้าน fungus</b> ${S.mu}</li>
 <li>ภาวะแทรกซ้อนที่พบน้อย: <b>หลังสัมผัส organism ปริมาณมากอาจเกิด acute respiratory distress syndrome</b> ${S.mu}</li>
 <li>และในราว 10% ของ patient: <b>ผลตามหลังที่มี inflammation เช่นต่อมโตที่คงอยู่ร่วมกับการอุดกั้นของ bronchus, arthritis, arthralgia หรือ pericarditis</b> ${S.mu}</li>
 <li>ภาวะแทรกซ้อนที่พบน้อยอีกอย่าง: <b>mediastinal fibrosis ซึ่งการตอบสนองของ host ที่คงอยู่ทำให้เกิด fibrosis มหาศาลและรัดโครงสร้างใน mediastinum รวมถึงหัวใจและหลอดเลือดใหญ่</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li><b>ใช้การส่องกล้องจุลทรรศน์โดยตรง, culture, serology ทั้ง antigen และ antibody, β-d-glucan และ PCR</b> ${S.mu}</li>
 <li>ที่ไหนพบรูป yeast ได้: <b>sputum, bronchoalveolar lavage, ฟิล์มเลือด, bone marrow และ tissue ที่ย้อมด้วย Giemsa, Gomori methenamine silver หรือ periodic acid-Schiff</b> ${S.mu}</li>
 <li>และ<b>culture ต้องจัดการในตู้ biosafety</b> ${S.mu}</li>
 <li>ความไวของการตรวจ antigen: <b>การตรวจ antigen ใน serum, cerebrospinal fluid และปัสสาวะไวถึง 92% ใน disease ที่ spread กระจาย</b> ${S.mu}</li>
 <li>treatment: <b>infection เฉียบพลันรุนแรง, chronic pulmonary histoplasmosis และ infection ที่ spread กระจาย ล้วนใช้ amphotericin B สูตร lipid แล้วตามด้วย itraconazole กิน</b> ${S.mu}</li></ul>`});

SEC.push({id:"paracocci",k:"e",t:"Paracoccidioidomycosis and talaromycosis",mm:"Paracoccidioides · Talaromyces",leg:[],
draw:()=>tbl(["","Paracoccidioidomycosis","Talaromycosis marneffei"],[
 ["Organism","Paracoccidioides brasiliensis และ Paracoccidioides lutzii","Talaromyces marneffei ซึ่งเดิมชื่อ Penicillium marneffei"],
 ["Mold at 25 °C","mold ที่โตช้า มี microconidia กลมขนาด 2 ถึง 3 μm และ intercalary chlamydospore","mold ที่มีเม็ดสีแดงซึ่ง spread ลงอาหาร และ conidiophore ที่จบด้วย penicillus ชัดเจน"],
 ["Yeast at 37 °C","yeast ขนาดใหญ่คือ 15 ถึง 30 μm ที่มี bud หลายอันพร้อมกัน จึงได้รูปที่เรียกว่า pilot wheel","yeast ที่มีรูปหลากหลายและยืด drug ว ขนาด 1 ถึง 8 μm ที่มี septum ขวางและแบ่งตัวด้วย fission ไม่ใช่ bud"],
 ["Specimens","sputum, bronchoalveolar lavage, tissue","blood, bone marrow, tissue, cerebrospinal fluid"],
 ["Treatment","itraconazole เป็น treatment ที่เลือกสำหรับ disease ส่วนใหญ่ · รูปรุนแรงหรือดื้อใช้ amphotericin B สูตร lipid แล้วตามด้วย itraconazole หรือ sulfonamide","amphotericin B 2 สัปดาห์แล้วตามด้วย itraconazole อีก 10 สัปดาห์ · fluconazole ล้มเหลวบ่อยจึงไม่แนะนำ"]]),
notes:()=>`<h3>Paracoccidioidomycosis</h3><ul>
 <li>ชื่อเก่า: <b>South American blastomycosis</b> ${S.mu}</li>
 <li>ทางเข้า: <b>การสูด หรืออาจเป็นการถูกทิ่มด้วย conidia หรือชิ้นส่วน hyphae</b> ${S.mu}</li>
 <li>สิ่งที่ยังไม่ทราบ: <b>ที่อยู่ทางนิเวศของมันยังไม่ถูกกำหนดชัด</b> ${S.mu}</li>
 <li>ใครเป็น: <b>disease ที่ชัดเจนพบไม่บ่อยในเด็กและวัยรุ่น · ในผู้ใหญ่พบมากกว่าในผู้ชายอายุ 30 ถึง 50 ปี</b> ${S.mu}</li>
 <li>และ<b>patient ที่มี disease ชัดเจนส่วนใหญ่อาศัยในชนบทและสัมผัส soil อย่างใกล้ชิด · ไม่มีรายงานการระบาดหรือ spread จากคนสู่คน</b> ${S.mu}</li>
 <li>การดำเนิน disease: <b>อาจไม่มี symptom ทางคลินิกหรือลุกลาม โดยมีรูปของ lung ทั้งเฉียบพลันและเรื้อรัง และรูปที่ spread กระจายทั้งเฉียบพลัน กึ่งเฉียบพลันและเรื้อรัง</b> ${S.mu}</li>
 <li>และข้อที่คล้าย tuberculosis: <b>infection แรกส่วนใหญ่หายเอง แต่ organism อาจสงบอยู่นานแล้วกลับมาทำงานเมื่อการป้องกันของ host เสียไป</b> ${S.mu}</li>
 <li>รูปกึ่งเฉียบพลันที่ spread กระจาย: <b>พบใน patient อายุน้อยและผู้ที่ immunocompromised โดยมีต่อมโตชัดเจน, อวัยวะโต, การกระทบ bone marrow และ symptom ที่ bone กับ joint ซึ่งเลียนแบบ osteomyelitis · ไม่พบ lesion ที่ lung และ mucosa ในรูปนี้</b> ${S.mu}</li>
 <li>ในผู้ใหญ่: <b>มักมาด้วยรูปเรื้อรังของ lung ซึ่งมักเป็น symptom เดียว และดำเนินช้าเป็นเดือนถึงปี โดยมี cough ที่คงอยู่, sputum เป็นหนอง, chest pain, น้ำหนักลด, dyspnea และ fever · lesion ที่ lung เป็นก้อน แทรกซึม พังผืดและเป็นโพรง</b> ${S.mu}</li>
 <li>และ<b>แม้ 25% ของ patient มี symptom เฉพาะที่ lung infectionspread ไปนอก lung ได้ถ้าไม่ diagnose และ treat</b> ${S.mu}</li>
 <li>ตำแหน่งนอก lung ที่เด่น: <b>skin และ mucosa, lymph node, adrenal gland, liver, spleen, central nervous system และ bone</b> ${S.mu}</li>
 <li>ลักษณะที่ต้องจำ: <b>lesion ที่ mucosa เจ็บและเป็นแผล และมักจำกัดอยู่ที่ mouth, lip, gum และ palate · มากกว่า 90% ของ patient เหล่านี้เป็นผู้ชาย</b> ${S.mu}</li>
 <li>diagnosis: <b>การพบรูป yeast ที่เป็นลักษณะเฉพาะ คือรูปไข่ถึงกลม ผนังหักเหแสงสองชั้น และมี bud เดียวหรือหลายอันซึ่งให้รูป pilot wheel</b> ${S.mu}</li>
 <li>และ<b>ควรจัดการ culture ในตู้ biosafety · serology ช่วยทั้งการเสนอ diagnosis และการประเมินการตอบสนองต่อ treatment</b> ${S.mu}</li></ul>
 <h3>Talaromycosis marneffei</h3><ul>
 <li>ความสำคัญในภูมิภาคนี้: <b>Talaromyces marneffei กลายเป็น pathogen ที่เด่นในผู้ติด organism HIV ในเอเชียตะวันออกเฉียงใต้ และ talaromycosis กลายเป็นตัวบ่งชี้แรกของ infection HIV ในภูมิภาคนี้</b> ${S.mu}</li>
 <li>ที่มา: <b>มันถูกแยกครั้งแรกจาก bamboo rat คือ Rhizomys sinensis ในเวียดนามเมื่อปี 1956</b> ${S.mu}</li>
 <li>แต่ปัจจัยเสี่ยงที่แท้จริง: <b>การสัมผัส soil และสารที่กำลังเน่า โดยเฉพาะในสภาพชื้นและมีฝน น่าจะเป็นปัจจัยสำคัญ และอาชีพเกษตรกรรมสัมพันธ์กับความเสี่ยงที่สูงขึ้นอย่างเป็นอิสระ</b> ${S.mu}</li>
 <li>ปริศนาที่ยังเหลือ: <b>ความพ drugdrug มแยก organism จาก soil สำเร็จได้จำกัด และยังไม่มีหลักฐานของแหล่งในสิ่งแวดล้อม · organism จาก bamboo rat กับจากคนมี genotype เหมือนกัน ซึ่งอาจหมายความว่า rat เป็นพาหะ หรือทั้งคนและ rat ติดจากแหล่งในสิ่งแวดล้อมที่ยังไม่พบ</b> ${S.mu}</li>
 <li>ภาพทางคลินิก: <b>มันเลียนแบบ tuberculosis, leishmaniasis และ opportunistic infection อื่นที่สัมพันธ์กับ acquired immunodeficiency syndrome เช่น histoplasmosis และ cryptococcosis</b> ${S.mu}</li>
 <li>symptom: <b>fever, cough, infiltrate ที่ lung, ต่อมโต, อวัยวะโต, anemia, leukopenia และ thrombocytopenia</b> ${S.mu}</li>
 <li>และลักษณะที่ต้องจำ: <b>lesion ที่ skin สะท้อน spread ทางเลือด และดูคล้าย molluscum contagiosum ที่ face และลำตัว</b> ${S.mu}</li>
 <li>สิ่งที่บ่งชี้ใน culture: <b>การแยกได้ mold ที่มีรูปร่างแบบ Penicillium และมีเม็ดสีแดงที่ spread ลงอาหาร บ่งชี้อย่างมาก และการเปลี่ยนเป็นระยะ yeast ที่ 37 °C เป็นการยืนยัน</b> ${S.mu}</li>
 <li>และสิ่งที่ diagnose ได้ทันที: <b>การเห็น yeast รูปรีที่แบ่งด้วย fission อยู่ใน cell ที่กลืนกิน ใน buffy coat หรือใน smear ของ bone marrow, lesion ที่เป็นแผลที่ skin หรือ lymph node</b> ${S.mu}</li>
 <li>treatment ต่อเนื่อง: <b>patient acquired immunodeficiency syndrome อาจต้องการ itraconazole หรือ voriconazole ตลอดชีวิตเพื่อกันการกลับเป็นซ้ำ</b> ${S.mu}</li></ul>`});

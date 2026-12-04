//@include _micro-helpers.js
Object.assign(S,{mu:'<b class="sbb murray">Mu</b>'});
Object.assign(GN,{a:"The group",b:"Intestinal and liver flukes",c:"The lung fluke",d:"Schistosomes"});

/* ===================================================================
 Trematodes — Murray ch 75.
 =================================================================== */

SEC.push({id:"fluke-group",k:"a",t:"What a fluke is",mm:"Trematodes",leg:[],
draw:()=>tbl(["Trematode","Common name","Intermediate host","Biologic vector","Reservoir host"],[
 ["Fasciolopsis buski","giant intestinal fluke","snail","water plant เช่น water chestnut","pig, dog, rabbit, คน"],
 ["Fasciola hepatica","sheep liver fluke","snail","water plant เช่น watercress","sheep, cattle, คน"],
 ["Clonorchis sinensis","Chinese liver fluke","snail และ freshwater fish","fish ที่ไม่ปรุงสุก","dog, cat, คน"],
 ["Paragonimus westermani","lung fluke","snail, freshwater crab และ crayfish","crab และ crayfish ที่ไม่ปรุงสุก","pig, monkey, คน"],
 ["Schistosoma species","blood fluke","snail","ไม่มี","primate, rodent, สัตว์เลี้ยง, ปศุสัตว์, คน"]]),
notes:()=>`<h3>The body plan</h3><ul>
 <li>ที่ยืนทาง taxonomy: <b>trematode หรือ fluke เป็นสมาชิกของ Platyhelminthes และโดยทั่วไปเป็น worm แบน เนื้อนุ่ม รูปใบไม้</b> ${S.mu}</li>
 <li>sucker สองอัน: <b>โดยทั่วไปมี muscular sucker สองอัน คือ oral sucker ซึ่งเป็นจุดเริ่มของ digestive system ที่ไม่สมบูรณ์ และ ventral sucker ซึ่งเป็นเพียง organ of attachment</b> ${S.mu}</li>
 <li>ระบบย่อย: <b>digestive system ประกอบด้วยท่อด้านข้างที่ไม่มารวมกันเป็นช่องขับถ่าย</b> ${S.mu}</li>
 <li>เพศ: <b>fluke ส่วนใหญ่เป็น hermaphrodite คือมี reproductive organ ทั้งเพศผู้และเพศเมียในตัวเดียว</b> ${S.mu}</li>
 <li>และข้อยกเว้นที่เป็นกลุ่มสำคัญที่สุด: <b>schistosome เป็นข้อยกเว้นเดียว คือมีลำตัวทรงกระบอกคล้าย nematode และมี worm เพศผู้กับเพศเมียแยกตัวกัน</b> ${S.mu}</li></ul>
 <h3>Every fluke needs a snail</h3><ul>
 <li>กฎที่ไม่มีข้อยกเว้น: <b>fluke ทุกตัวต้องมี intermediate host เพื่อให้วงจรชีวิตสมบูรณ์ และโดยไม่มีข้อยกเว้น intermediate host ตัวแรกคือ mollusk ซึ่งได้แก่ snail กับหอยกาบ</b> ${S.mu}</li>
 <li>สิ่งที่เกิดใน snail: <b>ใน host นี้มี asexual reproductive cycle ซึ่งเป็นการเพิ่มจำนวนแบบ germ cell propagation</b> ${S.mu}</li>
 <li>และ<b>fluke บางตัวต้องมี second intermediate host หลายแบบก่อนจะถึง final host และเจริญเป็น adult worm</b> ${S.mu}</li>
 <li>ลำดับระยะที่ต้องจำ: egg → <b>miracidium</b> ที่ว่ายได้อิสระและไช snail → <b>sporocyst</b> กับ <b>redia</b> ใน tissue ของ snail → <b>cercaria</b> ที่ออกจาก snail → <b>metacercaria</b> ซึ่งเป็น encysted infective stage</li></ul>
 <h3>The operculum</h3><ul>
 <li>ลักษณะ egg: <b>egg ของ fluke มีฝาอยู่ที่ยอดเปลือก เรียกว่า operculum ซึ่งเปิดออกเพื่อให้ larva ออกไปหา snail host ที่เหมาะสม</b> ${S.mu}</li>
 <li>และข้อยกเว้นเดิม: <b>schistosome ไม่มี operculum แต่เปลือก egg จะแตกเพื่อปล่อย larva</b> ${S.mu}</li>
 <li>ใช้แยกกลุ่มได้ทันทีในห้องปฏิบัติการ: egg ที่มี operculum บอกว่าเป็น fluke ที่ไม่ใช่ schistosome · egg ที่มี spine บอกว่าเป็น schistosome และตำแหน่งของ spine บอก species</li></ul>
 <h3>How man gets each one</h3><ul>
 <li>สามทางเท่านั้น และทางที่ได้รับบอก fluke ตัวที่ต้องนึกถึง · ทางแรกคือ <b>กิน metacercaria ที่เกาะอยู่บน water plant</b> คือ Fasciolopsis buski จาก water chestnut และ Fasciola hepatica จาก watercress</li>
 <li>ทางที่สองคือ<b>กิน metacercaria ที่อยู่ใน second intermediate host ที่เป็นสัตว์</b> คือ Clonorchis sinensis จาก freshwater fish และ Paragonimus westermani จาก crab กับ crayfish</li>
 <li>และทางที่สามซึ่งไม่ใช่การกินเลย คือ<b>cercaria ไชผ่าน skin โดยตรง</b> ซึ่งเป็นทางของ schistosome เท่านั้น</li></ul>`});

SEC.push({id:"fasciolopsis",k:"b",t:"Fasciolopsis buski",mm:"Giant intestinal fluke",leg:[],
notes:()=>`<h3>The group of intestinal flukes</h3><ul>
 <li>รายชื่อ: <b>intestinal fluke ที่รู้จักมีหลายตัว ได้แก่ Fasciolopsis buski, Heterophyes heterophyes, Metagonimus yokogawai, Echinostoma ilocanum และ Gastrodiscoides hominis</b> ${S.mu}</li>
 <li>และเหตุที่กล่าวเพียงตัวเดียว: <b>Fasciolopsis buski ใหญ่ที่สุด พบบ่อยที่สุดและสำคัญที่สุด · ตัวอื่นคล้ายกันในหลายด้านคือระบาดวิทยา อาการและการรักษา จึงไม่กล่าวต่อ · สิ่งสำคัญเพียงว่าแพทย์ควรรู้ความสัมพันธ์ระหว่าง fluke กลุ่มนี้</b> ${S.mu}</li></ul>
 <h3>The cycle</h3><ul>
 <li>ทางได้รับที่จำง่าย: <b>คนกิน encysted larval stage หรือ metacercaria เมื่อปอกเปลือก aquatic vegetation เช่น water chestnut ด้วยฟัน</b> ${S.mu}</li>
 <li>แล้ว<b>metacercaria ถูกขูดออกจากเปลือก กลืนลงไป และเจริญเป็น immature fluke ใน duodenum</b> ${S.mu}</li>
 <li>จากนั้น<b>fluke เกาะ mucosa ของ small bowel ด้วย muscular sucker สองอัน เจริญเป็น adult และผสมตัวเอง</b> ${S.mu}</li>
 <li>จังหวะเวลา: <b>การสร้าง egg เริ่ม 3 เดือนหลังได้รับ metacercaria</b> ${S.mu}</li>
 <li>นอกตัวคน: <b>egg ที่มี operculum ออกมากับ feces ลงน้ำ ซึ่ง operculum ที่ยอดเปลือกจะเปิดออก ปล่อย larval stage ที่ว่ายได้อิสระคือ miracidium</b> ${S.mu}</li>
 <li>และกลไกการเข้า snail: <b>ต่อมที่ปลายแหลมด้านหน้าของ miracidium สร้างสาร lytic ที่ทำให้มันไชผ่าน soft tissue ของ snail ได้</b> ${S.mu}</li>
 <li>ใน snail: <b>miracidium เจริญผ่านหลายระยะด้วย asexual germ cell propagation · ระยะสุดท้ายใน snail คือ cercaria ซึ่งว่ายได้อิสระ และหลังออกจาก snail จะ encyst บน aquatic vegetation กลายเป็น metacercaria หรือ infective stage</b> ${S.mu}</li>
 <li>พื้นที่: <b>เพราะขึ้นกับการกระจายของ snail host ที่เหมาะสม Fasciolopsis buski จึงพบเฉพาะในจีน เวียดนาม ไทย บางส่วนของอินโดนีเซีย มาเลเซียและอินเดีย · pig, dog กับ rabbit เป็น reservoir host ในพื้นที่เหล่านี้</b> ${S.mu}</li></ul>
 <h3>Clinical picture</h3><ul>
 <li>ข้อหลัก: <b>อาการของ infection Fasciolopsis buski สัมพันธ์โดยตรงกับ worm burden ใน small bowel</b> ${S.mu}</li>
 <li>ที่ตำแหน่งเกาะ: <b>การเกาะของ fluke ใน small bowel ก่อ inflammation, ulceration และ hemorrhage</b> ${S.mu}</li>
 <li>เมื่อหนัก: <b>infection ที่รุนแรงทำให้ไม่สบายท้องคล้าย duodenal ulcer และถ่ายเหลว · stool อาจออกมามาก · malabsorption syndrome ที่คล้าย giardiasis พบบ่อย และ intestinal obstruction เกิดได้</b> ${S.mu}</li>
 <li>และ<b>พบ eosinophilia ที่ชัดเจนด้วย · แม้เสียชีวิตได้แต่พบน้อยมาก</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li><b>การส่อง stool พบ egg ขนาดใหญ่ สีทอง ย้อมติดสี bile และมี operculum อยู่ด้านบน · ขนาดยาว 130 ถึง 150 ไมโครเมตรและกว้าง 65 ถึง 90 ไมโครเมตร โดย operculum บาง</b> ${S.mu}</li>
 <li>ปัญหาที่ต้องรู้: <b>ขนาดและลักษณะของ egg Fasciolopsis buski คล้าย egg ของ liver fluke Fasciola hepatica และมักแยก egg ของสอง species นี้ไม่ได้</b> ${S.mu}</li>
 <li>และ<b>adult fluke ขนาดราว 1.5 ถึง 3.0 เซนติเมตร พบได้น้อยใน feces หรือใน specimen ที่เก็บตอนผ่าตัด · มีความพยายามพัฒนาเครื่องมือ molecular diagnostic เพื่อแยก Fasciolopsis buski จาก fasciolid ตัวอื่นด้วย ribosomal sequence</b> ${S.mu}</li>
 <li>drug: <b>drug ที่เลือกคือ praziquantel โดยมี mebendazole เป็นทางเลือก</b> ${S.mu}</li>
 <li>การควบคุม: <b>การให้ความรู้เรื่องการบริโภค aquatic vegetation ที่ infective อย่างปลอดภัย โดยเฉพาะ water chestnut, sanitation ที่เหมาะสมและการควบคุม feces ของคน ลดอัตราการเกิด disease · อาจกำจัดประชากร snail ด้วย molluscicide · เมื่อเกิด infection ควรเริ่มการรักษาทันทีเพื่อลดการแพร่ และการควบคุม reservoir host ลดการส่งต่อ worm ด้วย</b> ${S.mu}</li></ul>`});

SEC.push({id:"fasciola",k:"b",t:"Fasciola hepatica",mm:"Sheep liver fluke",leg:[],
notes:()=>`<h3>The group of liver flukes</h3><ul>
 <li>รายชื่อ: <b>liver fluke ที่รู้จักได้แก่ Fasciola hepatica, Clonorchis sinensis, Opisthorchis felineus และ Dicrocoelium dendriticum · บทนี้กล่าวเฉพาะ Fasciola hepatica กับ Clonorchis sinensis แม้ egg ของ fluke ตัวอื่นพบได้เป็นครั้งคราวใน feces ของ patient ในพื้นที่อื่น</b> ${S.mu}</li></ul>
 <h3>The route to the bile duct</h3><ul>
 <li>ธรรมชาติของมัน: <b>เรียกกันว่า sheep liver fluke · Fasciola hepatica เป็น parasite ของสัตว์กินพืช โดยเฉพาะ sheep กับ cattle และของคน</b> ${S.mu}</li>
 <li>ทางได้รับ: <b>วงจรชีวิตคล้าย Fasciolopsis buski โดย infection ในคนเกิดจากการกิน watercress ที่มี encysted metacercaria</b> ${S.mu}</li>
 <li>และเส้นทางที่ต่างจากทุกตัว: <b>larval fluke ย้ายผ่าน duodenal wall ข้าม peritoneal cavity ไชผ่าน liver capsule ผ่าน liver parenchyma แล้วเข้า bile duct เพื่อเป็น adult worm</b> ${S.mu}</li>
 <li>จังหวะเวลา: <b>ราว 3 ถึง 4 เดือนหลังติด organism ครั้งแรก adult fluke เริ่มสร้าง egg ที่มี operculum ซึ่งเหมือน egg ของ Fasciolopsis buski เมื่อส่อง stool</b> ${S.mu}</li>
 <li>พื้นที่: <b>มีรายงาน infection ทั่วโลกในพื้นที่เลี้ยง sheep ที่มี snail ที่เหมาะสมเป็น intermediate host รวมถึงออสเตรเลีย จีน อียิปต์ โบลิเวีย เปรูและประเทศละตินอเมริกาอีกหลายแห่ง</b> ${S.mu}</li>
 <li>และบริบทการระบาด: <b>การระบาดสัมพันธ์โดยตรงกับการบริโภค watercress ที่ปนเปื้อนในพื้นที่ที่มีสัตว์กินพืชที่ติด organism · infection ในคนพบน้อยในสหรัฐอเมริกา แต่มีรายงานที่บันทึกไว้ดีหลายรายในผู้เดินทางมาจากพื้นที่ที่มี disease ประจำถิ่น</b> ${S.mu}</li></ul>
 <h3>Liver rot</h3><ul>
 <li>ระยะที่ larva ย้าย: <b>การย้ายของ larval worm ผ่าน liver ก่อการระคายของ tissue นี้ กดเจ็บ และ hepatomegaly · พบปวด right upper quadrant หนาวสั่น fever และ eosinophilia ที่ชัดเจนบ่อย</b> ${S.mu}</li>
 <li>ระยะที่ worm ตั้งหลัก: <b>เมื่อ worm ไปอยู่ใน bile duct การระคายทางกลและสารพิษที่หลั่งออกมาก่อ hepatitis, hyperplasia ของ epithelium และ biliary obstruction</b> ${S.mu}</li>
 <li>และชื่อที่ควรจำ: <b>worm บางตัวไชผ่านบริเวณที่สึกใน duct และบุก liver เพื่อสร้างจุด necrosis ซึ่งเรียกว่า liver rot</b> ${S.mu}</li>
 <li>เมื่อหนัก: <b>ใน infection ที่รุนแรงเกิด secondary bacterial infection ได้ และ portal cirrhosis พบบ่อย</b> ${S.mu}</li>
 <li>และปลายทางที่พบในรายงาน: acute pancreatitis จาก fluke ที่อุด common bile duct โดยพบ<b>filling defect จำนวนมากใน common bile duct และดึง fluke ขนาดใหญ่หลายตัวออกได้ด้วย endoscopic sphincterotomy</b> ${S.mu}</li></ul>
 <h3>Why the egg must be identified exactly</h3><ul>
 <li>ปัญหา: <b>การส่อง stool พบ egg ที่มี operculum ซึ่งแยกจาก egg ของ Fasciolopsis buski ไม่ได้ · การระบุที่แน่นอนเป็นปัญหาทางการรักษา เพราะการรักษา infection สองตัวนี้ไม่เหมือนกัน</b> ${S.mu}</li>
 <li>และทางออก: <b>Fasciolopsis buski ตอบสนองดีต่อ praziquantel แต่ Fasciola hepatica ไม่ · เมื่อต้องการระบุให้แน่นอน การส่องตัวอย่าง bile ของ patient แยก species ได้ คือถ้าพบ egg ใน bile นั่นคือ Fasciola hepatica ไม่ใช่ Fasciolopsis buski ซึ่งจำกัดอยู่ใน small bowel</b> ${S.mu}</li>
 <li>กับดักที่ต้องรู้: <b>egg อาจปรากฏใน stool ของผู้ที่กิน liver ของ sheep หรือ cattle ที่ติด organism · ยืนยันว่าเป็นผลลวงได้โดยให้ patient งดกิน liver แล้วตรวจ stool ซ้ำ</b> ${S.mu}</li>
 <li>serology: <b>เพราะระยะก่อนออก egg ยาวมาก fascioliasis จึงเป็น disease หนึ่งที่ serologic diagnosis มีค่า · การตรวจทาง immunology โดยเฉพาะ ELISA ที่อาศัย excretory หรือ secretory antigen ของ parasite, cysteine protease หรือ saposin like antigen มี sensitivity กับ specificity สูง</b> ${S.mu}</li>
 <li>และ<b>การตรวจ antigen ของ parasite ใน stool มีประโยชน์ในการแยก infection ที่กำลังเป็นจากที่เคยเป็น · molecular diagnosis โดยเฉพาะการตรวจที่อาศัย loop mediated amplification เพื่อหากรดนิวคลีอิกของ parasite ใน feces เป็นทางเลือกที่น่าสนใจ</b> ${S.mu}</li>
 <li>drug: <b>ต่างจาก Fasciolopsis buski คือ Fasciola hepatica ตอบสนองต่อ praziquantel ไม่ดี · การรักษาด้วย benzimidazole คือ triclabendazole ได้ผล</b> ${S.mu}</li>
 <li>การป้องกัน: <b>มาตรการคล้ายการควบคุม Fasciolopsis buski · ผู้ที่อยู่ในพื้นที่ที่ sheep กับ cattle หากินควรหลีกเลี่ยงการกิน watercress และ aquatic vegetation ที่ไม่ปรุงสุกเป็นพิเศษ</b> ${S.mu}</li></ul>`});

SEC.push({id:"clonorchis",k:"b",t:"Clonorchis sinensis",mm:"Chinese liver fluke",leg:[],
notes:()=>`<h3>Two intermediate hosts</h3><ul>
 <li>ชื่อ: <b>Clonorchis sinensis ซึ่งในเอกสารเก่าเรียกว่า Opisthorchis sinensis มีชื่อสามัญว่า Chinese liver fluke</b> ${S.mu}</li>
 <li>ข้อที่ต่างจาก fluke ตัวอื่น: <b>วงจรชีวิตมี intermediate host สองตัว และ trematode นี้ต่างจาก fluke อื่นที่ egg ถูก snail กินเข้าไป แล้วการเพิ่มจำนวนจึงเริ่มใน soft tissue ของ snail</b> ${S.mu}</li>
 <li>และ host ที่สอง: <b>Clonorchis sinensis ต้องมี second intermediate host คือ freshwater fish ซึ่ง cercaria จะ encyst และเจริญเป็น infective metacercaria · มันไชเข้าไปใต้เกล็ดของ fish</b> ${S.mu}</li>
 <li>ในคน: <b>เมื่อกิน freshwater fish ที่ไม่ปรุงสุกซึ่งมี metacercaria fluke เจริญใน duodenum ก่อน แล้วย้ายไป bile duct ซึ่งมันกลายเป็น adult</b> ${S.mu}</li>
 <li>อายุและกำลังผลิต: <b>adult fluke ผสมตัวเองและเริ่มสร้าง egg · Clonorchis sinensis อยู่ใน biliary tract ได้นานถึง 50 ปี โดยสร้าง egg ราว 2,000 egg ต่อวัน · egg ออกมากับ feces และถูก snail กินอีกครั้งเพื่อเริ่มวงจรใหม่</b> ${S.mu}</li></ul>
 <h3>Epidemiology</h3><ul>
 <li>พื้นที่และภาระ: <b>Clonorchis sinensis พบในจีน ญี่ปุ่น เกาหลีและเวียดนาม ซึ่งประมาณว่าติด organism ราว 15 ล้านคน</b> ${S.mu}</li>
 <li>และบริบท: <b>เป็นหนึ่งใน infection ที่พบบ่อยที่สุดในผู้อพยพชาวเอเชีย และสืบย้อนได้ถึงการบริโภค freshwater fish ที่ดิบ ดอง รมควันหรือทำแห้ง ซึ่งมี metacercaria ที่ยังมีชีวิต</b> ${S.mu}</li>
 <li><b>dog, cat และ mammal ที่กิน fish เป็น reservoir host ได้ด้วย</b> ${S.mu}</li></ul>
 <h3>From silent infection to cholangiocarcinoma</h3><ul>
 <li>ส่วนใหญ่: <b>infection ในคนมักเบาและไม่มี symptom</b> ${S.mu}</li>
 <li>เมื่อหนัก: <b>infection ที่รุนแรงซึ่งมี fluke จำนวนมากใน bile duct ก่อ fever ถ่ายเหลว ปวดลิ้นปี่ hepatomegaly เบื่ออาหาร และบางครั้ง jaundice</b> ${S.mu}</li>
 <li>และปลายทางที่สำคัญที่สุด: <b>biliary obstruction เกิดได้ และ infection เรื้อรังนำไปสู่ adenocarcinoma ของ bile duct</b> ${S.mu}</li>
 <li>ที่ gallbladder: <b>การบุก gallbladder ก่อ cholecystitis, cholelithiasis และการเสียหน้าที่ของ liver รวมถึง liver abscess</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li>รูป egg ที่จำได้: <b>egg ขนาด 27 ถึง 35 คูณ 12 ถึง 19 ไมโครเมตร มีลักษณะเฉพาะคือ operculum ชัดที่มีไหล่เด่น และปุ่มเล็กที่ขั้วด้านท้าย · เปลือกหนาสีน้ำตาลเหลือง</b> ${S.mu}</li>
 <li>เมื่อ burden เบา: <b>อาจต้องส่อง stool หรือ duodenal aspirate ซ้ำหลายครั้ง</b> ${S.mu}</li>
 <li>ผลตรวจอื่น: <b>ใน infection เฉียบพลันที่มีอาการมักพบ eosinophilia และระดับ serum alkaline phosphatase สูงขึ้น · การถ่ายภาพรังสีอาจพบความผิดปกติของ biliary tract</b> ${S.mu}</li>
 <li>การตรวจใหม่: <b>มีการพัฒนา coproantigen ELISA ซึ่งมี specificity กับ sensitivity สูง ขณะที่ ELISA สำหรับ antibody ที่ไหลเวียนมี sensitivity สูงแต่ specificity ต่ำ</b> ${S.mu}</li>
 <li>และ<b>มี platform NAAT ที่ตรวจและแยก zoonosis ที่มาจาก fish ซึ่งเกิดจาก opisthorchid กับสมาชิกของ family Heterophyidae ที่เกี่ยวข้อง โดยอาศัย mitochondrial กับ ribosomal sequence</b> ${S.mu}</li>
 <li>drug: <b>drug ที่เลือกคือ praziquantel</b> ${S.mu}</li>
 <li>การป้องกัน: <b>ไม่กิน fish ที่ไม่ปรุงสุก และใช้นโยบาย sanitation ที่เหมาะสม รวมถึงการกำจัด feces ของคน dog และ cat ในที่ที่มีการป้องกันเพียงพอ เพื่อไม่ให้ปนเปื้อนแหล่งน้ำที่มี snail กับ fish ที่เป็น intermediate host</b> ${S.mu}</li></ul>`});

SEC.push({id:"paragonimus",k:"c",t:"Paragonimus westermani",mm:"Lung fluke",leg:[],
notes:()=>`<h3>The route to the pleural cavity</h3><ul>
 <li>ที่ยืน: <b>Paragonimus westermani ซึ่งเรียกกันว่า lung fluke เป็นหนึ่งใน Paragonimus หลาย species ที่ติดคนและสัตว์อื่นอีกมาก</b> ${S.mu}</li>
 <li>infective stage: <b>อยู่ใน second intermediate host คือ muscle กับ gill ของ freshwater crab และ crayfish</b> ${S.mu}</li>
 <li>เส้นทางในตัวคน: <b>ในคนที่กินเนื้อที่ติด organism larval worm ฟักใน stomach แล้วย้ายเป็นระยะทางยาวผ่าน intestinal wall ไปสู่ abdominal cavity จากนั้นผ่าน diaphragm และสุดท้ายไปที่ pleural cavity</b> ${S.mu}</li>
 <li>และปลายทาง: <b>adult worm อยู่ใน lung และสร้าง egg ที่ถูกปล่อยจาก bronchiole ที่แตก แล้วปรากฏใน sputum หรือเมื่อถูกกลืนก็ปรากฏใน feces</b> ${S.mu}</li>
 <li>จังหวะเวลา: <b>จากการกินถึงการมี egg ใช้เวลา 2 ถึง 3 เดือน · adult อยู่ในโพรง cyst ใน lung และตำแหน่งอื่น</b> ${S.mu}</li></ul>
 <h3>Epidemiology</h3><ul>
 <li>พื้นที่: <b>paragonimiasis พบในหลายประเทศในเอเชีย แอฟริกาและละตินอเมริกา และพบได้ในผู้อพยพจากเอเชียตะวันออกเฉียงใต้</b> ${S.mu}</li>
 <li>ปัจจัย: <b>ความชุกสัมพันธ์โดยตรงกับการบริโภค freshwater crab และ crayfish ที่ไม่ปรุงสุก · ประมาณว่ามีผู้ติด lung fluke นี้ราว 3 ล้านคน และมากถึง 1% ของผู้อพยพชาวอินโดจีนทั้งหมดที่เข้าสหรัฐอเมริกาติด Paragonimus westermani</b> ${S.mu}</li>
 <li>reservoir: <b>สัตว์ที่หากินตามชายน้ำหลายชนิด เช่น หมูป่า pig และ monkey เป็น reservoir host และ infection ในคนบางรายเกิดจากการกินเนื้อที่มี larval worm ที่กำลังย้ายจาก reservoir host เหล่านี้</b> ${S.mu}</li>
 <li>และในอเมริกาเหนือ: <b>infection ในคนที่เป็น disease ประจำถิ่นของสหรัฐอเมริกามักเกิดจาก species ที่ใกล้ชิดกันคือ Paragonimus kellicotti ซึ่งพบใน crab กับ crayfish ในแหล่งน้ำภาคตะวันออกและภาคกลางตะวันตก</b> ${S.mu}</li></ul>
 <h3>Rusty sputum</h3><ul>
 <li>แหล่งของอาการ: <b>อาการของ paragonimiasis อาจเกิดจาก larva ที่ย้ายผ่าน tissue หรือจาก adult ที่ตั้งหลักใน lung หรือตำแหน่ง ectopic อื่น</b> ${S.mu}</li>
 <li>ระยะแรก: <b>การเริ่มของ disease ตรงกับการย้ายของ larva และสัมพันธ์กับ fever หนาวสั่น และ eosinophilia สูง</b> ${S.mu}</li>
 <li>ระยะที่ adult ตั้งหลัก: <b>adult fluke ใน lung ก่อปฏิกิริยา inflammation ก่อน ซึ่งทำให้มี fever ไอ และ sputum เพิ่มขึ้น</b> ${S.mu}</li>
 <li>และสัญญาณที่มีชื่อ: <b>เมื่อการทำลาย lung tissue ลุกลาม เกิดโพรงรอบ worm, sputum มี blood ปนและเข้มด้วย egg ซึ่งเรียกว่า rusty sputum และ patient มีเจ็บอกรุนแรง</b> ${S.mu}</li>
 <li>ภาวะแทรกซ้อน: <b>โพรงที่เกิดอาจติด bacteria แทรกซ้อน · อาจพบ dyspnea, chronic bronchitis, bronchiectasis และ pleural effusion · infection เรื้อรังนำไปสู่ fibrosis ใน lung tissue</b> ${S.mu}</li>
 <li>ตำแหน่ง ectopic: <b>ตำแหน่งของ larva, adult และ egg ใน ectopic site อาจก่ออาการรุนแรงขึ้นกับตำแหน่งที่เกี่ยวข้อง</b> ${S.mu}</li>
 <li>และรูปที่ร้ายที่สุด: <b>การย้ายของ larval worm อาจบุก spinal cord กับ brain ก่อ neurologic disease รุนแรง คือปัญหาการมองเห็น กล้ามเนื้ออ่อนแรงและชัก ซึ่งเรียกว่า cerebral paragonimiasis · การย้ายและ infection เกิดที่ subcutaneous site, abdominal cavity และ liver ได้ด้วย</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li>ที่ต้องส่ง: <b>การส่อง sputum กับ feces พบ egg สีน้ำตาลทองที่มี operculum · pleural effusion ถ้ามีควรส่งตรวจหา egg ด้วย</b> ${S.mu}</li>
 <li>รูป egg: <b>egg รูปไข่ขนาดใหญ่ ยาว 80 ถึง 120 ไมโครเมตรและกว้าง 45 ถึง 70 ไมโครเมตร เปลือกหนาสีน้ำตาลเหลืองและมี operculum ชัด</b> ${S.mu}</li>
 <li>ภาพรังสี: <b>chest radiograph มักแสดง infiltrate, nodular cyst และ pleural effusion · eosinophilia ที่ชัดเจนพบบ่อย</b> ${S.mu}</li>
 <li>และการตรวจอื่น: <b>serologic procedure มีผ่าน reference laboratory และช่วยได้ โดยเฉพาะในรายที่มีการเกี่ยวข้องนอก lung เช่น central nervous system · มีการประเมิน NAAT หลายแบบสำหรับ diagnose Paragonimus species คือ conventional polymerase chain reaction, real time polymerase chain reaction และ loop mediated amplification</b> ${S.mu}</li>
 <li>drug: praziquantel สามวัน · <b>ในรายงานหนึ่ง patient ได้รับ praziquantel สามวันและตอบสนองดี โดย pleural effusion ด้านขวาไม่กลับเป็นซ้ำหลังเจาะและให้ยา</b> ${S.mu}</li>
 <li>และบทเรียนที่ควรจำ: <b>รายนั้นย้ำความสำคัญของการตั้ง etiologic diagnosis ของกระบวนการที่ pleura กับ lung เพื่อแยก paragonimiasis จาก tuberculosis ในภูมิภาคที่ทั้งสองเป็น disease ประจำถิ่น</b> ${S.mu}</li></ul>`});

SEC.push({id:"schisto-group",k:"d",t:"The schistosomes",mm:"Blood flukes",leg:[],
draw:()=>tbl(["Species","Adult worm lives in","Egg","Disease","Egg found in"],[
 ["Schistosoma mansoni","แขนงเล็กของ inferior mesenteric vein ใกล้ colon ส่วนล่าง","รูปไข่ มี lateral spine แหลม 115 ถึง 175 คูณ 45 ถึง 70 ไมโครเมตร","intestinal schistosomiasis","feces"],
 ["Schistosoma japonicum","แขนงของ superior mesenteric vein รอบ small bowel และ inferior mesenteric vessel","เล็กกว่า เกือบกลม spine เล็กไม่ชัด 70 ถึง 100 คูณ 55 ถึง 65 ไมโครเมตร","intestinal schistosomiasis","feces"],
 ["Schistosoma haematobium","vesical, prostatic และ uterine plexus","ขนาดใกล้ Schistosoma mansoni แต่ spine อยู่ที่ปลาย","vesicular schistosomiasis","urine"]]),
notes:()=>`<h3>Four ways they break the fluke rules</h3><ul>
 <li>สาม species ที่สำคัญ: <b>Schistosoma mansoni, Schistosoma japonicum และ Schistosoma haematobium ซึ่งรวมกันก่อ disease ที่เรียกว่า schistosomiasis และเรียกอีกชื่อว่า bilharziasis หรือ snail fever</b> ${S.mu}</li>
 <li>ข้อแรก: <b>schistosome ต่างจาก fluke อื่นคือมีเพศผู้กับเพศเมียแยกกันไม่ใช่ hermaphrodite</b> ${S.mu}</li>
 <li>ข้อสอง: <b>egg ของมันไม่มี operculum</b> ${S.mu}</li>
 <li>ข้อสาม: <b>มันเป็น obligate intravascular parasite และไม่พบในโพรง, duct และ tissue อื่น</b> ${S.mu}</li>
 <li>ข้อสี่: <b>รูป infective คือ cercaria ที่ไชผ่าน skin ซึ่งถูกปล่อยจาก snail และต่างจาก fluke อื่นคือมันไม่ได้ถูกกินมาบน vegetation, ใน fish หรือใน crustacean</b> ${S.mu}</li></ul>
 <h3>The gynecophoral canal</h3><ul>
 <li>จุดเริ่ม: <b>infection เริ่มจาก cercaria ที่มี cilia ว่ายได้อิสระใน fresh water ซึ่งไชผ่าน skin ที่ยังไม่มีแผล เข้า circulation และเจริญใน intrahepatic portal circulation สำหรับ Schistosoma mansoni กับ Schistosoma japonicum หรือใน vesical, prostatic, rectal กับ uterine plexus และ vein สำหรับ Schistosoma haematobium</b> ${S.mu}</li>
 <li>รูปร่าง: <b>เพศเมียมีลำตัวยาว เรียว ทรงกระบอก ขณะที่เพศผู้ซึ่งสั้นกว่าและดูเป็นทรงกระบอกนั้นจริง ๆ แบน</b> ${S.mu}</li>
 <li>และที่มาของรูปทรงกระบอก: <b>มันเกิดจากการพับด้านข้างของลำตัวให้เป็นร่องเรียกว่า gynecophoral canal ซึ่งเพศเมียอยู่ในนั้นเพื่อการผสม · ทั้งสองเพศมี oral กับ ventral sucker และ digestive system ที่ไม่สมบูรณ์ตามแบบ fluke</b> ${S.mu}</li>
 <li>กลไกหลบภูมิคุ้มกันที่อธิบายทุกอย่าง: <b>เมื่อ worm เจริญใน portal circulation มันสร้างการป้องกันต่อ host resistance ที่น่าทึ่ง คือเคลือบตัวเองด้วยสารที่ host รู้จักว่าเป็นตัวเอง ผลคือ host ตอบสนองต่อการมีอยู่ของมันใน blood vessel น้อยมาก</b> ${S.mu}</li>
 <li>และ<b>กลไกป้องกันนี้อธิบาย infection เรื้อรังที่อาจอยู่ได้ 20 ถึง 30 ปีหรือนานกว่า</b> ${S.mu}</li></ul>
 <h3>Eggs, not worms, cause the disease</h3><ul>
 <li>การย้ายไปตำแหน่งสุดท้าย: <b>หลังเจริญใน portal vein adult worm เพศผู้กับเพศเมียจับคู่และย้ายไปตำแหน่งสุดท้าย ซึ่งเริ่มการผสมและการสร้าง egg</b> ${S.mu}</li>
 <li>ตำแหน่งและชื่อโรค: <b>Schistosoma mansoni กับ Schistosoma japonicum พบใน mesenteric vein และก่อ intestinal schistosomiasis · Schistosoma haematobium อยู่ใน vein รอบ urinary bladder และก่อ vesicular schistosomiasis</b> ${S.mu}</li>
 <li>อัตราการวาง egg: <b>เมื่อถึง submucosal venule ของตำแหน่งนั้น worm เริ่มวาง egg ซึ่งอาจต่อเนื่องในอัตรา 300 ถึง 3,000 egg ต่อวันเป็นเวลา 4 ถึง 35 ปี</b> ${S.mu}</li>
 <li>และข้อที่เป็นหัวใจของ pathology: <b>แม้การตอบสนองทาง inflammation ของ host ต่อ adult worm น้อยมาก egg กระตุ้นปฏิกิริยา inflammation ที่รุนแรง โดยมี mononuclear กับ polymorphonuclear cell แทรกและเกิด microabscess</b> ${S.mu}</li>
 <li>และ<b>larva ใน egg สร้าง enzyme ที่ช่วยทำลาย tissue และทำให้ egg ผ่าน mucosa เข้า lumen ของ bowel กับ bladder เพื่อออกไปสู่สิ่งแวดล้อมใน feces กับ urine ตามลำดับ</b> ${S.mu}</li>
 <li>นอกตัวคน: <b>egg ฟักเร็วเมื่อถึง fresh water ปล่อย miracidium ที่เคลื่อนที่ได้ · miracidium บุก snail host ที่เหมาะสม ซึ่งมันเจริญเป็น cercaria ที่ infective นับพันตัว · cercaria ที่ว่ายอิสระถูกปล่อยลงน้ำ ซึ่งมัน infective ต่อคนและ mammal อื่นทันที</b> ${S.mu}</li>
 <li>และกรอบใหญ่ของทั้งสาม species: <b>infection คล้ายกันในทั้งสาม species ของ schistosome ของคน คือ disease เกิดจากการตอบสนองทาง immune ของ host ต่อ egg เป็นหลัก</b> ${S.mu}</li></ul>
 <h3>Three clinical stages</h3><ul>
 <li>ระยะแรกคือที่ skin: <b>สัญญาณและอาการที่เกิดเร็วที่สุดเกิดจากการที่ cercaria ไชผ่าน skin · hypersensitivity ทั้งแบบทันทีและแบบล่าช้าต่อ antigen ของ parasite ทำให้เกิดผื่น papular ที่คันอย่างมาก</b> ${S.mu}</li>
 <li>ระยะที่สองคือเมื่อเริ่มวาง egg: <b>Katayama syndrome ซึ่งมี fever หนาวสั่น ไอ urticaria ปวดข้อ lymphadenopathy, splenomegaly และปวดท้อง</b> ${S.mu}</li>
 <li>จังหวะและกลไก: <b>syndrome นี้พบ 1 ถึง 2 เดือนหลังได้รับครั้งแรกและอาจคงอยู่ 3 เดือนหรือมากกว่า · เชื่อว่าเกิดจากการปล่อย antigen ของ parasite จำนวนมหาศาล ตามด้วยการเกิด immune complex</b> ${S.mu}</li>
 <li>และผลตรวจที่มาด้วยกัน: <b>leukocytosis, eosinophilia และ polyclonal gammopathy</b> ${S.mu}</li>
 <li>ระยะที่สามซึ่งเป็นระยะที่สำคัญ: <b>ระยะเรื้อรังของ schistosomiasis เกิดจากการมี egg ใน tissue ต่าง ๆ และการเกิด granuloma กับ fibrosis ที่ตามมา</b> ${S.mu}</li>
 <li>และกฎที่ตัดสินความรุนแรง: <b>egg ที่คงอยู่ชักนำ inflammation กับ scar อย่างกว้างขวาง ซึ่งความสำคัญทางคลินิกสัมพันธ์โดยตรงกับตำแหน่งและจำนวนของ egg</b> ${S.mu}</li></ul>`});

SEC.push({id:"schisto-mansoni",k:"d",t:"Schistosoma mansoni and Schistosoma japonicum",mm:"Intestinal schistosomiasis",leg:[],
notes:()=>`<h3>Schistosoma mansoni — where it lives</h3><ul>
 <li>ตำแหน่ง: <b>Schistosoma mansoni มักอยู่ในแขนงเล็กของ inferior mesenteric vein ใกล้ colon ส่วนล่าง</b> ${S.mu}</li>
 <li>การแยก species: <b>Schistosoma แยกกันได้ด้วยรูป egg ที่เป็นลักษณะเฉพาะ · egg ของ Schistosoma mansoni รูปไข่ มี lateral spine แหลม และขนาด 115 ถึง 175 คูณ 45 ถึง 70 ไมโครเมตร</b> ${S.mu}</li>
 <li>พื้นที่: <b>การกระจายของ Schistosoma แต่ละ species ขึ้นกับการมี snail host ที่เหมาะสม · Schistosoma mansoni กระจายกว้างที่สุดและเป็น disease ประจำถิ่นในแอฟริกา ซาอุดีอาระเบียและมาดากัสการ์</b> ${S.mu}</li>
 <li>และในซีกโลกตะวันตก: <b>ตั้งหลักได้ดีโดยเฉพาะในบราซิล ซูรินาเม เวเนซุเอลา บางส่วนของหมู่เกาะเวสต์อินดีสและเปอร์โตริโก · ในทุกพื้นที่เหล่านี้มี reservoir host คือ primate, marsupial และ rodent</b> ${S.mu}</li>
 <li>และข้อสังเกตที่ควรจำ: <b>schistosomiasis อาจถือเป็น disease ของความก้าวหน้าทางเศรษฐกิจ เพราะการพัฒนาโครงการชลประทานขนาดใหญ่ในพื้นที่ทะเลทรายและเขตร้อนทำให้คนที่ติด organism กับ snail กระจายไปยังพื้นที่ที่ก่อนหน้านี้ไม่มี disease</b> ${S.mu}</li></ul>
 <h3>Clay pipestem fibrosis</h3><ul>
 <li>ระยะแรก: <b>การไชผ่าน skin ที่ยังไม่มีแผลของ cercaria อาจเห็นเป็น dermatitis ที่มี allergic reaction คัน และ edema · worm ที่ย้ายใน lung อาจทำให้ไอ และเมื่อถึง liver อาจเกิด hepatitis</b> ${S.mu}</li>
 <li>เมื่อตั้งหลัก: <b>infection Schistosoma mansoni ก่อความผิดปกติที่ liver กับ bowel · เมื่อ fluke ไปอยู่ใน mesenteric vessel และเริ่มวาง egg อาจพบ fever อ่อนเพลีย ปวดท้องและกดเจ็บที่ liver</b> ${S.mu}</li>
 <li>ที่ผนัง bowel: <b>การวาง egg ใน bowel mucosa ก่อ inflammation และการหนาตัวของผนัง bowel พร้อมปวดท้อง ถ่ายเหลวและมี blood ใน stool</b> ${S.mu}</li>
 <li>ที่ liver: <b>egg อาจถูก portal vein พาไป liver ซึ่ง inflammation นำไปสู่ periportal fibrosis และสุดท้ายเป็น portal hypertension กับอาการที่ตามมา</b> ${S.mu}</li>
 <li>ระยะเรื้อรัง: <b>infection เรื้อรังจาก Schistosoma mansoni ก่อ hepatosplenomegaly ที่ชัดเจนพร้อมการสะสมของ ascitic fluid จำนวนมากใน peritoneal cavity · เมื่อดูด้วยตาเปล่า liver ประดับด้วย granuloma สีขาวที่เรียกว่า pseudotubercle</b> ${S.mu}</li>
 <li>ตำแหน่งอื่น: <b>แม้ egg Schistosoma mansoni ถูกวางใน bowel เป็นหลัก egg อาจปรากฏใน spinal cord, lung และตำแหน่งอื่น โดยเกิดกระบวนการ fibrosis คล้ายกันในแต่ละตำแหน่ง · ปัญหาทาง neurologic ที่รุนแรงตามมาเมื่อ egg ถูกวางใน spinal cord กับ brain</b> ${S.mu}</li>
 <li>และชื่อที่ต้องจำ: <b>ใน schistosomiasis ที่ถึงแก่ชีวิตจาก Schistosoma mansoni fibrous tissue ที่ตอบสนองต่อ egg ใน liver ล้อมรอบ portal vein เป็นชั้นหนาที่เห็นได้ด้วยตาเปล่า เรียกว่า clay pipestem fibrosis</b> ${S.mu}</li>
 <li>และรูปที่พบมากที่สุดของ neuroschistosomiasis: <b>Schistosoma mansoni เป็นเหตุของ schistosomal myeloradiculopathy ที่มีรายงานบ่อยที่สุดทั่วโลก ซึ่งเป็นรูปหนึ่งที่รุนแรงที่สุดของ schistosomiasis และพยากรณ์โรคขึ้นกับการ diagnose และรักษาเร็วเป็นสำคัญ</b> ${S.mu}</li></ul>
 <h3>Diagnosis</h3><ul>
 <li>วิธีหลัก: <b>diagnose schistosomiasis มักทำโดยแสดง egg ที่เป็นลักษณะเฉพาะใน feces · การส่อง stool พบ egg สีทองขนาดใหญ่ที่มี lateral spine แหลม · เทคนิคทำให้เข้มข้นอาจจำเป็นเมื่อ infection เบา</b> ${S.mu}</li>
 <li>และวิธีที่เห็นรอย: <b>ด้วย rectal biopsy แพทย์เห็นรอย egg ที่ worm วางไว้ใน rectal vessel ได้</b> ${S.mu}</li>
 <li>การวัดปริมาณ: <b>การนับจำนวน egg ที่ออกมาใน stool มีประโยชน์ในการประเมินความรุนแรงของ infection และในการติดตามการตอบสนองต่อการรักษา</b> ${S.mu}</li>
 <li>serology: <b>มีให้ใช้แต่ส่วนใหญ่มีค่าเพื่อการระบาดวิทยาเท่านั้น · การพัฒนาการตรวจใหม่ที่ใช้ antigen จำเพาะระยะอาจแยก disease ที่ active จาก inactive ได้ จึงมีประโยชน์ทางคลินิกมากขึ้น</b> ${S.mu}</li>
 <li>antigen ใน urine: <b>antigen สองตัวที่ตรวจพบใน urine ของ patient schistosomiasis คือ circulating anodic antigen กับ circulating cathodic antigen เป็นเป้าของ point of care diagnosis โดยเฉพาะการตรวจ infection Schistosoma mansoni</b> ${S.mu}</li>
 <li>และ<b>มีชุด lateral flow สำหรับตรวจ circulating cathodic antigen ขายอยู่และใช้กันกว้างในงานศึกษาในแอฟริกากับบราซิล แต่ยังไม่ได้รับอนุมัติจาก FDA</b> ${S.mu}</li>
 <li>NAAT: <b>มีความสนใจใช้ NAAT ตรวจ DNA ของ schistosome ที่ไม่อยู่ในเซลล์จากตัวอย่าง plasma, blood, saliva และ urine · การตรวจระดับโมเลกุลพิสูจน์แล้วว่า sensitive สูงและเหมาะกับการสำรวจทางระบาดวิทยาในพื้นที่ที่ความเข้มข้นต่ำ แต่ต้นทุนเครื่องมือกับน้ำยายังเป็นปัญหาสำหรับ point of care</b> ${S.mu}</li></ul>
 <h3>Treatment and the resistance worry</h3><ul>
 <li>drug: <b>drug ที่เลือกคือ praziquantel โดยมี oxamniquine เป็นทางเลือก</b> ${S.mu}</li>
 <li>ข้อจำกัดที่ต้องเข้าใจ: <b>anthelmintic therapy อาจหยุดการวาง egg แต่ไม่มีผลต่อ lesion ที่เกิดจาก egg ที่ถูกวางใน tissue ไปแล้ว</b> ${S.mu}</li>
 <li>และระยะเฉียบพลัน: <b>schistosomal dermatitis กับ Katayama syndrome รักษาได้ด้วยการให้ antihistamine กับ corticosteroid</b> ${S.mu}</li>
 <li>การควบคุม: <b>การให้ความรู้เรื่องวงจรชีวิตของ worm เหล่านี้และการควบคุม snail ด้วย molluscicide เป็นสิ่งจำเป็น · sanitation ที่ดีขึ้นและการควบคุมการถ่าย feces ของคนเป็นเรื่องสำคัญ</b> ${S.mu}</li>
 <li>สัญญาณที่น่ากังวล: <b>การรักษาด้วย praziquantel ให้อัตราหายต่ำในบางพื้นที่ ซึ่งทำให้เกิดความกังวลเรื่อง resistance ที่กำลังเกิดต่อ agent สำคัญนี้</b> ${S.mu}</li>
 <li>และทางที่กำลังพัฒนา: <b>การเพิ่ม artemether ซึ่งเป็น antimalarial ร่วมกับ praziquantel แสดงฤทธิ์ที่ดีขึ้นต่อ Schistosoma mansoni กับ Schistosoma haematobium · ต่างจาก praziquantel คือ artemether ออกฤทธิ์ต่อ schistosome วัยอ่อนใน host จึงอาจใช้เป็น chemoprophylactic agent · การทดลอง vaccine กำลังดำเนินอยู่แต่ยังไม่พบ target antigen ที่เหมาะ</b> ${S.mu}</li></ul>
 <h3>Schistosoma japonicum — the one with the most eggs</h3><ul>
 <li>ตำแหน่ง: <b>Schistosoma japonicum อยู่ในแขนงของ superior mesenteric vein รอบ small bowel และใน inferior mesenteric vessel</b> ${S.mu}</li>
 <li>egg: <b>egg เล็กกว่า เกือบกลม และมี spine เล็ก ๆ · egg เหล่านี้ถูกสร้างในจำนวนมากกว่า egg ของ Schistosoma mansoni กับ Schistosoma haematobium</b> ${S.mu}</li>
 <li>และผลของขนาดกับจำนวน: <b>เพราะขนาด รูปร่างและจำนวนของ egg มันจึงถูกพาไปยังตำแหน่งในร่างกายมากกว่า คือ liver, lung และ brain · infection ที่มี adult Schistosoma japonicum ไม่กี่ตัวจึงรุนแรงกว่า infection ที่มี Schistosoma mansoni หรือ Schistosoma haematobium จำนวนเท่ากัน</b> ${S.mu}</li>
 <li>พื้นที่: <b>blood fluke ตะวันออกตัวนี้พบเฉพาะในจีน ฟิลิปปินส์และบนเกาะสุลาเวสีของอินโดนีเซีย · ปัญหาทางระบาดวิทยาสัมพันธ์โดยตรงกับ reservoir host ที่กว้าง ซึ่งหลายตัวเป็นสัตว์เลี้ยงคือ cat, dog, cattle, horse และ pig</b> ${S.mu}</li>
 <li>อาการ: <b>ระยะแรกคล้าย Schistosoma mansoni คือ dermatitis, allergic reaction, fever และอ่อนเพลีย ตามด้วยความไม่สบายท้องและถ่ายเหลว · Katayama syndrome ที่มาพร้อมการเริ่มวาง egg พบบ่อยกว่าใน Schistosoma japonicum</b> ${S.mu}</li>
 <li>ระยะเรื้อรัง: <b>พบ hepatosplenic disease, portal hypertension, เลือดออกจาก esophageal varices และการสะสมของ ascitic fluid บ่อย · granuloma ที่ปรากฏเป็น pseudotubercle ในและบน liver พบบ่อย ร่วมกับ clay pipestem fibrosis แบบที่กล่าวใน Schistosoma mansoni</b> ${S.mu}</li>
 <li>และที่ brain: <b>Schistosoma japonicum เกี่ยวข้องกับโครงสร้างใน brain บ่อย เมื่อ egg ไปถึง brain และเกิด granuloma รอบมัน · อาการทาง neurologic ได้แก่ ซึมลง พูดผิดปกติ ความผิดปกติของการมองเห็นและชัก</b> ${S.mu}</li>
 <li>diagnosis: <b>การส่อง stool แสดง egg สีทองขนาดเล็กที่มี spine เล็ก และ rectal biopsy มักให้ผลเช่นกัน · มี serologic test · lateral flow immunoassay ที่มุ่ง circulating anodic antigen ยังอยู่ในการพัฒนาและทดสอบสำเร็จสำหรับ diagnose Schistosoma japonicum กับ Schistosoma haematobium ในพื้นที่ที่ความเข้มข้นต่ำและใกล้ถูกกำจัด · NAAT ใช้ในการสำรวจทางระบาดวิทยา</b> ${S.mu}</li>
 <li>drug และการควบคุม: <b>drug ที่เลือกคือ praziquantel · การควบคุม Schistosoma japonicum ต้องครอบคลุม reservoir host ที่กว้าง และคำนึงว่าคนทำงานในนาข้าวกับโครงการชลประทานที่มี snail ที่ติด organism · การรักษาหมู่อาจช่วยได้</b> ${S.mu}</li></ul>`});

SEC.push({id:"schisto-haematobium",k:"d",t:"Schistosoma haematobium and cercarial dermatitis",mm:"Vesicular schistosomiasis",leg:[],
notes:()=>`<h3>Where it goes</h3><ul>
 <li>เส้นทาง: <b>หลังเจริญใน liver blood fluke เหล่านี้ย้ายไปยัง vesical, prostatic และ uterine plexus ของ venous circulation บางครั้งไปยัง portal bloodstream และพบใน venule อื่นน้อยมาก</b> ${S.mu}</li>
 <li>egg และที่พบ: <b>egg ขนาดใหญ่ที่มี terminal spine แหลมถูกวางในผนังของ bladder และบางครั้งใน uterine กับ prostatic tissue · egg ที่วางในผนัง bladder หลุดออกมาได้และพบใน urine</b> ${S.mu}</li>
 <li>พื้นที่: <b>Schistosoma haematobium พบตลอดลุ่มแม่น้ำไนล์และในหลายส่วนของแอฟริกา รวมถึงเกาะนอกชายฝั่งตะวันออก · ยังพบในเอเชียไมเนอร์ ไซปรัส โปรตุเกสตอนใต้และอินเดีย · reservoir host ได้แก่ monkey, baboon และชิมแปนซี</b> ${S.mu}</li></ul>
 <h3>Hematuria and bladder cancer</h3><ul>
 <li>ระยะแรก: <b>ระยะแรกของ infection คล้าย infection จาก Schistosoma mansoni กับ Schistosoma japonicum คือ dermatitis, allergic reaction, fever และอ่อนเพลีย</b> ${S.mu}</li>
 <li>และข้อที่ต่าง: <b>ไม่เหมือน schistosome อีกสองตัว คือ Schistosoma haematobium ก่อ hematuria, dysuria และปัสสาวะบ่อยเป็นอาการระยะแรก</b> ${S.mu}</li>
 <li>และสิ่งที่มาด้วยกัน: <b>bacteriuria มักเป็นภาวะเรื้อรังที่สัมพันธ์กับ hematuria</b> ${S.mu}</li>
 <li>ที่ผนัง bladder: <b>การวาง egg ในผนัง bladder สุดท้ายอาจทำให้เกิด scar พร้อมการเสียความจุของ bladder และการเกิด obstructive uropathy</b> ${S.mu}</li>
 <li>และข้อที่สำคัญที่สุดทางคลินิก: <b>patient ที่มี infection Schistosoma haematobium ซึ่งมี fluke จำนวนมากมักพบ squamous cell carcinoma ของ bladder · มักกล่าวกันว่าเหตุนำของ cancer ของ bladder ในอียิปต์และส่วนอื่นของแอฟริกาคือ Schistosoma haematobium</b> ${S.mu}</li>
 <li>ที่ lung: <b>granuloma กับ pseudotubercle ที่พบใน bladder พบใน lung ได้ด้วย · fibrosis ของ pulmonary bed จากการวาง egg นำไปสู่ dyspnea ไอและ hemoptysis</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li>สิ่งส่งตรวจที่ถูกต้อง: <b>การส่องตัวอย่าง urine พบ egg ขนาดใหญ่ที่มี spine ที่ปลาย · บางครั้ง bladder biopsy ช่วยตั้ง diagnosis</b> ${S.mu}</li>
 <li>และข้อยกเว้น: <b>egg Schistosoma haematobium อาจปรากฏใน stool ถ้า worm ย้ายไปยัง mesenteric vessel · มี serologic test ทั้ง antigen กับ antibody และ NAAT ด้วย</b> ${S.mu}</li>
 <li>drug: <b>drug ที่เลือกคือ praziquantel</b> ${S.mu}</li>
 <li>การควบคุม: <b>ปัจจุบันการให้ความรู้ การรักษาหมู่ที่เป็นไปได้ และการพัฒนา vaccine เป็นแนวทางที่ดีที่สุด · ปัญหาพื้นฐานคือโครงการชลประทานเช่นการสร้างเขื่อน ประชากรคนที่ย้ายถิ่น และ reservoir host หลายตัว ทำให้การป้องกันและควบคุมยากอย่างยิ่ง</b> ${S.mu}</li>
 <li>และทางเลือกใหม่: <b>รายงานเรื่องความปลอดภัยและประสิทธิภาพของ mefloquine ร่วมกับ artesunate ในการรักษา schistosomiasis จาก Schistosoma haematobium น่าสนใจมาก เมื่อพิจารณาโอกาสเกิด resistance ต่อ praziquantel ใน schistosome</b> ${S.mu}</li></ul>
 <h3>Cercarial dermatitis</h3><ul>
 <li>ตัวการ: <b>schistosome ที่ไม่ใช่ของคนหลายตัวมี cercaria ที่ไชผ่าน skin ของคนได้ ก่อ dermatitis รุนแรงที่เรียกว่า swimmer itch แต่ schistosome เหล่านี้เจริญเป็น adult worm ไม่ได้</b> ${S.mu}</li>
 <li>host ตามธรรมชาติ: <b>นกและสัตว์ที่หากินตามชายน้ำอื่นจากทะเลสาบน้ำจืดทั่วโลกและชายหาดทะเลบางแห่ง</b> ${S.mu}</li>
 <li>อาการ: <b>อาการคันรุนแรงกับ urticaria จากการไชผ่าน skin นี้อาจนำไปสู่ secondary bacterial infection จากการเกาตำแหน่งที่ติด organism</b> ${S.mu}</li>
 <li>drug: <b>การรักษาคือ trimeprazine ทางปากและการทาสารบรรเทาอาการ · เมื่อมีข้อบ่งชี้อาจให้ยานอนหลับ</b> ${S.mu}</li>
 <li>และการควบคุม: <b>ยากเพราะการย้ายถิ่นของนกและการเคลื่อนย้าย snail ที่ยังมีชีวิตจากทะเลสาบหนึ่งไปอีกแห่ง · molluscicide เช่น copper sulfate ลดประชากร snail ได้บ้าง และการเช็ด skin ให้แห้งทันทีเมื่อขึ้นจากน้ำให้การป้องกันได้บ้าง</b> ${S.mu}</li></ul>`});

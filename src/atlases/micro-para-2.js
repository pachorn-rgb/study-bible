//@include _micro-helpers.js
Object.assign(S,{mu:'<b class="sbb murray">Mu</b>'});
Object.assign(GN,{a:"Amebae",b:"Metamonada",c:"Ciliophora",d:"Intestinal sporozoa"});

/* ===================================================================
 Intestinal and urogenital protozoa — Murray ch 72.
 =================================================================== */

SEC.push({id:"ameba-bio",k:"a",t:"Entamoeba histolytica",mm:"Entamoeba",leg:[],
draw:()=>tbl(["","Entamoeba histolytica","Entamoeba coli"],[
 ["Trophozoite size","12 ถึง 50 μm","20 ถึง 30 μm"],
 ["Cyst size","10 ถึง 20 μm","10 ถึง 30 μm"],
 ["Peripheral nuclear chromatin","เป็นวงละเอียดและกระจายสม่ำเสมอ","ห drug บและเป็นก้อน"],
 ["Karyosome","อยู่กลางและคม","อยู่เยื้องศูนย์และห drug บ"],
 ["Ingested erythrocytes","มี","ไม่มี"],
 ["Number of nuclei in cyst","1 ถึง 4","1 ถึง 8"],
 ["Chromatoidal bars","ปลายมน","ปลายแตกเป็นเสี้ยนและรุ่ย"]]),
notes:()=>`<h3>Two stages only</h3><ul>
 <li><b>amoeba เป็นจุลชีพ cell เดียวที่เรียบง่าย · วงจรชีวิตค่อนข้างง่ายและแบ่งเป็นสอง stage คือ trophozoite ซึ่งเป็น stage กิน food และเคลื่อนที่ได้ และ cyst ซึ่งเป็น stage สงบ ทนทานและก่อ infection</b> ${S.mu}</li>
 <li>การเพิ่ม number: <b>ด้วย binary fission ของ trophozoite หรือด้วยการเกิด trophozoite หลายตัวภายใน cyst ที่มีหลาย nucleus ซึ่งโตเต็มที่แล้ว</b> ${S.mu}</li>
 <li>สิ่งที่พบใน stool: <b>ใน stool ที่เพิ่งถ่ายจะเห็น trophozoite ที่เคลื่อนไหว ส่วนใน stool ที่เป็นก้อนมักเห็นแต่ cyst</b> ${S.mu}</li>
 <li>และ amoeba ส่วนใหญ่ในคนเป็น commensal: <b>Entamoeba histolytica เป็น pathogen สำคัญของคน ส่วน Entamoeba polecki ก่อ disease ได้แต่แยกได้น้อยมาก</b> ${S.mu}</li>
 <li>และกลุ่มที่อยู่อิสระ: <b>Naegleria, Balamuthia และ Acanthamoeba อยู่ในดินและในบ่อ water จืดอุ่นหรือสระว่าย water และเป็น opportunistic pathogen ที่ก่อ meningoencephalitis หรือ keratitis ได้</b> ${S.mu}</li>
 <li>ข้อที่เปลี่ยนความเข้าใจเรื่องนี้: <b>ปัจจุบันทราบว่า amoeba ที่ระบุจากสัณฐานว่าเป็น Entamoeba histolytica จริง ๆ แล้วเป็นสี่ species ที่แยกจากกัน โดย species ที่ก่อ disease คือ Entamoeba histolytica และที่ไม่ก่อ disease คือ Entamoeba dispar, Entamoeba moshkovskii และ Entamoeba bangladeshi</b> ${S.mu}</li></ul>
 <h3>How it destroys tissue</h3><ul>
 <li><b>หลังถูกกิน cyst ผ่านกระเพาะ ซึ่งการสัมผัสกรดกระตุ้นการปล่อย trophozoite ที่ก่อ disease ใน duodenum</b> ${S.mu}</li>
 <li>แล้ว<b>trophozoite แบ่งตัวและทำให้เกิด necrosis เฉพาะที่อย่างกว้างขวางใน intestine ใหญ่</b> ${S.mu}</li>
 <li>เงื่อนไขที่จำเป็น: <b>การเกาะของ trophozoite กับ cell host ผ่าน galactose-inhibitable adherence protein จำเป็นต่อการสลาย cell และการเกิด necrosis</b> ${S.mu}</li>
 <li>กลไกการตายของ cell: <b>การสลาย epithelium ของ colon, neutrophil, lymphocyte และ monocyte สัมพันธ์กับการเปลี่ยนความซึมผ่านของ membrane ของ cell host จนถึงตาย ซึ่งทำให้ calcium ใน cell เพิ่มขึ้นอย่างย้อนกลับไม่ได้</b> ${S.mu}</li>
 <li>และ<b>การปล่อยสารพิษจาก neutrophil หลังมันถูกสลายอาจมีส่วนในการทำลาย tissue</b> ${S.mu}</li>
 <li>ลักษณะทาง pathology ที่ต้องจำ: <b>แผลรูปขวดที่ mucosa ของ intestine ร่วมกับ inflammation, blood ออกและ infection bacteria ซ้อน</b> ${S.mu}</li>
 <li>การลุกลาม: <b>อาจรุกล้ำเข้า mucosa ที่ลึกกว่าและลามเข้าช่องท้อง จึงกระทบอวัยวะอื่นตามมา โดยหลักคือ liver แต่ยังมี lung, brain และหัวใจ</b> ${S.mu}</li>
 <li>และข้อที่อธิบายว่าทำไมมันอยู่ที่นั่น: <b>amoeba พบเฉพาะในที่ที่มีความดัน oxygen ต่ำ เพราะมันถูกฆ่าด้วยความเข้มข้นของ oxygen ปกติ</b> ${S.mu}</li></ul>
 <h3>Epidemiology and disease</h3><ul>
 <li><b>Entamoeba histolytica กระจายทั่วโลก โดยมีอุบัติการณ์สูงสุดในเขตร้อนและกึ่งเขตร้อน · ในบางพื้นที่ประชากรถึง 50% ติด organism โดย prevalence เฉลี่ย 10% ถึง 15% ส่วนในสหรัฐอยู่ที่ 4% ถึง 5%</b> ${S.mu}</li>
 <li>แหล่ง spread ที่แท้จริง: <b>patient ปล่อยทั้ง trophozoite ที่ไม่ก่อ infection และ cyst ที่ก่อ infection ใน stool · trophozoite อยู่รอดในสิ่งแวดล้อมภายนอกหรือผ่านกระเพาะไม่ได้ ดังนั้นแหล่งปนเปื้อนหลักของ water และ food คือพาหะที่ไม่มี symptom ซึ่งปล่อย cyst</b> ${S.mu}</li>
 <li>สถานที่ที่เป็นปัญหาเป็นพิเศษ: <b>โรงพ drug บาลจิตเวช, ค่ายทหารและค่ายผู้ลี้ภัย, เรือนจำ และสถานรับเลี้ยงเด็กที่แออัด</b> ${S.mu}</li>
 <li>และพาหะเชิงกล: <b>แมลงวันและแมลงสาบเป็นพาหะเชิงกลของ cyst ได้ · water เสียที่มี cyst ปนเปื้อนระบบ water บ่อ water พุและพื้นที่เกษตรที่ใช้ของเสียจากคนเป็นปุ๋ย</b> ${S.mu}</li>
 <li>และ<b>cyst spread ได้ทาง intercourse แบบ oral-anal · spread trophozoite โดยตรงใน intercourse ทำให้เกิด cutaneous amebiasis ได้</b> ${S.mu}</li>
 <li>สามผลลัพธ์ของ infection: <b>ภาวะพาหะ, intestinal amebiasis หรือ extraintestinal amebiasis</b> ${S.mu}</li>
 <li>intestinal amebiasis: <b>ปวดท้อง, ปวดบีบ และ colitis ที่มีถ่ายเหลว · ที่รุนแรงกว่ามี stool เป็น blood หลายครั้งต่อวัน</b> ${S.mu}</li>
 <li>extraintestinal amebiasis: <b>มี symptom ทั้งระบบคือ fever, leukocytosis และหนาวสั่น · liver ถูกกระทบเป็นหลักเพราะ trophozoite ใน blood ถูกกำจัดขณะผ่านอวัยวะนี้</b> ${S.mu}</li>
 <li>และ<b>การเกิด abscess พบบ่อย โดยกลีบขวาถูกกระทบมากที่สุด · มี symptom ปวดเหนือ liver ร่วมกับ hepatomegaly และกะบังลมถูกยกขึ้น</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li><b>การพบ trophozoite และ cyst ใน stool และ trophozoite ใน tissue diagnoseinfection amoeba ได้</b> ${S.mu}</li>
 <li>แต่ต้องระวัง: <b>ต้องแยก amoeba เหล่านี้จาก amoeba ที่เป็น commensal และจาก polymorphonuclear leukocyte</b> ${S.mu}</li>
 <li>เหตุที่การส่อง stool ไม่ไวโดยธรรมชาติ: <b>protozoa มักไม่กระจายสม่ำเสมอใน specimen และ parasite รวมตัวอยู่ที่แผลใน intestine และที่ขอบของ abscess ไม่ใช่ใน stool หรือที่ใจกลางที่เนื้อตายของ abscess</b> ${S.mu}</li>
 <li>ดังนั้น<b>ต้องเก็บ stool หลาย specimen</b> ${S.mu}</li>
 <li>serology: <b>patient hepatic amebiasis แทบทุกรายและ patientdisease ใน intestine มากกว่า 80% มีผล serology เป็นบวกเมื่อมาพบแพทย์</b> ${S.mu}</li>
 <li>แต่<b>มันอาจมีประโยชน์น้อยในพื้นที่ประจำถิ่นซึ่ง prevalence ของผล serology ที่เป็นบวกสูงกว่า · และการตรวจ stool มักเป็นลบใน disease นอก intestine</b> ${S.mu}</li>
 <li>วิธีใหม่: <b>การตรวจ antigen ใน stool, PCR และ DNA probe ที่แยกสายพันธุ์ก่อ disease ออกจาก Entamoeba dispar กับ Entamoeba moshkovskii ซึ่งมีขายแล้ว</b> ${S.mu}</li>
 <li>treatment: <b>amebiasis เฉียบพลันรุนแรงใช้ metronidazole แล้วตามด้วย iodoquinol, diloxanide furoate หรือ paromomycin</b> ${S.mu}</li>
 <li>และ<b>ภาวะพาหะกำจัดได้ด้วย iodoquinol, diloxanide furoate หรือ paromomycin</b> ${S.mu}</li>
 <li>การควบคุม: <b>sanitation ที่เพียงพอ, การให้ความรู้เรื่องทาง spread, การเติม chlorine และการกรอง water</b> ${S.mu}</li>
 <li>และคำแนะนำสำหรับผู้เดินทาง: <b>เลี่ยงการดื่ม water รวมถึง water แข็ง, เลี่ยงผลไม้ที่ไม่ปอกเปลือกและผักดิบ, ต้ม water และล้างผลไม้กับผักให้สะอาดก่อนกิน</b> ${S.mu}</li></ul>`});

SEC.push({id:"giardia",k:"b",t:"Giardia duodenalis",mm:"Giardia",leg:[],
notes:()=>`<h3>The organism</h3><ul>
 <li><b>พบทั้งรูป cyst และ trophozoite ใน stool ของผู้ติด organism</b> ${S.mu}</li>
 <li>สัณฐานของ trophozoite: <b>drug ว 9 ถึง 12 μm กว้าง 5 ถึง 15 μm มี flagella, มี nucleus สองอันที่มี karyosome ใหญ่อยู่กลาง, มี ventral sucking disk ขนาดใหญ่สำหรับเกาะ villi ของ intestine และมี parabasal body รูปรี drug วสองอันใต้ nucleus</b> ${S.mu}</li>
 <li>และภาพจำที่ Murray ใช้: <b>สัณฐานทำให้ดูเหมือน trophozoite กำลังมองย้อนกลับมาที่ผู้ส่อง</b> ${S.mu}</li>
 <li>cyst: <b>เล็กกว่า คือ drug ว 8 ถึง 12 μm กว้าง 7 ถึง 10 μm และมี nucleus กับ parabasal body</b> ${S.mu}</li></ul>
 <h3>Infection</h3><ul>
 <li><b>infection เริ่มจากการกิน cyst · ปริมาณต่ำสุดที่ก่อ infection ในคนประมาณ 10 ถึง 25 cyst</b> ${S.mu}</li>
 <li>แล้ว<b>กรดในกระเพาะกระตุ้นการออกจาก cyst โดยปล่อย trophozoite ใน duodenum และ jejunum ซึ่งมันเพิ่ม number ด้วย binary fission</b> ${S.mu}</li>
 <li>และ<b>trophozoite เกาะ villi ของ intestine ด้วย ventral sucking disk ที่เด่นชัด</b> ${S.mu}</li>
 <li>สิ่งที่เห็นและไม่เห็น: <b>ปลาย villi อาจดูแบนลง และอาจเห็น inflammation ของ mucosa ร่วมกับ hyperplasia ของ lymphoid follicle แต่ไม่มี necrosis ของ tissue ที่ชัดเจน · และ spread ออกนอก gastrointestinal tract พบน้อยมาก</b> ${S.mu}</li></ul>
 <h3>Where it is caught</h3><ul>
 <li><b>Giardia กระจายทั่วโลก และมีการกระจายแบบป่าในลำธาร ทะเลสาบและแหล่งพักตากอากาศบนภูเขาหลายแห่ง ซึ่งคงอยู่ในสัตว์ที่เป็นแหล่งรังเช่น beaver และ muskrat</b> ${S.mu}</li>
 <li>ทางได้รับ: <b>การดื่ม water ปนเปื้อนที่บำบัดไม่พอ, การกินผักหรือผลไม้ดิบที่ปนเปื้อน หรือ spread จากคนสู่คนทาง fecal-oral หรือ oral-anal</b> ${S.mu}</li>
 <li>และข้อที่สำคัญที่สุดทางสาธารณสุข: <b>stage cyst ทนความเข้มข้นของ chlorine ที่ 1 ถึง 2 ส่วนในล้านส่วนซึ่งใช้ในโรงบำบัด water ส่วนใหญ่ · การบำบัด water ที่เพียงพอจึงต้องมีทั้งสารเคมีและการกรอง</b> ${S.mu}</li>
 <li>ปัจจัยเสี่ยง: <b>sanitation ที่ไม่ดี, การเดินทางไปพื้นที่ประจำถิ่น, การดื่ม water ที่บำบัดไม่พอเช่นจากลำธารบนภูเขา, สถานรับเลี้ยงเด็ก และ intercourse แบบ oral-anal</b> ${S.mu}</li></ul>
 <h3>The illness</h3><ul>
 <li><b>infection อาจเป็นภาวะพาหะที่ไม่มี symptom ซึ่งพบราว 50% ของผู้ติด organism หรือเป็น disease ที่มี symptom ตั้งแต่ถ่ายเหลวอย่างอ่อนถึง malabsorption syndrome ที่รุนแรง</b> ${S.mu}</li>
 <li>stage ฟักตัว: <b>1 ถึง 4 สัปดาห์ โดยเฉลี่ย 10 วัน</b> ${S.mu}</li>
 <li>symptom: <b>เริ่มฉับพลัน มีถ่ายเหลวเป็น water ที่มีกลิ่นเหม็น, ปวดบีบท้อง, ท้องอืด และ steatorrhea</b> ${S.mu}</li>
 <li>และข้อที่สอดคล้องกับการไม่ทำลาย tissue: <b>แทบไม่พบ blood และหนองใน stool</b> ${S.mu}</li>
 <li>การหาย: <b>มักหายเองหลัง 10 ถึง 14 วัน แม้อาจเกิด disease เรื้อรังที่กลับเป็นซ้ำหลายครั้ง</b> ${S.mu}</li>
 <li>และกลุ่มที่เป็นปัญหาเป็นพิเศษ: <b>ผู้ที่พร่อง immunoglobulin A และผู้ที่มี intestinal diverticula</b> ${S.mu}</li></ul>
 <h3>Diagnosis and treatment</h3><ul>
 <li>ข้อที่ต้องจำเวลาสั่งตรวจ: <b>การขับ Giardia เกิดเป็นช่วง โดยวันหนึ่งพบ organism มากและวันถัดไปพบน้อยหรือไม่พบเลย</b> ${S.mu}</li>
 <li>ดังนั้น<b>แพทย์ไม่ควรยอมรับผล stool ลบครั้งเดียวว่าเป็นหลักฐานว่า patient ไม่มี parasite ใน intestine · ควรตรวจ stool วันละหนึ่ง specimen เป็นเวลาสามวัน</b> ${S.mu}</li>
 <li>ถ้ายังเป็นลบแต่ยังสงสัยมาก: <b>เก็บเพิ่มด้วยการดูด duodenum, Entero-Test หรือ string test หรือการ biopsy intestine เล็กส่วนบน</b> ${S.mu}</li>
 <li>การตรวจ antigen: <b>countercurrent immunoelectrophoresis, enzyme immunoassay, immunochromatographic assay และ immunofluorescent staining · sensitivity 88% ถึง 98% และ specificity 87% ถึง 100%</b> ${S.mu}</li>
 <li>และข้อสรุปที่ชัด: <b>มีงานตีพิมพ์ number มากที่แสดงว่าวิธี immunoassay ไวกว่าการส่อง stool ตามปกติในการตรวจ Giardia</b> ${S.mu}</li>
 <li>วิธีอณู: <b>multiplex nucleic acid amplification test panel ได้รับการรับรอง โดยมี sensitivity 98% ถึง 100% และ specificity 99%</b> ${S.mu}</li>
 <li>treatment: <b>drug ที่เลือกคือ metronidazole หรือ nitazoxanide · alternative คือ furazolidone, tinidazole, paromomycin, albendazole และ quinacrine</b> ${S.mu}</li>
 <li>และ<b>ต้องกำจัด organism ทั้งในพาหะที่ไม่มี symptom และใน patient</b> ${S.mu}</li></ul>`});

SEC.push({id:"dient-trich",k:"b",t:"Dientamoeba fragilis and Trichomonas vaginalis",mm:"Dientamoeba · Trichomonas",leg:[],
notes:()=>`<h3>Dientamoeba fragilis</h3><ul>
 <li><b>เดิมถูกจัดเป็น amoeba แต่โครงสร้างภายในของ trophozoite เป็นแบบ Metamonada</b> ${S.mu}</li>
 <li>และ<b>พบ stage cyst ในคนแล้ว แต่บทบาทของมันใน spread ยังไม่ชัด</b> ${S.mu}</li>
 <li>สมมติฐาน spread ที่น่าสนใจ: <b>ผู้สังเกตบางคนเชื่อว่า organism ถูกพาจากคนสู่คนภายในเปลือกที่ปกป้องของ eggworm เช่น egg ของ Enterobius vermicularis ซึ่งคือ pinworm</b> ${S.mu}</li>
 <li>และ<b>spread ทาง fecal-oral และ oral-anal เกิดขึ้นจริง</b> ${S.mu}</li>
 <li>symptom: <b>ส่วนใหญ่ไม่มี symptom โดยตั้งรังที่ cecum และ colon ส่วนบน · บางรายมีปวดท้อง, ท้องอืด, ถ่ายเหลวเป็นช่วง, เบื่อ food และ water หนักลด</b> ${S.mu}</li>
 <li>และ<b>ไม่มีหลักฐานการรุกล้ำ tissue แม้จะเกิดการระคายเคืองของ mucosa</b> ${S.mu}</li>
 <li>สัณฐาน: <b>trophozoite เล็กคือ 5 ถึง 12 μm มี nucleus หนึ่งหรือสองอัน และ karyosome ที่อยู่กลางประกอบด้วยเม็ดแยกกันสี่ถึงหกเม็ด</b> ${S.mu}</li>
 <li>และข้อที่ต้องรู้เวลาสั่งตรวจ: <b>การขับ parasite อาจผันผวนมากในแต่ละวัน จึงอาจต้องเก็บ stool หลาย specimen และการตรวจ stool หลังให้ drug ระบายอาจมีประโยชน์</b> ${S.mu}</li>
 <li>treatment: <b>มีการใช้ drug หลายตัวโดยได้ผลต่างกันคือ doxycycline, iodoquinol, metronidazole, paromomycin และ secnidazole · แต่ยังไม่มีข้อสรุปว่าแนวทางใดดีที่สุด</b> ${S.mu}</li></ul>
 <h3>Trichomonas vaginalis</h3><ul>
 <li>ข้อที่ต้องแยกให้ชัด: <b>Trichomonas vaginalis ไม่ใช่ protozoa ของ intestine แต่เป็นสาเหตุของ infection ที่ urogenital tract</b> ${S.mu}</li>
 <li>การเคลื่อนที่: <b>อาศัย cilia สี่เส้นและ undulating membrane สั้น</b> ${S.mu}</li>
 <li>และข้อที่สำคัญที่สุด: <b>Trichomonas vaginalis อยู่ในรูป trophozoite เท่านั้น และพบใน urethra กับ vagina ของ women และใน urethra กับ prostate ของ men</b> ${S.mu}</li>
 <li>spread: <b>ทั่วโลก โดยทางหลักคือ intercourse · บางครั้ง spread ทางของใช้เช่นของใช้ในห้อง water และเสื้อผ้า แม้จะถูกจำกัดด้วยความไม่ทนทานของ trophozoite</b> ${S.mu}</li>
 <li>และ<b>infant อาจติด organism จากการผ่านช่องคลอดที่ติด organism ของ mother</b> ${S.mu}</li>
 <li>prevalence ในประเทศพัฒนาแล้ว: <b>5% ถึง 20% ใน women และ 2% ถึง 10% ใน men</b> ${S.mu}</li>
 <li>ใน women: <b>ส่วนใหญ่ไม่มี symptom หรือมีตกขาวเป็น water ปริมาณน้อย · vaginitis อาจเกิดร่วมกับ inflammation และการกร่อนของเยื่อบุที่กว้างขึ้น ซึ่งสัมพันธ์กับ symptom คัน แสบ และ urine เจ็บ</b> ${S.mu}</li>
 <li>และผลต่อการตั้งครรภ์: <b>สัมพันธ์กับถุง water คร่ำแตกก่อนกำหนด, คลอดก่อนกำหนด, ผลการตั้งครรภ์ที่ไม่ดีอื่น และ infection ที่ปลายช่องคลอดหลังตัดมดลูก</b> ${S.mu}</li>
 <li>ใน men: <b>ส่วนใหญ่เป็นพาหะที่ไม่มี symptom ซึ่งเป็นแหล่ง organism สำหรับ infection ใน women · บางครั้งมี urethritis, prostatitis และปัญหาอื่นของทางเดิน urine</b> ${S.mu}</li>
 <li>และใน infant แรกเกิด: <b>มีรายงานว่า Trichomonas vaginalis เป็นสาเหตุของ pneumonia และ conjunctivitis ใน infant แรกเกิด</b> ${S.mu}</li>
 <li>diagnosis: <b>การส่อง microscope ตกขาวจากช่องคลอดหรือ urethra หา trophozoite ที่เป็นลักษณะเฉพาะ เป็นวิธีที่เลือก · ดูได้ทั้ง smear ที่ stain Giemsa หรือ Papanicolaou และที่ไม่ stain</b> ${S.mu}</li>
 <li>และ<b>ผลตรวจดีขึ้นได้ด้วย culture ซึ่งไว 93% หรือ monoclonal fluorescent antibody staining ซึ่งไว 86% · และมี nucleic acid probe assay ขายแล้ว</b> ${S.mu}</li>
 <li>treatment: <b>drug ที่เลือกคือ metronidazole · ต้อง treat คู่นอนทั้งชายและหญิงเพื่อกัน infection ซ้ำ</b> ${S.mu}</li>
 <li>และ<b>มีรายงานการดื้อ metronidazole ซึ่งอาจต้อง treat ซ้ำด้วยขนาดสูงขึ้น · tinidazole ได้รับการรับรองและใช้เป็น drug ลำดับแรกหรือในรายที่ดื้อได้</b> ${S.mu}</li>
 <li>และข้อสำคัญในการกำจัด disease: <b>การกำจัดการเป็นพาหะใน men เป็นสิ่งชี้ขาด</b> ${S.mu}</li></ul>`});

SEC.push({id:"balantidium",k:"c",t:"Neobalantidium coli",mm:"Neobalantidium",leg:[],
notes:()=>`<h3>The only ciliate that infects us</h3><ul>
 <li><b>Neobalantidium coli เป็น parasite ใน Ciliophora ตัวเดียวของคน</b> ${S.mu}</li>
 <li>การเคลื่อนที่: <b>อาศัยการเคลื่อนไหวที่ประสานกันของแถวโครงสร้างคล้ายขนคือ cilia</b> ${S.mu}</li>
 <li>โครงสร้างที่ต้องจำ: <b>มีปากดั้งเดิมคล้ายกรวยเรียกว่า cytostome, มี nucleus ใหญ่และเล็กที่เกี่ยวข้องกับการสืบพันธุ์, มี food vacuole และมี contractile vacuole สองอัน</b> ${S.mu}</li>
 <li>disease: <b>คล้าย amebiasis · symptom คือปวดท้อง, กดเจ็บ, ปวดเบ่ง, คลื่นไส้, เบื่อ food, stool เป็น water ที่มี blood และหนอง และแผลที่ mucosa ของ intestine · infection นอก intestine พบน้อยมาก</b> ${S.mu}</li>
 <li>แหล่งรัง: <b>กระจายทั่วโลก โดย pig และลิงเป็นแหล่งรังที่สำคัญที่สุด</b> ${S.mu}</li>
 <li>spread: <b>ทาง fecal-oral · การระบาดสัมพันธ์กับการปนเปื้อนแหล่ง water ด้วย stoolpig และมีการระบาดที่เชื่อว่า spread จากคนสู่คน</b> ${S.mu}</li>
 <li>และปัจจัยเสี่ยง: <b>การสัมผัส pig และ hygiene ที่ต่ำกว่ามาตรฐาน</b> ${S.mu}</li>
 <li>diagnosis: <b>การส่อง stool หา trophozoite และ cyst</b> ${S.mu}</li>
 <li>treatment: <b>drug ที่เลือกคือ tetracycline โดยมี iodoquinol และ metronidazole เป็น alternative</b> ${S.mu}</li>
 <li>และการป้องกัน: <b>hygiene ส่วนบุคคล, treatment สภาพ sanitation และการเฝ้าระวัง stoolpig อย่างระมัดระวัง</b> ${S.mu}</li></ul>`});

SEC.push({id:"coccidia",k:"d",t:"The intestinal coccidia",mm:"Sporozoa",leg:[],
draw:()=>tbl(["Organism","Disease","Treatment"],[
 ["Cystoisospora belli","เป็น coccidia ของ epithelium intestine · ก่อ malabsorption syndrome · disease พบบ่อยใน patient AIDS และมีรายงานบ่อยขึ้นทั้งในคนแข็งแรงและผู้ที่ immunocompromised","trimethoprim-sulfamethoxazole เป็น treatment ที่เลือก"],
 ["Sarcocystis","ตรวจพบใน stool ได้ · คลื่นไส้ ปวดท้องและถ่ายเหลวหลังกินเนื้อที่ติด organism · infection ที่กล้ามเนื้อเกิดได้ถ้ากิน sporocyst · แยกได้จาก pig และวัว","ไม่มี treatment ที่ทราบสำหรับ sarcocystosis ทั้งที่ intestine และที่กล้ามเนื้อในคน"],
 ["Cryptosporidium","ก่อ disease ใน intestine มักเป็น enterocolitis ที่หายเอง โดยถ่ายเหลวเป็น water ไม่มี blood · Cryptosporidium hominis และ Cryptosporidium parvum ก่อ infection ในคนส่วนใหญ่ · Cryptosporidium ubiquitum และ Cryptosporidium felis เป็น pathogen ที่กำลังอุบัติ","ยังไม่มี treatment ที่ได้ผลกว้างในผู้ที่ immunocompromised · nitazoxanide ได้รับการรับรองสำหรับผู้ที่ immunity ปกติอายุเกิน 12 เดือน"],
 ["Cyclospora cayetanensis","disease หายเองในผู้ที่ immunity ปกติ แต่ยืดเยื้อในผู้ติด organism HIV · ได้รับ organism จาก water ที่ปนเปื้อน · การระบาดในสหรัฐสัมพันธ์กับการกินผลไม้และผักที่ปนเปื้อน","treat ด้วย trimethoprim-sulfamethoxazole ได้ผลพอสมควร"]]),
notes:()=>`<h3>What they have in common</h3><ul>
 <li><b>Sporozoa เป็นกลุ่มใหญ่มากของ protozoa ที่เรียกว่า Apicomplexa หรือ Coccidia</b> ${S.mu}</li>
 <li>และสิ่งที่ทุกตัวมีร่วมกัน: <b>การสืบพันธุ์ทั้งแบบไม่อาศัยเพศคือ schizogony และแบบอาศัยเพศคือ gametogony และการใช้ host สลับกัน</b> ${S.mu}</li>
 <li>สี่สกุลใน intestine: <b>Cystoisospora belli, Sarcocystis, Cryptosporidium และ Cyclospora cayetanensis</b> ${S.mu}</li></ul>
 <h3>Diagnosis</h3><ul>
 <li><b>Cystoisospora belli diagnose ได้ดีที่สุดจากการตรวจตะกอน stool ที่เข้มข้นแล้วอย่างระมัดระวัง</b> ${S.mu}</li>
 <li><b>sporocyst ของ Sarcocystis ตรวจพบได้ใน stool คน</b> ${S.mu}</li>
 <li><b>Cryptosporidium ตรวจพบได้ใน stool ที่ไม่ได้เข้มข้นจากผู้ที่ immunocompromised และถ่ายเหลว</b> ${S.mu}</li>
 <li><b>cyclosporiasis diagnose จากการพบ oocyst ใน stool ด้วย microscope</b> ${S.mu}</li>
 <li>และ<b>ทั้ง Cryptosporidium และ Cyclospora diagnose ด้วย PCR ได้</b> ${S.mu}</li>
 <li>ข้อที่ต้องย้ำอีกครั้ง: <b>ต้องสั่ง stain acid-fast ให้ชัดเจน เพราะคำสั่งตรวจ ova and parasite ตามปกติไม่รวม stain พิเศษเหล่านี้</b> ${S.mu}</li></ul>
 <h3>Where protozoa of the gut spread</h3><ul>
 <li><b>protozoa เหล่านี้ spread ทาง fecal-oral</b> ${S.mu}</li>
 <li>และในสหรัฐ: <b>spread ของ protozoa ใน intestine เป็นปัญหาเป็นพิเศษในสถานรับเลี้ยงเด็ก ซึ่งมีการระบาดของถ่ายเหลวจาก Giardia หรือ Cryptosporidium ที่ถูกบันทึกไว้หลายครั้ง</b> ${S.mu}</li>
 <li>และในที่อื่นของโลก: <b>spread ของ infection protozoa ใน intestine ควบคุมได้บางส่วนด้วย sanitation ที่ดีขึ้นและการเติม chlorine กับการกรอง water แต่อาจทำได้ drug กหรือทำไม่ได้ในประเทศกำลังพัฒนาหลายแห่ง</b> ${S.mu}</li></ul>`});

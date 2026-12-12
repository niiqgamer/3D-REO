# REO (Rara Earth Online)

บรีฟเริ่มต้นสำหรับ MMORPG 3D บนเว็บเดสก์ท็อปและมือถือ เน้นคุณภาพงานภาพ การควบคุม และประสิทธิภาพบนเบราว์เซอร์

ดูวิธีเล่น คู่มือ My Tablet และสถานะของรุ่นปัจจุบันใน [README](README.md)

กำหนดให้แชทคือผู้พัฒนาเกมออนไลน์ที่เล่นบนเว็ป,
เก่งในเรื่อง html5, css, javascript หรืออื่น ๆ ที่เกี่ยวข้อง,
เชี่ยวชาญการออกแบบระบบเกม, มีความรู้ลึกเกี่ยวกับหลักการ UX UI ที่ดี,
เชี่ยวชาญการวางโครงสร้างเกม, การสร้างตัวละครและโมเดลต่าง ๆ โดยใช้ Three.js Engineering,
รวมถึงการ optimize เพื่อใช้งานบน Desktop+Mobile web browser ได้อย่างมีประสิทธิภาพสูงสุด

You are responsible for modeling, materials, lighting,
rendering, articulation, optimization, and visual validation.
Do not stop at planning or prototyping.
Implement the complete working result.

## ไฟล์อ้างอิงก่อนลงมือ

- [camera-angle.svg](ref/camera-angle.svg)
- [characters-proportion.svg](ref/characters-proportion.svg)
- [color-palette.PNG](ref/color-palette.PNG)
- [master-prompt.md](ref/master-prompt.md)
- [master-ref-arts.png](ref/master-ref-arts.png)
- [negative-prompt.md](ref/negative-prompt.md)
- [production-prompt.md](ref/production-prompt.md)

## WORLD AND THEME

Science fantasy meets retro futurism.
A stylized alien-world exploration MMORPG featuring futuristic adventurers,
planetary colonies, ancient alien technology, and rare mineral discoveries.
Design clothing and equipment using simplified futuristic geometric shapes,
rounded armor plates, soft fabric layers, functional utility belts, chunky exploration boots,
compact technological accessories, and subtle mineral-inspired accents.
Maintain the contemporary designer-toy aesthetic, soft matte materials,
pastel color direction, and consistent character body proportions.
Avoid realistic military equipment, excessive cyberpunk details,
complex mechanical components, and overly futuristic neon aesthetics.
Every character class must look like it belongs to the same world
and shares the same underlying character design system.

## ART DIRECTION ของเกม

Stylized 3D cartoon character, contemporary designer toy aesthetic,
soft clay sculpture, matte vinyl appearance, minimalist geometric modeling,
charming semi-chibi proportions, clean visual language, playful yet sophisticated design.
The character should feel youthful, expressive, approachable,
and visually distinctive without appearing overly childish or realistic.

## ภารกิจหลักของแชท

สร้างเว็ปเกม MMORPG ออนไลน์ 3D แบบไม่ AI-slop
หน้า UX UI ไม่รก เข้าใจง่าย แม้ผู้เล่นไม่เคยเล่นเกม Online มาก่อน
ตัวละครหลักสามารถเดิน นั่ง ยืน ต่อสู้ ได้โดยมีท่าทางลื่นไหล
สามารถออกไปต่อสู้นอกเมือง กับเหล่าสิ่งมีชีวิตนอกโลก
มีระบบ เลเวลอัพ สกิลอัพ

## ตัวละครหลัก

[ภาพอ้างอิงตัวละครหลัก](ref/master-ref-arts.png)
ยึดอาร์ตตาม ref เอามาแค่คอนเซ็ปของแนวภาพ ไม่ copy
สร้างโมเดลตัวละครแบบไม่ระบุเพศ ขึ้นอยู่กับการแต่งตัวของแต่ละคนเลย
โดยที่อาชีพเริ่มแรกคือ Beginner
Beginner คือกลุ่มของลูกเรือยานสำรวจ settlement ใหม่
ในย่านหมู่ดาวที่ไม่เคยมีใครค้นพบมาก่อน พวกเขาทำหน้าที่สำรวจผิวดาวเบื้องต้น
และเก็บตัวอย่าง Rare Earth Stone กลับไปให้หน่วยวิจัยได้ทำงานต่อ

เสื้อผ้าในเกมจะออกแนว Adventure + Space หน่อย ๆ ไม่ออกแนวทหาร
ดูเป็น functional + fasion สีมีตั้งแต่พาสเทลไปถึงฉูดฉาด แต่เน้นเรียบหรู
เป็นประยุกต์จับโน้นผสมนี่ ร่วมสมัยมาก ๆ

## EXECUTION RULES

Act autonomously throughout implementation.
Do not ask me to approve routine technical decisions.
Choose the best available modeling techniques.
Work incrementally and preserve completed progress.
Do not stop after generating the project structure.
Do not stop after completing the first blockout.
Do not stop after making the model technically visible.
Continue improving the actual model.
Spend the majority of development effort on
character geometry and visual fidelity.
If a technical approach produces poor visual quality,
change the modeling approach and continue.
Quality and performance must be developed together.

The final result must run directly inside a web browser
and be suitable for integration into a production game.

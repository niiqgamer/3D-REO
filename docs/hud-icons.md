# ไอคอนสนามและ My Tablet

[ไฟล์ที่เกมโหลด](../public/hud-icons.png) เป็น PNG โปร่งใส 512 × 512 พิกเซล แบ่งเป็น 16 ช่อง ขนาด 128 × 128 พิกเซล `hudIcon` ใน [icons.js](../src/icons.js) อ่านตามลำดับซ้ายไปขวาแล้วลงแถวถัดไป

| แถว | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| 1 | tent | menu | bag | settings |
| 2 | character | skills | quest | party |
| 3 | guild | sun | moon | wind |
| 4 | clear | rain | snow | palette |

ใช้ ImageGen ในตัว โดยอ้างอิงภาพตามลำดับจาก [Pioneer Vest](../public/item-pioneer-vest.png), [Pulse Reader](../public/item-pulse-reader.png), [Orbit Shell](../public/item-orbit-shell.png) และ [ชุดสี REO](../ref/color-palette.PNG) จัดกึ่งกลางตามขอบวัตถุแต่ละชิ้นก่อนลดขนาดลงช่องจริง ตรวจบน [HUD กลางคืน](explorer-hud.webp) และ [My Tablet](explorer-grip.webp) แล้ว

## พรอมป์ต์ที่ใช้สร้างชุดในเกม

```text
Style transfer. Rebuild the inventory artwork in references 1–3 as a single production sprite atlas for Rara Earth Online, an exploration game on an unfamiliar planet. First three images are exact art direction for the whole atlas (retro space vest, scanner, helmet); the fourth is the palette ONLY. Keep the distinctive aesthetic of their miniature industrial design, rounded yet precise geometric panels, recessed detailing, fine bevels and softly sculpted matte vinyl surface. Very restrained, sophisticated, not babyish. Use dusty cream, muted lilac and dark plum as core colors, with a tiny desaturated coral, butter or pale cyan detail. Soft diffuse studio shading, velvet matte, very little shine. Harmonize all icons as a matching astronaut's kit. Aim for legibility when tiny. No generic emojis. No fantasy medieval symbols. No glossy plastic, no neon, saturated rainbow or shiny gold.
Strict square uniform 4 by 4 GRID OF SIXTEEN CUTOUTS, transparent background. No lines, tiles, discs, backdrop, scenery, borders, cast shadows or text. Each object occupies 73% of its own invisible square cell with generous space on all sides. Evenly spaced centers at 12.5%, 37.5%, 62.5%, 87.5% of the whole canvas in both axes. Each of the following is a separate icon in this exact order left to right:
Row 1: 1 a squat domed space expedition tent in cream with coral top, plum base ribs and arched door; 2 four miniature raised lavender and plum keys arranged as a 2 by 2 apps symbol; 3 compact astronaut backpack matching the cream vest, plum panels, coral pocket and a tiny blue clasp; 4 a thick lavender eight-tooth mechanical settings gear with recessed plum and cyan center.
Row 2: 5 empty bubble astronaut helmet from reference 3; 6 a sculpted lavender four-point sparkle with a smaller butter-yellow inset four-point sparkle for the skill; 7 a coral research field journal with pale blue diamond clasp and lavender bookmark; 8 two small simplified astronaut busts with blue and violet visors, one behind the other to represent party.
Row 3: 9 a space agency guild insignia, plum hexagon shield, ivory orbital ring around small coral planet; 10 matte butter-yellow sun with chunky short terracotta rays; 11 cream crescent moon with lavender crater impressions; 12 two sweeping pale turquoise wind gusts trailing a small lilac leaf.
Row 4: 13 tiny cream cloud backed by pale yellow sun, 14 muted indigo cloud with three light blue raindrops, 15 icy pastel blue bevelled snowflake, 16 a miniature fan of three physical paint swatches in coral lavender and muted cyan held together by a plum pivot.
No lettering. Leave all background pixels transparent.
```

## ไอคอนปุ่มแสดง/ซ่อนทางลัด

ปุ่ม `#more` ข้างแผนที่เดิมใช้ช่อง `menu` (ปุ่มสี่ช่อง) ซึ่งผู้เล่นอ่านเป็นเมนูและสับสน ตอนนี้ใช้ [hud-toggle.png](../public/hud-toggle.png) แทน เป็น PNG โปร่งใส 256 × 128 พิกเซล แบ่งสองช่อง 128 × 128: ซ้าย `show` ตาเปิด ขวา `hide` ตาปิดมีขนตา `hudIcon('show')` และ `hudIcon('hide')` ใน [icons.js](../src/icons.js) อ่านจากไฟล์นี้ด้วยคลาส `.hudIcon.toggle` ช่อง `menu` ใน `hud-icons.png` ยังอยู่แต่ไม่มีที่ใช้แล้ว

- `fieldTools` ใน [hud.js](../src/hud.js) สลับไอคอน `aria-label` และ `data-hint` พร้อมกัน: แถวทางลัดซ่อนอยู่ = ตาเปิด "แสดงทางลัด" แถวเปิดอยู่ = ตาปิด "ซ่อนทางลัด" บนพื้นส้มของสถานะ `aria-expanded` ลูกศรเล็กใต้ปุ่มและการหมุน 45° ถูกเอาออก เพราะจุดแดง `.alert` ใช้ `::after` ตัวเดียวกันจนลูกศรหายไป
- สร้างเมื่อ 14 ธันวาคม 2026 ด้วย image generation ของ Codex CLI 0.177.4 (`codex exec` แนบ `hud-icons.png`, ภาพไอเท็มสามชิ้นข้างบน และชุดสี) บนพื้นเขียว #00FF00 แล้ว key ออกพร้อม despill จัดกึ่งกลางที่ 73% ของช่องเท่าชุดเดิม ตรวจแล้วไม่เหลือพิกเซลเขียว ลองในเบราว์เซอร์ที่ 800 และ 1440 พิกเซล: ตาเปิดพร้อมจุดแดง กดแล้วแถว Character Info–Guild แสดงและเปลี่ยนเป็นตาปิด กดซ้ำแล้วกลับคืน

```text
Style transfer. Two matching production HUD icons for Rara Earth Online, an exploration game on an unfamiliar planet, made to sit beside the icons in reference 1 as one astronaut's kit. Keep the distinctive aesthetic of references 2-4: miniature industrial design, rounded yet precise geometric panels, recessed detailing, fine bevels and softly sculpted matte vinyl surface. Very restrained, sophisticated, not babyish. Use dusty cream, muted lilac and dark plum as core colors, with a tiny desaturated coral, butter or pale cyan detail. Soft diffuse studio shading, velvet matte, very little shine. Aim for legibility when tiny (it is shown at about 30 px). No generic emojis, no glossy plastic, no neon, no saturated rainbow or shiny gold.
Two icons side by side on a wide 2:1 canvas, each centred in its own half, each occupying about 73% of its half with generous space on all sides:
Left: "SHOW" - a chunky sculpted almond-shaped open eye, like a small physical visor badge: cream eyelid shell with a plum rim, a muted lilac iris with a pale cyan glint and a dark plum pupil.
Right: "HIDE" - the identical eye shell closed: the lid shut into a gentle downward curve with three short plum lashes, same cream shell and plum rim, a tiny lilac crease. Same size, same angle, clearly the same object in its second state.
Flat solid pure #00FF00 chroma background, nothing else: no lines, tiles, discs, backdrop, borders, cast shadows, text or lettering.
```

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

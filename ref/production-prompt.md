# REO Game-Ready Character Production Requirements

Use the [character master prompt](master-prompt.md) for visual direction. The [current model documentation](../README.md#โมเดล-reo--3d-v3) covers the shipped assets and export workflow.

Create a reusable modular 3D character suitable for a real-time browser-based MMORPG.

- Use a standardized master body mesh.
- Preserve identical body proportions across all character classes.
- Maintain consistent skeleton hierarchy and joint positions.
- Use clean, deformation-friendly low-poly topology.
- Maintain appropriate edge loops around shoulders, elbows, wrists, hips, knees, and ankles.
- Separate head, hair, torso clothing, gloves, lower-body clothing, footwear, weapons, and accessories into modular components.
- All interchangeable components must use the same scale, coordinate system, and attachment points.
- Use a shared humanoid skeleton wherever possible.
- Use a neutral A-pose for rigging.
- Position the character origin at ground level between both feet.
- Maintain consistent UV layout where practical.
- Prefer shared texture atlases and a limited number of materials.
- Use simple matte PBR materials.
- Avoid expensive shaders, excessive transparency, real-time hair simulation, and unnecessary geometry.

Target approximately 3,000–6,000 triangles per equipped character for the mobile variant, subject to performance testing. The REO 3D V3 reference exports contain 28,108 triangles for the full model and 5,382 for mobile. Both use the same 20-bone rig, with Y up, +Z forward, and the origin between the feet.

Provide consistent orthographic front, back, left, right, and three-quarter turnaround views.

Support eight-direction isometric rendering at 45-degree horizontal rotation intervals, using the same model, skeleton, materials, camera elevation, and lighting.

The character must support idle, walking, running, sitting, attacking, casting, hit reaction, and death animations without changing its underlying proportions.

Validate runtime performance and export the full and mobile GLBs with the project’s model tool. Use the same rig, attachment points, and clip names across both variants. Pre-rendered 2D sprite sheets are an optional use of the character assets.

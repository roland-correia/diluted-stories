# Painted views: art brief

The views behind the character (London, New York, Shanghai, Mumbai, the Cotswolds, the
seaside and the lakes) are moving from photographs to **painted scenes in the same 3D
animated-film style as the cast**, so the character belongs in them. Each scene has real
ground in the foreground, and the app stands the character on it, at the scene's scale, with
a soft shadow at their feet and light to match.

Until a view is painted, its photograph is used.

## What every scene needs

- **The same style as the characters.** Attach a character's idle picture (Amara's is a good
  one) as a style reference, so the light, colour and detail match.
- **A camera at the eye height of a standing adult**, level, looking straight ahead, with the
  horizon about a third of the way down. This is what makes a standing person look as if they
  belong in the scene.
- **Flat, empty ground across the whole bottom of the picture,** sharp and in focus, with the
  centre clear: that is where the character stands.
- **Landmarks beyond, mostly to the left and right,** so they frame the character rather than
  sit behind their head.
- **No people, no text, no logos, no signs with words.**
- **Landscape, 4:3,** at the largest size available (2000 pixels wide or more).

## Making a scene

1. Attach a character's idle picture, and paste the shared lines below, then the scene's own.
2. Check it against the list above. Make it again if the ground is not flat and clear, or the
   camera looks down or up.
3. Save it as `tools/views/raw/<view>.png`, for example `tools/views/raw/london.png`.
4. From `apps/good-call`, run:

   ```bash
   node tools/views/process.mjs
   ```

5. Build and look at it on the Profile tab with "Change view". If the character's feet are not
   quite on the ground, or they look too big or small, edit that view's numbers in
   `src/data/view-art.json` (`ground` moves the feet: larger is lower; `figure` is their
   height as a share of the picture's) and build again. `light` can warm or cool them to
   match, for example `"sepia(0.12) saturate(1.05)"` for a sunset.

### Shared lines, for every scene

```text
A background scene from a modern animated feature film, in exactly the same polished 3D style, lighting quality and level of detail as the attached character (do not include the character). Soft, warm global illumination, rich but natural colour, gentle atmospheric depth, clean appealing shapes with fine detail. Camera at the eye height of a standing adult, level, looking straight ahead, as if with a 35 mm lens; the horizon sits about one third of the way down from the top. In the foreground, wide, flat, empty ground runs across the whole bottom of the picture, sharp and in focus, where a person could stand in the centre; keep the centre of the foreground clear. The landmarks sit beyond it, mostly to the left and right, so the middle stays open. No people, no characters, no text, no logos, no signs with words. Landscape, 4:3, at the largest size available.
```

### Each scene's own lines

**london**

```text
London's South Bank at golden hour: the London Eye on the left, and across the River Thames on the right the Houses of Parliament with the Elizabeth Tower, under a warm sunset sky. The ground: the riverside promenade's pale paving stones, with a low stone river wall behind.
```

**new-york**

```text
A New York avenue in autumn at sunset: brownstones and tall brick buildings on both sides, golden trees, yellow cabs far down the street, the skyline glowing at the end of the avenue. The ground: a wide, clean sidewalk.
```

**shanghai**

```text
The Bund in Shanghai at dusk: across the Huangpu River, the Pudong skyline with the Oriental Pearl Tower on the left and glowing towers on the right, their lights reflected in the water. The ground: the Bund's broad stone promenade, with a low railing behind.
```

**mumbai**

```text
Mumbai's waterfront in warm morning light: the Gateway of India on the right, the Arabian Sea with small boats beyond, palm trees on the left. The ground: the wide stone plaza in front of the Gateway.
```

**cotswolds**

```text
A Cotswold village on a summer afternoon: honey-coloured stone cottages with climbing roses on both sides, a little arched stone bridge over a stream, rolling green hills beyond. The ground: a quiet, smooth village lane of pale stone.
```

**seaside**

```text
A British seaside on a bright summer day: a row of colourful beach huts on the left, a Victorian pier stretching out to sea on the right, gulls in a blue sky. The ground: firm, flat, golden sand.
```

**lakes**

```text
The Lake District on a calm, bright morning: a still lake with misty green fells behind, a small wooden jetty, a stone cottage on the far shore. The ground: a flat, grassy lakeside path.
```

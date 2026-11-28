# The painted cast: art brief

Good Call's characters are **painted characters**: original characters in the polished 3D style
of modern animated films, with a set of poses so they can wave, cheer, think, laugh and blink.
This page is the brief: the style, the cast, how to paint each one, and how to bring the
pictures into the app. Amara is the first, and everyone's character to begin with.

The exact prompts for every character and pose are in [character-prompts.md](character-prompts.md).
They can be painted by hand, or automatically with `tools/characters/paint.mjs` (below).

## How it works in the app

- The cast is listed in `src/lib/cast.ts`: 29 original characters. Visitors can choose 23 of them
  (8 from the start, and one more for each course they finish, wearing that course's item). The
  other 6, teenagers and children, appear only in the scenes.
- A character appears in the app once their **idle** picture is processed. Nothing breaks if only
  some are done: the scenes add other people once there are enough of an age to vary.
- The other poses are optional and can be added later. A move without a painted pose plays with
  the idle picture instead.
- **The showroom.** Left alone, the Profile stage glides in to each detail of the character
  (face, hair, top, trousers, shoes), with a caption. Each character's close-ups are listed as
  `showcase` in `src/lib/cast.ts`: where to look, in the figure's units (120 wide, 222 tall, feet
  at y 214), how close, and what to call it. Measure them on the processed idle picture. Paint at
  2000 pixels tall or more so the close-ups stay sharp.

| Pose | What it is | Where it shows |
| --- | --- | --- |
| idle | Standing, relaxed, smiling | Everywhere. **Required.** |
| blink | The idle picture with the eyes closed | A blink every few seconds |
| wave | Waving hello | The wave move on the Profile tab |
| cheer | Both fists up, delighted | Cheering, jumping and dancing; reacting to a good call |
| think | Hand on chin, curious | Reacting to the other calls in a scenario |
| laugh | Laughing, hand on chest | The laugh move |

Scene-only characters need just **idle** and **blink**.

## The style

Aim for the appeal of a big-studio animated film, in a look that is our own.

- **Appealing proportions.** A slightly large head, about a quarter of the body's height; a
  friendly, rounded shape language; clear silhouettes.
- **Eyes that carry the feeling.** Big and expressive, with bright catchlights. Expressions are
  warm and readable at a small size.
- **Rich materials.** Soft skin with natural texture and a little translucency, finely detailed
  hair, fabrics with visible weave and stitching.
- **Warm, soft light.** A key light from the upper left, a gentle rim light, no harsh shadows.
  Every character is lit the same way, so they belong together.
- **Everyday clothes,** true to who each person is, with one colour that makes them easy to spot.
- **Diverse and specific.** Skin tones, hair textures, ages, bodies and backgrounds as written in
  each prompt. Do not lighten skin or smooth hair textures; repaint if the tool drifts.

Avoid:

- **Copying.** No character may look like an existing film, TV or game character, or use their
  costumes, hairstyles or colour schemes as a set. Inspiration, not imitation. The prompts ask for
  original characters; if a result looks like someone famous, repaint it.
- Text, logos, brand marks or slogans anywhere (badges and name badges stay blank).
- Photorealism (it turns uncanny), heavy make-up, sexualised poses, weapons, alcohol or cigarettes.
- Busy backgrounds, floors or shadows: keep the background plain so the character cuts out cleanly.

## Painting them automatically (the quick way)

`tools/characters/paint.mjs` paints every character with Google's Gemini image model, using the
same prompts as the prompt sheet, saves each picture in the right place, and brings them into the
app. It picks the best image model your key can use (Nano Banana Pro first).

1. Get an API key from [Google AI Studio](https://aistudio.google.com/) ("Get API key"). Google
   charges per picture beyond any free allowance, so check your plan first: the whole cast is
   about 150 pictures, the first 8 characters 48.
2. In a terminal, from `apps/good-call`, set the key for this terminal only. It is read from
   there, sent only to Google, and never printed or saved:

   ```bash
   export GEMINI_API_KEY=your-key
   ```

3. See what it would paint, without painting anything:

   ```bash
   node tools/characters/paint.mjs --dry --start
   ```

4. Paint the 8 characters open from the start. It asks before it begins:

   ```bash
   node tools/characters/paint.mjs --start
   ```

5. Look over every picture in `tools/characters/raw/review.html` against the checks below. Paint
   any that are not right again, one pose or a whole character:

   ```bash
   node tools/characters/paint.mjs --redo amara:wave
   ```

6. When you are happy, paint everyone else: `node tools/characters/paint.mjs` paints only what is
   missing. `--scenes` and `--unlocks` paint just those groups, and `--only amara,kai` or
   `--poses idle` narrow it further.

A run can be stopped and started again: pictures already painted are kept. If Google is busy, it
waits and tries again. `--models` lists the image models your key can use, and `GC_IMAGE_MODEL`
picks one by name. All pictures from Gemini carry Google's invisible SynthID watermark.

## Painting a character by hand

Any image tool that can paint from a prompt **and edit from a reference picture** will do. Google
AI Studio's image model works well, and so do the image tools in ChatGPT and others. Check that
the terms of the tool you use let you use the pictures in Good Call.

1. **Start a new chat for each character,** so details from one do not leak into the next.
2. **Paint the idle pose** with its prompt. Paint it a few times and keep the best: check the
   list below. This picture defines the character, so take time over it.
3. **Make the blink** by asking the tool to edit the idle picture, with the blink prompt. Only the
   eyes should change. (The processing keeps the idle outline for the blink, so a small shift
   does not show; a changed face would.)
4. **Paint the other poses** with the idle picture attached, using each pose's prompt.
5. **Save** each picture at the largest size the tool gives (1500 pixels tall or more is best) as
   PNG, named by pose, in a folder named by the character's id:

   ```text
   tools/characters/raw/amara/idle.png
   tools/characters/raw/amara/blink.png
   tools/characters/raw/amara/wave.png
   ```

   JPG and WebP work too. A transparent PNG is used as it is; a plain background is cut out for you.
   The `raw` folder is not committed: keep your originals somewhere safe as well.

### Check every picture

- One character, the whole body from head to toe, both feet in the picture, nothing cut off.
- Same face, hair, outfit and colours as their idle picture.
- Hands look right (five fingers each), and nothing is fused or melted.
- No text, logos or extra objects; a plain, flat background.
- It looks like no one famous.

## Bringing them into the app

`paint.mjs` does this for you. For pictures painted by hand, from `apps/good-call`:

```bash
node tools/characters/process.mjs
```

Or for just some characters: `node tools/characters/process.mjs amara kai`.

For each picture this cuts the character out (with the Mac's own subject cut-out, the same as
Finder's Remove Background; nothing leaves the machine), frames every pose to match the idle one
(same size, feet on the ground, body centred), saves a sharp, transparent WebP to
`public/characters/<id>/`, makes a portrait from the idle pose, and lists what exists in
`src/data/cast-art.json`. It says if a picture is too small or a figure is cut off.

Then build and look at the characters in **Profile, Edit your character**: they appear under
"Choose your character", move on the stage, and play their part in the scenes.

If a pose sits a little high, low or to one side, or a portrait is framed too tight, nudge it in
`tools/characters/adjust.json` and run the tool again:

```json
{ "amara": { "wave": { "scale": 1.03, "dx": -6, "dy": 0 }, "portrait": { "zoom": 1.1, "dy": 10 } } }
```

Commit `public/characters/` and `src/data/cast-art.json`. Each pose is roughly 40 to 150 KB.

If you change a character's description in `src/lib/cast.ts`, run
`node tools/characters/prompts.mjs` to update the prompts.

## Where to start

1. The **idle** pose for the 8 characters open from the start: enough to switch the feature on.
2. **idle** for the 6 scene-only characters and a few of the others, so the scenes fill with
   painted people.
3. The **blink, wave and cheer** poses for the 8, which bring the Profile stage to life.
4. Everyone else, a course at a time.

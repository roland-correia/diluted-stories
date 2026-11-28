# Bringing the cast to life: motion clips

Still pictures can only fade from one pose to the next. For movement that looks natural
(weight shifting, a real wave, a laugh that shakes the shoulders, turning around, walking),
each character gets a few short **video clips**, made from their idle picture with a video
tool, then cut out and brought into the app by `tools/characters/process.mjs`.

The trick that makes them seamless: **every clip starts and ends on the idle picture.** The
app plays the idle clip on a loop, fades across to a move when it starts, and fades back
when it ends, so there is never a jump.

Until a character has clips, the app uses their still poses, gently.

## The clips

| Clip | Length | What happens | Used for |
| --- | --- | --- | --- |
| idle | 6 to 8 s | Breathing, blinking, a small weight shift, a glance | Always playing. **Make this first.** |
| wave | 4 s | A warm wave hello | Tapping; hovering |
| cheer | 4 s | Fists up, a little hop | Tapping |
| laugh | 4 s | A real laugh | Tapping |
| think | 6 s | Hand to chin, an idea arrives | Now and then |
| turn | 6 s | Turns around on the spot | Now and then |
| walk | 8 s | A few steps to the side and back | Now and then |

## Making a clip

Use a video tool that can take a **first and last frame**, such as Google Flow
("Frames to video", with Veo). Check that its terms let you use the clips in Good Call.

1. Set **both the first and the last frame to the character's idle picture**
   (`tools/characters/raw/<id>/idle.jpg`). Without the last frame, the clip will not end where
   it starts, and the tool will warn that it jumps.
2. Portrait (9:16), the highest quality available.
3. Paste the shared lines below, then the clip's own line.
4. Watch it through: the background must stay plain grey, the camera still, the whole body in
   the picture, the face the same person throughout. Make it again if not.
5. Save it as `tools/characters/raw/<id>/motion/<clip>.mp4`, for example
   `tools/characters/raw/amara/motion/wave.mp4`.

Then, from `apps/good-call`:

```bash
node tools/characters/process.mjs amara
```

It cuts the character out of every frame (on your Mac; nothing is uploaded), frames each
clip to match the idle picture so the feet stay on the ground, and saves a small MP4 for the
app (about 300 KB to 1 MB). It warns if a clip does not end where it starts.

### Shared lines, for every clip

```text
Animate this character in the same polished 3D animated-film style. The camera is completely still: no zoom, no pan, no cut. The plain pale grey background stays exactly the same, empty and evenly lit, with no shadow and no floor. The whole body, head to toe, stays in the picture the whole time, and the character stays in the same place. Natural, weighted, appealing movement like a feature film, with anticipation, follow-through and gentle movement in the hair and clothes. The clip ends in exactly the same pose and position it starts in.
```

### Each clip's own line

**idle** (6 to 8 seconds)

```text
The character stands relaxed, breathing gently, shifts their weight a little from one foot to the other and back, blinks naturally, glances to one side and back to the viewer with a warm smile.
```

**wave** (4 seconds)

```text
The character notices the viewer, lights up, raises one hand and waves hello warmly two or three times, then lowers the hand back to the starting pose.
```

**cheer** (4 seconds)

```text
The character celebrates: a small dip, then both fists up high with a joyful open-mouthed grin and a little hop, then settles back to the starting pose.
```

**laugh** (4 seconds)

```text
The character laughs warmly at something funny, shoulders shaking, one hand to the chest, head tilting back a little, then settles back with a smile into the starting pose.
```

**think** (6 seconds)

```text
The character thinks: lifts one hand to the chin, looks up to one side, then nods slowly as an idea arrives, smiles, and lowers the hand back to the starting pose.
```

**turn** (6 seconds)

```text
The character turns all the way around on the spot, unhurried, with natural small steps, looking around as they turn, and ends facing the viewer in the starting pose.
```

**walk** (8 seconds)

```text
The character takes three relaxed steps to one side, turns, walks back to exactly the same spot, turns to face the viewer and settles into the starting pose.
```

## Where to start

The **idle** clip makes the biggest difference: it is on screen all the time. Then **wave**
and **cheer**, which answer a tap. The rest can follow.

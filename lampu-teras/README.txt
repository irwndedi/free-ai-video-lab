LAMPU TERAS
A fictional 32-second story for a standalone Three.js demonstration.
The dialogue, original music and effects are baked into sound.m4a.
No API key, paid voice subscription or existing social account is needed.

Quick start
Extract this ZIP in its own folder. Use Node.js, Python 3 and FFmpeg with
libass, libx264 and AAC. Run the commands from the folder with package.json.

    npm ci
    npx playwright-core install chromium
    node render.cjs --test

This makes 20 test frames in proof/. For the full short, run

    node render.cjs
    python3 encode.py

This writes frames/ and lampu-teras.mp4. A new run replaces earlier output.
Use py instead of python3 on Windows. We used a Chromium headless shell
with Intel WebGL 2 on Linux. CHROME can point to an installed browser.
If hardware GL is unavailable, try --use-angle=swiftshader in render.cjs.

Where is the 3D art?
The cast, house, street, props and lighting are made from code. To match
the original decoration, download the eight free props listed in ART.txt
and put the named GLB files in a folder called art next to render.cjs.
These third-party meshes are omitted because their license restricts
standalone redistribution. They are optional. Without them, the film
still renders but some plants, the chair and street details are absent.

Remix prompt for a free coding model in OpenCode

    Read README.txt and dolls.js. Give the mother a pastel blue raincoat
    and a bright yellow umbrella. Keep the boy, the actors' timing, the
    voices and camera framing unchanged. Show the edits for review.

The supplied source is already complete. Keep credentials outside the project.
For a longer rewrite, update voices.txt, the timing in film.js, captions.py
and mix.py together. To regenerate audio from the four included original
voice takes, Python needs numpy. Start with python3 piano.py and python3 mix.py.
Use FFmpeg to turn mix.wav into sound.m4a with loudnorm I=-15, TP=-2.5 and LRA=8.
To change the cast, record your own takes or use the directions in voices.txt.

Credits
DeepSeek V4.1 Flash (free model label in OpenCode) wrote homefront.js and
piano.py from the included prompts. Qwen2.5 7B ran locally for the first
facial animation pass in acting.js. GPT directed the short, wrote the story,
modeled the cast, built camera motion, lighting, weather, mix and export,
and corrected the model output, including expressions, timing and the door.
Google Gemini TTS supplied Indonesian narration and dialogue.
The OpenCode house and music runs reported zero cost. Hardware, data,
electricity and existing assistant access are separate. No Google billing
receipt was available. No claims about future free quotas.
The Three.js and Lato licenses are included.

DUA JAM LEBIH AWAL
An Indonesian short film • 26 seconds • 1920 × 1080 • 24 fps

START HERE

Extract the ZIP in a new folder. A laptop with an internet connection and
about 1 GB of spare space is enough to try this project. No Google account,
API credentials or model subscription is needed to replay the existing cut.
The two Gemini voice recordings are included. The camera clips are fetched
from Pexels. Their links and checksums are in footage.json.

Use Python 3.10+, curl and an FFmpeg build with ffprobe, libass, libx264
and AAC. In a Python virtual environment install the two dependencies.

    python3 -m pip install -r requirements.txt

First try the opening shot. It downloads one 12 MB clip.

    python3 make.py --test

See renders/test.jpg for the graded frame before the titles. To rebuild the
entire film, including the score, sound effects, captions and final mix, run

    python3 make.py

On Windows use py in place of python3. Allow about 186 MiB total for the
eight original clips. A full run writes site/dua-jam.mp4 and reuses local
footage on later runs. It replaces previous renders in this project folder.
Source links can change. Check each creator page if a download fails.

FIRST EDIT WITH OPENCODE

Open this extracted folder in OpenCode, choose an available free model and
paste the following. Review the edits before running any new code.

    Read README.txt and finish.py. Make a second version with only the
    two large clock titles in pale blue. Keep the dialogue white and
    preserve the train wipe. Save as site/blue.mp4. Show me the diff.
    Do not install anything or access files outside this project.

For another export after changing only the titles, run python3 finish.py.
This skips the source downloads, score generation and nine shot renders.

MAKING YOUR OWN VERSION

cuts.json holds each shot's source, start in seconds, frame count, playback
speed, vertical crop and colour filters. Keep 624 frames for this audio.
The opening title is masked to this exact train. Change its mask in finish.py
if you replace that shot. Caption timing also lives in finish.py.

Google Gemini TTS produced Kore and Algenib in separate takes.
See prompts/voices.txt for the words and direction. To change the voices,
try Google AI Studio's speech generation if available on your account.
Check pricing and limits before generating. Export WAVs and line them up
in sound.py. Adjust captions to the new takes. You can record your own.

WHAT THIS TEST SHOWS

OpenCode's Big Pickle wrote edit.py and score.py from the two included
prompts. The two sessions reported 2 and 4 completed steps, all at $0.
GPT developed the story, chose the footage and cuts, directed the voices,
set the grade, designed captions, wrote sound.py and finish.py, and tested
the result. This was a directed edit of real footage. The score is synthesized.
The Google calls used a free-tier setup. There is no separate billing receipt.
This experiment does not include the cost of the computer, connection,
electricity or existing assistant access. Model availability can change.

The story is fiction. People in the licensed footage illustrate the roles.
Footage credits and original pages are in footage.json. Keep the footage
under its own terms. https://www.pexels.com/license/
DM Serif Display and Lato include their licenses in fonts/.

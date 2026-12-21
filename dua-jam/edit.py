import json
import os
import subprocess

ROOT = os.path.dirname(os.path.abspath(__file__))
CUTS_PATH = os.path.join(ROOT, "cuts.json")
RAW_DIR = os.path.join(ROOT, "raw")
RENDERS_DIR = os.path.join(ROOT, "renders")

TOTAL_FRAMES = 624
FPS = 24
WIDTH = 1920
HEIGHT = 1080

FFMPEG = ["ffmpeg", "-nostdin", "-loglevel", "error", "-y"]
FFPROBE = ["ffprobe", "-loglevel", "error"]


def run(cmd, capture=False):
    if capture:
        return subprocess.run(
            cmd, check=True, stdin=subprocess.DEVNULL,
            stdout=subprocess.PIPE, text=True,
        )
    subprocess.run(cmd, check=True, stdin=subprocess.DEVNULL)


def build_vf(cut):
    speed = float(cut["speed"])
    cy = float(cut["cy"])
    grade = cut.get("vf") or ""
    parts = [
        f"setpts=(PTS-STARTPTS)/{speed}",
        f"fps={FPS}",
        f"scale={WIDTH}:{HEIGHT}:force_original_aspect_ratio=increase",
        f"crop={WIDTH}:{HEIGHT}:(iw-ow)/2:(ih-oh)*{cy}",
        "setsar=1",
    ]
    if grade:
        parts.append(grade)
    parts.append("format=yuv420p")
    return ",".join(parts)


def frame_count(path):
    cmd = FFPROBE + [
        "-select_streams", "v:0",
        "-show_entries", "stream=nb_frames",
        "-of", "default=noprint_wrappers=1:nokey=1",
        path,
    ]
    out = run(cmd, capture=True).stdout.strip()
    return int(out.split()[0])


def main():
    with open(CUTS_PATH, "r", encoding="utf-8") as fh:
        cuts = json.load(fh)

    assert isinstance(cuts, list), "cuts.json must hold a list of cuts"
    total = sum(int(c["frames"]) for c in cuts)
    assert total == TOTAL_FRAMES, f"expected {TOTAL_FRAMES} frames, got {total}"

    os.makedirs(RENDERS_DIR, exist_ok=True)

    clips = []
    for i, cut in enumerate(cuts):
        src = os.path.join(RAW_DIR, cut["file"] + ".mp4")
        frames = int(cut["frames"])
        out = os.path.join(RENDERS_DIR, f"shot_{i:04d}.mp4")

        cmd = FFMPEG + [
            "-ss", str(cut["start"]),
            "-i", src,
            "-map", "0:v:0", "-an",
            "-vf", build_vf(cut),
            "-frames:v", str(frames),
            "-c:v", "libx264",
            "-preset", "veryfast",
            "-crf", "14",
            "-bf", "0",
            "-threads", "6",
            out,
        ]
        run(cmd)

        got = frame_count(out)
        assert got == frames, f"{out}: expected {frames} frames, got {got}"
        clips.append(out)

    list_path = os.path.join(RENDERS_DIR, "concat.txt")
    with open(list_path, "w", encoding="utf-8") as fh:
        for path in clips:
            fh.write("file '" + path.replace("'", "'\\''") + "'\n")

    silent = os.path.join(RENDERS_DIR, "silent.mp4")
    cmd = FFMPEG + [
        "-f", "concat", "-safe", "0",
        "-i", list_path,
        "-map", "0:v:0", "-c", "copy",
        silent,
    ]
    run(cmd)


if __name__ == "__main__":
    main()

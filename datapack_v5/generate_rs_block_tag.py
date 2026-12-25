
# import json
# import zipfile
# from io import BytesIO
# from pathlib import Path
# import os
# os.chdir(os.path.dirname(os.path.abspath(__file__)))

# # --- Configuration ---
# REFINED_STORAGE_JAR = Path("refinedstorage-neoforge-2.0.9.jar")
# print(f"Using Refined Storage JAR: {REFINED_STORAGE_JAR}")


# PROJECT_ROOT = Path(__file__).resolve().parent

# OUTPUT_FILE = (
#     PROJECT_ROOT
#     / "data/teaw_tags/tags/block/refinedstorage_blocks.json"
# )

# BLOCKSTATES_PREFIX = "assets/refinedstorage/blockstates/"


# # --- Block Discovery ---
# def find_blocks(archive, depth=0):
#     """Find all Refined Storage blocks from blockstate JSON files."""
#     blocks = set()
#     entries = archive.namelist()

#     # Find blockstate definitions in this JAR
#     for entry in entries:
#         if entry.startswith(BLOCKSTATES_PREFIX) and entry.endswith(".json"):
#             block_path = entry[len(BLOCKSTATES_PREFIX):-5]
#             blocks.add(f"refinedstorage:{block_path}")

#     # Also inspect nested JARs
#     if depth < 4:
#         for entry in entries:
#             if not entry.lower().endswith(".jar"):
#                 continue

#             try:
#                 nested_data = archive.read(entry)

#                 with zipfile.ZipFile(BytesIO(nested_data)) as nested:
#                     blocks.update(find_blocks(nested, depth + 1))

#             except zipfile.BadZipFile:
#                 continue

#     return blocks


# # --- Generation ---
# if not REFINED_STORAGE_JAR.is_file():
#     raise FileNotFoundError(
#         f"Refined Storage JAR not found: {REFINED_STORAGE_JAR}"
#     )

# with zipfile.ZipFile(REFINED_STORAGE_JAR) as archive:
#     blocks = sorted(find_blocks(archive))

# if not blocks:
#     raise RuntimeError(
#         "No Refined Storage blockstates found! "
#         "Check that the correct mod JAR was selected."
#     )

# output = {
#     "replace": False,
#     "values": [
#         {
#             "id": block,
#             "required": False
#         }
#         for block in blocks
#     ]
# }

# OUTPUT_FILE.parent.mkdir(parents=True, exist_ok=True)

# OUTPUT_FILE.write_text(
#     json.dumps(output, indent=4) + "\n",
#     encoding="utf-8"
# )

# print(f"Found {len(blocks)} Refined Storage blocks.")
# print(f"Generated RS block tag file")

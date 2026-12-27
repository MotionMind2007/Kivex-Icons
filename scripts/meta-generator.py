import os
import json
from pathlib import Path

def load_env_file() -> None:
    env_path = Path(__file__).resolve().parent.parent / ".env"
    if not env_path.is_file():
        return
    for line in env_path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, val = line.split("=", 1)
        key = key.strip()
        val = val.strip().strip('"').strip("'")
        os.environ.setdefault(key, val)

load_env_file()

base_dir = os.environ.get("KIVEX_VERSIONS_DIR", "")
versions = ['kivex-v1.0.0', 'kivex-v1.1.0', 'kivex-v1.2.0', 'kivex-v1.3.0', 'kivex-v1.4.0', 'kivex-v1.5.0', 'kivex-v1.6.0']
icons_data = {}
duplicate_found = False

author_name = "MD. Saiful Alom Siam"

stop_words = {'to', 'from', 'in', 'on', 'at', 'by', 'with', 'and', 'or', 'a', 'an'}

print("===================================================")
print("     Kivex Icons Advanced Metadata Generator")
print("===================================================\n")

for v in versions:
    ver = v.replace('kivex-v', '')
    folder_path = os.path.join(base_dir, v)
    
    if os.path.exists(folder_path):
        for file in os.listdir(folder_path):
            if file.endswith('.svg'):
                name = os.path.splitext(file)[0]
                
                if name in icons_data:
                    prev_ver = icons_data[name]['version']
                    print(f"[DUPLICATE DETECTED] {name} already exists in v{prev_ver}, found again in v{ver}")
                    duplicate_found = True
                else:
                    raw_tags = name.split('-')
                    tags = [t for t in raw_tags if t not in stop_words and len(t) > 1]
                    
                    icons_data[name] = {
                        "version": ver,
                        "author": author_name,
                        "tags": tags
                    }
    else:
        print(f"[WARNING] Folder not found: {v}")

output_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'icons.json')

with open(output_path, 'w', encoding='utf-8') as f:
    json.dump(icons_data, f, indent=4, ensure_ascii=False)

print("\n===================================================")
if duplicate_found:
    print("Notice: Duplicates were ignored and previous versions were preserved.")
else:
    print("Great! No duplicates found across any version folder.")
print(f"Total Unique Icons Processed: {len(icons_data)}")
print(f"Saved successfully at: {output_path}")
print("===================================================\n")
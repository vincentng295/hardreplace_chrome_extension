import json
from pathlib import Path

config = {
    "mode": "blacklist",
    "domains": ["DOMAIN_TO_REPLACE.COM"]
}

script_dir = Path(__file__).resolve().parent
with open(script_dir / "config.json", "w", encoding="utf-8") as f:
    json.dump(config, f)
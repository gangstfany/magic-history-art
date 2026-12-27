"""Generate archaeological-site and regional anchors from attributed WGS84 coordinates.

Companion to apply-city-geography.py, which covers named cities only. Run it after
editing data/art-geography-site-review.json; it never edits artwork payloads.
"""
from pathlib import Path
import json, re

ROOT = Path(__file__).resolve().parents[1]
review = json.loads((ROOT / 'data/art-geography-site-review.json').read_text())
page = ROOT / 'art-history-map.html'
html = page.read_text()
start = html.index('    const SITE_WORLD_COORDINATES =')
end = html.index('    function toWorldCoordinates', start)
chunk = html[start:end]
for site in review['sites']:
    key, lat, lon = site['siteName'], site['latitude'], site['longitude']
    if not (-90 <= lat <= 90 and -180 <= lon <= 180):
        raise ValueError('Coordinates out of range: ' + key)
    point = {'x': round((lon + 180) * 1600 / 360, 3), 'y': round((90 - lat) * 800 / 180, 3)}
    quoted = [json.dumps(key, ensure_ascii=False), "'" + key.replace("'", "\\'") + "'"]
    pattern = '(?:' + '|'.join(re.escape(q) for q in quoted) + r')\s*:\s*\{[^{}]*\}'
    anchor = json.dumps(key, ensure_ascii=False) + ': ' + json.dumps(point)
    chunk, count = re.subn(pattern, lambda _: anchor, chunk)
    if count != 1:
        raise ValueError('Expected one anchor for ' + key)
page.write_text(html[:start] + chunk + html[end:])
print(f"Applied {len(review['sites'])} attributed site anchors; artwork payload unchanged.")

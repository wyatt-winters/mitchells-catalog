"""Refuse to publish a catalog that shrank suspiciously (bad export) - the old one stays live."""
import json, sys
old=json.load(open(sys.argv[1]))['total'] if len(sys.argv)>2 else 0
new=json.load(open(sys.argv[-1]))['total']
print('old',old,'new',new)
if new < 1000 or (old and new < old*0.85): sys.exit(f'Refusing to publish: {new} products vs {old} before')

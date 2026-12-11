import json, os, re, sys, gzip, collections, shutil, datetime
src, out = sys.argv[1], sys.argv[2]
rows=[json.loads(l) for l in open(src)]
rows=[r for r in rows if not r['hidden']]
rows.sort(key=lambda r:(-(r['sort_rank'] or 0), r['shuf'] or ''))   # global featured order
for d in ['idx','txt','p','head']: shutil.rmtree(f'{out}/{d}',ignore_errors=True); os.makedirs(f'{out}/{d}')
IMGP='https://images.webfronts.com/cache/'
def num(v): return None if v is None else (int(v) if float(v).is_integer() else float(v))
flagcode={'ashley-express':1,'custom':2}
D={'b':[], 't':[], 's':[], 'c':[]}; DI={k:{} for k in D}
def code(k,v):
    if v is None: return -1
    if v not in DI[k]: DI[k][v]=len(D[k]); D[k].append(v)
    return DI[k][v]
def img(u):
    if not u: return ''
    return '~'+u[len(IMGP):] if u.startswith(IMGP) else u
def irow(r,g):
    # [id, name, brandCode, typeCode, sizeCode, img, reg, sale, flags, sku, globalRank]
    return [r['id'], r['name'], code('b',r['brand']), code('t',r['type']), code('s',r['size']), img((r['images'] or [None])[0]),
            num(r['price_regular']), num(r['price_sale']), sum(flagcode.get(f,0) for f in (r['flags'] or [])), r['sku'] or '', g, code('c',r['category'] or 'other')]
cats=collections.defaultdict(list)
for g,r in enumerate(rows): cats[r['category'] or 'other'].append((g,r))
meta={'cats':{}, 'facets':{}, 'img':IMGP}
HEAD=96
STOP=set('the and with for that this are you your our its from has have will into all can was been but not any one two may each other more also very such than then them they their which while when where what who how out off over under per via use used using made make makes like just only both most some these those inch inches'.split())
TOK=re.compile(r'[a-z0-9]+(?:[-./][a-z0-9]+)*')
def words(r):
    core=' '.join(filter(None,[r['name'],r['brand'],r['sku'],r['type'],r['collection'],r['size']])).lower()
    ext=' '.join(filter(None,[r['description'] or '',' '.join(r['features'] or [])])).lower()
    w=list(dict.fromkeys(TOK.findall(core)))
    seen=set(w)
    for t in TOK.findall(ext):
        if t in seen or t in STOP or len(t)<3 or t.replace('.','').isdigit(): continue
        seen.add(t); w.append(t)
    return ' '.join(w)
for c,grs in cats.items():
    idx=[irow(r,g) for g,r in grs]
    json.dump(idx, open(f'{out}/idx/{c}.json','w'), separators=(',',':'))
    json.dump(idx[:HEAD], open(f'{out}/head/{c}.json','w'), separators=(',',':'))
    txt=[words(r) for g,r in grs]
    json.dump(txt, open(f'{out}/txt/{c}.json','w'), separators=(',',':'))
    meta['cats'][c]=len(grs)
json.dump([irow(r,g) for g,r in enumerate(rows[:HEAD])], open(f'{out}/head/_all.json','w'), separators=(',',':'))
# facets: brands per cat (and all); types/sizes per cat and per cat+brand
def cnt(it): return sorted(collections.Counter(it).items())
fac={'brands':{}, 'sub':{}}
fac['brands']['']=cnt(r['brand'] for r in rows if r['brand'])
for c,grs in cats.items():
    fac['brands'][c]=cnt(r['brand'] for g,r in grs if r['brand'])
    def sub(rs): return {'t':cnt(r['type'] for r in rs if r['type']), 's':cnt(r['size'] for r in rs if r['size'])}
    fac['sub'][c]={'': sub([r for g,r in grs])}
    for b in set(r['brand'] for g,r in grs if r['brand']):
        fac['sub'][c][b]=sub([r for g,r in grs if r['brand']==b])
meta['facets']=fac; meta['dict']=D; meta['total']=len(rows)
meta['built']=datetime.datetime.now(datetime.UTC).isoformat()
json.dump(meta, open(f'{out}/meta.json','w'), separators=(',',':'))
shards=collections.defaultdict(dict)
for r in rows:
    shards[r['id'][:2]][r['id']]={k:r[k] for k in ['id','sku','name','brand','collection','category','type','description','features','width_in','depth_in','height_in','images','price_regular','price_sale','flags']}
for k,v in shards.items(): json.dump(v, open(f'{out}/p/{k}.json','w'), separators=(',',':'), default=str)
def gz(p): return len(gzip.compress(open(p,'rb').read()))//1024
print('meta', gz(f'{out}/meta.json'),'KB gz')
print('head _all', gz(f'{out}/head/_all.json'),'KB gz')
print('idx total', sum(gz(f'{out}/idx/'+f) for f in os.listdir(f'{out}/idx')),'KB gz', {f:gz(f'{out}/idx/'+f) for f in os.listdir(f'{out}/idx')})
print('txt total', sum(gz(f'{out}/txt/'+f) for f in os.listdir(f'{out}/txt')),'KB gz')
print('shard avg', sum(gz(f'{out}/p/'+f) for f in os.listdir(f'{out}/p'))//256,'KB gz')

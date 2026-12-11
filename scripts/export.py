"""Pull visible Mitchell's products from Supabase (read-only, public key) into an ndjson file.
Only used by the nightly refresh job. The live site never talks to Supabase."""
import json, sys, time, urllib.request
K='sb_publishable_JStN7XdRETM0YabdcuPTJg_6nbu-vwA'
U='https://kozzgcohivpeurowamli.supabase.co/rest/v1/mf_products'
COLS='id,sku,name,brand,collection,category,type,description,features,width_in,depth_in,height_in,images,option_label,option_choices,price_regular,price_sale,midland,big_spring,flags,source,sort_rank,hidden,shuf,size'
out=open(sys.argv[1],'w'); last=''; n=0
while True:
    url=f"{U}?select={COLS}&order=id&limit=1000"+(f"&id=gt.{last}" if last else '')
    for t in range(8):
        try:
            rows=json.loads(urllib.request.urlopen(urllib.request.Request(url,headers={'apikey':K}),timeout=90).read()); break
        except Exception as e:
            print('retry',t,e); time.sleep(10*(t+1))
    else: sys.exit('Supabase unreachable - keeping the current published catalog')
    for r in rows: out.write(json.dumps(r)+'\n')
    n+=len(rows)
    if len(rows)<1000: break
    last=rows[-1]['id']
print('exported',n)

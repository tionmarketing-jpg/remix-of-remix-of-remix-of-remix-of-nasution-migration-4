import asyncio, json
from playwright.async_api import async_playwright
P=["/","/review","/galeri","/kerja-sama","/campaign","/contoh-link-bio","/contoh-buku-menu","/contoh-menu-pdf","/aturan-menu-digital","/aturan-link-bio","/invoice-3second","/storyline-callum"]
import urllib.request
axe=urllib.request.urlopen("https://cdn.jsdelivr.net/npm/axe-core@4.10.2/axe.min.js").read().decode()
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1280,"height":1800}, reduced_motion="reduce")
    for u in P:
      await pg.goto("http://localhost:8080"+u); await pg.locator("main").first.wait_for()
      await pg.add_script_tag(content=axe)
      r=await pg.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','best-practice']}).then(r=>r.violations.map(v=>({id:v.id,n:v.nodes.length,t:v.nodes.slice(0,4).map(x=>x.target.join(' ')+' | '+(x.failureSummary||'').slice(0,160))})))")
      h=await pg.evaluate("[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(e=>e.tagName).join(',')")
      print("==",u,"headings:",h); print(json.dumps(r,indent=1,ensure_ascii=False))
    await b.close()
asyncio.run(main())

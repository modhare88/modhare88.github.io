#!/usr/bin/env python3
"""Build index.html from library.json. To add a work: add an object to "items" (or "planned"), then run: python3 build.py"""
import json, html, os
D = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "library.json"), encoding="utf-8"))
S = D["site"]; E = lambda s: html.escape(s or "", quote=True)
def bl(en, mr): return f'<span class="bl-en lang-en">{E(en)}</span><span class="bl-mr lang-mr">{E(mr)}</span>'
def fmt(n): return f"{n:,}"
def card(it):
    url = f'{S["base"]}/{it["repo"]}/'
    cnt = f'<span class="chip">{fmt(it["count"])} {bl(it.get("unit_en", "pages"), it.get("unit_mr", "पाने"))}</span>' if it.get("count") else ""
    veda = f'<span class="chip veda">{E(it["veda"])}</span>' if it.get("veda") else ""
    return (f'<a class="card" href="/{it["repo"]}/" data-group="{it["group"]}" data-q="{E((it["en"]+" "+it["mr"]+" "+it["deva"]+" "+it["desc_en"]+" "+it["desc_mr"]+" "+it.get("veda","")+" "+it.get("aliases","")+" "+it["repo"]).lower())}">'
            f'<div class="deva cdeva">{E(it["deva"])}</div><h3>{bl(it["en"], it["mr"])}</h3>'
            f'<p class="cdesc">{bl(it["desc_en"], it["desc_mr"])}</p>'
            f'<div class="chips">{veda}{cnt}<span class="chip lg">EN · मर</span></div></a>')
def soon(it):
    return (f'<div class="card soon" data-group="planned" data-q="{E((it["en"]+" "+it["mr"]+" "+it["deva"]).lower())}">'
            f'<div class="deva cdeva">{E(it["deva"]) or "&nbsp;"}</div><h3>{bl(it["en"], it["mr"])}</h3><p class="cdesc">{bl(it["desc_en"], it["desc_mr"])}</p>'
            f'<div class="chips"><span class="chip planned">{bl("Planned", "नियोजित")}</span></div></div>')
total = sum(i.get("count") or 0 for i in D["items"])
shelves = []
for g in D["groups"]:
    its = [i for i in D["items"] if i["group"] == g["id"]]
    if not its: continue
    shelves.append(f'<section class="shelf" id="{g["id"]}" data-shelf="{g["id"]}"><h2>{bl(g["en"], g["mr"])} <span class="n">{len(its)}</span></h2>'
                   f'<p class="sub">{bl(g["sub_en"], g["sub_mr"])}</p><div class="grid">{"".join(card(i) for i in its)}</div></section>')
shelves.append(f'<section class="shelf" id="planned" data-shelf="planned"><h2>{bl("Coming next", "लवकरच")} <span class="n">{len(D["planned"])}</span></h2>'
               f'<p class="sub">{bl("Planned additions to the library. New works appear here first.", "ग्रंथालयात नियोजित भर. नवे ग्रंथ प्रथम येथे दिसतील.")}</p><div class="grid">{"".join(soon(i) for i in D["planned"])}</div></section>')
chips = ['<button class="fchip on" data-f="all">%s</button>' % bl("All", "सर्व")] + \
        [f'<button class="fchip" data-f="{g["id"]}">{bl(g["en"], g["mr"])}</button>' for g in D["groups"]] + \
        ['<button class="fchip" data-f="planned">%s</button>' % bl("Coming next", "लवकरच")]
ld = {"@context": "https://schema.org", "@type": "WebSite", "name": S["title_en"], "url": S["base"] + "/", "inLanguage": ["en", "mr", "sa"]}
CSS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "hub.css"), encoding="utf-8").read()
JS = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "hub.js"), encoding="utf-8").read()
CONTENTS = html.escape(json.dumps([{'id': i['id'], 'en': i['en'], 'mr': i['mr']} for i in D['items'] if i.get('contents')], ensure_ascii=False), quote=True)
DATA = "".join(f'<script type="application/json" id="data-{i["id"]}">' + json.dumps(json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), i["contents"]), encoding="utf-8")), ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + '</script>' for i in D['items'] if i.get('contents'))
page = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{E(S["title_en"])} — modhare88</title>
<meta name="description" content="{E(S["tagline_en"])}">
<meta property="og:title" content="{E(S["title_en"])}"><meta property="og:description" content="{E(S["tagline_en"])}"><meta property="og:type" content="website"><meta property="og:url" content="{S["base"]}/">
<link rel="canonical" href="{S["base"]}/">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%239a3b1e'/%3E%3Ctext x='32' y='46' font-size='40' text-anchor='middle' fill='%23faf6ee'%3E%E0%A5%90%3C/text%3E%3C/svg%3E">
<script type="application/ld+json">{json.dumps(ld)}</script>
<style>{CSS}</style>
</head>
<body data-lang="both" data-contents='{CONTENTS}' data-base="{S['base']}">
<div class="wrap">
<header class="apphead">
 <a class="brand" href="/">ॐ <span>{bl("Sanskrit Library", "संस्कृत ग्रंथालय")}</span></a>
 <nav class="nav"><a href="#library">{bl("Library", "ग्रंथालय")}</a><a href="#how">{bl("How to read", "कसे वाचावे")}</a><a href="#about">{bl("About", "परिचय")}</a><a href="{S["github"]}" rel="noopener">GitHub</a></nav>
 <div class="langset" role="group" aria-label="Language"><button data-l="en">EN</button><button data-l="both" class="on">EN + मराठी</button><button data-l="mr">मराठी</button></div>
</header>
<section class="hero">
 <div class="deva om">॥ ॐ तत्सत् ॥</div>
 <h1>{bl(S["title_en"], S["title_mr"])}</h1>
 <p class="lead">{bl(S["tagline_en"], S["tagline_mr"])}</p>
 <div class="search"><input id="q" type="search" placeholder="Search — Gītā, Katha, Yoga, or a word like प्राण, prāṇa" aria-label="Search the library" autocomplete="off"></div>
 <ul class="stats"><li><b>{len(D["items"])}</b> {bl("libraries", "ग्रंथालये")}</li><li><b>{fmt(total)}+</b> {bl("verse pages", "श्लोक-पाने")}</li><li><b>3</b> {bl("languages: Sanskrit · English · मराठी", "भाषा: संस्कृत · इंग्रजी · मराठी")}</li><li><b>MIT</b> {bl("free & open", "मुक्त")}</li></ul>
 <p class="start">{bl("Start here:", "येथून सुरू करा:")} <a href="/bhagavad-gita/">Bhagavad Gītā</a> · <a href="/ishavasya-upanishad/">Īśāvāsya</a> · <a href="/katha-upanishad/">Kaṭha</a> · <a href="/patanjali/">Patañjali</a> · <a href="/dnyaneshwari/">Dnyāneśvarī</a></p>
</section>
<div class="filters" id="library" role="toolbar" aria-label="Filter">{"".join(chips)}</div>
<section class="found" id="found" hidden><h2>{bl("Found inside the libraries", "ग्रंथालयांमध्ये सापडले")} <span class="n" id="foundn"></span></h2><ul id="foundlist"></ul><button class="more" id="foundmore" hidden>{bl("Show more", "आणखी दाखवा")}</button></section>
<section class="found" id="wfound" hidden><h2>{bl("Words in the Upaniṣads", "उपनिषदांमधील शब्द")} <span class="n" id="wn"></span></h2><p id="wall"></p><ul id="wlist"></ul><button class="more" id="wmore" hidden>{bl("Show more", "आणखी दाखवा")}</button></section>
<div id="shelves">{"".join(shelves)}</div>
<p class="none" id="none" hidden>{bl("Nothing matches. Try another word.", "काहीही जुळले नाही. दुसरा शब्द वापरून पहा.")}</p>
<section class="info" id="how">
 <h2>{bl("What is on every page", "प्रत्येक पानावर काय आहे")}</h2>
 <ul class="feat">
  <li><b>{bl("Text", "मूळ पाठ")}</b> {bl("Devanagari and IAST, with sandhi split (sandhi-vigraha) and prose order (anvaya).", "देवनागरी आणि IAST, संधिविग्रह आणि अन्वयासह.")}</li>
  <li><b>{bl("Word by word", "शब्दार्थ")}</b> {bl("Grammar for every word, with meaning and a usage example.", "प्रत्येक शब्दाचे व्याकरण, अर्थ आणि उपयोगाचे उदाहरण.")}</li>
  <li><b>{bl("Translations", "भाषांतरे")}</b> {bl("English and Marathi side by side — switch with the EN / मराठी toggle on any page.", "इंग्रजी आणि मराठी शेजारी शेजारी — कोणत्याही पानावर EN / मराठी बटणाने बदला.")}</li>
  <li><b>{bl("Commentary", "भाष्य")}</b> {bl("Classical bhāṣyas and notes where available, with sources named.", "उपलब्ध तेथे शास्त्रीय भाष्ये आणि टिपा, स्रोतांसह.")}</li>
 </ul>
</section>
<section class="info" id="about">
 <h2>{bl("About this library", "या ग्रंथालयाविषयी")}</h2>
 <p>{bl("Each library is its own open repository and a static website that works offline: open index.html, or read online. Translations, grammar and commentary are the work of this library and may contain errors — corrections are welcome as GitHub issues.", "प्रत्येक ग्रंथालय स्वतंत्र खुला रेपॉझिटरी आणि ऑफलाइन चालणारी स्थिर वेबसाइट आहे. भाषांतरे, व्याकरण आणि भाष्य या ग्रंथालयाचे स्वतःचे काम आहे व त्यात चुका असू शकतात — दुरुस्त्या GitHub issues द्वारे सुचवा.")}</p>
 <p>{bl("Roadmap: the four Vedas, Purāṇas, the Itihāsas, and translations in more Indian languages.", "पुढे: चार वेद, पुराणे, इतिहासग्रंथ आणि आणखी भारतीय भाषांतील भाषांतरे.")}</p>
</section>
<footer class="foot"><a href="{S["github"]}">GitHub</a> · <a href="/privacy.html">{bl("Privacy", "गोपनीयता")}</a> · MIT License · <span class="deva">॥ श्रीकृष्णार्पणमस्तु ॥</span></footer>
</div>
{DATA}
<script>{JS}</script>
</body></html>'''
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "index.html"), "w", encoding="utf-8").write(page)
print("built index.html", len(page), "bytes;", len(D["items"]), "items")

"""Renders privacy.md and terms.md into styled pages that share index.html's header and footer.
Run: python3 build_pages.py   (needs: pip install markdown)"""
import re
import markdown

idx = open('index.html').read()
head_css = idx[idx.index('<style>'):idx.index('</style>') + 8]
nav_css = re.search(r'<style>\n\.nav\{.*?</style>', idx, re.S).group(0)
foot_css = re.search(r'<style>\nfooter\{.*?</style>', idx, re.S).group(0)

def nav(current):
    n = re.search(r'<header class="nav">.*?</header>', idx, re.S).group(0)
    for a in ('top', 'how', 'why', 'faq', 'contact'):
        n = n.replace(f'href="#{a}"', 'href="./"' if a == 'top' else f'href="./#{a}"')
    return n.replace(f'href="{current}"', f'href="{current}" aria-current="page"')

foot = re.search(r'<footer>.*?</footer>', idx, re.S).group(0).replace('href="#contact"', 'href="./#contact"')

PAGES = {
    'privacy.html': ('privacy.md', 'Privacy policy | Sift', 'Sift privacy policy',
                     'How Sift handles your photos and account information: photos are analyzed on your phone and never uploaded. No ads, no selling data, marketing is opt-in only.'),
    'terms.html': ('terms.md', 'Terms and Conditions | Sift', 'Sift Terms and Conditions',
                   'The Terms and Conditions and Release of Liability for using the Sift photo-sorting app and website.'),
}

for out, (src, title, h1, desc) in PAGES.items():
    text = open(src).read().split('\n', 1)[1]  # page sets its own H1
    body = markdown.markdown(text)
    page = f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="https://tiffany-builds-kori.github.io/sift-website/{out}">
<meta name="theme-color" content="#1e4a3f">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&display=swap">
{head_css}
</head>
<body>
{nav_css}
{nav(out)}
<style>
.policy{{padding:56px 0 72px;background:#fff}}
.policy .wrap{{max-width:780px}}
.policy h1{{font-size:clamp(34px,5vw,48px);margin-bottom:8px}}
.policy h2{{font-size:24px;margin:36px 0 10px}}
.policy p,.policy li{{color:#2e2924}}
.policy ul{{padding-left:22px}}
.policy li{{margin:6px 0}}
</style>
<main class="policy"><div class="wrap">
<h1>{h1}</h1>
{body}
</div></main>
{foot_css}
{foot}
</body>
</html>
'''
    open(out, 'w').write(page)
    print('wrote', out)

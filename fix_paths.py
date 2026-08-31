import os
import re

base_dir = "/Users/geraldchristopherandreas/Aplikasi/gerald-portfolio/src"

files_to_check = [
  "App.tsx",
  "components/Projects.tsx",
  "components/Hero.tsx",
  "components/CaseStudies.tsx",
  "components/Header.tsx",
  "pages/SimproDetailPage.tsx",
  "pages/DKebunDetailPage.tsx",
  "pages/RuangAmanDetailPage.tsx",
  "pages/AboutPage.tsx",
]

for rel in files_to_check:
    path = os.path.join(base_dir, rel)
    with open(path, 'r') as f:
        content = f.read()
    
    # First handle JSX src attributes: src="/avatar.jpg" -> src={`${import.meta.env.BASE_URL}avatar.jpg`}
    content = re.sub(r'src="/([^"]+\.(png|jpg|svg|pdf))"', r'src={`${import.meta.env.BASE_URL}\1`}', content)
    
    # Next handle simple string literals used in arrays: "/simpro-1.png" -> `${import.meta.env.BASE_URL}simpro-1.png`
    content = re.sub(r'"/([^"]+\.(png|jpg|svg|pdf))"', r'`${import.meta.env.BASE_URL}\1`', content)
    
    with open(path, 'w') as f:
        f.write(content)

print("Replacement complete")

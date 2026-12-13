# කමල් Fish වෙබ් අඩවිය

## ගොනු මොනවාද
| ගොනුව | වැඩේ |
|---|---|
| `index.html` | ප්‍රධාන පිටුව (අකුරු, දුරකථන අංක මෙතනින් වෙනස් කරන්න) |
| `style.css` | පාට, හැඩ (උඩ `:root` එකේ පාට වෙනස් කළ හැක) |
| `script.js` | මිල ගණන් පෙන්වන කොටස |
| `prices.json` | **මාළු මිල ගණන් තියෙන ගොනුව** |
| `admin.html`, `admin.css`, `admin.js` | මිල වෙනස් කරන රහස් පිටුව |
| `images/` | ඡායාරූප |
| `videos/` | වීඩියෝ |

## 1. දුරකථන අංකය වෙනස් කරන්න
`index.html` ඇතුලේ `0771234567` / `94771234567` / `077 123 4567` සොයලා ඔබේ අංකයට වෙනස් කරන්න.
(`94` කියන්නේ +94 - මුල් 0 අයින් කරලා ලියන්න.)

## 2. ඡායාරූප දාන හැටි (Google එකෙන්)
1. Google Images වල මාළු පින්තූර හොයලා Save කරගන්න (නිදහසේ භාවිතයට අවසර ඇති ඒවා හොඳයි, උදා: Unsplash / Pexels).
2. `images` folder එකට මේ නම් වලින් දාන්න:
   - `hero.jpg` - ඉහළ ලොකු පින්තූරය
   - `about.jpg` - අප ගැන පින්තූරය
   - `fish1.jpg` ... `fish6.jpg` - ගැලරි පින්තූර 6
3. පින්තූරයක් නැත්නම් ලස්සන නිල් පසුබිමක් පෙනෙනවා, අවුලක් නෑ.
4. පින්තූර MB 1 ට වඩා ලොකු නොවීම හොඳයි (වේගවත් වෙනවා).

වීඩියෝව: `videos/shop.mp4` නමින් දාන්න. නැත්නම් වීඩියෝ කොටස ඉබේම නොපෙනී යනවා.

## 3. GitHub Pages වලට දාන හැටි
1. github.com හි අලුත් repository එකක් හදන්න (නම: `kamal-fish`, **Public**).
2. මේ folder එකේ ඇති සියලු ගොනු upload කරන්න (Add file → Upload files).
3. Repository → **Settings → Pages** → Source: `Deploy from a branch`, Branch: `main` / `(root)` → Save.
4. විනාඩි 1-2 කින් `https://ඔබේusername.github.io/kamal-fish/` ලිපිනයෙන් වෙබ් අඩවිය පෙනේ.

## 4. මිල වෙනස් කරන පද්ධතිය සකසන හැටි (එක් වරක් පමණයි)

### (අ) admin.js වෙනස් කරන්න
`admin.js` ඉහළ කොටසේ:
```js
const OWNER  = "YOUR-GITHUB-USERNAME";  // ඔබේ GitHub username
const REPO   = "kamal-fish";            // repository නම
```

### (ආ) ඔබට පමණක් වෙනස් කළ හැකි "Token" එකක් හදන්න
1. GitHub → ඉහළ දකුණේ ඔබේ පින්තූරය → **Settings**
2. පහළම **Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**
3. Name: `kamal-fish`; Expiration: 1 අවුරුද්ද පමණ
4. **Repository access → Only select repositories** → `kamal-fish` පමණක් තෝරන්න
5. **Permissions → Repository permissions → Contents → Read and write**
6. Generate → එන `github_pat_...` කේතය **කොපි කරගන්න** (නැවත පෙන්වන්නේ නෑ). ආරක්ෂිත තැනක සේව් කරගන්න.

### (ඇ) දිනපතා මිල වෙනස් කරන්න
1. ෆෝන් එකෙන් හෝ පරිගණකයෙන් `https://ඔබේusername.github.io/kamal-fish/admin.html` විවෘත කරන්න
2. පළමු වතාවට Token එක paste කරලා **පිවිසෙන්න**
3. මිල වෙනස් කරලා **සේව් කරන්න** ඔබන්න
4. විනාඩි 1-2 කින් වෙබ් අඩවියේ අලුත් මිල පෙනේ

**ආරක්ෂාව:** Token එක නැති කිසිවෙකුට සේව් කරන්න බෑ (admin පිටුව දැක්කත් ඵලක් නෑ). Token එක කාටවත් දෙන්න එපා. නැති වුණොත් GitHub එකෙන් delete කරලා අලුත් එකක් හදන්න.

## විකල්ප ක්‍රමය
Admin පිටුව නැතුව GitHub app / website එකෙන් `prices.json` ගොනුව කෙලින්ම edit කරලා Commit කරන්නත් පුළුවන්.

## පරිගණකයේ බලන්න
`index.html` double-click කළාම මිල ගණන් නොපෙනෙන්න පුළුවන් (browser එකේ සීමාවක්). VS Code එකේ **Live Server** extension එකෙන් හෝ GitHub එකට දාලා බලන්න.

# PhishGuard

**Fake aur lookalike domain pakadne wala tool.** Koi bhi link ya domain daalo, PhishGuard batata hai ki wo kisi asli brand (Paytm, SBI, Amazon, Google, IRCTC, Aadhaar, WhatsApp...) ka nakli domain lag raha hai ya nahi, aur **kyun**.

[![Live](https://img.shields.io/badge/live-ayparth24.github.io%2Fphishguard-39ff88?style=flat-square)](https://ayparth24.github.io/phishguard/)
[![APK](https://img.shields.io/github/v/release/ayparth24/phishguard?style=flat-square&color=00e5ff)](https://github.com/ayparth24/phishguard/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/ayparth24/phishguard/total?style=flat-square)](https://github.com/ayparth24/phishguard/releases)

<p>
  <img src="shot-1.png" width="24%" alt="Verdict screen">
  <img src="shot-2.png" width="24%" alt="Findings, checks and domain breakdown">
  <img src="shot-3.png" width="24%" alt="Batch check">
  <img src="shot-4.png" width="24%" alt="Live site check">
</p>

## Try it

- **Web:** https://ayparth24.github.io/phishguard/
- **Android:** [latest APK](https://github.com/ayparth24/phishguard/releases/latest) (signed with a permanent release key, so updates install over the old one and keep your data)

Sab kuch phone me hi chalta hai. Koi login nahi, koi analytics nahi, koi server nahi.

## Kya pakadta hai

| Check | Example |
| --- | --- |
| Typosquatting (1-2 letter ka farq) | `arnazon.in`, `flipkartt.com` |
| Leet / number swap | `g00gle.com`, `amaz0n.in` |
| Punycode + IDN homoglyph, mixed script | `xn--pple-43d.com` (Cyrillic `а`), `аpple.com` |
| Brand naam subdomain me | `paytm.com.verify-login.xyz` |
| Brand ka naam domain me ghusaya | `paytm-kyc.xyz`, `netflix-account-update.cyou` |
| Brand naam par non-official TLD | `sbi-yono.in`, `whatsapp-verify.net` |
| Risky TLD | `.xyz .top .tk .cyou .cam .click .icu .sbs` |
| IP address host | `http://192.168.1.1/login` |
| `@` wala userinfo trick | `amazon.in@evil.com` |
| Chhupe hue characters | zero-width, bidi override, `%xx` encoded host, trailing dot |
| Phishing keywords | `login`, `kyc`, `otp`, `refund`, `verify`, `unlock` |
| Short link | `bit.ly/...`, `tinyurl.com/...` |
| Sarkari domain jaisa dikhawa | `1ncometax.gov.in` |

Har finding ka apna score hai, aur total 0-100 risk score teen band me girta hai:

- **0-19** saaf dikh raha hai (domain ke naam me koi red flag nahi)
- **20-44** shak hai (link kholne se pehle khud verify karo)
- **45-100** khatra hai (phishing lag raha hai)

Saath me: 6-point checklist (brand/spelling, chhupe characters, TLD, URL structure, keywords, naam ka shape), domain breakdown (host, asli domain, TLD, subdomain, Unicode form), batch mode (50 links ek saath), aur "Seekho" tab jisme 6 attack patterns live example ke saath hain.

## Site check (live, optional)

Naam ka check poora offline hai. "Site check karo" dabane par app domain ka naam 4 public sources se poochta hai, bina kisi API key ke:

| Source | Kya batata hai |
| --- | --- |
| Cloudflare DNS (1.1.1.1) | Domain abhi live hai ya nahi, kaunse IP |
| Cloudflare for Families (1.1.1.2) | Domain malware/phishing blocklist par hai ya nahi |
| OpenPhish public feed | Domain active phishing links ki list me hai ya nahi |
| RDAP | Domain kab register hua, kitna purana hai, registrar kaun hai |

Teen natije: blocklist hit (red), naya domain ya live nahi (amber), kuch nahi mila (green). Ye check sirf domain ka naam bahar bhejta hai.

Jo sources browser se nahi chalte, wo app me nahi hain: URLhaus ka API ab Auth-Key maangta hai, aur Google Safe Browsing, PhishTank, VirusTotal, urlscan sab API key maangte hain. Phishing Army aur Quad9 ka CORS browser se block hai. Inke bina jo sach me chalta hai, wahi app me hai, koi dikhawa nahi.

## Ye kya nahi kar sakta

- Ye **guarantee nahi** hai. "Saaf" ka matlab sirf ye hai ki domain ke **naam** me koi red flag nahi mila aur koi public blocklist par hit nahi aaya. Site ka content safe hai, aisa nahi.
- Blocklist sirf do public sources ki hai (Cloudflare 1.1.1.2 aur OpenPhish). Kal report hui site ka pata ise nahi hoga, aur paid threat intel app me nahi hai.
- Page ke andar kya hai (form, OTP maangna, download) ye nahi padhta.
- Short link ke peeche ka asli address nahi kholta.
- Site check internet ke bina nahi chalta.
- HTTPS hona safe hone ka proof nahi. Phishing sites bhi free HTTPS le leti hain.
- Brand list app ke andar fix hai. Naya brand add karne ke liye app update chahiye.
- Ye shuruaati filter hai, antivirus ya browser ke safety features ka replacement nahi.

## Kaam kaise karta hai

1. Input se host nikalta hai (`URL` parser), punycode labels decode karta hai (RFC 3492), aur scripts detect karta hai (Latin / Cyrillic / Greek).
2. Public suffix ke hisaab se **registrable domain** nikalta hai, taaki `paytm.com.evil.xyz` me asli domain `evil.xyz` dikhe.
3. Domain ko ~90 brands ki list se compare karta hai: exact official domain, subdomain trick, brand token, leet swap, homoglyph, aur Damerau-Levenshtein distance (1-2 edits).
4. Structural checks: IP host, userinfo, port, scheme, zero-width/bidi, encoded host, trailing dot, subdomain depth, hyphens, digits, random-looking labels, shorteners, gov impersonation.
5. Points jod kar verdict aur checklist banata hai. Sab kuch client-side, koi network call nahi (DNS check chhod kar).

Brand list `app.js` ke `BRANDS` array me hai. Naya brand add karna ho to wahan ek line daalo:

```js
['Paytm', ['paytm'], ['paytm.com', 'paytmbank.com', 'paytmmall.com']],
// [label, aliases/matching keys, official domains]
```

## Android build

Capacitor + GitHub Actions. Har push par APK banti hai, release key se sign hoti hai, aur `vX.Y.Z` release me attach ho jaati hai.

- `com.ayparth24.phishguard`
- keystore: `android-keystore.p12.enc` (password GitHub secret `KEYSTORE_PASSWORD` me, aur Parth ke vault me)
- workflow: [`.github/workflows/android.yml`](.github/workflows/android.yml)

Local build:

```bash
npm install
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```

## Privacy

Na login, na ads, na tracking. Check kiye hue links kahin save nahi hote. "DNS check" dabane par hi domain ka naam ek public DNS resolver ko jaata hai.

## License

MIT. Brand names unke owners ke hain; ye tool kisi brand ka official product nahi hai.

/* ===== PhishGuard engine: lookalike / phishing domain analysis (offline) ===== */
(function (global) {
  'use strict';

  var APP_VERSION = '1.0.4';
  var REPO = 'ayparth24/phishguard';

  /* ---------------- brand table (label, aliases, official domains) ---------------- */
  var BRANDS = [
    ['Paytm', ['paytm'], ['paytm.com', 'paytmbank.com', 'paytmmall.com']],
    ['PhonePe', ['phonepe'], ['phonepe.com']],
    ['Google Pay', ['googlepay', 'gpay'], ['pay.google.com']],
    ['Mobikwik', ['mobikwik'], ['mobikwik.com']],
    ['Freecharge', ['freecharge'], ['freecharge.in']],
    ['Amazon', ['amazon'], ['amazon.in', 'amazon.com', 'amazon.co.uk', 'amazon.de', 'amazon.fr', 'amazon.ca', 'amazon.com.au', 'amazon.co.jp', 'amazon.es', 'amazon.it', 'amazonpay.in']],
    ['Flipkart', ['flipkart'], ['flipkart.com']],
    ['Myntra', ['myntra'], ['myntra.com']],
    ['Meesho', ['meesho'], ['meesho.com']],
    ['Ajio', ['ajio'], ['ajio.com']],
    ['Nykaa', ['nykaa'], ['nykaa.com']],
    ['Snapdeal', ['snapdeal'], ['snapdeal.com']],
    ['Swiggy', ['swiggy'], ['swiggy.com']],
    ['Zomato', ['zomato'], ['zomato.com']],
    ['Ola', ['olacabs', 'ola'], ['olacabs.com', 'olaelectric.com']],
    ['Uber', ['uber'], ['uber.com']],
    ['Rapido', ['rapido'], ['rapido.bike']],
    ['IRCTC', ['irctc'], ['irctc.co.in', 'irctc.com']],
    ['Indian Railways', ['indianrail', 'indianrailways'], ['indianrail.gov.in', 'indianrailways.gov.in']],
    ['Aadhaar / UIDAI', ['uidai', 'aadhaar'], ['uidai.gov.in', 'myaadhaar.uidai.gov.in']],
    ['Income Tax', ['incometax', 'itr'], ['incometax.gov.in', 'incometaxindiaefiling.gov.in']],
    ['GST', ['gst'], ['gst.gov.in']],
    ['EPFO', ['epfo', 'epfindia'], ['epfindia.gov.in']],
    ['UPI / NPCI', ['npci', 'upi'], ['npci.org.in']],
    ['RBI', ['rbi', 'reservebank'], ['rbi.org.in']],
    ['SBI', ['sbi', 'statebank', 'onlinesbi', 'yono'], ['sbi.co.in', 'onlinesbi.sbi', 'onlinesbi.com', 'sbicard.com', 'yono.sbi']],
    ['HDFC Bank', ['hdfc', 'hdfcbank'], ['hdfcbank.com', 'hdfcsec.com']],
    ['ICICI Bank', ['icici', 'icicibank'], ['icicibank.com', 'icicidirect.com']],
    ['Axis Bank', ['axisbank', 'axis'], ['axisbank.com']],
    ['Kotak', ['kotak', 'kotakbank'], ['kotak.com']],
    ['Bank of Baroda', ['bankofbaroda', 'bob'], ['bankofbaroda.in']],
    ['PNB', ['pnb', 'pnbindia'], ['pnbindia.in']],
    ['Canara Bank', ['canara', 'canarabank'], ['canarabank.com']],
    ['Union Bank', ['unionbank'], ['unionbankofindia.co.in']],
    ['IDBI Bank', ['idbi'], ['idbibank.in']],
    ['Yes Bank', ['yesbank'], ['yesbank.in']],
    ['IndusInd', ['indusind'], ['indusind.com']],
    ['Airtel', ['airtel'], ['airtel.in']],
    ['Jio', ['jio', 'reliancejio'], ['jio.com', 'jiomart.com']],
    ['Vi', ['myvi', 'vodafoneidea'], ['myvi.in', 'vi.in']],
    ['BSNL', ['bsnl'], ['bsnl.co.in']],
    ['India Post', ['indiapost'], ['indiapost.gov.in']],
    ['Blue Dart', ['bluedart'], ['bluedart.com']],
    ['Delhivery', ['delhivery'], ['delhivery.com']],
    ['DTDC', ['dtdc'], ['dtdc.in']],
    ['Zerodha', ['zerodha'], ['zerodha.com']],
    ['Groww', ['groww'], ['groww.in']],
    ['Upstox', ['upstox'], ['upstox.com']],
    ['CRED', ['cred'], ['cred.club']],
    ['BookMyShow', ['bookmyshow'], ['bookmyshow.com']],
    ['MakeMyTrip', ['makemytrip'], ['makemytrip.com']],
    ['Goibibo', ['goibibo'], ['goibibo.com']],
    ['Ixigo', ['ixigo'], ['ixigo.com']],
    ['RedBus', ['redbus'], ['redbus.in']],
    ['OYO', ['oyo', 'oyorooms'], ['oyorooms.com']],
    ['Practo', ['practo'], ['practo.com']],
    ['Naukri', ['naukri'], ['naukri.com']],
    ['Dream11', ['dream11'], ['dream11.com']],
    ['Google', ['google', 'gmail', 'youtube'], ['google.com', 'google.co.in', 'google.co.uk', 'google.de', 'google.fr', 'google.co.jp', 'google.ca', 'google.com.br', 'google.es', 'google.it', 'google.com.au', 'gmail.com', 'youtube.com', 'youtu.be', 'googleapis.com', 'gstatic.com', 'goo.gl']],
    ['Microsoft', ['microsoft', 'outlook', 'hotmail', 'windows', 'xbox'], ['microsoft.com', 'live.com', 'outlook.com', 'office.com', 'microsoftonline.com', 'windows.com', 'xbox.com']],
    ['Apple', ['apple', 'icloud', 'appstore'], ['apple.com', 'icloud.com']],
    ['Netflix', ['netflix'], ['netflix.com']],
    ['Instagram', ['instagram'], ['instagram.com']],
    ['Facebook', ['facebook', 'meta'], ['facebook.com', 'fb.com', 'meta.com']],
    ['WhatsApp', ['whatsapp'], ['whatsapp.com', 'wa.me', 'whatsapp.net']],
    ['Telegram', ['telegram'], ['telegram.org', 't.me']],
    ['X', ['twitter'], ['x.com', 'twitter.com']],
    ['GitHub', ['github'], ['github.com', 'github.io', 'githubusercontent.com']],
    ['GitLab', ['gitlab'], ['gitlab.com']],
    ['Steam', ['steam', 'steampowered'], ['steampowered.com', 'steamcommunity.com']],
    ['Epic Games', ['epicgames'], ['epicgames.com']],
    ['Riot Games', ['riotgames'], ['riotgames.com']],
    ['PayPal', ['paypal'], ['paypal.com']],
    ['Binance', ['binance'], ['binance.com']],
    ['Coinbase', ['coinbase'], ['coinbase.com']],
    ['Dropbox', ['dropbox'], ['dropbox.com']],
    ['Adobe', ['adobe'], ['adobe.com']],
    ['Zoom', ['zoom'], ['zoom.us']],
    ['Spotify', ['spotify'], ['spotify.com']],
    ['Discord', ['discord'], ['discord.com', 'discord.gg']],
    ['Reddit', ['reddit'], ['reddit.com']],
    ['Pinterest', ['pinterest'], ['pinterest.com']],
    ['Snapchat', ['snapchat'], ['snapchat.com']],
    ['TikTok', ['tiktok'], ['tiktok.com']],
    ['Booking.com', ['booking'], ['booking.com']],
    ['Airbnb', ['airbnb'], ['airbnb.com']],
    ['DHL', ['dhl'], ['dhl.com']],
    ['FedEx', ['fedex'], ['fedex.com']],
    ['UPS', ['ups'], ['ups.com']],
    ['USPS', ['usps'], ['usps.com']]
  ].map(function (b) { return { label: b[0], keys: b[1], domains: b[2] }; });

  /* ---------------- data tables ---------------- */
  var MULTI_SUFFIX = ('co.in net.in org.in gen.in firm.in ind.in ac.in gov.in nic.in res.in edu.in ' +
    'co.uk org.uk ac.uk gov.uk co.jp ne.jp or.jp com.au net.au org.au co.nz com.br com.mx com.ar ' +
    'co.za com.sg com.my co.id com.pk com.bd com.np com.lk com.tr com.cn com.hk com.tw co.kr com.sa ' +
    'com.ae co.il com.ng co.ke com.eg gov.au edu.au').split(' ');

  var BAD_TLD = {
    tk: 22, ml: 22, ga: 22, cf: 22, gq: 22, xyz: 20, top: 20, cyou: 20, icu: 20, buzz: 16,
    cam: 18, sbs: 18, cfd: 18, lol: 14, monster: 16, quest: 14, rest: 14, zip: 16, mov: 16,
    click: 14, download: 18, stream: 16, loan: 16, win: 14, bid: 14, party: 14, racing: 14,
    gdn: 16, country: 12, review: 12, date: 12, men: 12, vip: 12, work: 10, fit: 8, ink: 8,
    online: 8, site: 8, live: 8, info: 6, club: 6, link: 6, shop: 6, store: 6, space: 8,
    website: 8, tech: 4, fun: 6, su: 10, pw: 8, cc: 6, to: 8, ws: 8, best: 8, life: 6,
    world: 6, today: 6, email: 8, support: 6, help: 6, security: 6, verify: 8, account: 8
  };

  var SHORTENERS = ('bit.ly tinyurl.com t.co goo.gl is.gd ow.ly rb.gy cutt.ly shorturl.at rebrand.ly ' +
    'tiny.cc adf.ly bit.do s.id lnkd.in shorturl.gg t.ly clck.ru v.gd qps.ru').split(' ');

  var CRED_WORDS = ('login log-in signin sign-in signon verify verification secure security account accounts ' +
    'update kyc otp wallet refund refunds claim prize gift bonus free lucky winner reward offer support ' +
    'helpdesk recover unlock confirm validate billing payment payments invoice delivery track order ' +
    'password reset auth authenticate id-card').split(' ');

  var HOMO = {
    'а': 'a', 'е': 'e', 'о': 'o', 'р': 'p', 'с': 'c', 'х': 'x', 'у': 'y', 'і': 'i', 'ѕ': 's',
    'ԁ': 'd', 'ӏ': 'l', 'ɡ': 'g', 'ј': 'j', 'ԛ': 'q', 'ԝ': 'w', 'һ': 'h', 'п': 'n', 'т': 't',
    'α': 'a', 'ο': 'o', 'ν': 'v', 'ι': 'i', 'κ': 'k', 'ρ': 'p', 'τ': 't', 'υ': 'u', 'χ': 'x',
    'ⅼ': 'l', 'Ⅰ': 'i', '０': '0', '１': '1', '３': '3', 'ɑ': 'a', 'ı': 'i', 'ȷ': 'j'
  };

  var LEET = { '0': 'o', '1': 'l', '3': 'e', '4': 'a', '5': 's', '7': 't', '8': 'b', '9': 'g', '$': 's', '@': 'a', '!': 'i' };

  var KEYBOARD = {
    a: 'sqzw', b: 'vgnh', c: 'xvd', d: 'sfce', e: 'wrd', f: 'dgvr', g: 'fhtb', h: 'gjyn', i: 'uok',
    j: 'hkun', k: 'jlim', l: 'kop', m: 'njk', n: 'bmhj', o: 'ipkl', p: 'ol', q: 'wa', r: 'etdf',
    s: 'adwxz', t: 'ryg', u: 'yij', v: 'cbf', w: 'qeas', x: 'zcs', y: 'tuh', z: 'asx'
  };

  /* ---------------- punycode (RFC 3492) ---------------- */
  function punyDecode(input) {
    var base = 36, tMin = 1, tMax = 26, skew = 38, damp = 700, initialBias = 72, initialN = 128;
    var n = initialN, i = 0, bias = initialBias, output = [], idx, basic;
    basic = input.lastIndexOf('-');
    if (basic > 0) {
      for (var j = 0; j < basic; j++) output.push(input.charCodeAt(j));
    }
    idx = basic > 0 ? basic + 1 : 0;
    while (idx < input.length) {
      var oldi = i, w = 1;
      for (var k = base; ; k += base) {
        if (idx >= input.length) throw new Error('bad punycode');
        var c = input.charCodeAt(idx++), digit;
        if (c >= 48 && c <= 57) digit = c - 22;
        else if (c >= 65 && c <= 90) digit = c - 65;
        else if (c >= 97 && c <= 122) digit = c - 97;
        else throw new Error('bad punycode');
        i += digit * w;
        var t = k <= bias ? tMin : (k >= bias + tMax ? tMax : k - bias);
        if (digit < t) break;
        w *= base - t;
      }
      var outLen = output.length + 1;
      var delta = oldi === 0 ? Math.floor((i - oldi) / damp) : Math.floor((i - oldi) / 2);
      delta += Math.floor(delta / outLen);
      var kk = 0;
      while (delta > ((base - tMin) * tMax) / 2) {
        delta = Math.floor(delta / (base - tMin));
        kk += base;
      }
      bias = kk + Math.floor(((base - tMin + 1) * delta) / (delta + skew));
      n = n + Math.floor((i - oldi) / outLen);
      i = (i - oldi) % outLen;
      output.splice(i, 0, n);
      i++;
    }
    var s = '';
    for (var p = 0; p < output.length; p++) s += String.fromCodePoint(output[p]);
    return s;
  }

  function decodeHost(host) {
    var labels = host.split('.');
    var out = [], decodedAny = false;
    for (var i = 0; i < labels.length; i++) {
      var L = labels[i];
      if (L.slice(0, 4).toLowerCase() === 'xn--') {
        try { out.push(punyDecode(L.slice(4))); decodedAny = true; }
        catch (e) { out.push(L); }
      } else out.push(L);
    }
    return { unicode: out.join('.'), decoded: decodedAny };
  }

  function scriptOf(cp) {
    if (cp < 128) return 'latin';
    if ((cp >= 0x0400 && cp <= 0x04FF) || (cp >= 0x0500 && cp <= 0x052F)) return 'cyrillic';
    if (cp >= 0x0370 && cp <= 0x03FF) return 'greek';
    if (cp >= 0x0900 && cp <= 0x097F) return 'devanagari';
    if (cp >= 0x0600 && cp <= 0x06FF) return 'arabic';
    if (cp >= 0xFF00 && cp <= 0xFFEF) return 'fullwidth';
    return 'other';
  }

  function scriptsIn(s) {
    var set = {};
    for (var i = 0; i < s.length; i++) {
      var cp = s.codePointAt(i);
      if (cp > 0xFFFF) i++;
      var sc = scriptOf(cp);
      if (sc === 'other' && cp < 128) sc = 'latin';
      set[sc] = (set[sc] || 0) + 1;
    }
    return set;
  }

  function deHomo(s) {
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      out += HOMO[ch] !== undefined ? HOMO[ch] : ch;
    }
    return out;
  }

  function deLeet(s) {
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s[i].toLowerCase();
      out += LEET[ch] !== undefined ? LEET[ch] : ch;
    }
    return out.replace(/rn/g, 'm').replace(/vv/g, 'w').replace(/cl/g, 'd');
  }

  function lev(a, b, max) {
    if (a === b) return 0;
    var la = a.length, lb = b.length;
    if (Math.abs(la - lb) > max) return max + 1;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= lb; j++) prev[j] = j;
    for (i = 1; i <= la; i++) {
      cur[0] = i;
      var best = cur[0];
      for (j = 1; j <= lb; j++) {
        var cost = a[i - 1] === b[j - 1] ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          cur[j] = Math.min(cur[j], prev[j - 2] + 1);
        }
        if (cur[j] < best) best = cur[j];
      }
      if (best > max) return max + 1;
      var tmp = prev; prev = cur; cur = tmp;
    }
    return prev[lb];
  }

  function suffixLen(labels) {
    var n = labels.length;
    if (n >= 2) {
      var two = labels[n - 2] + '.' + labels[n - 1];
      if (MULTI_SUFFIX.indexOf(two) >= 0) return 2;
    }
    return 1;
  }

  function isIp(host) {
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return true;
    if (host[0] === '[' || host.indexOf(':') >= 0) return true;
    return false;
  }

  function hasVowel(s) { return /[aeiou]/.test(s); }

  function entropyish(s) {
    var letters = s.replace(/[^a-z]/g, '');
    if (letters.length < 8) return false;
    if (hasVowel(letters)) return false;
    return true;
  }

  /* ---------------- analysis ---------------- */
  function analyze(raw) {
    var out = {
      input: String(raw == null ? '' : raw).trim(), ok: false, error: '',
      score: 0, verdict: null, findings: [], checks: [],
      scheme: '', host: '', unicodeHost: '', port: '', path: '', userinfo: '',
      registrable: '', sld: '', suffix: '', subdomain: '', brand: null
    };
    var s = out.input;
    if (!s) { out.error = 'Pehle kuch type karo.'; return out; }
    if (s.length > 500) { out.error = 'Link bahut lamba hai (500+ characters).'; return out; }

    var schemeMatch = s.match(/^([a-z][a-z0-9+.\-]*):/i);
    var scheme = schemeMatch ? schemeMatch[1].toLowerCase() : '';
    var explicitScheme = !!scheme;
    var candidate = s;
    if (!scheme) candidate = 'http://' + s;

    var u;
    try { u = new URL(candidate); }
    catch (e) { out.error = 'Ye valid domain ya link nahi lag raha. Example: paytm.com ya https://site.com/login'; return out; }

    var host = u.hostname.replace(/\.$/, '');
    if (!host) { out.error = 'Is link me domain nahi mila.'; return out; }

    var hLabels = host.split('.');
    if (!isIp(host) && hLabels.length < 2) {
      out.error = 'Ye poora domain nahi lag raha, dot ke baad .com / .in / .org chahiye.';
      return out;
    }

    out.ok = true;
    out.scheme = u.protocol.replace(':', '');
    out.host = host;
    out.port = u.port || '';
    out.path = (u.pathname || '') + (u.search || '');
    out.userinfo = u.username ? (u.username + (u.password ? ':…' : '')) : '';
    if (scheme === '') out.scheme = 'http';

    var findings = [];
    function add(pts, title, detail, cat) {
      if (pts <= 0) return;
      findings.push({ pts: pts, title: title, detail: detail, cat: cat || 'misc' });
    }
    var cats = {};

    /* --- structural --- */
    if (out.scheme === 'javascript' || out.scheme === 'data' || out.scheme === 'file' || out.scheme === 'blob') {
      add(60, 'Ye normal web link hi nahi hai', 'Scheme <code>' + out.scheme + ':</code> hai. Aise link page ke andar code chalate hain, inhe kabhi na kholo.', 'url');
    }
    if (out.scheme === 'http' && explicitScheme) {
      add(5, 'HTTPS nahi hai', 'Link <code>http://</code> se shuru hota hai, connection encrypt nahi hai. Login ya payment wale page par ye kabhi theek nahi.', 'url');
    }
    if (isIp(host)) {
      add(30, 'Domain ki jagah IP address', '<code>' + host + '</code> ek IP hai. Asli companies apne naam se chalti hain, IP se nahi.', 'url');
    }
    if (out.userinfo) {
      add(26, 'Link me "@" wala trick', 'Ye asli host <code>' + host + '</code> hai, par link me pehle <code>' + out.userinfo + '@</code> likha hai taaki address me wahi dikhe jo wo chahte hain.', 'url');
    }
    if (out.port && out.port !== '80' && out.port !== '443' && out.port !== '8080') {
      add(12, 'Ajeeb port', 'Port <code>:' + out.port + '</code>, normal sites 443 (ya 80) use karti hain.', 'url');
    }
    if (/[\u200b-\u200f\u2060\ufeff\u202a-\u202e\u2066-\u2069]/.test(s)) {
      add(45, 'Chhupe hue invisible characters', 'Link me zero-width ya direction badalne wale characters hain, screen par kuch aur dikhta hai, asal me kuch aur hota hai.', 'hidden');
    }
    if (/%[0-9a-f]{2}/i.test(host)) {
      add(20, 'Domain me encoded characters', '<code>%xx</code> encoding host me hai, asli naam chhupane ki koshish.', 'hidden');
    }
    if (/\.$/.test(u.hostname)) {
      add(8, 'Domain ke aakhir me dot', 'Trailing dot (jaise <code>paytm.com.</code>) se purane filters bypass hote hain.', 'url');
    }

    /* --- IDN / punycode --- */
    var dec = decodeHost(host);
    out.unicodeHost = dec.unicode;
    var scripts = scriptsIn(dec.unicode);
    var nonLatin = Object.keys(scripts).filter(function (k) { return k !== 'latin' && k !== 'fullwidth'; });
    if (dec.decoded) {
      add(30, 'Punycode (xn--) domain', 'Ye <code>xn--</code> wala international domain hai. Screen par <code>' + esc(dec.unicode) + '</code> jaisa dikhta hai. Dhyan se dekho, aksar letters asli nahi hote.', 'hidden');
      if (nonLatin.length && Object.keys(scripts).indexOf('latin') >= 0) {
        add(15, 'Do language ke letters mila diye', 'Isi naam me Latin aur ' + scriptName(nonLatin) + ' letters dono hain. Ye classic homograph trick hai.', 'hidden');
      }
      if (nonLatin.length && Object.keys(scripts).indexOf('latin') < 0) {
        add(10, 'Poora naam non-Latin script me', 'Domain ' + scriptName(nonLatin) + ' script me hai. Asli brands Latin letters me likhte hain.', 'hidden');
      }
    }

    /* --- suffix / registrable --- */
    var labels = host.split('.');
    if (!isIp(host) && labels.length >= 2) {
      var sl = suffixLen(labels);
      out.suffix = labels.slice(labels.length - sl).join('.');
      var regLabels = labels.slice(Math.max(0, labels.length - sl - 1));
      out.registrable = regLabels.join('.');
      out.sld = regLabels[0];
      out.subdomain = labels.slice(0, Math.max(0, labels.length - sl - 1)).join('.');
    } else {
      out.registrable = host; out.sld = host; out.subdomain = '';
    }

    /* --- suspicious TLD --- */
    var tld = out.suffix || '';
    var badPts = BAD_TLD[tld];
    if (badPts) {
      add(badPts, 'TLD <code>.' + esc(tld) + '</code> risky hai', 'Is ending par domain bahut saste aur bina naam ke mil jaate hain, isliye phishing me sabse zyada yahi use hoti hai.', 'tld');
    }

    /* --- official domain check --- */
    var official = null, brandOf = null;
    var lowerHost = host.toLowerCase();
    for (var bi = 0; bi < BRANDS.length && !official; bi++) {
      for (var di = 0; di < BRANDS[bi].domains.length; di++) {
        var d = BRANDS[bi].domains[di];
        if (lowerHost === d || lowerHost.slice(-(d.length + 1)) === '.' + d) { official = d; brandOf = BRANDS[bi]; break; }
      }
    }

    var plainHost = deHomo(dec.unicode.toLowerCase());
    var subPlain = out.subdomain.toLowerCase();
    var sldPlain = deHomo(out.sld.toLowerCase());
    var sldLeet = deLeet(sldPlain);
    var hostNoSuffix = labels.slice(0, Math.max(1, labels.length - (out.suffix ? out.suffix.split('.').length : 1))).join('.');

    if (official) {
      out.brand = brandOf.label;
      findings.push({ pts: 0, title: brandOf.label + ' ka official domain', detail: 'Ye <code>' + esc(official) + '</code> ke under aata hai. Naam sahi hai.', cat: 'brand', good: true });
    } else {
      /* brand inside subdomain */
      for (var b1 = 0; b1 < BRANDS.length; b1++) {
        for (var k1 = 0; k1 < BRANDS[b1].keys.length; k1++) {
          var key = BRANDS[b1].keys[k1];
          if (key.length < 3) continue;
          var inSub = subPlain.indexOf(key) >= 0 || subPlain.indexOf(key + '.') >= 0;
          if (inSub) {
            out.brand = BRANDS[b1].label;
            add(35, 'Brand ka naam subdomain me hai',
              '<code>' + esc(subPlain) + '</code> me ' + BRANDS[b1].label + ' likha hai, par asli domain <code>' + esc(out.registrable) + '</code> hai. Browser sirf aakhri do hisse dekhta hai.', 'brand');
            b1 = BRANDS.length; break;
          }
        }
      }

      /* brand token inside SLD */
      if (!out.brand) {
        for (var b2 = 0; b2 < BRANDS.length; b2++) {
          var hit = false, hitKey = '';
          for (var k2 = 0; k2 < BRANDS[b2].keys.length; k2++) {
            var kk2 = BRANDS[b2].keys[k2];
            if (kk2.length < 4) continue;
            if (sldPlain === kk2) { hit = 'exact'; hitKey = kk2; break; }
            if (sldPlain.indexOf(kk2) >= 0) { hit = 'inside'; hitKey = kk2; break; }
          }
          if (hit === 'inside') {
            out.brand = BRANDS[b2].label;
            add(30, 'Brand ka naam domain me ghusaya gaya',
              '<code>' + esc(out.sld) + '</code> me ' + BRANDS[b2].label + ' ka naam hai, par ye unka domain nahi. Asli domain sirf <code>' + esc(BRANDS[b2].domains[0]) + '</code> hai.', 'brand');
            break;
          }
          if (hit === 'exact') {
            out.brand = BRANDS[b2].label;
            add(25, 'Brand ka naam, par unka domain nahi',
              'Naam bilkul ' + BRANDS[b2].label + ' hai lekin <code>.' + esc(out.suffix) + '</code> par. ' + BRANDS[b2].label + ' ka asli domain <code>' + esc(BRANDS[b2].domains[0]) + '</code> hai.', 'brand');
            break;
          }
        }
      }

      /* leet / homoglyph that becomes a brand */
      if (!out.brand && sldLeet !== sldPlain) {
        for (var b3 = 0; b3 < BRANDS.length; b3++) {
          for (var k3 = 0; k3 < BRANDS[b3].keys.length; k3++) {
            if (BRANDS[b3].keys[k3].length >= 4 && sldLeet === BRANDS[b3].keys[k3]) {
              out.brand = BRANDS[b3].label;
              add(46, 'Numbers/letters badal kar brand jaisa naam',
                '<code>' + esc(out.sld) + '</code> padhne me ' + BRANDS[b3].label + ' lagta hai (jaise 0 ki jagah o, 1 ki jagah l).', 'brand');
              b3 = BRANDS.length; break;
            }
          }
        }
      }

      /* edit distance typosquat */
      if (!out.brand && out.sld && !isIp(host)) {
        var bestD = 99, bestB = null;
        for (var b4 = 0; b4 < BRANDS.length; b4++) {
          for (var k4 = 0; k4 < BRANDS[b4].keys.length; k4++) {
            var bk = BRANDS[b4].keys[k4];
            if (bk.length < 5) continue;
            if (Math.abs(bk.length - sldPlain.length) > 2) continue;
            var dd = lev(sldPlain, bk, 2);
            if (dd < bestD) { bestD = dd; bestB = BRANDS[b4]; }
          }
        }
        if (bestD === 1) {
          out.brand = bestB.label;
          add(32, 'Ek letter ka farq, ' + bestB.label + ' jaisa',
            '<code>' + esc(out.sld) + '</code> aur <code>' + bestB.keys[0] + '</code> me sirf ek character ka farq hai. Ye sabse common typosquatting hai.', 'brand');
        } else if (bestD === 2) {
          out.brand = bestB.label;
          add(18, 'Do letter ka farq, ' + bestB.label + ' jaisa',
            '<code>' + esc(out.sld) + '</code> aur <code>' + bestB.keys[0] + '</code> me do character ka farq hai. Confirm karo ki asli site yahi hai.', 'brand');
        }
      }
    }

    /* --- gov impersonation --- */
    var govSuffix = /(^|\.)(gov\.in|nic\.in|gov\.uk|gov|mil|gov\.au|govt\.in)$/;
    if (/gov|nic/.test(lowerHost) && !govSuffix.test(lowerHost) && !official) {
      add(28, 'Sarkari domain jaisa dikhawa', 'Naam me <code>gov</code> hai par asli sarkari ending (<code>gov.in</code> / <code>nic.in</code>) nahi hai.', 'brand');
    }

    /* --- keywords --- */
    var hostWords = (hostNoSuffix + '.' + out.suffix + out.path).toLowerCase();
    var kwHits = [];
    for (var w = 0; w < CRED_WORDS.length; w++) {
      var cw = CRED_WORDS[w];
      var re = new RegExp('(^|[^a-z])' + cw.replace(/[-]/g, '\\-') + '([^a-z]|$)');
      if (re.test(hostWords) && kwHits.indexOf(cw) < 0) kwHits.push(cw);
    }
    if (kwHits.length && !official) {
      var kwPts = Math.min(12, kwHits.length * 6);
      add(kwPts, 'Login/paisa maangne wale shabd',
        'Link me <code>' + esc(kwHits.slice(0, 4).join(', ')) + '</code> hai. ' + (out.brand ? out.brand + ' ke naam ke saath' : 'Brand jaisa naam hone ke saath') + ' ye pattern sabse zyada phishing me dikhta hai.', 'kw');
    }

    /* --- shape --- */
    if (!dec.decoded) {
      var hyphens = (out.sld.match(/-/g) || []).length;
      if (hyphens >= 2) add(10, 'Bahut hyphens', '<code>' + esc(out.sld) + '</code> me ' + hyphens + ' hyphens hain, asli brands aise naam nahi rakhte.', 'shape');
      else if (hyphens === 1) add(3, 'Hyphen wala naam', 'Asli brands ke domains me hyphen kam milta hai.', 'shape');
      if (/\d/.test(out.sld) && !official) add(5, 'Domain me number', '<code>' + esc(out.sld) + '</code> me digits hain. Fake sites me aksar digits milte hain.', 'shape');
      if (out.sld.length > 28) add(8, 'Bahut lamba naam', 'Domain ka naam ' + out.sld.length + ' characters ka hai.', 'shape');
      if (entropyish(out.sld)) add(8, 'Random jaisa naam', '<code>' + esc(out.sld) + '</code> me vowels hi nahi, machine-generated naam lagta hai.', 'shape');
    }
    var depth = out.subdomain ? out.subdomain.split('.').length : 0;
    if (depth >= 4) add(10, 'Bahut zyada subdomains', 'Domain ke aage ' + depth + ' levels hain. Itne levels sirf link lamba dikhane ke liye hote hain.', 'url');
    else if (depth === 3) add(5, 'Kai subdomains', 'Domain ke aage ' + depth + ' levels hain.', 'url');
    if (SHORTENERS.indexOf(lowerHost) >= 0) {
      add(20, 'Short link hai', '<code>' + esc(lowerHost) + '</code> asli address chhupata hai. Pehle expand karo, phir kholo.', 'url');
    }

    /* --- score --- */
    if (official) {
      findings = findings.filter(function (x) {
        return x.good || x.cat === 'url' || x.cat === 'hidden';
      });
    }
    var total = 0;
    for (var f = 0; f < findings.length; f++) total += findings[f].pts;
    if (total > 100) total = 100;
    out.score = total;

    /* category status for the checklist */
    var byCat = {};
    for (var g = 0; g < findings.length; g++) {
      var c = findings[g].cat;
      if (!findings[g].good) byCat[c] = Math.max(byCat[c] || 0, findings[g].pts);
    }
    function st(cat) { return byCat[cat] ? (byCat[cat] >= 25 ? 'fail' : (byCat[cat] >= 8 ? 'warn' : 'pass')) : 'pass'; }
    out.checks = [
      { k: 'Brand / spelling', s: st('brand') },
      { k: 'Chhupe characters', s: st('hidden') },
      { k: 'Domain ending (TLD)', s: st('tld') },
      { k: 'URL structure', s: st('url') },
      { k: 'Keywords', s: st('kw') },
      { k: 'Naam ka shape', s: st('shape') }
    ];

    findings.sort(function (a, b) { return b.pts - a.pts; });
    out.findings = findings;

    if (total >= 45) out.verdict = { key: 'red', label: 'Khatra hai', color: 'var(--red)', sub: 'Ye link phishing lag raha hai. Na kholo, na login karo.' };
    else if (total >= 20) out.verdict = { key: 'amber', label: 'Shak hai', color: 'var(--amber)', sub: 'Kuch red flags hain. Link kholne se pehle domain khud verify karo.' };
    else out.verdict = { key: 'green', label: 'Saaf dikh raha hai', color: 'var(--neon)', sub: 'Domain ke naam me koi badi red flag nahi mili. Ye safety ki guarantee nahi hai.' };

    return out;
  }

  function scriptName(list) {
    var map = { cyrillic: 'Cyrillic', greek: 'Greek', devanagari: 'Devanagari', arabic: 'Arabic', fullwidth: 'full-width', other: 'doosri script ke' };
    return list.map(function (k) { return map[k] || k; }).join('/');
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var api = {
    APP_VERSION: APP_VERSION, REPO: REPO, BRANDS: BRANDS,
    analyze: analyze, esc: esc, punyDecode: punyDecode
  };
  global.PhishGuard = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
/* ===== PhishGuard UI ===== */
(function () {
  'use strict';
  var PG = window.PhishGuard;
  var analyze = PG.analyze, esc = PG.esc;
  var VERSION = PG.APP_VERSION, REPO = PG.REPO;

  function $(s, root) { return (root || document).querySelector(s); }
  function $$(s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); }

  var EXAMPLES = [
    { q: 'paytm-kyc.xyz/login', t: 'fake' },
    { q: 'arnazon.in', t: 'fake' },
    { q: 'sbi.online-kyc.top', t: 'fake' },
    { q: 'google.com', t: 'real' }
  ];

  /* ---------------- tabs ---------------- */
  function showTab(name) {
    $$('.tab').forEach(function (b) { b.classList.toggle('on', b.dataset.tab === name); });
    $$('.pane').forEach(function (p) { p.hidden = p.id !== 'pane-' + name; });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  $$('.tab').forEach(function (b) {
    b.addEventListener('click', function () { showTab(b.dataset.tab); });
  });

  /* ---------------- examples ---------------- */
  var exWrap = $('#examples');
  exWrap.innerHTML = EXAMPLES.map(function (e) {
    return '<button class="chip" data-q="' + esc(e.q) + '"><span class="lab">' +
      (e.t === 'fake' ? 'fake' : 'asli') + '</span>' + esc(e.q) + '</button>';
  }).join('');
  exWrap.addEventListener('click', function (ev) {
    var b = ev.target.closest('.chip');
    if (!b) return;
    $('#q').value = b.dataset.q;
    run();
  });

  /* ---------------- check ---------------- */
  var input = $('#q');

  $('#checkBtn').addEventListener('click', run);
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); run(); } });

  /* ---------------- clipboard paste (web + native app) ---------------- */
  function readClipboard() {
    return new Promise(function (resolve, reject) {
      var cap = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Clipboard;
      if (cap && typeof cap.read === 'function') {
        cap.read().then(function (res) { resolve((res && res.value) || ''); }, reject);
        return;
      }
      if (navigator.clipboard && typeof navigator.clipboard.readText === 'function') {
        navigator.clipboard.readText().then(resolve, reject);
        return;
      }
      reject(new Error('clipboard api nahi hai'));
    });
  }

  var toastTimer = null;
  function toast(msg, bad) {
    var el = document.getElementById('pgToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'pgToast';
      el.className = 'pgtoast';
      var host = document.querySelector('.inputcard');
      if (host) host.appendChild(el); else document.body.appendChild(el);
    }
    el.textContent = msg;
    el.className = 'pgtoast show' + (bad ? ' bad' : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.className = 'pgtoast'; }, 3200);
  }

  $('#pasteBtn').addEventListener('click', function () {
    var btn = this;
    var label = btn.textContent;
    btn.textContent = 'Padh raha hoon...';
    readClipboard().then(function (t) {
      btn.textContent = label;
      t = String(t || '').trim();
      if (t) {
        input.value = t;
        run();
        toast('Clipboard se paste ho gaya');
      } else {
        input.focus();
        toast('Clipboard khali hai. Link copy karke dobara dabao.', true);
      }
    }).catch(function () {
      btn.textContent = label;
      input.focus();
      toast('Clipboard yahan se nahi khul raha. Field me long-press karke Paste karo.', true);
    });
  });

  /* paste hone par turant check */
  input.addEventListener('paste', function () {
    setTimeout(function () { if (input.value.trim()) run(); }, 30);
  });

  function run() {
    var v = input.value.trim();
    if (!v) { $('#result').innerHTML = '<div class="card"><div class="err">Pehle domain ya link daalo.</div></div>'; return; }
    var r = analyze(v);
    render(r);
  }

  function ptsClass(p) { return p >= 25 ? 'hi' : (p >= 10 ? 'mid' : 'lo'); }

  /* ---------------- Trust Point: one overall score out of 100 ---------------- */
  var currentResult = null;
  var lastLive = null;

  function trustOf(r) {
    var risk = Math.min(r.score, 100);
    var namePts = Math.round(60 * (1 - risk / 100));
    var parts = [{ k: 'Naam ka check', p: namePts, m: 60, s: 'done' }];
    var full = !!(lastLive && lastLive.for === r.host && lastLive.state === 'done');
    var total = namePts, max = 60;

    if (full) {
      var bp = lastLive.blocked ? 0 : 20;
      var fp = lastLive.feed ? 0 : 10;
      var ap = lastLive.ageDays == null ? 0 : (lastLive.ageDays >= 365 ? 5 : (lastLive.ageDays >= 90 ? 3 : (lastLive.ageDays >= 30 ? 1 : 0)));
      var lp = lastLive.resolves ? 5 : 0;
      parts.push({ k: 'Blocklist', p: bp, m: 20, s: bp ? 'done' : 'done' });
      parts.push({ k: 'Phishing feed', p: fp, m: 10, s: 'done' });
      parts.push({ k: 'Domain age', p: ap, m: 5, s: 'done' });
      parts.push({ k: 'Site live', p: lp, m: 5, s: 'done' });
      total = namePts + bp + fp + ap + lp;
      max = 100;
    } else {
      parts.push({ k: 'Blocklist', p: 0, m: 20, s: 'todo' });
      parts.push({ k: 'Phishing feed', p: 0, m: 10, s: 'todo' });
      parts.push({ k: 'Domain age', p: 0, m: 5, s: 'todo' });
      parts.push({ k: 'Site live', p: 0, m: 5, s: 'todo' });
    }

    var score = Math.round(total / max * 100);

    /* hard caps: a lookalike name cannot score high just because nobody reported it yet */
    if (full && lastLive.blocked) score = Math.min(score, 10);
    else if (full && lastLive.feed) score = Math.min(score, 20);
    if (risk >= 45) score = Math.min(score, 35);
    else if (risk >= 20) score = Math.min(score, 60);

    return { score: Math.max(0, Math.min(100, score)), parts: parts, full: full };
  }

  function trustBand(n) {
    if (n >= 85) return { key: 'green', color: 'var(--neon)', label: 'Bharosa kar sakte ho', sub: 'Naam saaf hai aur koi public blocklist par hit nahi.' };
    if (n >= 65) return { key: 'green', color: 'var(--neon)', label: 'Theek hai', sub: 'Bada red flag nahi mila, par soch samajh kar kholo.' };
    if (n >= 40) return { key: 'amber', color: 'var(--amber)', label: 'Dhyan se', sub: 'Kuch cheezein theek nahi hain. Login ya payment se pehle dobara socho.' };
    return { key: 'red', color: 'var(--red)', label: 'Bharosa mat karo', sub: 'Kaafi red flags hain. Is link par login ya paisa mat daalo.' };
  }

  function alertOf(r) {
    var t = trustOf(r);
    var live = (lastLive && lastLive.for === r.host && lastLive.state === 'done') ? lastLive : null;
    var running = (lastLive && lastLive.for === r.host && lastLive.state === 'running');
    var top = r.findings.filter(function (f) { return !f.good; })[0];
    var topText = top ? top.title.replace(/<[^>]+>/g, '') : '';

    if (live && live.blocked) {
      return { k: 'red', title: 'Ruk jao! Ye domain blocklist par hai', sub: 'Cloudflare ke malware/phishing blocklist par mila hai. Login, OTP ya paisa mat daalo.' };
    }
    if (live && live.feed) {
      return { k: 'red', title: 'Ruk jao! Ye link active phishing list me hai', sub: 'OpenPhish ke live phishing feed me mila hai. Is link ko kholo hi na.' };
    }
    if (r.score >= 45) {
      return {
        k: 'red',
        title: r.brand ? 'Ruk jao! Ye ' + r.brand + ' ka nakli domain lag raha hai' : 'Ruk jao! Ye link phishing lag raha hai',
        sub: topText ? topText + '. Poori detail neeche hai.' : 'Domain ke naam me saaf red flags hain.'
      };
    }
    if (r.score >= 20) {
      return { k: 'amber', title: 'Thoda sus hai, dhyan se kholo', sub: topText ? topText + '. Khud confirm karke hi kholo.' : 'Kuch signals theek nahi hain.' };
    }
    if (!live && running) {
      return { k: 'amber', title: 'Live check chal raha hai…', sub: 'Naam saaf lag raha hai. Blocklist, phishing feed aur domain age check ho rahe hain.' };
    }
    if (t.score < 65) {
      return { k: 'amber', title: 'Thoda sus lag raha hai, dhyan se', sub: 'Blocklist par hit nahi, par domain naya hai ya live nahi hai. Login ya payment se pehle soch lo.' };
    }
    return { k: 'green', title: 'Sab saaf hai, bharosa kar sakte ho', sub: 'Naam, blocklist aur domain age, sab theek nikle. Aaram se kholo, bas OTP aur password kisi ko mat batana.' };
  }

  function alertIcon(k) {
    if (k === 'red') return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 21h20L12 3z"/><path d="M12 9v5"/><circle cx="12" cy="18" r=".6" fill="currentColor"/></svg>';
    if (k === 'amber') return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v6"/><circle cx="12" cy="16.5" r=".7" fill="currentColor"/></svg>';
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.6 2.6L16 9.6"/></svg>';
  }

  function alertHtml(r) {
    var a = alertOf(r);
    return '<div class="alert ' + a.k + '" id="alertBox">' +
      '<div class="aicon">' + alertIcon(a.k) + '</div>' +
      '<div class="atext"><p class="atitle">' + esc(a.title) + '</p><p class="asub">' + esc(a.sub) + '</p></div>' +
      '</div>';
  }

  function repaintTop(host) {
    if (!currentResult || currentResult.host !== host) return;
    var ab = document.getElementById('alertBox');
    if (ab) ab.outerHTML = alertHtml(currentResult);
    var tc = document.getElementById('trustCard');
    if (tc) tc.outerHTML = trustCardHtml(currentResult);
  }

  function trustCardHtml(r) {
    var t = trustOf(r);
    var b = trustBand(t.score);
    var st = (lastLive && lastLive.for === r.host) ? lastLive.state : 'idle';
    var chip = st === 'done'
      ? '<span class="tchip ok"><span class="pulse"></span>Live check ho gaya</span>'
      : (st === 'running'
        ? '<span class="tchip run"><span class="pulse"></span>Live check chal raha hai…</span>'
        : (st === 'failed'
          ? '<span class="tchip bad">Live check nahi hua</span>'
          : '<span class="tchip dim">Live check shuru ho raha hai…</span>'));

    var html = '<div class="trustcard ' + b.key + (st === 'running' ? ' running' : '') + '" id="trustCard">' +
      '<div class="thead">' +
        '<div class="tring" style="--p:' + t.score + ';--c:' + b.color + '"><b>' + t.score + '</b><i>/100</i></div>' +
        '<div class="ttext">' +
          '<p class="tlabel">Trust Point</p>' +
          '<p class="tband" style="color:' + b.color + '">' + esc(b.label) + '</p>' +
          '<p class="tsub">' + esc(b.sub) + '</p>' +
          chip +
        '</div>' +
      '</div>' +
      '<div class="tparts">';
    t.parts.forEach(function (p) {
      var pct = Math.round(p.p / p.m * 100);
      var cls = p.s === 'todo' ? 'todo' : (pct >= 70 ? 'green' : (pct >= 40 ? 'amber' : 'red'));
      html += '<div class="tpart ' + cls + '"><span class="tn"><i class="td"></i>' + esc(p.k) + '</span>' +
        '<span class="tbar"><span style="width:' + (p.s === 'todo' ? 0 : pct) + '%"></span></span>' +
        '<span class="tp">' + (p.s === 'todo' ? (st === 'running' ? '…' : 'baaki') : p.p + '/' + p.m) + '</span></div>';
    });
    html += '</div>';
    if (st === 'failed') {
      html += '<button class="ghost tcta" id="trustBtn" type="button">Dobara site check karo</button>';
    }
    html += '<p class="tnote">' + (t.full
      ? 'Naam ka check (60) + blocklist (20) + phishing feed (10) + domain age (5) + site live (5). Ye safety ka proof nahi hai.'
      : 'Abhi sirf naam ka check hua hai. Live check ke baad blocklist, phishing feed, domain age aur site live bhi jud jaate hain.') + '</p>' +
      '</div>';
    return html;
  }

  function render(r) {
    var box = $('#result');
    if (!r.ok) {
      box.innerHTML = '<div class="card"><div class="err">' + esc(r.error) + '</div></div>';
      return;
    }
    var bad = r.findings.filter(function (f) { return !f.good; });
    var good = r.findings.filter(function (f) { return f.good; });
    var v = r.verdict;
    var badgeCls = v.key === 'red' ? 'b-red' : (v.key === 'amber' ? 'b-amber' : 'b-green');
    var flags = bad.length ? bad.length + ' red flag' + (bad.length > 1 ? 's' : '') : '0 red flags';

    currentResult = r;
    var html = alertHtml(r) + trustCardHtml(r);
    html += '<div class="verdict ' + v.key + '">' +
      '<div class="vhead">' +
        '<div class="ring" style="--p:' + r.score + ';--c:' + v.color + '"><b>' + r.score + '</b><i>RISK</i></div>' +
        '<div class="vtext">' +
          '<p class="vlabel" style="color:' + v.color + '">' + esc(v.label) + '</p>' +
          '<p class="vsub">' + esc(v.sub) + '</p>' +
          '<div style="margin-top:8px"><span class="badge ' + badgeCls + '">' + esc(flags) + '</span>' +
          (r.brand ? '<span class="badge b-dim">' + esc(r.brand) + ' jaisa</span>' : '') + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="vhost"><span class="sch">' + esc(r.scheme) + '://</span>' + esc(r.host) +
        '<span class="sch">' + esc(r.path || '') + '</span></div>' +
    '</div>';

    /* findings */
    html += '<div class="card">' +
      '<div class="secthead"><h3>Kya mila</h3><span>' + bad.length + ' flag</span></div>';
    if (!bad.length) {
      html += '<p class="fine" style="color:var(--dim)">Koi red flag nahi mila. Domain ka naam theek lag raha hai, par link kholne se pehle bhi soch lo ki ye link tumhe kisne bheja.</p>';
    }
    good.forEach(function (f) {
      html += '<div class="find"><div class="pts lo" style="color:var(--neon);border-color:rgba(57,255,136,.35);background:rgba(57,255,136,.1)">✓</div>' +
        '<div class="ftxt"><p class="ft">' + f.title + '</p><p class="fd">' + f.detail + '</p></div></div>';
    });
    bad.forEach(function (f) {
      html += '<div class="find"><div class="pts ' + ptsClass(f.pts) + '">+' + f.pts + '</div>' +
        '<div class="ftxt"><p class="ft">' + f.title + '</p><p class="fd">' + f.detail + '</p></div></div>';
    });
    html += '</div>';

    /* checks */
    html += '<div class="card"><div class="secthead"><h3>Checks</h3><span>' +
      r.checks.filter(function (c) { return c.s === 'pass'; }).length + '/' + r.checks.length + ' pass</span></div>';
    r.checks.forEach(function (c) {
      var ic = c.s === 'pass' ? '✓' : (c.s === 'warn' ? '!' : '✕');
      var lbl = c.s === 'pass' ? 'ok' : (c.s === 'warn' ? 'shak' : 'flag');
      html += '<div class="chk ' + c.s + '"><span class="ic">' + ic + '</span>' +
        '<span class="cl">' + esc(c.k) + '</span><span class="cv">' + lbl + '</span></div>';
    });
    html += '</div>';

    /* breakdown */
    html += '<div class="card"><h2>Domain breakdown</h2><div class="kv">';
    html += '<div><span>Host</span><b>' + esc(r.host) + '</b></div>';
    html += '<div><span>Asli domain</span><b>' + esc(r.registrable || r.host) + '</b></div>';
    html += '<div><span>Ending (TLD)</span><b>.' + esc(r.suffix || '-') + '</b></div>';
    if (r.subdomain) html += '<div><span>Subdomain</span><b>' + esc(r.subdomain) + '</b></div>';
    if (r.unicodeHost && r.unicodeHost !== r.host) html += '<div><span>Screen par</span><b>' + esc(r.unicodeHost) + '</b></div>';
    html += '<div><span>Brand</span><b>' + esc(r.brand || 'koi match nahi') + '</b></div>';
    html += '</div><div class="btnrow">' +
      '<button class="ghost smallbtn primary-live" id="liveBtn" type="button">Site check karo (internet)</button>' +
      '<button class="ghost smallbtn" id="copyBtn" type="button">Report copy</button>' +
      '</div><div id="liveOut"></div></div>';

    box.innerHTML = html;

    $('#copyBtn').addEventListener('click', function () {
      var txt = 'PhishGuard, ' + r.host + '\nRisk: ' + r.score + '/100 (' + r.verdict.label + ')\n\n' +
        (bad.length ? bad.map(function (f) { return '- ' + f.title.replace(/<[^>]+>/g, '') + ' (+' + f.pts + ')'; }).join('\n')
          : '- koi red flag nahi mila') +
        '\n\nhttps://github.com/' + REPO;
      copy(txt, this);
    });
    $('#liveBtn').addEventListener('click', function () { siteCheck(r.host, r.registrable || r.host, $('#liveOut'), this); });
    /* Trust Point: score bharosa check karte hi, site check khud chal jaata hai */
    siteCheck(r.host, r.registrable || r.host, $('#liveOut'), $('#liveBtn'));
  }

  function copy(txt, btn) {
    var done = function () { var o = btn.textContent; btn.textContent = 'Copy ho gaya ✓'; setTimeout(function () { btn.textContent = o; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done).catch(function () { fallback(txt, done); });
    } else fallback(txt, done);
  }
  function fallback(txt, done) {
    var ta = document.createElement('textarea');
    ta.value = txt; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* ---------------- live site check (opt-in, needs internet) ---------------- */
  var feedCache = null;

  function doh(host, name, type, ms) {
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, ms || 9000);
    return fetch('https://' + host + '/dns-query?name=' + encodeURIComponent(name) + '&type=' + (type || 'A'),
      { headers: { accept: 'application/dns-json' }, signal: ctrl.signal })
      .then(function (r) { return r.json(); })
      .then(function (j) { clearTimeout(timer); return j; }, function (e) { clearTimeout(timer); throw e; });
  }

  function answersOf(j) { return (j && j.Answer) ? j.Answer : []; }
  function isBlocked(j) {
    return answersOf(j).some(function (a) {
      return a.data === '0.0.0.0' || a.data === '::' || a.data === '::1';
    });
  }

  function openPhish() {
    if (feedCache) return Promise.resolve(feedCache);
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 8000);
    return fetch('https://raw.githubusercontent.com/openphish/public_feed/refs/heads/main/feed.txt', { signal: ctrl.signal })
      .then(function (r) { if (!r.ok) throw new Error('feed ' + r.status); return r.text(); })
      .then(function (t) { clearTimeout(timer); return t; }, function (e) { clearTimeout(timer); throw e; })
      .then(function (t) {
        var set = {};
        t.split('\n').forEach(function (line) {
          line = line.trim();
          if (!line) return;
          try { set[new URL(line).hostname.toLowerCase()] = 1; } catch (e) {}
        });
        feedCache = set;
        return set;
      });
  }

  function rdapLookup(domain) {
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 10000);
    return fetch('https://rdap.org/domain/' + encodeURIComponent(domain), { signal: ctrl.signal })
      .then(function (r) { clearTimeout(timer); return r; }, function (e) { clearTimeout(timer); throw e; })
      .then(function (r) {
        if (r.status === 404) return null;
        if (!r.ok) throw new Error('rdap ' + r.status);
        return r.json();
      })
      .then(function (j) {
        if (!j) return null;
        var reg = null, registrar = null;
        (j.events || []).forEach(function (e) { if (e.eventAction === 'registration') reg = e.eventDate; });
        (j.entities || []).forEach(function (en) {
          if (registrar || (en.roles || []).indexOf('registrar') < 0) return;
          var v = en.vcardArray && en.vcardArray[1];
          if (v) v.forEach(function (f) { if (f[0] === 'fn') registrar = f[3]; });
        });
        return { registered: reg, registrar: registrar };
      });
  }

  function siteCheck(host, registrable, out, btn) {
    if (btn) btn.disabled = true;
    lastLive = { for: host, state: 'running' };
    repaintTop(host);
    if (out) out.innerHTML = '<div class="dnsbox">Public sources se poochh raha hoon: DNS, Cloudflare blocklist, OpenPhish, RDAP…</div>';
    var R = {}, hard = false, soft = false, ageDays = null;

    var p1 = doh('cloudflare-dns.com', host, 'A').then(function (j) {
      var ips = answersOf(j).map(function (a) { return a.data; }).filter(function (d) { return d !== '0.0.0.0'; });
      if (ips.length) R.resolve = { s: 'ok', k: 'Domain live hai', v: ips[0] + (ips.length > 1 ? ' +' + (ips.length - 1) : '') };
      else { R.resolve = { s: 'warn', k: 'Domain resolve nahi ho raha', v: 'koi A record nahi' }; soft = true; }
    }).catch(function () { R.resolve = { s: 'na', k: 'DNS check fail hua', v: 'internet dekh lo' }; });

    var p2 = doh('security.cloudflare-dns.com', host, 'A').then(function (j) {
      if (isBlocked(j)) { hard = true; R.block = { s: 'bad', k: 'Cloudflare blocklist par hai', v: 'malware/phishing' }; }
      else R.block = { s: 'ok', k: 'Cloudflare blocklist par nahi', v: '1.1.1.2' };
    }).catch(function () { R.block = { s: 'na', k: 'Blocklist check fail hua', v: '' }; });

    var p3 = openPhish().then(function (set) {
      var hit = set[host] || set[registrable];
      var n = Object.keys(set).length;
      if (hit) { hard = true; R.feed = { s: 'bad', k: 'OpenPhish phishing feed me hai', v: 'active link' }; }
      else R.feed = { s: 'ok', k: 'OpenPhish feed me nahi mila', v: n + ' active links' };
    }).catch(function () { R.feed = { s: 'na', k: 'OpenPhish feed nahi khula', v: 'CORS/network' }; });

    var p4 = rdapLookup(registrable).then(function (d) {
      if (!d || !d.registered) { R.age = { s: 'na', k: 'Domain age nahi mila', v: 'RDAP me entry nahi' }; return; }
      var t = new Date(d.registered).getTime();
      var days = Math.floor((Date.now() - t) / 86400000);
      ageDays = days;
      var label = days < 1 ? 'aaj register hua' : (days < 60 ? days + ' din purana' : (Math.floor(days / 365) >= 1 ? Math.floor(days / 365) + ' saal purana' : days + ' din purana'));
      var dateStr = new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
      if (days < 30) soft = true;
      R.age = { s: days < 30 ? 'warn' : 'ok', k: label.charAt(0).toUpperCase() + label.slice(1), v: dateStr + (d.registrar ? ' · ' + d.registrar.split(',')[0].replace(/\s+(Inc\.?|LLC|Ltd\.?|Limited|Corporation|Corp\.?|GmbH|S\.A\.|B\.V\.|Pty.*)$/i, '') : '') };
    }).catch(function () { R.age = { s: 'na', k: 'Domain age check fail hua', v: 'is TLD ka RDAP nahi khula' }; });

    var painted = false;
    function paint() {
      if (painted) return;
      painted = true;
      if (btn) btn.disabled = false;
      var ips = R.resolve && R.resolve.s === 'ok';
      lastLive = {
        for: host,
        state: 'done',
        blocked: !!(R.block && R.block.s === 'bad'),
        feed: !!(R.feed && R.feed.s === 'bad'),
        resolves: ips,
        ageDays: ageDays
      };
      var anyOk = !!(R.resolve && R.resolve.s !== 'na') || !!(R.block && R.block.s !== 'na');
      if (!anyOk) lastLive.state = 'failed';
      repaintTop(host);
      var order = ['resolve', 'block', 'feed', 'age'];
      var icon = { ok: '✓', warn: '!', bad: '✕', na: '?' };
      var html = '<div class="livebox">';
      order.forEach(function (k) {
        var r = R[k];
        if (!r) return;
        html += '<div class="lrow ' + r.s + '"><span class="lic">' + icon[r.s] + '</span>' +
          '<span class="lk">' + esc(r.k) + '</span><span class="lv">' + esc(r.v) + '</span></div>';
      });
      if (hard) {
        html += '<div class="lsum bad">Ye domain public phishing/malware blocklist par hai. Link mat kholo, login ya payment mat karo.</div>';
      } else if (soft) {
        html += '<div class="lsum warn">Koi blocklist hit nahi mila, par signal theek nahi hai (domain naya hai ya live nahi). Dhyan se chalo.</div>';
      } else {
        html += '<div class="lsum ok">Koi public blocklist par nahi mila aur domain purana hai. Ye safety ka proof nahi, sirf ek achha signal hai.</div>';
      }
      html += '<p class="fine lsrc">Sources: Cloudflare 1.1.1.2 blocklist, OpenPhish public feed, RDAP. ' +
        'URLhaus, Google Safe Browsing, PhishTank aur VirusTotal API key maangte hain, isliye app me nahi hain. ' +
        'Is check me sirf domain ka naam bahar jaata hai.</p></div>';
      if (out) out.innerHTML = html;
    }

    Promise.all([p1, p2, p3, p4]).then(paint);
    /* watchdog: slow network par panel kabhi atka na rahe */
    setTimeout(function () {
      if (!painted) {
        ['resolve', 'block', 'feed', 'age'].forEach(function (k) {
          if (!R[k]) R[k] = { s: 'na', k: 'Check time out ho gaya', v: 'network slow' };
        });
        if (lastLive && lastLive.state === 'running') lastLive.state = 'failed';
        paint();
      }
    }, 12000);
  }

  document.addEventListener('click', function (ev) {
    if (!ev.target || ev.target.id !== 'trustBtn') return;
    if (!currentResult) return;
    var out = document.getElementById('liveOut');
    siteCheck(currentResult.host, currentResult.registrable || currentResult.host, out, ev.target);
  });

  /* ---------------- batch ---------------- */
  var batchOut = $('#batchOut');
  $('#batchBtn').addEventListener('click', function () {
    var lines = $('#batchIn').value.split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 50);
    if (!lines.length) { batchOut.innerHTML = '<div class="card"><div class="err">Pehle links daalo (ek line me ek).</div></div>'; return; }
    var rows = lines.map(function (l) { return { line: l, r: analyze(l) }; });
    var counts = { red: 0, amber: 0, green: 0, err: 0 };
    var html = '<div class="card"><div class="secthead"><h3>Result</h3><span>' + rows.length + ' link</span></div><div class="sumrow">';
    rows.forEach(function (x) { counts[x.r.ok ? x.r.verdict.key : 'err']++; });
    html += '<span class="sum" style="color:#ff8fa3">khatra ' + counts.red + '</span>' +
      '<span class="sum" style="color:#ffd97a">shak ' + counts.amber + '</span>' +
      '<span class="sum" style="color:#7dffb4">saaf ' + counts.green + '</span>' +
      (counts.err ? '<span class="sum">error ' + counts.err + '</span>' : '') + '</div>';
    rows.forEach(function (x) {
      if (!x.r.ok) {
        html += '<div class="brow"><div><div class="bh">' + esc(x.line) + '</div><div class="br">' + esc(x.r.error) + '</div></div><div class="bs amber">?</div></div>';
        return;
      }
      var top = x.r.findings.filter(function (f) { return !f.good; })[0];
      var saved = lastLive; lastLive = null;
      var tp = trustOf(x.r).score; lastLive = saved;
      var tb = trustBand(tp);
      html += '<div class="brow"><div><div class="bh">' + esc(x.r.host) + '</div><div class="br">' +
        esc(top ? top.title.replace(/<[^>]+>/g, '') : 'koi red flag nahi') + '</div></div>' +
        '<div class="bs ' + tb.key + '">' + tp + '</div></div>';
    });
    html += '</div>';
    batchOut.innerHTML = html;
    batchOut._rows = rows;
  });

  $('#batchClear').addEventListener('click', function () { $('#batchIn').value = ''; batchOut.innerHTML = ''; });
  $('#batchCopy').addEventListener('click', function () {
    var rows = batchOut._rows || [];
    if (!rows.length) return;
    var txt = 'PhishGuard batch report\n\n' + rows.map(function (x) {
      return x.r.ok ? (x.r.host + ', ' + x.r.score + '/100 ' + x.r.verdict.label) : (x.line + ', error');
    }).join('\n') + '\n\nhttps://github.com/' + REPO;
    copy(txt, this);
  });

  /* ---------------- learn ---------------- */
  var LEARN = [
    { h: 'Typosquatting: ek letter ka farq', p: 'Asli site ka naam thoda badal dete hain: amazon → arnazon, google → goog1e, flipkart → flipkartt. Nazar jaldi nahi padta.', ex: 'arnazon.in' },
    { h: 'Homoglyph: doosri language ke letters', p: 'Cyrillic ya Greek ke letters Latin jaisa dikhte hain (а vs a). Domain punycode (xn--) ban jata hai, screen par asli jaisa hi dikhta hai.', ex: 'xn--pple-43d.com' },
    { h: 'Subdomain trick: asli domain aakhir me', p: 'paytm.com.verify-login.xyz me asli domain verify-login.xyz hai. Aage likha paytm.com sirf dikhawa hai.', ex: 'paytm.com.verify-login.xyz' },
    { h: 'Brand + hyphen + keyword', p: 'Brand ka naam le kar usme kyc, login, refund, verify jod dete hain. Yahi sabse zyada chalta hai, "account band ho jayega" wala darr.', ex: 'sbi-online-kyc.top' },
    { h: 'Sasti TLD', p: '.xyz .top .tk .cyou .cam jaise endings par domain 50-100 rupaye me mil jate hain, isliye phishing me inhi ka use hota hai.', ex: 'flipkart-offer.cyou' },
    { h: 'Short link', p: 'bit.ly / tinyurl asli address chhupate hain. Jisne bheja hai usse poocho, ya pehle expand karo, phir kholo.', ex: 'bit.ly/3xYz9Q' }
  ];
  var learnList = $('#learnList');
  learnList.innerHTML = LEARN.map(function (l, i) {
    return '<div class="lcard"><h3>' + esc(l.h) + '</h3><p>' + esc(l.p) + '</p>' +
      '<div class="ex">' + esc(l.ex) + '</div>' +
      '<button class="ghost try" data-i="' + i + '" type="button">Try karo</button></div>';
  }).join('');
  learnList.addEventListener('click', function (ev) {
    var b = ev.target.closest('.try');
    if (!b) return;
    input.value = LEARN[+b.dataset.i].ex;
    showTab('check');
    run();
  });

  /* ---------------- about: version, downloads, update ---------------- */
  $('#verPill').textContent = 'v' + VERSION;
  $('#aboutVer').textContent = VERSION;
  $('#footVer').textContent = 'v' + VERSION;
  $('#aboutBrands').textContent = PG.BRANDS.length;
  $('#repoLink').href = 'https://github.com/' + REPO;

  function checkRelease(manual) {
    var msg = $('#updateMsg');
    if (manual) msg.textContent = 'Check kar raha hoon…';
    var t = setTimeout(function () { if (manual) msg.textContent = 'Internet nahi mila.'; }, 9000);
    fetch('https://api.github.com/repos/' + REPO + '/releases', { headers: { accept: 'application/vnd.github+json' } })
      .then(function (r) { return r.json(); })
      .then(function (list) {
        clearTimeout(t);
        if (!Array.isArray(list)) throw new Error('bad');
        var pub = list.filter(function (x) { return !x.draft && !x.prerelease; });
        var dl = 0;
        list.forEach(function (rel) { (rel.assets || []).forEach(function (a) { dl += a.download_count || 0; }); });
        $('#aboutDl').textContent = dl.toLocaleString('en-IN');
        if (!pub.length) { if (manual) msg.textContent = 'Abhi koi release nahi mila.'; return; }
        var latest = pub[0];
        var tag = String(latest.tag_name || '').replace(/^v/, '');
        if (cmp(tag, VERSION) > 0) {
          var apk = (latest.assets || []).filter(function (a) { return /\.apk$/i.test(a.name); })[0];
          var url = apk ? apk.browser_download_url : latest.html_url;
          $('#updateBar').hidden = false;
          $('#updateBar').innerHTML = 'Naya version <b>v' + esc(tag) + '</b> aa gaya hai. <a href="' + esc(url) + '" target="_blank" rel="noopener">Download karo</a>';
          if (manual) msg.textContent = 'Naya version v' + tag + ' available hai.';
        } else if (manual) msg.textContent = 'Tum latest version par ho (v' + VERSION + ').';
      })
      .catch(function () {
        clearTimeout(t);
        if (manual) msg.textContent = 'Update check nahi ho paya, internet check karo.';
      });
  }
  function cmp(a, b) {
    var x = a.split('.').map(Number), y = b.split('.').map(Number);
    for (var i = 0; i < 3; i++) { if ((x[i] || 0) > (y[i] || 0)) return 1; if ((x[i] || 0) < (y[i] || 0)) return -1; }
    return 0;
  }
  $('#updateBtn').addEventListener('click', function () { checkRelease(true); });
  checkRelease(false);

  /* ---------------- deep link ?q= ---------------- */
  var params = new URLSearchParams(location.search);
  if (params.get('q')) { input.value = params.get('q'); showTab('check'); run(); }
  if (params.get('tab') === 'batch') showTab('batch');
})();

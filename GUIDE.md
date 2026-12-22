# מדריך הלמידה: מה ללמוד בכל שלב, באיזה סדר ומאיפה

ROADMAP.md אומר **מה** יש בתוכנית. הקובץ הזה מסביר **איך** ללמוד אותה: לכל נושא יש מטרה, צעדים לפי הסדר עם מקור לכל צעד, ובדיקה עצמית. השעות הן הערכה, והן מסתכמות לשעות שב־ROADMAP. האתר נבנה משני הקבצים יחד.

איך עובדים עם נושא: קוראים את המטרה, עושים את הצעדים לפי הסדר, ומסמנים "הושלם" רק כשעוברים את הבדיקה העצמית והתוצר נמצא בריפו.

## שלב 0

**המטרה:** להגיע ליום הראשון בתפקיד כשאתה מבין את השפה ואת התהליך, ולא מומחה. בסוף השלב תדע לשכפל כונן ולאמת אותו, לפתוח אותו ב־Autopsy, לעקוב אחרי ארנק ולכתוב על זה דוח קצר.

**למה בסדר הזה:** שבוע 1 הוא ראיות (שרשרת משמורת, שכפול, Autopsy), כי ראיה שנאספה לא נכון נפסלת וכל השאר לא משנה. שבוע 2 הוא כסף (קריפטו ו־AML), כי אלה התיקים היומיומיים. שבוע 3 מחבר את הכסף לאדם (OSINT) ומוסיף רשת וזיכרון ברמת היכרות.

**אם אין זמן:** אל תוותר על שרשרת משמורת, Autopsy, מעקב עסקאות ו־AML. את Wireshark ו־Volatility אפשר להעביר לשלב 1.

### DFIR process + chain of custody

**המטרה:** להבין את הדרך של ראיה מהתפיסה ועד בית המשפט, ולמה כל מעבר שלה מתועד.

1. (0.5h) **מה זה DFIR:** ההבדל בין חקירה פורנזית לתגובה לאירוע, ומהם artifact, ‏timeline ו־order of volatility. מקור: [TryHackMe: DFIR An Introduction](https://tryhackme.com/room/introductoryroomdfirmodule), משימות 1–5.
2. (0.75h) **ארבעת שלבי התהליך:** איסוף, בחינה, ניתוח ודיווח. מקור: [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final), רק פרק 3. אין צורך לקרוא את כל המסמך.
3. (0.75h) **תרגול:** מלא טופס שרשרת משמורת לדיסק און קי שלך: מי, מתי, איפה, מספר סידורי, hash וכל העברה. תבנית: [chain-of-custody.md](https://github.com/EdenAlon23/learning-journey/blob/main/templates/chain-of-custody.md).

**סיימת כש:** אתה יכול להסביר בדקה למה טלפון דולק מטופל לפני מחשב כבוי, ומה קורה לראיה אם חסרה שורה בטופס.

### Imaging + hash verification

**המטרה:** ליצור עותק מדויק ביט אחר ביט ולהוכיח שהוא זהה למקור.

1. (0.25h) **מושגים:** image מול העתקת קבצים, write blocker, פורמט raw מול E01, ולמה משווים SHA-256. מקור: [NIST SP 800-86](https://csrc.nist.gov/pubs/sp/800/86/final), החלק על איסוף נתונים מקבצים (פרק 4).
2. (0.5h) **תרגול:** שכפל דיסק און קי קטן פעמיים, ב־FTK Imager (Windows) וב־`dd` (Linux), והשווה `sha256sum`. רקע וסרטונים: [13Cubed](https://www.youtube.com/@13cubed). לפני `dd` בדוק פעמיים מה ה־`if` ומה ה־`of`, כי טעות דורסת כונן.
3. (0.25h) **תוצר:** write-up קצר עם שני ה־hash ומה קרה כששינית בית אחד ובדקת שוב.

**סיימת כש:** שני ה־image נותנים אותו hash, ואתה יודע להסביר מה אומר hash שונה.

### Autopsy disk analysis

**המטרה:** לפתוח image בכלי חינמי ולענות על שאלה חקירתית, לא רק לעיין בקבצים.

1. (0.5h) **הכלי:** יצירת case, ‏Data Source, ‏Ingest Modules, חיפוש מילות מפתח, Timeline ו־Reporting. מקור: [המדריך הרשמי של Autopsy](https://sleuthkit.org/autopsy/docs/user-docs/latest/), רק הדפים על הנושאים האלה.
2. (1h) **תרגול:** הורד את [M57-Jean](https://digitalcorpora.org/corpora/scenarios/m57-jean) (שני קבצי E01 ו־E02 באותה תיקייה). השאלה: איך גיליון השכר הסודי יצא מהמחשב של Jean? חפש את הקובץ, את המיילים ואת הזמנים.
3. (0.5h) **תוצר:** דוח של עמוד אחד: השאלה, הממצאים עם זמן ונתיב, והמסקנה. זה גם קלט לדוגמה ל־Timeline builder.

**סיימת כש:** יש לך תשובה לשאלה עם לפחות שתי ראיות שתומכות זו בזו. הפתרון הרשמי מוצפן, אז המבחן הוא איכות הנימוק.

### Linux CLI

**המטרה:** לנוע, לחפש ולסנן טקסט בטרמינל בלי לחשוב.

1. (0.5h) **פקודות בסיס:** `ls`, `cd`, `cat`, `file`, `find`, `grep`, הרשאות ו־pipes. מקור: [The Linux Command Line](https://linuxcommand.org/tlcl.php) (PDF חינמי), החלק הראשון, ככל שצריך תוך כדי.
2. (1.25h) **תרגול:** [OverTheWire Bandit](https://overthewire.org/wargames/bandit/), שלבים 0–15. נתקעת יותר מ־10 דקות? קרא את ה־`man` של הפקודה שמוצעת בדף השלב.
3. (0.25h) **תוצר:** שורה לכל שלב ב־`notes/linux/bandit.md`: איזו פקודה למדת. בלי סיסמאות, זה מה שמבקשים מנהלי האתר.

**סיימת כש:** אתה מוצא קובץ לפי גודל והרשאות וסופר שורות ייחודיות בעזרת pipe אחד.

### Bitcoin + Ethereum fundamentals

**המטרה:** לקרוא עסקה ולהבין מי שילם, למי, ומה חזר אליו.

1. (0.75h) **מודל UTXO:** קלטים, פלטים, עודף ועמלה, והקשר בין מפתח לכתובת. מקור: [Mastering Bitcoin](https://github.com/bitcoinbook/bitcoinbook), פרק 2 במלואו, ואז רפרוף על פרקים 4 ו־6.
2. (0.5h) **מודל החשבונות:** יתרה, nonce, ‏gas, חוזה חכם וטוקן, ולמה העברת USDT היא קריאה לחוזה. מקור: [Mastering Ethereum](https://github.com/ethereumbook/ethereumbook), פרק 2 והתחלת פרק 10 (Tokens).
3. (0.75h) **תרגול ותוצר:** פענח עסקת BTC אחת ב־[Blockchair](https://blockchair.com/) והעברת USDT אחת ב־[Tronscan](https://tronscan.org/), וכתוב "איך קוראים עסקה" עם צילומי מסך.

**סיימת כש:** אתה מזהה את פלט העודף בעסקת ביטקוין ומסביר למה ב־Ethereum אין דבר כזה.

### Tracing: peel chains, change, exchanges

**המטרה:** לעקוב אחרי כסף כמה קפיצות קדימה, ולעצור במקום שבו יש מי שיודע שם.

1. (0.5h) **דפוסים:** peel chain, איחוד קלטים, כתובת הפקדה בבורסה, מיקסר. מקור: [Bitcoin Wiki: Privacy](https://en.bitcoin.it/wiki/Privacy), סעיפים 3.1 ו־3.2.
2. (0.25h) **סימנים מחשידים:** מה הופך תנועה לחשודה. מקור: [FATF: דגלים אדומים בנכסים וירטואליים](https://www.fatf-gafi.org/en/publications/Methodsandtrends/Virtual-assets-red-flag-indicators.html).
3. (1h) **תרגול:** בחר כתובת של פריצה שפורסמה, ועקוב 5 קפיצות ב־[Etherscan](https://etherscan.io/). תעד לכל קפיצה: hash, זמן, סכום, יעד, ותווית. ציור הגרף אפשרי ב־[Breadcrumbs](https://get.breadcrumbs.app/) אם התוכנית החינמית מספיקה.
4. (0.25h) **תוצר:** טבלת הקפיצות היא מקרה הבדיקה הראשון של ChainTrace. רק כתובות שפורסמו בציבור.

**סיימת כש:** אתה יודע להגיד איפה המעקב נעצר ולמי היית פונה בבקשת מידע.

### AML typologies + Israeli framework

**המטרה:** לזהות דפוס הלבנה ולדעת לאיזו מסגרת חוקית הוא שייך.

1. (0.5h) **שלושת השלבים:** השמה, ריבוד והטמעה, ו־structuring. מקור: [FATF: הלבנה דרך חלפני כספים](https://fatf-gafi.org/en/publications/Methodsandtrends/Moneylaunderingthroughmoneyremittanceandcurrencyexchangeproviders.html), התקציר ופרק הטיפולוגיות.
2. (1h) **ניתוח דיווח חשוד:** מה יש בדיווח, ואיך בונים ממנו השערה. מקור: [Basel LEARN](https://learn.baselgovernance.org), הקורס Operational Analysis of Suspicious Transaction Reports (חינם, עם תעודה).
3. (0.75h) **המסגרת בישראל, בעברית:** סעיפים 2–4 (העבירות) ו־7 (חובות הזיהוי והדיווח) ב[חוק איסור הלבנת הון](https://fs.knesset.gov.il/15/law/15_lsr_300267.pdf), ואז [הדגלים האדומים של הרשות לאיסור הלבנת הון](https://www.gov.il/blobFolder/dynamiccollectorresultitem/red-flags-01122019-va/he/professional-docs_red_flags_01122019_va.pdf). הקישור לחוק הוא לנוסח המקורי מ־2000. החוק תוקן מאז, אז לעבודה בדוק נוסח עדכני.
4. (0.75h) **תוצר:** דף אחד: 10 דגלים אדומים, ולכל אחד איך הוא נראה בדף חשבון. אלה הכללים של Bank-statement analyzer.

**סיימת כש:** אתה מסביר מה ההבדל בין structuring לבין פעילות תזרימית רגילה, ונותן דוגמה במספרים.

### OSINT methodology

**המטרה:** לעבור מפרט אחד (שם משתמש, טלפון, ארנק) לאדם, ולתעד כל צעד כך שאפשר לשחזר אותו.

1. (0.75h) **שיטה:** הגדרת שאלה, איסוף, הצלבה, רמת ביטחון ותיעוד. מקור: [Basel LEARN](https://learn.baselgovernance.org), הקורס Open-source Intelligence.
2. (0.25h) **ארגז כלים:** אילו כלים יש לפי קטגוריה. מקור: [Bellingcat Toolkit](https://bellingcat.gitbook.io/toolkit), הקטגוריות People, ‏Social Media ו־Websites.
3. (0.75h) **תרגול:** חקור את עצמך בלבד: שם משתמש, מייל, דומיין. לכל ממצא רשום מקור, זמן, צילום מסך ורמת ביטחון.
4. (0.25h) **תוצר:** write-up על השיטה, בלי לפרסם פרטים אישיים שמצאת על עצמך. הריפו ציבורי.

**סיימת כש:** מישהו אחר יכול לחזור על הצעדים שלך ולהגיע לאותם ממצאים.

### Network forensics (Wireshark)

**המטרה:** לפתוח קובץ PCAP ולענות: מי דיבר עם מי, מתי, ומה עבר.

1. (0.75h) **הכלי:** מסננים, Follow Stream, סטטיסטיקות וחילוץ קבצים. מקור: [Wireshark Masterclass של Chris Greer](https://www.classcentral.com/course/youtube-wireshark-masterclass-65907), שיעורים 1, 5, 8 ו־9.
2. (0.25h) **עזר:** תחביר המסננים. מקור: [המדריך של Wireshark](https://www.wireshark.org/docs/wsug_html_chunked/), פרק 6.
3. (0.75h) **תרגול:** התרגיל "Easy as 123" ב־[malware-traffic-analysis.net](https://malware-traffic-analysis.net/training-exercises.html). אלה הקלטות של נוזקה אמיתית, אז פתח אותן במכונה וירטואלית ואל תריץ קבצים שחילצת.
4. (0.25h) **תוצר:** write-up עם רשימת IOC: כתובות IP, דומיינים ו־hashes.

**סיימת כש:** אתה מוצא את המחשב הנגוע (IP, שם מחשב, משתמש) בעזרת מסננים בלבד.

### Memory forensics (Volatility 3)

**המטרה:** להכיר מה יש ב־RAM ואיך שולפים ממנו תהליכים וחיבורי רשת.

1. (0.75h) **הכלי:** התקנה, `windows.info`, `windows.pslist`, `windows.cmdline`, `windows.netstat`. מקור: [DFIRScience: Introduction to Memory Forensics with Volatility 3](https://www.classcentral.com/course/youtube-introduction-to-memory-forensics-with-volatility-3-125851).
2. (0.25h) **תחביר:** המבנה של פקודה ודוגמת פלט. מקור: [Volatility 3: Windows Tutorial](https://volatility3.readthedocs.io/en/latest/getting-started-windows-tutorial.html).
3. (0.75h) **תרגול:** [MemLabs](https://github.com/stuxnet999/MemLabs), ‏Lab 1. מצא את רשימת התהליכים ומה המשתמש עשה.
4. (0.25h) **תוצר:** write-up "ה־image הראשון שלי": הפקודות, הפלט ומה הסקת.

**סיימת כש:** אתה יודע להסביר איך מזהים תהליך חשוד לפי האב שלו, הנתיב ושורת הפקודה.

## שלב 1

**המטרה:** לעבור מהיכרות ליכולת עבודה. בסוף השלב אתה לוקח image או גיבוי טלפון מקליטה ועד דוח מבוסס ציר זמן, ומפעיל ניתוח דפי בנק אוטומטי ב־Python.

**למה בסדר הזה:** Python עם pandas ו־Linux קודם, כי הם כלי העבודה של כל שאר הנושאים. אחריהם AML וקריפטו, שמזינים את התיקים היומיומיים. ואז Windows, זיכרון ומובייל, שדורשים יותר ריכוז ומעבדות ארוכות. את הרשתות אפשר ללמוד במקביל, סרטון או שניים ביום.

**סדר מומלץ:** pandas ← Linux ← AML ← קריפטו ← Windows ← זיכרון ← מובייל, ורשתות לאורך כל השלב.

### Windows artifacts + timeline analysis

**המטרה:** לשחזר מה משתמש עשה ומתי, מתוך עקבות ש־Windows משאיר לבד.

1. (4h) **ה־artifacts:** ‏Registry, ‏Prefetch, קובצי LNK, ‏Jump Lists, ‏ShellBags, ‏MFT ו־Event Logs. לכל אחד רשום: מה הוא מוכיח ומה הוא לא מוכיח. מקור: הסדרה Introduction to Windows Forensics בערוץ [13Cubed](https://www.youtube.com/@13cubed).
2. (2h) **הכלים:** MFTECmd, ‏PECmd, ‏EvtxECmd ו־Timeline Explorer. מקור: [הכלים של Eric Zimmerman](https://ericzimmerman.github.io/). הרץ אותם על המחשב שלך.
3. (1h) **ציר זמן מאוחד:** איך כלי אחד ממזג את כל המקורות. מקור: [התיעוד של Plaso](https://plaso.readthedocs.io/), המדריך למשתמש.
4. (3h) **תרגול:** שתי מעבדות Endpoint Forensics חינמיות ב־[CyberDefenders](https://cyberdefenders.org/blueteam-ctf-challenges/).
5. (5h) **תוצר:** Forensic timeline builder v0: סקריפט שקורא CSV של MFTECmd ושל EvtxECmd, מאחד ל־UTC, ממיין ומייצא.

**סיימת כש:** אתה מוכיח שקובץ מסוים נפתח על ידי משתמש מסוים, משני מקורות בלתי תלויים.

### Memory forensics, deeper

**המטרה:** לחקור נוזקה שרצה בזיכרון ולתעד שרשרת תקיפה.

1. (1.5h) **עומק:** `windows.pstree`, `windows.malfind`, `windows.dumpfile`, `windows.handles` והזרקת קוד. מקור: [התיעוד של Volatility 3](https://volatility3.readthedocs.io/) והשיעורים על handles ו־registry אצל [DFIRScience](https://www.classcentral.com/course/youtube-introduction-to-memory-forensics-with-volatility-3-125851).
2. (1.5h) **מעבדה ראשונה:** [RedLine](https://cyberdefenders.org/blueteam-ctf-challenges/redline/) ב־CyberDefenders (קל, כ־45 דקות, ועוד זמן לכתיבה).
3. (2h) **מעבדה שנייה:** [Volatility Traces](https://cyberdefenders.org/blueteam-ctf-challenges/volatility-traces/). נעולה לחשבון חינמי? עשה במקומה [MemLabs](https://github.com/stuxnet999/MemLabs), ‏Lab 2.
4. (3h) **תוצר:** שני write-ups, וייבוא של פלט `windows.pslist` ל־timeline builder.

**סיימת כש:** אתה מסביר איך מצאת את התהליך הזדוני בלי להסתמך על שמו.

### Mobile forensics basics

**המטרה:** להבין איפה אפליקציות שומרות מידע ואיך קוראים הודעות מתוך מסד SQLite.

1. (1.5h) **מבנה:** סוגי חילוץ (לוגי, מערכת קבצים, פיזי), התיקייה `/data/data` ו־SQLite עם WAL. מקור: [Android Forensics References](https://github.com/RealityNet/Android-Forensics-References).
2. (1.5h) **הכלים:** מה ALEAPP ו־iLEAPP מפענחים, ולמה חייבים לאמת את הפלט שלהם. מקור: [ההרצאה ב־DFRWS](https://dfrws.org/presentation/ileapp-aleapp-parse-and-validate-mobile-forensic-artifacts-with-python/) וה־README של [ALEAPP](https://github.com/abrignoni/ALEAPP).
3. (3h) **תרגול:** הרץ ALEAPP על Android 13 מתוך [Digital Corpora: Cell Phones](https://digitalcorpora.org/corpora/cell-phones/). הקבצים גדולים (עשרות GB בחלק מהגרסאות), אז בדוק מקום בדיסק. Android 11 שוקל 10.9GB ומתאים אם חסר מקום.
4. (4h) **תוצר:** סקריפט Python שפותח מסד הודעות לקריאה בלבד ומחלץ טלפונים, ארנקים ושמות. זו הגרסה הראשונה של Entity extractor.

**סיימת כש:** אתה מאמת הודעה אחת מהדוח של ALEAPP ישירות ב־SQL.

### Crypto tracing, deeper: bridges, mixers, USDT-TRON, clustering

**המטרה:** להמשיך מעקב גם כשהכסף מחליף רשת או עובר מיקסר, ולדעת כמה לסמוך על המסקנה.

1. (2h) **קיבוץ כתובות:** ההיוריסטיקה של קלטים משותפים, זיהוי עודף, ומתי הן נכשלות. מקור: [Bitcoin Wiki: Privacy](https://en.bitcoin.it/wiki/Privacy), סעיף 3, ואחריו הסעיפים על CoinJoin ומיקסרים.
2. (2h) **טוקנים וגשרים:** תקן ERC-20, ‏DeFi ורשתות שכבה 2. מקור: [Mastering Ethereum](https://github.com/ethereumbook/ethereumbook), פרקים 10, 13 ו־16.
3. (1h) **USDT על TRON:** איך נראית העברת TRC-20, ‏energy ועמלות, ולמה הרשת הזו נפוצה. מקור: [Tronscan](https://tronscan.org/), תוך כדי בדיקה של העברות אמיתיות.
4. (4h) **תרגול:** מקרה ציבורי אחד עם מעבר גשר, מקצה לקצה. התאם את שני הצדדים לפי סכום, זמן וכתובת יעד.
5. (6h) **תוצר:** ChainTrace v1: ‏Python ששולף עסקאות מ־API חינמי של [Etherscan](https://etherscan.io/) או Tronscan, ומוציא טבלת קפיצות ו־CSV של הגרף.

**סיימת כש:** כל קפיצה בדוח שלך מסומנת: עובדה, הסקה חזקה או השערה.

### AML analysis: source/application of funds, money flows

**המטרה:** להפוך דפי חשבון גולמיים לסיפור כספי שאפשר להציג בתיק.

1. (2.5h) **מקורות ושימושים:** האם ההכנסה המוכרת מסבירה את ההוצאות? מקור: [Basel LEARN](https://learn.baselgovernance.org), הקורס Source and Application of Funds Analysis.
2. (1.5h) **ניתוח והצגה:** ‏Financial Analysis using Excel ואז Visualise Cases and Flows of Money, שניהם ב־[Basel LEARN](https://learn.baselgovernance.org).
3. (1h) **ההקשר המקומי, בעברית:** מקרים ומגמות בישראל. מקור: [פרסומי הרשות לאיסור הלבנת הון](https://www.gov.il/he/departments/impa), הדוח השנתי האחרון.
4. (2h) **תרגול:** בנה דף חשבון סינתטי, והסתר בו structuring ו־round-tripping. לעולם לא נתונים אמיתיים.
5. (5h) **תוצר:** Bank-statement analyzer v1: כללי pandas לפיצול הפקדות, כניסה ויציאה מהירה, סכומים עגולים וחלפנים.

**סיימת כש:** הכלי מוצא את מה שהסתרת, ואתה יודע כמה התראות שווא הוא נתן.

### Python + pandas for investigators

**המטרה:** לקחת קובץ מבולגן ולהגיע לתשובה מהר ובצורה שאפשר לחזור עליה.

1. (2.5h) **הבסיס:** DataFrame, סינון, קיבוץ, חיבור טבלאות וערכים חסרים. מקור: [Kaggle Learn: Pandas](https://www.kaggle.com/learn/pandas) (תרגילים בדפדפן ותעודה).
2. (2.5h) **מה שחשוב לחקירה:** טעינת קבצים (פרק 6), ניקוי (7), מיזוג (8) וסדרות זמן (11). מקור: [Python for Data Analysis](https://wesmckinney.com/book/).
3. (3h) **תוצר:** פונקציות טעינה וניקוי ל־Bank-statement analyzer, עם בדיקות pytest לתאריכים, לסכומים שליליים ולשורות כפולות. עזר: [התיעוד של pandas](https://pandas.pydata.org/docs/).

**סיימת כש:** אתה טוען CSV בעברית עם תאריכים ישראליים בלי שהיום והחודש מתחלפים.

### Linux admin + Bash

**המטרה:** לנהל תחנת עבודה פורנזית ולהפוך עבודה חוזרת לסקריפט.

1. (3h) **ניהול:** תהליכים, הרשאות, רשת ועיבוד טקסט. מקור: [LFS101](https://training.linuxfoundation.org/training/introduction-to-linux/) (חינם, 90 ימי גישה). רק פרקים 7, 9, 10, 13, 14 ו־18, כי הקורס המלא הוא 60 שעות.
2. (1h) **Bash:** משתנים, לולאות, תנאים וציטוט נכון. מקור: פרקים 15–16 ב־LFS101, ועזר ב־[TLCL](https://linuxcommand.org/tlcl.php), החלק על סקריפטים.
3. (2.5h) **תרגול:** [Bandit](https://overthewire.org/wargames/bandit/), שלבים 16–34.
4. (1.5h) **תוצר:** סקריפט שמחשב SHA-256 לכל קובץ בתיקייה ושומר CSV, כמו רשימת מוצגים.

**סיימת כש:** הסקריפט עובד גם על שמות קבצים עם רווחים ועברית.

### Networking deep: subnetting, DNS, TLS, VPN

**המטרה:** להבין תשובה מספק אינטרנט, ומה VPN או Tor מסתירים ומה לא.

1. (3h) **כתובות ותתי־רשתות:** מודל OSI,‏ IPv4,‏ NAT וחישוב subnet. מקור: [Professor Messer Network+ N10-009](https://www.professormesser.com/network-plus/n10-009/n10-009-video/n10-009-training-course/), סעיפים 1.1 ו־1.7.
2. (1h) **DNS ו־VPN:** רשומות DNS, ‏VPN וגישה מרחוק. מקור: אותו קורס, סעיפים 3.4 ו־3.5.
3. (3h) **תרגול מודרך:** [Cisco NetAcad: Networking Basics](https://www.netacad.com/) עם Packet Tracer ותג בסיום. דלג על מה שכבר למדת אצל Messer.
4. (2h) **תוצר:** הקלט ב־Wireshark את עצמך נכנס לאתר, ומצא את שאילתת ה־DNS ואת לחיצת היד של TLS. כתוב מה ספק האינטרנט רואה ומה לא.

**סיימת כש:** אתה מסביר למה כתובת IP בלי שעה ואזור זמן לא מספיקה לזיהוי מנוי, ומה CGNAT עושה לזה.

## שלב 2

**המטרה:** לעבור מחקירת מה שקרה להבנה איך תוקפים ואיך מגלים. בסוף השלב יש לך 20 write-ups של PortSwigger, מודל איומים וסריקות אבטחה ל־Investigation Suite, וכללי זיהוי משלך.

**למה בסדר הזה:** OWASP ראשון, כי בלי להכיר חולשות אי אפשר לסקור קוד או לכוון סורקים. אחריו סקירת קוד ו־SAST על הקוד שלך. ואז Windows ו־AD לפני SIEM ו־Sigma, כי צריך להבין את האירועים לפני שמחפשים אותם. בדיקות ‎.NET ו־React מתאימות להפסקות בין נושאי הסייבר.

**סדר מומלץ:** OWASP ← סקירת קוד ← SAST/DAST ← Windows/AD ← Splunk ← Sigma/YARA, ובדיקות ‎.NET/React במקביל.

### OWASP Top 10 hands-on + Burp

**המטרה:** לנצל כל חולשה נפוצה במעבדה, ואז לדעת איך מתקנים אותה בקוד.

1. (1h) **המפה:** עשר הקטגוריות של 2025, מ־Broken Access Control ועד Mishandling of Exceptional Conditions. מקור: [OWASP Top 10](https://owasp.org/Top10/).
2. (8h) **חולשות צד שרת:** path traversal, בקרת גישה, אימות, SSRF, העלאת קבצים, command injection ו־SQL injection. מקור: [המסלול Server-side vulnerabilities](https://portswigger.net/web-security/learning-paths/server-side-vulnerabilities-apprentice), תוך כדי היכרות עם Burp Proxy ו־Repeater.
3. (5h) **חולשות צד לקוח:** XSS, ‏CSRF ו־CORS. מקור: [כל החומרים של PortSwigger](https://portswigger.net/web-security/all-materials).
4. (7h) **עומק:** מעבדות Practitioner ב־SQLi, ב־XSS, בבקרת גישה וב־JWT, מאותו דף.
5. (4h) **תוצר:** 20 write-ups קצרים. בכל אחד: החולשה, הבקשה, ואיך מונעים אותה ב־ASP.NET Core או ב־React.

**סיימת כש:** אתה פותר מעבדת Apprentice חדשה בלי לפתוח את הפתרון.

### Secure code review, STRIDE, ASVS

**המטרה:** למצוא בעיות אבטחה בקוד ובתכנון לפני שמישהו אחר ימצא.

1. (2h) **מודל איומים:** תרשים זרימת נתונים, גבולות אמון ושש הקטגוריות של STRIDE. מקור: [OWASP Threat Modeling Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html) ו־[Microsoft Threat Modeling Tool](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool).
2. (2h) **סקירת קוד:** לעקוב אחרי קלט מהכניסה ועד השימוש בו. מקור: [OWASP Code Review Guide](https://owasp.org/www-project-code-review-guide/).
3. (3h) **תרגול:** הרץ את [Juice Shop](https://owasp.org/www-project-juice-shop/) ב־Docker, מצא חולשה בדפדפן ואז את השורה בקוד שגורמת לה.
4. (3h) **תוצר:** מודל STRIDE ורשימת בדיקה של [ASVS 5.0](https://github.com/OWASP/ASVS) ברמה 1 לכל ה־Investigation Suite.

**סיימת כש:** לכל איום במודל יש החלטה: מטופל, מתקבל או משימה פתוחה.

### SAST/DAST + dependency scanning

**המטרה:** שכל PR ייבדק אוטומטית, ושתדע להבדיל בין ממצא אמיתי להתראת שווא.

1. (1.5h) **SAST:** איך כלל עובד ואיך כותבים אחד. מקור: [התיעוד של Semgrep](https://semgrep.dev/docs/).
2. (1.5h) **זרימת נתונים ותלויות:** [CodeQL](https://codeql.github.com/docs/) לקוד ו־[Trivy](https://trivy.dev/) לתלויות ול־images.
3. (2h) **DAST:** סריקה של אפליקציה רצה. מקור: [ZAP](https://www.zaproxy.org/), על Juice Shop מקומי בלבד. אל תסרוק אתר שאינו שלך.
4. (3h) **תוצר:** workflow ב־GitHub Actions שמריץ CodeQL, ‏Semgrep ו־Trivy, ומכשיל build על ממצא חמור.

**סיימת כש:** מיינת את כל הממצאים בריפו אחד שלך ונימקת כל אחד שסגרת.

### SIEM queries (Splunk)

**המטרה:** לשאול שאלות על מיליוני שורות לוג ולקבל תשובה.

1. (4h) **יסודות SPL:** חיפוש, שדות, `stats`, `timechart` וזמן. מקור: [הקורסים החינמיים של Splunk](https://www.splunk.com/en_us/training/free-courses/overview.html): ‏Intro to Splunk, ‏Using Fields, ‏Working with Time ו־Statistical Processing.
2. (0.5h) **עזר:** [Splunk Search Reference](https://docs.splunk.com/Documentation/Splunk/latest/SearchReference/) לפקודות שאתה לא מכיר.
3. (4.5h) **תרגול:** [Boss of the SOC v1](https://github.com/splunk/botsv1). הורד את גרסת attack-only (135MB) ולא את המלאה (6.1GB).
4. (3h) **תוצר:** 10 שאילתות ציד, ולכל אחת מה היא מחפשת ומה ייתן בה התראת שווא.

**סיימת כש:** אתה משחזר את שרשרת התקיפה ב־BOTS לפי סדר זמנים.

### Sigma + YARA + MITRE ATT&CK

**המטרה:** להפוך ממצא חד־פעמי לכלל שאפשר להפעיל על כל תיק.

1. (1.5h) **השפה המשותפת:** טקטיקה, טכניקה ונוהל. מקור: [MITRE ATT&CK](https://attack.mitre.org/). מפה מעבדה אחת משלב 1 לטכניקות.
2. (1.5h) **Sigma:** כללים ללוגים והמרה ל־Splunk. מקור: [התיעוד של Sigma](https://sigmahq.io/docs/), הדפים Getting Started ו־Rules.
3. (1.5h) **YARA:** כללים לקבצים ולזיכרון. מקור: [התיעוד של YARA](https://yara.readthedocs.io/), הפרק Writing YARA rules והמודול PE.
4. (3.5h) **תוצר:** 3 כללי Sigma ו־3 כללי YARA בתיקייה `detection/`, כל אחד ממופה לטכניקה ונבדק על דוגמה חיובית ושלילית.

**סיימת כש:** אף כלל לא נדלק על קובצי Windows תקינים.

### Windows internals + Active Directory

**המטרה:** להבין איך משתמש מזדהה ברשת ארגונית, ואיך זה נראה בלוגים.

1. (2.5h) **פנים המערכת:** תהליכים, שירותים, הרשאות ו־tokens. מקור: [Sysinternals](https://learn.microsoft.com/en-us/sysinternals/), עבודה עם Process Explorer,‏ Autoruns ו־Sysmon.
2. (2.5h) **Active Directory:** דומיין, OU,‏ GPO ו־Kerberos. מקור: [Microsoft Learn: AD DS](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview).
3. (1h) **אירועי אבטחה:** [4624](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624) (כניסה), [4625](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625) (כישלון), 4688 (תהליך חדש) ו־[4769](https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-4769) (כרטיס Kerberos).
4. (3h) **תרגול:** בנה מעבדה עם Domain Controller אחד ומחשב לקוח. יש לך כ־24GB RAM? אפשר [GOAD](https://github.com/Orange-Cyberdefense/GOAD).
5. (3h) **תוצר:** דף סיכום של Event IDs, וקורא EVTX ל־timeline builder.

**סיימת כש:** אתה מבדיל בלוג בין כניסה מקומית, כניסת רשת ו־RDP לפי Logon Type.

### .NET + React depth: integration and E2E tests

**המטרה:** לבדוק את המערכת כמו שהיא רצה באמת, מול מסד נתונים אמיתי ודפדפן אמיתי.

1. (3h) **בדיקות אינטגרציה:** PostgreSQL אמיתי בקונטיינר לכל ריצה, במקום מסד בזיכרון שמתנהג אחרת. מקור: [Testcontainers for .NET](https://dotnet.testcontainers.org/) ו־[ASP.NET Core docs](https://learn.microsoft.com/en-us/aspnet/core/), הפרק על integration tests.
2. (1h) **לוגים מובנים:** [Serilog](https://serilog.net/), כדי שהלוג יהיה ניתן לחיפוש ולא סתם טקסט.
3. (1.5h) **מצב שרת ב־React:** ‏cache, ‏invalidation ומצבי טעינה. מקור: [TanStack Query](https://tanstack.com/query/latest).
4. (4.5h) **תוצר:** 5 זרימות מקצה לקצה עם [Playwright](https://playwright.dev/), וכל הבדיקות ירוקות ב־CI של ה־Suite.

**סיימת כש:** שברת בכוונה שאילתה, והבדיקה תפסה את זה.

## שלב 3

**המטרה:** להפוך את ה־Investigation Suite למערכת שרצה בענן, ולהיות מוכן לראיונות. זה השלב הארוך ביותר, כי הוא בונה את תיק העבודות.

**למה בסדר הזה:** Docker, ‏CI/CD ו־Azure קודם, כי כל השאר נפרס עליהם. אחריהם Terraform, ‏Kubernetes ו־Observability. ואז תכנון מערכות, RabbitMQ ו־Neo4j, שמשפרים את ה־Suite עצמו. LeetCode, מעבדת DFIR חודשית וכתיבה רצים לאורך כל השלב.

**סדר מומלץ:** Docker ← CI/CD ← Azure ← Terraform ← AWS ← Kubernetes ← Observability ← תכנון מערכות ← Neo4j ← דפוסי תכנון. כל שבוע: 2–4 בעיות LeetCode.

### Azure (IAM, networking, deployment)

**המטרה:** לפרוס את ה־Suite בענן בלי סיסמאות בקוד, ולהבין אילו לוגים נשארים.

1. (5h) **יסודות:** אזורים, מחשוב, רשת, אחסון, זהויות ותמחור. מקור: [המסלול AZ-900 ב־Microsoft Learn](https://learn.microsoft.com/en-us/training/courses/az-900t00). הלמידה חינמית, מבחן ההסמכה בתשלום.
2. (3h) **תרגול ניהול:** מנוי, רשת, VM ואחסון. מקור: [Applied Skills: Azure management tasks](https://learn.microsoft.com/en-us/credentials/applied-skills/get-started-with-azure-management-tasks/). אחרי ניסיון צריך להמתין 72 שעות, אז הגע מוכן.
3. (2h) **זהויות:** Entra ID, ‏RBAC ו־managed identity. מקור: [Azure docs](https://learn.microsoft.com/en-us/azure/).
4. (8h) **תוצר:** ה־API והמסד של ה־Suite על Azure עם managed identity. הגדר התראת תקציב לפני שאתה יוצר משהו.

**סיימת כש:** אין אף סוד בהגדרות האפליקציה, והיא עדיין מתחברת למסד.

### AWS security basics

**המטרה:** להכיר את הענן השני, ובעיקר את טעויות ההגדרה הנפוצות בו.

1. (3h) **היכרות:** IAM, ‏S3, ‏EC2 ו־VPC. מקור: [AWS Skill Builder: Cloud Practitioner Essentials](https://skillbuilder.aws/). הקורס המלא הוא 12:45 שעות, אז רק היחידות על ארבעת אלה ועל אבטחה.
2. (3.5h) **תרגול:** flaws.cloud, שלבים 1–6: ‏bucket פתוח, מפתחות שדלפו ו־metadata. הכתובת היא http://flaws.cloud (בלי https).
3. (1.5h) **תוצר:** write-up של flAWS, ותג חינמי מ־[AWS badges](https://aws.amazon.com/training/badges/).

**סיימת כש:** לכל שלב ב־flAWS אתה יודע איזו הגדרה הייתה מונעת אותו.

### IaC (Terraform)

**המטרה:** לתאר תשתית בקוד, כך שאפשר למחוק הכל ולבנות מחדש בפקודה.

1. (2h) **יסודות:** providers,‏ resources,‏ plan,‏ apply,‏ variables ו־outputs. מקור: [Terraform: Get Started - Azure](https://developer.hashicorp.com/terraform/tutorials/azure-get-started), כל 8 המדריכים.
2. (2h) **State ומודולים:** למה state מרוחק ונעול, ולמה אסור שייכנס ל־Git. מקור: [המדריכים של HashiCorp](https://developer.hashicorp.com/terraform/tutorials).
3. (8h) **תוצר:** התיקייה `infra/` ב־Suite: בנה, הרוס ובנה שוב. עזר: [AzureRM provider](https://registry.terraform.io/providers/hashicorp/azurerm/latest/docs).

**סיימת כש:** אחרי בנייה מחדש, `terraform plan` אומר שאין שינויים.

### Docker hardening + Compose

**המטרה:** images קטנים ובטוחים, ומערכת שלמה שעולה בפקודה אחת.

1. (1.5h) **Multi-stage:** להפריד בין בנייה להרצה. מקור: [Docker: multi-stage builds](https://docs.docker.com/build/building/multi-stage/).
2. (1.5h) **הקשחה:** משתמש שאינו root, ‏base image מינימלי ובלי סודות בשכבות. מקור: [Docker best practices](https://docs.docker.com/build/building/best-practices/).
3. (1h) **תרגול:** סרוק לפני ואחרי ב־[Trivy](https://trivy.dev/) ורשום את ההבדל.
4. (4h) **תוצר:** `compose.yaml` עם API,‏ UI,‏ Postgres,‏ Redis ו־Neo4j, כולל healthchecks.

**סיימת כש:** `docker compose up` עובד על מחשב נקי, ואף שירות שלך לא רץ כ־root.

### Kubernetes basics

**המטרה:** להבין מה Kubernetes פותר ולפרוס עליו אפליקציה אחת.

1. (5h) **מושגים:** Pod, ‏Deployment, ‏Service, ‏ConfigMap ו־Secret, ‏Ingress. מקור: [LFS158](https://training.linuxfoundation.org/training/introduction-to-kubernetes/) (חינם, 90 ימי גישה), פרקים 4, 5, 9, 11, 12, 14 ו־15.
2. (3h) **תרגול:** תרחישים בדפדפן ב־[Killercoda](https://killercoda.com/), בלי התקנה.
3. (7h) **תוצר:** ה־Suite רץ על kind או k3s, עם probes ומגבלות משאבים. עזר: [kubernetes.io](https://kubernetes.io/docs/home/).

**סיימת כש:** אתה מוחק Pod, המערכת מתאוששת לבד, ואתה מסביר מי החזיר אותו.

### GitHub Actions CI/CD

**המטרה:** שכל מיזוג ייבנה, ייבדק, ייסרק ויעלה לאוויר לבד.

1. (2h) **מבנה:** ‏workflow, ‏job, ‏step, ‏cache, ‏secrets והרשאות מינימליות. מקור: [GitHub Actions docs](https://docs.github.com/en/actions). התחל מ־`pages.yml` שכבר יש בריפו הזה.
2. (1h) **פריסה בלי סיסמאות:** התחברות ל־Azure עם OIDC. מקור: [המודולים ב־Microsoft Learn](https://learn.microsoft.com/en-us/training/browse/?terms=github%20actions).
3. (5h) **תוצר:** build, בדיקות, סריקה ופריסה ל־Azure במיזוג, עם תג ב־README.

**סיימת כש:** PR עם בדיקה שנכשלת לא יכול להתמזג.

### Observability (logs, metrics, tracing)

**המטרה:** להבין למה המערכת איטית או שבורה בלי לנחש.

1. (2h) **שלושת האותות:** לוג, מדד ו־trace, ואיך מקשרים ביניהם. מקור: [OpenTelemetry ל־.NET](https://opentelemetry.io/docs/languages/dotnet/), ‏Getting Started.
2. (1.5h) **תצוגה:** Grafana, ‏Tempo ו־Loki בקונטיינר אחד. מקור: [Docker OpenTelemetry LGTM](https://grafana.com/docs/opentelemetry/docker-lgtm/).
3. (4.5h) **תוצר:** traces מה־API של ה־Suite, לוח מחוונים ו־write-up על בקשה איטית אחת.

**סיימת כש:** אתה מוצא את השאילתה האיטית מתוך ה־trace, לא מתוך הקוד.

### System design + queues (RabbitMQ)

**המטרה:** לתכנן מערכת לעומס, ולהעביר עבודה ארוכה לרקע.

1. (6h) **אבני הבניין:** איזון עומסים, cache, שכפול, חלוקה ועקביות. מקור: [System Design Primer](https://github.com/donnemartin/system-design-primer), ולהמחשה [ByteByteGo](https://www.youtube.com/@ByteByteGo).
2. (3h) **תורים:** ‏Work Queues, ‏Publish/Subscribe, ‏Routing ו־Publisher Confirms. מקור: [המדריכים של RabbitMQ](https://www.rabbitmq.com/tutorials) ב־C#.
3. (7h) **תרגול:** העבר את העבודות של ChainTrace ושל ציר הזמן ל־worker. טפל בכפילויות (idempotency) ובהודעות שנכשלות.
4. (4h) **תוצר:** מסמך תכנון: ה־Suite בעומס פי 100, כולל חישוב נפחים ומה נשבר ראשון.

**סיימת כש:** אתה מפיל את ה־worker באמצע עבודה, ושום עבודה לא הולכת לאיבוד.

### Graph database (Neo4j)

**המטרה:** לשאול שאלות על קשרים (מי מחובר למי, ובכמה צעדים), שקשה לשאול ב־SQL.

1. (2h) **יסודות:** ‏Neo4j Fundamentals ו־Cypher Fundamentals ב־[GraphAcademy](https://graphacademy.neo4j.com/), כשעה כל אחד.
2. (4h) **מודל וטעינה:** ‏Graph Data Modeling Fundamentals ו־Importing Data Fundamentals, באותו אתר.
3. (6h) **תוצר:** ChainTrace v2: טען את טבלת הקפיצות, ומצא את המסלול הקצר ביותר מכתובת חשודה לבורסה. עזר: [Cypher manual](https://neo4j.com/docs/cypher-manual/current/).

**סיימת כש:** אתה מסביר מתי עדיף להישאר ב־PostgreSQL.

### DS&A for interviews

**המטרה:** לזהות דפוס ולהסביר סיבוכיות בקול. זה מה שנבדק בראיון.

1. (12h) **בסיס:** מערכים ו־hashing, שני מצביעים, חלון הזזה, מחסנית וחיפוש בינארי. מקור: [NeetCode roadmap](https://neetcode.io/roadmap), סרטון אחרי שניסית 25 דקות לבד.
2. (12h) **עצים וגרפים:** עצים, ערימה, BFS ו־DFS, ‏backtracking. קשור ישירות ל־ChainTrace. תרגול: [LeetCode](https://leetcode.com/).
3. (4h) **תכנות דינמי:** חד־ממדי ואז דו־ממדי, ברמת בינוני.
4. (2h) **תוצר:** יומן ב־`dsa/`: בעיה, דפוס, סיבוכיות וטעות. חזור על בעיה שנכשלת בה אחרי שבוע.

**סיימת כש:** אתה פותר בעיה בינונית חדשה ב־30 דקות תוך כדי הסבר.

### Design patterns + Git internals

**המטרה:** קוד שקל לשנות, והבנה של Git שמאפשרת לשחזר ולבדוק היסטוריה.

1. (3h) **דפוסים שימושיים:** Strategy, ‏Factory, ‏Decorator, ‏Adapter ו־Observer. מקור: [Refactoring.Guru](https://refactoring.guru/design-patterns). לכל אחד: איזו בעיה הוא פותר, ומתי הוא מיותר.
2. (2h) **Git מבפנים:** ‏blob, ‏tree, ‏commit, ‏refs ו־reflog. מקור: [Pro Git, פרק 10](https://git-scm.com/book/en/v2/Git-Internals-Plumbing-and-Porcelain).
3. (1h) **תרגול:** בנה commit ידנית עם `hash-object`, `write-tree` ו־`commit-tree`, ושחזר ענף שנמחק.
4. (4h) **תוצר:** PR שמשפר מודול אחד ב־Suite עם שני דפוסים, כולל לפני ואחרי.

**סיימת כש:** אתה מסביר למה שינוי commit ישן משנה את כל ה־hashes שאחריו, ואיך זה דומה לשרשרת משמורת.

### Technical writing, English, presenting

**המטרה:** שאדם עסוק יבין את העבודה שלך מהר, גם באנגלית.

1. (3h) **כתיבה:** משפטים קצרים, קול פעיל, רשימות ופתיחה בתשובה. מקור: [Google Technical Writing](https://developers.google.com/tech-writing), קורסים One ו־Two, חומר הלימוד העצמי.
2. (1h) **עזר:** [Microsoft Writing Style Guide](https://learn.microsoft.com/en-us/style-guide/welcome/) לניסוח ולמונחים.
3. (4h) **תוצר:** שכתב את שלושת ה־write-ups הטובים שלך, והקלט הצגה של 5 דקות באנגלית על ה־Suite: בעיה, פתרון, החלטה טכנית אחת ותוצאה.

**סיימת כש:** מישהו שלא מכיר את הפרויקט מסביר לך אותו בחזרה אחרי הסרטון.

### Keep DFIR sharp

**המטרה:** לא לאבד את מה שלמדת בשלבים 0–2 בזמן שאתה עסוק בענן.

1. (10h) **מעבדה חודשית:** מעבדה חינמית ב־[CyberDefenders](https://cyberdefenders.org/blueteam-ctf-challenges/), כל חודש מתחום אחר: דיסק, זיכרון, רשת, ולוגים.
2. (3h) **עדכון ותוצר:** סרטון חדש של [13Cubed](https://www.youtube.com/@13cubed) בחודש, ו־write-up לכל מעבדה.

**סיימת כש:** יש 6 write-ups, ובאחד מהם לפחות השתמשת בכלי שבנית בעצמך.

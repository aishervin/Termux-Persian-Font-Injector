<div align="center">
  <img src="docs/assets/Picsart_26-08-12_03-35-27-014.png" alt="SHΞN emblem" width="92" />
  <br />
  <img src="docs/assets/neon-header.svg" alt="Termux-Persian-Font-Injector — SHΞN Persian RTL Terminal" width="100%" />
</div>

<p dir="rtl" align="center"><strong>حل همیشگی مشکل فارسی‌نویسی و حروف‌چینی راست‌به‌چپ در ترمینال Termux و لینوکس؛ با فونت کاشی‌مربعی نگاتیو، فونت مونو بدون شکاف و موتور لحظه‌ای PTY.</strong></p>

<p dir="ltr" align="center">
  <a href="https://github.com/aishervin/Termux-Persian-Font-Injector" title="Repository"><img src="https://cdn.simpleicons.org/github/8b949e" alt="GitHub" width="34" /></a>
  &nbsp;&nbsp;
  <a href="https://github.com/aishervin/Termux-Persian-Font-Injector/blob/main/install.sh" title="Install script"><img src="https://cdn.simpleicons.org/gnubash/89e051" alt="Install" width="34" /></a>
  &nbsp;&nbsp;
  <a href="https://aishervin.github.io/Termux-Persian-Font-Injector/" title="Live Web Workbench"><img src="https://cdn.simpleicons.org/gnometerminal/00e5ff" alt="Live Workbench" width="34" /></a>
  &nbsp;&nbsp;
  <a href="https://t.me/shervini" title="Telegram"><img src="https://cdn.simpleicons.org/telegram/26a5e4" alt="Telegram" width="34" /></a>
  &nbsp;&nbsp;
  <a href="https://x.com/shervinonx" title="X"><img src="https://cdn.simpleicons.org/x/8b949e" alt="X" width="34" /></a>
</p>

<p dir="ltr" align="center">
  <a href="https://github.com/aishervin/Termux-Persian-Font-Injector/releases"><img src="https://img.shields.io/badge/version-2.0.1-ff7a00?style=flat-square" alt="Version" /></a>
  <img src="https://img.shields.io/badge/license-MIT-b14cff?style=flat-square" alt="License" />
  <img src="https://img.shields.io/badge/C99-PTY%20Engine-00e5ff?style=flat-square" alt="C99 PTY" />
  <img src="https://img.shields.io/badge/TrueType-2%20Fonts-89e051?style=flat-square" alt="TrueType Fonts" />
  <img src="https://img.shields.io/badge/Termux-Android-3ddc84?style=flat-square" alt="Termux" />
  <a href="https://aishervin.github.io/Termux-Persian-Font-Injector/"><img src="https://img.shields.io/badge/GitHub%20Pages-Live%20Workbench-00e5ff?style=flat-square" alt="GitHub Pages" /></a>
  <a href="https://github.com/aishervin/Termux-Persian-Font-Injector/stargazers"><img src="https://img.shields.io/github/stars/aishervin/Termux-Persian-Font-Injector?style=flat-square&color=ff7a00" alt="Stars" /></a>
</p>

<div align="center">
  <img src="docs/assets/font-showcase.svg" alt="SHΞN Persian Font Showcase — سلام شروین" width="100%" />
</div>
<p dir="rtl" align="center"><sub>پیش‌نمایش خروجی عبارت <b>«سلام شروین»</b> در هر سه حالت: کاشی نگاتیو (<code>Block Tiles</code>)، بلوک معکوس (<code>ANSI Inverted</code>) و مونو متصل بدون شکاف (<code>Clean Mono</code>)</sub></p>

<p align="center"><img src="docs/assets/neon-divider.svg" alt="" width="100%" /></p>

<h2 dir="rtl" align="right">دربارهٔ Termux-Persian-Font-Injector</h2>

<p dir="rtl" align="right">ترمینال‌های استاندارد (از جمله <bdi dir="ltr">Termux</bdi> خام روی اندروید) متن را خانه-به-خانه از چپ به راست چاپ می‌کنند و نه موتور <bdi dir="ltr">BiDi</bdi> دارند و نه اتصال حروف فارسی را محاسبه می‌کنند؛ به همین دلیل کلمهٔ «سلام» به شکل برعکس و جدا از هم (<code>م ا ل س</code>) دیده می‌شود.</p>

<p dir="rtl" align="right"><bdi dir="ltr">Termux-Persian-Font-Injector</bdi> با هویت <bdi dir="ltr">SHΞN™</bdi> هر سه لایهٔ این مشکل را هم‌زمان حل می‌کند: دو فونت مونو اختصاصی (<bdi dir="ltr">Block Tiles</bdi> و <bdi dir="ltr">Zero-Gap Clean Mono</bdi>) می‌سازد و در <bdi dir="ltr"><code>~/.termux/font.ttf</code></bdi> تزریق می‌کند، در لایهٔ میانی یک شِل <bdi dir="ltr">PTY</bdi> سریع به زبان <bdi dir="ltr">C99</bdi> می‌گذارد و حتی در محیط‌هایی که هیچ فونت فارسی ندارند با بلوک‌های تک‌خطی معکوس (<bdi dir="ltr">ANSI Inverted</bdi>) یا بافت نقطه‌ای <bdi dir="ltr">Braille</bdi> فارسی را درست و متصل چاپ می‌کند.</p>

<p align="center"><img src="docs/assets/neon-divider.svg" alt="" width="100%" /></p>

<h2 dir="rtl" align="right">قابلیت‌ها</h2>

<h3 dir="rtl" align="right">۱. فونت کاشی مربعی نگاتیو (<code>SHEN-Persian-Blocks.ttf</code>)</h3>
<ul dir="rtl" align="right">
  <li>الهام‌گرفته از کاشی‌های یونیکد <bdi dir="ltr"><code>🅷🅴🅻🅻🅾 🆆🅾🆁🅻🅳</code></bdi> برای تمامی اشکال فارسی (<bdi dir="ltr"><code>U+FB50..FDFF</code></bdi> و <bdi dir="ltr"><code>U+FE70..FEFF</code></bdi>) به همراه اعداد فارسی و کاراکترهای <bdi dir="ltr">ASCII</bdi>.</li>
  <li>هر حرف فارسی در قالب یک کاشی تک‌سلولی و در یک سطر ترمینال رندر می‌شود تا هم‌ترازی جدول‌ها و پرامپت‌ها به هم نریزد.</li>
</ul>

<h3 dir="rtl" align="right">۲. فونت مونو متصل بدون شکاف (<code>SHEN-Persian-Mono.ttf</code>)</h3>
<ul dir="rtl" align="right">
  <li>عرض هر سلول <bdi dir="ltr"><code>1024 UPEM</code></bdi> بدون حاشیهٔ جانبی (<bdi dir="ltr"><code>pad_x = 0, pixel_w = 64</code></bdi>).</li>
  <li>پایهٔ حروف آغازین، میانی و پایانی دقیقاً تا لبه‌های <bdi dir="ltr"><code>x = 0</code></bdi> و <bdi dir="ltr"><code>x = 1024</code></bdi> کشیده می‌شود تا حروف متصل در سلول‌های مجاور بدون هیچ شکافی به هم بچسبند.</li>
</ul>

<h3 dir="rtl" align="right">۳. هستهٔ C99 PTY و حالات جایگزین بدون فونت</h3>
<ul dir="rtl" align="right">
  <li>رَپِر تعاملی <bdi dir="ltr"><code>shen-tty</code></bdi> با حفظ کامل کدهای رنگی <bdi dir="ltr">ANSI</bdi> و بافرهای تمام‌صفحه (<bdi dir="ltr"><code>vim</code>, <code>htop</code>, <code>nano</code></bdi>).</li>
  <li>پیاده‌سازی کامل لیگچر <bdi dir="ltr">لا / لأ / لإ / لآ</bdi> و حفظ ترتیب چپ‌به‌راست برای اعداد و دستورات انگلیسی داخل جملات فارسی.</li>
  <li>حالت <bdi dir="ltr"><code>--logical</code></bdi> ترتیب تایپشده را حفظ میکند و فرمهای initial/final را آینه میکند تا حروف هم برعکس نشوند؛ جملههای بلند هنگام پیچش خط جابهجا نمیشوند (قابل ترکیب با تمهای کاشی).</li>
  <li>دو تم کاشی آماده: <bdi dir="ltr"><code>--tile-white</code></bdi> (بلوک سفید، نوشتهٔ مشکی) ، <bdi dir="ltr"><code>--tile-green</code></bdi> (بلوک مشکی، نوشتهٔ سبز)، <bdi dir="ltr"><code>--tile-lime</code></bdi> (بلوک سبز، نوشتهٔ مشکی) و <bdi dir="ltr"><code>--tile-cyan</code></bdi>، به‌همراه حالت متن رنگی بدون بلوک <bdi dir="ltr"><code>--stroke-green</code></bdi> (معادل <bdi dir="ltr"><code>--text-color</code></bdi>) با فونت مونو — فقط حروف سبز، بدون بلوک یا حاشیه.</li>
  <li>حالت تک‌خطی معکوس <bdi dir="ltr"><code>--ansi-block</code></bdi>، حالت ماشین‌چاپ <bdi dir="ltr"><code>--braille</code></bdi> و حالت گرافیکی <bdi dir="ltr"><code>--halfblock</code></bdi> برای سرورهای <bdi dir="ltr">SSH</bdi> بدون فونت.</li>
</ul>

<h3 dir="rtl" align="right">۴. گرید کامل کاراکترهای ترمینال</h3>
<ul dir="rtl" align="right">
  <li>هر دو فونت تمام ۹۵ کاراکتر قابل‌چاپ <bdi dir="ltr">ASCII</bdi> را دارند (شامل <bdi dir="ltr"><code>? " ' ( ) * + ; &lt; &gt; = @ [ ] \ ^ ` { | } ~</code></bdi>) تا هیچ‌وقت فونت fallback اندروید وسط دستور ظاهر نشود.</li>
  <li>کاراکترهای <bdi dir="ltr">Box-Drawing</bdi> (<code>─│┌┐└┘├┤┬┴┼═║╔╗╚╝╠╣╦╩╬</code>) و <bdi dir="ltr">Block Elements</bdi> (<code>█▀▄▌▐░▒▓</code> و بلوک‌های کسری) به‌صورت edge-to-edge ساخته می‌شوند تا فریم‌های <bdi dir="ltr">htop/ncdu</bdi> و نوارهای پیشرفت بدون شکاف بچسبند.</li>
</ul>

<p align="center"><img src="docs/assets/neon-divider.svg" alt="" width="100%" /></p>

<h2 dir="rtl" align="right">نصب تک‌فرمانی در Termux و لینوکس</h2>

<p dir="rtl" align="right">برای نصب مستقیم، کامپایل <bdi dir="ltr"><code>shen-tty</code></bdi>، تزریق خودکار فونت در <bdi dir="ltr"><code>~/.termux/font.ttf</code></bdi> و افزودن دستورات کمکی:</p>

```bash
curl -fsSL https://raw.githubusercontent.com/aishervin/Termux-Persian-Font-Injector/main/install.sh | bash
```

<p dir="rtl" align="right">اگر ترجیح می‌دهید پیش‌فرض فونت <bdi dir="ltr">Zero-Gap Clean Mono</bdi> تزریق شود:</p>

```bash
curl -fsSL https://raw.githubusercontent.com/aishervin/Termux-Persian-Font-Injector/main/install.sh | bash -s -- --mono
```

<h3 dir="rtl" align="right">نصب دستی یا ساخت پکیج <code>.deb</code></h3>

```bash
git clone https://github.com/aishervin/Termux-Persian-Font-Injector.git
cd Termux-Persian-Font-Injector
bash install.sh

# یا ساخت بسته نصبی دبیان / ترموکس
make -C repo deb
pkg install ./repo/build/shen-persian-injector_*.deb
```

<p align="center"><img src="docs/assets/neon-divider.svg" alt="" width="100%" /></p>

<h2 dir="rtl" align="right">نحوهٔ استفاده و سوئیچ فونت</h2>

```bash
# اجرای شِل تعاملی با پشتیبانی لحظه‌ای فارسی (یا alias: shen-on)
shen-tty

# فیلتر خروجی دستورات با فونت تزریق‌شده
echo "سلام دنیا! Test 123" | shen-tty --filter
pecho "تست ترموکس فارسی"

# حالت بلوک تک‌خطی معکوس (ANSI Inverted) بدون شکاف
echo "سلام ترموکس" | shen-tty --ansi-block
pansi "پژوهش و توسعه"

# دو تم کاشی فونت Blocks: سفید/مشکی و مشکی/سبز
echo "سلام ترموکس" | shen-tty --tile-white
echo "سلام ترموکس" | shen-tty --tile-green
echo "سلام ترموکس" | shen-tty --logical --tile-white  # بدون برعکس شدن جمله
echo "سلام ترموکس" | shen-tty --tile-lime    # بلوک سبز، نوشتهٔ مشکی
echo "سلام ترموکس" | shen-tty --tile-cyan
echo "سلام ترموکس" | shen-tty --stroke-green  # با shen-font mono: فقط حروف سبز، بدون بلوک

# جابه‌جایی فوری بین فونت‌ها در Termux و بازگردانی بکاپ قبلی
shen-font mono
shen-font blocks
shen-font status      # نمایش فونت فعال فعلی
shen-font restore
```

<h2 dir="rtl" align="right">تغییرات نسخهٔ ۲.۰.۱</h2>
<ul dir="rtl" align="right">
  <li>افزودن ۲۵ کاراکتر گم‌شدهٔ <bdi dir="ltr">ASCII</bdi> و کل کاراکترهای <bdi dir="ltr">Box-Drawing / Block Elements</bdi> به هر دو فونت (بدون fallback اندروید).</li>
  <li><bdi dir="ltr"><code>shen-font</code></bdi> حالا با <bdi dir="ltr"><code>#!/bin/sh</code></bdi> کار می‌کند؛ قبلاً روی ترموکس به‌خاطر نبود <bdi dir="ltr"><code>/usr/bin/env</code></bdi> اجرا نمی‌شد.</li>
  <li><bdi dir="ltr"><code>make deb</code></bdi> روی ترموکس درست کار می‌کند (umask ۰۷۷ دیگر <bdi dir="ltr">dpkg-deb</bdi> را نمی‌شکند) و هر دو فونت + <bdi dir="ltr">shen-font</bdi> داخل بسته است.</li>
  <li>خطوط بلندتر از ۸ کیلوبایت در <bdi dir="ltr"><code>--filter</code></bdi> دیگر بریده نمی‌شوند و کاراکتر <bdi dir="ltr">U+FFFD</bdi> تولید نمی‌شود.</li>
  <li><bdi dir="ltr"><code>shen-tty CMD</code></bdi> با ورودی غیرتعاملی (<bdi dir="ltr"><code>&lt; /dev/null</code></bdi>، cron، CI) دیگر بی‌صدا خارج نمی‌شود.</li>
  <li>گزینهٔ ناشناخته پیام خطا + usage می‌دهد و با کد ۲ خارج می‌شود؛ پشتیبانی از <bdi dir="ltr"><code>--</code></bdi> برای اجرای دستورات.</li>
  <li>تشخیص <bdi dir="ltr">alternate-screen</bdi> در برابر توالی‌های تقسیم‌شده بین دو <bdi dir="ltr">read</bdi> مقاوم شد.</li>
</ul>


<p align="center"><img src="docs/assets/neon-divider.svg" alt="" width="100%" /></p>

<h2 dir="rtl" align="right">پیش‌نمایش آنلاین و شبیه‌ساز تحت وب</h2>

<p dir="rtl" align="right">نسخهٔ وب شامل شبیه‌ساز زندهٔ ترمینال با فونت‌های کامپایل‌شدهٔ <bdi dir="ltr"><code>.ttf</code></bdi>، ماتریس گلیف‌های <bdi dir="ltr">16×16</bdi> و مرورگر سورس‌کد مخزن در <bdi dir="ltr">GitHub Pages</bdi> در دسترس است:</p>

<p dir="ltr" align="center">
  <a href="https://aishervin.github.io/Termux-Persian-Font-Injector/"><strong>https://aishervin.github.io/Termux-Persian-Font-Injector/</strong></a>
</p>

<p align="center"><img src="docs/assets/neon-divider.svg" alt="" width="100%" /></p>

<h2 dir="rtl" align="right">ساختار مخزن</h2>

<pre dir="ltr" align="left"><code>Termux-Persian-Font-Injector/
├── install.sh                    # Bootstrap installer (curl | bash or local)
├── README.md                     # Documentation & quick-start guide
├── docs/                         # GitHub Pages live workbench + brand SVGs
├── .github/workflows/            # CI build, shaper tests & Pages deployment
├── src/                          # React + TypeScript live font simulator UI
└── repo/
    ├── install.sh                # Termux font injector + shen-font switcher
    ├── Makefile                  # Build, font gen, tests, and .deb targets
    ├── assets/
    │   ├── SHEN-Persian-Blocks.ttf
    │   └── SHEN-Persian-Mono.ttf
    ├── scripts/
    │   └── generate_font.py      # Zero-dependency TrueType (.ttf) builder
    ├── src/
    │   ├── shen_tty.c            # C99 POSIX PTY wrapper & CLI filter
    │   ├── persian_shaper.h      # Contextual Persian shaper + BiDi engine
    │   └── bitmap_font_8x16.h    # 8x16 glyphs + Braille/Half-block renderer
    ├── termux-pkg/build-deb.sh   # Termux .deb package builder
    └── tests/test_shaper.sh      # Automated shaper & block-mode test suite</code></pre>

<p align="center"><img src="docs/assets/neon-divider.svg" alt="" width="100%" /></p>

<h2 dir="rtl" align="right">سازنده و ارتباط</h2>

<p dir="rtl" align="right">طراحی و ساخت توسط <bdi dir="ltr">SHΞЯVIN™</bdi> تحت برند <bdi dir="ltr">SHΞN™</bdi>. جهت گزارش مشکل، ارائهٔ پیشنهاد یا ارتباط، از دکمه‌های بالای صفحه یا لینک‌های زیر استفاده کنید.</p>

<p dir="ltr" align="center">
  <a href="https://github.com/aishervin/Termux-Persian-Font-Injector/issues"><strong style="color:#ff7a00">Report an issue</strong></a>
  &nbsp;·&nbsp;
  <a href="https://t.me/shervini"><strong style="color:#26a5e4">Telegram</strong></a>
  &nbsp;·&nbsp;
  <a href="https://x.com/shervinonx"><strong style="color:#8b949e">X / Twitter</strong></a>
</p>

<p align="center"><img src="docs/assets/neon-divider.svg" alt="" width="100%" /></p>

<div dir="ltr" align="center">
  <sub>Designed and crafted for Persian typography in terminal grids · SHΞЯVIN™</sub>
  <br />
  <sub>☬ Exclusive SHΞN™ made</sub>
</div>

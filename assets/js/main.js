/* CitrusTerm Lab — interactions */
(function () {
  "use strict";

  var doc = document;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var $ = function (sel, ctx) {
    return (ctx || doc).querySelector(sel);
  };
  var $$ = function (sel, ctx) {
    return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel));
  };

  /* ---------- i18n (default: en) ---------- */
  var I18N = {
    en: {
      "skip":"Skip to content",
      "nav.home":"Home","nav.products":"Products","nav.lab":"Lab","nav.contact":"About & Contact","nav.get":"Get the apps",
      "menu.tag":"LOCAL-FIRST ? ZERO TELEMETRY",
      "topbar.home.title":"CitrusTerm Island v1.4.0 is out","topbar.home.sub":"Windows ? Linux ? macOS","topbar.home.cta":"See what's new ?",
      "topbar.products.title":"Open-source cores available","topbar.products.sub":"AGPL-3.0 ? Apache-2.0 ? MIT","topbar.products.cta":"Get the apps ?",
      "topbar.lab.title":"Research & principles, in the open","topbar.lab.sub":"Local-first ? Open core","topbar.lab.cta":"Open-source details ?",
      "topbar.contact.title":"Licensing & partnerships","topbar.contact.cta":"Send an email ?",
      "hero.tag":"LOCAL-FIRST AI TOOLING",
      "hero.h1a":"Intelligence,","hero.h1b":"without the cloud",
      "hero.sub":"CitrusTerm Lab builds a local-first AI tool stack: an AI workspace, a desktop island, and an AI-native editor core. <b>You choose the model. Your data stays on your machine.</b>",
      "hero.cta1":"Explore products","hero.cta2":"Enter the lab",
      "hero.m1":"A shared local core","hero.m2":"No server by default","hero.m3":"Switch local & cloud models freely",
      "stat.1":"PRODUCT LINES","stat.2":"FILE FORMATS","stat.3":"OCR LANGUAGES","stat.4":"DATABASES",
      "home.products.kicker":"PRODUCT MATRIX","home.products.title":"Three products.<br><em>One local stack.</em>","home.products.lead":"Each ships on its own and shares the same local-first idea: swappable models, on-device data, open core.","home.allProducts":"View all products",
      "p1.tag":"A local-first AI workspace","p1.desc":"Chat, documents, sheets, slides, conversion, OCR, and database analysis in one lightweight workspace. Connect Ollama / LM Studio or cloud models. Everything stays in local SQLite by default.","p1.f1":"Rich docs + AI writing","p1.f2":"Spreadsheet formula engine","p1.f3":"Native PPTX export","p1.f4":"9-format batch conversion","p1.f5":"Multilingual OCR","p1.f6":"Text-to-SQL analysis","p1.cta":"See full capabilities",
      "p2.tag":"A tool layer at the edge of your desktop","p2.desc":"A translucent capsule that stays out of your way. Media controls, system stats, clipboard, notes, and a focus timer ? right where you work. Tauri + Rust, lightweight and cross-platform.","p2.f1":"Now Playing + lyrics","p2.f2":"System monitor","p2.f3":"Clipboard history","p2.f4":"Pomodoro timer","p2.f5":"Notes / files","p2.f6":"4 languages","p2.cta":"Explore Island",
      "p3.tag":"An editor core built for AI workflows","p3.desc":"An independent distribution on VS Code OSS. Familiar editing, with local models, code understanding, and clear safety boundaries built into the core ? not bolted on as a plugin.","p3.f1":"VS Code OSS base","p3.f2":"Local model chat","p3.f3":"Agent / MCP ready","p3.f4":"Codebase indexing","p3.f5":"Auditable boundaries","p3.f6":"Plugin extensions","p3.cta":"See the roadmap",
      "license.commercial":"Commercial license","license.free":"Free & open source","license.open":"Open shell",
      "home.arch.kicker":"ARCHITECTURE","home.arch.title":"Not a chat wrapper.<br><em>A local tool stack.</em>","home.arch.lead":"From model access to file processing, the key work happens on your machine. Cloud is optional, never required.","home.arch.cta":"Enter the lab",
      "l3.desc":"Workspace / Island / IDE ? three interfaces, one philosophy.","l2.desc":"MCP tools, file pipeline, OCR, formula engine, Text-to-SQL.","l1.desc":"Local and cloud models behind one call boundary.","l0.desc":"SQLite, file system, system APIs. Your data never leaves by default.",
      "home.principles.kicker":"PRINCIPLES","home.principles.title":"Draw the line first.<br><em>Then ship features.</em>","home.principles.lead":"We don't ship a cloud account before we ship value. Boundaries on data, models, and openness come first.",
      "pr1.t":"Local-first","pr1.d":"Writes go to local SQLite and the file system by default. Sync is optional, never a prerequisite.","pr2.t":"Model-neutral","pr2.d":"Ollama, LM Studio, and cloud APIs share one call layer. Switch anytime without rewriting your workflow.","pr3.t":"Open core","pr3.d":"Every product line has an auditable open base. Licenses live in the repo, not hidden in a contract.","pr4.t":"Zero telemetry","pr4.d":"No behavior tracking, no account lock-in, no turning your usage into an asset for sale.",
      "home.roadmap.kicker":"ROADMAP","home.roadmap.title":"The next three experiments.","home.roadmap.lead":"No release theater. Each promise ships when it's verifiable. Status maps to real repo progress.",
      "r1.d":"4-language UI, Doubao voice, full cross-platform media layer and lyrics sync.","r2.t":"CitrusTerm collaboration","r2.d":"Real-time co-editing and an MCP plugin hub, while keeping sync local-first.","r3.t":"Next IDE host","r3.d":"A lighter editor shape: Rust core experiments and a Tauri host.",
      "home.cta.title":"Run your next AI experiment,<br>on your own machine.","home.cta.lead":"Download a release, read the source, or talk to us about licensing and OEM. No signup. No telemetry.","home.cta.contact":"Contact the lab",
      "products.h1":"Choose your way into<br><span class=\"accent\">local AI</span>.","products.lead":"From workspace to desktop layer to editor core ? use each product on its own, or share the same models and local data. No bundled accounts. No forced subscriptions.",
      "lab.h1":"A small team, long horizons,<br><span class=\"accent\">building software that stays local</span>.",
      "contact.h1":"Bring the idea.<br><span class=\"accent\">We'll build it sharp</span>.",
      "footer.products":"Products","footer.lab":"Laboratory","footer.connect":"Connect","footer.note":"Built for people who want AI power without giving up control.","footer.bottom":"Local-first. Open core. Your data, your machine.",
      "copy":"Copy","copied":"Copied","copyfail":"Copy failed","form.required":"Please fill in the required fields.","form.sending":"Opening your mail client? If nothing happens, email "
    },
    zh: {
      "skip":"\u8df3\u5230\u4e3b\u8981\u5185\u5bb9",
      "nav.home":"\u9996\u9875","nav.products":"\u4ea7\u54c1","nav.lab":"\u5b9e\u9a8c\u5ba4","nav.contact":"\u5173\u4e8e\u4e0e\u8054\u7cfb","nav.get":"\u83b7\u53d6\u4ea7\u54c1",
      "menu.tag":"\u672c\u5730\u4f18\u5148 \u00b7 \u96f6\u9065\u6d4b",
      "topbar.home.title":"CitrusTerm Island v1.4.0 \u5df2\u53d1\u5e03","topbar.home.sub":"Windows \u00b7 Linux \u00b7 macOS","topbar.home.cta":"\u67e5\u770b\u66f4\u65b0 \u2192",
      "topbar.products.title":"\u4e09\u6b3e\u4ea7\u54c1\u5747\u63d0\u4f9b\u5f00\u6e90\u5185\u6838","topbar.products.sub":"AGPL-3.0 \u00b7 Apache-2.0 \u00b7 MIT","topbar.products.cta":"\u83b7\u53d6\u4ea7\u54c1 \u2192",
      "topbar.lab.title":"\u7814\u7a76\u4e0e\u539f\u5219\uff0c\u516c\u5f00\u900f\u660e","topbar.lab.sub":"\u672c\u5730\u4f18\u5148 \u00b7 \u5f00\u653e\u5185\u6838","topbar.lab.cta":"\u4e86\u89e3\u8be6\u60c5 \u2192",
      "topbar.contact.title":"\u5546\u4e1a\u6388\u6743\u4e0e\u5408\u4f5c","topbar.contact.cta":"\u53d1\u9001\u90ae\u4ef6 \u2192",
      "hero.tag":"\u672c\u5730\u4f18\u5148 AI \u5de5\u5177\u6808",
      "hero.h1a":"\u667a\u80fd\uff0c","hero.h1b":"\u4e0d\u5fc5\u4e0a\u4e91",
      "hero.sub":"CitrusTerm Lab \u6784\u5efa\u4e00\u5957\u672c\u5730\u4f18\u5148\u7684 AI \u5de5\u5177\u6808\uff1a\u4e00\u4e2a AI \u529e\u516c\u7a7a\u95f4\u3001\u4e00\u5757\u684c\u9762\u7075\u52a8\u5c9b\u3001\u4e00\u4e2a AI \u539f\u751f\u7f16\u8f91\u5668\u5185\u6838\u3002<b>\u6a21\u578b\u7531\u4f60\u9009\u62e9\uff0c\u6570\u636e\u7559\u5728\u4f60\u7684\u673a\u5668\u4e0a\u3002</b>",
      "hero.cta1":"\u63a2\u7d22\u4ea7\u54c1","hero.cta2":"\u8fdb\u5165\u5b9e\u9a8c\u5ba4",
      "hero.m1":"\u5171\u4eab\u4e00\u5957\u672c\u5730\u5185\u6838","hero.m2":"\u9ed8\u8ba4\u4e0d\u7ecf\u8fc7\u670d\u52a1\u5668","hero.m3":"\u672c\u5730\u4e0e\u4e91\u7aef\u6a21\u578b\u81ea\u7531\u5207\u6362",
      "stat.1":"\u4ea7\u54c1\u7ebf","stat.2":"\u6587\u4ef6\u683c\u5f0f","stat.3":"OCR \u8bed\u8a00","stat.4":"\u6570\u636e\u5e93",
      "home.products.kicker":"\u4ea7\u54c1\u77e9\u9635","home.products.title":"\u4e09\u6b3e\u4ea7\u54c1\u3002<br><em>\u4e00\u5957\u672c\u5730\u6808\u3002</em>","home.products.lead":"\u6bcf\u4e00\u6b3e\u90fd\u53ef\u72ec\u7acb\u4f7f\u7528\uff0c\u4e5f\u5171\u4eab\u540c\u4e00\u5957\u672c\u5730\u4f18\u5148\u7406\u5ff5\uff1a\u6a21\u578b\u53ef\u66ff\u6362\u3001\u6570\u636e\u4e0d\u79bb\u673a\u3001\u6838\u5fc3\u80fd\u529b\u5f00\u653e\u3002","home.allProducts":"\u67e5\u770b\u5168\u90e8\u4ea7\u54c1",
      "p1.tag":"\u672c\u5730\u4f18\u5148\u7684 AI \u529e\u516c\u7a7a\u95f4","p1.desc":"\u5bf9\u8bdd\u3001\u6587\u6863\u3001\u8868\u683c\u3001\u6f14\u793a\u3001\u683c\u5f0f\u8f6c\u6362\u3001OCR \u4e0e\u6570\u636e\u5e93\u5206\u6790\uff0c\u6536\u8fdb\u4e00\u4e2a\u8f7b\u91cf\u5de5\u4f5c\u53f0\u3002\u63a5\u5165 Ollama / LM Studio \u6216\u4e91\u7aef\u6a21\u578b\uff0c\u5185\u5bb9\u9ed8\u8ba4\u7559\u5728\u672c\u5730 SQLite\u3002","p1.f1":"\u5bcc\u6587\u6863 + AI \u5199\u4f5c","p1.f2":"\u8868\u683c\u516c\u5f0f\u5f15\u64ce","p1.f3":"\u539f\u751f PPTX \u5bfc\u51fa","p1.f4":"9 \u79cd\u683c\u5f0f\u6279\u91cf\u8f6c\u6362","p1.f5":"\u591a\u8bed\u8a00 OCR","p1.f6":"Text-to-SQL \u5206\u6790","p1.cta":"\u67e5\u770b\u5b8c\u6574\u80fd\u529b",
      "p2.tag":"\u60ac\u6d6e\u5728\u684c\u9762\u8fb9\u7f18\u7684\u5de5\u5177\u5c42","p2.desc":"\u4e00\u4e2a\u901a\u900f\u7684\u80f6\u56ca\u5f0f\u60ac\u6d6e\u7a97\u3002\u5a92\u4f53\u63a7\u5236\u3001\u7cfb\u7edf\u72b6\u6001\u3001\u526a\u8d34\u677f\u3001\u7b14\u8bb0\u4e0e\u4e13\u6ce8\u8ba1\u65f6\u2014\u2014\u5c31\u5728\u4f60\u5de5\u4f5c\u7684\u5730\u65b9\u3002Tauri + Rust\uff0c\u8f7b\u91cf\u8de8\u5e73\u53f0\u3002","p2.f1":"\u6b63\u5728\u64ad\u653e + \u6b4c\u8bcd","p2.f2":"\u7cfb\u7edf\u76d1\u63a7","p2.f3":"\u526a\u8d34\u677f\u5386\u53f2","p2.f4":"\u756a\u8304\u949f","p2.f5":"\u7b14\u8bb0 / \u6587\u4ef6","p2.f6":"4 \u79cd\u8bed\u8a00","p2.cta":"\u4e86\u89e3 Island",
      "p3.tag":"\u4e3a AI \u5de5\u4f5c\u6d41\u800c\u751f\u7684\u7f16\u8f91\u5668\u5185\u6838","p3.desc":"\u57fa\u4e8e VS Code OSS \u7684\u72ec\u7acb\u53d1\u884c\u7248\u3002\u719f\u6089\u7684\u7f16\u8f91\u4f53\u9a8c\uff0c\u628a\u672c\u5730\u6a21\u578b\u3001\u4ee3\u7801\u7406\u89e3\u4e0e\u5b89\u5168\u8fb9\u754c\u505a\u8fdb\u5185\u6838\u2014\u2014\u800c\u4e0d\u662f\u5916\u6302\u63d2\u4ef6\u3002","p3.f1":"VS Code OSS \u5e95\u5ea7","p3.f2":"\u672c\u5730\u6a21\u578b\u5bf9\u8bdd","p3.f3":"Agent / MCP \u5c31\u7eea","p3.f4":"\u4ee3\u7801\u5e93\u7d22\u5f15","p3.f5":"\u53ef\u5ba1\u8ba1\u8fb9\u754c","p3.f6":"\u63d2\u4ef6\u6269\u5c55","p3.cta":"\u67e5\u770b\u8def\u7ebf\u56fe",
      "license.commercial":"\u53ef\u5546\u7528\u6388\u6743","license.free":"\u5f00\u6e90\u514d\u8d39","license.open":"\u5f00\u653e\u5916\u58f3",
      "home.arch.kicker":"\u6280\u672f\u67b6\u6784","home.arch.title":"\u4e0d\u662f\u5957\u58f3\u804a\u5929\u6846\uff0c<br><em>\u662f\u4e00\u5957\u672c\u5730\u5de5\u5177\u6808\u3002</em>","home.arch.lead":"\u4ece\u6a21\u578b\u63a5\u5165\u5230\u6587\u4ef6\u5904\u7406\uff0c\u5173\u952e\u80fd\u529b\u90fd\u5728\u672c\u673a\u5b8c\u6210\u3002\u4e91\u7aef\u53ea\u662f\u53ef\u9009\u9879\uff0c\u4e0d\u662f\u524d\u63d0\u3002","home.arch.cta":"\u8fdb\u5165\u5b9e\u9a8c\u5ba4",
      "l3.desc":"Workspace / Island / IDE \u2014\u2014 \u4e09\u79cd\u754c\u9762\uff0c\u4e00\u5957\u7406\u5ff5\u3002","l2.desc":"MCP \u5de5\u5177\u3001\u6587\u4ef6\u7ba1\u7ebf\u3001OCR\u3001\u516c\u5f0f\u5f15\u64ce\u3001Text-to-SQL\u3002","l1.desc":"\u672c\u5730\u4e0e\u4e91\u7aef\u6a21\u578b\uff0c\u5171\u7528\u4e00\u5957\u8c03\u7528\u8fb9\u754c\u3002","l0.desc":"SQLite\u3001\u6587\u4ef6\u7cfb\u7edf\u3001\u7cfb\u7edf API\u3002\u6570\u636e\u9ed8\u8ba4\u4e0d\u51fa\u672c\u673a\u3002",
      "home.principles.kicker":"\u8bbe\u8ba1\u539f\u5219","home.principles.title":"\u5148\u628a\u8fb9\u754c\u753b\u6e05\u695a\uff0c<br><em>\u518d\u5199\u529f\u80fd\u3002</em>","home.principles.lead":"\u6211\u4eec\u4e0d\u5728\u4ea4\u4ed8\u4ef7\u503c\u4e4b\u524d\u5148\u8981\u4e00\u4e2a\u4e91\u8d26\u53f7\u3002\u6570\u636e\u3001\u6a21\u578b\u3001\u5f00\u653e\u6027\u7684\u8fb9\u754c\u5148\u884c\u3002",
      "pr1.t":"\u672c\u5730\u4f18\u5148","pr1.d":"\u9ed8\u8ba4\u5199\u5165\u672c\u5730 SQLite \u4e0e\u6587\u4ef6\u7cfb\u7edf\u3002\u540c\u6b65\u662f\u53ef\u9009\u9879\uff0c\u4e0d\u662f\u524d\u63d0\u3002","pr2.t":"\u6a21\u578b\u4e2d\u7acb","pr2.d":"Ollama\u3001LM Studio \u4e0e\u4e91\u7aef API \u5171\u7528\u4e00\u5957\u8c03\u7528\u5c42\uff0c\u968f\u65f6\u5207\u6362\uff0c\u4e0d\u91cd\u5199\u5de5\u4f5c\u6d41\u3002","pr3.t":"\u5f00\u653e\u5185\u6838","pr3.d":"\u6bcf\u6761\u4ea7\u54c1\u7ebf\u90fd\u6709\u53ef\u5ba1\u8ba1\u7684\u5f00\u6e90\u5e95\u5ea7\uff0c\u8bb8\u53ef\u5199\u5728\u4ed3\u5e93\u91cc\u3002","pr4.t":"\u96f6\u9065\u6d4b","pr4.d":"\u4e0d\u91c7\u96c6\u884c\u4e3a\u6570\u636e\uff0c\u4e0d\u505a\u8d26\u53f7\u7ed1\u5b9a\uff0c\u4e0d\u628a\u4f7f\u7528\u8fc7\u7a0b\u53d8\u6210\u53ef\u552e\u8d44\u4ea7\u3002",
      "home.roadmap.kicker":"\u8def\u7ebf\u56fe","home.roadmap.title":"\u63a5\u4e0b\u6765\u7684\u4e09\u4e2a\u5b9e\u9a8c\u3002","home.roadmap.lead":"\u4e0d\u505a\u53d1\u5e03\u8868\u6f14\u3002\u6bcf\u4e2a\u627f\u8bfa\u53ef\u9a8c\u8bc1\u65f6\u518d\u4ea4\u4ed8\uff0c\u72b6\u6001\u5bf9\u5e94\u771f\u5b9e\u4ed3\u5e93\u8fdb\u5c55\u3002",
      "r1.d":"\u56db\u8bed\u8a00\u754c\u9762\u3001\u8c46\u5305\u8bed\u97f3\u3001\u5b8c\u6574\u8de8\u5e73\u53f0\u5a92\u4f53\u5c42\u4e0e\u6b4c\u8bcd\u540c\u6b65\u3002","r2.t":"CitrusTerm \u534f\u4f5c","r2.d":"\u5b9e\u65f6\u534f\u4f5c\u7f16\u8f91\u4e0e MCP \u63d2\u4ef6\u4e2d\u5fc3\uff0c\u540c\u65f6\u4fdd\u6301\u672c\u5730\u4f18\u5148\u540c\u6b65\u3002","r3.t":"\u4e0b\u4e00\u4ee3 IDE \u5bbf\u4e3b","r3.d":"\u66f4\u8f7b\u7684\u7f16\u8f91\u5668\u5f62\u6001\uff1aRust \u5185\u6838\u5b9e\u9a8c\u4e0e Tauri \u5bbf\u4e3b\u3002",
      "home.cta.title":"\u5728\u4f60\u7684\u673a\u5668\u4e0a\uff0c<br>\u5f00\u59cb\u4e0b\u4e00\u6b21 AI \u5b9e\u9a8c\u3002","home.cta.lead":"\u4e0b\u8f7d\u53d1\u5e03\u7248\u3001\u9605\u8bfb\u6e90\u7801\uff0c\u6216\u4e0e\u6211\u4eec\u8ba8\u8bba\u5546\u4e1a\u6388\u6743\u4e0e OEM \u5408\u4f5c\u3002\u4e0d\u9700\u8981\u6ce8\u518c\u8d26\u53f7\uff0c\u4e5f\u6ca1\u6709\u9065\u6d4b\u6570\u636e\u3002","home.cta.contact":"\u8054\u7cfb\u5b9e\u9a8c\u5ba4",
      "products.h1":"\u9009\u62e9\u4f60\u8fdb\u5165<br><span class=\"accent\">\u672c\u5730\u667a\u80fd</span>\u7684\u65b9\u5f0f\u3002","products.lead":"\u4ece\u529e\u516c\u7a7a\u95f4\u5230\u684c\u9762\u5c42\uff0c\u518d\u5230\u7f16\u8f91\u5668\u5185\u6838\u2014\u2014\u6bcf\u4e00\u6b3e\u4ea7\u54c1\u90fd\u53ef\u4ee5\u5355\u72ec\u4f7f\u7528\uff0c\u4e5f\u53ef\u4ee5\u5171\u4eab\u540c\u4e00\u5957\u6a21\u578b\u4e0e\u672c\u5730\u6570\u636e\u7b56\u7565\u3002\u6ca1\u6709\u6346\u7ed1\u8d26\u53f7\uff0c\u6ca1\u6709\u5f3a\u5236\u8ba2\u9605\u3002",
      "lab.h1":"\u5c0f\u56e2\u961f\uff0c\u957f\u5468\u671f\uff0c<br><span class=\"accent\">\u505a\u7559\u5728\u672c\u5730\u7684\u8f6f\u4ef6</span>\u3002",
      "contact.h1":"\u628a\u60f3\u6cd5\u5e26\u6765\uff0c<br><span class=\"accent\">\u6211\u4eec\u4e00\u8d77\u6253\u78e8</span>\u3002",
      "footer.products":"\u4ea7\u54c1","footer.lab":"\u5b9e\u9a8c\u5ba4","footer.connect":"\u8054\u7cfb","footer.note":"\u4e3a\u60f3\u8981 AI \u80fd\u529b\u3001\u53c8\u4e0d\u60f3\u4ea4\u51fa\u63a7\u5236\u6743\u7684\u4eba\u800c\u9020\u3002","footer.bottom":"\u672c\u5730\u4f18\u5148\u3002\u5f00\u653e\u5185\u6838\u3002\u6570\u636e\u5728\u4f60\u673a\u5668\u4e0a\u3002",
      "copy":"\u590d\u5236","copied":"\u5df2\u590d\u5236","copyfail":"\u590d\u5236\u5931\u8d25","form.required":"\u8bf7\u5148\u586b\u5199\u5fc5\u586b\u5b57\u6bb5\u3002","form.sending":"\u6b63\u5728\u6253\u5f00\u90ae\u4ef6\u5ba2\u6237\u7aef\u2026 \u5982\u672a\u81ea\u52a8\u6253\u5f00\uff0c\u8bf7\u76f4\u63a5\u53d1\u9001\u81f3 "
    }
  };

  function getLang() { try { return localStorage.getItem('ct-lang') || 'en'; } catch(e) { return 'en'; } }
  function applyLang(lang) {
    var dict = I18N[lang] || I18N.en;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.documentElement.setAttribute('data-lang', lang);
    $$('[data-i18n]').forEach(function(el){ var k=el.getAttribute('data-i18n'); if (dict[k]!=null) el.textContent=dict[k]; });
    $$('[data-i18n-html]').forEach(function(el){ var k=el.getAttribute('data-i18n-html'); if (dict[k]!=null) el.innerHTML=dict[k]; });
    $$('[data-i18n-placeholder]').forEach(function(el){ var k=el.getAttribute('data-i18n-placeholder'); if (dict[k]!=null) el.setAttribute('placeholder', dict[k]); });
    $$('[data-i18n-aria]').forEach(function(el){ var k=el.getAttribute('data-i18n-aria'); if (dict[k]!=null) el.setAttribute('aria-label', dict[k]); });
    // Generic per-element translation: data-en / data-zh (text) or data-en-html / data-zh-html (html)
    $$('[data-en]').forEach(function(el){ var v = el.getAttribute(lang==='zh' ? 'data-zh' : 'data-en'); if (v!=null) el.textContent=v; });
    $$('[data-en-html]').forEach(function(el){ var v = el.getAttribute(lang==='zh' ? 'data-zh-html' : 'data-en-html'); if (v!=null) el.innerHTML=v; });
    $$('[data-en-placeholder]').forEach(function(el){ var v = el.getAttribute(lang==='zh' ? 'data-zh-placeholder' : 'data-en-placeholder'); if (v!=null) el.setAttribute('placeholder', v); });
    $$('[data-en-aria]').forEach(function(el){ var v = el.getAttribute(lang==='zh' ? 'data-zh-aria' : 'data-en-aria'); if (v!=null) el.setAttribute('aria-label', v); });
    $$('[data-lang-opt]').forEach(function(el){ el.classList.toggle('is-active', el.getAttribute('data-lang-opt')===lang); });
    var t=$('[data-lang-toggle]'); if (t) t.setAttribute('aria-pressed', String(lang==='zh'));
    try { localStorage.setItem('ct-lang', lang); } catch(e) {}
  }
  applyLang(getLang());
  $$('[data-lang-toggle]').forEach(function(btn){ btn.addEventListener('click', function(){ applyLang(getLang()==='en'?'zh':'en'); }); });
  window.__ctI18n = { getLang:getLang, t:function(k){ var d=I18N[getLang()]||I18N.en; return d[k]||(I18N.en[k]||k); } };

  /* ---------- current year ---------- */
  $$("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- active navigation ---------- */
  var page = doc.body.getAttribute("data-page") || "";
  $$("[data-nav]").forEach(function (link) {
    if (link.getAttribute("data-nav") === page) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });

  /* ---------- topbar ---------- */
  var topbar = $(".topbar");
  var topbarClose = $(".topbar-close");
  var topbarDismissed = false;
  if (topbar && topbarClose) {
    topbarClose.addEventListener("click", function () {
      topbarDismissed = true;
      topbar.classList.add("is-hidden");
    });
  }

  /* ---------- header state ---------- */
  var header = $(".site-header");
  var onScroll = function () {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  var toggle = $(".nav-toggle");
  var panel = $(".mobile-panel");

  function setMenu(open) {
    if (!toggle || !panel) return;
    toggle.setAttribute("aria-expanded", String(open));
    panel.classList.toggle("is-open", open);
    panel.inert = !open;
    doc.body.classList.toggle("menu-open", open);
    if (open) {
      if (topbar) topbar.classList.add("is-hidden");
      var first = panel.querySelector("a, button");
      if (first) {
        window.requestAnimationFrame(function () {
          first.focus({ preventScroll: true });
        });
      }
    } else {
      if (topbar && !topbarDismissed) topbar.classList.remove("is-hidden");
      if (doc.activeElement && panel.contains(doc.activeElement)) {
        toggle.focus({ preventScroll: true });
      }
    }
  }

  if (toggle && panel) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    $$("a", panel).forEach(function (a) {
      a.addEventListener("click", function () {
        setMenu(false);
      });
    });
    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.classList.contains("is-open")) {
        setMenu(false);
      }
    });
  }

  /* ---------- reveal on scroll ---------- */
  var revealEls = $$(".reveal");

  function showAll() {
    revealEls.forEach(function (el) {
      el.classList.add("is-in");
    });
  }

  if (reduceMotion || !("IntersectionObserver" in window)) {
    showAll();
  } else if (revealEls.length) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- animated counters ---------- */
  var counters = $$("[data-count]");

  function animateCounter(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = (el.getAttribute("data-count").split(".")[1] || "").length;
    var suffixEl = el.querySelector(".suffix");
    var suffix = suffixEl ? suffixEl.outerHTML : "";
    var duration = 1300;
    var start = null;

    var frame = function (now) {
      if (start === null) start = now;
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var value = (target * eased).toFixed(decimals);
      el.innerHTML = value + suffix;
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  if (counters.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      counters.forEach(function (el) {
        var suffixEl = el.querySelector(".suffix");
        el.textContent = el.getAttribute("data-count");
        if (suffixEl) el.appendChild(suffixEl);
      });
    } else {
      var counterObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach(function (el) {
        counterObserver.observe(el);
      });
    }
  }

  /* ---------- orbital parallax ---------- */
  var orb = $(".orb");
  var hero = $(".hero");
  if (orb && hero && finePointer && !reduceMotion) {
    var ticking = false;
    var px = 0;
    var py = 0;

    hero.addEventListener("pointermove", function (e) {
      var rect = hero.getBoundingClientRect();
      px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(function () {
          orb.style.setProperty("--px", px.toFixed(3));
          orb.style.setProperty("--py", py.toFixed(3));
          ticking = false;
        });
      }
    });

    hero.addEventListener("pointerleave", function () {
      orb.style.setProperty("--px", "0");
      orb.style.setProperty("--py", "0");
    });
  }

  /* ---------- gallery ---------- */
  var galleryStage = $("[data-gallery-stage]");
  var thumbs = $$("[data-gallery-thumb]");
  if (galleryStage && thumbs.length) {
    var stageImg = $("img", galleryStage);
    var capLabel = $("[data-gallery-label]", galleryStage);
    var capMeta = $("[data-gallery-meta]", galleryStage);

    var selectThumb = function (thumb) {
      thumbs.forEach(function (t) {
        t.classList.toggle("is-active", t === thumb);
        t.setAttribute("aria-pressed", String(t === thumb));
      });
      var src = thumb.getAttribute("data-src");
      var label = thumb.getAttribute("data-label");
      var meta = thumb.getAttribute("data-meta");
      if (stageImg && src) {
        stageImg.style.opacity = "0";
        var preload = new Image();
        preload.onload = function () {
          stageImg.src = src;
          stageImg.alt = label + " — CitrusTerm Island 界面";
          stageImg.style.opacity = "1";
        };
        preload.src = src;
      }
      if (capLabel) capLabel.textContent = label || "";
      if (capMeta) capMeta.textContent = meta || "";
    };

    thumbs.forEach(function (thumb, index) {
      thumb.addEventListener("click", function () {
        selectThumb(thumb);
      });
      thumb.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          next = thumbs[(index + 1) % thumbs.length];
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          next = thumbs[(index - 1 + thumbs.length) % thumbs.length];
        }
        if (next) {
          e.preventDefault();
          next.focus();
          selectThumb(next);
        }
      });
    });

    var activeThumb = thumbs.filter(function (t) {
      return t.classList.contains("is-active");
    })[0];
    if (activeThumb) selectThumb(activeThumb);
  }

  /* ---------- FAQ accordion ---------- */
  var faqButtons = $$(".faq-q");
  faqButtons.forEach(function (btn) {
    var item = btn.closest(".faq-item");
    var answer = item ? $(".faq-a", item) : null;
    if (!answer) return;

    btn.addEventListener("click", function () {
      var isOpen = btn.getAttribute("aria-expanded") === "true";

      faqButtons.forEach(function (other) {
        if (other === btn) return;
        var otherItem = other.closest(".faq-item");
        var otherAnswer = otherItem ? $(".faq-a", otherItem) : null;
        other.setAttribute("aria-expanded", "false");
        if (otherAnswer) otherAnswer.style.maxHeight = "0px";
      });

      btn.setAttribute("aria-expanded", String(!isOpen));
      answer.style.maxHeight = isOpen ? "0px" : answer.scrollHeight + "px";
    });
  });

  window.addEventListener("resize", function () {
    $$('.faq-q[aria-expanded="true"]').forEach(function (btn) {
      var item = btn.closest(".faq-item");
      var answer = item ? $(".faq-a", item) : null;
      if (answer) answer.style.maxHeight = answer.scrollHeight + "px";
    });
  });

  /* ---------- copy to clipboard ---------- */
  $$("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy");
      var original = btn.textContent;
      var done = function () {
        btn.textContent = (window.__ctI18n?window.__ctI18n.t('copied'):'Copied');
        window.setTimeout(function () {
          btn.textContent = original;
        }, 1800);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(done).catch(function () {
          btn.textContent = (window.__ctI18n?window.__ctI18n.t('copyfail'):'Copy failed');
        });
      } else {
        var ta = doc.createElement("textarea");
        ta.value = value;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        doc.body.appendChild(ta);
        ta.select();
        try {
          doc.execCommand("copy");
          done();
        } catch (err) {
          btn.textContent = (window.__ctI18n?window.__ctI18n.t('copyfail'):'Copy failed');
        }
        doc.body.removeChild(ta);
      }
    });
  });

  /* ---------- scroll spy (product page) ---------- */
  var spyLinks = $$("[data-spy-link]");
  var spySections = spyLinks
    .map(function (link) {
      return doc.getElementById(link.getAttribute("data-spy-link"));
    })
    .filter(Boolean);

  if (spyLinks.length && spySections.length && "IntersectionObserver" in window) {
    var visible = {};
    var spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          visible[entry.target.id] = entry.isIntersecting;
        });
        spySections.forEach(function (section) {
          if (!visible[section.id]) return;
          spyLinks.forEach(function (link) {
            link.classList.toggle(
              "is-active",
              link.getAttribute("data-spy-link") === section.id
            );
          });
        });
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: 0 }
    );
    spySections.forEach(function (section) {
      spyObserver.observe(section);
    });
  }

  /* ---------- contact form → mailto ---------- */
  var form = $("[data-contact-form]");
  if (form) {
    var statusEl = $("[data-form-status]");
    var recipient = "278690600@qq.com";

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      if (!form.reportValidity()) {
        if (statusEl) {
          statusEl.classList.add("is-error");
          statusEl.textContent = (window.__ctI18n?window.__ctI18n.t('form.required'):'Please fill in the required fields.');
        }
        return;
      }

      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var org = String(data.get("org") || "").trim();
      var topic = String(data.get("topic") || "项目咨询");
      var message = String(data.get("message") || "").trim();

      var subject = "[CitrusTerm Lab] " + topic + " — " + name;
      var body =
        "姓名： " +
        name +
        "\n邮箱： " +
        email +
        "\n组织： " +
        (org || "—") +
        "\n主题： " +
        topic +
        "\n\n" +
        message +
        "\n\n— 来自 CitrusTerm Lab 网站";

      var mailto =
        "mailto:" +
        recipient +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);

      if (statusEl) {
        statusEl.classList.remove("is-error");
        statusEl.textContent = (window.__ctI18n?window.__ctI18n.t('form.sending'):'Opening your mail client… If nothing happens, email ') + recipient + ".";
      }

      window.setTimeout(function () {
        window.location.href = mailto;
      }, 200);
    });
  }
})();

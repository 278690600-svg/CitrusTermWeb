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
  var LANGS = [
    { code: "en", label: "English", short: "EN" },
    { code: "zh", label: "中文", short: "中文" },
    { code: "ja", label: "日本語", short: "日本語" },
    { code: "es", label: "Español", short: "ES" }
  ];
  var LANG_CODES = LANGS.map(function (l) { return l.code; });

  var I18N = {
    en: {
      "skip":"Skip to content",
      "nav.home":"Home","nav.products":"Products","nav.lab":"Lab","nav.contact":"About & Contact","nav.get":"Get the apps",
      "menu.tag":"LOCAL-FIRST · ZERO TELEMETRY",
      "topbar.home.title":"CitrusTerm Island v1.4.0 is out","topbar.home.sub":"Windows · Linux · macOS","topbar.home.cta":"See what's new →",
      "topbar.products.title":"Open-source cores available","topbar.products.sub":"AGPL-3.0 · Apache-2.0 · MIT","topbar.products.cta":"Get the apps →",
      "topbar.lab.title":"Research & principles, in the open","topbar.lab.sub":"Local-first · Open core","topbar.lab.cta":"Read the architecture →",
      "topbar.contact.title":"Open for licensing inquiries","topbar.contact.sub":"Closed distribution · OEM · Integrations","topbar.contact.cta":"Send an email →",
      "hero.tag":"LOCAL-FIRST AI TOOLING",
      "hero.h1a":"Intelligence,","hero.h1b":"without the cloud",
      "hero.sub":"CitrusTerm Lab builds a local-first AI tool stack: an AI workspace, a desktop island, and an AI-native editor core. <b>You choose the model. Your data stays on your machine.</b>",
      "hero.cta1":"Explore products","hero.cta2":"Enter the lab",
      "hero.m1":"A shared local core","hero.m2":"No server by default","hero.m3":"Switch local & cloud models freely",
      "stat.1":"PRODUCT LINES","stat.2":"FILE FORMATS","stat.3":"OCR LANGUAGES","stat.4":"DATABASES",
      "home.products.kicker":"PRODUCT MATRIX","home.products.title":"Three products.<br><em>One local stack.</em>","home.products.lead":"Each ships on its own and shares the same local-first idea: swappable models, on-device data, open core.","home.allProducts":"View all products",
      "p1.tag":"A local-first AI workspace","p1.desc":"Chat, documents, sheets, slides, conversion, OCR, and database analysis in one lightweight workspace. Connect Ollama / LM Studio or cloud models. Everything stays in local SQLite by default.","p1.f1":"Rich docs + AI writing","p1.f2":"Spreadsheet formula engine","p1.f3":"Native PPTX export","p1.f4":"9-format batch conversion","p1.f5":"Multilingual OCR","p1.f6":"Text-to-SQL analysis","p1.cta":"See full capabilities",
      "p2.tag":"A tool layer at the edge of your desktop","p2.desc":"A translucent capsule that stays out of your way. Media controls, system stats, clipboard, notes, and a focus timer — right where you work. Tauri + Rust, lightweight and cross-platform.","p2.f1":"Now Playing + lyrics","p2.f2":"System monitor","p2.f3":"Clipboard history","p2.f4":"Pomodoro timer","p2.f5":"Notes / files","p2.f6":"4 languages","p2.cta":"Explore Island",
      "p3.tag":"An editor core built for AI workflows","p3.desc":"An independent distribution on VS Code OSS. Familiar editing, with local models, code understanding, and clear safety boundaries built into the core — not bolted on as a plugin.","p3.f1":"VS Code OSS base","p3.f2":"Local model chat","p3.f3":"Agent / MCP ready","p3.f4":"Codebase indexing","p3.f5":"Auditable boundaries","p3.f6":"Plugin extensions","p3.cta":"See the roadmap",
      "license.commercial":"Commercial license","license.free":"Free & open source","license.open":"Open shell",
      "home.arch.kicker":"ARCHITECTURE","home.arch.title":"Not a chat wrapper.<br><em>A local tool stack.</em>","home.arch.lead":"From model access to file processing, the key work happens on your machine. Cloud is optional, never required.","home.arch.cta":"Enter the lab",
      "l3.desc":"Workspace / Island / IDE — three interfaces, one philosophy.","l2.desc":"MCP tools, file pipeline, OCR, formula engine, Text-to-SQL.","l1.desc":"Local and cloud models behind one call boundary.","l0.desc":"SQLite, file system, system APIs. Your data never leaves by default.",
      "home.principles.kicker":"PRINCIPLES","home.principles.title":"Draw the line first.<br><em>Then ship features.</em>","home.principles.lead":"We don't ship a cloud account before we ship value. Boundaries on data, models, and openness come first.",
      "pr1.t":"Local-first","pr1.d":"Writes go to local SQLite and the file system by default. Sync is optional, never a prerequisite.","pr2.t":"Model-neutral","pr2.d":"Ollama, LM Studio, and cloud APIs share one call layer. Switch anytime without rewriting your workflow.","pr3.t":"Open core","pr3.d":"Every product line has an auditable open base. Licenses live in the repo, not hidden in a contract.","pr4.t":"Zero telemetry","pr4.d":"No behavior tracking, no account lock-in, no turning your usage into an asset for sale.",
      "home.roadmap.kicker":"ROADMAP","home.roadmap.title":"The next three experiments.","home.roadmap.lead":"No release theater. Each promise ships when it's verifiable. Status maps to real repo progress.",
      "r1.d":"4-language UI, Doubao voice, full cross-platform media layer and lyrics sync.","r2.t":"CitrusTerm collaboration","r2.d":"Real-time co-editing and an MCP plugin hub, while keeping sync local-first.","r3.t":"Next IDE host","r3.d":"A lighter editor shape: Rust core experiments and a Tauri host.",
      "home.cta.title":"Run your next AI experiment,<br>on your own machine.","home.cta.lead":"Download a release, read the source, or talk to us about licensing and OEM. No signup. No telemetry.","home.cta.contact":"Contact the lab",
      "products.h1":"Choose your way into<br><span class=\"accent\">local AI</span>.","products.lead":"From workspace to desktop layer to editor core — use each product on its own, or share the same models and local data. No bundled accounts. No forced subscriptions.",
      "lab.h1":"A small team, long horizons,<br><span class=\"accent\">building software that stays local</span>.",
      "contact.h1":"Bring the idea.<br><span class=\"accent\">We'll build it sharp</span>.",
      "footer.products":"Products","footer.lab":"Laboratory","footer.connect":"Connect","footer.note":"Built for people who want AI power without giving up control.","footer.bottom":"Local-first. Open core. Your data, your machine.",
      "copy":"Copy","copied":"Copied","copyfail":"Copy failed","form.required":"Please fill in the required fields.","form.sending":"Opening your mail client… If nothing happens, email ",
      "lang.label":"Language"
    },
    zh: {
      "skip":"跳到主要内容",
      "nav.home":"首页","nav.products":"产品","nav.lab":"实验室","nav.contact":"关于与联系","nav.get":"获取产品",
      "menu.tag":"本地优先 · 零遥测",
      "topbar.home.title":"CitrusTerm Island v1.4.0 已发布","topbar.home.sub":"Windows · Linux · macOS","topbar.home.cta":"查看更新 →",
      "topbar.products.title":"三款产品均提供开源内核","topbar.products.sub":"AGPL-3.0 · Apache-2.0 · MIT","topbar.products.cta":"获取产品 →",
      "topbar.lab.title":"研究与原则，公开透明","topbar.lab.sub":"本地优先 · 开放内核","topbar.lab.cta":"阅读架构 →",
      "topbar.contact.title":"开放商业授权咨询","topbar.contact.sub":"闭源分发 · OEM 定制 · 生态集成","topbar.contact.cta":"发送邮件 →",
      "hero.tag":"本地优先 AI 工具栈",
      "hero.h1a":"智能，","hero.h1b":"不必上云",
      "hero.sub":"CitrusTerm Lab 构建一套本地优先的 AI 工具栈：一个 AI 办公空间、一块桌面灵动岛、一个 AI 原生编辑器内核。<b>模型由你选择，数据留在你的机器上。</b>",
      "hero.cta1":"探索产品","hero.cta2":"进入实验室",
      "hero.m1":"共享一套本地内核","hero.m2":"默认不经过服务器","hero.m3":"本地与云端模型自由切换",
      "stat.1":"产品线","stat.2":"文件格式","stat.3":"OCR 语言","stat.4":"数据库",
      "home.products.kicker":"产品矩阵","home.products.title":"三款产品。<br><em>一套本地栈。</em>","home.products.lead":"每一款都可独立使用，也共享同一套本地优先理念：模型可替换、数据不离机、核心能力开放。","home.allProducts":"查看全部产品",
      "p1.tag":"本地优先的 AI 办公空间","p1.desc":"对话、文档、表格、演示、格式转换、OCR 与数据库分析，收进一个轻量工作台。接入 Ollama / LM Studio 或云端模型，内容默认留在本地 SQLite。","p1.f1":"富文档 + AI 写作","p1.f2":"表格公式引擎","p1.f3":"原生 PPTX 导出","p1.f4":"9 种格式批量转换","p1.f5":"多语言 OCR","p1.f6":"Text-to-SQL 分析","p1.cta":"查看完整能力",
      "p2.tag":"悬浮在桌面边缘的工具层","p2.desc":"一个通透的胶囊式悬浮窗。媒体控制、系统状态、剪贴板、笔记与专注计时——就在你工作的地方。Tauri + Rust，轻量跨平台。","p2.f1":"正在播放 + 歌词","p2.f2":"系统监控","p2.f3":"剪贴板历史","p2.f4":"番茄钟","p2.f5":"笔记 / 文件","p2.f6":"4 种语言","p2.cta":"了解 Island",
      "p3.tag":"为 AI 工作流而生的编辑器内核","p3.desc":"基于 VS Code OSS 的独立发行版。熟悉的编辑体验，把本地模型、代码理解与安全边界做进内核——而不是外挂插件。","p3.f1":"VS Code OSS 底座","p3.f2":"本地模型对话","p3.f3":"Agent / MCP 就绪","p3.f4":"代码库索引","p3.f5":"可审计边界","p3.f6":"插件扩展","p3.cta":"查看路线图",
      "license.commercial":"可商用授权","license.free":"开源免费","license.open":"开放外壳",
      "home.arch.kicker":"技术架构","home.arch.title":"不是套壳聊天框，<br><em>是一套本地工具栈。</em>","home.arch.lead":"从模型接入到文件处理，关键能力都在本机完成。云端只是可选项，不是前提。","home.arch.cta":"进入实验室",
      "l3.desc":"Workspace / Island / IDE —— 三种界面，一套理念。","l2.desc":"MCP 工具、文件管线、OCR、公式引擎、Text-to-SQL。","l1.desc":"本地与云端模型，共用一套调用边界。","l0.desc":"SQLite、文件系统、系统 API。数据默认不出本机。",
      "home.principles.kicker":"设计原则","home.principles.title":"先把边界画清楚，<br><em>再写功能。</em>","home.principles.lead":"我们不在交付价值之前先要一个云账号。数据、模型、开放性的边界先行。",
      "pr1.t":"本地优先","pr1.d":"默认写入本地 SQLite 与文件系统。同步是可选项，不是前提。","pr2.t":"模型中立","pr2.d":"Ollama、LM Studio 与云端 API 共用一套调用层，随时切换，不重写工作流。","pr3.t":"开放内核","pr3.d":"每条产品线都有可审计的开源底座，许可写在仓库里。","pr4.t":"零遥测","pr4.d":"不采集行为数据，不做账号绑定，不把使用过程变成可售资产。",
      "home.roadmap.kicker":"路线图","home.roadmap.title":"接下来的三个实验。","home.roadmap.lead":"不做发布表演。每个承诺可验证时再交付，状态对应真实仓库进展。",
      "r1.d":"四语言界面、豆包语音、完整跨平台媒体层与歌词同步。","r2.t":"CitrusTerm 协作","r2.d":"实时协作编辑与 MCP 插件中心，同时保持本地优先同步。","r3.t":"下一代 IDE 宿主","r3.d":"更轻的编辑器形态：Rust 内核实验与 Tauri 宿主。",
      "home.cta.title":"在你的机器上，<br>开始下一次 AI 实验。","home.cta.lead":"下载发布版、阅读源码，或与我们讨论商业授权与 OEM 合作。不需要注册账号，也没有遥测数据。","home.cta.contact":"联系实验室",
      "products.h1":"选择你进入<br><span class=\"accent\">本地智能</span>的方式。","products.lead":"从办公空间到桌面层，再到编辑器内核——每一款产品都可以单独使用，也可以共享同一套模型与本地数据策略。没有捆绑账号，没有强制订阅。",
      "lab.h1":"小团队，长周期，<br><span class=\"accent\">做留在本地的软件</span>。",
      "contact.h1":"把想法带来，<br><span class=\"accent\">我们一起打磨</span>。",
      "footer.products":"产品","footer.lab":"实验室","footer.connect":"联系","footer.note":"为想要 AI 能力、又不想交出控制权的人而造。","footer.bottom":"本地优先。开放内核。数据在你机器上。",
      "copy":"复制","copied":"已复制","copyfail":"复制失败","form.required":"请先填写必填字段。","form.sending":"正在打开邮件客户端… 如未自动打开，请直接发送至 ",
      "lang.label":"语言"
    },
    ja: {
      "skip":"本文へスキップ",
      "nav.home":"ホーム","nav.products":"製品","nav.lab":"ラボ","nav.contact":"概要・連絡","nav.get":"製品を入手",
      "menu.tag":"ローカル優先 · テレメトリなし",
      "topbar.home.title":"CitrusTerm Island v1.4.0 リリース","topbar.home.sub":"Windows · Linux · macOS","topbar.home.cta":"更新内容を見る →",
      "topbar.products.title":"オープンソースのコアを提供","topbar.products.sub":"AGPL-3.0 · Apache-2.0 · MIT","topbar.products.cta":"製品を入手 →",
      "topbar.lab.title":"研究と原則を公開","topbar.lab.sub":"ローカル優先 · オープンコア","topbar.lab.cta":"アーキテクチャを読む →",
      "topbar.contact.title":"商用ライセンスのご相談受付中","topbar.contact.sub":"クローズド配布 · OEM · 連携","topbar.contact.cta":"メールを送る →",
      "hero.tag":"LOCAL-FIRST AI TOOLING",
      "hero.h1a":"インテリジェンスを、","hero.h1b":"クラウドなしで",
      "hero.sub":"CitrusTerm Lab はローカルファーストの AI ツールスタックを構築します。AI ワークスペース、デスクトップアイランド、AI ネイティブなエディタコア。<b>モデルは自分で選び、データは手元のマシンに残ります。</b>",
      "hero.cta1":"製品を見る","hero.cta2":"ラボへ",
      "hero.m1":"共通のローカルコア","hero.m2":"デフォルトでサーバー不要","hero.m3":"ローカル/クラウドモデルを自由に切替",
      "stat.1":"製品ライン","stat.2":"ファイル形式","stat.3":"OCR 言語","stat.4":"データベース",
      "home.products.kicker":"PRODUCT MATRIX","home.products.title":"3つの製品。<br><em>1つのローカルスタック。</em>","home.products.lead":"それぞれ単独で使え、同じローカルファーストの理念を共有します。モデルは差し替え可能、データは端末内、コアはオープン。","home.allProducts":"すべての製品を見る",
      "p1.tag":"ローカルファースト AI ワークスペース","p1.desc":"チャット、文書、表計算、スライド、変換、OCR、DB分析を1つの軽量ワークスペースに。Ollama / LM Studio やクラウドモデルに接続。データは既定でローカル SQLite に保存。","p1.f1":"リッチ文書 + AI 執筆","p1.f2":"表計算数式エンジン","p1.f3":"ネイティブ PPTX 出力","p1.f4":"9形式の一括変換","p1.f5":"多言語 OCR","p1.f6":"Text-to-SQL 分析","p1.cta":"全機能を見る",
      "p2.tag":"デスクトップの端に浮かぶツール層","p2.desc":"邪魔にならない透明なカプセル。メディア操作、システム状態、クリップボード、メモ、集中タイマー。Tauri + Rust で軽量・クロスプラットフォーム。","p2.f1":"再生中 + 歌詞","p2.f2":"システムモニター","p2.f3":"クリップボード履歴","p2.f4":"ポモドーロ","p2.f5":"メモ / ファイル","p2.f6":"4言語","p2.cta":"Island を見る",
      "p3.tag":"AI ワークフローのためのエディタコア","p3.desc":"VS Code OSS ベースの独立ディストリビューション。ローカルモデル、コード理解、安全な境界をプラグインではなくコアに組み込みます。","p3.f1":"VS Code OSS ベース","p3.f2":"ローカルモデルチャット","p3.f3":"Agent / MCP 対応","p3.f4":"コードベース索引","p3.f5":"監査可能な境界","p3.f6":"拡張機能","p3.cta":"ロードマップを見る",
      "license.commercial":"商用ライセンス","license.free":"無料オープンソース","license.open":"オープンシェル",
      "home.arch.kicker":"ARCHITECTURE","home.arch.title":"チャットのラッパーではなく。<br><em>ローカルツールスタック。</em>","home.arch.lead":"モデル接続からファイル処理まで、重要な処理は手元のマシンで完結。クラウドは任意です。","home.arch.cta":"ラボへ",
      "l3.desc":"Workspace / Island / IDE — 3つのインターフェース、1つの哲学。","l2.desc":"MCPツール、ファイルパイプライン、OCR、数式エンジン、Text-to-SQL。","l1.desc":"ローカルとクラウドのモデルを1つの呼び出し境界で。","l0.desc":"SQLite、ファイルシステム、システムAPI。データは既定で外部に出ません。",
      "home.principles.kicker":"PRINCIPLES","home.principles.title":"まず境界を引く。<br><em>それから機能を作る。</em>","home.principles.lead":"価値を届ける前にクラウドアカウントを求めません。データ・モデル・オープン性の境界が先です。",
      "pr1.t":"ローカルファースト","pr1.d":"書き込みは既定でローカル SQLite とファイルシステムへ。同期は任意です。","pr2.t":"モデル中立","pr2.d":"Ollama、LM Studio、クラウド API を1つの呼び出し層で。いつでも切替可能。","pr3.t":"オープンコア","pr3.d":"各製品に監査可能なオープン基盤。ライセンスはリポジトリに明記。","pr4.t":"テレメトリゼロ","pr4.d":"行動追跡なし、アカウント強制なし、利用を資産化しません。",
      "home.roadmap.kicker":"ROADMAP","home.roadmap.title":"次の3つの実験。","home.roadmap.lead":"発表パフォーマンスはしません。検証可能になったら出荷します。",
      "r1.d":"4言語UI、Doubao音声、完全なクロスプラットフォームメディア層と歌詞同期。","r2.t":"CitrusTerm コラボレーション","r2.d":"リアルタイム共同編集とMCPプラグインハブ。ローカルファースト同期を維持。","r3.t":"次世代IDEホスト","r3.d":"より軽量なエディタ形態：Rustコア実験とTauriホスト。",
      "home.cta.title":"次のAI実験を、<br>自分のマシンで。","home.cta.lead":"リリースをダウンロード、ソースを読む、またはライセンス・OEMを相談。登録不要、テレメトリなし。","home.cta.contact":"ラボに連絡",
      "products.h1":"<span class=\"accent\">ローカルAI</span>への<br>入り方を選ぶ。","products.lead":"ワークスペースからデスクトップ層、エディタコアまで。単独でも、同じモデルとローカルデータでも使えます。",
      "lab.h1":"小さなチーム、長い視野。<br><span class=\"accent\">ローカルに残るソフトを作る</span>。",
      "contact.h1":"アイデアを持ってきてください。<br><span class=\"accent\">一緒に磨きましょう</span>。",
      "footer.products":"製品","footer.lab":"ラボ","footer.connect":"連絡","footer.note":"AIの力を得ながら、コントロールを手放さない人のために。","footer.bottom":"ローカルファースト。オープンコア。データはあなたのマシンに。",
      "copy":"コピー","copied":"コピーしました","copyfail":"コピー失敗","form.required":"必須項目を入力してください。","form.sending":"メールクライアントを開いています… 開かない場合は直接こちらへ：",
      "lang.label":"言語"
    },
    es: {
      "skip":"Saltar al contenido",
      "nav.home":"Inicio","nav.products":"Productos","nav.lab":"Laboratorio","nav.contact":"Acerca y contacto","nav.get":"Obtener apps",
      "menu.tag":"LOCAL PRIMERO · SIN TELEMETRÍA",
      "topbar.home.title":"CitrusTerm Island v1.4.0 ya está disponible","topbar.home.sub":"Windows · Linux · macOS","topbar.home.cta":"Ver novedades →",
      "topbar.products.title":"Núcleos de código abierto disponibles","topbar.products.sub":"AGPL-3.0 · Apache-2.0 · MIT","topbar.products.cta":"Obtener apps →",
      "topbar.lab.title":"Investigación y principios, en abierto","topbar.lab.sub":"Local-first · Núcleo abierto","topbar.lab.cta":"Leer la arquitectura →",
      "topbar.contact.title":"Abiertos a consultas de licencia","topbar.contact.sub":"Distribución cerrada · OEM · Integraciones","topbar.contact.cta":"Enviar correo →",
      "hero.tag":"LOCAL-FIRST AI TOOLING",
      "hero.h1a":"Inteligencia,","hero.h1b":"sin la nube",
      "hero.sub":"CitrusTerm Lab crea una pila de herramientas de IA local-first: un espacio de trabajo IA, una isla de escritorio y un núcleo de editor nativo de IA. <b>Tú eliges el modelo. Tus datos se quedan en tu máquina.</b>",
      "hero.cta1":"Explorar productos","hero.cta2":"Entrar al laboratorio",
      "hero.m1":"Un núcleo local compartido","hero.m2":"Sin servidor por defecto","hero.m3":"Cambia modelos locales y en la nube",
      "stat.1":"LÍNEAS DE PRODUCTO","stat.2":"FORMATOS DE ARCHIVO","stat.3":"IDIOMAS OCR","stat.4":"BASES DE DATOS",
      "home.products.kicker":"MATRIZ DE PRODUCTOS","home.products.title":"Tres productos.<br><em>Una pila local.</em>","home.products.lead":"Cada uno funciona por separado y comparte la misma idea local-first: modelos intercambiables, datos en tu equipo, núcleo abierto.","home.allProducts":"Ver todos los productos",
      "p1.tag":"Un espacio de trabajo IA local-first","p1.desc":"Chat, documentos, hojas, diapositivas, conversión, OCR y análisis de bases de datos en un espacio ligero. Conecta Ollama / LM Studio o modelos en la nube. Todo queda en SQLite local por defecto.","p1.f1":"Documentos ricos + escritura IA","p1.f2":"Motor de fórmulas","p1.f3":"Exportación PPTX nativa","p1.f4":"Conversión por lotes (9 formatos)","p1.f5":"OCR multilingüe","p1.f6":"Análisis Text-to-SQL","p1.cta":"Ver capacidades",
      "p2.tag":"Una capa de herramientas en el borde del escritorio","p2.desc":"Una cápsula translúcida que no estorba. Controles multimedia, estado del sistema, portapapeles, notas y temporizador. Tauri + Rust, ligero y multiplataforma.","p2.f1":"Reproduciendo + letras","p2.f2":"Monitor del sistema","p2.f3":"Historial del portapapeles","p2.f4":"Pomodoro","p2.f5":"Notas / archivos","p2.f6":"4 idiomas","p2.cta":"Conocer Island",
      "p3.tag":"Un núcleo de editor para flujos con IA","p3.desc":"Una distribución independiente sobre VS Code OSS. Edición familiar con modelos locales, comprensión de código y límites de seguridad en el núcleo, no como un plugin.","p3.f1":"Base VS Code OSS","p3.f2":"Chat con modelo local","p3.f3":"Listo para Agent / MCP","p3.f4":"Índice del código","p3.f5":"Límites auditables","p3.f6":"Extensiones","p3.cta":"Ver la hoja de ruta",
      "license.commercial":"Licencia comercial","license.free":"Gratis y de código abierto","license.open":"Shell abierto",
      "home.arch.kicker":"ARQUITECTURA","home.arch.title":"No es un envoltorio de chat.<br><em>Es una pila local.</em>","home.arch.lead":"Del modelo al procesamiento de archivos, lo importante ocurre en tu máquina. La nube es opcional.","home.arch.cta":"Entrar al laboratorio",
      "l3.desc":"Workspace / Island / IDE — tres interfaces, una filosofía.","l2.desc":"Herramientas MCP, pipeline de archivos, OCR, motor de fórmulas, Text-to-SQL.","l1.desc":"Modelos locales y en la nube tras un mismo límite de llamada.","l0.desc":"SQLite, sistema de archivos, APIs del sistema. Tus datos no salen por defecto.",
      "home.principles.kicker":"PRINCIPIOS","home.principles.title":"Traza el límite primero.<br><em>Luego construye.</em>","home.principles.lead":"No pedimos una cuenta en la nube antes de entregar valor. Los límites de datos, modelos y apertura van primero.",
      "pr1.t":"Local-first","pr1.d":"Las escrituras van a SQLite local y al sistema de archivos por defecto. La sincronización es opcional.","pr2.t":"Neutralidad de modelo","pr2.d":"Ollama, LM Studio y APIs en la nube comparten una capa. Cambia cuando quieras.","pr3.t":"Núcleo abierto","pr3.d":"Cada línea tiene una base abierta auditable. Las licencias están en el repositorio.","pr4.t":"Cero telemetría","pr4.d":"Sin rastreo, sin cuentas obligatorias, sin convertir tu uso en un activo.",
      "home.roadmap.kicker":"HOJA DE RUTA","home.roadmap.title":"Los próximos tres experimentos.","home.roadmap.lead":"Sin teatro de lanzamientos. Cada promesa se entrega cuando es verificable.",
      "r1.d":"UI en 4 idiomas, voz Doubao, capa multimedia completa y sincronización de letras.","r2.t":"Colaboración CitrusTerm","r2.d":"Edición colaborativa en tiempo real y hub de plugins MCP, manteniendo la sincronización local-first.","r3.t":"Próximo host IDE","r3.d":"Una forma de editor más ligera: experimentos de núcleo en Rust y host Tauri.",
      "home.cta.title":"Ejecuta tu próximo experimento de IA,<br>en tu propia máquina.","home.cta.lead":"Descarga una versión, lee el código o háblanos de licencias y OEM. Sin registro. Sin telemetría.","home.cta.contact":"Contactar al laboratorio",
      "products.h1":"Elige tu camino hacia<br><span class=\"accent\">la IA local</span>.","products.lead":"Del espacio de trabajo a la capa de escritorio y al núcleo del editor: usa cada producto por separado o comparte los mismos modelos y datos locales.",
      "lab.h1":"Un equipo pequeño, horizonte largo,<br><span class=\"accent\">software que se queda en local</span>.",
      "contact.h1":"Trae la idea.<br><span class=\"accent\">La construiremos bien</span>.",
      "footer.products":"Productos","footer.lab":"Laboratorio","footer.connect":"Contacto","footer.note":"Hecho para quienes quieren el poder de la IA sin ceder el control.","footer.bottom":"Local-first. Núcleo abierto. Tus datos, tu máquina.",
      "copy":"Copiar","copied":"Copiado","copyfail":"Error al copiar","form.required":"Por favor completa los campos obligatorios.","form.sending":"Abriendo tu cliente de correo… Si no ocurre nada, escribe a ",
      "lang.label":"Idioma"
    }
  };

  function getLang() {
    try {
      var v = localStorage.getItem("ct-lang") || "en";
      return LANG_CODES.indexOf(v) !== -1 ? v : "en";
    } catch (e) { return "en"; }
  }

  function getAttrName(base, lang) {
    // base like "data-foo" -> "data-foo" for en? no. we use data-en / data-zh / data-ja / data-es
    // base is the suffix: "" for text, "-html", "-placeholder", "-aria"
    return "data-" + lang + (base || "");
  }

  function applyLang(lang) {
    if (LANG_CODES.indexOf(lang) === -1) lang = "en";
    var dict = I18N[lang] || I18N.en;
    var htmlLang = { en: "en", zh: "zh-CN", ja: "ja", es: "es" }[lang] || "en";
    doc.documentElement.lang = htmlLang;
    doc.documentElement.setAttribute("data-lang", lang);

    // key-based translations
    $$("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var v = dict[k] != null ? dict[k] : (I18N.en[k] != null ? I18N.en[k] : null);
      if (v != null) el.textContent = v;
    });
    $$("[data-i18n-html]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-html");
      var v = dict[k] != null ? dict[k] : (I18N.en[k] != null ? I18N.en[k] : null);
      if (v != null) el.innerHTML = v;
    });
    $$("[data-i18n-placeholder]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-placeholder");
      var v = dict[k] != null ? dict[k] : (I18N.en[k] != null ? I18N.en[k] : null);
      if (v != null) el.setAttribute("placeholder", v);
    });
    $$("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      var v = dict[k] != null ? dict[k] : (I18N.en[k] != null ? I18N.en[k] : null);
      if (v != null) el.setAttribute("aria-label", v);
    });

    // per-element translations: data-en / data-zh / data-ja / data-es (+ -html/-placeholder/-aria)
    function applyPerElement(attrBase, setter) {
      // elements that have any of the lang attrs for this base
      var selector = LANG_CODES.map(function (c) { return "[" + getAttrName(attrBase, c) + "]"; }).join(",");
      $$(selector).forEach(function (el) {
        var v = el.getAttribute(getAttrName(attrBase, lang));
        if (v == null) v = el.getAttribute(getAttrName(attrBase, "en"));
        if (v != null) setter(el, v);
      });
    }
    applyPerElement("", function (el, v) { el.textContent = v; });
    applyPerElement("-html", function (el, v) { el.innerHTML = v; });
    applyPerElement("-placeholder", function (el, v) { el.setAttribute("placeholder", v); });
    applyPerElement("-aria", function (el, v) { el.setAttribute("aria-label", v); });

    // sync selectors / toggles
    $$("[data-lang-select]").forEach(function (sel) { sel.value = lang; });
    $$("[data-lang-opt]").forEach(function (el) { el.classList.toggle("is-active", el.getAttribute("data-lang-opt") === lang); });
    var toggle = $("[data-lang-toggle]");
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(lang !== "en"));
      toggle.textContent = (lang === "en" ? "中文" : "EN");
    }

    try { localStorage.setItem("ct-lang", lang); } catch (e) {}
  }

  applyLang(getLang());

  // legacy toggle (kept for safety)
  $$("[data-lang-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () { applyLang(getLang() === "en" ? "zh" : "en"); });
  });
  // language selector
  $$("[data-lang-select]").forEach(function (sel) {
    sel.addEventListener("change", function () { applyLang(sel.value); });
  });

  window.__ctI18n = { getLang: getLang, t: function (k) { var d = I18N[getLang()] || I18N.en; return d[k] || (I18N.en[k] || k); }, langs: LANGS };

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
          stageImg.alt = label + " - CitrusTerm Island";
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
        btn.textContent = (window.__ctI18n ? window.__ctI18n.t("copied") : "Copied");
        window.setTimeout(function () {
          btn.textContent = original;
        }, 1800);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(done).catch(function () {
          btn.textContent = (window.__ctI18n ? window.__ctI18n.t("copyfail") : "Copy failed");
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
          btn.textContent = (window.__ctI18n ? window.__ctI18n.t("copyfail") : "Copy failed");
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

  /* ---------- contact form -> mailto ---------- */
  var form = $("[data-contact-form]");
  if (form) {
    var statusEl = $("[data-form-status]");
    var recipient = "278690600@qq.com";

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      if (!form.reportValidity()) {
        if (statusEl) {
          statusEl.classList.add("is-error");
          statusEl.textContent = (window.__ctI18n ? window.__ctI18n.t("form.required") : "Please fill in the required fields.");
        }
        return;
      }

      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var org = String(data.get("org") || "").trim();
      var topic = String(data.get("topic") || "Inquiry");
      var message = String(data.get("message") || "").trim();

      var subject = "[CitrusTerm Lab] " + topic + " - " + name;
      var body =
        "Name: " + name +
        "\nEmail: " + email +
        "\nOrganization: " + (org || "-") +
        "\nTopic: " + topic +
        "\n\n" + message +
        "\n\n- Sent from CitrusTerm Lab website";

      var mailto =
        "mailto:" + recipient +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      if (statusEl) {
        statusEl.classList.remove("is-error");
        statusEl.textContent = (window.__ctI18n ? window.__ctI18n.t("form.sending") : "Opening your mail client... If nothing happens, email ") + recipient + ".";
      }

      window.setTimeout(function () {
        window.location.href = mailto;
      }, 200);
    });
  }
})();

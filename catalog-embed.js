/* ==========================================================================
   TK BRAND NAME — shared Private Wholesale Catalog for the country subpages.
   Renders the brand tabs, the stock grid (photos are per-brand sprite
   sheets under imgs/<brand>.jpg) and the Inquire sheet inside #catalog.
   The buyer access code is checked here only and is never printed in markup.
   index.html keeps its own inline copy of this catalog and does not load this file.
   ========================================================================== */
(function () {
  'use strict';
  var CATALOG = {
    brands: {
      lv: { label: 'Louis Vuitton', src: '/imgs/lv.jpg', cols: 6, rows: 10 },
      mcm: { label: 'MCM', src: '/imgs/mcm.jpg', cols: 6, rows: 6 },
      chanel: { label: 'Chanel', src: '/imgs/chanel.jpg', cols: 5, rows: 2 },
      gucci: { label: 'Gucci', src: '/imgs/gucci.jpg', cols: 4, rows: 2 },
      ysl: { label: 'Saint Laurent', src: '/imgs/ysl.jpg', cols: 4, rows: 1 },
      prada: { label: 'Prada', src: '/imgs/prada.jpg', cols: 4, rows: 2 }
    },
    tabs: [
      { key: 'all', label: 'All' },
      { key: 'lv', label: 'Louis Vuitton' },
      { key: 'mcm', label: 'MCM' },
      { key: 'chanel', label: 'Chanel' },
      { key: 'gucci', label: 'Gucci' },
      { key: 'ysl', label: 'Saint Laurent' },
      { key: 'prada', label: 'Prada' }
    ],
    // [sku, brandKey, model, grade, spriteIndex]
    items: [
      ["TK-002","chanel","Petite Shopping Tote (PST)","S",0],
      ["TK-003","chanel","Vintage Single Flap Bag","S",1],
      ["TK-004","chanel","Timeless CC Caviar Tote","S",2],
      ["TK-005","chanel","Chain Phone Pouch (20K)","S",3],
      ["TK-006","chanel","Timeless CC Hobo Shoulder Bag","S",4],
      ["TK-007","chanel","Paris Biarritz Tote","S",5],
      ["TK-008","chanel","Timeless CC Wallet on Chain (WOC)","S",6],
      ["TK-009","chanel","Classic Flap Long Wallet (Silver)","S",7],
      ["TK-010","chanel","Classic Flap Long Wallet (Gold)","S",8],
      ["TK-011","chanel","Large Caviar Chain Tote (GST Style)","S",9],
      ["TK-012","lv","Monogram Pleated Saddle Crossbody","S",0],
      ["TK-013","lv","Monogram Double Zip Hobo Shoulder Bag","A",1],
      ["TK-014","lv","Damier Ebene Bowling Tote (Duomo Style)","S",2],
      ["TK-015","lv","Boite Chapeau Souple (Style)","A",3],
      ["TK-016","lv","Pochette Felicie (M61276)","S",4],
      ["TK-017","lv","Monogram Double Pocket Shoulder Bag (Hudson Style)","A",5],
      ["TK-018","lv","Monogram Empreinte Tote Crossbody (Lumineuse Style)","S",6],
      ["TK-019","lv","Micro Metis Monogram","S",7],
      ["TK-020","lv","Damier Ebene Pleated Shoulder Bag (Sistina Style)","S",8],
      ["TK-021","lv","Damier Ebene Bond Street (Style)","S",9],
      ["TK-022","lv","Monogram Camera Crossbody (Cite Style)","A",10],
      ["TK-023","lv","Damier Ebene Favorite (Style)","S",11],
      ["TK-024","lv","Monogram Empreinte Speedy Bandouliere (Style)","S",12],
      ["TK-025","lv","Damier Ebene Alma BB (Style)","S",13],
      ["TK-026","lv","Monogram Chain Shoulder Bag Red Gusset (Surene BB Style)","S",14],
      ["TK-027","lv","Speedy Bandouliere 30 Damier Ebene (N41366)","A",15],
      ["TK-028","lv","Monogram & Black Two-Tone Mini Tote","S",16],
      ["TK-029","lv","Nano Noe Monogram (M41346)","S",17],
      ["TK-030","lv","Odeon GM Monogram (M56388)","S",18],
      ["TK-031","lv","Monogram Pallas Burgundy (Style)","S",19],
      ["TK-032","lv","Monogram Artsy (Style)","S",20],
      ["TK-033","lv","Easy Pouch On Strap (M80349)","S",21],
      ["TK-034","lv","Damier Ebene Neverfull (Style)","S",22],
      ["TK-035","lv","Damier Ebene Thames (Style)","S",23],
      ["TK-036","lv","Monogram Loop (Style)","S",24],
      ["TK-037","lv","Monogram Denim Flap Shoulder Bag","S",25],
      ["TK-038","lv","Monogram Chain Shoulder Bag Light Pink Gusset (Surene BB Style)","S",26],
      ["TK-039","lv","Monogram Round Flap Chain Shoulder Bag","S",27],
      ["TK-040","lv","Monogram Noe / Petit Noe (Style)","S",28],
      ["TK-041","lv","Monogram Boston Bag (Keepall / Carryall Style)","S",29],
      ["TK-042","lv","Monogram S-Lock Cylindrical Bucket Bag","S",30],
      ["TK-043","lv","Monogram Batignolles (Style)","S",31],
      ["TK-044","lv","Monogram & Magenta Flap Top Handle (M44454)","S",32],
      ["TK-045","lv","Monogram Eva Clutch (Style)","S",33],
      ["TK-046","lv","Monogram Pochette Metis (Style)","S",34],
      ["TK-047","lv","Monogram & Beige Leather Padlock Satchel","S",35],
      ["TK-048","lv","Monogram Alma BB (Style)","S",36],
      ["TK-049","lv","Monogram Galliera (Style)","S",37],
      ["TK-050","lv","Monogram Turenne (Style)","S",38],
      ["TK-051","lv","Monogram Saintonge Black (Style)","B",39],
      ["TK-052","lv","Monogram Montaigne (Style)","S",40],
      ["TK-053","lv","Damier Ebene & Black Leather S-Lock Chain Bag","S",41],
      ["TK-054","lv","Monogram Curved Trim Turnlock Hobo Shoulder Bag","S",42],
      ["TK-055","lv","Damier Ebene Croisette (Style)","S",43],
      ["TK-056","lv","Damier Ebene LV Print Flap 2WAY Bag","S",44],
      ["TK-057","lv","Delightful MM Monogram (M50156)","S",45],
      ["TK-058","lv","Monogram Multicolore Black Tote (Ursula Style)","S",46],
      ["TK-059","lv","Metis Hobo Monogram (M40781)","S",47],
      ["TK-060","lv","Verona PM Damier Ebene (N41117)","S",48],
      ["TK-061","lv","Monogram Multicolore Black Boston Bag (Studded Pocket)","S",49],
      ["TK-062","lv","Damier Ebene Trevi (Style)","S",50],
      ["TK-063","lv","Monogram Cite MM (Style)","A",51],
      ["TK-064","lv","Monogram Speedy 25 (Style)","S",52],
      ["TK-065","lv","Monogram Multicolore Black Buckle Pocket Boston Bag","S",53],
      ["TK-066","lv","Monogram Multicolore White Boston Bag (Studded Pocket)","S",54],
      ["TK-067","lv","Monogram Multicolore White Buckle Pocket Boston Bag","S",55],
      ["TK-068","lv","Monogram Multicolore White Marilyn (Style)","S",56],
      ["TK-069","ysl","Envelope Chain Wallet Black Gold Hardware (Style)","S",0],
      ["TK-070","ysl","Matelasse Chevron Chain Shoulder Bag Silver Hardware (Style)","S",1],
      ["TK-071","ysl","Envelope Chain Wallet Black Silver Hardware (Style)","S",2],
      ["TK-072","ysl","Monogram College Medium Black (487213 BRM04 1000)","S",3],
      ["TK-073","gucci","GG Marmont Shoulder Bag Navy Ivory Piping (Style)","S",0],
      ["TK-074","gucci","GG Marmont Matelasse Shoulder Bag Taupe (Style)","S",1],
      ["TK-075","gucci","Horsebit 1955 Top Handle Bag GG Supreme (Style)","S",2],
      ["TK-076","gucci","GG Marmont Matelasse Shoulder Bag All Black (Style)","S",3],
      ["TK-077","gucci","Neo Vintage GG Supreme Belt Bag (Style)","S",4],
      ["TK-078","gucci","Horsebit 1955 Small Crossbody Camera Bag (Style)","S",5],
      ["TK-079","gucci","GG Marmont Matelasse Shoulder Bag Black Gold Hardware (Style)","S",6],
      ["TK-080","mcm","Black Quilted M-Stitch Clutch","A",1],
      ["TK-081","mcm","Visetos Cognac Tote (Burgundy Stripe)","A",2],
      ["TK-082","mcm","White Visetos Boston Bag (I6305)","A",3],
      ["TK-083","mcm","Cognac Visetos Boston Bag","A",4],
      ["TK-084","mcm","Black Embossed Barrel Boston Bag","A",5],
      ["TK-085","mcm","Navy & Taupe Chain Shoulder Bag","A",6],
      ["TK-086","mcm","Black Saffiano Barrel Boston Bag","A",7],
      ["TK-087","mcm","Beige & Coral Chain Shoulder Bag","A",8],
      ["TK-088","mcm","Black Visetos Shoulder Drum Bag (S6432)","A",9],
      ["TK-089","mcm","White Visetos Stripe Boston Bag (Y1184)","A",10],
      ["TK-090","mcm","Sky Blue Pebbled Leather Bucket Bag","A",11],
      ["TK-091","mcm","Black Saffiano Small Shoulder Bag","A",12],
      ["TK-092","mcm","Cognac Visetos Shoulder Drum Bag (D2246)","A",13],
      ["TK-093","mcm","Black Quilted Shoulder Bag (Logo Studs)","A",14],
      ["TK-094","mcm","Beige Visetos Pleated 2WAY Shoulder Bag","A",15],
      ["TK-095","mcm","White Visetos Stripe Hobo Bag","A",16],
      ["TK-096","mcm","Cognac Visetos Drum Bag Studded Strap (Z3894)","A",17],
      ["TK-097","mcm","Cream Visetos Pleated Tote Shoulder Bag","A",18],
      ["TK-098","mcm","Beige Saffiano Mini Shoulder Bag","A",19],
      ["TK-099","mcm","White Visetos Buckle Big Hobo Bag","A",20],
      ["TK-100","mcm","Cognac Visetos Big Shopper Tote","A",21],
      ["TK-101","mcm","Cognac Visetos Tote Brown Bottom (66607)","A",22],
      ["TK-102","mcm","White Visetos Drawstring Shoulder Bag","A",23],
      ["TK-103","mcm","Cognac Visetos Pleated Boston Bag (H2791)","A",24],
      ["TK-104","mcm","Cognac Visetos Front Pocket Tote (H6285)","A",25],
      ["TK-105","mcm","Cognac Visetos Flap Pocket Boston Bag","A",26],
      ["TK-106","mcm","Beige Jacquard Buckle Flap Shoulder Bag","A",27],
      ["TK-107","mcm","Cognac Visetos Pleated Boston Dark Handle","A",28],
      ["TK-108","mcm","Cognac Visetos Black Handle Tote (A0242)","A",29],
      ["TK-109","mcm","Cognac Visetos Mini Pleated Hobo (K7693)","A",30],
      ["TK-110","mcm","Cognac Visetos Chain Baguette (Lime Stripe)","A",31],
      ["TK-111","mcm","Cognac Visetos Lock Hobo Bag (03349)","A",32],
      ["TK-112","prada","Re-Edition 2005 Re-Nylon (1NE204, Nero)","S",0],
      ["TK-113","prada","Diagramme Quilted Leather Flap Shoulder Bag","S",1],
      ["TK-114","prada","Diagramme Quilted Leather Camera Bag","S",2],
      ["TK-115","prada","Re-Nylon & Saffiano Phone Pouch Crossbody (Black)","S",3],
      ["TK-116","prada","Re-Nylon & Saffiano Phone Pouch Crossbody (Navy, 2ZH108)","S",4],
      ["TK-117","prada","Logo Jacquard Drawstring Bucket Bag (1BH038)","S",5],
      ["TK-118","prada","Embossed Leather Drawstring Bucket Bag","S",6]
    ]
  };

  var IG_URL = 'https://www.instagram.com/tkbrandnamepromotionalaccount/';
  var CATALOG_CODE = 'TK0817';
  var STORE_KEY = 'tk_catalog_unlocked';

  var I18N = {
  "en": {
    "lock.errEmpty": "Please enter your buyer access code.",
    "lock.errWrong": "That code doesn't match. Please check the code in your WhatsApp or Instagram DM from TKBRANDNAME, or request access below.",
    "cat.live": "Unlocked · Live stock",
    "cat.heading": "Wholesale stock catalog",
    "cat.lockBtn": "Lock catalog",
    "cat.note": "Current stock across six brands, updated regularly. Filter by brand, then tap <strong>Inquire</strong> on any piece to message us on Instagram DM and quote its SKU.",
    "cat.legend": "<b>Grade S</b> — Like New · <b>Grade A</b> — Good Condition · <b>Grade B</b> — Used (Signs of Wear)",
    "cat.tabsAria": "Filter catalog by brand",
    "cat.gridAria": "Stock items",
    "cat.foot": "Condition notes, extra photos and wholesale terms are sent on request via WhatsApp or Instagram DM <a href=\"https://www.instagram.com/tkbrandnamepromotionalaccount/\" target=\"_blank\" rel=\"noopener\">@tkbrandnamepromotionalaccount</a>.",
    "cat.tab.all": "All",
    "cat.showingAll": "Showing all {n} items",
    "cat.showingBrand": "Showing {n} {label} items",
    "cat.inquire": "Inquire",
    "cat.inquireAria": "Inquire about {sku} via Instagram DM",
    "grade.label": "Grade",
    "grade.S": "Like New",
    "grade.A": "Good Condition",
    "grade.B": "Used (Signs of Wear)",
    "grade.tbc": "Grade on request",
    "grade.tbcTitle": "Condition grade confirmed after 1:1 inspection in Seoul",
    "inq.title": "Item inquiry",
    "inq.close": "Close inquiry",
    "inq.msgAria": "Inquiry message to copy",
    "inq.hint": "Copy the message below, then tap Open Instagram DM and paste it.",
    "inq.copy": "Copy message",
    "inq.dm": "Open Instagram DM →",
    "inq.copied": "Copied! Now tap Open Instagram DM and paste it.",
    "inq.manual": "Selected — tap Copy on your keyboard, then Open Instagram DM."
  },
  "ko": {
    "lock.errEmpty": "바이어 액세스 코드를 입력해 주세요.",
    "lock.errWrong": "코드가 일치하지 않습니다. TKBRANDNAME WhatsApp 또는 인스타그램 DM에서 받은 코드를 확인하시거나 아래에서 액세스를 요청하세요.",
    "cat.live": "잠금 해제 · 실시간 재고",
    "cat.heading": "도매 재고 카탈로그",
    "cat.lockBtn": "카탈로그 잠금",
    "cat.note": "6개 브랜드 재고를 정기적으로 업데이트합니다. 브랜드로 필터링한 뒤 원하는 상품의 <strong>문의</strong>를 눌러 WhatsApp 또는 인스타그램 DM으로 SKU를 보내 주세요.",
    "cat.legend": "<b>S등급</b> — 새것 같은 상태 · <b>A등급</b> — 양호한 상태 · <b>B등급</b> — 사용감 있음",
    "cat.tabsAria": "브랜드별 카탈로그 필터",
    "cat.gridAria": "재고 상품",
    "cat.foot": "상태 메모, 추가 사진, 도매 조건은 WhatsApp 또는 인스타그램 DM <a href=\"https://www.instagram.com/tkbrandnamepromotionalaccount/\" target=\"_blank\" rel=\"noopener\">@tkbrandnamepromotionalaccount</a>으로 요청하시면 안내해 드립니다.",
    "cat.tab.all": "전체",
    "cat.showingAll": "전체 {n}점 표시 중",
    "cat.showingBrand": "{label} {n}점 표시 중",
    "cat.inquire": "문의",
    "cat.inquireAria": "{sku} 인스타그램 DM 문의",
    "grade.label": "등급",
    "grade.S": "새것 같은 상태",
    "grade.A": "양호한 상태",
    "grade.B": "사용감 있음",
    "inq.title": "상품 문의",
    "inq.close": "문의 창 닫기",
    "inq.msgAria": "복사할 문의 메시지",
    "inq.hint": "아래 메시지를 복사한 뒤 '인스타그램 DM 열기'를 눌러 붙여넣으세요.",
    "inq.copy": "메시지 복사",
    "inq.dm": "인스타그램 DM 열기 →",
    "inq.copied": "복사되었습니다! 이제 '인스타그램 DM 열기'를 눌러 붙여넣으세요.",
    "inq.manual": "선택되었습니다 — 키보드의 복사를 누른 뒤 '인스타그램 DM 열기'를 눌러 주세요."
  },
  "ja": {
    "lock.errEmpty": "バイヤーアクセスコードを入力してください。",
    "lock.errWrong": "コードが一致しません。TKBRANDNAMEのWhatsAppまたはInstagram DMで受け取ったコードをご確認いただくか、下からアクセスを請求してください。",
    "cat.live": "ロック解除 · 最新在庫",
    "cat.heading": "卸売在庫カタログ",
    "cat.lockBtn": "カタログをロック",
    "cat.note": "6ブランドの在庫を随時更新しています。ブランドで絞り込み、商品の<strong>お問い合わせ</strong>をタップしてInstagram DMでSKUをお知らせください。",
    "cat.legend": "<b>グレードS</b> — 新品同様 · <b>グレードA</b> — 良好な状態 · <b>グレードB</b> — 使用感あり",
    "cat.tabsAria": "ブランドでカタログを絞り込む",
    "cat.gridAria": "在庫商品",
    "cat.foot": "状態の詳細、追加写真、卸売条件はWhatsAppまたはInstagram DM <a href=\"https://www.instagram.com/tkbrandnamepromotionalaccount/\" target=\"_blank\" rel=\"noopener\">@tkbrandnamepromotionalaccount</a> までご請求ください。",
    "cat.tab.all": "すべて",
    "cat.showingAll": "全{n}点を表示中",
    "cat.showingBrand": "{label} {n}点を表示中",
    "cat.inquire": "お問い合わせ",
    "cat.inquireAria": "{sku}についてInstagram DMでお問い合わせ",
    "grade.label": "グレード",
    "grade.S": "新品同様",
    "grade.A": "良好な状態",
    "grade.B": "使用感あり",
    "inq.title": "商品のお問い合わせ",
    "inq.close": "お問い合わせを閉じる",
    "inq.msgAria": "コピーするお問い合わせメッセージ",
    "inq.hint": "下のメッセージをコピーしてから「Instagram DMを開く」をタップし、貼り付けてください。",
    "inq.copy": "メッセージをコピー",
    "inq.dm": "Instagram DMを開く →",
    "inq.copied": "コピーしました！「Instagram DMを開く」をタップして貼り付けてください。",
    "inq.manual": "選択しました — キーボードのコピーを押してから「Instagram DMを開く」をタップしてください。"
  },
  "de": {
    "lock.errEmpty": "Bitte geben Sie Ihren Einkäufer-Zugangscode ein.",
    "lock.errWrong": "Der Code stimmt nicht. Bitte prüfen Sie den Code in Ihrer WhatsApp- oder Instagram-DM von TKBRANDNAME oder fragen Sie unten Zugang an.",
    "cat.live": "Entsperrt · Aktueller Bestand",
    "cat.heading": "Großhandels-Lagerkatalog",
    "cat.lockBtn": "Katalog sperren",
    "cat.note": "Aktueller Lagerbestand in sechs Marken, laufend aktualisiert. Nach Marke filtern, dann bei einem Stück auf <strong>Anfragen</strong> tippen, um uns per Instagram DM zu schreiben und die SKU anzugeben.",
    "cat.legend": "<b>Zustand S</b> — Wie neu · <b>Zustand A</b> — Guter Zustand · <b>Zustand B</b> — Gebraucht (Gebrauchsspuren)",
    "cat.tabsAria": "Katalog nach Marke filtern",
    "cat.gridAria": "Lagerartikel",
    "cat.foot": "Zustandsberichte, zusätzliche Fotos und Großhandelsbedingungen senden wir auf Anfrage per WhatsApp oder Instagram DM <a href=\"https://www.instagram.com/tkbrandnamepromotionalaccount/\" target=\"_blank\" rel=\"noopener\">@tkbrandnamepromotionalaccount</a>.",
    "cat.tab.all": "Alle",
    "cat.showingAll": "Alle {n} Artikel werden angezeigt",
    "cat.showingBrand": "{n} {label}-Artikel werden angezeigt",
    "cat.inquire": "Anfragen",
    "cat.inquireAria": "Anfrage zu {sku} per Instagram DM",
    "grade.label": "Zustand",
    "grade.S": "Wie neu",
    "grade.A": "Guter Zustand",
    "grade.B": "Gebraucht (Gebrauchsspuren)",
    "inq.title": "Artikelanfrage",
    "inq.close": "Anfrage schließen",
    "inq.msgAria": "Zu kopierende Anfragenachricht",
    "inq.hint": "Kopieren Sie die Nachricht unten und tippen Sie dann auf Instagram DM öffnen, um sie einzufügen.",
    "inq.copy": "Nachricht kopieren",
    "inq.dm": "Instagram DM öffnen →",
    "inq.copied": "Kopiert! Tippen Sie jetzt auf Instagram DM öffnen und fügen Sie die Nachricht ein.",
    "inq.manual": "Ausgewählt — tippen Sie auf Kopieren in Ihrer Tastatur und dann auf Instagram DM öffnen."
  },
  "fr": {
    "lock.errEmpty": "Veuillez saisir votre code d'accès acheteur.",
    "lock.errWrong": "Ce code ne correspond pas. Vérifiez le code reçu dans votre WhatsApp ou Instagram DM de TKBRANDNAME ou demandez l'accès ci-dessous.",
    "cat.live": "Déverrouillé · Stock en direct",
    "cat.heading": "Catalogue de stock de gros",
    "cat.lockBtn": "Verrouiller le catalogue",
    "cat.note": "Stock actuel sur six marques, mis à jour régulièrement. Filtrez par marque, puis touchez <strong>Demander</strong> sur une pièce pour nous écrire en Instagram DM et citer son SKU.",
    "cat.legend": "<b>État S</b> — Comme neuf · <b>État A</b> — Bon état · <b>État B</b> — Occasion (traces d'usure)",
    "cat.tabsAria": "Filtrer le catalogue par marque",
    "cat.gridAria": "Articles en stock",
    "cat.foot": "Notes d'état, photos supplémentaires et conditions de gros envoyées sur demande via WhatsApp ou Instagram DM <a href=\"https://www.instagram.com/tkbrandnamepromotionalaccount/\" target=\"_blank\" rel=\"noopener\">@tkbrandnamepromotionalaccount</a>.",
    "cat.tab.all": "Tous",
    "cat.showingAll": "Affichage des {n} articles",
    "cat.showingBrand": "Affichage des {n} articles {label}",
    "cat.inquire": "Demander",
    "cat.inquireAria": "Demander des informations sur {sku} par Instagram DM",
    "grade.label": "État",
    "grade.S": "Comme neuf",
    "grade.A": "Bon état",
    "grade.B": "Occasion (traces d'usure)",
    "inq.title": "Demande sur l'article",
    "inq.close": "Fermer la demande",
    "inq.msgAria": "Message de demande à copier",
    "inq.hint": "Copiez le message ci-dessous, puis touchez Ouvrir Instagram DM et collez-le.",
    "inq.copy": "Copier le message",
    "inq.dm": "Ouvrir Instagram DM →",
    "inq.copied": "Copié ! Touchez maintenant Ouvrir Instagram DM et collez-le.",
    "inq.manual": "Sélectionné — touchez Copier sur votre clavier, puis Ouvrir Instagram DM."
  },
  "it": {
    "lock.errEmpty": "Inserisci il tuo codice di accesso acquirente.",
    "lock.errWrong": "Il codice non corrisponde. Controlla il codice ricevuto via WhatsApp o Instagram DM da TKBRANDNAME oppure richiedi l'accesso qui sotto.",
    "cat.live": "Sbloccato · Stock aggiornato",
    "cat.heading": "Catalogo stock all'ingrosso",
    "cat.lockBtn": "Blocca catalogo",
    "cat.note": "Articoli attualmente disponibili in sei marchi, aggiornati regolarmente. Filtra per marchio, poi tocca <strong>Richiedi</strong> su un articolo per scriverci su Instagram DM indicando il suo SKU.",
    "cat.legend": "<b>Grado S</b> — Come nuovo · <b>Grado A</b> — Buone condizioni · <b>Grado B</b> — Usato (segni di usura)",
    "cat.tabsAria": "Filtra il catalogo per marchio",
    "cat.gridAria": "Articoli in stock",
    "cat.foot": "Note sulle condizioni, foto extra e condizioni di ingrosso si inviano su richiesta via WhatsApp o Instagram DM <a href=\"https://www.instagram.com/tkbrandnamepromotionalaccount/\" target=\"_blank\" rel=\"noopener\">@tkbrandnamepromotionalaccount</a>.",
    "cat.tab.all": "Tutti",
    "cat.showingAll": "Visualizzati tutti i {n} articoli",
    "cat.showingBrand": "Visualizzati {n} articoli {label}",
    "cat.inquire": "Richiedi",
    "cat.inquireAria": "Richiedi informazioni su {sku} via Instagram DM",
    "grade.label": "Grado",
    "grade.S": "Come nuovo",
    "grade.A": "Buone condizioni",
    "grade.B": "Usato (segni di usura)",
    "inq.title": "Richiesta articolo",
    "inq.close": "Chiudi richiesta",
    "inq.msgAria": "Messaggio di richiesta da copiare",
    "inq.hint": "Copia il messaggio qui sotto, poi tocca Apri Instagram DM e incollalo.",
    "inq.copy": "Copia messaggio",
    "inq.dm": "Apri Instagram DM →",
    "inq.copied": "Copiato! Ora tocca Apri Instagram DM e incollalo.",
    "inq.manual": "Selezionato — tocca Copia sulla tastiera, poi Apri Instagram DM."
  },
  "ar": {
    "lock.errEmpty": "يرجى إدخال رمز دخول التاجر.",
    "lock.errWrong": "الرمز غير مطابق. تحقق من الرمز في رسالة واتساب أو إنستغرام من TKBRANDNAME، أو اطلب الوصول أدناه.",
    "cat.live": "تم الفتح · مخزون محدّث",
    "cat.heading": "كتالوج مخزون الجملة",
    "cat.lockBtn": "قفل الكتالوج",
    "cat.note": "مخزون محدَّث بانتظام ضمن ست ماركات. صفِّ حسب الماركة، ثم اضغط <strong>استفسار</strong> على أي قطعة لمراسلتنا عبر رسالة إنستغرام واذكر رقم SKU.",
    "cat.legend": "<b>الدرجة S</b> — كالجديد · <b>الدرجة A</b> — حالة جيدة · <b>الدرجة B</b> — مستعمل (آثار استخدام)",
    "cat.tabsAria": "تصفية الكتالوج حسب الماركة",
    "cat.gridAria": "قطع المخزون",
    "cat.foot": "تُرسَل ملاحظات الحالة والصور الإضافية وشروط الجملة عند الطلب عبر واتساب أو رسالة إنستغرام <a href=\"https://www.instagram.com/tkbrandnamepromotionalaccount/\" target=\"_blank\" rel=\"noopener\">@tkbrandnamepromotionalaccount</a>.",
    "cat.tab.all": "الكل",
    "cat.showingAll": "عرض جميع القطع ({n})",
    "cat.showingBrand": "عرض {n} قطعة من {label}",
    "cat.inquire": "استفسار",
    "cat.inquireAria": "استفسر عن {sku} عبر رسالة إنستغرام",
    "grade.label": "الدرجة",
    "grade.S": "كالجديد",
    "grade.A": "حالة جيدة",
    "grade.B": "مستعمل (آثار استخدام)",
    "inq.title": "استفسار عن القطعة",
    "inq.close": "إغلاق الاستفسار",
    "inq.msgAria": "رسالة الاستفسار للنسخ",
    "inq.hint": "انسخ الرسالة أدناه، ثم اضغط فتح رسالة إنستغرام والصقها.",
    "inq.copy": "نسخ الرسالة",
    "inq.dm": "فتح رسالة إنستغرام ←",
    "inq.copied": "تم النسخ! الآن اضغط فتح رسالة إنستغرام والصقها.",
    "inq.manual": "تم التحديد — اضغط نسخ على لوحة المفاتيح ثم فتح رسالة إنستغرام."
  },
  "zh": {
    "lock.errEmpty": "请输入您的买家访问码。",
    "lock.errWrong": "访问码不正确。请核对 TKBRANDNAME 通过 WhatsApp 或 Instagram DM 发送的访问码，或在下方申请访问权限。",
    "cat.live": "已解锁 · 实时库存",
    "cat.heading": "批发库存目录",
    "cat.lockBtn": "锁定目录",
    "cat.note": "六个品牌库存定期更新。按品牌筛选，然后点击任意商品的<strong>咨询</strong>，通过 Instagram DM 联系我们并提供 SKU。",
    "cat.legend": "<b>S 级</b> — 近全新 · <b>A 级</b> — 成色良好 · <b>B 级</b> — 二手（有使用痕迹）",
    "cat.tabsAria": "按品牌筛选目录",
    "cat.gridAria": "库存商品",
    "cat.foot": "成色说明、更多照片和批发条款可应要求通过 WhatsApp 或 Instagram DM <a href=\"https://www.instagram.com/tkbrandnamepromotionalaccount/\" target=\"_blank\" rel=\"noopener\">@tkbrandnamepromotionalaccount</a> 发送。",
    "cat.tab.all": "全部",
    "cat.showingAll": "显示全部 {n} 件",
    "cat.showingBrand": "显示 {label} {n} 件",
    "cat.inquire": "咨询",
    "cat.inquireAria": "通过 Instagram DM 咨询 {sku}",
    "grade.label": "等级",
    "grade.S": "近全新",
    "grade.A": "成色良好",
    "grade.B": "二手（有使用痕迹）",
    "inq.title": "商品咨询",
    "inq.close": "关闭咨询窗口",
    "inq.msgAria": "待复制的咨询消息",
    "inq.hint": "复制下方消息，然后点击“打开 Instagram DM”并粘贴。",
    "inq.copy": "复制消息",
    "inq.dm": "打开 Instagram DM →",
    "inq.copied": "已复制！现在点击“打开 Instagram DM”并粘贴。",
    "inq.manual": "已选中——请按键盘上的复制，然后点击“打开 Instagram DM”。"
  },
  "vi": {
    "lock.errEmpty": "Vui lòng nhập mã truy cập người mua.",
    "lock.errWrong": "Mã không khớp. Vui lòng kiểm tra mã trong WhatsApp hoặc Instagram DM từ TKBRANDNAME, hoặc yêu cầu quyền truy cập bên dưới.",
    "cat.live": "Đã mở khóa · Tồn kho mới nhất",
    "cat.heading": "Danh mục tồn kho bán sỉ",
    "cat.lockBtn": "Khóa danh mục",
    "cat.note": "Danh mục tồn kho được cập nhật thường xuyên với sáu thương hiệu. Lọc theo thương hiệu, rồi nhấn <strong>Hỏi hàng</strong> trên sản phẩm bất kỳ để nhắn tin qua Instagram DM và ghi mã SKU.",
    "cat.legend": "<b>Hạng S</b> — Như mới · <b>Hạng A</b> — Tình trạng tốt · <b>Hạng B</b> — Đã qua sử dụng (có dấu vết)",
    "cat.tabsAria": "Lọc danh mục theo thương hiệu",
    "cat.gridAria": "Sản phẩm tồn kho",
    "cat.foot": "Ghi chú tình trạng, ảnh bổ sung và điều kiện bán sỉ được gửi theo yêu cầu qua WhatsApp hoặc Instagram DM <a href=\"https://www.instagram.com/tkbrandnamepromotionalaccount/\" target=\"_blank\" rel=\"noopener\">@tkbrandnamepromotionalaccount</a>.",
    "cat.tab.all": "Tất cả",
    "cat.showingAll": "Đang hiển thị tất cả {n} sản phẩm",
    "cat.showingBrand": "Đang hiển thị {n} sản phẩm {label}",
    "cat.inquire": "Hỏi hàng",
    "cat.inquireAria": "Hỏi về {sku} qua Instagram DM",
    "grade.label": "Hạng",
    "grade.S": "Như mới",
    "grade.A": "Tình trạng tốt",
    "grade.B": "Đã qua sử dụng (có dấu vết)",
    "inq.title": "Hỏi sản phẩm",
    "inq.close": "Đóng yêu cầu",
    "inq.msgAria": "Tin nhắn yêu cầu để sao chép",
    "inq.hint": "Sao chép tin nhắn bên dưới, rồi nhấn Mở Instagram DM và dán.",
    "inq.copy": "Sao chép tin nhắn",
    "inq.dm": "Mở Instagram DM →",
    "inq.copied": "Đã sao chép! Giờ hãy nhấn Mở Instagram DM và dán.",
    "inq.manual": "Đã chọn — nhấn Sao chép trên bàn phím, rồi Mở Instagram DM."
  },
  "th": {
    "lock.errEmpty": "กรุณากรอกรหัสเข้าถึงผู้ซื้อ",
    "lock.errWrong": "รหัสไม่ตรงกัน โปรดตรวจสอบรหัสใน WhatsApp หรือ Instagram DM จาก TKBRANDNAME หรือขอสิทธิ์เข้าถึงด้านล่าง",
    "cat.live": "ปลดล็อกแล้ว · สินค้าล่าสุด",
    "cat.heading": "แคตตาล็อกสินค้าขายส่ง",
    "cat.lockBtn": "ล็อกแคตตาล็อก",
    "cat.note": "มีสินค้าใน 6 แบรนด์ อัปเดตสต็อกสม่ำเสมอ กรองตามแบรนด์ แล้วแตะ <strong>สอบถาม</strong> ที่สินค้าใดก็ได้เพื่อส่งข้อความหาเราทาง Instagram DM และแจ้ง SKU",
    "cat.legend": "<b>เกรด S</b> — เหมือนใหม่ · <b>เกรด A</b> — สภาพดี · <b>เกรด B</b> — ใช้แล้ว (มีรอยใช้งาน)",
    "cat.tabsAria": "กรองแคตตาล็อกตามแบรนด์",
    "cat.gridAria": "สินค้าในสต็อก",
    "cat.foot": "รายละเอียดสภาพ รูปเพิ่มเติม และเงื่อนไขขายส่ง ส่งให้ตามคำขอทาง WhatsApp หรือ Instagram DM <a href=\"https://www.instagram.com/tkbrandnamepromotionalaccount/\" target=\"_blank\" rel=\"noopener\">@tkbrandnamepromotionalaccount</a>",
    "cat.tab.all": "ทั้งหมด",
    "cat.showingAll": "แสดงทั้งหมด {n} รายการ",
    "cat.showingBrand": "แสดง {label} {n} รายการ",
    "cat.inquire": "สอบถาม",
    "cat.inquireAria": "สอบถาม {sku} ทาง Instagram DM",
    "grade.label": "เกรด",
    "grade.S": "เหมือนใหม่",
    "grade.A": "สภาพดี",
    "grade.B": "ใช้แล้ว (มีรอยใช้งาน)",
    "inq.title": "สอบถามสินค้า",
    "inq.close": "ปิดหน้าต่างสอบถาม",
    "inq.msgAria": "ข้อความสอบถามที่จะคัดลอก",
    "inq.hint": "คัดลอกข้อความด้านล่าง แล้วแตะ เปิด Instagram DM และวางข้อความ",
    "inq.copy": "คัดลอกข้อความ",
    "inq.dm": "เปิด Instagram DM →",
    "inq.copied": "คัดลอกแล้ว! ตอนนี้แตะ เปิด Instagram DM แล้ววางข้อความ",
    "inq.manual": "เลือกแล้ว — แตะ คัดลอก บนแป้นพิมพ์ แล้วแตะ เปิด Instagram DM"
  }
};

  function resolveLang() {
    var l = (document.documentElement.getAttribute('lang') || 'en').toLowerCase();
    if (l.indexOf('zh') === 0) return 'zh';
    if (l.indexOf('ko') === 0) return 'ko';
    if (l.indexOf('ja') === 0) return 'ja';
    if (l.indexOf('de') === 0) return 'de';
    if (l.indexOf('fr') === 0) return 'fr';
    if (l.indexOf('it') === 0) return 'it';
    if (l.indexOf('ar') === 0) return 'ar';
    if (l.indexOf('vi') === 0) return 'vi';
    if (l.indexOf('th') === 0) return 'th';
    return 'en';
  }
  var LANG = resolveLang();
  var L = I18N[LANG] || I18N.en;
  var RTL = (document.documentElement.getAttribute('dir') || '').toLowerCase() === 'rtl';

  function t(k, vars) {
    var s = L[k];
    if (s == null) s = I18N.en[k];
    if (s == null) s = k;
    if (vars) for (var v in vars) s = s.split('{' + v + '}').join(String(vars[v]));
    return s;
  }
  function gradeTitle(g) { return t('grade.' + g); }

  var root = document.getElementById('catalog');
  var lock = document.getElementById('catalog-lock');
  var unlocked = document.getElementById('catalog-unlocked');
  var form = document.getElementById('catalog-form');
  var input = document.getElementById('catalog-code');
  var error = document.getElementById('catalog-error');
  var lockBtn = document.getElementById('catalog-lock-btn');
  var unlockedTitle = document.getElementById('catalog-unlocked-title');
  var tabsEl = document.getElementById('cat-tabs');
  var grid = document.getElementById('cat-grid');
  var statusEl = document.getElementById('cat-status');
  if (!root || !lock || !unlocked || !form || !input || !error || !tabsEl || !grid) return;

  /* ---------- Static localized labels inside the unlocked skeleton / sheet ---------- */
  function setText(id, txt) { var el = document.getElementById(id); if (el) el.textContent = txt; }
  function setHTML(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }

  setText('catalog-live', t('cat.live'));
  setText('catalog-unlocked-title', t('cat.heading'));
  if (lockBtn) lockBtn.textContent = t('cat.lockBtn');
  setHTML('catalog-note', t('cat.note'));
  setHTML('catalog-legend', t('cat.legend'));
  setHTML('catalog-foot', t('cat.foot'));
  tabsEl.setAttribute('aria-label', t('cat.tabsAria'));
  grid.setAttribute('aria-label', t('cat.gridAria'));

  var inqModal = document.getElementById('inq-modal');
  var inqSku = document.getElementById('inq-sku');
  var inqTitle = document.getElementById('inq-title');
  var inqMeta = document.getElementById('inq-meta');
  var inqMsg = document.getElementById('inq-msg');
  var inqHint = document.getElementById('inq-hint');
  var inqCopy = document.getElementById('inq-copy');
  var inqClose = document.getElementById('inq-close');
  var inqDm = document.getElementById('inq-dm-link');
  if (inqClose) inqClose.setAttribute('aria-label', t('inq.close'));
  if (inqMsg) inqMsg.setAttribute('aria-label', t('inq.msgAria'));
  if (inqHint) inqHint.textContent = t('inq.hint');
  if (inqCopy) inqCopy.textContent = t('inq.copy');
  if (inqDm) { inqDm.textContent = t('inq.dm'); inqDm.setAttribute('href', IG_URL); }

  /* ---------- Inquire sheet ---------- */
  function openInquiry(sku, brandLabel, model, grade) {
    if (!inqModal) return;
    inqSku.textContent = sku;
    inqTitle.textContent = model;
    if (grade) {
      inqMeta.textContent = brandLabel + ' · ' + t('grade.label') + ' ' + grade + ' (' + gradeTitle(grade) + ')';
      inqMsg.value = "Hi, I'm interested in " + sku + " (" + brandLabel + " " + model + ", Grade " + grade + "). Could you share wholesale terms and extra photos?";
    } else {
      inqMeta.textContent = brandLabel + ' · ' + t('grade.tbc');
      inqMsg.value = "Hi, I'm interested in " + sku + " (" + brandLabel + " " + model + ", " + t('grade.tbc') + "). Could you share wholesale terms and extra photos?";
    }
    inqHint.textContent = t('inq.hint');
    inqModal.hidden = false;
    if (inqClose) inqClose.focus();
  }
  function closeInquiry() { if (inqModal) inqModal.hidden = true; }

  if (inqClose) inqClose.addEventListener('click', closeInquiry);
  if (inqModal) inqModal.addEventListener('click', function (e) { if (e.target === inqModal) closeInquiry(); });
  if (inqCopy) inqCopy.addEventListener('click', function () {
    if (!inqMsg) return;
    inqMsg.focus();
    inqMsg.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    if (inqHint) inqHint.textContent = ok ? t('inq.copied') : t('inq.manual');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && inqModal && !inqModal.hidden) closeInquiry();
  });

  /* ---------- Tabs + stock grid ---------- */
  var built = false;
  var active = 'all';
  var tabButtons = [];
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function countFor(key) {
    if (key === 'all') return CATALOG.items.length;
    var n = 0;
    for (var i = 0; i < CATALOG.items.length; i++) if (CATALOG.items[i][1] === key) n++;
    return n;
  }

  function buildTabs() {
    for (var i = 0; i < CATALOG.tabs.length; i++) {
      var tab = CATALOG.tabs[i];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cat-tab';
      b.id = 'cat-tab-' + tab.key;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', 'cat-grid');
      b.setAttribute('data-tab', tab.key);
      b.appendChild(document.createTextNode((tab.key === 'all' ? t('cat.tab.all') : tab.label) + ' '));
      var c = document.createElement('span');
      c.className = 'cat-count';
      c.textContent = String(countFor(tab.key));
      b.appendChild(c);
      b.addEventListener('click', function () { select(this.getAttribute('data-tab')); });
      b.addEventListener('keydown', onTabKey);
      tabsEl.appendChild(b);
      tabButtons.push(b);
    }
  }

  function onTabKey(e) {
    var k = e.key;
    if (k !== 'ArrowRight' && k !== 'ArrowLeft' && k !== 'Home' && k !== 'End') return;
    e.preventDefault();
    var idx = tabButtons.indexOf(this);
    var n = tabButtons.length;
    var next = k === 'ArrowRight' ? (RTL ? -1 : 1) : k === 'ArrowLeft' ? (RTL ? 1 : -1) : 0;
    if (k === 'Home') idx = 0;
    else if (k === 'End') idx = n - 1;
    else idx = (idx + next + n) % n;
    tabButtons[idx].focus();
    select(tabButtons[idx].getAttribute('data-tab'));
  }

  function makeCard(it) {
    var sku = it[0], brandKey = it[1], model = it[2], grade = it[3], sidx = it[4];
    var b = CATALOG.brands[brandKey];
    var card = document.createElement('article');
    card.className = 'stock-card';

    var photo = document.createElement('div');
    photo.className = 'stock-photo';
    var col = sidx % b.cols;
    var row = Math.floor(sidx / b.cols);
    var px = b.cols > 1 ? (col / (b.cols - 1)) * 100 : 0;
    var py = b.rows > 1 ? (row / (b.rows - 1)) * 100 : 0;
    photo.style.backgroundImage = 'url("' + b.src + '")';
    photo.style.backgroundPosition = px.toFixed(4) + '% ' + py.toFixed(4) + '%';
    photo.style.setProperty('--cols', String(b.cols));
    photo.style.setProperty('--rows', String(b.rows));
    photo.setAttribute('role', 'img');
    photo.setAttribute('aria-label', b.label + ' ' + model + ', ' + sku);
    card.appendChild(photo);

    var body = document.createElement('div');
    body.className = 'stock-body';

    var head = document.createElement('div');
    head.className = 'stock-head';
    var brand = document.createElement('span');
    brand.className = 'stock-brand';
    brand.textContent = b.label;
    var g = document.createElement('span');
    if (grade) {
      g.className = 'stock-grade g-' + grade.toLowerCase();
      g.textContent = t('grade.label') + ' ' + grade;
      g.title = gradeTitle(grade);
    } else {
      g.className = 'stock-grade g-q';
      g.textContent = t('grade.tbc');
      g.title = t('grade.tbcTitle');
    }
    head.appendChild(brand);
    head.appendChild(g);
    body.appendChild(head);

    var name = document.createElement('h4');
    name.className = 'stock-name';
    name.textContent = model;
    body.appendChild(name);

    var foot = document.createElement('div');
    foot.className = 'stock-foot';
    var skuEl = document.createElement('span');
    skuEl.className = 'stock-sku';
    skuEl.textContent = sku;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'stock-inquire';
    btn.setAttribute('aria-label', t('cat.inquireAria', { sku: sku }));
    btn.appendChild(document.createTextNode(t('cat.inquire')));
    var sv = document.createElementNS(SVG_NS, 'svg');
    sv.setAttribute('viewBox', '0 0 16 16');
    sv.setAttribute('aria-hidden', 'true');
    var path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', 'M2 8h11M9 3.5L13.5 8 9 12.5');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.7');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    sv.appendChild(path);
    btn.appendChild(sv);
    btn.addEventListener('click', function () { openInquiry(sku, b.label, model, grade); });
    foot.appendChild(skuEl);
    foot.appendChild(btn);
    body.appendChild(foot);

    card.appendChild(body);
    return card;
  }

  function select(key) {
    active = key;
    var label = t('cat.tab.all');
    for (var i = 0; i < tabButtons.length; i++) {
      var k = tabButtons[i].getAttribute('data-tab');
      var on = k === key;
      if (on) {
        for (var j = 0; j < CATALOG.tabs.length; j++) if (CATALOG.tabs[j].key === key) label = CATALOG.tabs[j].label;
      }
      tabButtons[i].setAttribute('aria-selected', on ? 'true' : 'false');
      tabButtons[i].tabIndex = on ? 0 : -1;
    }
    grid.setAttribute('aria-labelledby', 'cat-tab-' + key);
    var frag = document.createDocumentFragment();
    var n = 0;
    for (var q = 0; q < CATALOG.items.length; q++) {
      if (key === 'all' || CATALOG.items[q][1] === key) {
        frag.appendChild(makeCard(CATALOG.items[q]));
        n++;
      }
    }
    grid.textContent = '';
    grid.appendChild(frag);
    if (statusEl) {
      statusEl.textContent = key === 'all'
        ? t('cat.showingAll', { n: n })
        : t('cat.showingBrand', { n: n, label: label });
    }
  }

  function build() {
    if (built) return;
    built = true;
    buildTabs();
    select(active);
  }

  /* ---------- Buyer access-code gate ---------- */
  function showError(msg) {
    error.textContent = msg;
    error.hidden = false;
    input.setAttribute('aria-invalid', 'true');
    lock.classList.remove('shake');
    void lock.offsetWidth;
    lock.classList.add('shake');
  }
  function clearError() {
    error.hidden = true;
    error.textContent = '';
    input.removeAttribute('aria-invalid');
  }
  function showCatalog() {
    lock.hidden = true;
    unlocked.hidden = false;
    build();
  }
  function hideCatalog() {
    unlocked.hidden = true;
    lock.hidden = false;
  }

  // Unlock only for this session/tab (sessionStorage, not shared localStorage).
  try {
    if (sessionStorage.getItem(STORE_KEY) === '1') showCatalog();
  } catch (e) {}

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var value = (input.value || '').trim().toUpperCase();
    if (!value) {
      showError(t('lock.errEmpty'));
      input.focus();
      return;
    }
    if (value === CATALOG_CODE) {
      clearError();
      try { sessionStorage.setItem(STORE_KEY, '1'); } catch (err) {}
      showCatalog();
      if (unlockedTitle && unlockedTitle.focus) unlockedTitle.focus();
    } else {
      showError(t('lock.errWrong'));
      input.select();
    }
  });

  input.addEventListener('input', function () { if (!error.hidden) clearError(); });

  if (lockBtn) {
    lockBtn.addEventListener('click', function () {
      try { sessionStorage.removeItem(STORE_KEY); } catch (err) {}
      input.value = '';
      clearError();
      hideCatalog();
      input.focus();
    });
  }
})();

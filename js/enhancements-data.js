// Official 13-language Ex-Rank (Affinitive Eidolon) descriptions from Firefly SRTools
// and NovaFlare change summaries (official en/zh-CN/ja/ko from Nanoka + translated
// th/zh-TW/vi/id/es/fr/de/ru/pt). Used directly so all 13 languages work offline
// and on static hosts without /api/skill-texts.

export const EX_RANK_CATALOG = {
  "120401": {
    "id": 120401,
    "icon": "https://static.nanoka.cc/assets/hsr/skillicons/SkillIcon_1204_ExRank01.webp",
    "params": [
      [
        1,
        2.4,
        6,
        12,
        4,
        20
      ]
    ],
    "name": {
      "th": "One Quiet Cup of Thunder",
      "en": "One Quiet Cup of Thunder",
      "zh-CN": "万钧入盏，风静灯明",
      "zh-TW": "萬鈞入盞，風靜燈明",
      "ja": "万鈞を盃に、 風凪ぎて灯は澄む",
      "ko": "만 균의 잔, 고요한 등불",
      "vi": "Vạn Quân Nhập Trản, Phong Tĩnh Đăng Minh",
      "id": "One Quiet Cup of Thunder",
      "es": "Una tranquila copa de truenos",
      "fr": "Coupe d'un grondement silencieux",
      "de": "Donner in aller Ruhe",
      "ru": "Тяжесть в чаше - покой в огне",
      "pt": "Uma Xícara Silenciosa de Trovão"
    },
    "tag": {
      "th": "เสริมพลัง",
      "en": "Enhance",
      "zh-CN": "强化",
      "zh-TW": "強化",
      "ja": "強化",
      "ko": "강화",
      "vi": "Cường Hóa",
      "id": "Enhance",
      "es": "Potenciación",
      "fr": "Renforcement",
      "de": "Verstärkung",
      "ru": "Усиление",
      "pt": "Aprimoramento"
    },
    "desc": {
      "th": "ขีดจำกัดจำนวนการโจมตีของ \"จ้าวสวรรค์\" เพิ่มขึ้น #6[i] ชั้น เมื่อจำนวนการโจมตีของ \"จ้าวสวรรค์\" ถึงขีดจำกัดสูงสุด จะแอ็กชันทันที เมื่อเริ่มการต่อสู้ และหลังจากที่ \"จ้าวสวรรค์\" แอ็กชันทุกๆ #1[i] ครั้ง \"จ้าวสวรรค์\" จะได้รับการเสริมพลัง ทำให้ Jing Yuan สร้าง DMG เพิ่มขึ้น #2[i]% เมื่อปล่อยสกิลต่อสู้/ท่าไม้ตาย จะเพิ่มจำนวนการโจมตีของ \"จ้าวสวรรค์\" อีก #3[i]/#4[i] ครั้ง เป็นเวลา #5[i] เทิร์น",
      "en": "The Max Hits Per Action for \"Lightning-Lord\" increases by #6[i]. When Lightning-Lord's Hits Per Action reaches its upper limit, it immediately takes action. At the start of combat and after every #1[i] time(s) \"Lightning-Lord\" takes action, \"Lightning-Lord\" gets enhanced, and Jing Yuan's DMG dealt increases by #2[i]%. When using Skill/Ultimate, additionally increases Lightning-Lord's Hits Per Action by #3[i]/#4[i] respectively, lasting for #5[i] turn(s).",
      "zh-CN": "【神君】攻击段数上限提高#6[i]层，【神君】攻击段数达到上限时立即行动。战斗开始及【神君】每行动#1[i]次后，【神君】获得强化，景元造成的伤害提高#2[i]%，施放战技/终结技时额外增加#3[i]/#4[i]段【神君】攻击段数，持续#5[i]回合。",
      "zh-TW": "【神君】攻擊段數上限提高#6[i]層，【神君】攻擊段數達到上限時立即行動。戰鬥開始及【神君】每行動#1[i]次後，【神君】獲得強化，景元造成的傷害提高#2[i]%，施放戰技/終結技時額外增加#3[i]/#4[i]段【神君】攻擊段數，持續#5[i]回合。",
      "ja": "「神君」の最大攻撃段数+#6[i]段。「神君」の攻撃段数が上限に達した時、即座に行動する。戦闘開始時、および「神君」が#1[i]回行動するたびに「神君」は強化され、景元の与ダメージ+#2[i]%。戦闘スキル/必殺技を発動する時、さらに「神君」の攻撃段数+#3[i]/#4[i]段、#5[i]ターン継続する。",
      "ko": "[신군] 공격 단수 최대치가 #6[i]스택 증가하고, [신군] 공격 단수가 최대치에 도달하면 즉시 행동한다. 전투 시작 및 [신군]이 #1[i]회 행동할 때마다 [신군]은 강화를 획득하며, 경원이 가하는 피해가 #2[i]% 증가하고, 전투 스킬/필살기 발동 시 [신군] 공격 단수가 추가로 #3[i]/#4[i]단 증가한다, 지속 시간: #5[i]턴",
      "vi": "Giới hạn số đòn tấn công của \"Thần Quân\" tăng #6[i] tầng, khi số đòn tấn công của \"Thần Quân\" đạt giới hạn sẽ hành động ngay. Khi bắt đầu chiến đấu và sau mỗi #1[i] lần \"Thần Quân\" hành động, \"Thần Quân\" nhận cường hóa, sát thương do Jing Yuan gây ra tăng #2[i]%, khi thi triển Chiến Kỹ/Tuyệt Kỹ sẽ tăng thêm #3[i]/#4[i] đòn tấn công của \"Thần Quân\", duy trì #5[i] hiệp.",
      "id": "Batas maksimum Hits Per Action \"Lightning-Lord\" meningkat #6[i]. Saat Hits Per Action Lightning-Lord mencapai batas maksimum, Lightning-Lord akan segera beraksi. Saat pertempuran dimulai dan setiap setelah Lightning-Lord beraksi #1[i] kali, Lightning-Lord memperoleh peningkatan, DMG yang diakibatkan Jing Yuan meningkat #2[i]%, dan saat melancarkan Skill/Ultimate akan meningkatkan ekstra #3[i]/#4[i] Hits Per Action \"Lightning-Lord\", berlangsung selama #5[i] giliran.",
      "es": "El límite de golpes por acción del caballero divino aumenta en #6[i]. Cuando los golpes por acción alcanzan el límite, el caballero divino actúa inmediatamente. Al comenzar la batalla y cada vez que el caballero divino actúa #1[i] vez, el caballero divino se potencia, el daño que inflige Jing Yuan aumenta en un #2[i]% y, al lanzar la habilidad básica/habilidad definitiva, los golpes por acción del caballero divino aumentan adicionalmente en #3[i]/#4[i], respectivamente. Este efecto dura #5[i] turnos.",
      "fr": "La limite de frappes par action du Seigneur de la foudre augmente de #6[i]. Lorsque la limite de frappes par action du Seigneur de la foudre est atteinte, il agit immédiatement. Au début du combat et chaque fois que le Seigneur de la foudre réalise #1[i] action, ce dernier se renforce et augmente les DGT infligés par Jing Yuan de #2[i]%. Lors de l'utilisation de la compétence/l'ultime, les frappes par action du Seigneur de la foudre augmentent de #3[i]/#4[i], pendant #5[i] tours.",
      "de": "Erhöht die max. Trefferzahl von Blitz-Lord um #6[i] Stapelungen. Sobald die maximale Trefferzahl erreicht ist, führt Blitz-Lord sofort eine Aktion aus. Zu Beginn des Kampfes und nach jeweils #1[i] Aktion von Blitz-Lord wird dieser verstärkt: Erhöht den von Jing Yuan verursachten SCH um #2[i]%. Beim Einsatz der Fertigkeit / des Ultimates wird die Trefferzahl von Blitz-Lord zusätzlich für #5[i] Rd. um #3[i]/#4[i] erhöht.",
      "ru": "Повелитель молний: максимальное количество ударов повышается на #6[i]. Когда количество ударов Повелителя молний достигает максимума, он немедленно выполняет действие. В начале боя и после каждых #1[i] шт. своих действий Повелитель молний получает усиление: наносимый Цзин Юанем урон повышается на #2[i]%, а использование навыка или сверхспособности дополнительно увеличивает количество ударов Повелителя молний на #3[i]/#4[i] удара на #5[i] хода.",
      "pt": "O máximo de Golpes por Ação do \"Senhor dos Raios\" aumenta em #6[i]. Quando os Golpes por Ação do \"Senhor dos Raios\" atingem o limite, ele age imediatamente. No início do combate e após cada #1[i] vez(es) que o \"Senhor dos Raios\" agir, ele recebe um Aprimoramento, e o Dano causado por Jing Yuan aumenta em #2[i]%. Ao usar a Perícia/Perícia Suprema, os Golpes por Ação do \"Senhor dos Raios\" aumentam em mais #3[i]/#4[i], durando por #5[i] rodada(s)."
    }
  },
  "121301": {
    "id": 121301,
    "icon": "https://static.nanoka.cc/assets/hsr/skillicons/SkillIcon_1213_ExRank01.webp",
    "params": [
      [
        5,
        5,
        1,
        2.4,
        1,
        3
      ]
    ],
    "name": {
      "th": "Moonset Stills the Deep",
      "en": "Moonset Stills the Deep",
      "zh-CN": "沧溟间，月落潮平",
      "zh-TW": "滄溟間，月落潮平",
      "ja": "滄海に月沈み、 波静まる",
      "ko": "바다에 내려앉은 달빛, 잠잠해진 물결",
      "vi": "Giữa Biển Khơi, Trăng Lặn Triều Yên",
      "id": "Moonset Stills the Deep",
      "es": "Luz de luna en las profundidades",
      "fr": "Coucher de lune en paix",
      "de": "Mondschein über dem Meer",
      "ru": "Среди волн - закат луны и штиль",
      "pt": "O Poente Lunar Acalma o Abismo"
    },
    "tag": {
      "th": "โจมตีหมู่",
      "en": "AoE",
      "zh-CN": "群攻",
      "zh-TW": "群體攻擊",
      "ja": "全体攻撃",
      "ko": "범위 공격",
      "vi": "Đánh Lan",
      "id": "AoE",
      "es": "ATQ AdE",
      "fr": "ZdE",
      "de": "Flächenangriff",
      "ru": "Групповая атака",
      "pt": "Área"
    },
    "desc": {
      "th": "ขีดจำกัดสูงสุดของ Squama Sacrosancta เพิ่มขึ้น #5[i] อัน ทุกครั้งที่ฝ่ายเราใช้แต้มสกิลต่อสู้ #1[i] แต้ม 'Dan Heng - จ้าวยลจันทรา' จะปล่อยการ <u>โจมตีต่อเนื่อง</u> ทำให้ตัวเองสร้าง DMG เพิ่มขึ้น #4[i]% เป็นเวลา 3 เทิร์น จากนั้นจะปล่อยการโจมตี 6 ครั้ง ซึ่งสร้าง DMG จินตภาพแก่ศัตรูทั้งหมดเท่ากับ #2[i]% ของ ATK ของ 'Dan Heng - จ้าวยลจันทรา' และทำให้ตัวเองได้รับ Squama Sacrosancta #3[i] อัน เมื่อการ <u>โจมตีต่อเนื่อง</u> ในครั้งนี้สร้าง DMG จะถือว่าสร้าง DMG โจมตีปกติ",
      "en": "The upper limit of Squama Sacrosancta increases by #5[i]. For every #1[i] Skill Point(s) consumed by allies, Dan Heng • Imbibitor Lunae launches <u>Follow-Up ATK</u> and increases own DMG dealt by #4[i]%, lasting for 3 turns. Then, he uses a 6-hit attack, dealing Imaginary DMG equal to #2[i]% of Dan Heng • Imbibitor Lunae's ATK to all enemies, and this unit gains #3[i] Squama Sacrosancta. When this instance of <u>Follow-Up ATK</u> deals DMG, it is considered as dealing Basic ATK DMG.",
      "zh-CN": "逆鳞上限增加#5[i]个。我方每消耗#1[i]个战技点，丹恒•饮月发动<u>追加攻击</u>，使自身造成的伤害提高#4[i]%，持续3回合。随后施放6段攻击对敌方全体造成等同于丹恒•饮月#2[i]%攻击力的虚数属性伤害，使自身获得#3[i]个逆鳞。本次<u>追加攻击</u>造成伤害时，被视为造成了普攻伤害。",
      "zh-TW": "逆鱗上限增加#5[i]個。我方每消耗#1[i]個戰技點，丹恆•飲月發動<u>追加攻擊</u>，使自身造成的傷害提高#4[i]%，持續3回合。隨後施放6段攻擊對敵方全體造成等同於丹恆•飲月#2[i]%攻擊力的虛數屬性傷害，使自身獲得#3[i]個逆鱗。本次<u>追加攻擊</u>造成傷害時，視為造成了普通攻擊傷害。",
      "ja": "逆鱗の上限+#5[i]。味方がSPを#1[i]消費するたびに、丹恒・飲月は<u>追加攻撃</u>を発動し、自身の与ダメージ+#4[i]%、3ターン継続。その後、6段の攻撃を発動して敵全体に丹恒・飲月の攻撃力#2[i]%分の虚数属性ダメージを与え、自身は逆鱗を#3[i]獲得する。この<u>追加攻撃</u>でダメージを与えた時、通常攻撃ダメージを与えたと見なされる。",
      "ko": "역린 최대치가 #5[i]개 증가한다. 아군이 전투 스킬 포인트를 #1[i]pt 소모할 때마다 단항•음월이 <u>추가 공격</u>을 발동하며, 자신이 가하는 피해가 #4[i]% 증가한다, 지속 시간: 3턴. 이후 6단 공격을 발동해 모든 적에게 단항•음월 공격력의 #2[i]%만큼 허수 속성 피해를 가하고, 자신은 역린을 #3[i]개 획득한다. 이번 <u>추가 공격</u>은 피해를 가할 시 일반 공격 피해를 가한 것으로 간주한다",
      "vi": "Giới hạn Nghịch Lân tăng #5[i]. Mỗi khi phe ta tiêu hao #1[i] Điểm Chiến Kỹ, Dan Heng - Ẩm Nguyệt phát động <u>Đòn Đánh Theo Sau</u>, khiến sát thương do bản thân gây ra tăng #4[i]%, duy trì 3 hiệp. Sau đó thi triển 6 đòn tấn công gây Sát Thương Số Ảo cho toàn bộ phe địch bằng #2[i]% Tấn Công của Dan Heng - Ẩm Nguyệt, khiến bản thân nhận #3[i] Nghịch Lân. Khi <u>Đòn Đánh Theo Sau</u> lần này gây sát thương, được xem là gây sát thương Tấn Công Thường.",
      "id": "Batas maksimum Squama Sacrosancta meningkat #5[i]. Setiap kali rekan tim mengonsumsi #1[i] Poin Skill, Dan Heng · Imbibitor Lunae melancarkan <u>Serangan Lanjutan</u>, meningkatkan #4[i]% DMG yang diakibatkannya, berlangsung selama 3 giliran. Setelah itu, dia melancarkan serangan 6 tahap mengakibatkan Imaginary DMG sebesar #2[i]% ATK Dan Heng · Imbibitor Lunae pada seluruh musuh, dan memperoleh #3[i] Squama Sacrosancta. Saat <u>Serangan Lanjutan</u> ini mengakibatkan DMG, akan dianggap mengakibatkan Basic Attack DMG.",
      "es": "El límite de Escama sacrosanta aumenta en #5[i]. Por cada #1[i] pts. de habilidad básica que consuman los aliados, Dan Heng - Imbibitor Lunae lanza un <u>ataque adicional</u> y el daño que inflige aumenta en un #4[i]% durante 3 turnos. A continuación, lanza 6 ataques que infligen un #2[i]% del ATQ de Dan Heng - Imbibitor Lunae como Daño Imaginario a todos los enemigos, y obtiene #3[i] acumulación de Escama sacrosanta. Al infligir daño con este <u>ataque adicional</u>, se considera como daño de ATQ básico.",
      "fr": "Augmente la limite d'Écaille sacrée de #5[i] point. Pour chaque tranche de #1[i] points de compétence consommés par les alliés, Dan Heng • Imbibitor Lunae lance une <u>ATQ de suivi</u> et augmente les DGT qu'il inflige de #4[i]% pendant 3 tours. Dan Heng • Imbibitor Lunae utilise ensuite une attaque qui frappe 6 fois, infligeant des DGT imaginaires équivalents à #2[i]% de son ATQ à tous les ennemis, et obtient #3[i] Écaille sacrée. Lorsque cette instance d'<u>ATQ de suivi</u> inflige des DGT, ces derniers sont considérés comme des DGT d'ATQ normale.",
      "de": "Erhöht die max. Stapelzahl von „Unantastbare Schuppe“ um #5[i]. Jedes Mal, wenn Verbündete #1[i] Fertigkeitspunkte verbrauchen, führt Dan Heng – Imbibitor Lunae einen <u>Folgeangriff</u> aus und erhöht den verursachten SCH für 3 Rd. um #4[i]%. Führt anschließend einen Angriff mit 6 Treffern aus, der allen Gegnern imaginären SCH in Höhe von #2[i]% des ANG von Dan Heng – Imbibitor Lunae zufügt, und erhält #3[i] Stapelung Unantastbare Schuppe. Wenn dieser <u>Folgeangriff</u> SCH verursacht, gilt dies als Standardangriff-SCH.",
      "ru": "Лимит Чешуи дракона увеличивается на #5[i]. Каждый раз, когда союзники расходуют #1[i] оч. навыков, Дань Хэн: Пожиратель Луны совершает <u>бонус-атаку</u>, повышающую наносимый им урон на #4[i]% на 3 хода. Затем использует атаку из 6 ударов и наносит всем противникам мнимый урон, равный #2[i]% от силы атаки Дань Хэна: Пожирателя Луны, и получает #3[i] ед. Чешуи дракона. Наносимый этой <u>бонус-атакой</u> урон считается уроном базовой атаки.",
      "pt": "O limite máximo de \"Squama Sacrosancta\" aumenta em #5[i]. Para cada #1[i] Ponto(s) de Perícia consumido(s) pelos aliados, Dan Heng - Embebidor Lunae desfere um <u>Ataque Extra</u> e aumenta o Dano causado por esta unidade em #4[i]%, por 3 rodadas. Em seguida, ele desfere 6 golpes, causando Dano Imaginário igual a #2[i]% do ATQ de Dan Heng - Embebidor Lunae a todos os inimigos, e esta unidade ganha #3[i] ponto(s) de \"Squama Sacrosancta\". Quando este <u>Ataque Extra</u> causa Dano, ele é considerado como causando Dano de ATQ Básico."
    }
  },
  "130801": {
    "id": 130801,
    "icon": "https://static.nanoka.cc/assets/hsr/skillicons/SkillIcon_1308_ExRank01.webp",
    "params": [
      [
        3,
        1,
        1,
        0.8
      ]
    ],
    "name": {
      "th": "A Glance Through Rime to Bone",
      "en": "A Glance Through Rime to Bone",
      "zh-CN": "虚隙一顾…枯骨眠霜",
      "zh-TW": "虛隙一顧……枯骨眠霜",
      "ja": "虚空の狭間を一瞥… 霜に眠る枯骨",
      "ko": "공허의 틈새로 비치는 눈빛…서리 앉은 백골",
      "vi": "Thoáng Nhìn Cõi Hư Vô, Xương Khô Ngủ Trong Sương Giá",
      "id": "A Glance Through Rime to Bone",
      "es": "Huesos níveos detrás de la brecha",
      "fr": "Regard omniscient",
      "de": "Ewiger Blick ins Nichts",
      "ru": "Взор сквозь брешь пустоты... Истлевшие кости под снегом",
      "pt": "Um Olhar Através da Geada até os Ossos"
    },
    "tag": {
      "th": "โจมตีหมู่",
      "en": "AoE",
      "zh-CN": "群攻",
      "zh-TW": "群體攻擊",
      "ja": "全体攻撃",
      "ko": "범위 공격",
      "vi": "Đánh Lan",
      "id": "AoE",
      "es": "ATQ AdE",
      "fr": "ZdE",
      "de": "Flächenangriff",
      "ru": "Групповая атака",
      "pt": "Área"
    },
    "desc": {
      "th": "หลังจากเพื่อนร่วมทีม โจมตีศัตรูเป้าหมายที่มี \"ผนึกสีชาด\" Acheron จะปล่อยการ <u>โจมตีต่อเนื่อง</u> ซึ่งสร้าง DMG สายฟ้า #1[i]% ของ ATK ของ Acheron แก่ศัตรูทั้งหมด จากนั้นจะสร้าง DMG 6 ครั้ง โดยแต่ละครั้งจะสร้าง DMG สายฟ้า #4[i]% ของ ATK ของ Acheron แก่ศัตรูหนึ่งตัวแบบสุ่มเป้าหมาย และจะได้รับฝันมลาย #2[i] หน่วย อีกทั้งมอบ \"ผนึกสีชาด\" #2[i] ชั้น แก่ศัตรูเป้าหมายที่มี \"ผนึกสีชาด\" มากที่สุด เมื่อการ <u>โจมตีต่อเนื่อง</u> ครั้งนี้สร้าง DMG จะถือว่าเป็นการสร้าง DMG ท่าไม้ตาย\nเอฟเฟกต์นี้เกิดขึ้นได้มากสุด เทิร์นละ #3[i] ครั้ง และจะรีเซ็ตจำนวนการเกิด เมื่อเริ่มต้นเทิร์นของ Acheron ทั้งนี้ Trace \"The Abyss\" ก็จะมีผลต่อการ <u>โจมตีต่อเนื่อง</u> ครั้งนี้เช่นกัน",
      "en": "After a teammate attacks an enemy target with \"Crimson Knot,\" Acheron launches <u>Follow-Up ATK</u>, dealing Lightning DMG equal to #1[i]% of Acheron's ATK to all enemies. Then, deals 6 instances of DMG, with each hit dealing Lightning DMG equal to #4[i]% of Acheron's ATK to one random enemy. Gains #2[i] point(s) of Slashed Dream, and inflicts #2[i] stack(s) of \"Crimson Knot\" on the enemy target with the most \"Crimson Knot.\" When this instance of <u>Follow-Up ATK</u> deals DMG, it is considered as dealing Ultimate DMG.\nThis effect can trigger up to #3[i] time(s) per turn. The trigger count resets at the start of Acheron's turn. The Trace \"The Abyss\" will also take effect on this instance of <u>Follow-Up ATK</u>.",
      "zh-CN": "队友攻击带有【集真赤】的敌方目标后，黄泉发动<u>追加攻击</u>，对敌方全体造成等同于黄泉#1[i]%攻击力的雷属性伤害，随后造成6次伤害，每次伤害对敌方随机单体造成等同于黄泉#4[i]%攻击力的雷属性伤害，获得#2[i]点残梦并为【集真赤】最多的敌方目标附上#2[i]层【集真赤】。本次<u>追加攻击</u>造成伤害时，被视为造成了终结技伤害。\n该效果每回合最多触发#3[i]次。黄泉回合开始时重置可触发次数。行迹【奈落】对本次<u>追加攻击</u>也会生效。",
      "zh-TW": "隊友攻擊帶有【集真赤】的敵方目標後，黃泉發動<u>追加攻擊</u>，對敵方全體造成等同於黃泉#1[i]%攻擊力的雷屬性傷害，隨後造成6次傷害，每次傷害對敵方隨機單體造成等同於黃泉#4[i]%攻擊力的雷屬性傷害，獲得#2[i]點殘夢並為【集真赤】最多的敵方目標附上#2[i]層【集真赤】。本次<u>追加攻擊</u>造成傷害時，視為造成了終結技傷害。\n該效果每回合最多觸發#3[i]次。黃泉回合開始時重置可觸發次數。行跡【奈落】對本次<u>追加攻擊</u>也會生效。",
      "ja": "味方が「集真赤」を付与されている敵を攻撃した後、黄泉は<u>追加攻撃</u>を行い、敵全体に黄泉の攻撃力#1[i]%分の雷属性ダメージを与える。その後、追加で6ヒットする。1ヒットごとにランダムな敵単体に黄泉の攻撃力#4[i]%分の雷属性ダメージを与える。残夢を#2[i]獲得し、「集真赤」が最も多い敵に「集真赤」を#2[i]層付与する。この回の<u>追加攻撃</u>でダメージを与えた時、必殺技ダメージを与えたと見なされる。\nこの効果は1ターンごとに最大#3[i]回まで発動できる。黄泉のターンが回ってきた時に発動可能回数がリセットされる。追加能力「奈落」の効果は、この回の<u>追加攻撃</u>に対しても効果を発動する。",
      "ko": "동료가 [아즈사카]를 보유한 적을 공격한 후, 아케론은 <u>추가 공격</u>을 발동해 모든 적에게 아케론 공격력의 #1[i]%만큼 번개 속성 피해를 가하고, 이후 피해를 6회 가하며, 피해당 랜덤 단일 적에게 아케론 공격력의 #4[i]%만큼 번개 속성 피해를 가하고, 꿈 조각을 #2[i]pt 획득하며 [아즈사카]가 가장 많은 적에게 [아즈사카]를 #2[i]스택 부여한다. 이번 <u>추가 공격</u>은 피해를 가할 시 필살기 피해를 가한 것으로 간주한다.\n해당 효과는 턴당 최대 #3[i]회 발동한다. 아케론 턴 시작 시 발동 가능 횟수가 초기화된다. 행적 [나락]은 이번 <u>추가 공격</u>에도 적용된다",
      "vi": "Sau khi đồng đội tấn công mục tiêu phe địch mang \"Nút Thắt Đỏ\", Acheron phát động <u>Đòn Đánh Theo Sau</u>, gây Sát Thương Lôi cho toàn phe địch bằng #1[i]% Tấn Công của Acheron, sau đó gây 6 lần sát thương, mỗi lần sát thương gây Sát Thương Lôi cho 1 kẻ địch ngẫu nhiên bằng #4[i]% Tấn Công của Acheron, nhận #2[i] điểm Mộng Tàn, đồng thời gắn #2[i] tầng \"Nút Thắt Đỏ\" cho mục tiêu phe địch có nhiều \"Nút Thắt Đỏ\" nhất. Khi <u>Đòn Đánh Theo Sau</u> này gây sát thương, sẽ được xem là gây Sát Thương Tuyệt Kỹ.\nHiệu ứng này mỗi hiệp tối đa kích hoạt #3[i] lần. Khi bắt đầu hiệp của Acheron sẽ làm mới số lần có thể kích hoạt. Vết Tích \"Vực Sâu\" cũng sẽ có hiệu lực với <u>Đòn Đánh Theo Sau</u> lần này.",
      "id": "Setelah rekan menyerang target musuh yang memiliki \"Crimson Knot\", Acheron melancarkan <u>Serangan Lanjutan</u>, mengakibatkan Lightning DMG sebesar #1[i]% ATK Acheron ke seluruh musuh, lalu mengakibatkan 6 kali DMG, setiap DMG mengakibatkan Lightning DMG sebesar #4[i]% ATK Acheron ke 1 target musuh secara acak, memperoleh #2[i] poin Slashed Dream dan memberikan #2[i] lapis \"Crimson Knot\" pada target musuh dengan \"Crimson Knot\" terbanyak. Saat <u>Serangan Lanjutan</u> ini mengakibatkan DMG, dianggap telah mengakibatkan Ultimate DMG.\nEfek ini dapat dipicu maksimum #3[i] kali setiap giliran. Jumlah pemicuan akan di-reset saat giliran Acheron dimulai. Trace \"The Abyss\" juga akan berlaku pada <u>Serangan Lanjutan</u> ini.",
      "es": "Después de que un compañero de equipo ataque a un enemigo que tiene Rojo sacrificial, Acheron lanza un <u>ataque adicional</u> que inflige a todos los enemigos un #1[i]% de su ATQ como Daño de Rayo. A continuación, inflige daño 6 veces. Cada vez inflige a un enemigo al azar un #4[i]% del ATQ de Acheron como Daño de Rayo. Además, obtiene #2[i] punto de Sueños rotos y aplica #2[i] acumulación de Rojo sacrificial al enemigo con más acumulaciones de Rojo sacrificial. Al infligir daño con este <u>ataque adicional</u>, se considera como daño de habilidad definitiva.\nEste efecto se puede activar hasta #3[i] vez por turno. El número de activaciones se reinicia al comenzar el turno de Acheron. El Rastro \"El Abismo\" también se aplica a este <u>ataque adicional</u>.",
      "fr": "Après qu'un coéquipier a attaqué une cible ennemie avec Étreinte écarlate, Achéron lance une <u>ATQ de suivi</u> qui inflige #1[i]% de son ATQ à tous les ennemis, puis inflige 6 instances de DGT. Chaque instance inflige des DGT de foudre équivalents à #4[i]% de l'ATQ d'Achéron à un ennemi aléatoire. D'autre part, obtient #2[i] point de Rêve flétri et applique #2[i] cumul d'Étreinte écarlate à la cible ennemie avec le plus grand nombre de cumuls d'Étreinte écarlate. Lorsque cette instance d'<u>ATQ de suivi</u> inflige des DGT, ces derniers sont considérés comme des DGT d'ultime.\nCet effet peut se déclencher jusqu'à #3[i] fois par tour. Le compteur de déclenchements est réinitialisé au début du tour d'Achéron. La Trace Abîme s'activera aussi lors de cette instance d'<u>ATQ de suivi</u>.",
      "de": "Nachdem ein Teammitglied einen Gegner angegriffen hat, der mit „Karminroter Knoten“ belegt ist, löst Acheron einen <u>Folgeangriff</u> aus, der allen Gegnern Blitz-SCH in Höhe von #1[i]% von Acherons ANG zufügt. Anschließend verursacht sie 6-mal SCH, wobei jedes Mal einem zufälligen Gegner Blitz-SCH in Höhe von #4[i]% von Acherons ANG zugefügt wird. Zudem erhält sie #2[i] Pkt. „Zerbrochener Traum“ und belegt den Gegner mit den meisten Stapelungen von Karminroter Knoten mit #2[i] Stapelung Karminroter Knoten. Wenn dieser <u>Folgeangriff</u> SCH verursacht, gilt dies als Ultimate-SCH.\nDieser Effekt kann bis zu #3[i]-mal pro Runde ausgelöst werden. Die Auslösungsanzahl wird zu Beginn von Acherons Runde zurückgesetzt. Die Spur „Unterwelt“ wirkt sich ebenfalls auf diesen <u>Folgeangriff</u> aus.",
      "ru": "После того как союзник атакует противника с Багровым узлом, Ахерон совершает <u>бонус-атаку</u>, которая наносит всем противникам электрический урон, равный #1[i]% от силы атаки Ахерон, а затем наносит урон 6 раз, каждый раз нанося случайному противнику электрический урон, равный #4[i]% от силы атаки Ахерон. Ахерон получает #2[i] ед. Рассечённого сна и накладывает #2[i] ур. статуса Багровый узел на противника с наибольшим количеством уровней статуса Багровый узел. Наносимый этой <u>бонус-атакой</u> урон считается уроном сверхспособности.\nЭтот эффект может сработать не более #3[i] раз за ход. В начале хода Ахерон количество срабатываний сбрасывается. След Бездна также действует на данную <u>бонус-атаку</u>.",
      "pt": "Quando um aliado ataca um inimigo-alvo com \"Nó Rubro\", Acheron desfere um <u>Ataque Extra</u>, causando Dano de Raio igual a #1[i]% do ATQ de Acheron a todos os inimigos. Em seguida, causa 6 instâncias de Dano, com cada golpe causando Dano de Raio igual a #4[i]% do ATQ de Acheron a um inimigo aleatório. Obtém #2[i] ponto(s) de \"Sonho Retalhado\" e inflige #2[i] acúmulo(s) de \"Nó Rubro\" ao inimigo-alvo com mais acúmulos de \"Nó Rubro\". Quando esta instância de <u>Ataque Extra</u> causa Dano, ela é considerada como causando Dano de Perícia Suprema.\nEste efeito pode ser ativado até #3[i] vez(es) por rodada. A contagem de ativação é reiniciada no início da rodada de Acheron. O Rastro \"O Abismo\" também terá efeito nesta instância de <u>Ataque Extra</u>."
    }
  }
};

export const NOVA_FLARE_SUMMARIES = {
  "1004": {
    "th": [
      "ทำให้เป้าหมายติดสถานะ \"ไร้แรงโน้มถ่วง\" เป้าหมายที่อยู่ในสถานะ \"ไร้แรงโน้มถ่วง\" จะถูกหน่วงแอ็กชันเมื่อถูกโจมตี",
      "เป้าหมายที่อยู่ในสถานะ \"ไร้แรงโน้มถ่วง\" จะมี DEF ลดลง",
      "อัตราสร้างสถานะของ Welt สามารถเพิ่ม ATK ตามสัดส่วนที่กำหนดได้"
    ],
    "en": [
      "Inflicts the \"Weightless\" state on the target. Targets in the \"Weightless\" state have their action delayed when attacked",
      "Targets in the \"Weightless\" state have reduced DEF",
      "Welt's Effect Hit Rate can increase ATK at a certain ratio"
    ],
    "zh-CN": [
      "使目标陷入【失重】状态，【失重】状态的目标受到攻击时行动延后",
      "【失重】状态的目标防御力降低",
      "瓦尔特的效果命中可以按一定比例提高攻击力"
    ],
    "zh-TW": [
      "使目標陷入「失重」狀態，處於「失重」狀態的目標受到攻擊時行動延後",
      "處於「失重」狀態的目標防禦力降低",
      "瓦爾特的效果命中可以依一定比例提高攻擊力"
    ],
    "ja": [
      "ターゲットを「無重力」状態にする。「無重力」状態のターゲットは、攻撃を受ける時に行動が遅延する。",
      "「無重力」状態のターゲットは防御力がダウンする。",
      "ヴェルトは自身の効果命中に応じて、一定の割合で攻撃力をアップできる。"
    ],
    "ko": [
      "목표를 [무중력] 상태에 빠뜨리며, [무중력] 상태의 목표는 피격 시 행동 게이지가 감소한다",
      "[무중력] 상태인 목표의 방어력이 감소한다",
      "웰트의 공격력이 효과 명중의 일정 비율만큼 증가한다"
    ],
    "vi": [
      "Gây trạng thái \"Không Trọng Lực\" lên mục tiêu. Mục tiêu ở trạng thái \"Không Trọng Lực\" bị trì hoãn hành động khi bị tấn công",
      "Mục tiêu ở trạng thái \"Không Trọng Lực\" bị giảm DEF",
      "Chính Xác Hiệu Ứng của Welt có thể tăng ATK theo một tỷ lệ nhất định"
    ],
    "id": [
      "Memberikan status \"Weightless\" pada target. Target dengan status \"Weightless\" akan mengalami penundaan aksi saat diserang",
      "Target dengan status \"Weightless\" mengalami penurunan DEF",
      "Effect Hit Rate milik Welt dapat meningkatkan ATK berdasarkan rasio tertentu"
    ],
    "es": [
      "Aplica el estado \"Ingravidez\" al objetivo. Los objetivos en estado \"Ingravidez\" ven retrasada su acción al recibir un ataque",
      "Los objetivos en estado \"Ingravidez\" tienen la DEF reducida",
      "El Acierto de efecto de Welt puede aumentar su ATQ en una proporción determinada"
    ],
    "fr": [
      "Inflige l'état « Apesanteur » à la cible. L'action des cibles sous « Apesanteur » est retardée lorsqu'elles sont attaquées",
      "La DÉF des cibles sous « Apesanteur » est réduite",
      "Les Chances d'appliquer des effets de Welt peuvent augmenter son ATQ selon un certain ratio"
    ],
    "de": [
      "Belegt das Ziel mit dem Status „Schwerelosigkeit“. Die Aktion von Zielen unter „Schwerelosigkeit“ wird bei Angriffen verzögert",
      "Ziele unter „Schwerelosigkeit“ haben eine verringerte VTD",
      "Welts Effekttrefferrate kann seinen ANG in einem bestimmten Verhältnis erhöhen"
    ],
    "ru": [
      "Накладывает на цель состояние «Невесомость». Действие целей под «Невесомостью» задерживается при атаке",
      "У целей в состоянии «Невесомость» снижается ЗАЩ",
      "Шанс попадания эффектов Вельта может повышать его силу атаки в определённом соотношении"
    ],
    "pt": [
      "Aplica o estado \"Sem Peso\" ao alvo. Alvos em estado \"Sem Peso\" têm sua ação atrasada ao serem atacados",
      "Alvos em estado \"Sem Peso\" têm a DEF reduzida",
      "A Taxa de Acerto de Efeito de Welt pode aumentar seu ATQ em uma determinada proporção"
    ]
  },
  "1005": {
    "th": [
      "สกิลต่อสู้สามารถทำให้ DoT บนเป้าหมายทั้งหมดเกิด DMG เพิ่มเติมทันที 1 ครั้ง",
      "เพิ่มจำนวนครั้งที่สามารถปล่อยการโจมตีต่อเนื่องได้ และการโจมตีต่อเนื่องยังสามารถทำให้ DoT ของศัตรูเกิด DMG เพิ่มเติมทันที 1 ครั้ง",
      "สามารถเพิ่ม ATK ให้ฝ่ายเราได้"
    ],
    "en": [
      "Skill can cause DoTs on all its targets to immediately produce 1 additional instance of DMG",
      "Follow-Up ATK's trigger count increases, and Follow-Up ATK can also cause enemies' DoTs to immediately produce 1 additional instance of DMG",
      "Can increase allies' ATK"
    ],
    "zh-CN": [
      "战技可以使所有攻击目标的持续伤害立即额外触发1次伤害",
      "追加攻击的可触发次数增加，追加攻击也能使敌方的持续伤害立即额外触发1次伤害",
      "可以使我方的攻击力提高"
    ],
    "zh-TW": [
      "戰技可使所有目標身上的持續傷害立即產生1次額外傷害",
      "追加攻擊的觸發次數提高，且追加攻擊也可使敵方目標的持續傷害立即產生1次額外傷害",
      "可提高我方全體的攻擊力"
    ],
    "ja": [
      "戦闘スキルは、すべての攻撃ターゲットが受けている持続ダメージを、即座に追加で1回発生させる。",
      "追加攻撃の発動可能回数が増える。追加攻撃も敵が受けている持続ダメージを即座に1回追加で発生させられる。",
      "味方の攻撃力をアップできる。"
    ],
    "ko": [
      "전투 스킬이 모든 공격 목표의 지속 피해가 즉시 추가로 피해를 1회 발동하게 할 수 있다",
      "추가 공격의 발동 가능 횟수가 증가하며, 추가 공격도 적의 지속 피해가 즉시 추가로 피해를 1회 발동하게 할 수 있다",
      "아군의 공격력을 증가시킬 수 있다"
    ],
    "vi": [
      "Chiến Kỹ có thể khiến Sát Thương Duy Trì trên tất cả mục tiêu lập tức kích hoạt thêm 1 lần DMG",
      "Tăng số lần kích hoạt Đòn Đánh Theo Sau, đồng thời Đòn Đánh Theo Sau cũng khiến Sát Thương Duy Trì của kẻ địch kích hoạt thêm 1 lần DMG",
      "Có thể tăng ATK cho đồng minh"
    ],
    "id": [
      "Skill dapat memicu DoT pada semua targetnya untuk langsung menghasilkan 1 kali DMG tambahan",
      "Jumlah pemicu Follow-Up ATK meningkat, dan Follow-Up ATK juga dapat memicu DoT musuh untuk langsung menghasilkan 1 kali DMG tambahan",
      "Dapat meningkatkan ATK sekutu"
    ],
    "es": [
      "La habilidad básica hace que todos los efectos de Daño con el tiempo sobre sus objetivos inflijan 1 vez más daño al instante",
      "Aumenta las activaciones del ataque adicional y este también hace que el Daño con el tiempo enemigo inflija 1 vez más daño al instante",
      "Puede aumentar el ATQ de los aliados"
    ],
    "fr": [
      "La compétence déclenche immédiatement 1 instance de dégâts supplémentaire sur tous les dégâts sur la durée des cibles",
      "Le nombre de déclenchements de l'attaque de suivi augmente et elle déclenche également 1 instance de dégâts supplémentaire sur les dégâts sur la durée ennemis",
      "Peut augmenter l'ATQ des alliés"
    ],
    "de": [
      "Die Fertigkeit löst bei allen getroffenen Zielen sofort 1 zusätzliche Instanz DoT-SCH aus",
      "Die Auslöseanzahl des Folgeangriffs erhöht sich und er löst ebenfalls sofort 1 zusätzliche Instanz DoT-SCH bei Gegnern aus",
      "Kann den ANG von Verbündeten erhöhen"
    ],
    "ru": [
      "Навык заставляет периодический урон на всех целях немедленно нанести 1 дополнительный удар",
      "Увеличивается число срабатываний бонус-атаки, и она также мгновенно активирует 1 раз периодический урон врагов",
      "Может повышать силу атаки союзников"
    ],
    "pt": [
      "A Perícia faz com que os efeitos de Dano Contínuo em todos os alvos causem imediatamente 1 instância adicional de Dano",
      "O limite de ativações do Ataque Extra aumenta, e ele também faz os Danos Contínuos dos inimigos causarem 1 instância adicional imediata",
      "Pode aumentar o ATQ dos aliados"
    ]
  },
  "1006": {
    "th": [
      "ท่าไม้ตายสามารถโจมตีแบบ AoE ได้",
      "สกิลต่อสู้จะให้ความสำคัญกับการใส่จุดอ่อนที่ตรงกับประเภทของตัวละครตำแหน่งแรกในทีม",
      "เมื่อเริ่มการต่อสู้และเริ่มต้นเทิร์นจะฟื้นฟูพลังงาน"
    ],
    "en": [
      "Ultimate can cause an AoE attack",
      "Skill prioritizes adding Weaknesses that match the Type of the first character in the team lineup.",
      "At the start of the battle and the turn, regenerates Energy"
    ],
    "zh-CN": [
      "终结技可以群体攻击",
      "战技优先添加我方编队第一位角色持有属性的弱点",
      "战斗开始和回合开始时恢复能量"
    ],
    "zh-TW": [
      "終結技可發動群體攻擊",
      "戰技會優先植入與隊伍中首位角色屬性相符的弱點",
      "戰鬥開始與回合開始時可回復能量"
    ],
    "ja": [
      "必殺技は全体攻撃ができるようになる。",
      "戦闘スキルはパーティ1枠目のキャラの属性を弱点として優先的に付与する。",
      "戦闘開始およびターンが回ってきた時、EPを回復する。"
    ],
    "ko": [
      "필살기가 단체 공격을 가할 수 있다",
      "전투 스킬이 아군 파티 편성의 첫 번째 캐릭터가 보유한 속성의 약점을 우선으로 부여한다",
      "전투 시작 및 턴 시작 시 에너지를 회복한다"
    ],
    "vi": [
      "Tuyệt Kỹ có thể gây tấn công toàn thể (AoE)",
      "Chiến Kỹ ưu tiên thêm Điểm Yếu trùng thuộc tính với nhân vật ở vị trí đầu đội hình",
      "Khi bắt đầu trận đấu và đầu lượt sẽ hồi Năng Lượng"
    ],
    "id": [
      "Ultimate dapat melancarkan serangan AoE",
      "Skill memprioritaskan penambahan Weakness yang sesuai dengan Tipe karakter pertama di susunan tim",
      "Saat pertempuran dan giliran dimulai, memulihkan Energy"
    ],
    "es": [
      "La habilidad definitiva puede lanzar un ataque en área (AdE)",
      "La habilidad básica prioriza añadir debilidades que coincidan con el tipo del primer personaje del equipo",
      "Al iniciar la batalla y su turno, regenera energía"
    ],
    "fr": [
      "L'ultime peut déclencher une attaque de zone (ZdE)",
      "La compétence ajoute en priorité une faiblesse correspondant au type du premier personnage de l'équipe",
      "Au début du combat et du tour, régénère de l'énergie"
    ],
    "de": [
      "Der Ultimate kann einen Flächenangriff (AoE) auslösen",
      "Die Fertigkeit fügt bevorzugt Schwächen hinzu, die dem Typ des ersten Charakters im Team entsprechen",
      "Stellt zu Beginn des Kampfes und des Zuges Energie wieder her"
    ],
    "ru": [
      "Сверхспособность может наносить атаку по площади (AoE)",
      "Навык в первую очередь добавляет уязвимость, совпадающую с типом первого персонажа в отряде",
      "В начале боя и в начале хода восстанавливает энергию"
    ],
    "pt": [
      "A Perícia Suprema pode realizar um ataque em área (AoE)",
      "A Perícia prioriza adicionar Fraquezas que correspondam ao Tipo do primeiro personagem na equipe",
      "No início da batalha e do turno, regenera Energia"
    ]
  },
  "1102": {
    "th": [
      "เมื่อ HP ของเป้าหมายลดลงต่ำกว่าเปอร์เซ็นต์ที่กำหนด Seele จะปล่อยการโจมตีด้วยสกิลต่อสู้ใส่เป้าหมายนั้นโดยอัตโนมัติ 1 ครั้ง",
      "หลังจากกำจัดศัตรูได้ จะเพิ่ม DMG ที่ตนเองสร้างได้ โดยเอฟเฟกต์นี้สามารถซ้อนทับได้"
    ],
    "en": [
      "When an attack target's HP falls below a certain percentage, Seele automatically triggers 1 Skill attack against them",
      "After defeating an enemy, increases this unit's DMG dealt. This effect can stack"
    ],
    "zh-CN": [
      "被攻击目标生命值低于一定比例时，希儿对其自动触发1次战技攻击",
      "消灭敌人后使自身造成的伤害提高，该效果可以叠加"
    ],
    "zh-TW": [
      "當攻擊目標的生命值低於一定比例時，希兒會自動對其發動1次戰技攻擊",
      "消滅敵方目標後，自身造成的傷害提高，該效果可疊加"
    ],
    "ja": [
      "攻撃を受けた敵の残りHPが一定割合を下回っている場合、ゼーレはその敵に対して自動的に戦闘スキルを1回発動する。",
      "敵を倒した後、自身の与ダメージがアップ。この効果は累積できる。"
    ],
    "ko": [
      "피격된 목표의 HP가 일정 비율 미만일 시, 제레는 대상에게 자동으로 전투 스킬 공격을 1회 발동한다",
      "적 처치 후 자신이 가하는 피해가 증가하며, 해당 효과는 중첩 가능하다"
    ],
    "vi": [
      "Khi HP của mục tiêu giảm xuống dưới một tỷ lệ nhất định, Seele tự động tung 1 đòn Chiến Kỹ lên mục tiêu đó",
      "Sau khi hạ gục kẻ địch, tăng DMG bản thân gây ra; hiệu ứng này có thể cộng dồn"
    ],
    "id": [
      "Saat HP target serangan turun di bawah persentase tertentu, Seele secara otomatis melancarkan 1 serangan Skill padanya",
      "Setelah mengalahkan musuh, meningkatkan DMG yang diakibatkan unit ini. Efek ini dapat ditumpuk"
    ],
    "es": [
      "Cuando los PV del objetivo caen por debajo de cierto porcentaje, Seele lanza automáticamente 1 ataque de habilidad básica contra él",
      "Tras derrotar a un enemigo, aumenta el daño que inflige esta unidad. Este efecto se puede acumular"
    ],
    "fr": [
      "Lorsque les PV de la cible passent sous un certain seuil, Seele lance automatiquement 1 compétence contre elle",
      "Après avoir vaincu un ennemi, augmente les dégâts infligés par cette unité. Cet effet est cumulable"
    ],
    "de": [
      "Fällt die HP eines Angriffsziels unter einen bestimmten Prozentsatz, löst Seele automatisch 1 Fertigkeitsangriff dagegen aus",
      "Erhöht nach dem Besiegen eines Gegners den verursachten SCH dieser Einheit. Dieser Effekt ist stapelbar"
    ],
    "ru": [
      "Когда HP цели падает ниже определённого процента, Зеле автоматически проводит по ней 1 атаку навыком",
      "После победы над врагом повышает наносимый урон; эффект может складываться"
    ],
    "pt": [
      "Quando os PV do alvo caem abaixo de uma certa porcentagem, Seele aciona automaticamente 1 ataque de Perícia contra ele",
      "Após derrotar um inimigo, aumenta o Dano causado por esta unidade. Este efeito é acumulável"
    ]
  },
  "1203": {
    "th": [
      "Contra-Time Overture จะเพิ่ม SPD และ ATK ให้กับตัวละครที่อยู่ตำแหน่งที่ 1 ในทีม",
      "ศัตรูที่อยู่ในสนามเขตจะมี ATK ลดลง และท่าไม้ตายจะรักษาฝ่ายเราทั้งหมดเพิ่มเติมเมื่อสนามเขตทำงานอยู่",
      "เพิ่มขีดจำกัดการซ้อนทับของ \"Abyss Flower\" ใช้เพียง 2 ชั้นเพื่อเปิดใช้งานสนามเขต และสามารถเปิดสนามเขตใหม่ได้ทันทีหลังจากจบลง"
    ],
    "en": [
      "Contra-Time Overture increases the SPD and ATK of the character in position 1 in the team.",
      "Enemy targets in the Zone have reduced ATK, and the Ultimate additionally heals all allies while the Zone is active.",
      "Increases the stack limit of \"Abyss Flower.\" Only 2 stacks are needed to deploy the Zone, and the Zone can be deployed again after it ends."
    ],
    "zh-CN": [
      "逆时序曲使我方当前队伍第一位角色加速并提高攻击力。",
      "结界中的敌方目标攻击力降低，终结技在结界中额外治疗我方全体",
      "【白花之刻】上限提高，2层即可展开结界，结界结束后可再次展开"
    ],
    "zh-TW": [
      "逆時序曲會提高隊伍中1號位角色的速度與攻擊力",
      "結界內的敵方目標攻擊力降低，且結界生效期間終結技會額外治療我方全體",
      "提高「白花之刻」的疊層上限，僅需2層即可展開結界，且結界結束後可再次展開"
    ],
    "ja": [
      "遡時の序曲：現在1枠目にいるキャラを加速させ、攻撃力をアップさせる。",
      "結界内の敵の攻撃力がダウンし、結界内で必殺技を発動すると、追加で味方全体を治癒する。",
      "「白花の刻」の上限がアップし、2層で結界を展開できるようになり、結界終了後に再び展開できる。"
    ],
    "ko": [
      "시간 역행의 서곡이 현재 아군 파티의 첫 번째 캐릭터를 가속하고 공격력을 증가시킨다",
      "결계 안의 적은 공격력이 감소하고, 결계 안에서 필살기는 추가로 모든 아군을 치유한다",
      "[백화의 순간] 최대치 증가하며, 2스택 달성 시 결계를 펼칠 수 있다. 결계가 종료된 후 다시 펼칠 수 있다"
    ],
    "vi": [
      "Contra-Time Overture tăng SPD và ATK cho nhân vật ở vị trí số 1 trong đội hình",
      "Kẻ địch trong Kết Giới bị giảm ATK, và Tuyệt Kỹ hồi HP thêm cho toàn đội khi Kết Giới đang kích hoạt",
      "Tăng giới hạn cộng dồn \"Abyss Flower\". Chỉ cần 2 tầng để mở Kết Giới và có thể mở lại sau khi kết thúc"
    ],
    "id": [
      "Contra-Time Overture meningkatkan SPD dan ATK karakter di posisi 1 dalam tim",
      "Musuh di dalam Zone mengalami penurunan ATK, dan Ultimate memberikan pemulihan tambahan ke seluruh sekutu saat Zone aktif",
      "Meningkatkan batas tumpukan \"Abyss Flower\". Hanya butuh 2 tumpukan untuk membuka Zone dan dapat dibuka kembali setelah berakhir"
    ],
    "es": [
      "Obertura a contratiempo aumenta la VEL y el ATQ del personaje en la posición 1 del equipo",
      "Los enemigos en la zona tienen el ATQ reducido y la habilidad definitiva cura adicionalmente a todos los aliados mientras esté activa",
      "Aumenta el límite de acumulaciones de \"Flor abisal\". Solo se necesitan 2 para desplegar la zona y puede volver a desplegarse al terminar"
    ],
    "fr": [
      "Ouverture à contretemps augmente la VIT et l'ATQ du personnage en position 1 dans l'équipe",
      "Les ennemis dans la zone ont leur ATQ réduit et l'ultime soigne aussi tous les alliés lorsque la zone est active",
      "Augmente la limite de cumuls de « Fleur abyssale ». Il suffit de 2 cumuls pour déployer la zone et elle peut être redéployée à la fin"
    ],
    "de": [
      "Gegenzeit-Ouvertüre erhöht GES und ANG des Charakters auf Position 1 im Team",
      "Gegner in der Zone haben verringerten ANG, und der Ultimate heilt zusätzlich alle Verbündeten, solange die Zone aktiv ist",
      "Erhöht das Stapellimit von „Abgrundblume“. Nur 2 Stapel sind zum Auslösen der Zone nötig, und sie kann nach Ende erneut aktiviert werden"
    ],
    "ru": [
      "Увертюра против времени повышает СКР и силу атаки персонажа на 1-й позиции в отряде",
      "Сила атаки врагов в Зоне снижается, а Сверхспособность дополнительно лечит всех союзников при активной Зоне",
      "Увеличивает лимит уровней «Цветка бездны». Для активации Зоны нужно лишь 2 уровня, и её можно развернуть снова после окончания"
    ],
    "pt": [
      "Abertura Contratempo aumenta a VEL e o ATQ do personagem na posição 1 da equipe",
      "Inimigos na Zona têm o ATQ reduzido, e a Perícia Suprema também cura todos os aliados enquanto a Zona estiver ativa",
      "Aumenta o limite de acúmulos de \"Flor do Abismo\". Apenas 2 acúmulos são necessários para ativar a Zona e ela pode ser reativada ao terminar"
    ]
  },
  "1205": {
    "th": [
      "สกิลต่าง ๆ จะสร้าง DMG โดยอิงจาก HP สูงสุดแทน",
      "การโจมตีต่อเนื่องที่เกิดจากพรสวรรค์จะช่วยฟื้นฟูพลังงานเพิ่มเติม",
      "หลังจากใช้สกิลต่อสู้ จะเพิ่มโอกาสที่ศัตรูจะโจมตีตนเอง"
    ],
    "en": [
      "Abilities now deal DMG based on Max HP",
      "The Talent-triggered Follow-Up ATK additionally regenerates Energy",
      "After using Skill, increases this unit's Aggro Chance"
    ],
    "zh-CN": [
      "技能变为基于生命上限造成伤害",
      "天赋触发的追加攻击额外恢复能量",
      "使用战技后提升自身的受击概率"
    ],
    "zh-TW": [
      "技能傷害改為依據最大生命值計算",
      "天賦觸發的追加攻擊會額外回復能量",
      "施放戰技後提高自身的受擊機率"
    ],
    "ja": [
      "スキルダメージは最大HPを参照するようになる。",
      "天賦による追加攻撃はさらにEPを回復する。",
      "戦闘スキルを発動した後、自身の攻撃を受ける確率がアップする。"
    ],
    "ko": [
      "스킬이 HP 최대치를 기반으로 피해를 가한다",
      "특성으로 발동되는 추가 공격이 추가로 에너지를 회복한다",
      "전투 스킬 사용 후 자신의 피격 확률이 증가한다"
    ],
    "vi": [
      "Các kỹ năng giờ gây DMG dựa trên Giới Hạn HP",
      "Đòn Đánh Theo Sau từ Thiên Phú giúp hồi thêm Năng Lượng",
      "Sau khi dùng Chiến Kỹ, tăng tỷ lệ bị kẻ địch tấn công"
    ],
    "id": [
      "Kemampuan kini mengakibatkan DMG berdasarkan Max HP",
      "Follow-Up ATK yang dipicu oleh Talent memulihkan Energy tambahan",
      "Setelah menggunakan Skill, meningkatkan peluang unit ini menjadi target serangan"
    ],
    "es": [
      "Las habilidades ahora infligen daño basado en los PV máx.",
      "El ataque adicional activado por el talento regenera energía adicional",
      "Tras usar la habilidad básica, aumenta la probabilidad de que los enemigos ataquen a esta unidad"
    ],
    "fr": [
      "Les compétences infligent désormais des dégâts basés sur les PV max",
      "L'attaque de suivi déclenchée par le talent régénère de l'énergie supplémentaire",
      "Après utilisation de la compétence, augmente les chances que cette unité soit ciblée"
    ],
    "de": [
      "Fähigkeiten verursachen nun SCH basierend auf den max. HP",
      "Der durch das Talent ausgelöste Folgeangriff stellt zusätzliche Energie wieder her",
      "Erhöht nach Einsatz der Fertigkeit die Aggro-Chance dieser Einheit"
    ],
    "ru": [
      "Способности теперь наносят урон на основе макс. HP",
      "Бонус-атака от таланта дополнительно восстанавливает энергию",
      "После использования навыка повышается шанс стать целью вражеских атак"
    ],
    "pt": [
      "As habilidades agora causam Dano com base nos PV Máx.",
      "O Ataque Extra acionado pelo Talento regenera Energia adicional",
      "Após usar a Perícia, aumenta a chance desta unidade ser atacada"
    ]
  },
  "1212": {
    "th": [
      "สกิลต่าง ๆ จะสร้าง DMG โดยอิงจาก HP สูงสุดแทน",
      "เมื่อ HP ของเพื่อนร่วมทีมลดลง Jingliu จะเพิ่ม CRIT DMG และได้รับ \"Syzygy\"",
      "หลังจากเข้าสู่สถานะ \"Spectral Transmigration\" จะเพิ่มขีดจำกัด Syzygy และได้รับ \"Syzygy\" เพิ่มอีก 1 ชั้น"
    ],
    "en": [
      "Abilities now deal DMG based on Max HP",
      "When a teammate's HP gets reduced, Jingliu increases CRIT DMG, and gains \"Syzygy\"",
      "After entering the \"Spectral Transmigration\" state, increases Syzygy's stack limit and additionally gains 1 stack of \"Syzygy\""
    ],
    "zh-CN": [
      "技能变为基于生命上限造成伤害",
      "队友生命值降低时，镜流暴击伤害提高并获得【朔望】",
      "进入【转魄】状态后，【朔望】上限提高并额外获得1层【朔望】"
    ],
    "zh-TW": [
      "技能傷害改為依據最大生命值計算",
      "隊友生命值降低時，鏡流會提高暴擊傷害並獲得「朔望」",
      "進入「轉魄」狀態後，提高「朔望」疊層上限並額外獲得1層「朔望」"
    ],
    "ja": [
      "スキルダメージは最大HPを参照するようになる。",
      "自身以外の味方のHPが減った時、鏡流は会心ダメージがアップし、「朔望」を獲得する。",
      "「転魄」状態に入ると、「朔望」の上限がアップし、追加で1層獲得する。"
    ],
    "ko": [
      "스킬이 HP 최대치를 기반으로 피해를 가한다",
      "동료의 HP 감소 시, 경류의 치명타 피해가 증가하고 [삭망]을 획득한다",
      "[전백(轉魄)] 상태 진입 후 [삭망] 최대치가 증가하고 추가로 [삭망]을 1스택 획득한다"
    ],
    "vi": [
      "Các kỹ năng giờ gây DMG dựa trên Giới Hạn HP",
      "Khi HP của đồng đội giảm, Jingliu tăng Sát Thương Bạo Kích và nhận \"Sóc Vọng\"",
      "Sau khi vào trạng thái \"Chuyển Hồn\", tăng giới hạn tầng Sóc Vọng và nhận thêm 1 tầng"
    ],
    "id": [
      "Kemampuan kini mengakibatkan DMG berdasarkan Max HP",
      "Saat HP rekan setim berkurang, Jingliu meningkatkan CRIT DMG dan memperoleh \"Syzygy\"",
      "Setelah memasuki status \"Spectral Transmigration\", meningkatkan batas tumpukan Syzygy dan mendapat 1 tumpukan tambahan"
    ],
    "es": [
      "Las habilidades ahora infligen daño basado en los PV máx.",
      "Cuando bajan los PV de un aliado, Jingliu aumenta su Daño CRIT y obtiene \"Sizigia\"",
      "Al entrar en \"Transmigración espectral\", aumenta el límite de Sizigia y obtiene 1 acumulación adicional"
    ],
    "fr": [
      "Les compétences infligent désormais des dégâts basés sur les PV max",
      "Lorsque les PV d'un allié diminuent, Jingliu augmente ses DGT CRIT et obtient « Syzygie »",
      "En entrant en état « Transmigration spectrale », augmente la limite de Syzygie et en accorde 1 cumul supplémentaire"
    ],
    "de": [
      "Fähigkeiten verursachen nun SCH basierend auf den max. HP",
      "Sinken die HP eines Verbündeten, erhöht Jingliu ihren KRIT-SCH und erhält „Syzygie“",
      "Nach Eintritt in „Spektrale Transmigration“ steigt das Limit von Syzygie und sie erhält 1 zusätzlichen Stapel"
    ],
    "ru": [
      "Способности теперь наносят урон на основе макс. HP",
      "Когда HP союзника снижается, Цзинлю повышает крит. урон и получает «Сизигию»",
      "После входа в «Спектральное переселение» увеличивает лимит Сизигии и даёт 1 дополнительный уровень"
    ],
    "pt": [
      "As habilidades agora causam Dano com base nos PV Máx.",
      "Quando os PV de um aliado são reduzidos, Jingliu aumenta o Dano CRIT e ganha \"Sizígia\"",
      "Ao entrar no estado \"Transmigração Espectral\", aumenta o limite de Sizígia e concede 1 acúmulo adicional"
    ]
  },
  "1217": {
    "th": [
      "\"Divine Provision\" สามารถฟื้นฟู HP เพิ่มเติมให้กับเพื่อนร่วมทีมที่มีสัดส่วน HP ต่ำที่สุด",
      "เพิ่มระยะเวลาของ \"Divine Provision\" และท่าไม้ตายสามารถรีเฟรช \"Divine Provision\" ได้"
    ],
    "en": [
      "\"Divine Provision\" can additionally restore HP to the ally target with the lowest HP percentage.",
      "Increases the duration of \"Divine Provision\". Ultimate can refresh \"Divine Provision.\""
    ],
    "zh-CN": [
      "【禳命】可额外对生命值百分比最低的我方目标产生回复效果",
      "【禳命】持续时间增加，终结技可刷新【禳命】"
    ],
    "zh-TW": [
      "「禳命」可額外為當前生命值百分比最低的我方目標回復生命值",
      "延長「禳命」的持續時間，終結技可刷新「禳命」"
    ],
    "ja": [
      "「厄払い」は追加で残りHPの割合が最も低い味方のHPを回復させることができる。",
      "「厄払い」の継続時間延長。必殺技で「厄払い」をリセットできる。"
    ],
    "ko": [
      "[양명]은 추가로 HP 백분율이 가장 낮은 아군에게 회복 효과를 제공한다",
      "[양명] 지속 시간이 증가하고, 필살기 사용 시 [양명]을 갱신할 수 있다"
    ],
    "vi": [
      "\"Divine Provision\" có thể hồi thêm HP cho đồng minh có tỷ lệ HP thấp nhất",
      "Tăng thời gian duy trì của \"Divine Provision\"; Tuyệt Kỹ có thể làm mới \"Divine Provision\""
    ],
    "id": [
      "\"Divine Provision\" dapat memulihkan HP tambahan ke sekutu dengan persentase HP terendah",
      "Memperpanjang durasi \"Divine Provision\". Ultimate dapat menyegarkan \"Divine Provision\""
    ],
    "es": [
      "\"Provisión divina\" puede curar PV adicionales al aliado con el menor porcentaje de PV",
      "Aumenta la duración de \"Provisión divina\". La habilidad definitiva puede renovarla"
    ],
    "fr": [
      "« Providence divine » peut soigner en plus l'allié ayant le pourcentage de PV le plus bas",
      "Prolonge la durée de « Providence divine ». L'ultime peut la réinitialiser"
    ],
    "de": [
      "„Göttliche Vorsehung“ heilt zusätzlich den Verbündeten mit dem niedrigsten HP-Anteil",
      "Verlängert die Dauer von „Göttliche Vorsehung“. Der Ultimate kann sie erneuern"
    ],
    "ru": [
      "«Божественное провидение» дополнительно лечит союзника с наименьшей долей HP",
      "Увеличивает длительность «Божественного провидения». Сверхспособность может его обновлять"
    ],
    "pt": [
      "\"Provisão Divina\" pode curar PV adicionais ao aliado com a menor porcentagem de PV",
      "Aumenta a duração de \"Provisão Divina\". A Perícia Suprema pode renová-la"
    ]
  },
  "1222": {
    "th": [
      "Finality: Contra-Break: อัปเกรด Break DMG, Skill DMG, Ultimate DMG และ Talent DMG เป็น Contra-Break DMG",
      "Finality: Contra-Break: ท่าไม้ตายสามารถเพิ่มเอฟเฟกต์ทำลายล้างให้กับเพื่อนร่วมทีมได้",
      "Finality: Contra-Break: ขณะที่ \"Fuyuan\" อยู่ในสนาม หลังจากเพื่อนร่วมทีมโจมตี จะรักษาผู้โจมตีและเพื่อนร่วมทีมที่มีสัดส่วน HP ต่ำที่สุดเพิ่มเติม"
    ],
    "en": [
      "Finality: Contra-Break: Break DMG, Skill DMG, Ultimate DMG, and Talent DMG are upgraded to Contra-Break DMG.",
      "Finality: Contra-Break: Ultimate can increase Break Effect for allies.",
      "Finality: Contra-Break: While \"Fuyuan\" is on the field, after an ally uses an attack, additionally provides healing to the attacking ally and the ally target with the lowest HP percentage."
    ],
    "zh-CN": [
      "终末•逆击破：击破伤害、战技、终结技、天赋的伤害升级为逆击破伤害",
      "终末•逆击破：终结技可以使我方的击破特攻提高",
      "终末•逆击破：【浮元】在场时，我方施放攻击后可额外对施放攻击者和生命值百分比最低的我方目标产生回复效果"
    ],
    "zh-TW": [
      "終末：逆擊破：擊破傷害、戰技傷害、終結技傷害與天賦傷害升級為逆擊破傷害",
      "終末：逆擊破：終結技可提高我方目標的擊破特攻",
      "終末：逆擊破：「浮元」在場時，隊友發動攻擊後，額外為攻擊者與當前生命值百分比最低的我方目標回復生命值"
    ],
    "ja": [
      "終焉・逆撃破：弱点撃破ダメージ、戦闘スキルダメージ、必殺技ダメージ、天賦によるダメージが逆撃破ダメージにランクアップする。",
      "終焉・逆撃破：必殺技で味方の撃破特効をアップできる。",
      "終焉・逆撃破：「浮元」がフィールド上にいる時、味方が攻撃を行った後、攻撃を行った味方と残りHPの割合が最も低い味方に追加で回復効果を発動する。"
    ],
    "ko": [
      "종말•역격파: 격파 피해, 전투 스킬, 필살기, 특성의 피해가 역격파 피해로 업그레이드된다",
      "종말•역격파: 필살기로 아군의 격파 특수효과를 증가시킬 수 있다",
      "종말•역격파: [부원]이 필드에 있을 시, 아군이 공격을 발동한 후 추가로 공격을 발동한 목표와 HP 백분율이 가장 낮은 아군에게 회복 효과를 생성한다"
    ],
    "vi": [
      "Finality: Contra-Break: Sát thương Phá Vỡ, Chiến Kỹ, Tuyệt Kỹ và Thiên Phú được nâng cấp thành Contra-Break DMG",
      "Finality: Contra-Break: Tuyệt Kỹ có thể tăng Tấn Công Kích Phá cho đồng minh",
      "Finality: Contra-Break: Khi \"Fuyuan\" ở trên sân, sau khi đồng minh tấn công sẽ hồi thêm HP cho người tấn công và đồng minh có tỷ lệ HP thấp nhất"
    ],
    "id": [
      "Finality: Contra-Break: Break DMG, Skill DMG, Ultimate DMG, dan Talent DMG ditingkatkan menjadi Contra-Break DMG",
      "Finality: Contra-Break: Ultimate dapat meningkatkan Break Effect untuk sekutu",
      "Finality: Contra-Break: Saat \"Fuyuan\" di arena, setelah sekutu menyerang akan memulihkan HP tambahan untuk penyerang dan sekutu dengan persentase HP terendah"
    ],
    "es": [
      "Finalidad: Contra-Ruptura: el daño de Ruptura, habilidad básica, definitiva y talento mejora a daño de Contra-Ruptura",
      "Finalidad: Contra-Ruptura: la habilidad definitiva aumenta el Efecto de ruptura de los aliados",
      "Finalidad: Contra-Ruptura: mientras \"Fuyuan\" está en el campo, cuando un aliado ataca cura además al atacante y al aliado con menos porcentaje de PV"
    ],
    "fr": [
      "Finalité : Contre-Rupture : les DGT de Rupture, compétence, ultime et talent deviennent des DGT de Contre-Rupture",
      "Finalité : Contre-Rupture : l'ultime augmente l'Effet de Rupture des alliés",
      "Finalité : Contre-Rupture : tant que « Fuyuan » est sur le terrain, après une attaque alliée, soigne aussi l'attaquant et l'allié au pourcentage de PV le plus bas"
    ],
    "de": [
      "Finalität: Konter-Bruch: Bruch-SCH, Fertigkeits-, Ultimate- und Talent-SCH werden zu Konter-Bruch-SCH aufgewertet",
      "Finalität: Konter-Bruch: Der Ultimate erhöht den Brucheffekt der Verbündeten",
      "Finalität: Konter-Bruch: Solange „Fuyuan“ auf dem Feld ist, heilt nach einem Angriff eines Verbündeten zusätzlich den Angreifer und den Verbündeten mit dem niedrigsten HP-Anteil"
    ],
    "ru": [
      "Финальность: Контр-пробитие: урон пробития, навыка, сверхспособности и таланта улучшается до урона контр-пробития",
      "Финальность: Контр-пробитие: сверхспособность повышает эффект пробития союзников",
      "Финальность: Контр-пробитие: пока «Фуюань» на поле, после атаки союзника дополнительно лечит атакующего и союзника с наименьшим % HP"
    ],
    "pt": [
      "Finalidade: Contra-Quebra: Dano de Quebra, Perícia, Suprema e Talento são aprimorados para Dano de Contra-Quebra",
      "Finalidade: Contra-Quebra: a Perícia Suprema aumenta o Efeito de Quebra dos aliados",
      "Finalidade: Contra-Quebra: enquanto \"Fuyuan\" estiver em campo, após um aliado atacar cura também o atacante e o aliado com menor % de PV"
    ]
  },
  "1306": {
    "th": [
      "เพิ่มจำนวนแต้มสกิลต่อสู้ที่ฟื้นฟูจากท่าไม้ตาย และสามารถเก็บสำรองไว้ชั่วคราวได้เมื่อเกินขีดจำกัด",
      "เมื่อเพื่อนร่วมทีมใช้แต้มสกิลต่อสู้ จะฟื้นฟูพลังงานให้ Sparkle และเพิ่ม DMG ที่ศัตรูทั้งหมดได้รับ"
    ],
    "en": [
      "Increases the amount of Skill Points recovered by Ultimate and allows them to be temporarily stored when overflowing",
      "When an ally consumes Skill Points, regenerates Energy for Sparkle and increases DMG taken by all enemies"
    ],
    "zh-CN": [
      "终结技恢复的战技点提高并可以在溢出时临时储存",
      "我方消耗战技点时，可以使花火恢复能量并使敌方全体受到的伤害提高"
    ],
    "zh-TW": [
      "增加終結技回復的戰技點數量，溢出時可暫存",
      "隊友消耗戰技點時，為花火回復能量並提高敵方全體受到的傷害"
    ],
    "ja": [
      "必殺技のSP回復量がアップし、上限を超えた分は一時的にストックされる。",
      "味方がSPを消費すると、花火のEPを回復し、敵全体の受けるダメージをアップさせる。"
    ],
    "ko": [
      "필살기로 회복하는 전투 스킬 포인트가 증가하며, 초과 시 임시로 저장할 수 있다",
      "아군이 전투 스킬 포인트 소모 시 스파클이 에너지를 회복하고 모든 적이 받는 피해를 증가시킨다"
    ],
    "vi": [
      "Tăng số Điểm Chiến Kỹ hồi từ Tuyệt Kỹ và cho phép lưu tạm thời khi tràn",
      "Khi đồng minh tiêu hao Điểm Chiến Kỹ, hồi Năng Lượng cho Sparkle và tăng DMG toàn bộ kẻ địch phải chịu"
    ],
    "id": [
      "Meningkatkan jumlah Skill Point yang dipulihkan oleh Ultimate dan memungkinkan penyimpanan sementara saat berlebih",
      "Saat sekutu menggunakan Skill Point, memulihkan Energy untuk Sparkle dan meningkatkan DMG yang diterima semua musuh"
    ],
    "es": [
      "Aumenta los pts. de habilidad básica que recupera la habilidad definitiva y permite almacenarlos temporalmente si se desbordan",
      "Cuando un aliado consume pts. de habilidad básica, regenera energía para Sparkle y aumenta el daño que reciben todos los enemigos"
    ],
    "fr": [
      "Augmente le nombre de points de compétence récupérés par l'ultime et permet de les stocker temporairement en cas de surplus",
      "Lorsqu'un allié consomme des points de compétence, régénère l'énergie de Sparkle et augmente les dégâts subis par tous les ennemis"
    ],
    "de": [
      "Erhöht die durch den Ultimate wiederhergestellten Fertigkeitspunkte und erlaubt deren Zwischenspeicherung bei Überlauf",
      "Verbraucht ein Verbündeter Fertigkeitspunkte, erhält Sparkle Energie und alle Gegner erleiden erhöhten SCH"
    ],
    "ru": [
      "Увеличивает число очков навыков, восстанавливаемых сверхспособностью, и временно сохраняет избыток",
      "Когда союзник тратит очки навыков, восстанавливает энергию Искорки и повышает урон, получаемый всеми врагами"
    ],
    "pt": [
      "Aumenta os Pontos de Perícia recuperados pela Perícia Suprema e permite armazená-los temporariamente se excederem o limite",
      "Quando um aliado consome Pontos de Perícia, regenera Energia para Sparkle e aumenta o Dano recebido por todos os inimigos"
    ]
  },
  "1307": {
    "th": [
      "\"Arcana\" สามารถนำจำนวนชั้นที่เกินขีดจำกัดสูงสุดมาคำนวณได้ และจะคงจำนวนชั้นไว้ครึ่งหนึ่งเมื่อรีเซ็ต",
      "\"Arcana\" สามารถสะสมชั้นได้เร็วยิ่งขึ้น",
      "สามารถเพิ่ม DMG ที่เพื่อนร่วมทีมทั้งหมดสร้างได้"
    ],
    "en": [
      "\"Arcana\" can take into calculation stacks exceeding the maximum limit, and retains half of its stacks upon reset.",
      "\"Arcana\" can stack more quickly",
      "Can increase DMG dealt by all allies"
    ],
    "zh-CN": [
      "【奥迹】可以结算超出上限的层数，重置时保留一半层数",
      "【奥迹】层数可以更快叠加",
      "可以使我方全体造成的伤害提高"
    ],
    "zh-TW": [
      "「奧跡」可將超出上限的層數納入計算，且重置時保留一半層數",
      "「奧跡」的疊層速度加快",
      "可提高我方全體造成的傷害"
    ],
    "ja": [
      "「アルカナ」の上限を超えた分の層数も計算される。リセットされる時に層数の半分が保留される。",
      "「アルカナ」の層数をより早く累積できる。",
      "味方全体の与ダメージをアップできる。"
    ],
    "ko": [
      "[아르카나]는 최대치를 초과한 스택 수를 결산할 수 있으며, 초기화 시 스택 수의 절반을 유지한다",
      "[아르카나] 스택 수가 더 빠르게 중첩된다",
      "모든 아군이 가하는 피해를 증가시킨다"
    ],
    "vi": [
      "\"Arcana\" có thể tính cả số tầng vượt giới hạn tối đa và giữ lại một nửa số tầng khi đặt lại",
      "\"Arcana\" tích tầng nhanh hơn",
      "Có thể tăng DMG toàn bộ đồng minh gây ra"
    ],
    "id": [
      "\"Arcana\" dapat menghitung tumpukan yang melebihi batas maksimum dan mempertahankan setengahnya saat direset",
      "\"Arcana\" dapat menumpuk lebih cepat",
      "Dapat meningkatkan DMG yang diakibatkan semua sekutu"
    ],
    "es": [
      "\"Arcano\" puede calcular acumulaciones que superen el límite máximo y conserva la mitad al reiniciarse",
      "\"Arcano\" se acumula más rápido",
      "Puede aumentar el daño que infligen todos los aliados"
    ],
    "fr": [
      "« Arcanes » peut prendre en compte les cumuls dépassant la limite maximale et en conserve la moitié à la réinitialisation",
      "« Arcanes » se cumule plus rapidement",
      "Peut augmenter les dégâts infligés par tous les alliés"
    ],
    "de": [
      "„Arcana“ kann Stapel über dem Maximum einberechnen und behält beim Zurücksetzen die Hälfte",
      "„Arcana“ stapelt sich schneller",
      "Kann den von allen Verbündeten verursachten SCH erhöhen"
    ],
    "ru": [
      "«Аркана» учитывает уровни сверх максимального лимита и сохраняет половину при сбросе",
      "«Аркана» накапливается быстрее",
      "Может повышать урон, наносимый всеми союзниками"
    ],
    "pt": [
      "\"Arcana\" pode contabilizar acúmulos acima do limite máximo e mantém metade deles ao reiniciar",
      "\"Arcana\" acumula mais rapidamente",
      "Pode aumentar o Dano causado por todos os aliados"
    ]
  },
  "1310": {
    "th": [
      "สกิลต่อสู้เสริมพลังสามารถสร้างจุดอ่อนธาตุไฟให้กับเป้าหมายทั้งหมดที่ถูกโจมตี",
      "การทำลายจุดอ่อนของศัตรูจะช่วยยืดระยะเวลาของสถานะ Complete Combustion"
    ],
    "en": [
      "Enhanced Skill can induce Fire Weakness to all attack targets",
      "Causing Weakness Break in enemies extends the duration of the Complete Combustion state"
    ],
    "zh-CN": [
      "强化战技可以为所有攻击目标添加火属性弱点",
      "击破敌人可以延长「完全燃烧」状态持续时间"
    ],
    "zh-TW": [
      "強化戰技可使所有攻擊目標陷入火屬性弱點",
      "使敵方目標陷入弱點擊破狀態時，可延長「完全燃燒」的持續時間"
    ],
    "ja": [
      "強化戦闘スキルは、すべての攻撃ターゲットに炎属性の弱点を付与する。",
      "敵を弱点撃破すると、「完全燃焼」状態の継続時間を延長できる。"
    ],
    "ko": [
      "강화된 전투 스킬은 모든 공격 목표에게 화염 속성 약점을 부여할 수 있다",
      "적을 격파하면 「완전연소」 상태 지속 시간이 연장된다"
    ],
    "vi": [
      "Chiến Kỹ Cường Hóa có thể gắn Điểm Yếu Hỏa cho tất cả mục tiêu bị tấn công",
      "Phá Vỡ Điểm Yếu của kẻ địch sẽ kéo dài thời gian trạng thái Complete Combustion"
    ],
    "id": [
      "Enhanced Skill dapat memberikan Fire Weakness pada semua target serangan",
      "Menyebabkan Weakness Break pada musuh memperpanjang durasi status Complete Combustion"
    ],
    "es": [
      "La habilidad básica potenciada puede aplicar debilidad de Fuego a todos los objetivos atacados",
      "Causar Ruptura de Debilidad a los enemigos prolonga la duración del estado Combustión completa"
    ],
    "fr": [
      "La compétence renforcée peut appliquer la faiblesse au Feu à toutes les cibles attaquées",
      "Infliger une Rupture de faiblesse prolonge la durée de l'état Combustion complète"
    ],
    "de": [
      "Die verstärkte Fertigkeit fügt allen Angriffszielen Feuer-Schwäche hinzu",
      "Schwächebruch bei Gegnern verlängert die Dauer von Vollständige Verbrennung"
    ],
    "ru": [
      "Усиленный навык может накладывать огненную уязвимость на все атакуемые цели",
      "Пробитие уязвимости врагов продлевает длительность состояния Полного сгорания"
    ],
    "pt": [
      "A Perícia Aprimorada pode aplicar Fraqueza a Fogo em todos os alvos atacados",
      "Causar Quebra de Fraqueza nos inimigos estende a duração do estado Combustão Completa"
    ]
  },
  "1315": {
    "th": [
      "Finality: Contra-Break: อัปเกรด Break DMG, Enhanced Basic ATK DMG และ Ultimate DMG เป็น Contra-Break DMG",
      "เมื่อกำจัดศัตรูหรือทำลายจุดอ่อน จะได้รับ \"Pocket Trickshot\" และเมื่อเกินขีดจำกัดจะเพิ่ม SPD และ DMG ของการโจมตีปกติเสริมพลังครั้งถัดไป",
      "ท่าไม้ตายทำให้ศัตรูในการต่อสู้มีจุดอ่อนกายภาพตลอดเวลาเป็นจำนวนเทิร์นที่กำหนด"
    ],
    "en": [
      "Finality: Contra-Break: Break DMG, Enhanced Basic ATK DMG, and Ultimate DMG are upgraded to Contra-Break DMG.",
      "When an enemy target is defeated or their Weakness is Broken, gains \"Pocket Trickshot.\" Increases SPD and DMG of the next Enhanced Basic ATK when overflowing.",
      "Ultimate causes enemies in this battle to always have Physical Weakness, lasting for a certain number of turns."
    ],
    "zh-CN": [
      "终末•逆击破：击破伤害、强化普攻和终结技的伤害升级为逆击破伤害",
      "敌方目标被消灭或弱点被击破时，获得【优势口袋】。溢出时可提高速度和下一次强化普攻的伤害",
      "终结技使本场战斗的敌人始终拥有物理属性弱点，持续一定回合"
    ],
    "zh-TW": [
      "終末：逆擊破：擊破傷害、強化普攻傷害與終結技傷害升級為逆擊破傷害",
      "消滅敵方目標或擊破其弱點時獲得「優勢口袋」，溢出時提高下一次強化普攻的速度與傷害",
      "終結技使戰鬥中的敵方目標在數回合內始終具有物理弱點"
    ],
    "ja": [
      "終焉・逆撃破：弱点撃破ダメージ、強化通常攻撃および必殺技のダメージが逆撃破ダメージにランクアップする。",
      "敵が倒された時、または弱点撃破された時、ブートヒルが「ポケットアドバンテージ」を獲得する。獲得した「ポケットアドバンテージ」が上限を超えた場合、自身の速度と次の強化通常攻撃のダメージがアップする。",
      "必殺技を発動すると、この戦闘中の敵は常に物理属性弱点を持つ、一定ターン継続。"
    ],
    "ko": [
      "종말•역격파: 격파 피해, 강화된 일반 공격 및 필살기 피해가 역격파 피해로 업그레이드된다",
      "적이 처치되거나 약점이 격파될 시 [포켓 어드벤티지]를 획득한다. 초과 시 속도와 다음 강화된 일반 공격의 피해가 증가한다",
      "필살기는 이번 전투의 적이 일정 턴 동안 항상 물리 속성 약점을 보유하게 한다"
    ],
    "vi": [
      "Finality: Contra-Break: Sát thương Phá Vỡ, Tấn Công Thường Cường Hóa và Tuyệt Kỹ được nâng cấp thành Contra-Break DMG",
      "Khi hạ gục kẻ địch hoặc Phá Vỡ Điểm Yếu sẽ nhận \"Pocket Trickshot\"; khi tràn sẽ tăng SPD và DMG của đòn Tấn Công Thường Cường Hóa tiếp theo",
      "Tuyệt Kỹ khiến kẻ địch trong trận luôn mang Điểm Yếu Vật Lý trong một số lượt nhất định"
    ],
    "id": [
      "Finality: Contra-Break: Break DMG, Enhanced Basic ATK DMG, dan Ultimate DMG ditingkatkan menjadi Contra-Break DMG",
      "Saat mengalahkan musuh atau memecahkan Weakness, memperoleh \"Pocket Trickshot\". Meningkatkan SPD dan DMG Enhanced Basic ATK berikutnya saat berlebih",
      "Ultimate membuat musuh dalam pertempuran selalu memiliki Physical Weakness selama beberapa giliran"
    ],
    "es": [
      "Finalidad: Contra-Ruptura: el daño de Ruptura, ATQ básico potenciado y habilidad definitiva mejora a daño de Contra-Ruptura",
      "Al derrotar a un enemigo o romper su debilidad obtiene \"Truco de bolsillo\". Al desbordar aumenta la VEL y el daño del siguiente ATQ básico potenciado",
      "La habilidad definitiva hace que los enemigos siempre tengan debilidad Física durante varios turnos"
    ],
    "fr": [
      "Finalité : Contre-Rupture : les DGT de Rupture, ATQ de base renforcée et ultime deviennent des DGT de Contre-Rupture",
      "Vaincre un ennemi ou briser sa faiblesse octroie « Avantage en poche ». En cas de surplus, augmente la VIT et les DGT de la prochaine ATQ de base renforcée",
      "L'ultime inflige en permanence la faiblesse Physique aux ennemis pendant plusieurs tours"
    ],
    "de": [
      "Finalität: Konter-Bruch: Bruch-SCH, verstärkter Standardangriff und Ultimate werden zu Konter-Bruch-SCH aufgewertet",
      "Besiegen oder Schwächebruch gewährt „Taschenass“. Bei Überlauf steigen GES und SCH des nächsten verstärkten Standardangriffs",
      "Der Ultimate sorgt dafür, dass Gegner für eine bestimmte Anzahl von Zügen immer Physisch-Schwäche besitzen"
    ],
    "ru": [
      "Финальность: Контр-пробитие: урон пробития, усиленной базовой атаки и сверхспособности улучшается до урона контр-пробития",
      "При победе или пробитии уязвимости получает «Карманный трюк». При избытке повышает СКР и урон следующей усиленной базовой атаки",
      "Сверхспособность даёт врагам постоянную физическую уязвимость на определённое число ходов"
    ],
    "pt": [
      "Finalidade: Contra-Quebra: Dano de Quebra, ATQ Básico Aprimorado e Perícia Suprema são aprimorados para Dano de Contra-Quebra",
      "Ao derrotar um inimigo ou Quebrar sua Fraqueza ganha \"Truque de Bolso\". Ao exceder aumenta a VEL e o Dano do próximo ATQ Básico Aprimorado",
      "A Perícia Suprema faz com que os inimigos tenham sempre Fraqueza Física por alguns turnos"
    ]
  },
  "1317": {
    "th": [
      "Finality: Contra-Break: DMG จากการโจมตีปกติเสริมพลังถูกอัปเกรดเป็น Contra-Break DMG และเมื่อใช้จะได้รับ Charge เพิ่มทันที",
      "เมื่อได้รับ Charge จะเพิ่มเอฟเฟกต์ทำลายล้างและมอบโบนัส Contra-Break DMG แบบซ้อนทับได้",
      "เพิ่ม Charge สูงสุดเป็น 20 แต้ม และเพิ่ม CRIT Rate กับ CRIT DMG อย่างมากระหว่างอยู่ในสถานะ \"Sealform\""
    ],
    "en": [
      "Finality: Contra-Break: DMG dealt by Enhanced Basic ATK is upgraded to Contra-Break DMG. Using Enhanced Basic ATK immediately grants extra Charge points.",
      "When gaining Charge points, increases Break Effect and grants a stackable Contra-Break DMG Boost.",
      "Increases max Charge to 20 points, and greatly increases CRIT Rate and CRIT DMG during \"Sealform.\""
    ],
    "zh-CN": [
      "终末•逆击破：强化普攻的伤害升级为逆击破伤害，施放强化普攻时立即获得额外充能点数",
      "获得充能点数时，提高击破特攻并获得逆击破伤害加成，可叠加",
      "充能上限提高到20点，【结印】期间大幅提高暴击率和暴击伤害"
    ],
    "zh-TW": [
      "終末：逆擊破：強化普攻傷害升級為逆擊破傷害，施放後立即獲得額外充能",
      "獲得充能時提高擊破特攻並賦予可疊加的逆擊破傷害提升",
      "充能上限提高至20點，且在「結印」狀態下大幅提高暴擊率與暴擊傷害"
    ],
    "ja": [
      "終焉・逆撃破：強化通常攻撃のダメージが逆撃破ダメージにアップグレードし、強化通常攻撃発動時に即座に追加のチャージを獲得する。",
      "チャージを獲得した時、撃破特効がアップし、逆撃破ダメージアップ効果を獲得する、この効果は累積できる。",
      "チャージ上限が20にアップし、「結印」状態で会心率と会心ダメージが大幅にアップする。"
    ],
    "ko": [
      "종말•역격파: 강화된 일반 공격의 피해가 역격파 피해로 업그레이드되며, 강화된 일반 공격 발동 시 즉시 추가 충전 포인트를 획득한다",
      "충전 포인트 획득 시 격파 특수효과가 증가하고 역격파 피해 보너스를 획득한다, 해당 효과는 중첩 가능하다",
      "충전 상한이 20pt로 증가하고, [결인] 동안 치명타 확률 및 치명타 피해가 대폭 증가한다"
    ],
    "vi": [
      "Finality: Contra-Break: DMG của Tấn Công Thường Cường Hóa được nâng cấp thành Contra-Break DMG và nhận ngay thêm điểm Charge khi dùng",
      "Khi nhận Charge, tăng Tấn Công Kích Phá và cộng dồn Contra-Break DMG Boost",
      "Tăng tối đa Charge lên 20 điểm và tăng mạnh Tỷ Lệ / Sát Thương Bạo Kích khi ở trạng thái \"Sealform\""
    ],
    "id": [
      "Finality: Contra-Break: DMG dari Enhanced Basic ATK ditingkatkan menjadi Contra-Break DMG dan langsung memberi poin Charge tambahan",
      "Saat memperoleh Charge, meningkatkan Break Effect dan memberi Contra-Break DMG Boost yang dapat ditumpuk",
      "Meningkatkan maks Charge menjadi 20 poin dan meningkatkan CRIT Rate serta CRIT DMG secara besar selama \"Sealform\""
    ],
    "es": [
      "Finalidad: Contra-Ruptura: el daño del ATQ básico potenciado mejora a daño de Contra-Ruptura y otorga puntos de Carga extra al instante",
      "Al obtener Carga aumenta el Efecto de ruptura y otorga un aumento acumulable de daño de Contra-Ruptura",
      "Aumenta la Carga máx. a 20 puntos y aumenta enormemente la Prob. CRIT y el Daño CRIT durante \"Sello\""
    ],
    "fr": [
      "Finalité : Contre-Rupture : les DGT de l'ATQ de base renforcée deviennent des DGT de Contre-Rupture et accordent immédiatement des points de Charge supplémentaires",
      "Obtenir de la Charge augmente l'Effet de Rupture et confère un bonus cumulable de DGT de Contre-Rupture",
      "Augmente la Charge max à 20 points et augmente fortement le Taux CRIT et les DGT CRIT sous « Forme scellée »"
    ],
    "de": [
      "Finalität: Konter-Bruch: Der SCH des verstärkten Standardangriffs wird zu Konter-Bruch-SCH aufgewertet und gewährt sofort zusätzliche Aufladung",
      "Beim Erhalten von Aufladung steigen Brucheffekt und ein stapelbarer Konter-Bruch-SCH-Bonus",
      "Erhöht die max. Aufladung auf 20 Punkte und steigert KRIT-Rate sowie KRIT-SCH während „Siegelform“ stark"
    ],
    "ru": [
      "Финальность: Контр-пробитие: урон усиленной базовой атаки улучшается до урона контр-пробития и сразу даёт дополнительные очки Заряда",
      "При получении Заряда повышает эффект пробития и даёт складывающийся бонус урона контр-пробития",
      "Увеличивает макс. Заряд до 20 очков и сильно повышает шанс крит. попадания и крит. урон во время «Формы печати»"
    ],
    "pt": [
      "Finalidade: Contra-Quebra: o Dano do ATQ Básico Aprimorado vira Dano de Contra-Quebra e concede pontos de Carga extras imediatamente",
      "Ao ganhar Carga aumenta o Efeito de Quebra e concede um bônus acumulável de Dano de Contra-Quebra",
      "Aumenta a Carga máx. para 20 pontos e aumenta muito a Taxa CRIT e o Dano CRIT durante \"Forma do Selo\""
    ]
  }
};

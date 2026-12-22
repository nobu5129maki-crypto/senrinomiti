/**
 * 有名観光地カタログ（日本・海外の定番スポット）
 */

export const FAMOUS_SPOT_ENTRIES = [
  // ── 日本：テーマパーク・エンタメ ──
  { id: 'tokyo-disneysea', name: '東京ディズニーシー', lat: 35.6267, lng: 139.8833, mode: 'japan', img: 'tokyoDisneysea', aliases: ['ディズニーシー', 'TDS', 'tds', 'disney sea'] },
  { id: 'usj', name: 'ユニバーサル・スタジオ・ジャパン', lat: 34.6654, lng: 135.4323, mode: 'japan', img: 'usj', aliases: ['USJ', 'usj', 'ユニバ', '大阪USJ'] },
  { id: 'fuji-q-highland', name: '富士急ハイランド', lat: 35.4883, lng: 138.7808, mode: 'japan', img: 'fujiQHighland', aliases: ['富士急', 'ふじきゅう', 'FUJI-Q'] },
  { id: 'huis-ten-bosch', name: 'ハウステンボス', lat: 33.0872, lng: 129.7878, mode: 'japan', img: 'huisTenBosch', aliases: ['HUIS TEN BOSCH', '長崎テーマパーク'] },
  { id: 'legoland-japan', name: 'レゴランド・ジャパン', lat: 35.0506, lng: 136.8842, mode: 'japan', img: 'legolandJapan', aliases: ['レゴランド', '名古屋レゴ'] },

  // ── 日本：東京・関東 ──
  { id: 'imperial-palace', name: '皇居', lat: 35.6852, lng: 139.7528, mode: 'japan', img: 'imperialPalace', aliases: ['東京皇居', '皇居外苑', 'こうきょ'] },
  { id: 'ueno-park', name: '上野公園', lat: 35.7145, lng: 139.7733, mode: 'japan', img: 'uenoPark', aliases: ['上野', 'うえの', '上野動物園'] },
  { id: 'shinjuku-gyoen', name: '新宿御苑', lat: 35.6852, lng: 139.7100, mode: 'japan', img: 'shinjukuGyoen', aliases: ['新宿', 'しんじゅくぎょえん'] },
  { id: 'roppongi-hills', name: '六本木ヒルズ', lat: 35.6605, lng: 139.7293, mode: 'japan', img: 'roppongiHills', aliases: ['六本木', 'ろっぽんぎ', '森美術館'] },
  { id: 'odaiba', name: 'お台場', lat: 35.6298, lng: 139.7756, mode: 'japan', img: 'odaiba', aliases: ['台場', 'おだいば', 'レインボーブリッジ', '自由の女神像'] },
  { id: 'shibuya-scramble', name: '渋谷スクランブル交差点', lat: 35.6595, lng: 139.7004, mode: 'japan', img: 'shibuyaScramble', aliases: ['渋谷', 'しぶや', 'ハチ公'] },
  { id: 'harajuku', name: '原宿', lat: 35.6702, lng: 139.7027, mode: 'japan', img: 'harajuku', aliases: ['竹下通り', 'はらじゅく', '表参道'] },
  { id: 'tokyo-dome', name: '東京ドーム', lat: 35.7056, lng: 139.7519, mode: 'japan', img: 'tokyoDome', aliases: ['後楽園', 'とうきょうドーム'] },
  { id: 'toyosu-market', name: '豊洲市場', lat: 35.6457, lng: 139.7856, mode: 'japan', img: 'toyosuMarket', aliases: ['築地', 'つきじ', '豊洲'] },
  { id: 'national-stadium', name: '国立競技場', lat: 35.6797, lng: 139.7106, mode: 'japan', img: 'nationalStadium', aliases: ['新国立競技場', 'ジャパン国立スタジアム'] },
  { id: 'yokohama-landmark', name: '横浜ランドマークタワー', lat: 35.4547, lng: 139.6317, mode: 'japan', img: 'yokohamaLandmark', aliases: ['横浜ランドマーク', 'みなとみらい'] },
  { id: 'yokohama-chinatown', name: '横浜中華街', lat: 35.4427, lng: 139.6455, mode: 'japan', img: 'yokohamaChinatown', aliases: ['中華街', 'よこはまちゅうかがい'] },
  { id: 'kamakura', name: '鎌倉', lat: 35.3192, lng: 139.5467, mode: 'japan', img: 'kamakura', aliases: ['鎌倉市', 'かまくら', '鶴岡八幡宮'] },
  { id: 'hakone-ropeway', name: '大涌谷', lat: 35.2431, lng: 139.0197, mode: 'japan', img: 'hakoneRopeway', aliases: ['箱根', 'はこね', '箱根ロープウェイ', '黒たまご'] },
  { id: 'nikko-city', name: '日光', lat: 36.7500, lng: 139.6167, mode: 'japan', img: 'nikkoToshogu', aliases: ['にっこう', '日光市'] },

  // ── 日本：中部（地図掲載の名所・新規） ──
  { id: 'yahiko-jinja', name: '弥彦神社', lat: 37.7067, lng: 138.8260, mode: 'japan', img: 'yahikoJinja', aliases: ['彌彦神社', 'いやひこじんじゃ', '新潟'], food: 'お米', desc: '越後一の宮・弥彦神社に到着！' },
  { id: 'sado-kinzan', name: '佐渡金山', lat: 38.0420, lng: 138.2591, mode: 'japan', img: 'sadoKinzan', aliases: ['佐渡金銀山', 'さどきんざん', '新潟'], food: 'お米', desc: '世界遺産・佐渡金山に到着！' },
  { id: 'gokayama', name: '五箇山', lat: 36.4060, lng: 136.9300, mode: 'japan', img: 'gokayama', aliases: ['ごかやま', '合掌造り', '富山'], food: 'ますのすし', desc: '世界遺産・五箇山の合掌集落に到着！' },
  { id: 'mikata-goko', name: '三方五湖', lat: 35.5722, lng: 135.8844, mode: 'japan', img: 'mikataGoko', aliases: ['みかたごこ', '福井'], food: '越前ガニ', desc: 'レインボーラインの三方五湖に到着！' },
  { id: 'gero-onsen', name: '下呂温泉', lat: 35.8089, lng: 137.2436, mode: 'japan', img: 'geroOnsen', aliases: ['げろおんせん', '岐阜'], food: '飛騨牛', desc: '三名泉・下呂温泉に到着！' },
  { id: 'lake-yamanaka', name: '山中湖', lat: 35.4167, lng: 138.8750, mode: 'japan', img: 'lakeYamanaka', aliases: ['やまなかこ', '富士五湖', '山梨'], food: 'ほうとう', desc: '富士五湖・山中湖に到着！' },
  { id: 'hamana-ko', name: '浜名湖', lat: 34.7411, lng: 137.5697, mode: 'japan', img: 'hamanaKo', aliases: ['はまなこ', '静岡'], food: 'お茶', desc: 'うなぎの浜名湖に到着！' },
  { id: 'atsuta-jingu', name: '熱田神宮', lat: 35.1274, lng: 136.9087, mode: 'japan', img: 'atsutaJingu', aliases: ['あつたじんぐう', '名古屋', '愛知'], food: 'ういろう', desc: '草薙剣の社・熱田神宮に到着！' },

  // ── 日本：関東（地図掲載の名所・新規） ──
  { id: 'tomioka-silk-mill', name: '富岡製糸場', lat: 36.2553, lng: 138.8878, mode: 'japan', img: 'tomiokaSilkMill', aliases: ['とみおかせいしじょう', '富岡', '群馬'], food: 'こんにゃく', desc: '世界遺産・日本初の近代製糸工場・富岡製糸場に到着！' },
  { id: 'nasu-kogen', name: '那須高原', lat: 37.1097, lng: 140.0012, mode: 'japan', img: 'nasuKogen', aliases: ['なすこうげん', '那須', '栃木'], food: '餃子', desc: '那須岳のふもと・那須高原に到着！' },
  { id: 'kairakuen-garden', name: '偕楽園', lat: 36.3731, lng: 140.4561, mode: 'japan', img: 'kairakuen', aliases: ['かいらくえん', '水戸', '茨城'], food: '納豆', desc: '日本三名園・偕楽園に到着！' },
  { id: 'kasumigaura', name: '霞ヶ浦', lat: 36.0500, lng: 140.3833, mode: 'japan', img: 'kasumigaura', aliases: ['かすみがうら', '霞ケ浦', '茨城'], food: '納豆', desc: '日本第二の湖・霞ヶ浦に到着！' },
  { id: 'nagatoro-keikoku', name: '長瀞渓谷', lat: 36.0918, lng: 139.1170, mode: 'japan', img: 'nagatoroKeikoku', aliases: ['ながとろ', '岩畳', '秩父', '埼玉'], food: '草加せんべい', desc: '岩畳と荒川の名勝・長瀞渓谷に到着！' },
  { id: 'mitsumine-jinja', name: '三峯神社', lat: 35.9254, lng: 138.9304, mode: 'japan', img: 'mitsumineJinja', aliases: ['みつみねじんじゃ', '秩父', '埼玉'], food: '草加せんべい', desc: '三峰山の奥宮・三峯神社に到着！' },
  { id: 'kujukuri-hama', name: '九十九里浜', lat: 35.5000, lng: 140.4333, mode: 'japan', img: 'kujukuriHama', aliases: ['くじゅうくりはま', '千葉'], food: '落花生', desc: '日本最大級の砂浜・九十九里浜に到着！' },
  { id: 'mount-takao', name: '高尾山', lat: 35.6253, lng: 139.2436, mode: 'japan', img: 'mountTakao', aliases: ['たかおさん', '八王子', '東京'], food: 'もんじゃ焼き', desc: '都心から近い霊峰・高尾山に到着！' },
  { id: 'hakone-onsen', name: '箱根温泉', lat: 35.2323, lng: 139.1067, mode: 'japan', img: 'hakoneShrine', aliases: ['はこねおんせん', '箱根', '神奈川'], food: 'シラス', desc: '富士を望む名湯・箱根温泉に到着！' },

  // ── 日本：関西・中部 ──
  { id: 'nijo-castle', name: '二条城', lat: 35.0142, lng: 135.7485, mode: 'japan', img: 'nijoCastle', aliases: ['二条', 'にじょうじょう', '京都二条城'] },
  { id: 'gion', name: '祇園', lat: 35.0037, lng: 135.7788, mode: 'japan', img: 'gion', aliases: ['花見小路', 'ぎおん', '京都祇園'] },
  { id: 'biwako', name: '琵琶湖', lat: 35.2500, lng: 136.0833, mode: 'japan', img: 'biwako', aliases: ['びわこ', '滋賀', '琵琶湖大橋'] },
  { id: 'kobe-kitano', name: '神戸異人館', lat: 34.6983, lng: 135.1869, mode: 'japan', img: 'kobeKitano', aliases: ['北野異人館', '神戸北野', 'きたの'] },
  { id: 'shirahige-shrine', name: '白鬚神社', lat: 35.2989, lng: 136.0139, mode: 'japan', img: 'shirahigeShrine', aliases: ['琵琶湖大鳥居', 'しらひげ'] },

  // ── 日本：近畿（地図掲載の名所・新規） ──
  { id: 'horyuji', name: '法隆寺', lat: 34.6147, lng: 135.7342, mode: 'japan', img: 'horyuji', aliases: ['ほうりゅうじ', '斑鳩寺', '奈良'], food: 'そうめん', desc: '世界最古の木造建築群・法隆寺に到着！' },
  { id: 'enryakuji', name: '延暦寺', lat: 35.0706, lng: 135.8411, mode: 'japan', img: 'enryakuji', aliases: ['比叡山延暦寺', '比叡山', '滋賀'], food: '鮒ずし', desc: '比叡山・延暦寺に到着！' },
  { id: 'odaigahara', name: '大台ヶ原', lat: 34.1100, lng: 136.0300, mode: 'japan', img: 'odaigahara', aliases: ['大台ヶ原山', 'おおだいがはら', '三重'], food: '松阪牛', desc: '霧の高原・大台ヶ原に到着！' },
  { id: 'expo70-park', name: '万博記念公園', lat: 34.8095, lng: 135.5324, mode: 'japan', img: 'expo70Park', aliases: ['ばんぱくきねんこうえん', '太陽の塔', '大阪万博', '大阪'], food: 'たこ焼き', desc: '大阪万博の跡地・万博記念公園に到着！' },
  { id: 'mozu-kofungun', name: '百舌鳥・古市古墳群', lat: 34.5639, lng: 135.4873, mode: 'japan', img: 'mozuKofun', aliases: ['大仙陵古墳', '仁徳天皇陵', '百舌鳥古墳群', '堺', '大阪'], food: 'たこ焼き', desc: '日本最大の古墳・百舌鳥古墳群に到着！' },

  // ── 日本：北海道・東北 ──
  { id: 'hakodate', name: '函館山', lat: 41.7575, lng: 140.7083, mode: 'japan', img: 'hakodate', aliases: ['函館', 'はこだて', '函館夜景', '百万ドルの夜景', '北海道'] },
  { id: 'goryokaku', name: '五稜郭', lat: 41.7968, lng: 140.7569, mode: 'japan', img: 'goryokaku', aliases: ['五稜郭タワー', 'ごりょかく', '函館五稜郭', '五稜郭跡', '北海道'] },
  { id: 'otaru-canal', name: '小樽運河', lat: 43.1969, lng: 141.0020, mode: 'japan', img: 'otaruCanal', aliases: ['小樽', 'おたる', '北海道'] },

  // ── 日本：北海道（地図掲載の名所・新規） ──
  { id: 'soya-misaki', name: '宗谷岬', lat: 45.5228, lng: 141.9364, mode: 'japan', img: 'soyaMisaki', aliases: ['そうやみさき', '日本最北端', '稚内', '北海道'], food: '牛乳', desc: '日本最北端の岬・宗谷岬に到着！' },
  { id: 'kushiro-shitsugen', name: '釧路湿原', lat: 43.1080, lng: 144.4010, mode: 'japan', img: 'kushiroShitsugen', aliases: ['くしろしつげん', '釧路', '北海道'], food: 'イクラ', desc: '丹頂鶴の釧路湿原に到着！' },
  { id: 'asahi-dake', name: '旭岳', lat: 43.6636, lng: 142.8542, mode: 'japan', img: 'asahiDake', aliases: ['あさひだけ', '大雪山', '北海道'], food: '牛乳', desc: '北海道最高峰・旭岳に到着！' },
  { id: 'asahiyama-zoo', name: '旭山動物園', lat: 43.7683, lng: 142.4814, mode: 'japan', img: 'asahiyamaZoo', aliases: ['旭川', 'あさひやま'] },
  { id: 'furano', name: '富良野', lat: 43.3422, lng: 142.3847, mode: 'japan', img: 'furano', aliases: ['富良野ラベンダー', 'ふらの', 'ファーム富田'] },
  { id: 'biei-blue-pond', name: '青い池', lat: 43.4847, lng: 142.6497, mode: 'japan', img: 'bieiBluePond', aliases: ['美瑛', 'びえい', '白金青い池'] },
  { id: 'niseko', name: 'ニセコ', lat: 42.8047, lng: 140.6874, mode: 'japan', img: 'niseko', aliases: ['ニセコスキー', 'にせこ', '二世古'] },

  // ── 日本：東北（地図掲載の名所・新規） ──
  { id: 'sannai-maruyama', name: '三内丸山遺跡', lat: 40.8114, lng: 140.6967, mode: 'japan', img: 'sannaiMaruyama', aliases: ['さんないまるやま', '縄文遺跡', '青森'], food: 'りんご', desc: '縄文の大集落跡・三内丸山遺跡に到着！' },
  { id: 'tazawa-ko', name: '田沢湖', lat: 39.7250, lng: 140.6614, mode: 'japan', img: 'tazawaKo', aliases: ['たざわこ', '秋田'], food: 'きりたんぽ', desc: '日本最深の湖・田沢湖に到着！' },
  { id: 'kakunodate', name: '角館', lat: 39.6005, lng: 140.5614, mode: 'japan', img: 'kakunodate', aliases: ['角館武家屋敷通り', '武家屋敷通り', 'みちのくの小京都', '秋田'], food: 'きりたんぽ', desc: '武家屋敷が並ぶ角館に到着！' },
  { id: 'oga-hanto', name: '男鹿半島', lat: 40.0067, lng: 139.7008, mode: 'japan', img: 'ogaHanto', aliases: ['おがはんとう', '男鹿', 'ナマハゲ', '秋田'], food: 'きりたんぽ', desc: 'ナマハゲの里・男鹿半島に到着！' },
  { id: 'jodogahama', name: '浄土ヶ浜', lat: 39.9297, lng: 141.9210, mode: 'japan', img: 'jodogahama', aliases: ['じょうどがはま', '宮古', '岩手'], food: 'わんこそば', desc: '白い岩石の海岸・浄土ヶ浜に到着！' },
  { id: 'ginzan-onsen', name: '銀山温泉', lat: 38.5697, lng: 140.5311, mode: 'japan', img: 'ginzanOnsen', aliases: ['ぎんざんおんせん', '尾花沢', '山形'], food: 'さくらんぼ', desc: '雪景色の温泉街・銀山温泉に到着！' },
  { id: 'zao-onsen', name: '蔵王温泉', lat: 38.1687, lng: 140.3974, mode: 'japan', img: 'zaoOnsen', aliases: ['ざおうおんせん', '山形'], food: 'さくらんぼ', desc: 'スキーと温泉の蔵王温泉に到着！' },

  // ── 日本：中国・四国（地図掲載の名所・新規） ──
  { id: 'iwami-ginzan', name: '石見銀山', lat: 35.1128, lng: 132.4350, mode: 'japan', img: 'iwamiGinzan', aliases: ['いわみぎんざん', '大森', '島根'], food: '出雲そば', desc: '世界遺産・石見銀山に到着！' },
  { id: 'shinji-lake', name: '宍道湖', lat: 35.4500, lng: 132.9667, mode: 'japan', img: 'shinjiLake', aliases: ['しんじこ', '松江', '島根'], food: '七味アユ', desc: '日没の宍道湖・夕日スポットに到着！' },
  { id: 'korakuen', name: '後楽園', lat: 34.6681, lng: 133.9351, mode: 'japan', img: 'korakuen', aliases: ['岡山後楽園', '岡山県後楽園', 'こうらくえん', '岡山'], food: 'きびだんご', desc: '日本三名園・後楽園に到着！' },
  { id: 'kibitsu-jinja', name: '吉備津神社', lat: 34.6707, lng: 133.8506, mode: 'japan', img: 'kibitsuShrine', aliases: ['きびつじんじゃ', '岡山'], food: 'きびだんご', desc: '桃太郎伝説の社・吉備津神社に到着！' },
  { id: 'miyajima', name: '宮島', lat: 34.2959, lng: 132.3198, mode: 'japan', img: 'itsukushima', aliases: ['厳島神社', '厳島', 'みやじま', '広島'], food: 'もみじ饅頭', desc: '海上の大鳥居・宮島に到着！' },
  { id: 'kintai-bridge', name: '錦帯橋', lat: 34.1672, lng: 132.1786, mode: 'japan', img: 'kintaiBridge', aliases: ['きんたいきょう', '岩国', '山口'], food: 'ふぐ', desc: '日本三名橋・錦帯橋に到着！' },
  { id: 'kotohira-gu', name: '金刀比羅宮', lat: 34.1840, lng: 133.8095, mode: 'japan', img: 'kotohira', aliases: ['こんぴらさん', '琴平', '香川'], food: '讃岐うどん', desc: '「こんぴらさん」・金刀比羅宮に到着！' },
  { id: 'katsurahama', name: '桂浜', lat: 33.4955, lng: 133.5738, mode: 'japan', img: 'katsurahama', aliases: ['かつらはま', '龍馬像', '高知'], food: 'かつおのたたき', desc: '太平洋を望む桂浜に到着！' },
  { id: 'ashizuri-cape', name: '足摺岬', lat: 32.7238, lng: 133.0203, mode: 'japan', img: 'ashizuri', aliases: ['あしずりみさき', '足摺', '高知'], food: 'かつおのたたき', desc: '四国最南端・足摺岬に到着！' },

  // ── 日本：九州・沖縄（地図掲載の名所・新規） ──
  { id: 'yawata-seitetsu', name: '官営八幡製鐵所', lat: 33.9028, lng: 130.8300, mode: 'japan', img: 'yawataSeitetsu', aliases: ['八幡製鉄所', '北九州', '福岡', 'やはたせいてつしょ'], food: '明太子', desc: '明治日本の産業革命遺産・官営八幡製鐵所に到着！' },
  { id: 'dejima', name: '出島', lat: 32.7435, lng: 129.8730, mode: 'japan', img: 'dejima', aliases: ['でじま', '長崎'], food: 'ちゃんぽん', desc: '鎖国時代の窓口・出島に到着！' },
  { id: 'yoshinogari-iseki', name: '吉野ヶ里遺跡', lat: 33.3242, lng: 130.3844, mode: 'japan', img: 'yoshinogari', aliases: ['よしのがり', '佐賀'], food: '佐賀牛', desc: '弥生時代の環濠集落・吉野ヶ里遺跡に到着！' },
  { id: 'nichinan-kaigan', name: '日南海岸', lat: 31.5790, lng: 131.4300, mode: 'japan', img: 'aoshima', aliases: ['にちなんかいがん', '青島', '宮崎'], food: 'マンゴー', desc: '青島や鬼の洗濯板のある日南海岸に到着！' },

  // ── 日本：九州・沖縄（その他） ──
  { id: 'fukuoka-tower', name: '福岡タワー', lat: 33.5931, lng: 130.3514, mode: 'japan', img: 'fukuokaTower', aliases: ['福岡', 'ふくおかタワー', 'ももち浜'] },
  { id: 'kagoshima-city', name: '鹿児島', lat: 31.5961, lng: 130.5483, mode: 'japan', img: 'sakurajima', aliases: ['かごしま', '仙巌園'] },
  { id: 'naha-kokusai', name: '那覇国際通り', lat: 26.2164, lng: 127.6840, mode: 'japan', img: 'nahaKokusai', aliases: ['国際通り', '那覇', 'なは'] },
  { id: 'manzamo', name: '万座毛', lat: 26.5072, lng: 127.8511, mode: 'japan', img: 'manzamo', aliases: ['恩納村', 'まんざもう', '沖縄'] },

  // ── 海外：ヨーロッパ ──
  { id: 'louvre', name: 'ルーヴル美術館', lat: 48.8606, lng: 2.3376, mode: 'world', img: 'louvre', aliases: ['louvre', 'ルーブル', 'パリ'] },
  { id: 'notre-dame', name: 'ノートルダム大聖堂', lat: 48.8530, lng: 2.3499, mode: 'world', img: 'notreDame', aliases: ['notre dame', 'ノートルダム', 'パリ'] },
  { id: 'arc-de-triomphe', name: '凱旋門', lat: 48.8738, lng: 2.2950, mode: 'world', img: 'arcDeTriomphe', aliases: ['arc de triomphe', 'シャンゼリゼ', 'パリ'] },
  { id: 'versailles', name: 'ベルサイユ宮殿', lat: 48.8049, lng: 2.1204, mode: 'world', img: 'versailles', aliases: ['versailles', 'ヴェルサイユ', 'フランス'] },
  { id: 'tower-bridge', name: 'タワーブリッジ', lat: 51.5055, lng: -0.0754, mode: 'world', img: 'towerBridge', aliases: ['tower bridge'] },
  { id: 'buckingham-palace', name: 'バッキンガム宮殿', lat: 51.5014, lng: -0.1419, mode: 'world', img: 'buckinghamPalace', aliases: ['buckingham', 'ロンドン'] },
  { id: 'tower-of-london', name: 'ロンドン塔', lat: 51.5081, lng: -0.0760, mode: 'world', img: 'towerOfLondon', aliases: ['tower of london'] },
  { id: 'leaning-tower-pisa', name: 'ピサの斜塔', lat: 43.7230, lng: 10.3966, mode: 'world', img: 'leaningTowerPisa', aliases: ['pisa', 'ピサ', 'イタリア'] },
  { id: 'vatican', name: 'バチカン', lat: 41.9022, lng: 12.4539, mode: 'world', img: 'vatican', aliases: ['vatican', 'サン・ピエトロ大聖堂', 'ローマ'] },
  { id: 'trevi-fountain', name: 'トレヴィの泉', lat: 41.9009, lng: 12.4833, mode: 'world', img: 'treviFountain', aliases: ['trevi fountain', 'ローマ'] },
  { id: 'acropolis', name: 'アクロポリス', lat: 37.9715, lng: 23.7267, mode: 'world', img: 'acropolis', aliases: ['acropolis', 'パルテノン', 'アテネ', 'ギリシャ'] },
  { id: 'alhambra', name: 'アルハンブラ宮殿', lat: 37.1761, lng: -3.5881, mode: 'world', img: 'alhambra', aliases: ['alhambra', 'グラナダ', 'スペイン'] },
  { id: 'red-square', name: '赤の広場', lat: 55.7539, lng: 37.6208, mode: 'world', img: 'redSquare', aliases: ['red square', 'クレムリン', 'モスクワ'] },

  // ── 海外：北米 ──
  { id: 'times-square', name: 'タイムズスクエア', lat: 40.7580, lng: -73.9855, mode: 'world', img: 'timesSquare', aliases: ['times square', 'ニューヨーク', 'NY'] },
  { id: 'empire-state', name: 'エンパイアステートビル', lat: 40.7484, lng: -73.9857, mode: 'world', img: 'empireState', aliases: ['empire state', 'ニューヨーク'] },
  { id: 'white-house', name: 'ホワイトハウス', lat: 38.8977, lng: -77.0365, mode: 'world', img: 'whiteHouse', aliases: ['white house', 'ワシントンDC'] },
  { id: 'las-vegas-strip', name: 'ラスベガス', lat: 36.1147, lng: -115.1728, mode: 'world', img: 'lasVegasStrip', aliases: ['las vegas', 'ラスベガスストリップ', 'ベガス'] },
  { id: 'disney-world', name: 'ウォルト・ディズニー・ワールド', lat: 28.3852, lng: -81.5639, mode: 'world', img: 'disneyWorld', aliases: ['disney world', 'ディズニーワールド', 'フロリダ'] },
  { id: 'cn-tower', name: 'シーエヌタワー', lat: 43.6426, lng: -79.3871, mode: 'world', img: 'cnTower', aliases: ['CNタワー', 'cn tower', 'トロント', 'カナダ'] },
  { id: 'mount-rushmore', name: 'ラシュモア山', lat: 43.8791, lng: -103.4591, mode: 'world', img: 'mountRushmore', aliases: ['mount rushmore', 'ラシュモア', 'アメリカ'] },
  { id: 'space-needle', name: 'スペースニードル', lat: 47.6205, lng: -122.3493, mode: 'world', img: 'spaceNeedle', aliases: ['space needle', 'シアトル'] },
  { id: 'yosemite', name: 'ヨセミテ国立公園', lat: 37.8651, lng: -119.5383, mode: 'world', img: 'yosemite', aliases: ['yosemite', 'ヨセミテ', 'アメリカ'] },
  { id: 'miami-beach', name: 'マイアミビーチ', lat: 25.7907, lng: -80.1300, mode: 'world', img: 'miamiBeach', aliases: ['miami', 'マイアミ', 'サウスビーチ'] },

  // ── 海外：アジア・中東・オセアニア ──
  { id: 'marina-bay-sands', name: 'マリーナベイ・サンズ', lat: 1.2834, lng: 103.8607, mode: 'world', img: 'marinaBaySands', aliases: ['marina bay sands', 'シンガポール', 'MBS'] },
  { id: 'sentosa', name: 'セントーサ島', lat: 1.2494, lng: 103.8303, mode: 'world', img: 'sentosa', aliases: ['sentosa', 'シンガポール'] },
  { id: 'forbidden-city', name: '故宮', lat: 39.9163, lng: 116.3972, mode: 'world', img: 'forbiddenCity', aliases: ['紫禁城', 'forbidden city', '北京', '故宮博物院'] },
  { id: 'terracotta-army', name: '兵馬俑', lat: 34.3844, lng: 109.2785, mode: 'world', img: 'terracottaArmy', aliases: ['terracotta army', '西安', '始皇帝'] },
  { id: 'petronas-towers', name: 'ペトロナスツインタワー', lat: 3.1579, lng: 101.7116, mode: 'world', img: 'petronasTowers', aliases: ['petronas', 'クアラルンプール', 'KL'] },
  { id: 'sydney-harbour-bridge', name: 'シドニーハーバーブリッジ', lat: -33.8523, lng: 151.2108, mode: 'world', img: 'sydneyHarbourBridge', aliases: ['harbour bridge', 'シドニー', 'ハーバーブリッジ'] },
  { id: 'maldives', name: 'モルディブ', lat: 3.2028, lng: 73.2207, mode: 'world', img: 'maldives', aliases: ['maldives', 'モルディブ諸島', 'リゾート'] },
  { id: 'cancun', name: 'カンクン', lat: 21.1619, lng: -86.8515, mode: 'world', img: 'cancun', aliases: ['cancun', 'カンクン', 'メキシコ'] },
  { id: 'victoria-falls', name: 'ビクトリアの滝', lat: -17.9243, lng: 25.8572, mode: 'world', img: 'victoriaFalls', aliases: ['victoria falls', 'ザンビア', 'ジンバブエ'] }
];

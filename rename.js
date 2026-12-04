/**
 * Sub-Store 节点重命名：识别国家/地区，统一为「国旗 + 国名 + 序号」
 * 未识别的节点加 ❓ 前缀并保留原名，同名自动编号 01、02…，无需任何参数
 * 参考：https://github.com/Keywos/rule/main/rename.js
 */

const FG = ['🇭🇰','🇲🇴','🇹🇼','🇯🇵','🇰🇷','🇸🇬','🇺🇸','🇬🇧','🇫🇷','🇩🇪','🇦🇺','🇦🇪','🇦🇫','🇦🇱','🇩🇿','🇦🇴','🇦🇷','🇦🇲','🇦🇹','🇦🇿','🇧🇭','🇧🇩','🇧🇾','🇧🇪','🇧🇿','🇧🇯','🇧🇹','🇧🇴','🇧🇦','🇧🇼','🇧🇷','🇻🇬','🇧🇳','🇧🇬','🇧🇫','🇧🇮','🇰🇭','🇨🇲','🇨🇦','🇨🇻','🇰🇾','🇨🇫','🇹🇩','🇨🇱','🇨🇴','🇰🇲','🇨🇬','🇨🇩','🇨🇷','🇭🇷','🇨🇾','🇨🇿','🇩🇰','🇩🇯','🇩🇴','🇪🇨','🇪🇬','🇸🇻','🇬🇶','🇪🇷','🇪🇪','🇪🇹','🇫🇯','🇫🇮','🇬🇦','🇬🇲','🇬🇪','🇬🇭','🇬🇷','🇬🇱','🇬🇹','🇬🇳','🇬🇾','🇭🇹','🇭🇳','🇭🇺','🇮🇸','🇮🇳','🇮🇩','🇮🇷','🇮🇶','🇮🇪','🇮🇲','🇮🇱','🇮🇹','🇨🇮','🇯🇲','🇯🇴','🇰🇿','🇰🇪','🇰🇼','🇰🇬','🇱🇦','🇱🇻','🇱🇧','🇱🇸','🇱🇷','🇱🇾','🇱🇹','🇱🇺','🇲🇰','🇲🇬','🇲🇼','🇲🇾','🇲🇻','🇲🇱','🇲🇹','🇲🇷','🇲🇺','🇲🇽','🇲🇩','🇲🇨','🇲🇳','🇲🇪','🇲🇦','🇲🇿','🇲🇲','🇳🇦','🇳🇵','🇳🇱','🇳🇿','🇳🇮','🇳🇪','🇳🇬','🇰🇵','🇳🇴','🇴🇲','🇵🇰','🇵🇦','🇵🇾','🇵🇪','🇵🇭','🇵🇹','🇵🇷','🇶🇦','🇷🇴','🇷🇺','🇷🇼','🇸🇲','🇸🇦','🇸🇳','🇷🇸','🇸🇱','🇸🇰','🇸🇮','🇸🇴','🇿🇦','🇪🇸','🇱🇰','🇸🇩','🇸🇷','🇸🇿','🇸🇪','🇨🇭','🇸🇾','🇹🇯','🇹🇿','🇹🇭','🇹🇬','🇹🇴','🇹🇹','🇹🇳','🇹🇷','🇹🇲','🇻🇮','🇺🇬','🇺🇦','🇺🇾','🇺🇿','🇻🇪','🇻🇳','🇾🇪','🇿🇲','🇿🇼','🇦🇩','🇷🇪','🇵🇱','🇬🇺','🇻🇦','🇱🇮','🇨🇼','🇸🇨','🇦🇶','🇬🇮','🇨🇺','🇫🇴','🇦🇽','🇧🇲','🇹🇱'];
const EN = ['HK','MO','TW','JP','KR','SG','US','GB','FR','DE','AU','AE','AF','AL','DZ','AO','AR','AM','AT','AZ','BH','BD','BY','BE','BZ','BJ','BT','BO','BA','BW','BR','VG','BN','BG','BF','BI','KH','CM','CA','CV','KY','CF','TD','CL','CO','KM','CG','CD','CR','HR','CY','CZ','DK','DJ','DO','EC','EG','SV','GQ','ER','EE','ET','FJ','FI','GA','GM','GE','GH','GR','GL','GT','GN','GY','HT','HN','HU','IS','IN','ID','IR','IQ','IE','IM','IL','IT','CI','JM','JO','KZ','KE','KW','KG','LA','LV','LB','LS','LR','LY','LT','LU','MK','MG','MW','MY','MV','ML','MT','MR','MU','MX','MD','MC','MN','ME','MA','MZ','MM','NA','NP','NL','NZ','NI','NE','NG','KP','NO','OM','PK','PA','PY','PE','PH','PT','PR','QA','RO','RU','RW','SM','SA','SN','RS','SL','SK','SI','SO','ZA','ES','LK','SD','SR','SZ','SE','CH','SY','TJ','TZ','TH','TG','TO','TT','TN','TR','TM','VI','UG','UA','UY','UZ','VE','VN','YE','ZM','ZW','AD','RE','PL','GU','VA','LI','CW','SC','AQ','GI','CU','FO','AX','BM','TL'];
const ZH = ['香港','澳门','台湾','日本','韩国','新加坡','美国','英国','法国','德国','澳大利亚','阿联酋','阿富汗','阿尔巴尼亚','阿尔及利亚','安哥拉','阿根廷','亚美尼亚','奥地利','阿塞拜疆','巴林','孟加拉国','白俄罗斯','比利时','伯利兹','贝宁','不丹','玻利维亚','波斯尼亚和黑塞哥维那','博茨瓦纳','巴西','英属维京群岛','文莱','保加利亚','布基纳法索','布隆迪','柬埔寨','喀麦隆','加拿大','佛得角','开曼群岛','中非共和国','乍得','智利','哥伦比亚','科摩罗','刚果(布)','刚果(金)','哥斯达黎加','克罗地亚','塞浦路斯','捷克','丹麦','吉布提','多米尼加共和国','厄瓜多尔','埃及','萨尔瓦多','赤道几内亚','厄立特里亚','爱沙尼亚','埃塞俄比亚','斐济','芬兰','加蓬','冈比亚','格鲁吉亚','加纳','希腊','格陵兰','危地马拉','几内亚','圭亚那','海地','洪都拉斯','匈牙利','冰岛','印度','印尼','伊朗','伊拉克','爱尔兰','马恩岛','以色列','意大利','科特迪瓦','牙买加','约旦','哈萨克斯坦','肯尼亚','科威特','吉尔吉斯斯坦','老挝','拉脱维亚','黎巴嫩','莱索托','利比里亚','利比亚','立陶宛','卢森堡','马其顿','马达加斯加','马拉维','马来西亚','马尔代夫','马里','马耳他','毛利塔尼亚','毛里求斯','墨西哥','摩尔多瓦','摩纳哥','蒙古','黑山共和国','摩洛哥','莫桑比克','缅甸','纳米比亚','尼泊尔','荷兰','新西兰','尼加拉瓜','尼日尔','尼日利亚','朝鲜','挪威','阿曼','巴基斯坦','巴拿马','巴拉圭','秘鲁','菲律宾','葡萄牙','波多黎各','卡塔尔','罗马尼亚','俄罗斯','卢旺达','圣马力诺','沙特阿拉伯','塞内加尔','塞尔维亚','塞拉利昂','斯洛伐克','斯洛文尼亚','索马里','南非','西班牙','斯里兰卡','苏丹','苏里南','斯威士兰','瑞典','瑞士','叙利亚','塔吉克斯坦','坦桑尼亚','泰国','多哥','汤加','特立尼达和多巴哥','突尼斯','土耳其','土库曼斯坦','美属维尔京群岛','乌干达','乌克兰','乌拉圭','乌兹别克斯坦','委内瑞拉','越南','也门','赞比亚','津巴布韦','安道尔','留尼汪','波兰','关岛','梵蒂冈','列支敦士登','库拉索','塞舌尔','南极','直布罗陀','古巴','法罗群岛','奥兰群岛','百慕达','东帝汶'];
const QC = ['Hong Kong','Macao','Taiwan','Japan','Korea','Singapore','United States','United Kingdom','France','Germany','Australia','Dubai','Afghanistan','Albania','Algeria','Angola','Argentina','Armenia','Austria','Azerbaijan','Bahrain','Bangladesh','Belarus','Belgium','Belize','Benin','Bhutan','Bolivia','Bosnia and Herzegovina','Botswana','Brazil','British Virgin Islands','Brunei','Bulgaria','Burkina-faso','Burundi','Cambodia','Cameroon','Canada','CapeVerde','CaymanIslands','Central African Republic','Chad','Chile','Colombia','Comoros','Congo-Brazzaville','Congo-Kinshasa','CostaRica','Croatia','Cyprus','Czech Republic','Denmark','Djibouti','Dominican Republic','Ecuador','Egypt','EISalvador','Equatorial Guinea','Eritrea','Estonia','Ethiopia','Fiji','Finland','Gabon','Gambia','Georgia','Ghana','Greece','Greenland','Guatemala','Guinea','Guyana','Haiti','Honduras','Hungary','Iceland','India','Indonesia','Iran','Iraq','Ireland','Isle of Man','Israel','Italy','Ivory Coast','Jamaica','Jordan','Kazakstan','Kenya','Kuwait','Kyrgyzstan','Laos','Latvia','Lebanon','Lesotho','Liberia','Libya','Lithuania','Luxembourg','Macedonia','Madagascar','Malawi','Malaysia','Maldives','Mali','Malta','Mauritania','Mauritius','Mexico','Moldova','Monaco','Mongolia','Montenegro','Morocco','Mozambique','Myanmar(Burma)','Namibia','Nepal','Netherlands','New Zealand','Nicaragua','Niger','Nigeria','NorthKorea','Norway','Oman','Pakistan','Panama','Paraguay','Peru','Philippines','Portugal','PuertoRico','Qatar','Romania','Russia','Rwanda','SanMarino','SaudiArabia','Senegal','Serbia','SierraLeone','Slovakia','Slovenia','Somalia','SouthAfrica','Spain','SriLanka','Sudan','Suriname','Swaziland','Sweden','Switzerland','Syria','Tajikstan','Tanzania','Thailand','Togo','Tonga','TrinidadandTobago','Tunisia','Turkey','Turkmenistan','U.S.Virgin Islands','Uganda','Ukraine','Uruguay','Uzbekistan','Venezuela','Vietnam','Yemen','Zambia','Zimbabwe','Andorra','Reunion','Poland','Guam','Vatican','Liechtensteins','Curacao','Seychelles','Antarctica','Gibraltar','Cuba','Faroe Islands','Ahvenanmaa','Bermuda','Timor-Leste'];

// 城市名/别名 → 国家名（仅在无国旗、无国家中文时用于辅助识别）
const cityMap = {
  日本: /东京|大阪|名古屋|埼玉|札幌|福冈|横滨|京都|千叶|神奈川|川崎|(深|沪|呼|京|广|杭|中|辽)日|Tokyo|Osaka|Nagoya|Sapporo/i,
  韩国: /首尔|春川|釜山|仁川|韩(?![屋剧式风流])|Seoul|Chuncheon|Busan|Incheon/i,
  美国: /洛杉矶|圣何塞|西雅图|纽约|芝加哥|硅谷|凤凰城|波特兰|哥伦布|俄勒冈|密歇根|达拉斯|迈阿密|亚特兰大|底特律|檀香山|火奴鲁鲁|美西|美东|加州|加利福尼亚|(深|沪|呼|京|广|杭)美|Los Angeles|San Jose|Seattle|New York|Chicago|Portland|Michigan|Miami|Dallas|Atlanta|Detroit|Honolulu|Silicon Valley/i,
  香港: /(深|沪|呼|京|广|杭)港|Hongkong|Hong Kong/i,
  英国: /伦敦|London|Great Britain|\bUK\b/i,
  德国: /法兰克福|Frankfurt/i,
  法国: /巴黎|Paris/i,
  荷兰: /阿姆斯特丹|Amsterdam/i,
  俄罗斯: /莫斯科|圣彼得堡|Moscow|St\.?\s?Petersburg/i,
  土耳其: /伊斯坦布尔|Istanbul/i,
  印尼: /印度尼西亚|雅加达|Jakarta/i,
  印度: /孟买|Mumbai|新德里|班加罗尔|Delhi|Bangalore/i,
  新加坡: /狮城|Singapore|(深|沪|呼|京|广|杭)新/i,
  台湾: /新北|台北|高雄|Taichung|Taipei|Kaohsiung/i,
  菲律宾: /马尼拉|Manila/i,
  马来西亚: /马来|吉隆坡|Kuala Lumpur/i,
  越南: /河内|胡志明|Hanoi|Ho Chi Minh/i,
  澳大利亚: /悉尼|墨尔本|雪梨|土澳|Sydney|Melbourne/i,
  加拿大: /多伦多|温哥华|Toronto|Vancouver/i,
  泰国: /泰國|曼谷|Bangkok/i,
  瑞士: /苏黎世|Zurich/i,
  阿联酋: /迪拜|阿拉伯联合酋长国|Dubai/i,
  沙特阿拉伯: /利雅得|Riyadh/i,
  巴西: /圣保罗|Sao Paulo/i,
  阿根廷: /布宜诺斯艾利斯|Buenos Aires/i,
  意大利: /米兰|罗马|Milan|Rome/i,
  西班牙: /马德里|Madrid/i,
  波兰: /华沙|Warsaw/i,
  瑞典: /斯德哥尔摩|Stockholm/i,
  挪威: /奥斯陆|Oslo/i,
  芬兰: /赫尔辛基|Helsinki/i,
  奥地利: /维也纳|Vienna/i,
  埃及: /开罗|Cairo/i,
  尼日利亚: /拉各斯|Lagos/i,
  南非: /约翰内斯堡|开普敦|Johannesburg|Cape Town/i,
  智利: /圣地亚哥|Santiago/i,
  缅甸: /仰光|Yangon/i,
  柬埔寨: /金边|Phnom Penh/i,
  老挝: /万象|寮国|Vientiane/i,
  新西兰: /纽西兰/i,
  蒙古: /乌兰巴托|Ulaanbaatar/i,
  朝鲜: /平壤|Pyongyang/i,
};

function detect(name) {
  // 国旗 → 中文国名 → 英文全称 → 城市名归一 → 英文缩写（白名单）
  const fi = FG.findIndex((f) => name.includes(f));
  if (fi !== -1) return fi;
  const zi = ZH.findIndex((z) => name.includes(z));
  if (zi !== -1) return zi;
  const qi = QC.findIndex((q) => name.includes(q));
  if (qi !== -1) return qi;
  let n = name;
  for (const [country, re] of Object.entries(cityMap)) {
    if (re.test(n)) n = country;
  }
  const zi2 = ZH.findIndex((z) => n.includes(z));
  if (zi2 !== -1) return zi2;
  // 白名单外的两字母代码不认（AI/AT/SO/KW 等易撞车），并剔除 120 GB 这类容量单位
  const SAFE = ['HK','MO','TW','JP','KR','SG','US','GB','FR','DE','AU','CA','IN','ID','MY','VN','TH','PH','TR','RU','NL','IT','ES','BR','MX','CH','SE','NO','FI','DK','PL','IE','CZ','HU','SA','IL','ZA','EG','UA','PK','BD','LK','NP','MM','KH','NZ','AR','CL','PE','CO'];
  const enName = name.replace(/\d\s?(GB|TB|MB|KB)(?![A-Za-z])/gi, '');
  const ei = EN.findIndex((code) =>
    SAFE.includes(code) && new RegExp(`(^|[^A-Za-z])${code}([^A-Za-z]|$)`, 'i').test(enName)
  );
  return ei !== -1 ? ei : -1;
}

function operator(proxies) {
  // 台湾国旗显示为 🇨🇳，如需 🇹🇼 改掉 fixFlag
  const fixFlag = (f) => (f === '🇹🇼' ? '🇨🇳' : f);
  const seen = {};
  return proxies
    .map((p) => {
      const i = detect(p.name);
      // 未命中的节点加 ❓ 前缀标记，保留原名
      return i === -1 ? { ...p, name: `❓ ${p.name}` } : { ...p, name: `${fixFlag(FG[i])} ${ZH[i]}` };
    })
    .map((p) => {
      const count = seen[p.name] = (seen[p.name] ?? -1) + 1;
      return { ...p, name: `${p.name} ${String(count + 1).padStart(2, '0')}` };
    });
}

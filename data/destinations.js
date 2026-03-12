// 全球旅游景点数据 - 300+ 知名景点
window.destinations = [
  // ========== 亚洲 (Asia) ==========
  // 中国
  { name: "长城", country: "中国", region: "北京", continent: "亚洲", type: "历史古迹", description: "世界七大奇迹之一，中国古代军事防御工程", bestSeason: "春秋", duration: "1-2 天", difficulty: "中等", fullDescription: "长城是中国古代的军事防御工程，也是世界文化遗产。最著名的段落包括八达岭、慕田峪和司马台。", highlights: ["世界文化遗产", "人类历史上最宏大的建筑", "可俯瞰群山"], tips: ["建议早上前往避开人流", "穿舒适的鞋子", "带好水和零食"] },
  { name: "故宫", country: "中国", region: "北京", continent: "亚洲", type: "历史古迹", description: "明清两代皇家宫殿，世界最大木质结构古建筑群", bestSeason: "春秋", duration: "3-4 小时", difficulty: "简单", fullDescription: "故宫又称紫禁城，是明清两代的皇家宫殿，拥有近 600 年历史，是世界上现存规模最大、保存最完整的木质结构古建筑群。", highlights: ["太和殿", "乾清宫", "珍宝馆"], tips: ["需提前预约门票", "周一闭馆", "建议请导游讲解"] },
  { name: "兵马俑", country: "中国", region: "陕西西安", continent: "亚洲", type: "历史古迹", description: "秦始皇陵陪葬坑，世界第八大奇迹", bestSeason: "春秋", duration: "2-3 小时", difficulty: "简单", fullDescription: "兵马俑是秦始皇陵的陪葬坑，出土了数千个真人大小的陶俑，被誉为世界第八大奇迹。", highlights: ["一号坑规模最大", "铜车马馆", "秦始皇陵遗址"], tips: ["请官方导游讲解", "不要使用闪光灯拍照", "可购买文创纪念品"] },
  { name: "九寨沟", country: "中国", region: "四川", continent: "亚洲", type: "自然景观", description: "童话世界般的彩色湖泊和瀑布群", bestSeason: "秋季", duration: "1-2 天", difficulty: "中等", fullDescription: "九寨沟以翠湖、叠瀑、彩林、雪峰、藏情、蓝冰六绝著称，被誉为童话世界。", highlights: ["五花海", "诺日朗瀑布", "长海"], tips: ["最佳观赏期是 10 月", "注意高原反应", "保护环境不要投喂"] },
  { name: "张家界", country: "中国", region: "湖南", continent: "亚洲", type: "自然景观", description: "阿凡达取景地，奇特的石英砂岩峰林", bestSeason: "春秋", duration: "2-3 天", difficulty: "中等", fullDescription: "张家界国家森林公园以奇特的石英砂岩峰林地貌闻名，是电影《阿凡达》中哈利路亚山的取景地。", highlights: ["袁家界", "天门山", "玻璃栈道"], tips: ["穿舒适的登山鞋", "可乘坐百龙电梯", "注意天气变化"] },
  { name: "黄山", country: "中国", region: "安徽", continent: "亚洲", type: "自然景观", description: "五岳归来不看山，黄山归来不看岳", bestSeason: "春秋", duration: "1-2 天", difficulty: "中等", fullDescription: "黄山以奇松、怪石、云海、温泉、冬雪五绝著称，是中国最著名的山岳风景区。", highlights: ["迎客松", "光明顶", "云海"], tips: ["建议住山顶看日出", "带保暖衣物", "提前查看天气预报"] },
  { name: "桂林漓江", country: "中国", region: "广西", continent: "亚洲", type: "自然景观", description: "桂林山水甲天下，漓江风光甲桂林", bestSeason: "春秋", duration: "1 天", difficulty: "简单", fullDescription: "漓江风光以山青、水秀、洞奇、石美著称，是典型的喀斯特地貌景观。", highlights: ["九马画山", "黄布倒影", "兴坪古镇"], tips: ["乘坐竹筏体验更佳", "4 月 -10 月是最佳季节", "可结合阳朔游玩"] },
  { name: "布达拉宫", country: "中国", region: "西藏拉萨", continent: "亚洲", type: "历史古迹", description: "世界上海拔最高的宫殿建筑群", bestSeason: "5-10 月", duration: "2-3 小时", difficulty: "困难", fullDescription: "布达拉宫是世界上海拔最高、规模最大的宫堡式建筑群，是藏传佛教的圣地。", highlights: ["白宫", "红宫", "金顶"], tips: ["需提前预约", "注意高原反应", "尊重宗教习俗"] },
  { name: "西湖", country: "中国", region: "浙江杭州", continent: "亚洲", type: "自然景观", description: "欲把西湖比西子，淡妆浓抹总相宜", bestSeason: "春秋", duration: "半天 -1 天", difficulty: "简单", fullDescription: "西湖是中国著名的淡水湖，以苏堤春晓、曲院风荷、平湖秋月等十景闻名。", highlights: ["断桥残雪", "雷峰塔", "三潭印月"], tips: ["建议骑行游览", "春季赏樱秋季赏桂", "可乘船游湖"] },
  { name: "东方明珠", country: "中国", region: "上海", continent: "亚洲", type: "城市地标", description: "上海标志性建筑，可俯瞰浦江两岸", bestSeason: "全年", duration: "2-3 小时", difficulty: "简单", fullDescription: "东方明珠广播电视塔是上海的标志性建筑，高 468 米，可俯瞰整个上海市区。", highlights: ["观光层", "透明悬空走廊", "上海城市历史发展陈列馆"], tips: ["建议傍晚登塔看夜景", "提前购票避免排队", "可结合外滩游玩"] },
  
  // 日本
  { name: "富士山", country: "日本", region: "本州", continent: "亚洲", type: "自然景观", description: "日本最高峰，神圣的火山", bestSeason: "7-8 月登山，全年观赏", duration: "1-2 天", difficulty: "困难", fullDescription: "富士山是日本最高峰，海拔 3776 米，被日本人视为圣山，是日本的象征。", highlights: ["山顶日出", "五合目", "富士五湖"], tips: ["登山季节是 7-8 月", "注意高原反应", "可远观不必登顶"] },
  { name: "京都清水寺", country: "日本", region: "京都", continent: "亚洲", type: "历史古迹", description: "京都最古老的寺庙，悬空舞台闻名", bestSeason: "春季樱花、秋季红叶", duration: "2-3 小时", difficulty: "中等", fullDescription: "清水寺是京都最古老的寺庙之一，以其悬空的木造舞台而闻名，是赏樱和赏红叶的绝佳地点。", highlights: ["清水舞台", "音羽瀑布", "三年坂二年坂"], tips: ["清晨前往避开人流", "穿和服体验更佳", "周边有很多传统小店"] },
  { name: "东京塔", country: "日本", region: "东京", continent: "亚洲", type: "城市地标", description: "东京标志性建筑，夜景绝美", bestSeason: "全年", duration: "2 小时", difficulty: "简单", fullDescription: "东京塔高 333 米，是东京的地标性建筑，夜晚的灯光秀非常迷人。", highlights: ["主展望台", "特别展望台", "夜间灯光秀"], tips: ["建议傍晚前往", "可结合周边景点", "有纪念品种类丰富"] },
  { name: "大阪城", country: "日本", region: "大阪", continent: "亚洲", type: "历史古迹", description: "日本三大名城之一", bestSeason: "春季樱花", duration: "2-3 小时", difficulty: "简单", fullDescription: "大阪城是日本战国时代丰臣秀吉所建，是日本三大名城之一，春季樱花盛开时格外美丽。", highlights: ["天守阁", "护城河", "西之丸庭园"], tips: ["春季赏樱最佳", "内部有博物馆", "可乘坐御座船"] },
  { name: "奈良公园", country: "日本", region: "奈良", continent: "亚洲", type: "文化体验", description: "与野生鹿亲密接触", bestSeason: "春秋", duration: "半天", difficulty: "简单", fullDescription: "奈良公园内有上千只野生鹿，可以与游客亲密互动，是奈良最著名的景点。", highlights: ["喂鹿体验", "东大寺", "春日大社"], tips: ["购买鹿饼喂食", "注意鹿的礼仪", "可结合东大寺游览"] },
  { name: "箱根", country: "日本", region: "神奈川", continent: "亚洲", type: "自然景观", description: "温泉胜地，可远眺富士山", bestSeason: "全年", duration: "1-2 天", difficulty: "简单", fullDescription: "箱根是日本著名的温泉胜地，可以远眺富士山，还有大涌谷等自然景观。", highlights: ["温泉体验", "大涌谷", "芦之湖"], tips: ["购买箱根周游券", "尝试黑鸡蛋", "建议住一晚温泉旅馆"] },
  { name: "广岛和平纪念公园", country: "日本", region: "广岛", continent: "亚洲", type: "历史古迹", description: "纪念原子弹爆炸遇难者", bestSeason: "全年", duration: "2-3 小时", difficulty: "简单", fullDescription: "和平纪念公园是为纪念 1945 年原子弹爆炸遇难者而建，包括和平纪念资料馆和原爆圆顶屋。", highlights: ["原爆圆顶屋", "和平纪念资料馆", "和平之火"], tips: ["保持肃静", "认真了解历史", "可结合宫岛游览"] },
  { name: "金阁寺", country: "日本", region: "京都", continent: "亚洲", type: "历史古迹", description: "金色外墙的禅宗寺庙", bestSeason: "春秋", duration: "1-2 小时", difficulty: "简单", fullDescription: "金阁寺正式名称为鹿苑寺，因其外墙贴满金箔而得名，是京都的代表性建筑。", highlights: ["金色舍利殿", "镜湖池", "庭园"], tips: ["早上光线好适合拍照", "结合银阁寺游览", "周边有茶道体验"] },
  { name: "北海道", country: "日本", region: "北海道", continent: "亚洲", type: "自然景观", description: "日本最北端，冬季雪景绝美", bestSeason: "冬季滑雪、夏季花海", duration: "3-5 天", difficulty: "简单", fullDescription: "北海道是日本最北端的岛屿，以冬季滑雪、夏季花海和新鲜海鲜闻名。", highlights: ["札幌雪祭", "富良野花田", "小樽运河"], tips: ["冬季注意保暖", "品尝新鲜海鲜", "可购买白色恋人"] },
  { name: "冲绳美丽海水族馆", country: "日本", region: "冲绳", continent: "亚洲", type: "文化体验", description: "世界级的海洋水族馆", bestSeason: "全年", duration: "3-4 小时", difficulty: "简单", fullDescription: "美丽海水族馆拥有世界最大的水族箱之一，可以看到鲸鲨等大型海洋生物。", highlights: ["鲸鲨展示", "海豚表演", "珊瑚礁展示"], tips: ["观看喂食表演", "结合海洋博公园", "预留充足时间"] },

  // 韩国
  { name: "景福宫", country: "韩国", region: "首尔", continent: "亚洲", type: "历史古迹", description: "朝鲜王朝正宫", bestSeason: "春秋", duration: "2-3 小时", difficulty: "简单", fullDescription: "景福宫是朝鲜王朝的正宫，是首尔最具代表性的历史建筑，可以体验韩国传统文化。", highlights: ["勤政殿", "交泰殿", "国立古宫博物馆"], tips: ["穿韩服免费入场", "观看守门将换岗仪式", "结合北村韩屋村游览"] },
  { name: "济州岛", country: "韩国", region: "济州", continent: "亚洲", type: "自然景观", description: "韩国最大岛屿，火山地貌", bestSeason: "春秋", duration: "3-5 天", difficulty: "简单", fullDescription: "济州岛是韩国最大的岛屿，以火山地貌、海滩和独特文化闻名，是度假胜地。", highlights: ["汉拿山", "城山日出峰", "涉地可支"], tips: ["租车自驾最方便", "品尝黑猪肉", "购买橘子产品"] },
  { name: "釜山海云台", country: "韩国", region: "釜山", continent: "亚洲", type: "海滩度假", description: "韩国最著名的海滩", bestSeason: "夏季", duration: "半天", difficulty: "简单", fullDescription: "海云台是韩国最著名的海滩，夏季吸引大量游客，周边有高级酒店和餐厅。", highlights: ["海水浴场", "冬柏公园", "海云台市场"], tips: ["夏季人多注意安全", "可结合广安里", "品尝海鲜"] },
  { name: "N 首尔塔", country: "韩国", region: "首尔", continent: "亚洲", type: "城市地标", description: "首尔地标，爱情锁圣地", bestSeason: "全年", duration: "2 小时", difficulty: "简单", fullDescription: "N 首尔塔位于南山之上，是首尔的地标建筑，夜晚的灯光秀和爱情锁墙很受欢迎。", highlights: ["观景台", "爱情锁墙", "灯光秀"], tips: ["傍晚看夜景最佳", "可乘坐缆车", "可购买爱情锁"] },
  { name: "庆州历史区", country: "韩国", region: "庆尚北道", continent: "亚洲", type: "历史古迹", description: "新罗王朝千年古都", bestSeason: "春秋", duration: "1-2 天", difficulty: "简单", fullDescription: "庆州是新罗王朝的千年古都，拥有众多历史遗迹，被誉为没有围墙的博物馆。", highlights: ["佛国寺", "石窟庵", "大陵苑"], tips: ["租自行车游览", "结合安东游览", "品尝传统韩食"] },

  // 泰国
  { name: "大皇宫", country: "泰国", region: "曼谷", continent: "亚洲", type: "历史古迹", description: "泰国王室宫殿，金碧辉煌", bestSeason: "11 月 -2 月", duration: "2-3 小时", difficulty: "简单", fullDescription: "大皇宫是泰国王室的宫殿，建筑金碧辉煌，是曼谷最著名的景点。", highlights: ["玉佛寺", "节基殿", "兜率殿"], tips: ["穿着得体", "早上前往避开人流", "可结合卧佛寺游览"] },
  { name: "普吉岛", country: "泰国", region: "普吉", continent: "亚洲", type: "海滩度假", description: "泰国最大岛屿，度假天堂", bestSeason: "11 月 -4 月", duration: "3-5 天", difficulty: "简单", fullDescription: "普吉岛是泰国最大的岛屿，以美丽的海滩、丰富的水上活动和夜生活闻名。", highlights: ["芭东海滩", "皮皮岛一日游", "幻多奇乐园"], tips: ["注意防晒", "参加出海活动", "体验泰式按摩"] },
  { name: "清迈古城", country: "泰国", region: "清迈", continent: "亚洲", type: "历史古迹", description: "泰北玫瑰，古老寺庙众多", bestSeason: "11 月 -2 月", duration: "2-3 天", difficulty: "简单", fullDescription: "清迈古城保留了众多古老寺庙和城墙，是体验泰北文化的绝佳地点。", highlights: ["契迪龙寺", "帕辛寺", "周日夜市"], tips: ["租摩托车游览", "参加烹饪课程", "体验大象保护营"] },
  { name: "苏梅岛", country: "泰国", region: "苏梅", continent: "亚洲", type: "海滩度假", description: "椰林树影的度假岛屿", bestSeason: "12 月 -8 月", duration: "3-5 天", difficulty: "简单", fullDescription: "苏梅岛以椰林、海滩和豪华度假村闻名，是蜜月度假的理想选择。", highlights: ["查汶海滩", "大佛", "安通国家海洋公园"], tips: ["选择海边度假村", "参加浮潜活动", "品尝椰子冰淇淋"] },
  { name: "芭提雅", country: "泰国", region: "春武里", continent: "亚洲", type: "海滩度假", description: "东方夏威夷，夜生活丰富", bestSeason: "11 月 -3 月", duration: "2-3 天", difficulty: "简单", fullDescription: "芭提雅以丰富的夜生活和水上活动闻名，是泰国著名的海滨度假城市。", highlights: ["真理寺", "东芭乐园", "步行街"], tips: ["注意个人财物", "体验人妖秀", "可结合格兰岛"] },

  // 新加坡
  { name: "滨海湾花园", country: "新加坡", region: "新加坡", continent: "亚洲", type: "自然景观", description: "未来感十足的超级树花园", bestSeason: "全年", duration: "3-4 小时", difficulty: "简单", fullDescription: "滨海湾花园是新加坡的标志性景点，以超级树和两个大型温室闻名。", highlights: ["超级树灯光秀", "云雾林", "花穹"], tips: ["晚上看灯光秀", "购买联票更划算", "室内较冷带外套"] },
  { name: "圣淘沙", country: "新加坡", region: "新加坡", continent: "亚洲", type: "文化体验", description: "综合度假岛屿", bestSeason: "全年", duration: "1-2 天", difficulty: "简单", fullDescription: "圣淘沙是新加坡的综合度假岛屿，有环球影城、水族馆等多个景点。", highlights: ["环球影城", "S.E.A.海洋馆", "西乐索海滩"], tips: ["购买通票更划算", "预留一整天", "可乘坐缆车"] },
  { name: "鱼尾狮公园", country: "新加坡", region: "新加坡", continent: "亚洲", type: "城市地标", description: "新加坡标志性雕塑", bestSeason: "全年", duration: "1 小时", difficulty: "简单", fullDescription: "鱼尾狮是新加坡的标志性雕塑，位于滨海湾，是游客必打卡的景点。", highlights: ["鱼尾狮雕像", "滨海湾景色", "金沙酒店"], tips: ["傍晚拍照光线好", "可结合滨海湾游览", "晚上有灯光秀"] },
  { name: "牛车水", country: "新加坡", region: "新加坡", continent: "亚洲", type: "文化体验", description: "新加坡唐人街", bestSeason: "全年", duration: "2-3 小时", difficulty: "简单", fullDescription: "牛车水是新加坡的唐人街，保留了浓厚的中华文化特色，有很多传统店铺和美食。", highlights: ["佛牙寺", "麦士威美食中心", "传统店铺"], tips: ["品尝海南鸡饭", "购买手信", "体验茶文化"] },

  // 马来西亚
  { name: "双子塔", country: "马来西亚", region: "吉隆坡", continent: "亚洲", type: "城市地标", description: "曾是世界最高建筑", bestSeason: "全年", duration: "2 小时", difficulty: "简单", fullDescription: "双子塔是吉隆坡的地标建筑，曾是世界最高建筑，现在仍可登塔观景。", highlights: ["空中天桥", "观景台", "阳光广场"], tips: ["提前预约登塔", "晚上拍照更美", "可结合 KLCC 公园"] },
  { name: "兰卡威", country: "马来西亚", region: "吉打", continent: "亚洲", type: "海滩度假", description: "热带岛屿度假胜地", bestSeason: "11 月 -4 月", duration: "3-4 天", difficulty: "简单", fullDescription: "兰卡威是马来西亚著名的度假岛屿，以美丽的海滩、热带雨林和免税购物闻名。", highlights: ["天空之桥", "红树林", "珍南海滩"], tips: ["租车游览", "参加跳岛游", "购买免税商品"] },
  { name: "马六甲古城", country: "马来西亚", region: "马六甲", continent: "亚洲", type: "历史古迹", description: "世界文化遗产", bestSeason: "全年", duration: "1-2 天", difficulty: "简单", fullDescription: "马六甲古城是世界文化遗产，融合了马来、中国、印度和欧洲文化。", highlights: ["荷兰红屋", "圣保罗山", "鸡场街"], tips: ["周末有夜市", "品尝娘惹菜", "可乘坐三轮车"] },
  { name: "云顶高原", country: "马来西亚", region: "彭亨", continent: "亚洲", type: "文化体验", description: "高原度假胜地", bestSeason: "全年", duration: "1 天", difficulty: "简单", fullDescription: "云顶高原是马来西亚著名的高原度假胜地，有赌场、主题公园和购物中心。", highlights: ["云顶赌场", "主题公园", "缆车"], tips: ["带外套天气较凉", "可一日游", "注意赌博风险"] },

  // 印度尼西亚
  { name: "巴厘岛", country: "印度尼西亚", region: "巴厘", continent: "亚洲", type: "海滩度假", description: "诸神之岛，度假天堂", bestSeason: "4 月 -10 月", duration: "5-7 天", difficulty: "简单", fullDescription: "巴厘岛是印度尼西亚最著名的旅游岛屿，以海滩、寺庙和文化闻名。", highlights: ["海神庙", "乌布", "金巴兰海滩"], tips: ["租摩托车游览", "体验 SPA", "观看传统舞蹈"] },
  { name: "婆罗浮屠", country: "印度尼西亚", region: "日惹", continent: "亚洲", type: "历史古迹", description: "世界最大佛教寺庙", bestSeason: "4 月 -10 月", duration: "半天", difficulty: "简单", fullDescription: "婆罗浮屠是世界上最大的佛教寺庙，建于 9 世纪，是世界文化遗产。", highlights: ["日出观赏", "浮雕", "佛塔"], tips: ["早上看日出", "请导游讲解", "穿着得体"] },
  { name: "科莫多国家公园", country: "印度尼西亚", region: "东努沙登加拉", continent: "亚洲", type: "自然景观", description: "科莫多龙栖息地", bestSeason: "4 月 -12 月", duration: "2-3 天", difficulty: "中等", fullDescription: "科莫多国家公园是科莫多龙的栖息地，也是世界著名的潜水胜地。", highlights: ["科莫多龙", "粉红海滩", "潜水"], tips: ["跟随导游", "注意安全距离", "可结合潜水"] },
  { name: "雅加达独立广场", country: "印度尼西亚", region: "雅加达", continent: "亚洲", type: "城市地标", description: "印尼国家象征", bestSeason: "全年", duration: "2 小时", difficulty: "简单", fullDescription: "独立广场是雅加达的中心广场，有国家纪念塔等标志性建筑。", highlights: ["国家纪念塔", "独立宫", "国家博物馆"], tips: ["可登塔观景", "结合周边景点", "注意防晒"] },

  // 印度
  { name: "泰姬陵", country: "印度", region: "阿格拉", continent: "亚洲", type: "历史古迹", description: "爱情象征，世界七大奇迹", bestSeason: "10 月 -3 月", duration: "2-3 小时", difficulty: "简单", fullDescription: "泰姬陵是莫卧儿皇帝沙贾汗为纪念爱妻而建，被誉为爱情的象征，是世界七大奇迹之一。", highlights: ["白色大理石建筑", "对称设计", "精美雕刻"], tips: ["早上前往避开人流", "周五闭馆", "可结合阿格拉堡"] },
  { name: "德里红堡", country: "印度", region: "德里", continent: "亚洲", type: "历史古迹", description: "莫卧儿王朝宫殿", bestSeason: "10 月 -3 月", duration: "2-3 小时", difficulty: "简单", fullDescription: "红堡是莫卧儿王朝的宫殿，由红色砂岩建造，是世界文化遗产。", highlights: ["拉合尔门", "觐见宫", "声光秀"], tips: ["晚上有声光秀", "结合月光集市", "注意防晒"] },
  { name: "斋浦尔风之宫", country: "印度", region: "拉贾斯坦邦", continent: "亚洲", type: "历史古迹", description: "粉色之城的地标", bestSeason: "10 月 -3 月", duration: "1-2 小时", difficulty: "简单", fullDescription: "风之宫是斋浦尔的地标建筑，以其独特的蜂巢式设计闻名。", highlights: ["953 扇窗户", "粉色外墙", "城市宫殿"], tips: ["早上拍照光线好", "结合城市宫殿", "可体验热气球"] },
  { name: "瓦拉纳西恒河", country: "印度", region: "北方邦", continent: "亚洲", type: "文化体验", description: "印度教圣城", bestSeason: "10 月 -3 月", duration: "1-2 天", difficulty: "中等", fullDescription: "瓦拉纳西是印度教圣城，恒河晨祭是世界上最古老的宗教仪式之一。", highlights: ["恒河晨祭", "火葬场", "老城区"], tips: ["尊重宗教习俗", "早上观看晨祭", "注意卫生"] },
  { name: "喀拉拉邦回水", country: "印度", region: "喀拉拉邦", continent: "亚洲", type: "自然景观", description: "热带水乡风光", bestSeason: "9 月 -3 月", duration: "1-2 天", difficulty: "简单", fullDescription: "喀拉拉邦回水是热带水乡，可以乘坐船屋体验独特的水上生活。", highlights: ["船屋体验", "椰林风光", "阿勒皮"], tips: ["预订船屋过夜", "品尝当地美食", "体验阿育吠陀"] },

  // 越南
  { name: "下龙湾", country: "越南", region: "广宁", continent: "亚洲", type: "自然景观", description: "海上桂林，世界自然遗产", bestSeason: "10 月 -4 月", duration: "1-2 天", difficulty: "简单", fullDescription: "下龙湾以数千个石灰岩岛屿和洞穴闻名，被誉为海上桂林，是世界自然遗产。", highlights: ["乘船游览", "天宫洞", "蒂托夫岛"], tips: ["选择过夜游船", "体验皮划艇", "品尝海鲜"] },
  { name: "会安古城", country: "越南", region: "广南", continent: "亚洲", type: "历史古迹", description: "世界文化遗产", bestSeason: "2 月 -5 月", duration: "1-2 天", difficulty: "简单", fullDescription: "会安古城是世界文化遗产，保留了古老的建筑和传统文化。", highlights: ["日本桥", "灯笼街", "定制奥黛"], tips: ["晚上看灯笼", "定制衣服", "品尝法包"] },
  { name: "胡志明市", country: "越南", region: "南部", continent: "亚洲", type: "城市地标", description: "越南最大城市", bestSeason: "12 月 -4 月", duration: "2-3 天", difficulty: "简单", fullDescription: "胡志明市是越南最大的城市，融合了法式建筑和现代都市风貌。", highlights: ["圣母大教堂", "中央邮局", "战争遗迹博物馆"], tips: ["体验摩托车", "品尝河粉", "游览湄公河三角洲"] },
  { name: "沙巴", country: "越南", region: "老街", continent: "亚洲", type: "自然景观", description: "山城避暑胜地", bestSeason: "9 月 -11 月", duration: "2-3 天", difficulty: "中等", fullDescription: "沙巴是越南北部的山城，以梯田和少数民族文化闻名。", highlights: ["梯田", "番西邦峰", "少数民族村落"], tips: ["徒步游览", "体验民宿", "购买手工艺品"] },

  // 柬埔寨
  { name: "吴哥窟", country: "柬埔寨", region: "暹粒", continent: "亚洲", type: "历史古迹", description: "世界七大奇迹，高棉文明象征", bestSeason: "11 月 -3 月", duration: "2-3 天", difficulty: "中等", fullDescription: "吴哥窟是世界上最大的宗教建筑，是高棉文明的象征，世界七大奇迹之一。", highlights: ["日出观赏", "巴戎寺", "塔普伦寺"], tips: ["购买多日票", "早上看日出", "请导游讲解"] },
  { name: "金边大皇宫", country: "柬埔寨", region: "金边", continent: "亚洲", type: "历史古迹", description: "柬埔寨王室宫殿", bestSeason: "11 月 -3 月", duration: "2 小时", difficulty: "简单", fullDescription: "金边大皇宫是柬埔寨王室的宫殿，建筑风格独特，金碧辉煌。", highlights: ["银殿", "王座厅", "纳卡亭"], tips: ["穿着得体", "可结合独立纪念碑", "早上前往"] },

  // 缅甸
  { name: "蒲甘佛塔", country: "缅甸", region: "曼德勒省", continent: "亚洲", type: "历史古迹", description: "万塔之城", bestSeason: "11 月 -2 月", duration: "2-3 天", difficulty: "简单", fullDescription: "蒲甘有数千座佛塔，是世界上最壮观的考古遗址之一。", highlights: ["热气球", "阿南达寺", "日落观赏"], tips: ["租电动车游览", "乘坐热气球", "登塔看日落"] },
  { name: "仰光大金塔", country: "缅甸", region: "仰光", continent: "亚洲", type: "历史古迹", description: "缅甸最神圣的佛塔", bestSeason: "11 月 -2 月", duration: "2 小时", difficulty: "简单", fullDescription: "大金塔是缅甸最神圣的佛塔，塔身贴满金箔，夜晚灯光璀璨。", highlights: ["金色佛塔", "四周小塔", "夜间灯光"], tips: ["赤脚进入", "穿着得体", "晚上更壮观"] },

  // 菲律宾
  { name: "长滩岛", country: "菲律宾", region: "阿克兰", continent: "亚洲", type: "海滩度假", description: "世界最美海滩之一", bestSeason: "11 月 -4 月", duration: "3-5 天", difficulty: "简单", fullDescription: "长滩岛以 4 公里长的白色沙滩闻名，是世界著名的海滩度假胜地。", highlights: ["白沙滩", "日落帆船", "水上活动"], tips: ["选择 S1-S3 区域", "看日落", "体验跳岛游"] },
  { name: "巴拉望", country: "菲律宾", region: "巴拉望", continent: "亚洲", type: "自然景观", description: "菲律宾最后的处女地", bestSeason: "11 月 -5 月", duration: "3-5 天", difficulty: "简单", fullDescription: "巴拉望以原始的自然风光、地下河和珊瑚礁闻名。", highlights: ["地下河", "科隆岛", "爱妮岛"], tips: ["参加跳岛游", "体验潜水", "保护环境"] },
  { name: "薄荷岛", country: "菲律宾", region: "保和", continent: "亚洲", type: "自然景观", description: "巧克力山和眼镜猴", bestSeason: "11 月 -5 月", duration: "2-3 天", difficulty: "简单", fullDescription: "薄荷岛以巧克力山、眼镜猴和白色海滩闻名。", highlights: ["巧克力山", "眼镜猴保护区", "处女岛"], tips: ["租摩托车游览", "看眼镜猴", "体验潜水"] },

  // 斯里兰卡
  { name: "狮子岩", country: "斯里兰卡", region: "中部", continent: "亚洲", type: "历史古迹", description: "天空之城", bestSeason: "1 月 -9 月", duration: "半天", difficulty: "中等", fullDescription: "狮子岩是一座建在巨大岩石上的古代宫殿，被誉为天空之城。", highlights: ["岩石宫殿", "壁画", "俯瞰景色"], tips: ["早上前往避暑", "带足水", "穿舒适的鞋"] },
  { name: "康提佛牙寺", country: "斯里兰卡", region: "康提", continent: "亚洲", type: "历史古迹", description: "供奉佛牙舍利", bestSeason: "全年", duration: "2 小时", difficulty: "简单", fullDescription: "佛牙寺供奉着佛陀的牙齿舍利，是斯里兰卡最神圣的佛教寺庙。", highlights: ["佛牙舍利", "宗教仪式", "康提湖"], tips: ["穿着得体", "参加晚间仪式", "可结合康提湖"] },
  { name: "米内日亚国家公园", country: "斯里兰卡", region: "中部", continent: "亚洲", type: "自然景观", description: "大象聚集地", bestSeason: "7 月 -10 月", duration: "半天", difficulty: "简单", fullDescription: "米内日亚国家公园是观赏野生大象的最佳地点。", highlights: ["野生大象", "Safari 体验", "鸟类观察"], tips: ["参加 Safari", "带望远镜", "尊重野生动物"] },

  // 马尔代夫
  { name: "马尔代夫", country: "马尔代夫", region: "全国", continent: "亚洲", type: "海滩度假", description: "印度洋上的珍珠", bestSeason: "11 月 -4 月", duration: "5-7 天", difficulty: "简单", fullDescription: "马尔代夫以水上屋、珊瑚礁和清澈海水闻名，是蜜月度假的天堂。", highlights: ["水上屋", "浮潜", "日落巡航"], tips: ["选择合适岛屿", "体验水上屋", "注意防晒"] },

  // 阿联酋
  { name: "迪拜哈利法塔", country: "阿联酋", region: "迪拜", continent: "亚洲", type: "城市地标", description: "世界最高建筑", bestSeason: "11 月 -3 月", duration: "2 小时", difficulty: "简单", fullDescription: "哈利法塔是世界最高建筑，高 828 米，可以俯瞰整个迪拜。", highlights: ["观景台", "灯光秀", "迪拜喷泉"], tips: ["傍晚前往看日落", "提前购票", "结合迪拜购物中心"] },
  { name: "阿布扎比谢赫扎耶德清真寺", country: "阿联酋", region: "阿布扎比", continent: "亚洲", type: "历史古迹", description: "世界最美清真寺之一", bestSeason: "11 月 -3 月", duration: "2 小时", difficulty: "简单", fullDescription: "谢赫扎耶德清真寺是阿联酋最大的清真寺，建筑精美绝伦。", highlights: ["白色大理石", "金色装饰", "巨型吊灯"], tips: ["穿着得体", "提供长袍", "可参加导览"] },
  { name: "棕榈岛", country: "阿联酋", region: "迪拜", continent: "亚洲", type: "城市地标", description: "世界第八大奇迹", bestSeason: "全年", duration: "半天", difficulty: "简单", fullDescription: "棕榈岛是人工建造的棕榈树形状岛屿，是世界第八大奇迹。", highlights: ["亚特兰蒂斯酒店", "观景台", "海滩"], tips: ["乘坐单轨列车", "参观亚特兰蒂斯", "可结合帆船酒店"] },

  // 以色列
  { name: "耶路撒冷老城", country: "以色列", region: "耶路撒冷", continent: "亚洲", type: "历史古迹", description: "三大宗教圣地", bestSeason: "春秋", duration: "1-2 天", difficulty: "简单", fullDescription: "耶路撒冷老城是犹太教、基督教和伊斯兰教的圣地，有众多宗教遗迹。", highlights: ["哭墙", "圣墓教堂", "圆顶清真寺"], tips: ["尊重宗教习俗", "穿着得体", "注意安全"] },
  { name: "死海", country: "以色列", region: "南部", continent: "亚洲", type: "自然景观", description: "世界最低点", bestSeason: "春秋", duration: "1 天", difficulty: "简单", fullDescription: "死海是世界最低点，盐度极高，人可以漂浮在水面上。", highlights: ["漂浮体验", "死海泥", "日出日落"], tips: ["不要潜水", "保护眼睛", "冲洗干净"] },

  // 土耳其
  { name: "圣索菲亚大教堂", country: "土耳其", region: "伊斯坦布尔", continent: "亚洲", type: "历史古迹", description: "拜占庭建筑杰作", bestSeason: "春秋", duration: "2 小时", difficulty: "简单", fullDescription: "圣索菲亚大教堂是拜占庭建筑的杰作，曾是教堂、清真寺，现在是博物馆。", highlights: ["巨型穹顶", "马赛克", "历史变迁"], tips: ["早上前往", "请导游讲解", "结合蓝色清真寺"] },
  { name: "卡帕多奇亚", country: "土耳其", region: "中部", continent: "亚洲", type: "自然景观", description: "月球地貌，热气球胜地", bestSeason: "4 月 -10 月", duration: "2-3 天", difficulty: "简单", fullDescription: "卡帕多奇亚以奇特的岩石地貌和热气球闻名，被誉为月球地貌。", highlights: ["热气球", "洞穴酒店", "地下城"], tips: ["乘坐热气球", "住洞穴酒店", "租 ATV 游览"] },
  { name: "棉花堡", country: "土耳其", region: "代尼兹利", continent: "亚洲", type: "自然景观", description: "白色钙化池", bestSeason: "春秋", duration: "半天", difficulty: "简单", fullDescription: "棉花堡是白色的钙化池，温泉水从山上流下，形成独特的景观。", highlights: ["钙化池", "温泉", "希拉波利斯古城"], tips: ["赤脚进入", "带泳衣", "结合古城游览"] },

  // ========== 欧洲 (Europe) ==========
  // 法国
  { name: "埃菲尔铁塔", country: "法国", region: "巴黎", continent: "欧洲", type: "城市地标", description: "巴黎象征，世界最著名建筑", bestSeason: "全年", duration: "2-3 小时", difficulty: "简单", fullDescription: "埃菲尔铁塔是巴黎的象征，高 330 米，是世界上最著名的建筑之一。", highlights: ["观景台", "灯光秀", "香槟吧"], tips: ["傍晚看夜景", "提前购票", "可结合塞纳河游船"] },
  { name: "卢浮宫", country: "法国", region: "巴黎", continent: "欧洲", type: "历史古迹", description: "世界最大博物馆", bestSeason: "全年", duration: "半天 -1 天", difficulty: "简单", fullDescription: "卢浮宫是世界最大的博物馆，收藏了包括蒙娜丽莎在内的无数艺术珍品。", highlights: ["蒙娜丽莎", "维纳斯", "玻璃金字塔"], tips: ["预留充足时间", "提前购票", "请导游讲解"] },
  { name: "凡尔赛宫", country: "法国", region: "巴黎郊区", continent: "欧洲", type: "历史古迹", description: "法国王室宫殿", bestSeason: "春秋", duration: "半天", difficulty: "简单", fullDescription: "凡尔赛宫是法国王室的宫殿，以镜厅和花园闻名。", highlights: ["镜厅", "花园", "特里亚农宫"], tips: ["预留一天时间", "观看喷泉表演", "可租自行车"] },
  { name: "普罗旺斯", country: "法国", region: "南部", continent: "欧洲", type: "自然景观", description: "薰衣草之乡", bestSeason: "6 月 -8 月", duration: "2-3 天", difficulty: "简单", fullDescription: "普罗旺斯以薰衣草田、葡萄酒和阳光闻名，是浪漫的代名词。", highlights: ["薰衣草田", "阿维尼翁", "戛纳"], tips: ["6-7 月看薰衣草", "品尝葡萄酒", "自驾最方便"] },
  { name: "尼斯", country: "法国", region: "蓝色海岸", continent: "欧洲", type: "海滩度假", description: "地中海明珠", bestSeason: "5 月 -10 月", duration: "2-3 天", difficulty: "简单", fullDescription: "尼斯是法国蓝色海岸的明珠，以海滩、阳光和老城闻名。", highlights: ["英国人大道", "老城", "城堡山"], tips: ["享受海滩", "品尝海鲜", "可结合摩纳哥"] },
  { name: "霞慕尼", country: "法国", region: "阿尔卑斯山", continent: "欧洲", type: "自然景观", description: "阿尔卑斯登山胜地", bestSeason: "夏季徒步、冬季滑雪", duration: "2-3 天", difficulty: "中等", fullDescription: "霞慕尼是阿尔卑斯山的登山胜地，可以乘坐缆车到达南针峰。", highlights: ["南针峰", "冰海", "勃朗峰"], tips: ["乘坐缆车", "注意高原反应", "冬季可滑雪"] },
  { name: "圣米歇尔山", country: "法国", region: "诺曼底", continent: "欧洲", type: "历史古迹", description: "海上城堡", bestSeason: "春秋", duration: "1 天", difficulty: "简单", fullDescription: "圣米歇尔山是一座建在潮汐岛上的修道院，被誉为海上城堡。", highlights: ["修道院", "潮汐", "中世纪街道"], tips: ["查看潮汐时间", "预留半天", "可结合诺曼底"] },

  // 英国
  { name: "大本钟", country: "英国", region: "伦敦", continent: "欧洲", type: "城市地标", description: "伦敦标志性建筑", bestSeason: "全年", duration: "1 小时", difficulty: "简单", fullDescription: "大本钟是伦敦的标志性建筑，位于威斯敏斯特宫旁。", highlights: ["钟楼", "威斯敏斯特宫", "泰晤士河"], tips: ["外部拍照", "结合伦敦眼", "可乘坐游船"] },
  { name: "伦敦塔桥", country: "英国", region: "伦敦", continent: "欧洲", type: "城市地标", description: "伦敦象征", bestSeason: "全年", duration: "2 小时", difficulty: "简单", fullDescription: "伦敦塔桥是伦敦的象征，可以登上桥塔俯瞰泰晤士河。", highlights: ["玻璃步道", "引擎室", "塔桥展览"], tips: ["购买联票", "傍晚拍照", "结合伦敦塔"] },
  { name: "大英博物馆", country: "英国", region: "伦敦", continent: "欧洲", type: "历史古迹", description: "世界著名博物馆", bestSeason: "全年", duration: "半天 -1 天", difficulty: "简单", fullDescription: "大英博物馆是世界著名的博物馆，收藏了来自世界各地的文物。", highlights: ["罗塞塔石碑", "埃及木乃伊", "中国文物"], tips: ["免费入场", "预留充足时间", "请导游讲解"] },
  { name: "巨石阵", country: "英国", region: "威尔特郡", continent: "欧洲", type: "历史古迹", description: "史前遗迹", bestSeason: "春秋", duration: "半天", difficulty: "简单", fullDescription: "巨石阵是史前遗迹，由巨大的石头组成，至今仍是谜。", highlights: ["石圈", "游客中心", "古代房屋"], tips: ["提前预约", "结合巴斯游览", "听讲解"] },
  { name: "爱丁堡城堡", country: "英国", region: "苏格兰", continent: "欧洲", type: "历史古迹", description: "苏格兰象征", bestSeason: "春秋", duration: "2-3 小时", difficulty: "中等", fullDescription: "爱丁堡城堡位于死火山岩上，是苏格兰的象征。", highlights: ["王冠宝石", "命运之石", "军乐节"], tips: ["穿舒适的鞋", "8 月有军乐节", "结合皇家英里"] },
  { name: "温德米尔湖", country: "英国", region: "湖区", continent: "欧洲", type: "自然景观", description: "英国最大湖泊", bestSeason: "春夏", duration: "1-2 天", difficulty: "简单", fullDescription: "温德米尔湖是英国最大的湖泊，以优美的湖光山色闻名。", highlights: ["游船", "徒步", "彼得兔博物馆"], tips: ["乘坐游船", "徒步游览", "可结合约克"] },
  { name: "剑桥大学", country: "英国", region: "剑桥", continent: "欧洲", type: "文化体验", description: "世界顶尖学府", bestSeason: "春秋", duration: "半天", difficulty: "简单", fullDescription: "剑桥大学是世界顶尖学府，以古老的学院和康河闻名。", highlights: ["国王学院", "康河撑船", "数学桥"], tips: ["体验撑船", "参观学院", "结合牛津"] },

  // 意大利
  { name: "罗马斗兽场", country: "意大利", region: "罗马", continent: "欧洲", type: "历史古迹", description: "古罗马象征", bestSeason: "春秋", duration: "2-3 小时", difficulty: "简单", fullDescription: "罗马斗兽场是古罗马的象征，是世界上最大的圆形剧场。", highlights: ["竞技场", "地下层", "观景台"], tips: ["提前购票", "请导游讲解", "结合古罗马广场"] },
  { name: "威尼斯水城", country: "意大利", region: "威尼斯", continent: "欧洲", type: "城市地标", description: "水上都市", bestSeason: "春秋", duration: "2-3 天", difficulty: "简单", fullDescription: "威尼斯是建在水上的城市，以运河、贡多拉和圣马可广场闻名。", highlights: ["圣马可广场", "贡多拉", "叹息桥"], tips: ["乘坐贡多拉", "避开洪水季", "品尝墨鱼面"] },
  { name: "佛罗伦萨圣母百花大教堂", country: "意大利", region: "佛罗伦萨", continent: "欧洲", type: "历史古迹", description: "文艺复兴杰作", bestSeason: "春秋", duration: "2 小时", difficulty: "简单", fullDescription: "圣母百花大教堂是文艺复兴时期的建筑杰作，穹顶由布鲁内莱斯基设计。", highlights: ["穹顶", "乔托钟楼", "洗礼堂"], tips: ["登穹顶俯瞰", "提前预约", "结合乌菲兹美术馆"] },
  { name: "比萨斜塔", country: "意大利", region: "比萨", continent: "欧洲", type: "历史古迹", description: "世界著名斜塔", bestSeason: "春秋", duration: "1-2 小时", difficulty: "简单", fullDescription: "比萨斜塔是世界著名的斜塔，由于地基问题而倾斜。", highlights: ["斜塔", "大教堂", "洗礼堂"], tips: ["登塔需预约", "拍照打卡", "可结合佛罗伦萨"] },
  { name: "五渔村", country: "意大利", region: "利古里亚", continent: "欧洲", type: "自然景观", description: "彩色悬崖村庄", bestSeason: "4 月 -10 月", duration: "1-2 天", difficulty: "中等", fullDescription: "五渔村是五个建在悬崖上的彩色村庄，是世界文化遗产。", highlights: ["马纳罗拉", "徒步小径", "海鲜"], tips: ["购买火车通票", "徒步游览", "品尝海鲜"] },
  { name: "阿马尔菲海岸", country: "意大利", region: "坎帕尼亚", continent: "欧洲", type: "海滩度假", description: "世界最美海岸线", bestSeason: "5 月 -10 月", duration: "2-3 天", difficulty: "简单", fullDescription: "阿马尔菲海岸是世界最美海岸线之一，以悬崖小镇和蔚蓝海水闻名。", highlights: ["波西塔诺", "阿马尔菲", "拉韦洛"], tips: ["自驾或乘船", "品尝柠檬酒", "预留充足时间"] },
  { name: "米兰大教堂", country: "意大利", region: "米兰", continent: "欧洲", type: "历史古迹", description: "世界最大哥特式教堂", bestSeason: "全年", duration: "2 小时", difficulty: "简单", fullDescription: "米兰大教堂是世界最大的哥特式教堂，建筑精美绝伦。", highlights: ["教堂内部", "屋顶露台", "埃马努埃莱拱廊"], tips: ["登屋顶俯瞰", "穿着得体", "结合购物"] },
  { name: "庞贝古城", country: "意大利", region: "那不勒斯", continent: "欧洲", type: "历史古迹", description: "被火山掩埋的古城", bestSeason: "春秋", duration: "半天", difficulty: "简单", fullDescription: "庞贝古城被维苏威火山喷发掩埋，保存了古罗马时期的城市原貌。", highlights: ["古城遗址", "壁画", "石膏模型"], tips: ["请导游讲解", "穿舒适的鞋", "结合维苏威火山"] },
  { name: "科莫湖", country: "意大利", region: "伦巴第", continent: "欧洲", type: "自然景观", description: "意大利最美湖泊", bestSeason: "5 月 -10 月", duration: "1-2 天", difficulty: "简单", fullDescription: "科莫湖是意大利最美的湖泊，以湖光山色和豪华别墅闻名。", highlights: ["游船", "贝拉焦", "别墅参观"], tips: ["乘坐游船", "游览小镇", "可结合米兰"] },

  // 西班牙
  { name: "圣家堂", country: "西班牙", region: "巴塞罗那", continent: "欧洲", type: "历史古迹", description: "高迪杰作，仍在建造", bestSeason: "全年", duration: "2-3 小时", difficulty: "简单", fullDescription: "圣家堂是高迪的杰作，从 1882 年开始建造至今未完工。", highlights: ["诞生立面", "受难立面", "彩色玻璃"], tips: ["提前购票", "请导游讲解", "登塔俯瞰"] },
  { name: "阿尔罕布拉宫", country: "西班牙", region: "格拉纳达", continent: "欧洲", type: "历史古迹", description: "摩尔人宫殿", bestSeason: "春秋", duration: "半天", difficulty: "简单", fullDescription: "阿尔罕布拉宫是摩尔人在西班牙的宫殿，是伊斯兰建筑的杰作。", highlights: ["纳塞瑞斯宫殿", "赫内拉利费", "阿尔卡萨瓦"], tips: ["提前很久预约", "请导游讲解", "预留半天"] },
  { name: "巴塞罗那奎尔公园", country: "西班牙", region: "巴塞罗那", continent: "欧洲", type: "城市地标", description: "高迪设计的公园", bestSeason: "春秋", duration: "2 小时", difficulty: "简单", fullDescription: "奎尔公园是高迪设计的公园，以彩色马赛克和奇特建筑闻名。", highlights: ["马赛克蜥蜴", "百柱厅", "长椅"], tips: ["提前购票", "早上前往", "结合圣家堂"] },
  { name: "马德里皇宫", country: "西班牙", region: "马德里", continent: "欧洲", type: "历史古迹", description: "西班牙王室宫殿", bestSeason: "全年", duration: "2-3 小时", difficulty: "简单", fullDescription: "马德里皇宫是西班牙王室的宫殿，是西欧最大的皇宫。", highlights: ["王座厅", "武器馆", "换岗仪式"], tips: ["观看换岗", "请导游讲解", "结合普拉多博物馆"] },
  { name: "塞维利亚大教堂", country: "西班牙", region: "塞维利亚", continent: "欧洲", type: "历史古迹", description: "世界最大哥特式教堂", bestSeason: "春秋", duration: "2 小时", difficulty: "简单", fullDescription: "塞维利亚大教堂是世界最大的哥特式教堂，哥伦布长眠于此。", highlights: ["哥伦布墓", "希拉达塔", "橘园"], tips: ["登塔俯瞰", "观看弗拉门戈", "品尝塔帕斯"] },
  { name: "伊维萨岛", country: "西班牙", region: "巴利阿里群岛", continent: "欧洲", type: "海滩度假", description: "派对天堂", bestSeason: "6 月 -9 月", duration: "3-5 天", difficulty: "简单", fullDescription: "伊维萨岛以夜生活和海滩派对闻名，是年轻人的天堂。", highlights: ["海滩俱乐部", "老城", "日落"], tips: ["体验夜生活", "享受海滩", "注意预算"] },
  { name: "圣塞巴斯蒂安", country: "西班牙", region: "巴斯克", continent: "欧洲", type: "海滩度假", description: "美食之都", bestSeason: "6 月 -9 月", duration: "2-3 天", difficulty: "简单", fullDescription: "圣塞巴斯蒂安以美食和美丽海滩闻名，是西班牙的美食之都。", highlights: ["贝壳湾", "老城", "美食酒吧"], tips: ["品尝 Pinchos", "享受海滩", "参加美食节"] },

  // 德国
  { name: "新天鹅堡", country: "德国", region: "巴伐利亚", continent: "欧洲", type: "历史古迹", description: "迪士尼城堡原型", bestSeason: "春夏", duration: "半天", difficulty: "中等", fullDescription: "新天鹅堡是路德维希二世建造的城堡，是迪士尼城堡的原型。", highlights: ["城堡内部", "玛丽安桥", "阿尔卑斯山景"], tips: ["提前预约", "穿舒适的鞋", "可结合慕尼黑"] },
  { name: "勃兰登堡门", country: "德国", region: "柏林", continent: "欧洲", type: "城市地标", description: "德国统一象征", bestSeason: "全年", duration: "1 小时", difficulty: "简单", fullDescription: "勃兰登堡门是柏林的象征，见证了德国的分裂与统一。", highlights: ["胜利女神", "巴黎广场", "夜间灯光"], tips: ["晚上拍照", "结合国会大厦", "参观柏林墙"] },
  { name: "科隆大教堂", country: "德国", region: "科隆", continent: "欧洲", type: "历史古迹", description: "哥特式建筑杰作", bestSeason: "全年", duration: "2 小时", difficulty: "简单", fullDescription: "科隆大教堂是哥特式建筑的杰作，双塔高耸入云。", highlights: ["双塔", "三王圣龛", "登顶俯瞰"], tips: ["登塔俯瞰", "参加弥撒", "结合莱茵河游船"] },
  { name: "黑森林", country: "德国", region: "巴登 - 符腾堡", continent: "欧洲", type: "自然景观", description: "童话森林", bestSeason: "春夏", duration: "2-3 天", difficulty: "简单", fullDescription: "黑森林以茂密的森林、布谷鸟钟和黑森林蛋糕闻名。", highlights: ["特里贝格瀑布", "布谷鸟钟", "温泉"], tips: ["自驾游览", "品尝蛋糕", "购买布谷鸟钟"] },
  { name: "浪漫之路", country: "德国", region: "巴伐利亚", continent: "欧洲", type: "文化体验", description: "德国最美旅游路线", bestSeason: "春夏", duration: "3-5 天", difficulty: "简单", fullDescription: "浪漫之路是德国最著名的旅游路线，串联多个中世纪小镇。", highlights: ["罗滕堡", "丁克尔斯比尔", "富森"], tips: ["自驾或乘巴士", "住中世纪酒店", "品尝德国菜"] },
  { name: "吕德斯海姆", country: "德国", region: "莱茵河谷", continent: "欧洲", type: "文化体验", description: "葡萄酒小镇", bestSeason: "5 月 -10 月", duration: "半天", difficulty: "简单", fullDescription: "吕德斯海姆是莱茵河谷的葡萄酒小镇，以画眉巷和葡萄酒闻名。", highlights: ["画眉巷", "葡萄酒品尝", "缆车"], tips: ["品尝雷司令", "乘坐缆车", "结合莱茵河游船"] },

  // 瑞士
  { name: "少女峰", country: "瑞士", region: "伯尔尼高地", continent: "欧洲", type: "自然景观", description: "阿尔卑斯皇后", bestSeason: "6 月 -9 月", duration: "1 天", difficulty: "中等", fullDescription: "少女峰是阿尔卑斯山最著名的山峰之一，可以乘坐火车到达山顶。", highlights: ["山顶观景台", "阿莱奇冰川", "雪朗峰"], tips: ["注意高原反应", "带保暖衣物", "提前查天气"] },
  { name: "马特洪峰", country: "瑞士", region: "采尔马特", continent: "欧洲", type: "自然景观", description: "瑞士象征", bestSeason: "6 月 -9 月", duration: "1-2 天", difficulty: "中等", fullDescription: "马特洪峰是瑞士的象征，以其完美的金字塔形状闻名。", highlights: ["戈尔内格拉特", "冰川天堂", "采尔马特小镇"], tips: ["乘坐齿轮火车", "住一晚", "购买纪念品"] },
  { name: "琉森湖", country: "瑞士", region: "琉森", continent: "欧洲", type: "自然景观", description: "瑞士最美湖泊", bestSeason: "5 月 -10 月", duration: "1-2 天", difficulty: "简单", fullDescription: "琉森湖是瑞士最美的湖泊，以湖光山色和卡佩尔桥闻名。", highlights: ["卡佩尔桥", "狮子纪念碑", "游船"], tips: ["乘坐游船", "登皮拉图斯山", "购买手表"] },
  { name: "日内瓦湖", country: "瑞士", region: "日内瓦", continent: "欧洲", type: "自然景观", description: "西欧最大湖泊", bestSeason: "5 月 -10 月", duration: "1-2 天", difficulty: "简单", fullDescription: "日内瓦湖是西欧最大的湖泊，以喷泉和湖光山色闻名。", highlights: ["大喷泉", "花钟", "西庸城堡"], tips: ["乘坐游船", "参观联合国", "品尝巧克力"] },
  { name: "劳特布龙嫩", country: "瑞士", region: "伯尔尼高地", continent: "欧洲", type: "自然景观", description: "瀑布小镇", bestSeason: "6 月 -9 月", duration: "1-2 天", difficulty: "简单", fullDescription: "劳特布龙嫩是山谷中的小镇，周围有 72 条瀑布。", highlights: ["施陶河瀑布", "徒步", "滑雪"], tips: ["夏季徒步", "冬季滑雪", "结合少女峰"] },

  // 荷兰
  { name: "阿姆斯特丹运河", country: "荷兰", region: "阿姆斯特丹", continent: "欧洲", type: "城市地标", description: "北方威尼斯", bestSeason: "4 月 -10 月", duration: "半天", difficulty: "简单", fullDescription: "阿姆斯特丹运河带是世界文化遗产，可以乘坐游船游览。", highlights: ["运河游船", "瘦桥", "运河房屋"], tips: ["乘坐游船", "租自行车", "参观博物馆"] },
  { name: "库肯霍夫公园", country: "荷兰", region: "利瑟", continent: "欧洲", type: "自然景观", description: "世界最大花园", bestSeason: "3 月 -5 月", duration: "半天", difficulty: "简单", fullDescription: "库肯霍夫公园是世界最大的郁金香花园，春季花海壮观。", highlights: ["郁金香", "风车", "花园设计"], tips: ["4 月中旬最佳", "预留半天", "可结合阿姆斯特丹"] },
  { name: "小孩堤防风车村", country: "荷兰", region: "鹿特丹附近", continent: "欧洲", type: "文化体验", description: "荷兰风车象征", bestSeason: "5 月 -9 月", duration: "半天", difficulty: "简单", fullDescription: "小孩堤风车村有 19 座风车，是荷兰的象征。", highlights: ["风车群", "风车内部", "游船"], tips: ["参观风车内部", "乘坐游船", "拍照打卡"] },
  { name: "梵高博物馆", country: "荷兰", region: "阿姆斯特丹", continent: "欧洲", type: "文化体验", description: "梵高作品最全集散地", bestSeason: "全年", duration: "2-3 小时", difficulty: "简单", fullDescription: "梵高博物馆收藏了世界上最完整的梵高作品。", highlights: ["向日葵", "杏花", "自画像"], tips: ["提前购票", "请语音导览", "结合国家博物馆"] },

  // 希腊
  { name: "圣托里尼", country: "希腊", region: "基克拉泽斯群岛", continent: "欧洲", type: "海滩度假", description: "蓝白岛屿，世界最美日落", bestSeason: "5 月 -10 月", duration: "3-5 天", difficulty: "简单", fullDescription: "圣托里尼以蓝白建筑、悬崖酒店和最美日落闻名。", highlights: ["伊亚日落", "费拉", "红海滩"], tips: ["预订悬崖酒店", "看日落", "品尝海鲜"] },
  { name: "雅典卫城", country: "希腊", region: "雅典", continent: "欧洲", type: "历史古迹", description: "西方文明象征", bestSeason: "春秋", duration: "半天", difficulty: "中等", fullDescription: "雅典卫城是西方文明的象征，帕特农神庙矗立其上。", highlights: ["帕特农神庙", "伊瑞克提翁神庙", "卫城博物馆"], tips: ["早上前往避暑", "穿舒适的鞋", "请导游讲解"] },
  { name: "米克诺斯岛", country: "希腊", region: "基克拉泽斯群岛", continent: "欧洲", type: "海滩度假", description: "派对岛屿", bestSeason: "6 月 -9 月", duration: "2-4 天", difficulty: "简单", fullDescription: "米克诺斯岛以白色建筑、海滩派对和风车闻名。", highlights: ["小威尼斯", "风车", "海滩俱乐部"], tips: ["体验夜生活", "享受海滩", "购物"] },
  { name: "克里特岛", country: "希腊", region: "克里特", continent: "欧洲", type: "历史古迹", description: "希腊最大岛屿", bestSeason: "5 月 -10 月", duration: "3-5 天", difficulty: "简单", fullDescription: "克里特岛是希腊最大的岛屿，有米诺斯文明遗迹。", highlights: ["克诺索斯宫", "哈尼亚", "海滩"], tips: ["参观宫殿", "租车游览", "品尝当地美食"] },

  // 葡萄牙
  { name: "贝伦塔", country: "葡萄牙", region: "里斯本", continent: "欧洲", type: "历史古迹", description: "大航海时代象征", bestSeason: "全年", duration: "1-2 小时", difficulty: "简单", fullDescription: "贝伦塔是大航海时代的象征，是世界文化遗产。", highlights: ["塔楼", "特茹河景", "发现纪念碑"], tips: ["结合热罗尼莫斯修道院", "品尝蛋挞", "乘坐电车"] },
  { name: "波尔图酒窖", country: "葡萄牙", region: "波尔图", continent: "欧洲", type: "文化体验", description: "波特酒产地", bestSeason: "全年", duration: "半天", difficulty: "简单", fullDescription: "波尔图是波特酒的产地，可以参观酒窖品尝。", highlights: ["酒窖参观", "品酒", "路易一世桥"], tips: ["参观多个酒窖", "购买波特酒", "乘坐游船"] },
  { name: "辛特拉", country: "葡萄牙", region: "里斯本附近", continent: "欧洲", type: "历史古迹", description: "童话小镇", bestSeason: "春秋", duration: "1 天", difficulty: "简单", fullDescription: "辛特拉是童话般的小镇，有佩纳宫等奇特建筑。", highlights: ["佩纳宫", "罗卡角", "摩尔人城堡"], tips: ["购买通票", "预留一天", "可结合里斯本"] },

  // 捷克
  { name: "布拉格城堡", country: "捷克", region: "布拉格", continent: "欧洲", type: "历史古迹", description: "世界最大古城堡", bestSeason: "春秋", duration: "半天", difficulty: "简单", fullDescription: "布拉格城堡是世界最大的古城堡，有圣维特大教堂等建筑。", highlights: ["圣维特大教堂", "黄金巷", "老皇宫"], tips: ["购买通票", "请导游讲解", "结合查理大桥"] },
  { name: "查理大桥", country: "捷克", region: "布拉格", continent: "欧洲", type: "历史古迹", description: "布拉格象征", bestSeason: "全年", duration: "1 小时", difficulty: "简单", fullDescription: "查理大桥是布拉格的象征，桥上有众多雕塑。", highlights: ["桥塔", "雕塑", "街头艺人"], tips: ["早上或傍晚前往", "摸雕像祈福", "拍照打卡"] },
  { name: "CK 小镇", country: "捷克", region: "南波希米亚", continent: "欧洲", type: "历史古迹", description: "世界最美小镇", bestSeason: "春夏", duration: "1-2 天", difficulty: "简单", fullDescription: "CK 小镇是世界文化遗产，以中世纪建筑和伏尔塔瓦河闻名。", highlights: ["城堡", "彩绘塔", "伏尔塔瓦河"], tips: ["住一晚", "登城堡塔", "品尝捷克菜"] },

  // 奥地利
  { name: "美泉宫", country: "奥地利", region: "维也纳", continent: "欧洲", type: "历史古迹", description: "哈布斯堡夏宫", bestSeason: "春夏", duration: "半天", difficulty: "简单", fullDescription: "美泉宫是哈布斯堡王朝的夏宫，以巴洛克建筑和花园闻名。", highlights: ["宫殿内部", "花园", "美泉宫动物园"], tips: ["参加导览", "游览花园", "可结合维也纳市区"] },
  { name: "哈尔施塔特", country: "奥地利", region: "萨尔茨卡默古特", continent: "欧洲", type: "自然景观", description: "世界最美小镇", bestSeason: "5 月 -10 月", duration: "1 天", difficulty: "简单", fullDescription: "哈尔施塔特是湖边小镇，被誉为世界最美小镇。", highlights: ["湖景", "人骨教堂", "观景台"], tips: ["早上前往避开人流", "拍摄经典角度", "可结合萨尔茨堡"] },
  { name: "萨尔茨堡", country: "奥地利", region: "萨尔茨堡", continent: "欧洲", type: "文化体验", description: "音乐之声拍摄地", bestSeason: "全年", duration: "1-2 天", difficulty: "简单", fullDescription: "萨尔茨堡是莫扎特故乡，也是《音乐之声》的拍摄地。", highlights: ["萨尔茨堡城堡", "粮食胡同", "米拉贝尔宫"], tips: ["购买萨尔茨堡卡", "参加音乐之声之旅", "品尝莫扎特巧克力"] },

  // 匈牙利
  { name: "布达佩斯国会大厦", country: "匈牙利", region: "布达佩斯", continent: "欧洲", type: "城市地标", description: "世界最美国会", bestSeason: "全年", duration: "2 小时", difficulty: "简单", fullDescription: "布达佩斯国会大厦是世界最美的国会建筑之一。", highlights: ["建筑外观", "内部参观", "多瑙河景"], tips: ["提前预约参观", "晚上拍照", "乘坐游船"] },
  { name: "塞切尼温泉", country: "匈牙利", region: "布达佩斯", continent: "欧洲", type: "文化体验", description: "欧洲最大温泉", bestSeason: "全年", duration: "半天", difficulty: "简单", fullDescription: "塞切尼温泉是欧洲最大的温泉浴场，有多个温泉池。", highlights: ["温泉池", "建筑", "下棋"], tips: ["带泳衣", "预留半天", "体验多种池"] },
  { name: "渔人堡", country: "匈牙利", region: "布达佩斯", continent: "欧洲", type: "历史古迹", description: "俯瞰多瑙河", bestSeason: "全年", duration: "1-2 小时", difficulty: "中等", fullDescription: "渔人堡可以俯瞰多瑙河和国会大厦，景色壮观。", highlights: ["观景台", "马加什教堂", "多瑙河景"], tips: ["日落时分前往", "结合城堡山", "拍照打卡"] },

  // 冰岛
  { name: "黄金圈", country: "冰岛", region: "西南部", continent: "欧洲", type: "自然景观", description: "冰岛经典路线", bestSeason: "全年", duration: "1 天", difficulty: "简单", fullDescription: "黄金圈是冰岛最经典的旅游路线，包括三个主要景点。", highlights: ["盖歇尔间歇泉", "黄金瀑布", "辛格维利尔国家公园"], tips: ["自驾或跟团", "穿防水衣物", "预留一天"] },
  { name: "蓝湖温泉", country: "冰岛", region: "雷克雅内斯", continent: "欧洲", type: "自然景观", description: "世界著名温泉", bestSeason: "全年", duration: "半天", difficulty: "简单", fullDescription: "蓝湖温泉是世界著名的地热温泉，水呈蓝色。", highlights: ["温泉体验", "硅泥面膜", "餐厅"], tips: ["提前预约", "带泳衣", "预留 3-4 小时"] },
  { name: "杰古沙龙冰河湖", country: "冰岛", region: "东南部", continent: "欧洲", type: "自然景观", description: "冰川泻湖", bestSeason: "5 月 -10 月", duration: "半天", difficulty: "简单", fullDescription: "杰古沙龙冰河湖是冰川泻湖，漂浮着蓝色冰块。", highlights: ["冰块", "海豹", "钻石沙滩"], tips: ["参加船游", "拍摄冰块", "结合南岸游览"] },
  { name: "极光", country: "冰岛", region: "全国", continent: "欧洲", type: "自然景观", description: "北极光", bestSeason: "9 月 -3 月", duration: "一晚", difficulty: "简单", fullDescription: "冰岛是观赏北极光的绝佳地点，冬季有机会看到。", highlights: ["绿色极光", "摄影", "极光团"], tips: ["冬季前往", "参加极光团", "查看极光预报"] },

  // 挪威
  { name: "峡湾", country: "挪威", region: "西部", continent: "欧洲", type: "自然景观", description: "世界自然遗产", bestSeason: "5 月 -9 月", duration: "1-2 天", difficulty: "简单", fullDescription: "挪威峡湾是世界自然遗产，以壮丽的峡湾风光闻名。", highlights: ["松恩峡湾", "盖朗厄尔峡湾", "游船"], tips: ["乘坐游船", "自驾游览", "可结合卑尔根"] },
  { name: "布道石", country: "挪威", region: "斯塔万格", continent: "欧洲", type: "自然景观", description: "悬崖观景台", bestSeason: "5 月 -9 月", duration: "1 天", difficulty: "困难", fullDescription: "布道石是悬崖上的观景台，俯瞰峡湾景色壮观。", highlights: ["悬崖观景", "徒步", "峡湾景色"], tips: ["穿登山鞋", "预留 4-5 小时", "注意安全"] },
  { name: "罗弗敦群岛", country: "挪威", region: "北部", continent: "欧洲", type: "自然景观", description: "北极群岛", bestSeason: "6 月 -8 月", duration: "3-5 天", difficulty: "简单", fullDescription: "罗弗敦群岛是北极圈内的群岛，以渔村和山景闻名。", highlights: ["雷纳", "渔村", "徒步"], tips: ["自驾游览", "住渔村", "夏季极昼"] },

  // 瑞典
  { name: "斯德哥尔摩老城", country: "瑞典", region: "斯德哥尔摩", continent: "欧洲", type: "历史古迹", description: "北欧威尼斯", bestSeason: "5 月 -9 月", duration: "半天", difficulty: "简单", fullDescription: "斯德哥尔摩老城是北欧保存最好的中世纪城区。", highlights: ["王宫", "大广场", "诺贝尔博物馆"], tips: ["步行游览", "品尝肉丸", "可结合瓦萨博物馆"] },
  { name: "北极村", country: "瑞典", region: "基律纳", continent: "欧洲", type: "文化体验", description: "圣诞老人故乡", bestSeason: "冬季", duration: "1-2 天", difficulty: "简单", fullDescription: "瑞典北极村可以体验圣诞老人、极光和冰酒店。", highlights: ["圣诞老人", "极光", "冰酒店"], tips: ["冬季前往", "体验狗拉雪橇", "拍摄极光"] },

  // 丹麦
  { name: "小美人鱼", country: "丹麦", region: "哥本哈根", continent: "欧洲", type: "城市地标", description: "安徒生童话象征", bestSeason: "全年", duration: "半小时", difficulty: "简单", fullDescription: "小美人鱼雕像是哥本哈根的象征，基于安徒生童话。", highlights: ["雕像", "长堤公园", "卡斯特雷特"], tips: ["结合新港游览", "不要期望太大", "拍照打卡"] },
  { name: "新港", country: "丹麦", region: "哥本哈根", continent: "欧洲", type: "文化体验", description: "彩色码头", bestSeason: "5 月 -9 月", duration: "2 小时", difficulty: "简单", fullDescription: "新港是彩色建筑的码头，有很多餐厅和酒吧。", highlights: ["彩色建筑", "餐厅", "游船"], tips: ["用餐", "乘坐游船", "晚上有氛围"] },
  { name: "乐高乐园", country: "丹麦", region: "比隆", continent: "欧洲", type: "文化体验", description: "乐高主题公园", bestSeason: "5 月 -9 月", duration: "1 天", difficulty: "简单", fullDescription: "乐高乐园是乐高主题公园，适合家庭游玩。", highlights: ["乐高模型", "游乐设施", "乐高酒店"], tips: ["适合亲子", "预留一天", "购买乐高"] },

  // 芬兰
  { name: "赫尔辛基大教堂", country: "芬兰", region: "赫尔辛基", continent: "欧洲", type: "城市地标", description: "白色大教堂", bestSeason: "5 月 -9 月", duration: "1 小时", difficulty: "简单", fullDescription: "赫尔辛基大教堂是城市的象征，白色建筑很醒目。", highlights: ["白色穹顶", "参议院广场", "城市景观"], tips: ["登顶俯瞰", "结合市集广场", "拍照打卡"] },
  { name: "拉普兰", country: "芬兰", region: "北部", continent: "欧洲", type: "自然景观", description: "圣诞老人故乡", bestSeason: "冬季", duration: "3-5 天", difficulty: "简单", fullDescription: "芬兰拉普兰可以体验圣诞老人、极光和驯鹿。", highlights: ["圣诞老人村", "极光", "驯鹿雪橇"], tips: ["冬季前往", "体验多种雪橇", "拍摄极光"] },

  // 波兰
  { name: "克拉科夫老城", country: "波兰", region: "克拉科夫", continent: "欧洲", type: "历史古迹", description: "中世纪古城", bestSeason: "春夏", duration: "1-2 天", difficulty: "简单", fullDescription: "克拉科夫老城是世界文化遗产，有中世纪建筑。", highlights: ["中央广场", "纺织会馆", "圣母教堂"], tips: ["步行游览", "登圣母教堂塔", "品尝波兰菜"] },
  { name: "奥斯威辛集中营", country: "波兰", region: "奥斯威辛", continent: "欧洲", type: "历史古迹", description: "二战历史遗址", bestSeason: "全年", duration: "半天", difficulty: "简单", fullDescription: "奥斯威辛集中营是二战时期的集中营，是世界文化遗产。", highlights: ["集中营遗址", "博物馆", "纪念"], tips: ["提前预约", "保持肃静", "了解历史"] },

  // 俄罗斯
  { name: "红场", country: "俄罗斯", region: "莫斯科", continent: "欧洲", type: "城市地标", description: "俄罗斯象征", bestSeason: "5 月 -9 月", duration: "半天", difficulty: "简单", fullDescription: "红场是莫斯科的中心广场，有克里姆林宫等建筑。", highlights: ["克里姆林宫", "圣瓦西里大教堂", "列宁墓"], tips: ["观看换岗", "参观克里姆林宫", "结合阿尔巴特街"] },
  { name: "圣彼得堡冬宫", country: "俄罗斯", region: "圣彼得堡", continent: "欧洲", type: "历史古迹", description: "世界四大博物馆", bestSeason: "5 月 -9 月", duration: "半天 -1 天", difficulty: "简单", fullDescription: "冬宫是世界四大博物馆之一，收藏丰富。", highlights: ["宫殿建筑", "艺术品", "孔雀钟"], tips: ["预留充足时间", "请导游讲解", "结合滴血大教堂"] },
  { name: "贝加尔湖", country: "俄罗斯", region: "西伯利亚", continent: "亚洲", type: "自然景观", description: "世界最深湖泊", bestSeason: "夏季、冬季蓝冰", duration: "2-3 天", difficulty: "简单", fullDescription: "贝加尔湖是世界最深的湖泊，以清澈湖水和蓝冰闻名。", highlights: ["奥利洪岛", "蓝冰", "环湖铁路"], tips: ["冬季看蓝冰", "夏季徒步", "品尝奥姆鱼"] },

  // ========== 北美洲 (North America) ==========
  // 美国
  { name: "自由女神像", country: "美国", region: "纽约", continent: "北美洲", type: "城市地标", description: "美国象征", bestSeason: "全年", duration: "半天", difficulty: "简单", fullDescription: "自由女神像是美国的象征，位于纽约港。", highlights: ["雕像", "冠冕", "埃利斯岛"], tips: ["提前预约", "乘坐渡轮", "结合华尔街"] },
  { name: "时代广场", country: "美国", region: "纽约", continent: "北美洲", type: "城市地标", description: "世界十字路口", bestSeason: "全年", duration: "2 小时", difficulty: "简单", fullDescription: "时代广场是纽约的中心，以霓虹灯和百老汇闻名。", highlights: ["霓虹灯", "百老汇", "街头表演"], tips: ["晚上前往", "观看音乐剧", "注意安全"] },
  { name: "大峡谷", country: "美国", region: "亚利桑那", continent: "北美洲", type: "自然景观", description: "世界七大自然奇观", bestSeason: "春秋", duration: "1-2 天", difficulty: "简单", fullDescription: "大峡谷是世界七大自然奇观之一，科罗拉多河切割而成。", highlights: ["南缘", "直升机", "徒步"], tips: ["南缘最方便", "看日出日落", "可参加直升机"] },
  { name: "黄石国家公园", country: "美国", region: "怀俄明", continent: "北美洲", type: "自然景观", description: "世界第一个国家公园", bestSeason: "5 月 -10 月", duration: "3-5 天", difficulty: "简单", fullDescription: "黄石是世界第一个国家公园，以间歇泉和野生动物闻名。", highlights: ["老忠实间歇泉", "大棱镜", "野生动物"], tips: ["预留多天", "带望远镜", "注意熊"] },
  { name: "尼亚加拉大瀑布", country: "美国", region: "纽约州", continent: "北美洲", type: "自然景观", description: "世界三大瀑布", bestSeason: "5 月 -10 月", duration: "1 天", difficulty: "简单", fullDescription: "尼亚加拉大瀑布是世界三大瀑布之一，横跨美加边境。", highlights: ["雾中少女号", "洞穴之旅", "夜景"], tips: ["穿雨衣", "可结合加拿大侧", "乘坐游船"] },
  { name: "拉斯维加斯", country: "美国", region: "内华达", continent: "北美洲", type: "城市地标", description: "赌城", bestSeason: "春秋", duration: "2-3 天", difficulty: "简单", fullDescription: "拉斯维加斯是世界娱乐之都，以赌场、表演和购物闻名。", highlights: ["赌场", "表演", "购物"], tips: ["设定预算", "看表演", "可参加大峡谷一日游"] },
  { name: "旧金山金门大桥", country: "美国", region: "加州", continent: "北美洲", type: "城市地标", description: "旧金山象征", bestSeason: "全年", duration: "2 小时", difficulty: "简单", fullDescription: "金门大桥是旧金山的象征，橙红色大桥很醒目。", highlights: ["大桥", "观景台", "骑行"], tips: ["骑行过桥", "拍摄全景", "结合渔人码头"] },
  { name: "好莱坞", country: "美国", region: "洛杉矶", continent: "北美洲", type: "城市地标", description: "电影之都", bestSeason: "全年", duration: "半天", difficulty: "简单", fullDescription: "好莱坞是世界电影之都，有好莱坞标志和星光大道。", highlights: ["好莱坞标志", "星光大道", "环球影城"], tips: ["拍照打卡", "参观环球影城", "结合迪士尼"] },
  { name: "迪士尼乐园", country: "美国", region: "加州/佛罗里达", continent: "北美洲", type: "文化体验", description: "世界上最快乐的地方", bestSeason: "全年", duration: "1-2 天", difficulty: "简单", fullDescription: "迪士尼乐园是世界上最著名的主题公园。", highlights: ["游乐设施", "游行", "烟花"], tips: ["提前购票", "使用 FastPass", "预留一天"] },
  { name: "优胜美地国家公园", country: "美国", region: "加州", continent: "北美洲", type: "自然景观", description: "花岗岩峡谷", bestSeason: "5 月 -10 月", duration: "2-3 天", difficulty: "中等", fullDescription: "优胜美地以花岗岩悬崖、瀑布和巨杉闻名。", highlights: ["半圆顶", "瀑布", "巨杉"], tips: ["提前预约", "徒步", "摄影"] },
  { name: "华盛顿特区", country: "美国", region: "华盛顿", continent: "北美洲", type: "城市地标", description: "美国首都", bestSeason: "春秋", duration: "2-3 天", difficulty: "简单", fullDescription: "华盛顿特区是美国首都，有众多博物馆和纪念碑。", highlights: ["白宫", "国会大厦", "博物馆"], tips: ["免费博物馆", "预约白宫", "结合阿灵顿"] },
  { name: "迈阿密海滩", country: "美国", region: "佛罗里达", continent: "北美洲", type: "海滩度假", description: "阳光海滩", bestSeason: "12 月 -4 月", duration: "2-3 天", difficulty: "简单", fullDescription: "迈阿密海滩以白色沙滩、装饰艺术建筑和夜生活闻名。", highlights: ["南海滩", "装饰艺术区", "夜生活"], tips: ["享受海滩", "体验夜生活", "品尝古巴菜"] },
  { name: "西雅图太空针塔", country: "美国", region: "华盛顿州", continent: "北美洲", type: "城市地标", description: "西雅图象征", bestSeason: "5 月 -9 月", duration: "2 小时", difficulty: "简单", fullDescription: "太空针塔是西雅图的象征，可以俯瞰城市。", highlights: ["观景台", "旋转餐厅", "奇胡利玻璃园"], tips: ["傍晚前往", "结合派克市场", "乘坐单轨"] },
  { name: "波士顿", country: "美国", region: "马萨诸塞", continent: "北美洲", type: "文化体验", description: "历史名城", bestSeason: "春秋", duration: "2-3 天", difficulty: "简单", fullDescription: "波士顿是美国历史名城，有自由之路和众多大学。", highlights: ["自由之路", "哈佛大学", "昆西市场"], tips: ["步行自由之路", "参观名校", "品尝龙虾"] },
  { name: "新奥尔良", country: "美国", region: "路易斯安那", continent: "北美洲", type: "文化体验", description: "爵士乐发源地", bestSeason: "2 月 -5 月", duration: "2-3 天", difficulty: "简单", fullDescription: "新奥尔良以爵士乐、法式区和美食闻名。", highlights: ["法式区", "爵士乐", "狂欢节"], tips: ["听爵士乐", "品尝美食", "2 月有狂欢节"] },
  { name: "大烟山国家公园", country: "美国", region: "田纳西/北卡", continent: "北美洲", type: "自然景观", description: "美国最visited 国家公园", bestSeason: "春秋", duration: "1-2 天", difficulty: "简单", fullDescription: "大烟山是美国访问量最大的国家公园，以山脉和野生动物闻名。", highlights: ["山脉", "野生动物", "徒步"], tips: ["免费入场", "徒步", "观赏野生动物"] },
  { name: "锡安国家公园", country: "美国", region: "犹他", continent: "北美洲", type: "自然景观", description: "红色峡谷", bestSeason: "春秋", duration: "1-2 天", difficulty: "中等", fullDescription: "锡安国家公园以红色砂岩峡谷闻名。", highlights: ["天使降临", "峡谷徒步", "观景"], tips: ["穿舒适的鞋", "带足水", "可结合布莱斯"] },
  { name: "拱门国家公园", country: "美国", region: "犹他", continent: "北美洲", type: "自然景观", description: "天然石拱", bestSeason: "春秋", duration: "1 天", difficulty: "简单", fullDescription: "拱门国家公园有 2000 多个天然石拱。", highlights: ["精致拱门", "景观拱门", "徒步"], tips: ["看日出日落", "徒步", "可结合峡谷地"] },
  { name: "羚羊峡谷", country: "美国", region: "亚利桑那", continent: "北美洲", type: "自然景观", description: "光影峡谷", bestSeason: "3 月 -10 月", duration: "半天", difficulty: "简单", fullDescription: "羚羊峡谷是狭缝型峡谷，光线照射下非常美丽。", highlights: ["光线", "摄影", "上/下峡谷"], tips: ["必须跟团", "中午光线最好", "提前预约"] },
  { name: "马蹄湾", country: "美国", region: "亚利桑那", continent: "北美洲", type: "自然景观", description: "科罗拉多河弯道", bestSeason: "全年", duration: "2 小时", difficulty: "简单", fullDescription: "马蹄湾是科罗拉多河的 U 型弯道，景色壮观。", highlights: ["俯瞰", "摄影", "日落"], tips: ["注意安全", "带水", "可结合羚羊峡谷"] },
  { name: "纳帕谷", country: "美国", region: "加州", continent: "北美洲", type: "文化体验", description: "葡萄酒之乡", bestSeason: "8 月 -10 月", duration: "1-2 天", difficulty: "简单", fullDescription: "纳帕谷是世界著名的葡萄酒产区。", highlights: ["酒庄参观", "品酒", "美食"], tips: ["预约酒庄", " designated driver", "结合索诺玛"] },
  { name: "夏威夷", country: "美国", region: "夏威夷", continent: "北美洲", type: "海滩度假", description: "太平洋天堂", bestSeason: "全年", duration: "5-7 天", difficulty: "简单", fullDescription: "夏威夷是太平洋上的天堂，以海滩、火山和文化闻名。", highlights: ["威基基海滩", "火山国家公园", "珍珠港"], tips: ["租车游览", "体验冲浪", "观看草裙舞"] },
  { name: "阿拉斯加", country: "美国", region: "阿拉斯加", continent: "北美洲", type: "自然景观", description: "最后的边疆", bestSeason: "5 月 -9 月", duration: "5-7 天", difficulty: "中等", fullDescription: "阿拉斯加以冰川、野生动物和极光闻名。", highlights: ["冰川", "野生动物", "极光"], tips: ["乘坐邮轮", "看冰川", "冬季看极光"] },

  // 加拿大
  { name: "尼亚加拉大瀑布", country: "加拿大", region: "安大略", continent: "北美洲", type: "自然景观", description: "加拿大侧景色更佳", bestSeason: "5 月 -10 月", duration: "1 天", difficulty: "简单", fullDescription: "尼亚加拉大瀑布的加拿大侧视野更好。", highlights: ["雾中少女号", "夜景", "酒瓶岛"], tips: ["加拿大侧更好", "看夜景", "结合多伦多"] },
  { name: "班夫国家公园", country: "加拿大", region: "阿尔伯塔", continent: "北美洲", type: "自然景观", description: "落基山明珠", bestSeason: "6 月 -9 月", duration: "3-5 天", difficulty: "简单", fullDescription: "班夫是加拿大第一个国家公园，以湖泊和山脉闻名。", highlights: ["路易斯湖", "梦莲湖", "硫磺山"], tips: ["自驾游览", "徒步", "可结合贾斯珀"] },
  { name: "多伦多 CN 塔", country: "加拿大", region: "多伦多", continent: "北美洲", type: "城市地标", description: "多伦多象征", bestSeason: "全年", duration: "2 小时", difficulty: "简单", fullDescription: "CN 塔是多伦多的象征，可以俯瞰城市。", highlights: ["观景台", "玻璃地板", "旋转餐厅"], tips: ["傍晚前往", "体验玻璃地板", "结合市区"] },
  { name: "魁北克老城", country: "加拿大", region: "魁北克", continent: "北美洲", type: "历史古迹", description: "北美欧洲风情", bestSeason: "夏季、冬季", duration: "1-2 天", difficulty: "简单", fullDescription: "魁北克老城是北美保存最好的欧洲风格城区。", highlights: ["芳堤娜城堡", "老城", "冬季嘉年华"], tips: ["冬季有嘉年华", "品尝法餐", "结合蒙特利尔"] },
  { name: "温哥华", country: "加拿大", region: "不列颠哥伦比亚", continent: "北美洲", type: "城市地标", description: "最宜居城市", bestSeason: "5 月 -10 月", duration: "2-3 天", difficulty: "简单", fullDescription: "温哥华是世界上最宜居的城市之一，以自然和城市融合闻名。", highlights: ["斯坦利公园", "卡皮拉诺吊桥", "渔人码头"], tips: ["租自行车", "乘坐海渡轮", "结合维多利亚"] },
  { name: "贾斯珀国家公园", country: "加拿大", region: "阿尔伯塔", continent: "北美洲", type: "自然景观", description: "暗夜保护区", bestSeason: "6 月 -9 月", duration: "2-3 天", difficulty: "简单", fullDescription: "贾斯珀是暗夜保护区，可以观赏星空。", highlights: ["玛琳湖", "哥伦比亚冰原", "星空"], tips: ["观星", "冰原探险", "可结合班夫"] },
  { name: "丘吉尔", country: "加拿大", region: "曼尼托巴", continent: "北美洲", type: "自然景观", description: "北极熊之都", bestSeason: "10 月 -11 月", duration: "3-5 天", difficulty: "简单", fullDescription: "丘吉尔是观赏北极熊的最佳地点。", highlights: ["北极熊", "极光", "白鲸"], tips: ["10-11 月最佳", "参加探险团", "带保暖衣物"] },

  // 墨西哥
  { name: "奇琴伊察", country: "墨西哥", region: "尤卡坦", continent: "北美洲", type: "历史古迹", description: "玛雅文明遗址", bestSeason: "11 月 -4 月", duration: "半天", difficulty: "简单", fullDescription: "奇琴伊察是玛雅文明遗址，世界七大奇迹之一。", highlights: ["库库尔坎金字塔", "武士神庙", "天文台"], tips: ["早上前往", "请导游讲解", "结合坎昆"] },
  { name: "坎昆", country: "墨西哥", region: "尤卡坦", continent: "北美洲", type: "海滩度假", description: "加勒比海度假胜地", bestSeason: "12 月 -4 月", duration: "3-5 天", difficulty: "简单", fullDescription: "坎昆是加勒比海的度假胜地，以海滩和玛雅遗址闻名。", highlights: ["海滩", "酒店区", "玛雅遗址"], tips: ["享受海滩", "参加一日游", "品尝墨西哥菜"] },
  { name: "图卢姆", country: "墨西哥", region: "尤卡坦", continent: "北美洲", type: "历史古迹", description: "海边玛雅遗址", bestSeason: "11 月 -4 月", duration: "半天", difficulty: "简单", fullDescription: "图卢姆是唯一建在海边的玛雅遗址。", highlights: ["海边遗址", "海滩", " cenote"], tips: ["早上前往", "结合 cenote", "可结合坎昆"] },
  { name: "墨西哥城", country: "墨西哥", region: "墨西哥城", continent: "北美洲", type: "城市地标", description: "拉丁美洲最大城市", bestSeason: "全年", duration: "3-5 天", difficulty: "简单", fullDescription: "墨西哥城是拉丁美洲最大的城市，有丰富的历史和文化。", highlights: ["宪法广场", "人类学博物馆", "弗里达博物馆"], tips: ["参观博物馆", "品尝美食", "注意安全"] },
  { name: "瓜纳华托", country: "墨西哥", region: "瓜纳华托", continent: "北美洲", type: "文化体验", description: "彩色山城", bestSeason: "全年", duration: "1-2 天", difficulty: "简单", fullDescription: "瓜纳华托是彩色的山城，以地下隧道和爱情巷闻名。", highlights: ["彩色建筑", "爱情巷", "木乃伊博物馆"], tips: ["步行探索", "拍摄彩色建筑", "结合圣米格尔"] },

  // ========== 南美洲 (South America) ==========
  // 巴西
  { name: "里约热内卢基督像", country: "巴西", region: "里约", continent: "南美洲", type: "城市地标", description: "世界新七大奇迹", bestSeason: "12 月 -3 月", duration: "半天", difficulty: "简单", fullDescription: "基督像是里约的象征，世界新七大奇迹之一。", highlights: ["基督像", "糖面包山", "科帕卡巴纳"], tips: ["乘坐小火车", "结合糖面包山", "注意安全"] },
  { name: "伊瓜苏瀑布", country: "巴西", region: "巴拉那", continent: "南美洲", type: "自然景观", description: "世界最宽瀑布", bestSeason: "全年", duration: "1-2 天", difficulty: "简单", fullDescription: "伊瓜苏瀑布是世界最宽的瀑布，横跨巴西和阿根廷。", highlights: ["魔鬼喉", "步道", "游船"], tips: ["巴西和阿根廷侧都去", "穿雨衣", "预留一天"] },
  { name: "亚马逊雨林", country: "巴西", region: "亚马逊", continent: "南美洲", type: "自然景观", description: "地球之肺", bestSeason: "5 月 -10 月", duration: "3-5 天", difficulty: "中等", fullDescription: "亚马逊雨林是地球之肺，有丰富的生物多样性。", highlights: ["野生动物", "河流", "雨林徒步"], tips: ["参加探险团", "防蚊虫", "带长袖"] },
  { name: "萨尔瓦多", country: "巴西", region: "巴伊亚", continent: "南美洲", type: "文化体验", description: "非洲文化之都", bestSeason: "全年", duration: "2-3 天", difficulty: "简单", fullDescription: "萨尔瓦多有浓厚的非洲文化色彩。", highlights: ["佩洛尼奥", "教堂", "卡波耶拉"], tips: ["体验文化", "品尝美食", "注意安全"] },

  // 阿根廷
  { name: "布宜诺斯艾利斯", country: "阿根廷", region: "布宜诺斯艾利斯", continent: "南美洲", type: "城市地标", description: "南美巴黎", bestSeason: "春秋", duration: "3-5 天", difficulty: "简单", fullDescription: "布宜诺斯艾利斯被称为南美巴黎，以探戈和欧洲建筑闻名。", highlights: ["探戈", "博卡区", "玫瑰宫"], tips: ["观看探戈表演", "品尝牛排", "游览博卡区"] },
  { name: "伊瓜苏瀑布", country: "阿根廷", region: "米西奥内斯", continent: "南美洲", type: "自然景观", description: "阿根廷侧更近", bestSeason: "全年", duration: "1 天", difficulty: "简单", fullDescription: "伊瓜苏瀑布的阿根廷侧更接近瀑布。", highlights: ["魔鬼喉", "步道", "游船"], tips: ["阿根廷侧更近", "穿雨衣", "可结合巴西侧"] },
  { name: "巴塔哥尼亚", country: "阿根廷", region: "南部", continent: "南美洲", type: "自然景观", description: "世界尽头", bestSeason: "11 月 -3 月", duration: "5-7 天", difficulty: "中等", fullDescription: "巴塔哥尼亚是南美洲最南端，以冰川和山脉闻名。", highlights: ["莫雷诺冰川", "菲茨罗伊峰", "乌斯怀亚"], tips: ["徒步", "看冰川", "可去世界尽头"] },
  { name: "门多萨", country: "阿根廷", region: "门多萨", continent: "南美洲", type: "文化体验", description: "葡萄酒之乡", bestSeason: "2 月 -4 月", duration: "2-3 天", difficulty: "简单", fullDescription: "门多萨是阿根廷的葡萄酒产区。", highlights: ["酒庄", "品酒", "安第斯山"], tips: ["参观酒庄", "品尝马尔贝克", "结合滑雪"] },

  // 秘鲁
  { name: "马丘比丘", country: "秘鲁", region: "库斯科", continent: "南美洲", type: "历史古迹", description: "失落的印加城市", bestSeason: "5 月 -9 月", duration: "1-2 天", difficulty: "困难", fullDescription: "马丘比丘是印加文明的遗址，世界七大奇迹之一。", highlights: ["古城遗址", "日出", "羊驼"], tips: ["提前预约", "适应高原", "可走印加古道"] },
  { name: "库斯科", country: "秘鲁", region: "库斯科", continent: "南美洲", type: "历史古迹", description: "印加帝国首都", bestSeason: "5 月 -9 月", duration: "2-3 天", difficulty: "中等", fullDescription: "库斯科是印加帝国的首都，有众多印加遗迹。", highlights: ["武器广场", "萨克塞华曼", "印加遗址"], tips: ["适应高原", "购买旅游票", "结合马丘比丘"] },
  { name: "的的喀喀湖", country: "秘鲁", region: "普诺", continent: "南美洲", type: "自然景观", description: "世界最高通航湖泊", bestSeason: "5 月 -9 月", duration: "1-2 天", difficulty: "简单", fullDescription: "的的喀喀湖是世界最高的通航湖泊。", highlights: ["芦苇岛", "原住民", "湖景"], tips: ["参观芦苇岛", "了解文化", "注意高原"] },
  { name: "纳斯卡线条", country: "秘鲁", region: "纳斯卡", continent: "南美洲", type: "历史古迹", description: "神秘地画", bestSeason: "全年", duration: "半天", difficulty: "简单", fullDescription: "纳斯卡线条是沙漠中的巨大地画，至今仍是谜。", highlights: ["地画", "观景塔", "飞行"], tips: ["乘坐小飞机", "提前预约", "可结合利马"] },

  // 智利
  { name: "复活节岛", country: "智利", region: "复活节岛", continent: "南美洲", type: "历史古迹", description: "神秘石像", bestSeason: "10 月 -4 月", duration: "3-5 天", difficulty: "简单", fullDescription: "复活节岛以神秘的摩艾石像闻名。", highlights: ["摩艾石像", "拉诺考火山", "阿纳凯纳海滩"], tips: ["租摩托车", "预留多天", "了解历史"] },
  { name: "阿塔卡马沙漠", country: "智利", region: "北部", continent: "南美洲", type: "自然景观", description: "世界最干燥沙漠", bestSeason: "全年", duration: "3-5 天", difficulty: "简单", fullDescription: "阿塔卡马是世界最干燥的沙漠，观星条件极佳。", highlights: ["观星", "间歇泉", "盐湖"], tips: ["观星", "带保暖衣物", "可结合圣佩德罗"] },
  { name: "百内国家公园", country: "智利", region: "巴塔哥尼亚", continent: "南美洲", type: "自然景观", description: "南美巴塔哥尼亚", bestSeason: "11 月 -3 月", duration: "3-5 天", difficulty: "困难", fullDescription: "百内是智利巴塔哥尼亚的国家公园。", highlights: ["三塔", "徒步", "冰川"], tips: ["徒步 W 线", "提前预约", "带装备"] },
  { name: "瓦尔帕莱索", country: "智利", region: "瓦尔帕莱索", continent: "南美洲", type: "文化体验", description: "彩色港口城市", bestSeason: "全年", duration: "1-2 天", difficulty: "简单", fullDescription: "瓦尔帕莱索是彩色的港口城市，以街头艺术闻名。", highlights: ["彩色建筑", "缆车", "街头艺术"], tips: ["步行探索", "乘坐缆车", "结合圣地亚哥"] },

  // 哥伦比亚
  { name: "卡塔赫纳", country: "哥伦比亚", region: "玻利瓦尔", continent: "南美洲", type: "历史古迹", description: "加勒比海明珠", bestSeason: "12 月 -4 月", duration: "2-3 天", difficulty: "简单", fullDescription: "卡塔赫纳是加勒比海的殖民城市，色彩斑斓。", highlights: ["老城", "城墙", "彩色建筑"], tips: ["步行老城", "品尝海鲜", "注意防晒"] },
  { name: "波哥大", country: "哥伦比亚", region: "昆迪纳马卡", continent: "南美洲", type: "城市地标", description: "高原首都", bestSeason: "全年", duration: "2-3 天", difficulty: "简单", fullDescription: "波哥大是哥伦比亚的首都，位于高原。", highlights: ["黄金博物馆", "蒙塞拉特山", "老城区"], tips: ["参观博物馆", "注意高原", "乘坐缆车"] },

  // 厄瓜多尔
  { name: "加拉帕戈斯群岛", country: "厄瓜多尔", region: "加拉帕戈斯", continent: "南美洲", type: "自然景观", description: "进化论灵感来源", bestSeason: "全年", duration: "5-7 天", difficulty: "简单", fullDescription: "加拉帕戈斯群岛是达尔文进化论的灵感来源。", highlights: ["独特动物", "浮潜", "海狮"], tips: ["参加船游", "保护生态", "价格较高"] },
  { name: "基多", country: "厄瓜多尔", region: "皮钦查", continent: "南美洲", type: "历史古迹", description: "赤道首都", bestSeason: "全年", duration: "2-3 天", difficulty: "简单", fullDescription: "基多是厄瓜多尔的首都，位于赤道。", highlights: ["赤道纪念碑", "老城", "缆车"], tips: ["体验赤道", "游览老城", "注意高原"] },

  // 乌拉圭
  { name: "蒙得维的亚", country: "乌拉圭", region: "蒙得维的亚", continent: "南美洲", type: "城市地标", description: "悠闲首都", bestSeason: "12 月 -3 月", duration: "2-3 天", difficulty: "简单", fullDescription: "蒙得维的亚是乌拉圭的首都，生活悠闲。", highlights: ["老城", "市场", "海滩"], tips: ["享受悠闲", "品尝烤肉", "结合埃斯特角"] },
  { name: "埃斯特角", country: "乌拉圭", region: "马尔多纳多", continent: "南美洲", type: "海滩度假", description: "南美里维埃拉", bestSeason: "12 月 -3 月", duration: "2-3 天", difficulty: "简单", fullDescription: "埃斯特角是南美著名的度假胜地。", highlights: ["海滩", "赌场", "手之雕塑"], tips: ["享受海滩", "体验夜生活", "结合蒙得维的亚"] },

  // ========== 非洲 (Africa) ==========
  // 埃及
  { name: "金字塔", country: "埃及", region: "吉萨", continent: "非洲", type: "历史古迹", description: "世界七大奇迹", bestSeason: "10 月 -4 月", duration: "半天", difficulty: "简单", fullDescription: "吉萨金字塔是世界七大奇迹之一，包括胡夫金字塔等。", highlights: ["胡夫金字塔", "狮身人面像", "太阳船"], tips: ["早上前往", "请导游讲解", "可骑骆驼"] },
  { name: "卢克索", country: "埃及", region: "卢克索", continent: "非洲", type: "历史古迹", description: "露天博物馆", bestSeason: "10 月 -4 月", duration: "1-2 天", difficulty: "简单", fullDescription: "卢克索有众多古埃及神庙和陵墓。", highlights: ["卡纳克神庙", "帝王谷", "哈特谢普苏特神庙"], tips: ["请导游", "预留两天", "可乘坐热气球"] },
  { name: "开罗博物馆", country: "埃及", region: "开罗", continent: "非洲", type: "历史古迹", description: "古埃及文物", bestSeason: "全年", duration: "半天", difficulty: "简单", fullDescription: "开罗博物馆收藏了丰富的古埃及文物。", highlights: ["图坦卡蒙", "木乃伊", "文物"], tips: ["请导游", "预留半天", "结合金字塔"] },
  { name: "阿斯旺", country: "埃及", region: "阿斯旺", continent: "非洲", type: "历史古迹", description: "努比亚文化", bestSeason: "10 月 -4 月", duration: "1-2 天", difficulty: "简单", fullDescription: "阿斯旺有阿布辛贝神庙等努比亚遗迹。", highlights: ["阿布辛贝", "菲莱神庙", "尼罗河"], tips: ["参加 Abu Simbel 团", "乘坐帆船", "结合卢克索"] },

  // 南非
  { name: "开普敦", country: "南非", region: "西开普", continent: "非洲", type: "城市地标", description: "母亲之城", bestSeason: "11 月 -3 月", duration: "3-5 天", difficulty: "简单", fullDescription: "开普敦以桌山、好望角和葡萄酒闻名。", highlights: ["桌山", "好望角", "企鹅滩"], tips: ["乘坐缆车", "自驾游览", "品尝葡萄酒"] },
  { name: "克鲁格国家公园", country: "南非", region: "东北部", continent: "非洲", type: "自然景观", description: "非洲五大", bestSeason: "5 月 -9 月", duration: "2-3 天", difficulty: "简单", fullDescription: "克鲁格是南非最大的野生动物保护区。", highlights: ["非洲五大", "Safari", "野生动物"], tips: ["参加 Safari", "带望远镜", "注意安全"] },
  { name: "花园大道", country: "南非", region: "西开普", continent: "非洲", type: "自然景观", description: "最美公路", bestSeason: "全年", duration: "3-5 天", difficulty: "简单", fullDescription: "花园大道是南非最美的自驾路线。", highlights: ["海岸线", "小镇", "徒步"], tips: ["自驾", "停留小镇", "结合开普敦"] },

  // 摩洛哥
  { name: "马拉喀什", country: "摩洛哥", region: "马拉喀什", continent: "非洲", type: "文化体验", description: "红色之城", bestSeason: "春秋", duration: "2-3 天", difficulty: "简单", fullDescription: "马拉喀什以集市、花园和建筑闻名。", highlights: ["杰马夫纳广场", "马若雷勒花园", "集市"], tips: ["逛集市", "体验 Hammam", "注意砍价"] },
  { name: "撒哈拉沙漠", country: "摩洛哥", region: "东南部", continent: "非洲", type: "自然景观", description: "沙漠体验", bestSeason: "春秋", duration: "2-3 天", difficulty: "中等", fullDescription: "摩洛哥撒哈拉沙漠可以体验骆驼和露营。", highlights: ["骆驼骑行", "沙漠露营", "星空"], tips: ["参加团", "带保暖衣物", "拍摄星空"] },
  { name: "菲斯", country: "摩洛哥", region: "菲斯", continent: "非洲", type: "历史古迹", description: "千年古城", bestSeason: "春秋", duration: "2-3 天", difficulty: "简单", fullDescription: "菲斯是摩洛哥的千年古城，有世界最大的车无法进入的城区。", highlights: ["老城", "皮革厂", "神学院"], tips: ["请向导", "参观皮革厂", "注意迷路"] },

  // 肯尼亚
  { name: "马赛马拉", country: "肯尼亚", region: "西南部", continent: "非洲", type: "自然景观", description: "动物大迁徙", bestSeason: "7 月 -10 月", duration: "3-5 天", difficulty: "简单", fullDescription: "马赛马拉以动物大迁徙闻名。", highlights: ["大迁徙", "非洲五大", "Safari"], tips: ["7-10 月最佳", "参加 Safari", "带望远镜"] },
  { name: "安博塞利", country: "肯尼亚", region: "南部", continent: "非洲", type: "自然景观", description: "乞力马扎罗山景", bestSeason: "全年", duration: "2-3 天", difficulty: "简单", fullDescription: "安博塞利可以拍摄大象和乞力马扎罗山。", highlights: ["大象", "乞力马扎罗", "Safari"], tips: ["拍摄大象", "早起 Safari", "结合内罗毕"] },
  { name: "蒙巴萨", country: "肯尼亚", region: "沿海", continent: "非洲", type: "海滩度假", description: "印度洋海滩", bestSeason: "全年", duration: "2-3 天", difficulty: "简单", fullDescription: "蒙巴萨是肯尼亚的海滨城市。", highlights: ["海滩", "老城", "耶稣堡"], tips: ["享受海滩", "游览老城", "品尝海鲜"] },

  // 坦桑尼亚
  { name: "塞伦盖蒂", country: "坦桑尼亚", region: "北部", continent: "非洲", type: "自然景观", description: "大迁徙主场", bestSeason: "6 月 -10 月", duration: "3-5 天", difficulty: "简单", fullDescription: "塞伦盖蒂是动物大迁徙的主要场地。", highlights: ["大迁徙", "非洲五大", "热气球"], tips: ["6-10 月最佳", "参加 Safari", "可乘热气球"] },
  { name: "恩戈罗恩戈罗", country: "坦桑尼亚", region: "北部", continent: "非洲", type: "自然景观", description: "火山口", bestSeason: "全年", duration: "1-2 天", difficulty: "简单", fullDescription: "恩戈罗恩戈罗是世界最大的火山口。", highlights: ["火山口", "野生动物", "景观"], tips: ["参加 Safari", "早起", "结合塞伦盖蒂"] },
  { name: "乞力马扎罗", country: "坦桑尼亚", region: "东北部", continent: "非洲", type: "自然景观", description: "非洲最高峰", bestSeason: "1 月 -3 月、6 月 -10 月", duration: "5-9 天", difficulty: "困难", fullDescription: "乞力马扎罗是非洲最高峰，可以攀登。", highlights: ["登顶", "冰川", "野生动物"], tips: ["请向导", "适应高原", "准备充分"] },
  { name: "桑给巴尔", country: "坦桑尼亚", region: "桑给巴尔", continent: "非洲", type: "海滩度假", description: "香料岛", bestSeason: "6 月 -10 月", duration: "3-5 天", difficulty: "简单", fullDescription: "桑给巴尔以香料、海滩和石头城闻名。", highlights: ["石头城", "海滩", "香料农场"], tips: ["游览石头城", "享受海滩", "参观香料农场"] },

  // 纳米比亚
  { name: "纳米布沙漠", country: "纳米比亚", region: "南部", continent: "非洲", type: "自然景观", description: "红色沙丘", bestSeason: "5 月 -10 月", duration: "2-3 天", difficulty: "简单", fullDescription: "纳米布沙漠有世界最高的红色沙丘。", highlights: ["苏索斯维利", "死亡谷", "45 号沙丘"], tips: ["日出前往", "带足水", "可结合鲸湾"] },
  { name: "埃托沙国家公园", country: "纳米比亚", region: "北部", continent: "非洲", type: "自然景观", description: "野生动物", bestSeason: "5 月 -10 月", duration: "2-3 天", difficulty: "简单", fullDescription: "埃托沙是纳米比亚最大的野生动物保护区。", highlights: ["水坑", "野生动物", "Safari"], tips: ["自驾 Safari", "带望远镜", "结合沙漠"] },

  // 博茨瓦纳
  { name: "奥卡万戈三角洲", country: "博茨瓦纳", region: "西北部", continent: "非洲", type: "自然景观", description: "内陆三角洲", bestSeason: "5 月 -10 月", duration: "3-5 天", difficulty: "简单", fullDescription: "奥卡万戈是世界最大的内陆三角洲。", highlights: ["独木舟", "野生动物", "营地"], tips: ["参加探险", "价格较高", "提前预约"] },
  { name: "乔贝国家公园", country: "博茨瓦纳", region: "北部", continent: "非洲", type: "自然景观", description: "大象王国", bestSeason: "5 月 -10 月", duration: "2-3 天", difficulty: "简单", fullDescription: "乔贝以大量大象闻名。", highlights: ["大象", "河游", "Safari"], tips: ["河游看动物", "结合维多利亚瀑布", "带望远镜"] },

  // 津巴布韦
  { name: "维多利亚瀑布", country: "津巴布韦", region: "西部", continent: "非洲", type: "自然景观", description: "世界最大瀑布", bestSeason: "2 月 -5 月", duration: "1 天", difficulty: "简单", fullDescription: "维多利亚瀑布是世界最大的瀑布之一。", highlights: ["瀑布", "彩虹", "活动"], tips: ["穿雨衣", "可结合博茨瓦纳", "参加蹦极"] },

  // 马达加斯加
  { name: "马达加斯加", country: "马达加斯加", region: "全国", continent: "非洲", type: "自然景观", description: "狐猴天堂", bestSeason: "4 月 -12 月", duration: "7-10 天", difficulty: "中等", fullDescription: "马达加斯加有独特的动植物。", highlights: ["狐猴", "猴面包树", "海滩"], tips: ["看狐猴", "拍摄猴面包树", "结合海滩"] },

  // ========== 大洋洲 (Oceania) ==========
  // 澳大利亚
  { name: "悉尼歌剧院", country: "澳大利亚", region: "悉尼", continent: "大洋洲", type: "城市地标", description: "世界著名建筑", bestSeason: "全年", duration: "2 小时", difficulty: "简单", fullDescription: "悉尼歌剧院是世界著名的建筑，悉尼的象征。", highlights: ["建筑外观", "内部参观", "演出"], tips: ["参加导览", "观看演出", "结合海港大桥"] },
  { name: "大堡礁", country: "澳大利亚", region: "昆士兰", continent: "大洋洲", type: "自然景观", description: "世界最大珊瑚礁", bestSeason: "6 月 -10 月", duration: "2-3 天", difficulty: "简单", fullDescription: "大堡礁是世界最大的珊瑚礁系统。", highlights: ["浮潜", "潜水", "游船"], tips: ["选择凯恩斯", "体验潜水", "保护珊瑚"] },
  { name: "乌鲁鲁", country: "澳大利亚", region: "北领地", continent: "大洋洲", type: "自然景观", description: "澳洲红色心脏", bestSeason: "5 月 -9 月", duration: "2-3 天", difficulty: "简单", fullDescription: "乌鲁鲁是澳洲中部的巨大岩石。", highlights: ["日出日落", "岩石", "原住民文化"], tips: ["看日出日落", "尊重文化", "不要攀登"] },
  { name: "墨尔本", country: "澳大利亚", region: "维多利亚", continent: "大洋洲", type: "城市地标", description: "文化之都", bestSeason: "全年", duration: "3-5 天", difficulty: "简单", fullDescription: "墨尔本是澳大利亚的文化之都。", highlights: ["咖啡", "涂鸦巷", "大洋路"], tips: ["品尝咖啡", "游览小巷", "自驾大洋路"] },
  { name: "大洋路", country: "澳大利亚", region: "维多利亚", continent: "大洋洲", type: "自然景观", description: "最美海岸公路", bestSeason: "全年", duration: "2-3 天", difficulty: "简单", fullDescription: "大洋路是世界最美的海岸公路之一。", highlights: ["十二门徒", "洛克阿德峡谷", "灯塔"], tips: ["自驾", "预留 2-3 天", "结合墨尔本"] },
  { name: "黄金海岸", country: "澳大利亚", region: "昆士兰", continent: "大洋洲", type: "海滩度假", description: "冲浪天堂", bestSeason: "全年", duration: "3-5 天", difficulty: "简单", fullDescription: "黄金海岸以冲浪、主题公园和海滩闻名。", highlights: ["冲浪", "主题公园", "海滩"], tips: ["学习冲浪", "游玩主题公园", "享受海滩"] },
  { name: "塔斯马尼亚", country: "澳大利亚", region: "塔斯马尼亚", continent: "大洋洲", type: "自然景观", description: "自然之州", bestSeason: "12 月 -3 月", duration: "5-7 天", difficulty: "简单", fullDescription: "塔斯马尼亚以原始自然和野生动物闻名。", highlights: ["摇篮山", "惠灵顿山", "野生动物"], tips: ["自驾", "徒步", "结合霍巴特"] },
  { name: "珀斯", country: "澳大利亚", region: "西澳", continent: "大洋洲", type: "城市地标", description: "最孤独城市", bestSeason: "9 月 -11 月", duration: "2-3 天", difficulty: "简单", fullDescription: "珀斯是世界上最孤独的城市。", highlights: ["国王公园", "罗特尼斯岛", "海滩"], tips: ["看短尾袋鼠", "享受海滩", "结合玛格丽特河"] },
  { name: "凯恩斯", country: "澳大利亚", region: "昆士兰", continent: "大洋洲", type: "城市地标", description: "大堡礁门户", bestSeason: "6 月 -10 月", duration: "2-3 天", difficulty: "简单", fullDescription: "凯恩斯是前往大堡礁的门户城市。", highlights: ["大堡礁", "热带雨林", "库兰达"], tips: ["参加一日游", "体验缆车", "结合道格拉斯港"] },

  // 新西兰
  { name: "皇后镇", country: "新西兰", region: "南岛", continent: "大洋洲", type: "城市地标", description: "冒险之都", bestSeason: "全年", duration: "3-5 天", difficulty: "简单", fullDescription: "皇后镇是新西兰的冒险之都。", highlights: ["蹦极", "跳伞", "滑雪"], tips: ["体验冒险", "冬季滑雪", "结合米尔福德"] },
  { name: "米尔福德峡湾", country: "新西兰", region: "南岛", continent: "大洋洲", type: "自然景观", description: "世界第八大奇迹", bestSeason: "全年", duration: "1 天", difficulty: "简单", fullDescription: "米尔福德峡湾是新西兰最著名的峡湾。", highlights: ["游船", "瀑布", "海豹"], tips: ["参加一日游", "带相机", "可结合皇后镇"] },
  { name: "罗托鲁瓦", country: "新西兰", region: "北岛", continent: "大洋洲", type: "自然景观", description: "地热之城", bestSeason: "全年", duration: "2-3 天", difficulty: "简单", fullDescription: "罗托鲁瓦以地热、毛利文化和湖泊闻名。", highlights: ["间歇泉", "毛利文化", "温泉"], tips: ["体验温泉", "了解毛利文化", "结合奥克兰"] },
  { name: "奥克兰", country: "新西兰", region: "北岛", continent: "大洋洲", type: "城市地标", description: "千帆之都", bestSeason: "全年", duration: "2-3 天", difficulty: "简单", fullDescription: "奥克兰是新西兰最大的城市。", highlights: ["天空塔", "海港", "岛屿"], tips: ["登天空塔", "乘坐渡轮", "结合罗托鲁瓦"] },
  { name: "特卡波湖", country: "新西兰", region: "南岛", continent: "大洋洲", type: "自然景观", description: "星空保护区", bestSeason: "全年", duration: "1-2 天", difficulty: "简单", fullDescription: "特卡波湖是国际暗夜保护区。", highlights: ["好牧羊人教堂", "星空", "鲁冰花"], tips: ["观星", "11-12 月看鲁冰花", "结合基督城"] },
  { name: "霍比屯", country: "新西兰", region: "北岛", continent: "大洋洲", type: "文化体验", description: "指环王取景地", bestSeason: "全年", duration: "半天", difficulty: "简单", fullDescription: "霍比屯是《指环王》的取景地。", highlights: ["霍比特人洞穴", "绿龙酒馆", "电影场景"], tips: ["参加导览", "指环王粉丝必去", "结合罗托鲁瓦"] },
  { name: "库克山", country: "新西兰", region: "南岛", continent: "大洋洲", type: "自然景观", description: "新西兰最高峰", bestSeason: "11 月 -4 月", duration: "1-2 天", difficulty: "中等", fullDescription: "库克山是新西兰最高峰。", highlights: ["徒步", "冰川", "直升机"], tips: ["徒步", "乘坐直升机", "结合特卡波"] },
  { name: "怀托摩萤火虫洞", country: "新西兰", region: "北岛", continent: "大洋洲", type: "自然景观", description: "地下萤火虫", bestSeason: "全年", duration: "半天", difficulty: "简单", fullDescription: "怀托摩萤火虫洞有独特的萤火虫。", highlights: ["萤火虫", "溶洞", "乘船"], tips: ["参加洞穴之旅", "不能拍照", "结合罗托鲁瓦"] },

  // 斐济
  { name: "斐济", country: "斐济", region: "全国", continent: "大洋洲", type: "海滩度假", description: "天堂岛屿", bestSeason: "5 月 -10 月", duration: "5-7 天", difficulty: "简单", fullDescription: "斐济是南太平洋的度假天堂。", highlights: ["海滩", "浮潜", "文化"], tips: ["选择外岛", "体验浮潜", "放松"] },
  { name: "大溪地", country: "法国", region: "法属波利尼西亚", continent: "大洋洲", type: "海滩度假", description: "最接近天堂的地方", bestSeason: "5 月 -10 月", duration: "5-7 天", difficulty: "简单", fullDescription: "大溪地被誉为最接近天堂的地方。", highlights: ["水上屋", "泻湖", "波拉波拉"], tips: ["选择波拉波拉", "体验水上屋", "价格较高"] },

  // ========== 南极洲 (Antarctica) ==========
  { name: "南极半岛", country: "多国", region: "南极", continent: "南极洲", type: "自然景观", description: "世界尽头", bestSeason: "11 月 -3 月", duration: "10-20 天", difficulty: "困难", fullDescription: "南极是世界上最原始的大陆。", highlights: ["企鹅", "冰川", "极地风光"], tips: ["乘坐邮轮", "提前很久预约", "价格昂贵"] },
  { name: "南乔治亚岛", country: "英国", region: "南大西洋", continent: "南极洲", type: "自然景观", description: "野生动物天堂", bestSeason: "11 月 -3 月", duration: "15-25 天", difficulty: "困难", fullDescription: "南乔治亚岛有丰富的野生动物。", highlights: ["王企鹅", "海豹", "捕鲸站"], tips: ["参加探险邮轮", "带望远镜", "价格昂贵"] }
];

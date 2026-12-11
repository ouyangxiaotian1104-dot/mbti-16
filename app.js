(function () {
  "use strict";

  const DOGS = {
    INTJ: {
      dog: "柴犬",
      title: "自带距离感的观察员",
      tag: "脑瓜组",
      short: "先看全局，再决定要不要加入热闹。",
      summary: "你不急着证明自己，也不喜欢无效寒暄。大多数时候，你会先在心里把局面看明白，再决定把哪扇门打开。",
      moment: "大家还在讨论要不要开始时，你已经默默把路线、风险和退路都想了一遍。",
      misread: "别人以为你难接近，其实你只是不想把精力花在客套和重复解释上。",
      guide: "先给对方一个清晰、低压力的话题入口；你会比想象中更愿意回应真诚的人。",
      colors: { bg: "#e5ddd0", fur: "#c99564", fur2: "#8d5a3e", patch: "#6f4938", accent: "#5f7f79", collar: "#253c39" },
      ears: "soft",
      mark: "brow"
    },
    INTP: {
      dog: "边牧",
      title: "问题拆解机",
      tag: "脑瓜组",
      short: "脑子里总有三个为什么。",
      summary: "你好奇心很重，喜欢从一个小问题延伸出一整张地图。别人觉得你想太多时，你其实只是在认真理解事情到底怎么运转。",
      moment: "看见一个新鲜玩法，你会先研究它的规则，再想能不能换一种办法把它玩得更好。",
      misread: "别人以为你冷淡，其实你只是会先沉浸在自己的思考里，然后才想起来回复消息。",
      guide: "把脑子里的推理说出一小部分，会让人更容易跟上你，也更容易看见你的有趣。",
      colors: { bg: "#dce7e5", fur: "#7d8f82", fur2: "#445d58", patch: "#2f4743", accent: "#e6b85e", collar: "#25403f" },
      ears: "floppy",
      mark: "spot"
    },
    ENTJ: {
      dog: "德牧",
      title: "路线总指挥",
      tag: "脑瓜组",
      short: "目标一出现，路线就开始成形。",
      summary: "你天生对方向和效率敏感，不怕做决定，也不喜欢大家一起卡在原地。只要目标明确，你会很自然地开始组织人和资源。",
      moment: "一群人还在互相等待时，你会先把下一步说清楚，再带着大家往前推进。",
      misread: "别人以为你强势，其实你只是对模糊和拖延没有太多耐心。",
      guide: "在给出方案之前，多问一句“你更在意什么”，会让你的领导力更像支持，而不是命令。",
      colors: { bg: "#e7e2d4", fur: "#6b5648", fur2: "#332c2b", patch: "#1e2323", accent: "#d39b58", collar: "#283e3d" },
      ears: "perky",
      mark: "brow"
    },
    ENTP: {
      dog: "哈士奇",
      title: "规则测试员",
      tag: "脑瓜组",
      short: "规则存在，不代表不能换个角度试。",
      summary: "你反应快、点子多，喜欢把看似固定的事情拆开重组。你的乐趣往往不是照做，而是发现另一种更聪明的做法。",
      moment: "面对大家都说“只能这样”的流程，你会忍不住问一句：真的吗？如果反过来呢？",
      misread: "别人以为你爱抬杠，其实你只是在用不同观点寻找更好的答案。",
      guide: "先认可对方想解决的问题，再提出替代方案，你的创意会更容易被听进去。",
      colors: { bg: "#f4e3d6", fur: "#f7f4eb", fur2: "#b8a896", patch: "#6f594a", accent: "#df7156", collar: "#2a4d58" },
      ears: "perky",
      mark: "patch"
    },
    INFJ: {
      dog: "金毛",
      title: "安静的守护者",
      tag: "暖窝组",
      short: "你不一定抢着说话，但总能感觉到谁需要被接住。",
      summary: "你对情绪和关系里的细小变化很敏感，愿意为在意的人留出空间。你的温柔不吵闹，但往往很稳。",
      moment: "别人还在热烈讨论时，你会注意到角落里那个没怎么说话的人，并找一个自然的理由把他带进来。",
      misread: "别人以为你什么都接受，其实你只是把不舒服先放在心里慢慢整理。",
      guide: "把边界提前说出来，不会破坏关系，反而能让你的照顾更长久。",
      colors: { bg: "#dce9e3", fur: "#3f4545", fur2: "#242d31", patch: "#192226", accent: "#8bb8a4", collar: "#294847" },
      ears: "floppy",
      mark: "heart"
    },
    INFP: {
      dog: "可卡犬",
      title: "理想主义云朵",
      tag: "暖窝组",
      short: "外表软乎乎，内心有一套自己的世界。",
      summary: "你对喜欢的人和事很真诚，也很在意事情是不是符合自己的价值观。看起来随和，实际上心里有很清楚的柔软和坚持。",
      moment: "别人随口一句小事，你可能会记很久，并在某个合适的时刻悄悄为对方做到。",
      misread: "别人以为你很好说话，其实你只是不想把每一次失望都变成争执。",
      guide: "直接表达在意和受伤，比一个人反复消化更容易得到真正的回应。",
      colors: { bg: "#eef0e9", fur: "#faf8ef", fur2: "#deded2", patch: "#c6c4b8", accent: "#d9a66d", collar: "#6b8e91" },
      imagePosition: "center 32%",
      ears: "perky",
      mark: "smile"
    },
    ENFJ: {
      dog: "萨摩耶",
      title: "团队小太阳",
      tag: "暖窝组",
      short: "让每个人都被看见，是你的自然反应。",
      summary: "你很会对齐气氛，也很愿意鼓励别人。你不是只会热闹，更擅长让一段关系、一个团队真正开始运转。",
      moment: "有人落单或紧张时，你会很自然地抛出一个话题，让对方有机会加入，而不是被留在外面。",
      misread: "别人以为你永远不会累，其实你只是习惯先把大家的感受接住。",
      guide: "偶尔把自己放在被照顾的位置，真正的关系不会因为你需要帮助就变差。",
      colors: { bg: "#f2e4c9", fur: "#e4bc75", fur2: "#a17a45", patch: "#6d523a", accent: "#e66d51", collar: "#365953" },
      imagePosition: "78% center",
      ears: "floppy",
      mark: "smile"
    },
    ENFP: {
      dog: "柯基",
      title: "社交火花机",
      tag: "暖窝组",
      short: "新鲜的人和故事，会让你眼睛亮起来。",
      summary: "你热情、好奇，也很容易被一个好点子点燃。你愿意主动认识世界，也愿意把身边人拉进你的快乐里。",
      moment: "本来只是去参加一个小活动，最后却认识了新朋友、发现新店铺，还约好了下一次见面。",
      misread: "别人以为你永远外向，其实你也有电量归零、只想安静待着的时候。",
      guide: "把真正重要的事缩小成一个下一步，你的热情就会从火花变成持续的光。",
      colors: { bg: "#f6ead8", fur: "#d89c5d", fur2: "#8d5a3e", patch: "#f3e6d0", accent: "#65a89e", collar: "#294a4a" },
      ears: "perky",
      mark: "patch"
    },
    ISTJ: {
      dog: "秋田",
      title: "约定执行者",
      tag: "规矩组",
      short: "答应过的事，你不太会让它掉在地上。",
      summary: "你重视秩序、责任和可靠的行动。你不需要每天把感情挂在嘴边，但会用准时、兑现和持续出现表达在意。",
      moment: "别人临时改变计划时，你最先想到的不是抱怨，而是通知、调整和补救要怎么处理。",
      misread: "别人以为你太认真，其实你只是希望每个人都不用为混乱收拾后果。",
      guide: "在坚持原则之外留一点临时空间，会让别人更容易靠近你的可靠。",
      colors: { bg: "#e8dfd2", fur: "#c68b55", fur2: "#8b5a38", patch: "#f0dfca", accent: "#638a81", collar: "#283d3b" },
      ears: "perky",
      mark: "brow"
    },
    ISFJ: {
      dog: "拉布拉多",
      title: "细节照顾者",
      tag: "规矩组",
      short: "你记得别人喜欢的口味，也记得他说过的小事。",
      summary: "你温和、细致，习惯用具体的行动照顾关系。你不是没有主见，只是常常先考虑怎样让大家都舒服一点。",
      moment: "朋友说过一次不喜欢某种东西，下次你会自然避开，而对方甚至没有发现你记住了。",
      misread: "别人以为你什么都愿意，其实你也希望自己的付出被看见、被回应。",
      guide: "把“不想”和“不舒服”说出来，你的体贴才会更有力量。",
      colors: { bg: "#f2e4df", fur: "#d9a68e", fur2: "#8e5c4b", patch: "#f7eee2", accent: "#bb7c66", collar: "#3c5852" },
      ears: "floppy",
      mark: "heart"
    },
    ESTJ: {
      dog: "罗威纳",
      title: "秩序守门员",
      tag: "规矩组",
      short: "清楚的边界和明确的分工，会让你安心。",
      summary: "你做事直接、讲效率，也很擅长把混乱变成可执行的安排。别人未必总是同意你，但很难忽视你让事情真正向前的能力。",
      moment: "大家讨论半天没有结果时，你会把任务、负责人和期限写出来，事情才终于开始动。",
      misread: "别人以为你不好相处，其实你只是不喜欢模糊、拖延和反复横跳。",
      guide: "在指出问题前先说明共同目标，你的坚定就会更像保护而不是压迫。",
      colors: { bg: "#e6ddd2", fur: "#3e4243", fur2: "#23292a", patch: "#b7835d", accent: "#d9a14d", collar: "#273f3d" },
      ears: "floppy",
      mark: "brow"
    },
    ESFJ: {
      dog: "博美",
      title: "关系黏合剂",
      tag: "规矩组",
      short: "有你在，大家更容易坐到同一张桌子上。",
      summary: "你关心人，也懂得如何把关心做得具体：一句问候、一顿饭、一个让大家舒服的安排。你很在意关系里的回应。",
      moment: "局面有点尴尬时，你会自然地递话、接梗或换个话题，让所有人重新松弛下来。",
      misread: "别人以为你太在意别人看法，其实你只是知道关系需要被照顾，而照顾需要行动。",
      guide: "不是所有关系都值得你维持。把同样的热情留给会回应你的人。",
      colors: { bg: "#f2e7cb", fur: "#e2b867", fur2: "#a27740", patch: "#f3deaa", accent: "#d86e55", collar: "#3a5c52" },
      ears: "floppy",
      mark: "smile"
    },
    ISTP: {
      dog: "马犬",
      title: "边界感独行侠",
      tag: "撒欢组",
      short: "亲近可以，但请给彼此留一点空间。",
      summary: "你观察力好，动手能力强，不太喜欢被过多安排。你并不抗拒关系，只是需要按自己的节奏靠近和退出。",
      moment: "别人已经很着急时，你反而会先安静看一下问题在哪，然后直接试一种最快能解决的办法。",
      misread: "别人以为你冷淡或难搞，其实你只是不喜欢被催促、被黏住或被替你做决定。",
      guide: "偶尔主动发出一个明确的小信号，能减少别人对“你是不是不开心”的猜测。",
      colors: { bg: "#f2dfc4", fur: "#d68e48", fur2: "#8c5635", patch: "#f5e3c9", accent: "#5d8d82", collar: "#2b4441" },
      ears: "perky",
      mark: "brow"
    },
    ISFP: {
      dog: "蝴蝶犬",
      title: "柔软感受派",
      tag: "撒欢组",
      short: "你在意氛围、触感，也相信当下的直觉。",
      summary: "你柔软、细腻，对好看的东西、舒服的氛围和人的情绪都很敏感。你不喜欢被强推，更喜欢用自己的方式表达喜欢。",
      moment: "你可能不会长篇大论地讲道理，却会用一个很小的动作让对方感到被惦记。",
      misread: "别人以为你没主见，其实你只是不想把关系变成争论和输赢。",
      guide: "在让你不舒服的时刻及时说停，你的温柔不需要以牺牲自己为代价。",
      colors: { bg: "#f1e6e3", fur: "#f7eee2", fur2: "#d8c6be", patch: "#e9b9ae", accent: "#ba8a84", collar: "#678b85" },
      ears: "floppy",
      mark: "heart"
    },
    ESTP: {
      dog: "杰克罗素梗",
      title: "行动先行者",
      tag: "撒欢组",
      short: "先动起来，很多问题会在路上变小。",
      summary: "你反应快，喜欢真实的行动和即时反馈。比起反复讨论，你更擅长直接试一下，再根据现场变化调整。",
      moment: "别人还在等一个完美时机时，你已经先迈出第一步，并在过程中找到了新的路线。",
      misread: "别人以为你不考虑后果，其实你只是更相信现场判断和快速修正。",
      guide: "在做决定前多留一分钟给长期成本，你的行动力会更稳、更持久。",
      colors: { bg: "#e3e5d8", fur: "#a8875c", fur2: "#4b4035", patch: "#252b2b", accent: "#d36f4e", collar: "#2a4141" },
      ears: "perky",
      mark: "spot"
    },
    ESFP: {
      dog: "法国斗牛犬",
      title: "气氛中心位",
      tag: "撒欢组",
      short: "快乐需要被看见，也需要有人一起分享。",
      summary: "你很有表现力，也愿意把快乐传递给别人。你活在当下、重视体验，常常能让一个普通场景突然变得有意思。",
      moment: "气氛刚有一点冷，你一开口、一个动作，大家就重新笑起来，场面也跟着活过来。",
      misread: "别人以为你没有烦恼，其实你只是更愿意把轻松的一面先给世界。",
      guide: "允许自己在不安全的关系里不表演，真正喜欢你的修勾会接受安静的你。",
      colors: { bg: "#f5e3ce", fur: "#dd9d61", fur2: "#9a5e3e", patch: "#f1cf9b", accent: "#db6e73", collar: "#31595a" },
      ears: "perky",
      mark: "smile"
    }
  };

  const MATCHES = {
    INTJ: "ENFP",
    ENFP: "INTJ",
    INTP: "ESFJ",
    ESFJ: "INTP",
    ENTJ: "ISFP",
    ISFP: "ENTJ",
    ENTP: "ISTJ",
    ISTJ: "ENTP",
    INFJ: "ESTP",
    ESTP: "INFJ",
    INFP: "ESTJ",
    ESTJ: "INFP",
    ENFJ: "ISTP",
    ISTP: "ENFJ",
    ESFP: "ISFJ",
    ISFJ: "ESFP"
  };

  const MATCH_REASONS = {
    INTJ: "一个负责看局，一个负责把生活重新点亮。你给出稳定性，对方把门推开。",
    INTP: "你把问题拆开，对方把关系接住。一个想得更深，一个让事情重新变得有人情味。",
    ENTJ: "你负责方向和推进，对方提醒你停下来感受生活。一个给结构，一个给柔软。",
    ENTP: "点子很多，但需要有人把落地流程理顺。对方的一句“然后呢”会救回你一半的创意。",
    INFJ: "你能看见细节和情绪，对方能把你从过度思考里拉回当下。",
    INFP: "你心里有很多柔软，对方会帮你把想法变成清楚、可执行的边界。",
    ENFJ: "你负责连接和鼓励，对方负责保持独立和清醒。热闹与空间刚好互补。",
    ENFP: "你带对方出门探索，对方帮你看路和准备备用方案。",
    ISTJ: "你负责守住秩序，对方负责往生活里扔一点新问题。稳定和变化互相校正。",
    ISFJ: "你给关系细节和照顾，对方把轻松和快乐带回来。",
    ESTJ: "你擅长推进，对方提醒你别人真正的感受。强计划和软感受可以形成平衡。",
    ESFJ: "你把关系里的需要照顾到，对方把新的想法和可能性带给你。",
    ISTP: "你尊重边界，对方会主动把沉默变成连接。一个给空间，一个给温度。",
    ISFP: "你有自己的审美和节奏，对方帮你把喜欢的事变成更清晰的路线。",
    ESTP: "你敢迈出第一步，对方能看到更远的影响。行动力和洞察力彼此补位。",
    ESFP: "你负责制造快乐，对方负责让生活稳稳落地。热闹有人接住，就不容易散。"
  };

  const QUESTIONS = [
    {
      axis: "EI",
      title: "忙完一周，你更想怎么恢复电量？",
      context: "选你不需要努力就能做到的那个。",
      left: "一个人待着，把消息先放一放。",
      leftPole: "I",
      right: "约熟悉的人见面，聊一聊会好很多。",
      rightPole: "E"
    },
    {
      axis: "SN",
      title: "接手一件没做过的事，你更先关注什么？",
      context: "没有标准答案，只看自然反应。",
      left: "具体步骤、现成案例和眼前条件。",
      leftPole: "S",
      right: "整体方向、背后联系和可能的新做法。",
      rightPole: "N"
    },
    {
      axis: "TF",
      title: "朋友和同事发生冲突，你更容易先做什么？",
      context: "不是你应该做什么，而是你通常会做什么。",
      left: "先弄清事实、规则和谁的做法更有效。",
      leftPole: "T",
      right: "先照顾双方情绪，再慢慢谈解决办法。",
      rightPole: "F"
    },
    {
      axis: "JP",
      title: "周末出门，你更喜欢哪种状态？",
      context: "哪种更像放松，而不是更多工作？",
      left: "提前定好时间、地点和大致安排。",
      leftPole: "J",
      right: "先出门，到了现场再看心情决定。",
      rightPole: "P"
    },
    {
      axis: "EI",
      title: "参加一个有陌生人的聚会，你通常会？",
      context: "看你最自然的开场方式。",
      left: "先观察气氛，等有人来搭话或找到合适时机。",
      leftPole: "I",
      right: "先主动认识一两个人，很快就能进入状态。",
      rightPole: "E"
    },
    {
      axis: "SN",
      title: "朋友讲一段很长的经历，你更容易记住什么？",
      context: "不是努力记，而是脑海里自动留下什么。",
      left: "发生了什么、谁说了什么、细节怎么连起来。",
      leftPole: "S",
      right: "这件事给人的感觉、象征和背后的意义。",
      rightPole: "N"
    },
    {
      axis: "TF",
      title: "必须给朋友一个不太好听的建议时，你更倾向？",
      context: "选你最常用的方式，不是最理想的方式。",
      left: "直接说问题在哪，再一起找解决方案。",
      leftPole: "T",
      right: "先确认对方能接受，再把真话一点点说出来。",
      rightPole: "F"
    },
    {
      axis: "JP",
      title: "原本确定的计划突然被打乱，你会？",
      context: "关注第一反应，不是事后表现。",
      left: "先有点不舒服，需要重新排一下下一步。",
      leftPole: "J",
      right: "先看看新情况有什么可能，再临时调整。",
      rightPole: "P"
    },
    {
      axis: "EI",
      title: "遇到一个需要想清楚的问题，你会怎么处理？",
      context: "你通常怎么把思路理出来？",
      left: "先自己安静想一轮，理清了再跟别人说。",
      leftPole: "I",
      right: "边和人聊边整理，在对话里找到答案。",
      rightPole: "E"
    },
    {
      axis: "SN",
      title: "看到一个全新的产品，你更想知道什么？",
      context: "你注意力的第一落点在哪里？",
      left: "它实际怎么用、参数如何、有没有现成评价。",
      leftPole: "S",
      right: "它为什么存在、未来还能变成什么。",
      rightPole: "N"
    },
    {
      axis: "TF",
      title: "团队要在两个方案中选一个，你更看重？",
      context: "如果只能先选一个判断标准。",
      left: "哪个方案逻辑更完整、结果更可预测。",
      leftPole: "T",
      right: "哪个方案更能让大家愿意一起走下去。",
      rightPole: "F"
    },
    {
      axis: "JP",
      title: "面对一个截止日期，你通常？",
      context: "不要选你希望自己做到的样子。",
      left: "提前拆解任务，留出检查和缓冲时间。",
      leftPole: "J",
      right: "先在脑子里留个底，临近时集中完成。",
      rightPole: "P"
    },
    {
      axis: "EI",
      title: "在一个新群里，你更可能是？",
      context: "观察自己进入新关系的方式。",
      left: "先潜水看大家怎么聊，确认气氛后再发言。",
      leftPole: "I",
      right: "先发个表情或简单自我介绍，破一下冰。",
      rightPole: "E"
    },
    {
      axis: "SN",
      title: "学一个新技能时，哪种方式更适合你？",
      context: "只有一种能让你更快上手。",
      left: "按步骤练，看到具体结果和反馈。",
      leftPole: "S",
      right: "先理解原理，再自己摸索不同的做法。",
      rightPole: "N"
    },
    {
      axis: "TF",
      title: "别人向你倾诉烦恼时，你更常先？",
      context: "选你最自然的反应。",
      left: "帮对方分析问题，看能不能找到可行解法。",
      leftPole: "T",
      right: "先让对方说完，确认他真的被理解了。",
      rightPole: "F"
    },
    {
      axis: "JP",
      title: "要完成一个长期目标，你会？",
      context: "看真实习惯，而不是理想状态。",
      left: "设定节点，按阶段检查有没有走偏。",
      leftPole: "J",
      right: "先开始做，再根据进展不断调整方向。",
      rightPole: "P"
    },
    {
      axis: "EI",
      title: "连续社交一整天后，你通常会？",
      context: "选身体和情绪的真实反应。",
      left: "需要独处一会儿，不然会觉得被掏空。",
      leftPole: "I",
      right: "如果聊得开心，反而会越聊越有精神。",
      rightPole: "E"
    },
    {
      axis: "SN",
      title: "描述一个你很喜欢的地方，你会先说？",
      context: "你怎么描述它，会自然带出信息偏好。",
      left: "它有什么、长什么样、你当时做了什么。",
      leftPole: "S",
      right: "它让你想到什么、为什么对你特别。",
      rightPole: "N"
    },
    {
      axis: "TF",
      title: "做重要决定时，你更怕哪一种后悔？",
      context: "选更接近内心的那一项。",
      left: "因为没有坚持正确原则而后悔。",
      leftPole: "T",
      right: "因为伤害了重要关系而后悔。",
      rightPole: "F"
    },
    {
      axis: "JP",
      title: "旅行前你最想做哪件事？",
      context: "选更像你放松状态的选项。",
      left: "查好交通、住处和关键时间点，心里才稳。",
      leftPole: "J",
      right: "定下大方向就出发，把空白留给现场。",
      rightPole: "P"
    }
  ];

  const AXES = {
    EI: {
      name: "社交电量",
      leftPole: "I",
      rightPole: "E",
      left: "独处充电",
      right: "互动充电",
      color: "#e9775b",
      copy: "你更习惯从哪里获得能量。"
    },
    SN: {
      name: "信息偏好",
      leftPole: "S",
      rightPole: "N",
      left: "具体细节",
      right: "联想可能",
      color: "#79b19e",
      copy: "你更自然地被哪种信息吸引。"
    },
    TF: {
      name: "决定方式",
      leftPole: "T",
      rightPole: "F",
      left: "逻辑原则",
      right: "感受关系",
      color: "#e0bd58",
      copy: "你做决定时更常用的第一把尺子。"
    },
    JP: {
      name: "生活节奏",
      leftPole: "J",
      rightPole: "P",
      left: "先定计划",
      right: "边走边看",
      color: "#9d8bc1",
      copy: "你面对时间和变化时更舒服的方式。"
    }
  };

  const DIMENSION_LABEL = {
    EI: "社交电量",
    SN: "信息偏好",
    TF: "决定方式",
    JP: "生活节奏"
  };

  const STORAGE_KEY = "dog-persona-history-v1";
  const ASSET_PREFIX = "";
  const state = {
    index: 0,
    answers: Array(QUESTIONS.length).fill(null),
    resultCode: null
  };

  const el = {
    home: document.getElementById("homeScreen"),
    quiz: document.getElementById("quizScreen"),
    result: document.getElementById("resultScreen"),
    start: document.getElementById("startButton"),
    historyButton: document.getElementById("historyButton"),
    backHome: document.getElementById("backHomeButton"),
    previous: document.getElementById("previousButton"),
    next: document.getElementById("nextButton"),
    questionTitle: document.getElementById("questionTitle"),
    questionContext: document.getElementById("questionContext"),
    questionNumber: document.getElementById("questionNumber"),
    questionCounter: document.getElementById("questionCounter"),
    dimensionLabel: document.getElementById("dimensionLabel"),
    progressFill: document.getElementById("progressFill"),
    answerList: document.getElementById("answerList"),
    featuredDog: document.getElementById("featuredDog"),
    dogGrid: document.getElementById("dogGrid"),
    resultDog: document.getElementById("resultDog"),
    resultTitle: document.getElementById("resultTitle"),
    resultMbtiCode: document.getElementById("resultMbtiCode"),
    resultCodeNote: document.getElementById("resultCodeNote"),
    resultSummary: document.getElementById("resultSummary"),
    resultAvatar: document.getElementById("resultAvatar"),
    resultMoment: document.getElementById("resultMoment"),
    resultMisread: document.getElementById("resultMisread"),
    resultGuide: document.getElementById("resultGuide"),
    resultQuestionCount: document.getElementById("resultQuestionCount"),
    axisList: document.getElementById("axisList"),
    matchAvatar: document.getElementById("matchAvatar"),
    matchDog: document.getElementById("matchDog"),
    matchReason: document.getElementById("matchReason"),
    copyButton: document.getElementById("copyButton"),
    retakeButton: document.getElementById("retakeButton"),
    historyList: document.getElementById("historyList"),
    historySection: document.getElementById("historySection"),
    toast: document.getElementById("toast")
  };

  function dogSvg(code, options) {
    const dog = DOGS[code];
    const c = dog.colors;
    const id = "dog-" + code.toLowerCase() + "-" + Math.random().toString(36).slice(2, 8);
    const earStyle = dog.ears;
    let ears = "";

    if (earStyle === "perky") {
      ears = `
        <path d="M63 107C46 62 52 27 75 18C97 9 116 37 119 82Z" fill="${c.fur2}" stroke="#1b2b2b" stroke-width="7" stroke-linejoin="round"/>
        <path d="M237 107C254 62 248 27 225 18C203 9 184 37 181 82Z" fill="${c.fur2}" stroke="#1b2b2b" stroke-width="7" stroke-linejoin="round"/>
        <path d="M78 74C71 50 76 36 86 33C99 29 108 48 108 75Z" fill="${c.accent}" opacity=".28"/>
        <path d="M222 74C229 50 224 36 214 33C201 29 192 48 192 75Z" fill="${c.accent}" opacity=".28"/>`;
    } else if (earStyle === "floppy") {
      ears = `
        <path d="M85 84C48 76 32 114 45 166C54 204 85 213 106 184C126 156 121 107 108 83Z" fill="${c.fur2}" stroke="#1b2b2b" stroke-width="7" stroke-linejoin="round"/>
        <path d="M215 84C252 76 268 114 255 166C246 204 215 213 194 184C174 156 179 107 192 83Z" fill="${c.fur2}" stroke="#1b2b2b" stroke-width="7" stroke-linejoin="round"/>
        <path d="M70 111C58 126 59 157 75 174" fill="none" stroke="${c.accent}" stroke-width="5" stroke-linecap="round" opacity=".24"/>`;
    } else {
      ears = `
        <path d="M80 83C51 63 29 84 39 119C48 151 73 161 94 141C111 125 111 98 103 80Z" fill="${c.fur2}" stroke="#1b2b2b" stroke-width="7" stroke-linejoin="round"/>
        <path d="M220 83C249 63 271 84 261 119C252 151 227 161 206 141C189 125 189 98 197 80Z" fill="${c.fur2}" stroke="#1b2b2b" stroke-width="7" stroke-linejoin="round"/>`;
    }

    let mark = "";
    if (dog.mark === "spot") {
      mark = `<path d="M145 101C169 83 195 94 203 117C208 139 190 152 169 148C151 145 136 128 145 101Z" fill="${c.patch}" opacity=".8"/>`;
    } else if (dog.mark === "patch") {
      mark = `<path d="M80 137C100 105 137 106 153 132C156 151 143 168 119 171C96 174 79 160 80 137Z" fill="${c.patch}" opacity=".65"/>`;
    } else if (dog.mark === "brow") {
      mark = `<path d="M105 125C123 115 142 117 154 128" fill="none" stroke="${c.patch}" stroke-width="9" stroke-linecap="round" opacity=".75"/>`;
    } else if (dog.mark === "heart") {
      mark = `<path d="M183 103C189 87 210 87 216 103C222 118 204 132 199 137C192 129 177 117 183 103Z" fill="${c.patch}" opacity=".7"/>`;
    } else if (dog.mark === "smile") {
      mark = `<path d="M177 116C189 107 202 108 210 116" fill="none" stroke="${c.patch}" stroke-width="7" stroke-linecap="round" opacity=".62"/>`;
    }

    return `
      <svg viewBox="0 0 300 300" role="img" aria-label="${dog.dog}">
        <defs>
          <linearGradient id="${id}-fur" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${c.fur}"/>
            <stop offset="1" stop-color="${c.fur2}"/>
          </linearGradient>
          <radialGradient id="${id}-halo" cx="50%" cy="44%" r="56%">
            <stop offset="0" stop-color="#fff" stop-opacity=".72"/>
            <stop offset="1" stop-color="${c.bg}" stop-opacity=".16"/>
          </radialGradient>
        </defs>
        <circle cx="150" cy="151" r="132" fill="url(#${id}-halo)"/>
        <path d="M74 260C84 222 110 205 150 205C190 205 217 222 227 260" fill="${c.collar}" stroke="#1b2b2b" stroke-width="7" stroke-linejoin="round"/>
        ${ears}
        <path d="M73 125C73 72 106 48 150 48C194 48 227 72 227 125V160C227 215 194 247 150 247C106 247 73 215 73 160Z" fill="url(#${id}-fur)" stroke="#1b2b2b" stroke-width="8"/>
        ${mark}
        <ellipse cx="150" cy="181" rx="62" ry="47" fill="${c.patch}" opacity=".36"/>
        <ellipse cx="108" cy="150" rx="15" ry="19" fill="#1b2b2b"/>
        <ellipse cx="192" cy="150" rx="15" ry="19" fill="#1b2b2b"/>
        <circle cx="113" cy="144" r="5" fill="#fffdf7"/>
        <circle cx="197" cy="144" r="5" fill="#fffdf7"/>
        <path d="M137 185C144 177 156 177 163 185C169 193 162 202 150 202C138 202 131 193 137 185Z" fill="#1b2b2b"/>
        <path d="M150 201V210" stroke="#1b2b2b" stroke-width="5" stroke-linecap="round"/>
        <path d="M150 210C139 224 126 224 119 217" fill="none" stroke="#1b2b2b" stroke-width="5" stroke-linecap="round"/>
        <path d="M150 210C161 224 174 224 181 217" fill="none" stroke="#1b2b2b" stroke-width="5" stroke-linecap="round"/>
        <path d="M111 219C95 230 86 247 84 263" fill="none" stroke="${c.accent}" stroke-width="8" stroke-linecap="round" opacity=".7"/>
        <path d="M189 219C205 230 214 247 216 263" fill="none" stroke="${c.accent}" stroke-width="8" stroke-linecap="round" opacity=".7"/>
        <circle cx="150" cy="248" r="10" fill="${c.accent}" stroke="#1b2b2b" stroke-width="5"/>
        ${options && options.sparkle ? `
          <path d="M48 78L54 64L60 78L74 84L60 90L54 104L48 90L34 84Z" fill="${c.accent}" opacity=".6"/>
          <circle cx="251" cy="83" r="7" fill="${c.accent}" opacity=".5"/>
          <circle cx="240" cy="218" r="4" fill="${c.accent}" opacity=".54"/>
        ` : ""}
      </svg>`;
  }

  function dogVisual(code, options) {
    const dog = DOGS[code];
    const fallback = dogSvg(code, options);
    const loading = options && options.eager ? "eager" : "lazy";
    return `
      <div class="dog-visual">
        <img
          src="${ASSET_PREFIX}${code}.jpg?v=cute-v6"
          alt="${dog.dog}"
          loading="${loading}"
          decoding="async"
          ${options && options.eager ? 'fetchpriority="high"' : ""}
          draggable="false"
          style="--dog-position:${dog.imagePosition || "center 34%"};"
          onerror="this.hidden=true;this.nextElementSibling.hidden=false;">
        <div class="dog-fallback" hidden>${fallback}</div>
      </div>`;
  }

  function dogThumb(code) {
    const order = ["INTJ", "INTP", "ENTJ", "ENTP", "INFJ", "INFP", "ENFJ", "ENFP", "ISTJ", "ISFJ", "ESTJ", "ESFJ", "ISTP", "ISFP", "ESTP", "ESFP"];
    const index = order.indexOf(code);
    const row = Math.floor(index / 4);
    const col = index % 4;
    return `
      <div
        class="dog-sprite-avatar"
        role="img"
        aria-label="${DOGS[code].dog}"
        style="--sprite-x:${col * 33.3333}%;--sprite-y:${row * 33.3333}%;--sprite-url:url('${ASSET_PREFIX}dog-sprite.jpg?v=sprite-v2');">
      </div>`;
  }

  function showScreen(name) {
    el.home.classList.toggle("is-hidden", name !== "home");
    el.quiz.classList.toggle("is-hidden", name !== "quiz");
    el.result.classList.toggle("is-hidden", name !== "result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderDogGrid() {
    const order = ["INTJ", "INTP", "ENTJ", "ENTP", "INFJ", "INFP", "ENFJ", "ENFP", "ISTJ", "ISFJ", "ESTJ", "ESFJ", "ISTP", "ISFP", "ESTP", "ESFP"];
    el.dogGrid.innerHTML = order.map(function (code) {
      const dog = DOGS[code];
      return `
        <article class="dog-index-card" style="--dog-bg:${dog.colors.bg}">
          <div class="dog-index-art">${dogThumb(code)}</div>
          <h3>${dog.dog}</h3>
          <p>${dog.short}</p>
          <span class="dog-index-tag">${dog.tag}</span>
        </article>`;
    }).join("");
  }

  function renderFeaturedDog() {
    el.featuredDog.innerHTML = dogVisual("ESFP", { sparkle: true, eager: true });
  }

  function startTest() {
    state.index = 0;
    state.answers = Array(QUESTIONS.length).fill(null);
    state.resultCode = null;
    showScreen("quiz");
    renderQuestion();
  }

  function renderQuestion() {
    const question = QUESTIONS[state.index];
    const answer = state.answers[state.index];
    el.questionTitle.textContent = question.title;
    el.questionContext.textContent = question.context;
    el.questionNumber.textContent = "QUESTION " + String(state.index + 1).padStart(3, "0");
    el.questionCounter.textContent = (state.index + 1) + " / " + QUESTIONS.length;
    el.dimensionLabel.textContent = DIMENSION_LABEL[question.axis];
    el.progressFill.style.width = (((state.index + 1) / QUESTIONS.length) * 100) + "%";

    el.answerList.innerHTML = [
      { letter: "A", text: question.left, value: 0 },
      { letter: "B", text: question.right, value: 1 }
    ].map(function (option) {
      return `
        <button class="answer-option" type="button" data-answer="${option.value}" aria-pressed="${answer === option.value}">
          <span class="answer-letter">${option.letter}</span>
          <span class="answer-text">${option.text}</span>
        </button>`;
    }).join("");

    el.previous.disabled = state.index === 0;
    el.next.disabled = answer === null;
    el.next.innerHTML = state.index === QUESTIONS.length - 1 ? "查看我的修勾 <span aria-hidden=\"true\">→</span>" : "下一题 <span aria-hidden=\"true\">→</span>";
  }

  function chooseAnswer(value) {
    state.answers[state.index] = value;
    renderQuestion();
  }

  function calculateResult() {
    const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    QUESTIONS.forEach(function (question, index) {
      const picked = state.answers[index] === 0 ? question.leftPole : question.rightPole;
      scores[picked] += 1;
    });
    const code = [
      scores.E >= scores.I ? "E" : "I",
      scores.S >= scores.N ? "S" : "N",
      scores.T >= scores.F ? "T" : "F",
      scores.J >= scores.P ? "J" : "P"
    ].join("");
    return { code: code, scores: scores };
  }

  function showResult() {
    if (state.answers.some(function (answer) { return answer === null; })) return;
    const result = calculateResult();
    state.resultCode = result.code;
    renderResult(result.code, result.scores);
    saveHistory(result.code, result.scores);
    showScreen("result");
  }

  function renderResult(code, scores) {
    const dog = DOGS[code];
    const matchCode = MATCHES[code];
    const matchDog = DOGS[matchCode];
    const closeAxes = [
      { key: "EI", name: "社交电量", margin: Math.abs(scores.E - scores.I) },
      { key: "SN", name: "信息偏好", margin: Math.abs(scores.S - scores.N) },
      { key: "TF", name: "决定方式", margin: Math.abs(scores.T - scores.F) },
      { key: "JP", name: "生活节奏", margin: Math.abs(scores.J - scores.P) }
    ].filter(function (axis) { return axis.margin <= 1; });

    el.resultDog.textContent = dog.dog;
    el.resultTitle.textContent = dog.title;
    el.resultMbtiCode.textContent = code;
    el.resultCodeNote.textContent = "非官方 MBTI · " + (closeAxes.length
      ? closeAxes.map(function (axis) { return axis.name; }).join("、") + "较接近平衡"
      : "四个维度均较清晰");
    el.resultSummary.textContent = dog.summary;
    el.resultAvatar.innerHTML = dogVisual(code, { sparkle: true, eager: true });
    el.resultMoment.textContent = dog.moment;
    el.resultMisread.textContent = dog.misread;
    el.resultGuide.textContent = dog.guide;
    el.resultQuestionCount.textContent = QUESTIONS.length + " 道题";
    el.matchAvatar.innerHTML = dogVisual(matchCode);
    el.matchDog.textContent = matchDog.dog + " · " + matchDog.title;
    el.matchReason.textContent = MATCH_REASONS[code];

    el.axisList.innerHTML = Object.keys(AXES).map(function (axisKey) {
      const axis = AXES[axisKey];
      const leftScore = scores[axis.leftPole];
      const rightScore = scores[axis.rightPole];
      const total = leftScore + rightScore;
      const leftPercent = Math.round((leftScore / total) * 100);
      return `
        <article class="axis-card">
          <h3>${axis.name}</h3>
          <div class="axis-label-row">
            <span>${axis.left} ${leftPercent}%</span>
            <span>${axis.right} ${100 - leftPercent}%</span>
          </div>
          <div class="axis-bar" style="--axis-color:${axis.color}">
            <span style="width:${leftPercent}%"></span>
          </div>
        </article>`;
    }).join("");
  }

  function resultText() {
    const code = state.resultCode;
    if (!code) return "";
    const dog = DOGS[code];
    const match = DOGS[MATCHES[code]];
    return [
      "我的修勾人格：" + dog.dog + "｜" + dog.title,
      "四字母倾向参考：" + code + "（非官方 MBTI）",
      dog.short,
      "",
      "最像我的瞬间：" + dog.moment,
      "容易被误会：" + dog.misread,
      "相处说明书：" + dog.guide,
      "最合拍的修勾搭子：" + match.dog,
      "",
      "你是哪只修勾？"
    ].join("\n");
  }

  function copyResult() {
    const text = resultText();
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        toast("结果已复制，可以发给朋友了");
      }).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      toast("结果已复制，可以发给朋友了");
    } catch (error) {
      toast("复制失败，请手动选择结果文字");
    }
    area.remove();
  }

  function toast(message) {
    el.toast.textContent = message;
    el.toast.classList.add("is-visible");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () {
      el.toast.classList.remove("is-visible");
    }, 2200);
  }

  function readHistory() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function saveHistory(code, scores) {
    const entries = readHistory();
    entries.unshift({
      code: code,
      scores: scores,
      date: new Date().toLocaleDateString("zh-CN", { month: "2-digit", day: "2-digit" })
    });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, 8)));
    } catch (error) {
      // Browsing in private mode can block storage; the quiz still works.
    }
    renderHistory(entries.slice(0, 8));
  }

  function renderHistory(entries) {
    const rows = entries || readHistory();
    if (!rows.length) {
      el.historyList.innerHTML = '<div class="history-item"><span>还没有测试记录，先去找你的第一只修勾。</span></div>';
      return;
    }
    el.historyList.innerHTML = rows.map(function (entry) {
      const dog = DOGS[entry.code];
      if (!dog) return "";
      return `
        <div class="history-item">
          <strong>${dog.dog} · ${dog.title} · ${entry.code}</strong>
          <span>${entry.date} · ${dog.tag}</span>
        </div>`;
    }).join("");
  }

  function openHistory() {
    const entries = readHistory();
    if (!entries.length) {
      toast("还没有记录，先测一次吧");
      return;
    }
    const latest = entries[0];
    const result = latest.scores || calculateResultFromCode(latest.code);
    renderResult(latest.code, result);
    state.resultCode = latest.code;
    renderHistory(entries);
    showScreen("result");
  }

  function calculateResultFromCode(code) {
    const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
    Object.keys(scores).forEach(function (key) {
      scores[key] = code.indexOf(key) >= 0 || (key === "I" && code[0] === "I") || (key === "N" && code[1] === "N") || (key === "F" && code[2] === "F") || (key === "P" && code[3] === "P") ? 5 : 0;
    });
    // The history view only needs the selected side. Keep the bars decisive.
    scores.E = code[0] === "E" ? 3 : 2;
    scores.I = 5 - scores.E;
    scores.S = code[1] === "S" ? 3 : 2;
    scores.N = 5 - scores.S;
    scores.T = code[2] === "T" ? 3 : 2;
    scores.F = 5 - scores.T;
    scores.J = code[3] === "J" ? 3 : 2;
    scores.P = 5 - scores.J;
    return scores;
  }

  function onNext() {
    if (state.answers[state.index] === null) return;
    if (state.index < QUESTIONS.length - 1) {
      state.index += 1;
      renderQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    showResult();
  }

  el.start.addEventListener("click", startTest);
  el.previous.addEventListener("click", function () {
    if (state.index <= 0) return;
    state.index -= 1;
    renderQuestion();
  });
  el.next.addEventListener("click", onNext);
  el.answerList.addEventListener("click", function (event) {
    const button = event.target.closest(".answer-option");
    if (!button) return;
    chooseAnswer(Number(button.dataset.answer));
  });
  el.backHome.addEventListener("click", function () {
    showScreen("home");
  });
  el.copyButton.addEventListener("click", copyResult);
  el.retakeButton.addEventListener("click", startTest);
  el.historyButton.addEventListener("click", openHistory);

  renderFeaturedDog();
  renderDogGrid();
  renderHistory();
})();

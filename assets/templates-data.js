/* 27 考研英语大作文·整篇连排模板（数据来源：用户提供的 docx）
   每篇三段连排，空位用 ①②③ 标记；blanks 里是对应的汉语提示与英文示例。 */

window.App = window.App || {};

(function (App) {
  'use strict';

  const CIRCLE = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳㉑㉒㉓㉔㉕㉖㉗㉘㉙㉚㉛㉜㉝㉞㉟';

  const TEMPLATES = [
  {
    "id": "tpl-01",
    "no": "01",
    "kind": "图表作文",
    "title": "动态图（单方向 / 多方向）",
    "feature": "有年份的折线、柱状变化",
    "example": "居民健康素养、快递业务量",
    "use": "看到有年份的折线或柱状变化，先用这一篇。趋势向下时，同步替换 upward → downward、rose → declined。",
    "paragraphs": [
      "The line chart above traces the evolution of ① between ② and ③, a period that witnessed a steady upward trajectory. To be specific, the figure rose gradually from ④ to ⑤ before climbing markedly to ⑥. It is apparent from the statistics that growing attention has been paid to ①, which reflects ⑦.",
      "Several factors, in my view, converge to explain why this trend matters. To begin with, the majority of ⑧ believe that this trend will provide them with a broader platform to ⑨, which may put them in a beneficial position in the future. For instance, ⑩, ⑪, ⑫, which ⑬. Consequently, not only does this trend improve ⑭, but it also enables ⑧ to ⑮. Most importantly, were we to ignore ①, we would deprive future generations of ⑯.",
      "All in all, we should bear in mind that this trend is of great importance to ⑰. For one thing, it is imperative for the authorities to ⑱. For another, ⑲ ought to ⑳. Only through the joint efforts of all people can we ㉑."
    ],
    "blanks": [
      {
        "no": 1,
        "label": "①",
        "hint": "图表的核心对象：抽象指标写“水平 / 比率 / 数量”，实体写名词短语。第一段出现两次，必须始终用同一个词。",
        "sample": "residents' health literacy level"
      },
      {
        "no": 2,
        "label": "②",
        "hint": "图中最早的年份，只写数字。",
        "sample": "2012"
      },
      {
        "no": 3,
        "label": "③",
        "hint": "图中最后的年份，只写数字。",
        "sample": "2021"
      },
      {
        "no": 4,
        "label": "④",
        "hint": "起始数值，必须带单位，并与⑥同一单位。",
        "sample": "8.8%"
      },
      {
        "no": 5,
        "label": "⑤",
        "hint": "中间拐点数值；图中没有拐点，就把 from ④ to ⑤ before 整段删掉。",
        "sample": "11.58%"
      },
      {
        "no": 6,
        "label": "⑥",
        "hint": "结束数值，带单位。",
        "sample": "25.40%"
      },
      {
        "no": 7,
        "label": "⑦",
        "hint": "关注度上升所反映的社会现实，写成名词短语，作 reflects 的宾语。",
        "sample": "a widespread concern about health"
      },
      {
        "no": 8,
        "label": "⑧",
        "hint": "大多数人句的主语人群，用复数。第四句 not only 会复用它，必须同一个词。",
        "sample": "residents"
      },
      {
        "no": 9,
        "label": "⑨",
        "hint": "provide sb. with a platform to 后面接动词短语。",
        "sample": "lead a healthier life"
      },
      {
        "no": 10,
        "label": "⑩",
        "hint": "举例句的主体，人或者群体。",
        "sample": "a neighbor of mine"
      },
      {
        "no": 11,
        "label": "⑪",
        "hint": "对主体的补充说明，名词短语或同位语。",
        "sample": "a retired teacher in his sixties"
      },
      {
        "no": 12,
        "label": "⑫",
        "hint": "主体做的事：谓语＋宾语，与 C 单复数一致。",
        "sample": "checks his blood pressure every week"
      },
      {
        "no": 13,
        "label": "⑬",
        "hint": "which 从句的谓语部分，说明行为带来的好处，时态与 E 一致。",
        "sample": "has helped him keep his condition under control"
      },
      {
        "no": 14,
        "label": "⑭",
        "hint": "not only does 后面 improve 的对象，名词短语。图表篇的主语是 this trend，图画篇是主题词。",
        "sample": "their overall health"
      },
      {
        "no": 15,
        "label": "⑮",
        "hint": "but it also enables 人群 to 后面的动词短语。主题词是复数时，it also enables 改 they also enable。",
        "sample": "make informed choices about diet and exercise"
      },
      {
        "no": 16,
        "label": "⑯",
        "hint": "忽视主题词会失去的东西，名词短语，与 deprive ... of 搭配。",
        "sample": "a healthier and longer life"
      },
      {
        "no": 17,
        "label": "⑰",
        "hint": "is of great importance to 后面的对象，名词短语。",
        "sample": "people's quality of life"
      },
      {
        "no": 18,
        "label": "⑱",
        "hint": "it is imperative for the authorities to 后面接动词原形。",
        "sample": "invest more in community health education"
      },
      {
        "no": 19,
        "label": "⑲",
        "hint": "第二个措施主体，用复数。",
        "sample": "medical institutions and the media"
      },
      {
        "no": 20,
        "label": "⑳",
        "hint": "ought to 后面接动词原形。",
        "sample": "spread reliable health knowledge"
      },
      {
        "no": 21,
        "label": "㉑",
        "hint": "Only through ... can we 后面接动词短语。",
        "sample": "build a healthier and more harmonious society"
      }
    ],
    "extra": ""
  },
  {
    "id": "tpl-02",
    "no": "02",
    "kind": "图表作文",
    "title": "静态图（同一年份的占比、排序）",
    "feature": "同一年份的占比、排序",
    "example": "儿童户外活动、劳动课收获",
    "use": "看到饼图、一年之内的柱状对比，用这一篇。全篇不出现 from...to...，只写占比与排序。",
    "paragraphs": [
      "The bar chart above delineates the distribution of ① in ②, with ③ occupying the largest share. To be specific, the proportions of ③, ④, ⑤ and ⑥ stand at ⑦, ⑧, ⑨ and ⑩ respectively. It is apparent from the statistics that growing attention has been paid to ①, which reflects ⑪.",
      "Several factors, in my view, converge to explain why this trend matters. To begin with, the majority of ⑫ believe that this trend will provide them with a broader platform to ⑬, which may put them in a beneficial position in the future. For instance, ⑭, ⑮, ⑯, which ⑰. Consequently, not only does this trend improve ⑱, but it also enables ⑫ to ⑲. Most importantly, were we to ignore ①, we would deprive future generations of ⑳.",
      "All in all, we should bear in mind that this trend is of great importance to ㉑. For one thing, it is imperative for the authorities to ㉒. For another, ㉓ ought to ㉔. Only through the joint efforts of all people can we ㉕."
    ],
    "blanks": [
      {
        "no": 1,
        "label": "①",
        "hint": "调查或统计的主题，名词短语。",
        "sample": "respondents' views on children's outdoor activities"
      },
      {
        "no": 2,
        "label": "②",
        "hint": "年份；图中没有年份就写 in the survey。",
        "sample": "2026"
      },
      {
        "no": 3,
        "label": "③",
        "hint": "占比最高的那一项，动名词短语。它在首段出现两次，两处必须完全同形。",
        "sample": "satisfying curiosity"
      },
      {
        "no": 4,
        "label": "④",
        "hint": "第二项，与③同一语法形式。",
        "sample": "developing observational skills"
      },
      {
        "no": 5,
        "label": "⑤",
        "hint": "第三项。",
        "sample": "strengthening physical fitness"
      },
      {
        "no": 6,
        "label": "⑥",
        "hint": "第四项。项目多于四项时只留前三项，第四项改写成 and other items。",
        "sample": "enhancing parent-child interaction"
      },
      {
        "no": 7,
        "label": "⑦",
        "hint": "③对应的百分比。",
        "sample": "54.6%"
      },
      {
        "no": 8,
        "label": "⑧",
        "hint": "④对应的百分比。",
        "sample": "54.5%"
      },
      {
        "no": 9,
        "label": "⑨",
        "hint": "⑤对应的百分比。",
        "sample": "37.2%"
      },
      {
        "no": 10,
        "label": "⑩",
        "hint": "⑥对应的百分比。",
        "sample": "33.2%"
      },
      {
        "no": 11,
        "label": "⑪",
        "hint": "关注度上升所反映的社会现实，写成名词短语（谁的什么变化）。",
        "sample": "parents' greater emphasis on children's all-round development"
      },
      {
        "no": 12,
        "label": "⑫",
        "hint": "大多数人句的主语人群，用复数。第四句 not only 会复用它，必须同一个词。",
        "sample": "parents"
      },
      {
        "no": 13,
        "label": "⑬",
        "hint": "provide sb. with a platform to 后面接动词短语。",
        "sample": "give their children more outdoor time"
      },
      {
        "no": 14,
        "label": "⑭",
        "hint": "举例句的主体，人或者群体。",
        "sample": "a mother in her thirties"
      },
      {
        "no": 15,
        "label": "⑮",
        "hint": "对主体的补充说明，名词短语或同位语。",
        "sample": "a primary school teacher"
      },
      {
        "no": 16,
        "label": "⑯",
        "hint": "主体做的事：谓语＋宾语，与 C 单复数一致。",
        "sample": "takes her son to the park every weekend"
      },
      {
        "no": 17,
        "label": "⑰",
        "hint": "which 从句的谓语部分，说明行为带来的好处，时态与 E 一致。",
        "sample": "has made him more outgoing and confident"
      },
      {
        "no": 18,
        "label": "⑱",
        "hint": "not only does 后面 improve 的对象，名词短语。图表篇的主语是 this trend，图画篇是主题词。",
        "sample": "children's physical fitness"
      },
      {
        "no": 19,
        "label": "⑲",
        "hint": "but it also enables 人群 to 后面的动词短语。主题词是复数时，it also enables 改 they also enable。",
        "sample": "develop a lifelong habit of exercise"
      },
      {
        "no": 20,
        "label": "⑳",
        "hint": "忽视主题词会失去的东西，名词短语，与 deprive ... of 搭配。",
        "sample": "the chance to grow up close to nature"
      },
      {
        "no": 21,
        "label": "㉑",
        "hint": "is of great importance to 后面的对象，名词短语。",
        "sample": "children's all-round development"
      },
      {
        "no": 22,
        "label": "㉒",
        "hint": "it is imperative for the authorities to 后面接动词原形。",
        "sample": "build more safe and accessible playgrounds"
      },
      {
        "no": 23,
        "label": "㉓",
        "hint": "第二个措施主体，用复数。",
        "sample": "schools and communities"
      },
      {
        "no": 24,
        "label": "㉔",
        "hint": "ought to 后面接动词原形。",
        "sample": "organize more outdoor activities"
      },
      {
        "no": 25,
        "label": "㉕",
        "hint": "Only through ... can we 后面接动词短语。",
        "sample": "raise a healthier and happier generation"
      }
    ],
    "extra": ""
  },
  {
    "id": "tpl-03",
    "no": "03",
    "kind": "图表作文",
    "title": "双图表（左图＋右图）",
    "feature": "左右两幅图并列",
    "example": "养老机器人态度＋担忧",
    "use": "左右两幅图，无论静静、动静还是动动，都用这一篇；只换两幅图各自的主题词与数据。",
    "paragraphs": [
      "The chart on the left portrays ①, while the chart on the right delineates ②. To be specific, the proportions of ③, ④ and ⑤ stand at ⑥, ⑦ and ⑧ respectively. Notably, ⑨ tops the list of concerns at ⑩. It is apparent from the charts that growing attention has been paid to ①, which reflects ⑪.",
      "Several factors, in my view, converge to explain why this trend matters. To begin with, the majority of ⑫ believe that this trend will provide them with a broader platform to ⑬, which may put them in a beneficial position in the future. For instance, ⑭, ⑮, ⑯, which ⑰. Consequently, not only does this trend improve ⑱, but it also enables ⑫ to ⑲. Most importantly, were we to ignore ①, we would deprive future generations of ⑳.",
      "All in all, we should bear in mind that this trend is of great importance to ㉑. For one thing, it is imperative for the authorities to ㉒. For another, ㉓ ought to ㉔. Only through the joint efforts of all people can we ㉕."
    ],
    "blanks": [
      {
        "no": 1,
        "label": "①",
        "hint": "左图主题，名词短语。第一段末句会再出现一次，必须同形。",
        "sample": "consumers' attitudes towards elderly-care robots"
      },
      {
        "no": 2,
        "label": "②",
        "hint": "右图主题，名词短语，与①结构平行。",
        "sample": "their principal concerns about such devices"
      },
      {
        "no": 3,
        "label": "③",
        "hint": "左图第一项。",
        "sample": "full acceptance"
      },
      {
        "no": 4,
        "label": "④",
        "hint": "左图第二项。",
        "sample": "partial acceptance"
      },
      {
        "no": 5,
        "label": "⑤",
        "hint": "左图第三项。",
        "sample": "rejection"
      },
      {
        "no": 6,
        "label": "⑥",
        "hint": "③对应百分比。",
        "sample": "39.3%"
      },
      {
        "no": 7,
        "label": "⑦",
        "hint": "④对应百分比。",
        "sample": "32.8%"
      },
      {
        "no": 8,
        "label": "⑧",
        "hint": "⑤对应百分比。",
        "sample": "27.9%"
      },
      {
        "no": 9,
        "label": "⑨",
        "hint": "右图占比最高的那一项。",
        "sample": "safety"
      },
      {
        "no": 10,
        "label": "⑩",
        "hint": "⑨对应百分比。",
        "sample": "46.3%"
      },
      {
        "no": 11,
        "label": "⑪",
        "hint": "两图共同反映的社会现实，写成名词短语，一句话覆盖左右两图。",
        "sample": "the public's mixed feelings about such devices"
      },
      {
        "no": 12,
        "label": "⑫",
        "hint": "大多数人句的主语人群，用复数。第四句 not only 会复用它，必须同一个词。",
        "sample": "young people"
      },
      {
        "no": 13,
        "label": "⑬",
        "hint": "provide sb. with a platform to 后面接动词短语。",
        "sample": "care for their elderly parents"
      },
      {
        "no": 14,
        "label": "⑭",
        "hint": "举例句的主体，人或者群体。",
        "sample": "a colleague of mine"
      },
      {
        "no": 15,
        "label": "⑮",
        "hint": "对主体的补充说明，名词短语或同位语。",
        "sample": "an engineer working in another city"
      },
      {
        "no": 16,
        "label": "⑯",
        "hint": "主体做的事：谓语＋宾语，与 C 单复数一致。",
        "sample": "uses a monitoring device to watch over his mother"
      },
      {
        "no": 17,
        "label": "⑰",
        "hint": "which 从句的谓语部分，说明行为带来的好处，时态与 E 一致。",
        "sample": "has eased his constant worry"
      },
      {
        "no": 18,
        "label": "⑱",
        "hint": "not only does 后面 improve 的对象，名词短语。图表篇的主语是 this trend，图画篇是主题词。",
        "sample": "the efficiency of elderly care"
      },
      {
        "no": 19,
        "label": "⑲",
        "hint": "but it also enables 人群 to 后面的动词短语。主题词是复数时，it also enables 改 they also enable。",
        "sample": "balance work and family responsibilities"
      },
      {
        "no": 20,
        "label": "⑳",
        "hint": "忽视主题词会失去的东西，名词短语，与 deprive ... of 搭配。",
        "sample": "the warmth of face-to-face company"
      },
      {
        "no": 21,
        "label": "㉑",
        "hint": "is of great importance to 后面的对象，名词短语。",
        "sample": "the well-being of the elderly"
      },
      {
        "no": 22,
        "label": "㉒",
        "hint": "it is imperative for the authorities to 后面接动词原形。",
        "sample": "set clear safety standards for such devices"
      },
      {
        "no": 23,
        "label": "㉓",
        "hint": "第二个措施主体，用复数。",
        "sample": "technology companies and communities"
      },
      {
        "no": 24,
        "label": "㉔",
        "hint": "ought to 后面接动词原形。",
        "sample": "combine smart devices with human care"
      },
      {
        "no": 25,
        "label": "㉕",
        "hint": "Only through ... can we 后面接动词短语。",
        "sample": "offer the elderly a safer and more dignified life"
      }
    ],
    "extra": ""
  },
  {
    "id": "tpl-04",
    "no": "04",
    "kind": "图画作文",
    "title": "单图（非对话型）",
    "feature": "有画面无对话",
    "example": "龙舟、公园锻炼",
    "use": "画面里没有对话，只有环境、人物、动作与表情时，用这一篇；对话型见下一篇。",
    "paragraphs": [
      "As is symbolically depicted in the cartoon above, ① ② ③, ④, with ⑤. Simple as the drawing is, it conveys a truth that the utmost importance ought to be attached to ⑥ by ⑦.",
      "Several factors, in my view, converge to explain why ⑥ matters. To begin with, the majority of ⑧ believe that ⑥ will provide them with a broader platform to ⑨, which may put them in a beneficial position in the future. For instance, ⑩, ⑪, ⑫, which ⑬. Consequently, not only does ⑥ improve ⑭, but it also enables ⑧ to ⑮. Most importantly, were we to ignore ⑥, we would deprive future generations of ⑯.",
      "All in all, we should bear in mind that ⑥ is of great importance to ⑰. For one thing, it is imperative for the authorities to ⑱. For another, ⑲ ought to ⑳. Only through the joint efforts of all people can we ㉑."
    ],
    "blanks": [
      {
        "no": 1,
        "label": "①",
        "hint": "环境状语，介词短语。环境看不清就写 in the middle of the picture。",
        "sample": "on a winding river"
      },
      {
        "no": 2,
        "label": "②",
        "hint": "倒装的谓语动词，与③的单复数一致。",
        "sample": "stand / stands / runs"
      },
      {
        "no": 3,
        "label": "③",
        "hint": "画面主体，名词短语。",
        "sample": "two girls"
      },
      {
        "no": 4,
        "label": "④",
        "hint": "现在分词短语，写主要动作。",
        "sample": "rowing a dragon boat in unison"
      },
      {
        "no": 5,
        "label": "⑤",
        "hint": "with 复合结构，写表情或心态；想不起来就把它和前面的逗号一起删掉。",
        "sample": "with determination gleaming in their eyes"
      },
      {
        "no": 6,
        "label": "⑥",
        "hint": "主题词，必须具体到事，不能只写 importance。",
        "sample": "traditional culture"
      },
      {
        "no": 7,
        "label": "⑦",
        "hint": "应当重视⑥的主体，与 by 搭配；用群体名词，避免与二段的⑧重复。",
        "sample": "the whole society"
      },
      {
        "no": 8,
        "label": "⑧",
        "hint": "大多数人句的主语人群，用复数。第四句 not only 会复用它，必须同一个词。",
        "sample": "young people"
      },
      {
        "no": 9,
        "label": "⑨",
        "hint": "provide sb. with a platform to 后面接动词短语。",
        "sample": "learn about their cultural heritage"
      },
      {
        "no": 10,
        "label": "⑩",
        "hint": "举例句的主体，人或者群体。",
        "sample": "a classmate of mine"
      },
      {
        "no": 11,
        "label": "⑪",
        "hint": "对主体的补充说明，名词短语或同位语。",
        "sample": "a sophomore majoring in history"
      },
      {
        "no": 12,
        "label": "⑫",
        "hint": "主体做的事：谓语＋宾语，与 C 单复数一致。",
        "sample": "visits museums every month"
      },
      {
        "no": 13,
        "label": "⑬",
        "hint": "which 从句的谓语部分，说明行为带来的好处，时态与 E 一致。",
        "sample": "has deepened her understanding of tradition"
      },
      {
        "no": 14,
        "label": "⑭",
        "hint": "not only does 后面 improve 的对象，名词短语。图表篇的主语是 this trend，图画篇是主题词。",
        "sample": "our sense of belonging"
      },
      {
        "no": 15,
        "label": "⑮",
        "hint": "but it also enables 人群 to 后面的动词短语。主题词是复数时，it also enables 改 they also enable。",
        "sample": "connect with their cultural roots"
      },
      {
        "no": 16,
        "label": "⑯",
        "hint": "忽视主题词会失去的东西，名词短语，与 deprive ... of 搭配。",
        "sample": "the very identity that distinguishes us"
      },
      {
        "no": 17,
        "label": "⑰",
        "hint": "is of great importance to 后面的对象，名词短语。",
        "sample": "a nation's cultural confidence"
      },
      {
        "no": 18,
        "label": "⑱",
        "hint": "it is imperative for the authorities to 后面接动词原形。",
        "sample": "allocate more resources to protecting intangible heritage"
      },
      {
        "no": 19,
        "label": "⑲",
        "hint": "第二个措施主体，用复数。",
        "sample": "schools and the media"
      },
      {
        "no": 20,
        "label": "⑳",
        "hint": "ought to 后面接动词原形。",
        "sample": "encourage the young to experience traditional customs firsthand"
      },
      {
        "no": 21,
        "label": "㉑",
        "hint": "Only through ... can we 后面接动词短语。",
        "sample": "keep our cultural heritage alive"
      }
    ],
    "extra": ""
  },
  {
    "id": "tpl-05",
    "no": "05",
    "kind": "图画作文",
    "title": "单图（对话型）",
    "feature": "人物在说话",
    "example": "校园讲座、读书",
    "use": "画面里有两个或多个人物在说话，用这一篇；不要直引原话，一律转述成 that 从句。",
    "paragraphs": [
      "As is symbolically depicted in the cartoon above, ① ② ③, ④. One remarks that ⑤; the other, however, contends that ⑥. Simple as the drawing is, it conveys a truth that the utmost importance ought to be attached to ⑦ by ⑧.",
      "Several factors, in my view, converge to explain why ⑦ matters. To begin with, the majority of ⑨ believe that ⑦ will provide them with a broader platform to ⑩, which may put them in a beneficial position in the future. For instance, ⑪, ⑫, ⑬, which ⑭. Consequently, not only does ⑦ improve ⑮, but it also enables ⑨ to ⑯. Most importantly, were we to ignore ⑦, we would deprive future generations of ⑰.",
      "All in all, we should bear in mind that ⑦ is of great importance to ⑱. For one thing, it is imperative for the authorities to ⑲. For another, ⑳ ought to ㉑. Only through the joint efforts of all people can we ㉒."
    ],
    "blanks": [
      {
        "no": 1,
        "label": "①",
        "hint": "环境状语，介词短语。",
        "sample": "in front of a notice board"
      },
      {
        "no": 2,
        "label": "②",
        "hint": "倒装谓语动词，与③单复数一致。",
        "sample": "stand / sits"
      },
      {
        "no": 3,
        "label": "③",
        "hint": "人物主体，用复数。",
        "sample": "two girls"
      },
      {
        "no": 4,
        "label": "④",
        "hint": "现在分词短语，写他们在谈论什么。",
        "sample": "talking about campus lectures"
      },
      {
        "no": 5,
        "label": "⑤",
        "hint": "第一个人的观点，转述成 that 从句。",
        "sample": "the lecture is irrelevant to her major and therefore a waste of time"
      },
      {
        "no": 6,
        "label": "⑥",
        "hint": "第二个人的观点，与⑤形成对照。",
        "sample": "such lectures are beneficial nonetheless"
      },
      {
        "no": 7,
        "label": "⑦",
        "hint": "讨论的主题词（多为抽象名词）。",
        "sample": "an open mind"
      },
      {
        "no": 8,
        "label": "⑧",
        "hint": "应当重视⑦的主体，与 by 搭配；用单数群体名词，避免与二段的⑨重复。",
        "sample": "every student"
      },
      {
        "no": 9,
        "label": "⑨",
        "hint": "大多数人句的主语人群，用复数。第四句 not only 会复用它，必须同一个词。",
        "sample": "undergraduates"
      },
      {
        "no": 10,
        "label": "⑩",
        "hint": "provide sb. with a platform to 后面接动词短语。",
        "sample": "embrace views different from their own"
      },
      {
        "no": 11,
        "label": "⑪",
        "hint": "举例句的主体，人或者群体。",
        "sample": "a close friend of mine"
      },
      {
        "no": 12,
        "label": "⑫",
        "hint": "对主体的补充说明，名词短语或同位语。",
        "sample": "an undergraduate majoring in engineering"
      },
      {
        "no": 13,
        "label": "⑬",
        "hint": "主体做的事：谓语＋宾语，与 C 单复数一致。",
        "sample": "attends lectures outside his major every week"
      },
      {
        "no": 14,
        "label": "⑭",
        "hint": "which 从句的谓语部分，说明行为带来的好处，时态与 E 一致。",
        "sample": "has broadened his horizons considerably"
      },
      {
        "no": 15,
        "label": "⑮",
        "hint": "not only does 后面 improve 的对象，名词短语。图表篇的主语是 this trend，图画篇是主题词。",
        "sample": "our ability to think critically"
      },
      {
        "no": 16,
        "label": "⑯",
        "hint": "but it also enables 人群 to 后面的动词短语。主题词是复数时，it also enables 改 they also enable。",
        "sample": "learn from people with different backgrounds"
      },
      {
        "no": 17,
        "label": "⑰",
        "hint": "忽视主题词会失去的东西，名词短语，与 deprive ... of 搭配。",
        "sample": "the chance to grow into tolerant and open-minded adults"
      },
      {
        "no": 18,
        "label": "⑱",
        "hint": "is of great importance to 后面的对象，名词短语。",
        "sample": "a well-rounded life"
      },
      {
        "no": 19,
        "label": "⑲",
        "hint": "it is imperative for the authorities to 后面接动词原形。",
        "sample": "provide more accessible public lectures"
      },
      {
        "no": 20,
        "label": "⑳",
        "hint": "第二个措施主体，用复数。",
        "sample": "schools and the media"
      },
      {
        "no": 21,
        "label": "㉑",
        "hint": "ought to 后面接动词原形。",
        "sample": "create a supportive atmosphere for free discussion"
      },
      {
        "no": 22,
        "label": "㉒",
        "hint": "Only through ... can we 后面接动词短语。",
        "sample": "build a more open and inclusive world"
      }
    ],
    "extra": ""
  },
  {
    "id": "tpl-06",
    "no": "06",
    "kind": "图画作文",
    "title": "双图对比（可套一图一表）",
    "feature": "左右两幅对比图",
    "example": "写作业 vs 躺沙发",
    "use": "左右两幅对比图用这一篇；若是一幅图画加一张图表，把首段换成下方的替换句即可，二、三段不动。",
    "paragraphs": [
      "The two cartoons, when placed side by side, present a thought-provoking contrast: ①, whereas ②. Simple as the drawings are, they convey a truth that the utmost importance ought to be attached to ③.",
      "Several factors, in my view, converge to explain why ③ matters. To begin with, the majority of ④ believe that ③ will provide them with a broader platform to ⑤, which may put them in a beneficial position in the future. For instance, ⑥, ⑦, ⑧, which ⑨. Consequently, not only does ③ improve ⑩, but it also enables ④ to ⑪. Most importantly, were we to ignore ③, we would deprive future generations of ⑫.",
      "All in all, we should bear in mind that ③ is of great importance to ⑬. For one thing, it is imperative for the authorities to ⑭. For another, ⑮ ought to ⑯. Only through the joint efforts of all people can we ⑰."
    ],
    "blanks": [
      {
        "no": 1,
        "label": "①",
        "hint": "左图：主体＋主要动作，写成一个完整分句。",
        "sample": "the girl in the left picture sits at her desk, fully absorbed in her homework"
      },
      {
        "no": 2,
        "label": "②",
        "hint": "右图：主体＋主要动作，与①结构平行。",
        "sample": "the boy in the right picture lies on the sofa, putting off his work"
      },
      {
        "no": 3,
        "label": "③",
        "hint": "两图共同的寓意，一个名词短语，作 attached to 的宾语。",
        "sample": "self-discipline"
      },
      {
        "no": 4,
        "label": "④",
        "hint": "大多数人句的主语人群，用复数。第四句 not only 会复用它，必须同一个词。",
        "sample": "undergraduates"
      },
      {
        "no": 5,
        "label": "⑤",
        "hint": "provide sb. with a platform to 后面接动词短语。",
        "sample": "manage their time wisely"
      },
      {
        "no": 6,
        "label": "⑥",
        "hint": "举例句的主体，人或者群体。",
        "sample": "a roommate of mine"
      },
      {
        "no": 7,
        "label": "⑦",
        "hint": "对主体的补充说明，名词短语或同位语。",
        "sample": "a junior majoring in computer science"
      },
      {
        "no": 8,
        "label": "⑧",
        "hint": "主体做的事：谓语＋宾语，与 C 单复数一致。",
        "sample": "finishes his assignments before dinner"
      },
      {
        "no": 9,
        "label": "⑨",
        "hint": "which 从句的谓语部分，说明行为带来的好处，时态与 E 一致。",
        "sample": "has freed up his evenings for reading"
      },
      {
        "no": 10,
        "label": "⑩",
        "hint": "not only does 后面 improve 的对象，名词短语。图表篇的主语是 this trend，图画篇是主题词。",
        "sample": "academic performance"
      },
      {
        "no": 11,
        "label": "⑪",
        "hint": "but it also enables 人群 to 后面的动词短语。主题词是复数时，it also enables 改 they also enable。",
        "sample": "resist the temptation of short videos"
      },
      {
        "no": 12,
        "label": "⑫",
        "hint": "忽视主题词会失去的东西，名词短语，与 deprive ... of 搭配。",
        "sample": "the ability to pursue long-term goals"
      },
      {
        "no": 13,
        "label": "⑬",
        "hint": "is of great importance to 后面的对象，名词短语。",
        "sample": "personal growth"
      },
      {
        "no": 14,
        "label": "⑭",
        "hint": "it is imperative for the authorities to 后面接动词原形。",
        "sample": "create a disciplined learning environment"
      },
      {
        "no": 15,
        "label": "⑮",
        "hint": "第二个措施主体，用复数。",
        "sample": "parents and teachers"
      },
      {
        "no": 16,
        "label": "⑯",
        "hint": "ought to 后面接动词原形。",
        "sample": "guide the young to set clear goals"
      },
      {
        "no": 17,
        "label": "⑰",
        "hint": "Only through ... can we 后面接动词短语。",
        "sample": "grow into self-disciplined and responsible adults"
      }
    ],
    "alt": {
      "title": "一图一表 · 替换首段",
      "text": "As is vividly depicted in the cartoon and clearly illustrated in the chart above, ①, and ②.",
      "notes": [
        "① 写图画里的人物与动作，例如：a young man is standing in front of a mirror, admiring his new suit.",
        "② 写图表的总体趋势或数值，例如：the sales of formal wear have risen by 30% over the past five years.",
        "第二、三段照用，不用改；替换段里的①②含义与上方双图模板不同，按这里的说明填。"
      ]
    }
  },
  {
    "id": "tpl-07",
    "no": "07",
    "kind": "文字作文",
    "title": "观点类材料（是否同意）",
    "feature": "英文材料＋是否同意",
    "example": "不确定性、坦诚与信任",
    "use": "题干给一段英文、要求评论作者观点时，用这一篇；先把原文改写，再表态，最后照搬通用二三段。",
    "paragraphs": [
      "Nowadays, ① has become a subject of widespread concern. The author maintains that ②. ③",
      "Several factors, in my view, converge to explain why ④ matters. To begin with, the majority of ⑤ believe that ④ will provide them with a broader platform to ⑥, which may put them in a beneficial position in the future. For instance, ⑦, ⑧, ⑨, which ⑩. Consequently, not only does ④ improve ⑪, but it also enables ⑤ to ⑫. Most importantly, were we to ignore ④, we would deprive future generations of ⑬.",
      "All in all, we should bear in mind that ④ is of great importance to ⑭. For one thing, it is imperative for the authorities to ⑮. For another, ⑯ ought to ⑰. Only through the joint efforts of all people can we ⑱."
    ],
    "blanks": [
      {
        "no": 1,
        "label": "①",
        "hint": "把原文描述的现象概括成名词短语，不要照抄整句。",
        "sample": "gaining trust in the workplace"
      },
      {
        "no": 2,
        "label": "②",
        "hint": "作者观点，写成一个 that 从句的内容（句中已有 that，这里不要再写 that），用一般现在时。",
        "sample": "people are perceived as less biased and more willing to tell the truth when uncertainty is communicated transparently"
      },
      {
        "no": 3,
        "label": "③",
        "hint": "表态句，三选一，不能省略。",
        "sample": "I find myself in full agreement with this viewpoint. / I strongly disagree with the author's opinion. / While I share the author's view to some extent, I would add that..."
      },
      {
        "no": 4,
        "label": "④",
        "hint": "讨论的核心概念，一个名词短语，全文复用。",
        "sample": "honesty about uncertainty"
      },
      {
        "no": 5,
        "label": "⑤",
        "hint": "大多数人句的主语人群，用复数。第四句 not only 会复用它，必须同一个词。",
        "sample": "employees"
      },
      {
        "no": 6,
        "label": "⑥",
        "hint": "provide sb. with a platform to 后面接动词短语。",
        "sample": "build trust with their colleagues"
      },
      {
        "no": 7,
        "label": "⑦",
        "hint": "举例句的主体，人或者群体。",
        "sample": "a friend of mine"
      },
      {
        "no": 8,
        "label": "⑧",
        "hint": "对主体的补充说明，名词短语或同位语。",
        "sample": "a project manager in a tech company"
      },
      {
        "no": 9,
        "label": "⑨",
        "hint": "主体做的事：谓语＋宾语，与 C 单复数一致。",
        "sample": "admits openly when he is unsure about a plan"
      },
      {
        "no": 10,
        "label": "⑩",
        "hint": "which 从句的谓语部分，说明行为带来的好处，时态与 E 一致。",
        "sample": "has won him more respect from his team"
      },
      {
        "no": 11,
        "label": "⑪",
        "hint": "not only does 后面 improve 的对象，名词短语。图表篇的主语是 this trend，图画篇是主题词。",
        "sample": "team efficiency"
      },
      {
        "no": 12,
        "label": "⑫",
        "hint": "but it also enables 人群 to 后面的动词短语。主题词是复数时，it also enables 改 they also enable。",
        "sample": "work together with less suspicion"
      },
      {
        "no": 13,
        "label": "⑬",
        "hint": "忽视主题词会失去的东西，名词短语，与 deprive ... of 搭配。",
        "sample": "the mutual trust that holds a team together"
      },
      {
        "no": 14,
        "label": "⑭",
        "hint": "is of great importance to 后面的对象，名词短语。",
        "sample": "a healthy working environment"
      },
      {
        "no": 15,
        "label": "⑮",
        "hint": "it is imperative for the authorities to 后面接动词原形。",
        "sample": "set up transparent communication channels"
      },
      {
        "no": 16,
        "label": "⑯",
        "hint": "第二个措施主体，用复数。",
        "sample": "managers and human resources departments"
      },
      {
        "no": 17,
        "label": "⑰",
        "hint": "ought to 后面接动词原形。",
        "sample": "reward honesty rather than concealment"
      },
      {
        "no": 18,
        "label": "⑱",
        "hint": "Only through ... can we 后面接动词短语。",
        "sample": "build a more open and trustworthy workplace"
      }
    ],
    "extra": ""
  }
];

  const STEPS = [
    '选篇：按题型定编号，只背这一篇，不要七篇混着记。',
    '填词：先定主题词（全篇复用同一个词），再填数据，最后填原因与措施。',
    '删句：字数超了先删带逗号的插入语，再删第二个措施；不要临场改写长句。',
    '检查：主谓一致、时态、单复数、拼写，重点看每个句子的谓语。'
  ];

  function get(id) {
    return TEMPLATES.filter(function (t) { return t.id === id; })[0] || null;
  }

  /* 把段落拆成纯文本与空位交错的结构，便于渲染输入框 */
  function splitParagraph(text) {
    const out = [];
    let buf = '';
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const n = CIRCLE.indexOf(ch);
      if (n >= 0) {
        if (buf) out.push({ type: 'text', text: buf });
        out.push({ type: 'blank', no: n + 1, label: ch });
        buf = '';
      } else {
        buf += ch;
      }
    }
    if (buf) out.push({ type: 'text', text: buf });
    return out;
  }

  /* 逐句中文翻译，与 paragraphs 的句子一一对应（按 .!? + 空格大写 / 句末切分） */
  const ZH = {
  "tpl-01": [
    [
      "上图折线图呈现了①在②到③期间的演变，这一时期呈现出稳步上升的态势。",
      "具体而言，该数值从④逐步升至⑤，随后又显著攀升至⑥。",
      "从统计数据可以明显看出，人们越来越关注①，这反映了⑦。"
    ],
    [
      "在我看来，多种因素共同解释了这一趋势为何重要。",
      "首先，大多数⑧认为，这一趋势会为他们提供更广阔的平台去⑨，这可能使他们在未来处于有利地位。",
      "例如，⑩，⑪，⑫，这⑬。",
      "因此，这一趋势不仅改善⑭，还使⑧能够⑮。",
      "最重要的是，如果我们忽视①，就会剥夺子孙后代的⑯。"
    ],
    [
      "总而言之，我们应牢记：这一趋势对⑰极为重要。",
      "一方面，当务之急是有关部门⑱。",
      "另一方面，⑲应当⑳。",
      "只有通过所有人的共同努力，我们才能㉑。"
    ]
  ],
  "tpl-02": [
    [
      "上图柱状图勾勒了②年①的分布，其中③占比最大。",
      "具体而言，③、④、⑤和⑥的比例分别为⑦、⑧、⑨和⑩。",
      "从统计数据可以明显看出，人们越来越关注①，这反映了⑪。"
    ],
    [
      "在我看来，多种因素共同解释了这一趋势为何重要。",
      "首先，大多数⑫认为，这一趋势会为他们提供更广阔的平台去⑬，这可能使他们在未来处于有利地位。",
      "例如，⑭，⑮，⑯，这⑰。",
      "因此，这一趋势不仅改善⑱，还使⑫能够⑲。",
      "最重要的是，如果我们忽视①，就会剥夺子孙后代的⑳。"
    ],
    [
      "总而言之，我们应牢记：这一趋势对㉑极为重要。",
      "一方面，当务之急是有关部门㉒。",
      "另一方面，㉓应当㉔。",
      "只有通过所有人的共同努力，我们才能㉕。"
    ]
  ],
  "tpl-03": [
    [
      "左图描绘了①，而右图勾勒了②。",
      "具体而言，③、④和⑤的比例分别为⑥、⑦和⑧。",
      "值得注意的是，⑨以⑩位居关注度榜首。",
      "从图表可以明显看出，人们越来越关注①，这反映了⑪。"
    ],
    [
      "在我看来，多种因素共同解释了这一趋势为何重要。",
      "首先，大多数⑫认为，这一趋势会为他们提供更广阔的平台去⑬，这可能使他们在未来处于有利地位。",
      "例如，⑭，⑮，⑯，这⑰。",
      "因此，这一趋势不仅改善⑱，还使⑫能够⑲。",
      "最重要的是，如果我们忽视①，就会剥夺子孙后代的⑳。"
    ],
    [
      "总而言之，我们应牢记：这一趋势对㉑极为重要。",
      "一方面，当务之急是有关部门㉒。",
      "另一方面，㉓应当㉔。",
      "只有通过所有人的共同努力，我们才能㉕。"
    ]
  ],
  "tpl-04": [
    [
      "如上图漫画象征性描绘的那样，① ② ③，④，并伴有⑤。",
      "尽管画面简单，它传达了一个道理：⑥应当受到⑦的高度重视。"
    ],
    [
      "在我看来，多种因素共同解释了⑥为何重要。",
      "首先，大多数⑧认为，⑥会为他们提供更广阔的平台去⑨，这可能使他们在未来处于有利地位。",
      "例如，⑩，⑪，⑫，这⑬。",
      "因此，⑥不仅改善⑭，还使⑧能够⑮。",
      "最重要的是，如果我们忽视⑥，就会剥夺子孙后代的⑯。"
    ],
    [
      "总而言之，我们应牢记：⑥对⑰极为重要。",
      "一方面，当务之急是有关部门⑱。",
      "另一方面，⑲应当⑳。",
      "只有通过所有人的共同努力，我们才能㉑。"
    ]
  ],
  "tpl-05": [
    [
      "如上图漫画象征性描绘的那样，① ② ③，④。",
      "一个人说⑤；然而另一个人主张⑥。",
      "尽管画面简单，它传达了一个道理：⑦应当受到⑧的高度重视。"
    ],
    [
      "在我看来，多种因素共同解释了⑦为何重要。",
      "首先，大多数⑨认为，⑦会为他们提供更广阔的平台去⑩，这可能使他们在未来处于有利地位。",
      "例如，⑪，⑫，⑬，这⑭。",
      "因此，⑦不仅改善⑮，还使⑨能够⑯。",
      "最重要的是，如果我们忽视⑦，就会剥夺子孙后代的⑰。"
    ],
    [
      "总而言之，我们应牢记：⑦对⑱极为重要。",
      "一方面，当务之急是有关部门⑲。",
      "另一方面，⑳应当㉑。",
      "只有通过所有人的共同努力，我们才能㉒。"
    ]
  ],
  "tpl-06": [
    [
      "两幅漫画并置时呈现出引人深思的对比：①，而②。",
      "尽管画面简单，它们传达了一个道理：③应当受到高度重视。"
    ],
    [
      "在我看来，多种因素共同解释了③为何重要。",
      "首先，大多数④认为，③会为他们提供更广阔的平台去⑤，这可能使他们在未来处于有利地位。",
      "例如，⑥，⑦，⑧，这⑨。",
      "因此，③不仅改善⑩，还使④能够⑪。",
      "最重要的是，如果我们忽视③，就会剥夺子孙后代的⑫。"
    ],
    [
      "总而言之，我们应牢记：③对⑬极为重要。",
      "一方面，当务之急是有关部门⑭。",
      "另一方面，⑮应当⑯。",
      "只有通过所有人的共同努力，我们才能⑰。"
    ]
  ],
  "tpl-07": [
    [
      "如今，①已成为广受关注的话题。",
      "作者认为②。",
      "③（表态句：按你选的立场，写完全同意、强烈反对或部分同意。）"
    ],
    [
      "在我看来，多种因素共同解释了④为何重要。",
      "首先，大多数⑤认为，④会为他们提供更广阔的平台去⑥，这可能使他们在未来处于有利地位。",
      "例如，⑦，⑧，⑨，这⑩。",
      "因此，④不仅改善⑪，还使⑤能够⑫。",
      "最重要的是，如果我们忽视④，就会剥夺子孙后代的⑬。"
    ],
    [
      "总而言之，我们应牢记：④对⑭极为重要。",
      "一方面，当务之急是有关部门⑮。",
      "另一方面，⑯应当⑰。",
      "只有通过所有人的共同努力，我们才能⑱。"
    ]
  ]
};

  App.templates = {
    list: TEMPLATES,
    steps: STEPS,
    circles: CIRCLE,
    zh: ZH,
    get: get,
    splitParagraph: splitParagraph
  };
})(window.App);

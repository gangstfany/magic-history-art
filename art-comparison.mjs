import { formatGeneratedLesson } from './art-comparison-data.mjs';
import priorityLessons from './art-comparison-lessons.mjs';

const comparisonFocus = {
 '103:104': {
   question:'同样借用古罗马传统，David 和 Houdon 如何表现不同的公民美德？',
   common:'两件新古典主义作品都借罗马题材或符号表现个人对共同体的责任。',
   takeaway:'David 用宣誓场景表现为城邦承担牺牲，Houdon 用肖像表现军功与自我节制可以并存。',
   cues:['先追踪兄弟伸出的手臂，再看三把剑与右侧家属的姿态。','先看军服与佩剑，再找手杖、手臂下的束棒和身后的犁。']
 },
 '128:129': {question:'同样是拥抱，亲密感如何被塑造？',common:'两件作品都用相拥的身体表现亲密关系。',a:['装饰性的包裹','金箔、矩形与圆形纹样，把两具身体包成一个轮廓。'],b:['体块上的合一','方形石块、互锁手臂与共享五官，把两个人压缩成整体。'],takeaway:'共同主题不变，材料与形式改变表达。',cues:['看金色表面：图案如何包裹身体','看石块轮廓：两个人如何合成一体']},
 '107:115': {question:'同样是斜卧裸体，观看关系有何不同？',common:'两件作品都重写了西方斜卧女性裸体的传统。',a:['理想化与异域想象','光滑轮廓、拉长的脊背、后宫物件，构成被想象的场景。'],b:['现代身份与直视','平坦笔触、正面直视、女仆献花，让观看联系具体的社会关系。'],takeaway:'从身体画法，读到观者与人物的关系。',cues:['看背部：比例为何被拉长','看目光：人物如何直视观者']},
 '135:139': {question:'同样是现代住宅，建筑如何回应场地？',common:'两者都是现代周末住宅，也都使用混凝土、玻璃与行进路线。',a:['工业化的建筑原则','架空柱、白色几何体与连续坡道，把现代生活组织成清晰系统。'],b:['与场地整合','悬挑板、当地石墙与溪谷岩石，把空间伸入特定地形。'],takeaway:'比较的是设计策略，而非“技术或自然”二选一。',cues:['看架空柱：建筑如何离开地面','看悬挑与石墙：建筑如何进入溪谷']},
 '1:2': {question:'同样画动物，观看方式有什么不同？',common:'两者都用动物轮廓组织史前图像，具体用途仍不能完全确定。',a:['可携带的图像','小型石片上的动物轮廓，让图像可以随物件移动。'],b:['固定的观看场所','大尺度洞壁、重叠兽群与不规则岩面，共同组织现场观看。'],takeaway:'先比较可见证据，不把仪式猜测当成事实。',cues:['看载体：一块可移动的小石片','看尺度：兽群如何沿洞壁展开']}
};

const comparisonTeaching = {
  '103:104': {
    details: [
      [
        '姿态与构图',
        '三兄弟挺直身体并伸臂，动作与视线朝父亲举起的三把剑汇聚。右侧家属的低垂姿态打破了誓师者的整齐直线。',
        'Houdon 以真人比例雕出稳定的站姿。一手持手杖，另一侧手臂靠着束棒，佩剑已经解下，挂在束棒上。',
        'David 让集体动作把效忠变成一个戏剧性瞬间，家属也让观者看到牺牲的代价。Houdon 则通过平静的站姿表现有军功的领袖如何节制权力。'
      ],
      [
        '古典元素与物件',
        '三道拱门把宣誓的兄弟、举剑的父亲和悲伤的家属分成三个视觉组。场景发生在古罗马传说中。',
        '华盛顿身穿当代军服，罗马束棒上的十三根杆指向美国十三州的联合。犁和手杖提示他的平民与农场主身份。',
        'David 把整个故事放在古代，用传说提供行为榜样。Houdon 把罗马权威的符号放在当代人物身旁，为新共和国塑造领袖形象。'
      ],
      [
        '赞助与公共用途',
        '这幅大型历史画由 Louis XVI 委托，并在法国大革命前的巴黎 Salon 展出。古罗马故事可供当时的公众讨论忠诚、义务与家庭代价。',
        'Virginia General Assembly 委托 Houdon 制作大理石肖像。它置于 Virginia State Capitol，以公共纪念的形式塑造华盛顿的公民形象。',
        '两件作品都把公民美德呈现给公众。法国的王室委托借历史故事表达公共义务，美国的州议会委托纪念一位真实的共和国领袖。'
      ]
    ],
    prompt: 'Compare how Jacques-Louis David’s The Oath of the Horatii and Jean-Antoine Houdon’s George Washington use classical references to express civic virtue. Explain one significant similarity and one significant difference, using specific visual and contextual evidence from both works.',
    answer: [
      'Jacques-Louis David’s The Oath of the Horatii and Jean-Antoine Houdon’s George Washington both draw on ancient Rome to connect individual conduct with public duty. David dramatizes a collective pledge that may cost the brothers their lives, while Houdon presents military leadership as compatible with the restraint expected of a citizen.',
      'In David’s painting, the brothers extend their arms toward the three swords held by their father. Their rigid poses converge on the weapons, while the grieving family on the right makes the cost of the pledge visible. Commissioned by Louis XVI and exhibited in Paris before the French Revolution, the painting gives a contemporary audience a Roman story through which to consider the demands of public duty.',
      'Houdon depicts Washington in contemporary military dress beside a Roman fasces of thirteen rods, linking his authority to the union of the thirteen states. The walking cane and plow evoke civilian life and balance the sword, which he has taken off and hung from the fasces. Commissioned by Virginia’s legislature for the State Capitol, the portrait gives the early republic an image of a leader whose service includes both exercising military authority and relinquishing it.'
    ],
    outline: '先写共同点：两件作品都用罗马传统表达公共责任。David 段用伸臂、三剑与家属说明宣誓和牺牲，再联系王室委托。Houdon 段用束棒、佩剑与犁说明军功和节制，再联系州议会委托。每段都要说明证据怎样支持论点。'
  },
  "128:129": {
    "details": [
      [
        "材料与技法",
        "Klimt以油彩和金箔叠出闪亮表面，纹样吸引视线在画面上移动。",
        "Brancusi直接雕刻石材，保留近方形体量；切线和浅刻使人物从石块中显现。",
        "前者突出表面装饰，后者让材料的实体性参与表达。"
      ],
      [
        "身体如何结合",
        "男性的矩形纹样与女性的圆形纹样仍有区别，但金色衣袍把两人包入连续轮廓。",
        "两人的手臂、嘴和眼部彼此衔接，身体边界被压缩进同一块石体。",
        "Klimt通过包裹建立联系；Brancusi通过共用形状和紧密接合建立联系。"
      ],
      [
        "空间与观看",
        "金色背景削弱纵深，恋人像被悬置在装饰平面上；观者主要从正面阅读图像。",
        "立体石雕占据真实空间，侧面、轮廓和体块都影响身体关系的辨认。",
        "“亲密”不只是题材，也由平面图案或三维体量组织出来。"
      ]
    ],
    "prompt": "Compare how materials and formal choices shape the depiction of intimacy in Gustav Klimt’s The Kiss and Constantin Brancusi’s The Kiss. Support your comparison with specific visual evidence from both works.",
    "answer": [
      "Both Gustav Klimt’s The Kiss and Constantin Brancusi’s The Kiss depict intimacy through an embracing couple. However, Klimt develops the theme through decorative surfaces, whereas Brancusi emphasizes the physical unity of a carved block.",
      "In Klimt’s painting, gold leaf and dense patterns draw attention to the surface rather than a fully illusionistic setting. Rectangular motifs associated with the man contrast with rounded motifs associated with the woman, preserving differences between the figures. Nevertheless, the continuous golden covering encloses them within a shared contour. Intimacy is therefore expressed through both visual distinction and decorative enclosure.",
      "Brancusi instead retains the compact, approximately rectangular form of the stone. Interlocking arms and closely joined facial features compress the two bodies into an integrated mass. Unlike Klimt’s frontal, patterned image, the sculpture occupies actual space, making its contours and volume central to the encounter. The common theme thus depends on different formal strategies: a shared ornamental envelope in Klimt and a tightly joined sculptural body in Brancusi."
    ],
    "outline": "共同论点 → Klimt的金箔、纹样与包裹轮廓 → Brancusi的石块、接合身体与真实体量 → 回扣不同形式如何表达亲密。"
  },
  "107:115": {
    "details": [
      [
        "身体的处理",
        "Ingres以光滑明暗塑造肌肤，并拉长背部，使身体服从理想化曲线。",
        "Manet用较平坦的光色和较明确的轮廓，减少学院式柔和塑形。",
        "不要只写“写实或不写实”：两者都经过选择，但服务的观看方式不同。"
      ],
      [
        "目光与姿态",
        "女子背向观者而转头回看，身体被铺陈为带异域意味的视觉对象。",
        "Olympia正面直视观者，手部姿态及身体的正面呈现使观看关系更直接。",
        "两人都有回视；差别在回视与身体安排如何共同影响观看距离。"
      ],
      [
        "物件与社会语境",
        "烟斗、扇子和织物共同搭建想象的后宫，并非对真实“东方生活”的中性记录。",
        "女仆递来的花束及当代室内细节，使画面联系巴黎性交易与阶级、种族关系。",
        "从背景物件读出理想化异域想象与现代社会身份的区别。"
      ]
    ],
    "prompt": "Compare how Ingres’s La Grande Odalisque and Manet’s Olympia construct the relationship between the reclining nude and the viewer. Use formal and contextual evidence.",
    "answer": [
      "Ingres’s La Grande Odalisque and Manet’s Olympia both depict a reclining female nude, but they construct different relationships between the figure and the viewer. Ingres organizes an idealized, imagined setting, while Manet makes the encounter confrontational and socially specific.",
      "In La Grande Odalisque, smooth modeling and an elongated back emphasize a continuous, elegant contour. The figure turns her head toward the viewer, while luxurious textiles and objects associated with a harem frame the body within an Orientalist fantasy. These details should not be mistaken for a neutral record of an actual interior.",
      "In Olympia, flatter modeling and firmer contours challenge the softened bodily ideal familiar from academic painting. Olympia’s direct gaze and frontal presentation also make the viewer’s presence difficult to ignore. The maid’s bouquet and the contemporary setting connect the encounter to modern Parisian prostitution and unequal social relationships. Both women return the viewer’s gaze; the difference lies in how gaze, bodily treatment and setting work together. Manet uses the reclining-nude tradition to expose contemporary social relations rather than simply repeat an idealized fantasy."
    ],
    "outline": "先点共同姿态 → 比身体处理 → 比目光与物件 → 说明形式如何连接不同社会语境。"
  },
  "135:139": {
    "details": [
      [
        "建筑与地面的关系",
        "Villa Savoye用架空柱抬起白色主体，强调建筑几何与下方地面的区分。",
        "Fallingwater让水平悬挑伸向溪谷，并以当地石墙和原有岩体建立联系。",
        "一者突出独立的几何系统，另一者强调与特定地形相接；不是完全脱离或完全融入的绝对对立。"
      ],
      [
        "材料与表面",
        "白色表面、水平长窗和规则体量，使工业化建筑原则具有清晰可辨的形式。",
        "平滑混凝土板与粗糙石墙并置，强化水平延伸及不同材料的触感。",
        "两者都用现代技术，但材料的组合产生不同的场地经验。"
      ],
      [
        "身体如何移动",
        "连续坡道串联楼层与屋顶花园，把行进安排成一种建筑漫游。",
        "平台、室内外延伸和向溪谷展开的空间，让移动不断联系周围景观。",
        "比较的不是“有没有自然”，而是设计如何组织人与自然、建筑之间的关系。"
      ]
    ],
    "prompt": "Compare how Villa Savoye and Fallingwater use form, materials and circulation to relate a modern residence to its site.",
    "answer": [
      "Villa Savoye and Fallingwater both use modern materials and carefully organized movement to create a weekend residence. Their relationship to the site, however, develops through different combinations of geometry, structure and surface.",
      "At Villa Savoye, slender pilotis raise the white principal volume above the ground. Horizontal windows and the clear geometric envelope emphasize a coherent architectural system. A continuous ramp connects different levels and the roof garden, making movement through the house a deliberate architectural experience. The building’s relationship to nature therefore includes framed views and an organized route, rather than an absence of engagement with its surroundings.",
      "Fallingwater uses projecting concrete terraces, local stone walls and existing rock to establish a more visibly site-specific composition. Smooth horizontal slabs contrast with rough masonry, while interior and exterior spaces extend toward the stream and wooded landscape. Both houses depend on modern engineering, but they make its presence legible differently. Villa Savoye foregrounds an ordered geometric framework; Fallingwater combines engineered projections with the textures and contours of its particular setting."
    ],
    "outline": "共同类型与技术 → Villa Savoye的架空、几何、坡道 → Fallingwater的悬挑、石墙、场地 → 避免“技术对自然”的简单二分。"
  },
  "1:2": {
    "details": [
      [
        "载体与移动性",
        "Apollo 11 stones把动物画在小型石片上，图像可以随物件移动。",
        "Great Hall of the Bulls的图像附着于洞穴岩壁，观看需发生在固定场所。",
        "比较可移动物与场所图像，不进一步假定石片确实被用于某种特定仪式。"
      ],
      [
        "尺度与构图",
        "小石片以概括的动物轮廓形成集中形象，载体限制了图像范围。",
        "大尺度兽群沿不规则洞壁展开，重叠和不同侧面的特征增加视觉层次。",
        "尺度改变观看范围及身体距离；不能仅由“大”推断更高社会等级。"
      ],
      [
        "可见证据与功能解释",
        "动物形象和石质载体可以辨认，但具体原始用途仍无定论。",
        "洞壁位置、动物重叠和岩面关系可观察，狩猎或仪式功能仍是解释。",
        "两件作品都应区分“我们看到了什么”与“我们据此推测什么”。"
      ]
    ],
    "prompt": "Compare how support, scale and location shape the viewing of Apollo 11 stones and the Great Hall of the Bulls. Distinguish visual evidence from uncertain interpretations of function.",
    "answer": [
      "Apollo 11 stones and the Great Hall of the Bulls both use recognizable animal imagery, but their supports and locations create different possibilities for viewing. Their shared subject matter does not establish an identical original function.",
      "The Apollo 11 images appear on small stone fragments. Concentrated animal contours fit within a limited surface, and the support is physically portable. This makes movement of the image possible, although it does not prove how or why prehistoric people actually transported or used the stones.",
      "At Lascaux, large animals extend across fixed, irregular cave walls. Overlapping forms and the combination of different views of animal bodies organize a broader visual field. Encountering these paintings requires entering their location, so the cave surface and the viewer’s bodily position are integral to the experience. The strongest comparison therefore concerns portable versus place-bound images and concentrated versus expansive compositions. Ritual, hunting-related and other interpretations may be discussed as possibilities, but none should be presented as a securely established purpose shared by both works."
    ],
    "outline": "共同动物题材 → 石片载体与可移动性 → 洞壁、尺度与构图 → 将功能推测和可见证据分开。"
  }
};

export function getPriorityComparisonGroups(works) {
  const byNumber = new Map(works.map(work => [Number(work.apNumber), work]));
  const keys = [...Object.keys(comparisonTeaching), ...Object.keys(priorityLessons)]
    .map(key => key.split(':').map(Number))
    .sort(([a, b], [c, d]) => a - c || b - d);
  const groups = new Map();
  for (const [a, b] of keys) {
    const first = byNumber.get(a);
    const second = byNumber.get(b);
    if (!first || !second) continue;
    const unit = first.unit === second.unit ? Number(first.unit) : Infinity;
    if (!groups.has(unit)) groups.set(unit, []);
    groups.get(unit).push({
      a, b, label: `AP ${a} / ${b} · ${first.titleEn} / ${second.titleEn}`
    });
  }
  return [...groups.keys()].sort((a, b) => a - b).map(unit => ({
    label: unit === Infinity ? '跨 Unit' : `Unit ${unit}`,
    entries: groups.get(unit)
  }));
}

function findComparisonLesson(key) {
  const priority = priorityLessons[key];
  if (priority) {
    const { question, common, takeaway, cues, ...teaching } = priority;
    return { focusInfo: { question, common, takeaway, cues }, teaching };
  }
  if (!comparisonTeaching[key]) return null;
  return { focusInfo: comparisonFocus[key], teaching: comparisonTeaching[key] };
}

export function getComparisonLesson(sourceNumber, targetNumber) {
  const direct = findComparisonLesson(sourceNumber + ':' + targetNumber);
  if (direct) return direct;

  const reverse = findComparisonLesson(targetNumber + ':' + sourceNumber);
  if (!reverse) return {};

  const { focusInfo, teaching } = reverse;
  const [thesis, first, second] = teaching.answer;
  return {
    focusInfo: { ...focusInfo, cues: [...focusInfo.cues].reverse() },
    teaching: {
      ...teaching,
      details: teaching.details.map(([label, a, b, explanation]) => [label, b, a, explanation]),
      answer: [thesis, second, first]
    }
  };
}

/** All-unit modal comparison workspace. The original map and its state stay mounted. */
export function getComparisonPair(works, sourceId, targetId) {
  const source = works.find(work => work.id === sourceId);
  const target = works.find(work => work.id === targetId);
  return source && target && source !== target
    ? [source, target] : null;
}

export function findComparisonTargets(works, sourceId, query) {
  const text = query.trim().toLowerCase();
  const apNumber = text.match(/^(?:ap\s*#?\s*)?(\d+)$/)?.[1];
  const matches = work => apNumber
    ? work.apNumber === Number(apNumber)
    : `${work.titleEn} ${work.titleZh} ${work.artistCulture}`.toLowerCase().includes(text);
  return works.filter(work => work.id !== sourceId && matches(work));
}

export function getComparisonNote(source, target, fallback) {
  const note = source.comparisonNotes?.[target.id];
  return typeof note === 'string' && note.trim() ? note : fallback(source, target);
}

/** Bounds are in iframe coordinates; never size a modal from the full embed height. */
export function comparisonViewport({frameTop, frameHeight, hostTop = 0, hostHeight}) {
  const top = Math.max(0, hostTop - frameTop);
  const bottom = Math.min(frameHeight, hostTop + hostHeight - frameTop);
  if (bottom - top <= 48) return null;
  return {top:top + 12, height:Math.min(810, bottom - top - 24)};
}

function fitEmbeddedComparison(panel, win) {
  try {
    const frame = win.frameElement;
    if (!frame || win.parent === win) return () => {};
    const parent = win.parent;
    const viewport = parent.visualViewport;
    const fit = () => {
      if (!panel.open) return;
      const rect = frame.getBoundingClientRect();
      const bounds = comparisonViewport({frameTop:rect.top, frameHeight:win.innerHeight,
        hostTop:viewport?.offsetTop || 0, hostHeight:viewport?.height || parent.innerHeight});
      if (!bounds) return;
      Object.assign(panel.style, {top:bounds.top + 'px', bottom:'auto',
        marginTop:'0', marginBottom:'0', height:bounds.height + 'px', maxHeight:bounds.height + 'px'});
    };
    parent.addEventListener('scroll', fit, true);
    parent.addEventListener('resize', fit);
    win.addEventListener('resize', fit);
    viewport?.addEventListener('resize', fit);
    viewport?.addEventListener('scroll', fit);
    const observer = win.ResizeObserver ? new win.ResizeObserver(fit) : null;
    observer?.observe(frame);
    fit();
    return () => {
      parent.removeEventListener('scroll', fit, true);
      parent.removeEventListener('resize', fit);
      win.removeEventListener('resize', fit);
      viewport?.removeEventListener('resize', fit);
      viewport?.removeEventListener('scroll', fit);
      observer?.disconnect();
    };
  } catch (_) {
    // The current course shell shares an origin. Other hosts retain native layout.
    return () => {};
  }
}

export function mountComparisonStudy(document, api) {
  const window = document.defaultView;
  const filters = document.getElementById('filterContainer');
  const workspace = document.querySelector('.art-workspace');
  if (!filters || !workspace) return;
  const host = document.createElement('div');
  host.className = 'ac-host';
  filters.before(host);
  host.append(filters, workspace);
  let session = null;
  const priorityGroups = getPriorityComparisonGroups(api.ARTWORKS);
  const element = (tag, value, className) => {
    const node = document.createElement(tag);
    if (value) node.textContent = value;
    if (className) node.className = className;
    return node;
  };
  const bilingual = (host, value) => {
    const parts = String(value).match(/^([\s\S]*?。)\s+([A-Z][\s\S]*)$/);
    host.append(element('p', parts ? parts[1] : value));
    if (parts) {
      const english = element('details', '', 'ac-english');
      english.append(element('summary', 'English'), element('p', parts[2]));
      host.append(english);
    }
  };
  api.createComparisonPicker = work => {
    const form = element('form', '', 'ac-target-picker');
    const title = element('strong', '自选对比作品');
    const controls = element('div', '', 'ac-target-controls');
    const search = element('input');
    search.type = 'search';
    search.placeholder = '作品名或 AP 编号';
    search.setAttribute('aria-label', '搜索对比作品');
    const select = element('select');
    select.setAttribute('aria-label', '选择对比作品');
    const submit = element('button', '开始对比 ↗', 'comparison-start');
    submit.type = 'submit';
    function showTargets() {
      const targets = findComparisonTargets(api.ARTWORKS, work.id, search.value);
      const selected = select.value;
      select.replaceChildren(element('option', targets.length ? '请选择作品' : '没有匹配的作品'));
      select.options[0].value = '';
      for (const target of targets) {
        const option = element('option', `AP ${target.apNumber} · ${target.titleEn} · ${target.titleZh}`);
        option.value = target.id;
        select.append(option);
      }
      if (targets.length === 1) select.value = targets[0].id;
      else if (targets.some(target => target.id === selected)) select.value = selected;
      submit.disabled = !select.value;
    }
    search.addEventListener('input', showTargets);
    select.addEventListener('change', () => { submit.disabled = !select.value; });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const pair = getComparisonPair(api.ARTWORKS, work.id, select.value);
      if (pair) open(pair, submit);
    });
    showTargets();
    controls.append(search, select, submit);
    form.append(title, controls);
    return form;
  };

  function close() {
    if (!session) return;
    const saved = session;
    session = null;
    saved.abortGeneration?.abort();
    saved.clearViewport?.();
    workspace.style.display = saved.workspaceDisplay;
    saved.panel.remove();
    document.body.style.overflow = saved.bodyOverflow;
    filters.inert = false;
    workspace.inert = false;
    host.classList.remove('ac-is-open','has-prototype-comparison');
    document.getElementById('detailPanel').scrollTop = saved.detailScroll;
    const trigger = saved.trigger.isConnected ? saved.trigger : [...document.querySelectorAll('[data-compare-target]')]
      .find(button => button.dataset.compareSource === saved.pair[0].id && button.dataset.compareTarget === saved.pair[1].id);
    trigger?.focus({ preventScroll:true });
    window.scrollTo({ top:saved.pageScroll, behavior:'instant' });
  }
  function open(pair, trigger) {
    if (session) close();
    const panel = element('section', '', 'ac-panel ac-integrated');
    panel.setAttribute('aria-label', '双作品比较学习');
    session = { pair, trigger, panel, tab:'focus', views:new Map(),
      detailScroll:document.getElementById('detailPanel').scrollTop, pageScroll:window.scrollY, bodyOverflow:document.body.style.overflow, workspaceDisplay:workspace.style.display };
    const toolbar = element('header', '', 'ac-toolbar');
    const back = element('button', '← 返回作品', 'ac-back');
    back.type = 'button';
    back.addEventListener('click', close);
    const title = element('h2', '比较学习');
    const titleGroup=element('div','','ac-heading-group');
    titleGroup.append(element('span','作品对比','ac-kicker'),title);
    title.textContent='Comparison';
    const examples=element('label','','ac-examples');examples.append(element('span','比较组合'));
    const select=element('select');select.setAttribute('aria-label','比较组合');
    const currentPair = pair.map(work => work.apNumber).join(':');
    for (const { label, entries } of priorityGroups) {
      const group = element('optgroup');
      group.label = label;
      for (const entry of entries) {
        const option = element('option', entry.label);
        option.value = entry.a + ':' + entry.b;
        option.selected = option.value === currentPair;
        group.append(option);
      }
      select.append(group);
    }
    if (![...select.options].some(option => option.value === currentPair)) {
      const current = element('option', pair[0].titleEn + ' / ' + pair[1].titleEn);
      current.value = currentPair;
      select.prepend(current);
      current.selected = true;
    }
    select.addEventListener('change',()=>showExample(...select.value.split(':').map(Number)));
    examples.append(select);toolbar.append(back,titleGroup,examples);
    panel.addEventListener('cancel', event => { event.preventDefault(); close(); });
    const body = element('div', '', 'ac-scroll');
    const gallery = element('details', '', 'ac-gallery');
    gallery.open = true;
    gallery.append(element('summary', '作品图像 · 2件（点击收起 / 展开）'));
    const images = element('div', '', 'ac-images');
    gallery.append(images);
    const reading = element('section', '', 'ac-reading');
    let { focusInfo, teaching } = getComparisonLesson(pair[0].apNumber, pair[1].apNumber);
    const generated = { status: 'idle', source: '', message: '' };
    const cues = [];
    const tabs = element('div', '', 'ac-tabs');
    tabs.setAttribute('role', 'tablist');
    tabs.setAttribute('aria-label', '双作品比较视角');
    const content = element('section', '', 'ac-content');
    content.id = 'ac-content';
    content.setAttribute('role', 'tabpanel');
    content.tabIndex = 0;
    const tabDefinitions = [['focus','比较分析'],['answer','示范答案']];
    const readingPositions=new Map();let currentReadingTab=null;let openAngles=new Set([0]);
    const questionHead=element('header','','ac-reader-head');
    function renderQuestion() {
      questionHead.replaceChildren(
        element('span', '本组比较问题', 'ac-label'),
        element('h3', focusInfo?.question || '这两件作品有哪些值得解释的相同点与差异？', 'ac-fixed-question')
      );
      const english = element('div', '', 'ac-question-english');
      english.append(element('span', 'PROMPT', 'ac-label'), element('p', teaching?.prompt ||
        `Compare ${pair[0].titleEn} and ${pair[1].titleEn}. Explain one similarity and one difference using specific visual and contextual evidence from both works.`));
      questionHead.append(english);
    }
    function generationStatus() {
      const status = element('div', '', 'ac-generation-status');
      status.setAttribute('role', 'status');
      status.append(element('p', generated.status === 'loading'
        ? '正在根据两件作品的资料生成比较分析与英文范文…'
        : generated.message));
      if (generated.status === 'failed') {
        const retry = element('button', '重新生成', 'comparison-start');
        retry.type = 'button';
        retry.addEventListener('click', generateLesson);
        status.append(retry);
      }
      return status;
    }
    async function generateLesson() {
      const owner = session;
      if (!owner || teaching || generated.status === 'loading') return;
      generated.status = 'loading';
      owner.abortGeneration = new AbortController();
      activate(owner.tab);
      try {
        const response = await window.fetch(new URL('./api/art-comparison', window.location.href), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sourceId: pair[0].id, targetId: pair[1].id }),
          signal: AbortSignal.any([owner.abortGeneration.signal, AbortSignal.timeout(45_000)])
        });
        if (session !== owner) return;
        if ([404, 405, 501, 503].includes(response.status)) {
          generated.status = 'unavailable';
          generated.message = '当前预览未连接实时生成服务。你可以先用两件作品的资料练习比较。';
        } else {
          if (!response.ok) throw new Error('Generation failed');
          const { source, lesson } = await response.json();
          if (session !== owner) return;
          if (source !== 'ai' && source !== 'preview') throw new Error('Unknown generation source');
          ({ focusInfo, teaching } = formatGeneratedLesson(lesson, pair));
          generated.status = 'ready';
          generated.source = source === 'preview' ? '预览样例 · 练习参考' : 'AI 生成 · 练习参考';
          renderQuestion();
          cues.forEach((cue, side) => { cue.textContent = focusInfo.cues[side]; });
        }
      } catch {
        if (session !== owner) return;
        generated.status = 'failed';
        generated.message = '这次生成没有完成，可以重试。';
      }
      activate(owner.tab);
    }
    renderQuestion();
    function activate(id, focus = false) {
      if(currentReadingTab){
        readingPositions.set(currentReadingTab,content.scrollTop);
        const angles = [...content.querySelectorAll('[data-comparison-angle]')];
        if (currentReadingTab === 'focus' && angles.length) {
          openAngles = new Set(angles.filter(angle => angle.open).map(angle => Number(angle.dataset.comparisonAngle)));
        }
      }
      currentReadingTab=id;
      session.tab = id;
      tabs.querySelectorAll('button').forEach(button => {
        const active = button.dataset.tab === id;
        button.setAttribute('aria-selected', String(active));
        button.tabIndex = active ? 0 : -1;
        if (active && focus) button.focus();
      });
      content.setAttribute('aria-labelledby', 'ac-tab-' + id);
      content.replaceChildren();
      if (id === 'focus') {
        if(focusInfo){
          const focus=element('div','','ac-focus');

          if (generated.source) focus.append(element('span', generated.source, 'ac-label'));
          const common=element('div','','ac-common');common.append(element('span','共同点','ac-label'),element('p',focusInfo.common));focus.append(common);
          if (focusInfo.commonSources) {
            const sources = element('details', '', 'ac-common-sources');
            sources.append(element('summary', '查看共同点的作品依据'));
            focusInfo.commonSources.forEach((source, side) => sources.append(element('p', `${side ? 'B' : 'A'} · ${source}`)));
            common.append(sources);
          }
          if (teaching?.limitations) focus.append(element('p', teaching.limitations, 'ac-analysis-help'));
          focus.append(element('h4','关键差异','ac-difference-title'),element('p',`${teaching?.details.length || 0} 个比较角度 · 点击展开 A/B 证据与解释`,'ac-analysis-help'));
          if(teaching)teaching.details.forEach((detail,index)=>{
            const block=element('details','','ac-detailed-difference');block.dataset.comparisonAngle=String(index);block.open=openAngles.has(index);
            const summary=element('summary','','ac-angle-summary');summary.append(element('span',String(index+1).padStart(2,'0'),'ac-angle-number'),element('strong',detail[0]));block.append(summary);
            for(let side=0;side<2;side++){
              const row=element('div','','ac-evidence-line');row.append(element('span',side?'B':'A','ac-letter'),element('p',detail[side+1]));block.append(row);
            }
            block.append(element('p','比较解释 · '+detail[3],'ac-explain'));focus.append(block);
          });
          else for(const [index,side]of [focusInfo.a,focusInfo.b].entries()){
            const block=element('article','','ac-evidence ac-evidence-'+index);
            const head=element('div','','ac-evidence-head');head.append(element('span',index?'B':'A','ac-letter'),element('strong',side[0]));
            block.append(head,element('p',side[1]));focus.append(block);
          }
          const takeaway=element('div','','ac-takeaway');takeaway.append(element('span','这组比较的重点','ac-label'),element('strong',focusInfo.takeaway));focus.append(takeaway);

          if (teaching?.sources?.length) {
            const sources = element('details', '', 'ac-answer-outline');
            sources.append(element('summary', '参考资料'));
            const list = element('ul');
            for (const source of teaching.sources) {
              const link = element('a', new URL(source).hostname.replace(/^www\./, ''));
              link.href = source;
              link.target = '_blank';
              link.rel = 'noopener noreferrer';
              const row = element('li');
              row.append(link);
              list.append(row);
            }
            sources.append(list);
            focus.append(sources);
          }
          content.append(focus);
        }else{
          const note = element('div', '', 'ac-note');
          note.append(element('h3','作品资料对照'), generationStatus());
          bilingual(note, getComparisonNote(...pair, api.createComparisonAngle));content.append(note);
        }
      } else if(id==='answer'){
        const answer=element('article','','ac-model-answer');
        answer.append(element('span',generated.source || (teaching ? '教学示范 · 非官方答案' : '比较练习'),'ac-label'),element('h3','Model Answer'),element('p','先看比较论点，再看两件作品的证据怎样支持解释。','ac-model-guide'));
        if(teaching){

          const count=teaching.answer.join(' ').trim().split(/\s+/).length;
          answer.append(element('span',count+' words · English','ac-answer-meta'));
          teaching.answer.forEach((paragraph,index)=>{
            const passage=element('section','','ac-answer-passage');
            const labels=['比较论点','A 的作品证据与解释','B 的作品证据与比较'];
            passage.append(element('h4',labels[index]||'回扣比较','ac-answer-role'),element('p',paragraph,'ac-model-paragraph'));answer.append(passage);
          });
          const outline=element('details','','ac-answer-outline');outline.append(element('summary','查看中文答题结构'),element('p',teaching.outline));answer.append(outline);
        }else{answer.append(generationStatus());}
        content.append(answer);
      } else {
        const columns = element('div', '', 'ac-columns');
        pair.forEach((work, index) => {
          const column = element('article');
          column.append(element('h3', `${index ? 'B' : 'A'} · ${work.titleZh}`));
          bilingual(column, work[id]);
          columns.append(column);
        });
        content.append(columns);
      }
      content.scrollTop=readingPositions.get(id)||0;
    }
    tabDefinitions.forEach(([id, label], index) => {
      const button = element('button', label);
      button.type = 'button';
      button.id = 'ac-tab-' + id;
      button.dataset.tab = id;
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-controls', 'ac-content');
      button.addEventListener('click', () => activate(id));
      button.addEventListener('keydown', event => {
        let next = index;
        if (event.key === 'ArrowRight') next = (index + 1) % tabDefinitions.length;
        else if (event.key === 'ArrowLeft') next = (index + tabDefinitions.length - 1) % tabDefinitions.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabDefinitions.length - 1;
        else return;
        event.preventDefault();
        activate(tabDefinitions[next][0], true);
      });
      tabs.append(button);
    });
    reading.append(questionHead,tabs,content);
    body.append(gallery, reading);
    panel.append(toolbar, body);
    host.append(panel);
    host.classList.add('ac-is-open');
    workspace.style.display = 'none';
    host.classList.add('has-prototype-comparison');
    pair.forEach((work, side) => {
      const card = element('article', '', 'ac-art');
      card.append(element('p', `${side ? 'B · 对比作品' : 'A · 原作品'} · AP ${work.apNumber}`, 'ac-meta'));
      const heading = element('h3', work.titleEn);
      heading.append(element('span', work.titleZh, 'ac-title-en'));
      card.append(heading, element('p', `${work.artistCulture} · ${work.date}`, 'ac-meta'));
      const stage = element('div');
      const switcher = element('div', '', 'ac-views');
      const credits = element('div');
      const mediaItems = api.getArtworkImages(work).map(media => api.resolveMediaView(work, media));
      const creditItems = api.getArtworkImageCredits(work);
      function show(index) {
        session.views.set(work.id, index);
        const media = mediaItems[index];
        const credit = media.privateCredit || creditItems[index];
        stage.replaceChildren();
        if (!media.imageUrl || media.mediaStatus === 'rightsRestricted') {
          stage.append(api.createRightsPlaceholder(work, media));
        } else {
          const zoom = element('button', '', 'ac-image');
          zoom.type = 'button';
          zoom.setAttribute('aria-label', `查看 ${side ? 'B' : 'A'} · ${work.titleEn} · ${work.artistCulture} 大图`);
          const img = element('img');
          img.src = media.imageUrl;
          img.alt = media.imageAlt;
          api.installImageFallback(img, work);
          zoom.append(img, element('span', '查看大图 ↗', 'ac-zoom'));
          zoom.addEventListener('click', () => api.openImageDialog(work, media, credit, zoom));
          stage.append(zoom);
        }
        credits.replaceChildren();
        const disclosure = element('details', '', 'ac-credit');
        disclosure.append(element('summary', '图片出处与署名'), api.createImageCredit(media, credit));
        credits.append(disclosure);
        switcher.querySelectorAll('button').forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      }
      if (mediaItems.length > 1) mediaItems.forEach((media, index) => {
        const button = element('button', `${index + 1} · ${media.label.split(' / ')[1] || media.label}`);
        button.type = 'button';
        button.addEventListener('click', () => show(index));
        switcher.append(button);
      });
      else switcher.append(element('span', '完整作品视图', 'ac-meta'));
      card.append(stage);
      const cue = element('p', focusInfo?.cues[side] || work.recognitionAnchors[0], 'ac-look-cue');
      cues.push(cue);
      card.append(cue);
      card.append(switcher, credits);
      images.append(card);
      show(0);
    });
    activate('focus');
    if (!teaching) void generateLesson();
    panel.tabIndex=-1;
    panel.setAttribute('role','region');

    back.focus({ preventScroll:true });
    // The module remains inside its course iframe; the shell navigation is untouched.
    // Comparison stays in the course flow and returns to the original artwork.
  }
  filters.addEventListener('change',()=>{if(session)close();});
  filters.addEventListener('input',()=>{if(session)close();});
  document.addEventListener('click', event => {
    if(event.target.closest?.('[data-learning-mode]')&&session)close();
    const trigger = event.target.closest?.('[data-compare-source][data-compare-target]');
    if (!trigger) return;
    const pair = getComparisonPair(api.ARTWORKS, trigger.dataset.compareSource, trigger.dataset.compareTarget);
    if (pair) open(pair, trigger);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && session && !document.getElementById('imageDialog').open) {
      event.preventDefault();
      close();
    }
  });
  function showExample(a,b){
    if(session)close();
    const first=api.ARTWORKS.find(w=>w.apNumber===a),second=api.ARTWORKS.find(w=>w.apNumber===b);
    const pair=getComparisonPair(api.ARTWORKS,first.id,second.id);
    api.selectUnit(String(first.unit));api.selectArtwork(first.id,undefined,true);
    api.state.activeDetailTab='compare';api.render();
    const trigger=[...document.querySelectorAll('[data-compare-source][data-compare-target]')].find(x=>x.dataset.compareSource===first.id&&x.dataset.compareTarget===second.id)||document.getElementById('detailTitle');
    open(pair,trigger);
  }
  // Embedded preview opens through each artwork’s comparison control.
}

if (typeof document !== 'undefined' && window.ArtHistoryMap) mountComparisonStudy(document, window.ArtHistoryMap);

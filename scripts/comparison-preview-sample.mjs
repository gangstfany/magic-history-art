import { ComparisonUnavailable } from './comparison-generation.mjs';

const stonehengePantheon = {
  question: 'Stonehenge 和 Pantheon 如何用圆形空间组织观看与活动？',
  prompt: 'Compare how Stonehenge and the Pantheon use circular form to organize spatial experience. Explain one similarity and one difference using specific visual and contextual evidence from both works.',
  common: {
    aField: 'form', bField: 'form',
    explanation: '两者都以圆形组织主要空间。Stonehenge 的石环界定露天场地，Pantheon 的圆形大厅则把视线引向覆盖室内的穹顶。'
  },
  angles: [
    {
      title: '空间与视线', aField: 'form', bField: 'form',
      explanation: 'Stonehenge 的立石与横梁划出场地边界，内部三石门强化轴线。Pantheon 从门廊进入集中式室内，连续穹面把视线从周边带向顶部。'
    },
    {
      title: '建造方式与社会语境', aField: 'context', bField: 'context',
      explanation: 'Stonehenge 通过分期运石和营建形成礼仪景观。Pantheon 利用罗马混凝土技术形成大跨度穹顶室内。'
    },
    {
      title: '仪式用途', aField: 'function', bField: 'function',
      explanation: 'Stonehenge 在不同阶段与集会、埋葬和仪式相关。Pantheon 的课程资料将敬奉诸神与罗马帝权及宇宙秩序联系起来。'
    }
  ],
  takeaway: '从两件作品都用了圆形出发，比较圆形怎样形成两种不同的空间体验，再用建造方式与用途解释差异。',
  thesis: 'Stonehenge and the Pantheon both use circular geometry to organize a space associated with ritual. At Stonehenge, a ring of upright stones defines a place within an open landscape. In the Pantheon, a vaulted rotunda gathers visitors into an enclosed interior that could express a Roman conception of cosmic order.',
  aParagraph: 'At Stonehenge, upright stones and horizontal lintels establish a visible perimeter, while the inner trilithons give the site a directional axis within the ring. Relating that axis to a solstice makes the surrounding landscape and sky part of the experience. The site was built in stages over centuries, and its associations with gathering, burial, and ceremony may vary by phase.',
  bParagraph: 'The Pantheon combines a columned portico with a circular hall enclosed by a concrete dome. The central oculus organizes the upper space around a single visible point. Roman concrete made the unified volume possible. In a building associated with the gods, imperial authority, and cosmic order, the dome and oculus gave that order an architectural form.',
  outline: '共同论点：圆形组织仪式空间。Stonehenge：石环、轴线与露天景观。Pantheon：圆厅、混凝土穹顶与中央 oculus。',
  limitations: 'Stonehenge 历时数百年建造，考古资料对各阶段用途的解释有一定限度。'
};

export function previewComparison(works) {
  if (works[0].apNumber === 8 && works[1].apNumber === 46) return stonehengePantheon;
  throw new ComparisonUnavailable('No preview sample for this pair');
}

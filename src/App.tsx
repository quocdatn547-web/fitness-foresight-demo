import { useState } from 'react'
import './App.css'

type DimensionKey = 'health' | 'aesthetic' | 'extra'

type FitnessCard = {
  id: string
  title: string
  interestLabel: '你可能感兴趣'
  aiLabel: 'AI生成'
  infoGrid: {
    label: string
    text: string
  }[]
  comparison: {
    wrongLabel: '你以为'
    wrongText: string
    realLabel: '实际上'
    realText: string
  }
  dimensions: Record<
    DimensionKey,
    {
      label: '健康维度' | '形体维度' | '灵活补充'
      shortText: string
      detail: string
    }
  >
  coreInsight: string
}

const dimensionKeys: DimensionKey[] = ['health', 'aesthetic', 'extra']

const cards: FitnessCard[] = [
  {
    id: 'trap',
    title: '斜方肌显大，可能不是练多了',
    interestLabel: '你可能感兴趣',
    aiLabel: 'AI生成',
    infoGrid: [
      { label: '用户搜的是', text: '斜方肌越练越大' },
      { label: '真正该问', text: '它是强了，还是弱了？' },
      { label: '健康信息差', text: '肌肉不是敌人' },
      { label: '形体信息差', text: '显大≠练大' },
    ],
    comparison: {
      wrongLabel: '你以为',
      wrongText: '斜方肌显大 = 我练错了、练太多了、沉肩不够。',
      realLabel: '实际上',
      realText: '也可能正好相反：它太弱，被肩胛拉长，长期紧张，所以看起来更明显。',
    },
    dimensions: {
      health: {
        label: '健康维度',
        shortText: '肩颈是不是长期替你发力。',
        detail:
          '斜方肌不是敌人。真正要看的是：它是不是每次训练都在替肩胛、上背或胸椎完成本该由它们承担的稳定工作。如果长期代偿，用户感受到的可能不是变强，而是肩颈紧、动作僵、训练越来越容易借力。',
      },
      aesthetic: {
        label: '形体维度',
        shortText: '显大不一定是真的练大。',
        detail:
          '肩颈显厚，不一定是肌肉真的变大。也可能是圆肩、耸肩习惯、肩胛位置不稳定，让肩颈线条变得紧、厚、短。用户真正焦虑的不是斜方肌本身，而是脖子显短、肩膀显厚、肩颈线条不清楚。',
      },
      extra: {
        label: '灵活补充',
        shortText: '做动作时，是不是总先耸肩？',
        detail:
          '做侧平举、推举、划船时，先观察一件事：你是不是还没开始发力，肩已经先耸起来了。如果是，先别急着加重量，先学会肩胛稳定。',
      },
    },
    coreInsight: '不要只看哪里变大，要先判断它是在变强，还是在代偿。',
  },
  {
    id: 'round-shoulder',
    title: '圆肩，问题不只是没站直',
    interestLabel: '你可能感兴趣',
    aiLabel: 'AI生成',
    infoGrid: [
      { label: '用户搜的是', text: '圆肩怎么改善' },
      { label: '真正该问', text: '身体为什么总往前缩？' },
      { label: '健康信息差', text: '不是姿势小问题' },
      { label: '形体信息差', text: '显脖子短、没精神' },
    ],
    comparison: {
      wrongLabel: '你以为',
      wrongText: '圆肩 = 我没站直。',
      realLabel: '实际上',
      realText: '它可能是胸肩前侧长期紧、上背不会稳定、肩胛位置失衡的结果。',
    },
    dimensions: {
      health: {
        label: '健康维度',
        shortText: '肩胛和胸椎可能长期失衡。',
        detail:
          '圆肩不是单纯姿势问题。它可能意味着肩前侧长期紧张、上背控制不足、胸椎活动受限。当肩的位置长期向前，练胸、练肩、推举时就更容易出现肩颈紧、发力别扭、动作空间受限。',
      },
      aesthetic: {
        label: '形体维度',
        shortText: '显脖子短、显没精神。',
        detail:
          '圆肩会让人看起来缩着，胸打不开，脖子显短，肩膀向前扣。用户想要的不是硬摆姿势，而是自然站着也挺拔、舒展、有精神。',
      },
      extra: {
        label: '灵活补充',
        shortText: '不是硬挺胸就能解决。',
        detail:
          '很多人改善圆肩的第一反应是挺胸、夹背、把肩往后拉。但这只是临时摆姿势。真正要改变的是身体长期用力方式：前侧别一直紧，后侧要能稳定，胸椎要能打开。',
      },
    },
    coreInsight: '体态不是摆出来的，是身体长期用力方式留下的痕迹。',
  },
  {
    id: 'back-no-feel',
    title: '练背没感觉，先看肩胛会不会动',
    interestLabel: '你可能感兴趣',
    aiLabel: 'AI生成',
    infoGrid: [
      { label: '用户搜的是', text: '练背没感觉' },
      { label: '真正该问', text: '背有没有参与发力？' },
      { label: '健康信息差', text: '别让手臂和腰背代偿' },
      { label: '形体信息差', text: '线条出不来' },
    ],
    comparison: {
      wrongLabel: '你以为',
      wrongText: '练背没感觉 = 重量太轻。',
      realLabel: '实际上',
      realText: '可能是肩胛不会动，身体还没学会调用目标肌肉。',
    },
    dimensions: {
      health: {
        label: '健康维度',
        shortText: '别让手臂和腰背长期代偿。',
        detail:
          '练背没感觉，不一定是你不够努力，也不一定是重量太轻。如果肩胛不会稳定和移动，动作很容易变成手臂硬拽、斜方肌抢活、腰背代偿。短期只是没感觉，长期会让错误发力模式越来越固定。',
      },
      aesthetic: {
        label: '形体维度',
        shortText: '背部线条出不来。',
        detail:
          '很多人练背练了很久，但背部仍然没有宽度、厚度和线条。问题可能不是训练量少，而是目标肌肉一直没有真正参与。最后累的是手臂，背却没被练到。',
      },
      extra: {
        label: '灵活补充',
        shortText: '先控制轨迹，再追重量。',
        detail:
          '做下拉、划船前，先感受肩胛的下沉、后收和稳定。一上来就追重量，身体会自动找最省力的办法完成动作，但那不一定是你想练的肌肉在工作。',
      },
    },
    coreInsight: '没感觉不一定是重量轻，可能是身体还没学会调用目标肌肉。',
  },
  {
    id: 'knee',
    title: '膝盖不舒服，先看整条腿怎么动',
    interestLabel: '你可能感兴趣',
    aiLabel: 'AI生成',
    infoGrid: [
      { label: '用户搜的是', text: '深蹲膝盖疼' },
      { label: '真正该问', text: '髋膝踝有没有协同？' },
      { label: '健康信息差', text: '疼痛位置不一定是源头' },
      { label: '形体信息差', text: '下肢力线影响腿型' },
    ],
    comparison: {
      wrongLabel: '你以为',
      wrongText: '膝盖疼 = 膝盖本身有问题。',
      realLabel: '实际上',
      realText: '膝盖可能只是承受结果，真正的问题可能来自髋、踝或足弓。',
    },
    dimensions: {
      health: {
        label: '健康维度',
        shortText: '疼痛位置不一定是问题源头。',
        detail:
          '深蹲、跑步、箭步蹲后膝盖不舒服，不代表问题一定只在膝盖。膝盖位于髋和踝之间，如果髋控制差、脚掌不稳、膝盖内扣，膝盖就可能成为承受压力的位置。',
      },
      aesthetic: {
        label: '形体维度',
        shortText: '下肢力线影响腿型。',
        detail:
          '用户在意的不只是膝盖，而是腿型、深蹲姿态、跑步姿态和下肢线条。如果下蹲时膝盖总是内扣，脚掌总是不稳，动作看起来就会别扭，腿部线条也很难显得稳定、舒展、有力量。',
      },
      extra: {
        label: '灵活补充',
        shortText: '下蹲时膝盖有没有内扣？',
        detail:
          '面对镜子做一个慢速徒手深蹲，观察三件事：第一，膝盖有没有明显向内扣；第二，脚掌有没有塌掉；第三，身体是不是一边更不稳。如果反复出现，先别急着加重量，先把下肢控制找回来。',
      },
    },
    coreInsight: '疼痛出现在哪里，不代表问题就一定发生在哪里。',
  },
]

function App() {
  const [currentCardIndex, setCurrentCardIndex] = useState(0)
  const [analysisDimension, setAnalysisDimension] = useState<DimensionKey | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const currentCard = cards[currentCardIndex]

  function selectCard(index: number) {
    setCurrentCardIndex(index)
    setAnalysisDimension(null)
    setIsDetailOpen(false)
  }

  function nextCard() {
    selectCard((currentCardIndex + 1) % cards.length)
  }

  function showDislikeToast() {
    setToastMessage('已减少类似推荐')
    window.setTimeout(() => setToastMessage(null), 1000)
  }

  return (
    <main className="demo-shell">
      <BackgroundScene />
      <LeftTitle />
      <PhoneMockup
        analysisDimension={analysisDimension}
        card={currentCard}
        cardIndex={currentCardIndex}
        isDetailOpen={isDetailOpen}
        onCloseAnalysis={() => setAnalysisDimension(null)}
        onCloseDetail={() => setIsDetailOpen(false)}
        onDislike={showDislikeToast}
        onNextCard={nextCard}
        onOpenDetail={() => setIsDetailOpen(true)}
        onOpenDimension={setAnalysisDimension}
        onSelectCard={selectCard}
        toastMessage={toastMessage}
      />
    </main>
  )
}

function BackgroundScene() {
  return (
    <div className="background-scene" aria-hidden="true">
      <div className="gym-grid" />
      <div className="light-beam light-beam-red" />
      <div className="light-beam light-beam-gold" />
      <div className="plate plate-large" />
      <div className="plate plate-small" />
      <div className="barbell-line" />
      <div className="grain" />
    </div>
  )
}

function LeftTitle() {
  return (
    <section className="left-title" aria-label="产品标题">
      <p className="eyebrow">FITNESS FORESIGHT</p>
      <h1>
        健身避坑卡
      </h1>
      <p className="title-copy">从“是不是练错了”到“看懂身体问题”。</p>
    </section>
  )
}

type PhoneMockupProps = {
  analysisDimension: DimensionKey | null
  card: FitnessCard
  cardIndex: number
  isDetailOpen: boolean
  onCloseAnalysis: () => void
  onCloseDetail: () => void
  onDislike: () => void
  onNextCard: () => void
  onOpenDetail: () => void
  onOpenDimension: (dimension: DimensionKey) => void
  onSelectCard: (index: number) => void
  toastMessage: string | null
}

function PhoneMockup({
  analysisDimension,
  card,
  cardIndex,
  isDetailOpen,
  onCloseAnalysis,
  onCloseDetail,
  onDislike,
  onNextCard,
  onOpenDetail,
  onOpenDimension,
  onSelectCard,
  toastMessage,
}: PhoneMockupProps) {
  return (
    <section className="phone-stage" aria-label="手机模拟器">
      <div className="phone-shell">
        <div className="phone-highlight" />
        <div className="phone-screen">
          <PhoneStatusBar />
          <DouyinNav />
          <MagicCard
            card={card}
            cardIndex={cardIndex}
            onDislike={onDislike}
            onNextCard={onNextCard}
            onOpenDetail={onOpenDetail}
            onOpenDimension={onOpenDimension}
            onSelectCard={onSelectCard}
          />
          <BottomTab />
          {analysisDimension ? (
            <DimensionAnalysisModal
              card={card}
              dimension={analysisDimension}
              onClose={onCloseAnalysis}
            />
          ) : null}
          {isDetailOpen ? <DetailModal card={card} onClose={onCloseDetail} /> : null}
          {toastMessage ? <div className="toast">{toastMessage}</div> : null}
        </div>
      </div>
    </section>
  )
}

function PhoneStatusBar() {
  return (
    <div className="status-bar" aria-label="手机状态栏">
      <span>9:41</span>
      <div className="status-icons" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}

function DouyinNav() {
  const navItems = ['到购', '经验', '山东', '关注', '商城', '推荐']

  return (
    <nav className="douyin-nav" aria-label="推荐频道">
      <button type="button" className="menu-button" aria-label="菜单">
        ☰
      </button>
      <div className="nav-scroll">
        {navItems.map((item, index) => (
          <span className={item === '推荐' ? 'nav-active' : ''} key={`${item}-${index}`}>
            {item}
          </span>
        ))}
      </div>
      <button type="button" className="search-button" aria-label="搜索">
        ⌕
      </button>
    </nav>
  )
}

type MagicCardProps = {
  card: FitnessCard
  cardIndex: number
  onDislike: () => void
  onNextCard: () => void
  onOpenDetail: () => void
  onOpenDimension: (dimension: DimensionKey) => void
  onSelectCard: (index: number) => void
}

function MagicCard({
  card,
  cardIndex,
  onDislike,
  onNextCard,
  onOpenDetail,
  onOpenDimension,
  onSelectCard,
}: MagicCardProps) {
  return (
    <article className="magic-card" key={card.id}>
      <header className="card-header">
        <span>{card.interestLabel}</span>
        <strong>{card.aiLabel}</strong>
      </header>

      <button type="button" className="title-button" onClick={onNextCard}>
        <h2>{card.title}</h2>
      </button>

      <section className="feed-summary" aria-label="核心判断">
        <div>
          <span>底层判断</span>
          <p>{card.coreInsight}</p>
        </div>
      </section>

      <section className="dimension-stack" aria-label="维度分析入口">
        {dimensionKeys.map((dimension, index) => (
          <button
            className={dimension === 'health' ? 'dimension-card primary' : 'dimension-card'}
            key={dimension}
            onClick={() => onOpenDimension(dimension)}
            type="button"
          >
            <span className="dimension-index">0{index + 1}</span>
            <span className="dimension-text">
              <strong>{card.dimensions[dimension].label}</strong>
              <small>{card.dimensions[dimension].shortText}</small>
            </span>
            <span className="dimension-arrow">›</span>
          </button>
        ))}
      </section>

      <div className="progress-row">
        <div className="dots" aria-label={`第 ${cardIndex + 1} 张 / 共 ${cards.length} 张`}>
          {cards.map((item, index) => (
            <button
              aria-label={`切换到${item.title}`}
              className={index === cardIndex ? 'dot active' : 'dot'}
              key={item.id}
              onClick={() => onSelectCard(index)}
              type="button"
            />
          ))}
        </div>
        <span>
          第 {cardIndex + 1} 张 / 共 {cards.length} 张
        </span>
      </div>

      <div className="action-row">
        <button className="secondary-action" onClick={onDislike} type="button">
          不感兴趣
        </button>
        <button className="primary-action" onClick={onOpenDetail} type="button">
          查看详情
        </button>
      </div>
    </article>
  )
}

function DetailModal({ card, onClose }: { card: FitnessCard; onClose: () => void }) {
  return (
    <div className="detail-backdrop" role="dialog" aria-modal="true" aria-label="卡片详情">
      <section className="detail-modal">
        <header>
          <span>完整解释</span>
          <button aria-label="关闭详情" onClick={onClose} type="button">
            ×
          </button>
        </header>
        <h2>{card.title}</h2>
        {dimensionKeys.map((dimension) => (
          <article className="detail-section" key={dimension}>
            <h3>{card.dimensions[dimension].label}</h3>
            <p>{card.dimensions[dimension].detail}</p>
          </article>
        ))}
        <div className="core-insight">
          <span>底层总结</span>
          <p>{card.coreInsight}</p>
        </div>
      </section>
    </div>
  )
}

function DimensionAnalysisModal({
  card,
  dimension,
  onClose,
}: {
  card: FitnessCard
  dimension: DimensionKey
  onClose: () => void
}) {
  const item = card.dimensions[dimension]

  return (
    <div className="detail-backdrop" role="dialog" aria-modal="true" aria-label={`${item.label}分析`}>
      <section className="detail-modal dimension-modal">
        <header className="modal-close-row">
          <button aria-label="关闭分析" onClick={onClose} type="button">
            ×
          </button>
        </header>
        <p className="dimension-lead">{item.shortText}</p>
        <article className="detail-section">
          <h3>{card.title}</h3>
          <p>{item.detail}</p>
        </article>
        <div className="core-insight">
          <span>卡片结论</span>
          <p>{card.coreInsight}</p>
        </div>
      </section>
    </div>
  )
}

function BottomTab() {
  return (
    <nav className="bottom-tab" aria-label="底部导航">
      <span>首页</span>
      <span>朋友</span>
      <strong>+</strong>
      <span>消息</span>
      <span>我</span>
    </nav>
  )
}

export default App

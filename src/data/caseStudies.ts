/**
 * Case-study content in English and Korean.
 *
 * Slides are 1920×1080 image exports with their text baked in, so each
 * language needs its own image set:
 *   - the original set lives in /public/images/work/<slug>/<file>
 *     (its language is `slideLang`);
 *   - a translated set goes in /public/images/work/<slug>/<lang>/<file>,
 *     same file names, and that language is added to `slideTranslations`.
 * Until a translation exists, the original slides are shown with a note.
 * `alt` carries each slide's text in both languages for screen readers.
 */
import type { Lang, T } from '../i18n';

export type Slide = {
  file: string;
  alt: T;
  width: number;
  height: number;
};

export type CaseStudy = {
  slug: string;
  title: string;
  context?: T;
  summary: T;
  facts: { label: 'role' | 'platform' | 'industry' | 'tool'; value: T }[];
  /** A live, looping piece shown instead of (or before) slides. */
  embed?: { src: string; title: T; aspect: string };
  /** Photos shown one at a time in an arrow carousel, below the video. */
  gallery?: { src: string; width: number; height: number; alt: T; caption: T }[];
  /** A looping screen recording shown below the embed. */
  video?: { src: string; width: number; height: number; label: T };
  /** Language the slide images were made in. */
  slideLang: Lang;
  /** Other languages that have a full translated slide set on disk. */
  slideTranslations: Lang[];
  slides: Slide[];
  /**
   * Long scrolling layout used instead of slides: full-width bands, each
   * revealed on scroll. A 'reward' band adds the looping reward animation.
   */
  longform?: LongBlock[];
  next?: { title: string; href: string };
};

export type LongBlock = {
  kind: 'image' | 'reward' | 'cover';
  src: string;
  width: number;
  height: number;
  /** Band background (matches the image's own edges). */
  bg: string;
  alt: T;
  /** 'cover' only: the headline beside the floating phones. */
  heading?: string;
  /** 'cover' only: the two app screens shown in floating phones. */
  screens?: { src: string; alt: T }[];
  /** 'reward' only: phone screens shown in order, looping. */
  frames?: string[];
  framesAlt?: T;
  /** Cover style: framed with padding, capped at this width. */
  maxWidth?: number;
  /** Shown narrower than the band (0–1), for art exported at another scale. */
  scale?: number;
};

const slide = (file: string, en: string, ko: string): Slide => ({
  file,
  alt: { en, ko },
  width: 1920,
  height: 1080,
});

/** Image URL for a slide in the requested language (falls back to the original). */
export function slideSrc(study: CaseStudy, s: Slide, lang: Lang): string {
  const translated = lang !== study.slideLang && study.slideTranslations.includes(lang);
  return translated ? `/images/work/${study.slug}/${lang}/${s.file}` : `/images/work/${study.slug}/${s.file}`;
}

export const feelie: CaseStudy = {
  slug: 'feelie',
  title: 'Feelie',
  context: { en: 'Bootcamp Project', ko: '부트캠프 프로젝트' },
  summary: {
    en: 'An AI emotion-journaling app that helps users put their feelings into words and offers daily rewards to encourage regular reflection.',
    ko: '사용자가 감정을 말로 표현하도록 돕고, 꾸준한 기록을 위해 매일 보상을 주는 AI 감정 저널링 앱입니다.',
  },
  facts: [
    { label: 'role', value: { en: 'UX/UI Designer', ko: 'UX/UI 디자이너' } },
    { label: 'platform', value: { en: 'iOS app', ko: 'iOS 앱' } },
    { label: 'industry', value: { en: 'Healthcare, Wellness', ko: '헬스케어, 웰니스' } },
  ],
  slideLang: 'ko',
  slideTranslations: [],
  slides: [],
  longform: [
    {
      kind: 'cover',
      src: '/images/work/feelie/cover/home.webp',
      width: 404,
      height: 878,
      bg: '#1a1838',
      heading: 'Your pocket-sized listener.',
      alt: { en: 'Feelie', ko: 'Feelie' },
      screens: [
        {
          src: '/images/work/feelie/cover/home.webp',
          alt: {
            en: 'Feelie home screen: Filly, the purple character, with “Tap Filly and tell me how you feel today”, a text field and a camera button.',
            ko: 'Feelie 홈 화면: 보라색 캐릭터 필리와 “필리를 눌러 오늘의 마음을 들려주세요”, 글 입력창과 카메라 버튼.',
          },
        },
        {
          src: '/images/work/feelie/cover/gift.webp',
          alt: {
            en: 'Reward screen: “Congrats! You got a gift!” with a blueberry meringue cookie, “Have a sweet day, like a blueberry meringue”, “Mission complete” and a “Save reward” button.',
            ko: '보상 화면: “축하해요! 선물을 받았어요!”와 블루베리 머랭쿠키, “블루베리 머랭쿠키처럼 오늘도 달콤한 하루 보내요.”, 미션 완료, 리워드 저장하기 버튼.',
          },
        },
      ],
    },
    {
      kind: 'image',
      src: '/images/work/feelie/scroll/00a-overview.webp',
      width: 1920,
      height: 1055,
      bg: '#e7e7f0',
      alt: {
        en: 'Overview — Your Pocket-Sized Listener, Feelie: an AI emotion-diary app that helps users put their feelings into words and, through daily rewards, keep recording and reflecting. Shown with the Feelie app icon beside a clock on a phone home screen, a lemon tart and a blueberry meringue.',
        ko: '개요 — Your Pocket-Sized Listener, Feelie: 사용자가 자신의 감정을 언어로 표현할 수 있도록 돕고, 매일 제공되는 리워드를 통해 꾸준한 감정 기록과 자기 성찰을 유도하는 AI 감정 일기 앱입니다. 휴대폰 홈 화면의 시계 옆 Feelie 앱 아이콘, 레몬 타르트와 블루베리 머랭이 함께 보입니다.',
      },
    },
    {
      kind: 'image',
      src: '/images/work/feelie/scroll/00b-key-findings.webp',
      width: 1920,
      height: 1045,
      bg: '#e7e7f0',
      alt: {
        en: 'Key finding research: Gen Z stress is rising, yet people drop out of mental health apps. Stress and social anxiety by generation — Gen Z 61%, Millennials 53%, Gen X 40%, Boomers+ 28% (SocialSphere, Inc.). Mental health app retention since first use — day 1 100%, day 15 40%, day 30 3%, day 90 34%, 6 months 3.9%, 1 year 10% (Medium, “Why Digital Mental Health Can’t Keep Its Users”).',
        ko: '핵심 리서치: GenZ의 스트레스 지수는 증가하고 있지만, 정신 건강 앱의 이탈율은 늘어나고 있습니다. 세대별 스트레스·사회 불안 — Gen Z 61%, 밀레니얼 53%, Gen X 40%, 베이비붐 이상 28%(SocialSphere, Inc.). 정신 건강 앱 첫 사용 이후 유지율 — 1일 100%, 15일 40%, 30일 3%, 90일 34%, 6개월 3.9%, 1년 10%(Medium, “Why Digital Mental Health Can’t Keep Its Users”).',
      },
    },
    {
      kind: 'image',
      src: '/images/work/feelie/scroll/00c-user-research.webp',
      width: 1920,
      height: 1140,
      bg: '#e7e7f0',
      alt: {
        en: 'User research: interviews with people who have used emotion-journaling apps, through a survey and in-depth interviews, to find problems with existing apps and the services they want. Quotes: “When I’m struggling, I’d like it to feel warm, like talking to a friend.” “I don’t want to spend a lot of time analysing my emotions.” “When a feeling is vague, I want to sum it up in the right word.” “I wish analysing my emotions were as quick and easy as possible.”',
        ko: '유저 리서치: 감정 기록 앱을 경험한 유저들을 대상으로 설문조사와 심층 인터뷰를 진행해, 기존 감정 기록 앱의 문제점과 부가적인 서비스에 대한 니즈를 파악했습니다. “마음이 힘들 때, 친구와 대화하는 듯한 따뜻한 기분이 들었으면 좋겠어요” “감정을 분석하는데 시간을 많이 투자하고 싶지 않아요” “감정이 애매할 때, 그걸 딱 맞는 단어로 정리하고 싶어요.” “감정을 분석하는 과정이 최대한 쉽고 간단했으면 좋겠어요”',
      },
    },
    {
      kind: 'image',
      src: '/images/work/feelie/scroll/01-ux-direction.webp',
      width: 1920,
      height: 888,
      bg: '#181818',
      alt: {
        en: 'UX direction: three core directions that help users understand their emotions and keep recording — 01 emotion labelling, 02 drawing diary analysis and 03 a reward system — each with its key directions and expected effect.',
        ko: 'UX 방향성: 사용자의 감정 이해와 지속적인 기록을 돕는 핵심 UX 방향성 3가지 — 01 감정 라벨링, 02 그림 일기 분석, 03 보상 시스템과 각각의 핵심 방향, 기대 효과.',
      },
    },
    {
      kind: 'image',
      src: '/images/work/feelie/scroll/02-ux-direction-map.webp',
      width: 1920,
      height: 428,
      bg: '#181818',
      alt: {
        en: 'Diagram: the user (emotion recording) reaches Feelie AI (emotional wellness) through understanding emotions (labelling), free expression (drawing diary) and a lasting habit (rewards).',
        ko: '다이어그램: 사용자(감정 기록)가 감정 이해(라벨링), 자유로운 표현(그림 일기), 지속 가능한 습관(보상)을 거쳐 Feelie AI(감정 웰니스 경험)로 이어집니다.',
      },
    },
    {
      kind: 'image',
      src: '/images/work/feelie/scroll/03-emotion-labelling.webp',
      width: 1920,
      height: 419,
      bg: '#e7e7f0',
      alt: {
        en: 'Emotion labelling: turning vague feelings into clear words. The agent learns words from an emotion dictionary and replaces the emotions it detects in a voice recording with precise labels.',
        ko: '감정 라벨링: 애매한 감정을 명확한 단어로 라벨링하여 분석해요. 에이전트가 감정사전의 단어를 학습해, 음성 내용에서 분석한 감정을 정확한 단어로 치환합니다.',
      },
    },
    {
      kind: 'image',
      src: '/images/work/feelie/scroll/04-as-is-to-be.webp',
      width: 1212,
      height: 1232,
      bg: '#e6e7f0',
      scale: 0.9,
      alt: {
        en: 'As-is: heatmaps show that, with complex modals and many options, key actions such as recording and adjusting labels were hard to notice. Goal: simplify so users spot key actions quickly and adjust labels themselves. To-be: from recording to adjusting labels, simpler and more intuitive — 1 start screen, 2 record and analyse by voice, 3 choose and save labels.',
        ko: 'AS-IS: 히트맵에서 복잡한 감정 모듈과 다양한 옵션 때문에 기록·라벨 조정 같은 핵심 행동이 눈에 잘 띄지 않았습니다. 개선 목표: 주요 행동을 빠르게 인지하고 감정 라벨을 직접 조정할 수 있도록 단순화. TO-BE: 감정 기록부터 라벨 조정까지 더 쉽고 직관적으로 — 1 시작 화면, 2 음성 녹음으로 감정 기록·분석, 3 감정 라벨 선택 및 저장.',
      },
    },
    {
      kind: 'image',
      src: '/images/work/feelie/scroll/05-drawing-diary.webp',
      width: 1920,
      height: 1179,
      bg: '#e7e7f0',
      alt: {
        en: 'Drawing diary: users draw how they feel and Feelie analyses today’s emotion from the drawing, shown with the drawing, analysis and resulting emotion-character screens.',
        ko: '그림 일기: 그림으로 오늘의 감정을 표현하면 Feelie가 감정을 분석합니다. 그림 그리기, 분석, 감정 캐릭터 결과 화면이 함께 보입니다.',
      },
    },
    {
      kind: 'image',
      src: '/images/work/feelie/scroll/06-dessert-rewards.webp',
      width: 1920,
      height: 1075,
      bg: '#e7e7f0',
      alt: {
        en: 'Rewards: a random dessert as a gift for each emotion analysis — cards for a lemon tart, blueberry meringue, raspberry cream, mint chocolate cookie, matcha roll cake and chocolate sandwich, each saying “You got a gift!” with a comforting line.',
        ko: '보상: 감정 분석에 대한 보상으로 랜덤 디저트를 선물해요. 레몬 타르트, 블루베리 머랭, 라즈베리 크림, 민트 초코 쿠키, 말차 롤케이크, 초코 샌드 카드에 “선물을 받았어요!”와 위로의 한마디가 담겨 있습니다.',
      },
    },
    {
      kind: 'reward',
      src: '/images/work/feelie/scroll/07-reward-system.webp',
      width: 960,
      height: 1080,
      bg: '#ececf3',
      alt: {
        en: 'Reward system: a random dessert as a reward for emotion labelling and check-ins, offering desserts that comfort how you feel.',
        ko: '보상 시스템: 감정라벨링 분석과 출석에 대한 보상으로, 감정을 위로하는 디저트를 제공합니다.',
      },
      frames: [
        '/images/work/feelie/reward/01.webp',
        '/images/work/feelie/reward/02.webp',
        '/images/work/feelie/reward/03.webp',
        '/images/work/feelie/reward/04.webp',
      ],
      framesAlt: {
        en: 'Looping reward flow on a phone: “A special reward is ready!” with a lucky-draw machine, a short loading bar, “You got a gift!” with a blueberry meringue cookie, then “Today’s dessert is saved.”',
        ko: '휴대폰에서 반복되는 보상 흐름: “특별한 리워드를 준비했어요!” 럭키드로우 화면, 로딩 바, 블루베리 머랭쿠키와 함께 “선물을 받았어요!”, 그리고 “오늘의 디저트를 저장했어요”.',
      },
    },
  ],
  next: { title: 'Proteams', href: '/work/proteams/' },
};

export const proteams: CaseStudy = {
  slug: 'proteams',
  title: 'Proteams',
  context: { en: 'B2B HR Platform', ko: 'B2B HR 플랫폼' },
  summary: {
    en: 'A B2B talent platform that connects businesses with skilled freelancers and specialist teams, from finding talent to managing contracts and invoices.',
    ko: '기업과 숙련된 프리랜서·전문 팀을 연결하고, 인재 탐색부터 계약·인보이스 관리까지 지원하는 B2B 인재 플랫폼입니다.',
  },
  facts: [
    { label: 'role', value: { en: 'UX/UI Designer', ko: 'UX/UI 디자이너' } },
    { label: 'platform', value: { en: 'B2B web app', ko: 'B2B 웹 앱' } },
    { label: 'industry', value: { en: 'HR, Recruitment', ko: 'HR, 채용' } },
  ],
  slideLang: 'ko',
  slideTranslations: [],
  slides: [
    slide(
      '01-cover.webp',
      'Proteams — Dashboard UX/UI Renewal & SOW Automation. Web, UX/UI, 100%, 8 weeks. Proteams is a B2B talent platform that connects businesses with specialist freelancers and teams. Shown with the renewed client dashboard: Find Talent, Jobs Summary, KPI Summary and Updates.',
      'Proteams — 대시보드 UXUI 리뉴얼 & SOW 자동화. 웹, UX/UI, 기여도 100%, 8주. Proteams는 기업과 전문 프리랜서·팀을 연결하는 B2B 인재 플랫폼입니다. 리뉴얼된 클라이언트 대시보드(Find Talent, Jobs Summary, KPI Summary, Updates)가 함께 보입니다.',
    ),
    slide(
      '02-two-projects.png',
      'Two projects: Project 01, the B2B dashboard renewal, and Project 02, SOW contract extension automation, each shown with its screen.',
      '두 개의 프로젝트: PROJECT 01 B2B 대시보드 리뉴얼과 PROJECT 02 SOW 계약 연장 자동화를 각 화면과 함께 소개합니다.',
    ),
    slide(
      '03-as-is-heatmap.png',
      'As-is analysis: a heatmap checks whether core tasks stand out on the old dashboard. Attention went to the KPI summary, the logo, the keyword search title, the search button, the support person’s photo and pending approvals. Problems: core tasks such as posting a job and finding talent had low visibility, expiring contracts could not be seen, and Support was over-emphasised. To-be hierarchy: search, job summary, KPI summary, invoices this month, pending approvals, top navigation, then support.',
      '기존 분석: 히트맵으로 기존 대시보드에서 핵심 업무가 눈에 띄는지 확인했습니다. 시선은 KPI Summary, 상단 로고, Keyword Search 제목, 검색 버튼, Support 인물 사진, Pending Approvals에 집중됐습니다. 문제점은 채용 공고 등록·인재 찾기 같은 핵심 업무의 낮은 노출도, 만료 예정 계약 확인 불가, Support의 과도한 강조였고, 새 위계는 검색, Job Summary, KPI Summary, Invoices this Month, Pending Approvals, 상단 내비게이션, Support 순입니다.',
    ),
    slide(
      '04-dashboard-solution.png',
      'Solution: core tasks come first on the dashboard. As-is versus to-be: a job-post card and call to action now sit at the top left to emphasise HR users’ main task, a Contracts Expiring card adds an entry point to SOW renewal, and Support moves into a header icon with a customer support pop-over.',
      '대시보드에서 핵심 업무가 먼저 보이게 해요. 기존과 개선안 비교: 채용 공고 등록 카드와 CTA를 왼쪽 상단에 배치해 HR 사용자의 핵심 업무를 강조하고, Contracts Expiring 카드로 SOW 진입점을 추가했으며, Support는 상단 아이콘과 고객 지원 팝오버로 옮겨 정보 위계를 재구성했습니다.',
    ),
    slide(
      '05-sow-automation.png',
      'Project 02 highlighted: SOW contract extension automation, shown with the SOW Extension screen and its live document preview.',
      'PROJECT 02 강조: SOW 계약 연장 자동화. SOW Extension 화면과 실시간 문서 미리보기가 보입니다.',
    ),
    slide(
      '06-sow-user-flow.jpg',
      'SOW contract extension user flow. Alongside the dashboard renewal, a new SOW (scope of work) automation feature handles clients’ contract extensions: start from email or the dashboard, decide whether to extend, then enter contract terms, project overview and milestones/deliverables and review the signature request, with a loop back to edit if anything is wrong. Once signed, the document is downloaded and e-signed; if not, it is held for edits.',
      'SOW 계약 연장 유저 플로우. 대시보드 리뉴얼과 함께 클라이언트의 계약 연장 프로세스를 자동화하는 SOW(Scope of Work) 자동화 기능을 신설했습니다. 이메일 또는 대시보드에서 시작해 계약 연장 여부를 정하고, 계약 조건, 프로젝트 개요, 마일스톤/산출물을 입력한 뒤 서명 요청을 검토하며, 문제가 있으면 정보를 수정해 재검토합니다. 서명하면 문서 다운로드 후 전자 서명, 아니면 서명을 보류하고 내용을 수정합니다.',
    ),
    slide(
      '07-sow-live-preview.png',
      'Edit the contract while seeing the document in real time. Project name, service location (remote, hybrid, onsite) and the estimated contract period are set in a compact form on the left and reflected straight away in the SOW document preview on the right. Includes a summarised example of the prompt given to Figma AI.',
      '실시간으로 문서를 보면서 계약 내용을 편집할 수 있어요. 프로젝트 명칭, 서비스 수행 장소(원격/하이브리드/온사이트), 예상 계약 기간을 왼쪽의 좁힌 입력 폼에서 설정하면 오른쪽 SOW 문서 미리보기에 바로 반영됩니다. Figma AI에 전달한 프롬프트 예시(요약본)도 함께 보입니다.',
    ),
    slide(
      '08-milestones-signature.png',
      'Confirm milestones and budget, through to the signature request. As-is, amounts were entered by hand for each project; to-be: enter budgets, check the auto-calculated total, finalise the document and request signatures. The final screen offers DOCX and PDF downloads and a signature request by email, beside the final contract preview. Includes a summarised Figma AI prompt example.',
      '마일스톤 및 예산을 확정하고 서명 요청까지 이어가요. 기존에는 프로젝트별 금액을 수동으로 기입했지만, 개선안에서는 예산 입력 → 자동 합계 확인 → 문서 확정 → 서명 요청으로 이어집니다. 최종 화면에서는 DOCX·PDF 다운로드와 이메일 서명 요청 버튼, 최종 계약서 미리보기를 제공합니다. Figma AI 프롬프트 예시(요약본)도 함께 보입니다.',
    ),
    slide(
      '09-design-system.png',
      'Design system rebuilt on Proteams’ corporate visual identity. Typography in Roboto, from Display 48px down to Caption 12px; colours grouped into status (success, warning, error, info), action (primary and secondary states, primary #0054FE) and neutral (strong #101828 to surface #FFFFFF).',
      'Proteams의 CVI를 바탕으로 UX/UI 디자인 시스템을 재정립했습니다. Roboto 기반 Display 48px부터 Caption 12px까지의 타입 스케일과, 상태(Success, Warning, Error, Info)·액션(Primary #0054FE 및 Secondary 상태)·중립(Strong #101828부터 Surface #FFFFFF) 역할별 컬러를 정리했습니다.',
    ),
  ],
  next: { title: 'DELLI AI', href: '/work/delli-ai/' },
};

export const delliAi: CaseStudy = {
  slug: 'delli-ai',
  title: 'DELLI AI',
  context: { en: 'DELLI Ltd', ko: 'DELLI Ltd' },
  summary: {
    en: 'A landing page redesign for DELLI AI, the AI teammate that runs wholesale orders for independent makers: clearer messaging, real product UI, and calls to action that stand out.',
    ko: '독립 메이커의 도매 주문을 처리하는 AI 팀메이트, DELLI AI의 랜딩 페이지 리디자인입니다. 더 명확한 메시지, 실제 제품 UI, 눈에 띄는 CTA를 담았습니다.',
  },
  facts: [
    { label: 'role', value: { en: 'UX/UI Designer', ko: 'UX/UI 디자이너' } },
    { label: 'platform', value: { en: 'Responsive web', ko: '반응형 웹' } },
    { label: 'industry', value: { en: 'Wholesale, E-commerce', ko: '도매, 이커머스' } },
  ],
  slideLang: 'ko',
  slideTranslations: [],
  slides: [
    slide(
      '01-hero-analysis.webp',
      'As-is analysis: a hero with scattered visual hierarchy. Heatmaps of the original landing page show attention spread across the busy food photo instead of the headline, and the Book a Demo button drew only about 1% of attention. Problems: attention split away from the core message, low visibility of the main call to action, and weak hierarchy between sections, so the flow from problem to solution was unclear.',
      '기존 분석: 헤드라인에 시각적 위계가 분산된 히어로. 히트맵에서 시선이 헤드라인보다 복잡한 음식 사진 전반으로 분산되었고, Book a Demo 버튼의 주목도는 약 1%에 그쳤습니다. 문제점은 핵심 메시지에 분산된 시선, 주요 CTA의 낮은 시각적 주목도, 콘텐츠 간 시각적 위계 부족으로 문제 인식에서 솔루션 이해로 이어지는 흐름이 불명확했다는 점입니다.',
    ),
    slide(
      '02-hero-redesign.webp',
      'Hero redesign: clearer core message and stronger calls to action. The new hero reads "The teammate who runs your wholesale", highlighting "teammate" to explain the product on the first screen. Try now and Book a demo use the high-contrast brand colour and larger size, and a row of customer brand logos adds trust.',
      '핵심 메시지 개선 및 CTA 주목도를 향상시킨 히어로. “The teammate who runs your wholesale”에서 teammate를 강조해 제품의 역할을 첫 화면에서 전달하고, 배경과 대비가 높은 브랜드 컬러와 크기로 Try now와 Book a demo를 강조했으며, 고객 브랜드 로고로 신뢰 요소를 더했습니다.',
    ),
    slide(
      '03-user-flow.png',
      'DELLI AI user flow. Designed so users frustrated with order management understand the core features and move naturally to a demo or trial: from the hero, users either scroll through the introduction, core features, how it works and trust signals to a call to action, or act straight away — Try now leads to email sign-in, Book a demo leads to a calendar booking.',
      'DELLI AI 유저 플로우. 주문 관리에 불편을 느낀 사용자가 핵심 기능을 이해하고 데모 예약과 체험으로 자연스럽게 이어지도록 설계했습니다. 히어로에서 스크롤하며 소개, 핵심 기능, 사용 흐름, 신뢰 형성을 거쳐 CTA로 이어지거나, 바로 Try now(이메일 로그인) 또는 Book a demo(캘린더 예약)를 선택합니다.',
    ),
    slide(
      '04-features.png',
      'Features that show the real AI. Text-heavy feature descriptions were replaced with real usage examples. A KPI band, "Hours back. Revenue up.", shows 90% less order admin, 15% more revenue, 24/7 reporting and 0 stockouts, and an inventory screen shows the AI forecast and a stock transfer being approved.',
      '실제 AI 기능을 보여주는 피처. 텍스트 위주의 기능 설명을 실제 사용 예시로 시각화했습니다. “Hours back. Revenue up.” KPI 영역(주문 관리 90% 감소, 매출 15% 증가, 24/7 리포팅, 품절 0)과 AI 수요 예측·재고 이동 승인 화면을 보여줍니다.',
    ),
    slide(
      '05-how-it-works.png',
      'How it works, step by step, from connecting email to automatic order processing. "Live in 5 minutes. Nothing to migrate." Three steps — connect your email, ask DELLI AI to do the rest, start processing orders — shown next to integration and AI chat examples, with text colour following the active step and contrasting Try now and Book a demo buttons.',
      '이메일 연결부터 자동 주문 처리까지, 단계별 DELLI AI 작동 방식. “Live in 5 minutes. Nothing to migrate.” 이메일 연결, DELLI AI에게 나머지 맡기기, 주문 처리 시작의 3단계를 외부 서비스 연동 화면과 AI 대화 예시와 함께 배치하고, 단계에 따라 텍스트 색을 바꿔 흐름을 강조했으며 대비되는 CTA로 체험과 데모 예약을 유도합니다.',
    ),
    slide(
      '06-story.webp',
      'Interview and story: showing DELLI’s value through real customer experiences and the brand story. Customer quotes in cards of different sizes, such as "10 hours of admin back every week", category tiles for every consumer brand, and a community section, "The community is the story", telling how DELLI grew from a marketplace into an operating system.',
      '실제 사용자 경험과 브랜드 이야기로 DELLI의 가치를 보여주는 섹션. 다양한 크기의 카드로 고객 후기(“매주 10시간의 관리 업무 절약”)를 구성하고, 소비재 카테고리 타일과 “The community is the story” 커뮤니티 섹션으로 마켓플레이스에서 운영 시스템으로 성장한 이야기를 전합니다.',
    ),
    slide(
      '07-mobile.png',
      'Mobile responsive design. The core landing content is rearranged for small screens so the hierarchy still flows naturally: the hero, the KPI band, customer stories and the WhatsApp section shown on phone screens.',
      'DELLI AI 모바일 반응형 설계. 핵심 랜딩 콘텐츠를 모바일 환경에 맞게 재구성해 작은 화면에서도 정보 위계가 자연스럽게 이어지도록 했습니다. 히어로, KPI 영역, 고객 이야기, WhatsApp 섹션이 휴대폰 화면에 보입니다.',
    ),
    slide(
      '08-design-system.png',
      'DELLI design system. Built on DELLI’s existing system, with brand colour applied to calls to action and typography unified in Franklin Gothic ATF. Colour tokens include text primary #121212, surface canvas #FBFAF5, action primary chartreuse #DCD400, error red #E90F0C and info blue #365EDD; type tokens run from 96px display down to 16px subtitle in bold and regular.',
      'DELLI 디자인 시스템. 기존 디자인 시스템을 기반으로 브랜드 컬러를 CTA 버튼 등에 적용하고 타이포그래피를 Franklin Gothic ATF로 통일했습니다. 컬러 토큰(텍스트 #121212, 캔버스 #FBFAF5, 주요 액션 #DCD400, 오류 #E90F0C, 정보 #365EDD)과 96px 디스플레이부터 16px 서브타이틀까지의 타이포그래피 토큰을 정리했습니다.',
    ),
  ],
  next: { title: 'Dear X,', href: '/work/dear-x/' },
};

export const dearX: CaseStudy = {
  slug: 'dear-x',
  title: 'Dear X,',
  context: { en: 'Personal Project', ko: '개인 프로젝트' },
  summary: {
    en: 'While studying in the UK, I wanted to send my mum something personal for Mother’s Day. I remembered how she used to coax me into solving maths problems with chocolate. One day, she showed me how an equation could draw a heart. “What’s so beautiful about maths?” I thought.\n\nAs she read the interactive letter with her mobile, the equation traced a heart on her screen, just as she’d once drawn one for me. What moves me to tears now is how patiently she kept finding little ways to share something she loved with me.',
    ko: '영국에서 공부하던 중, 어버이날에 엄마에게 특별한 선물을 보내고 싶었습니다. 어릴 적 엄마가 초콜릿으로 달래 가며 수학 문제를 풀게 하던 기억이 떠올랐습니다. 어느 날 엄마는 방정식으로 하트를 그릴 수 있다는 걸 보여 주었죠. 그때 저는 “수학이 뭐가 그렇게 아름답다는 거지?” 하고 생각했습니다.\n\n엄마가 휴대폰으로 인터랙티브 편지를 읽는 동안, 방정식이 화면 위에 하트를 그려 냈습니다. 예전에 엄마가 저에게 그려 주었던 것처럼요. 지금 저를 울컥하게 하는 건, 엄마가 좋아하는 것을 저와 나누기 위해 얼마나 끈기 있게 작은 방법들을 찾아 주었는지입니다.',
  },
  facts: [
    { label: 'tool', value: { en: 'p5.js, Claude', ko: 'p5.js, Claude' } },
    { label: 'platform', value: { en: 'Web', ko: '웹' } },
  ],
  embed: {
    src: '/embeds/dear-x.html',
    title: {
      en: 'Dear Mom — an animated letter: an envelope opens and a heart equation draws itself on graph paper while chocolates fall',
      ko: 'Dear Mom — 봉투가 열리고, 초콜릿이 떨어지는 모눈종이 위에 하트 방정식이 그려지는 애니메이션 편지',
    },
    aspect: '16 / 10',
  },
  video: {
    src: '/media/dear-x-recording.mp4',
    width: 500,
    height: 1080,
    label: {
      en: 'Screen recording: opening the Dear Mom letter on an iPhone',
      ko: '화면 녹화: 아이폰에서 Dear Mom 편지를 여는 모습',
    },
  },
  gallery: [
    {
      src: '/images/work/dear-x/01-childhood.jpg',
      width: 1179,
      height: 861,
      alt: {
        en: 'Ejae as a little girl in a striped T-shirt and blue crab-shaped toy sunglasses, making a peace sign.',
        ko: '줄무늬 티셔츠에 파란 꽃게 모양 장난감 선글라스를 쓰고 브이를 하는 어린 시절의 이재.',
      },
      caption: { en: 'Me as a child', ko: '어린 시절의 나' },
    },
    {
      src: '/images/work/dear-x/02-chocolate.jpg',
      width: 1178,
      height: 803,
      alt: {
        en: 'An advert for Meiji Apollo strawberry chocolates: cone-shaped pink and brown chocolates surrounded by strawberries.',
        ko: '메이지 아폴로 딸기 초콜릿 광고. 딸기 사이로 분홍색과 갈색의 원뿔 모양 초콜릿이 보입니다.',
      },
      caption: {
        en: 'The strawberry chocolate Mom used to win me over to maths',
        ko: '엄마가 수학을 가르칠 때 쓰던 딸기 초콜릿',
      },
    },
    {
      src: '/images/work/dear-x/03-moms-reply.webp',
      width: 923,
      height: 2000,
      alt: {
        en: 'A chat with Mom on Parents’ Day: the letter video and the poem “Dear mom…”, written while drawing the heart equation, and Mom replying that she was really touched.',
        ko: '어버이날 엄마와의 대화: 편지 영상과 하트 방정식을 그리며 쓴 시 “Dear mom…”을 보내자, 엄마가 “우와~~엄마 완전 감동했어^^”라고 답한 화면.',
      },
      caption: { en: 'Mom’s reply', ko: '엄마의 답장' },
    },
  ],
  slideLang: 'en',
  slideTranslations: [],
  slides: [],
  next: { title: 'Pocket Pod', href: '/work/pocket-pod/' },
};

export const pocketPod: CaseStudy = {
  slug: 'pocket-pod',
  title: 'Pocket Pod',
  context: { en: 'Audio Finance Learning App', ko: '오디오 기반 금융 학습 앱' },
  summary: {
    en: 'An audio-based finance learning app for beginner investors. An investment IQ quiz finds your level, podcasts matched to it teach the basics like listening to the radio, and 1:1 mentoring connects you with a senior investor — designed with an AI workflow across Claude Code, ChatGPT and Figma AI.',
    ko: '투자 입문자를 위한 오디오 기반 금융 학습 앱입니다. 투자 감각 IQ 테스트로 수준을 확인하고, 라디오를 듣듯 레벨에 맞는 팟캐스트로 기초를 배우며, 시니어 투자 멘토와 1:1로 연결됩니다. Claude Code, ChatGPT, Figma AI를 활용한 AI 워크플로로 설계했습니다.',
  },
  facts: [
    { label: 'role', value: { en: 'UX/UI Designer', ko: 'UX/UI 디자이너' } },
    { label: 'platform', value: { en: 'iOS app', ko: 'iOS 앱' } },
    { label: 'industry', value: { en: 'Finance, Education', ko: '금융, 교육' } },
    { label: 'tool', value: { en: 'Figma, Claude Code, ChatGPT', ko: 'Figma, Claude Code, ChatGPT' } },
  ],
  slideLang: 'ko',
  slideTranslations: [],
  slides: [
    slide(
      '01-cover.webp',
      'Pocket Pod: a hand holding a phone showing the Pocket Pod app’s launch screen, in front of large “POCKET POD” lettering on a deep navy background.',
      'Pocket Pod: 짙은 네이비 배경의 큰 “POCKET POD” 글자 앞에서, 손에 든 휴대폰에 Pocket Pod 앱 시작 화면이 보입니다.',
    ),
    slide(
      '02-insight.webp',
      'Insight: an audio-based finance learning app for beginner investors. Survey: 45.5% said they hesitate to invest in stocks for fear of losses. Expert interview: policy changes affecting the stock market were named as a source of anxiety. Finance podcast comparison (Bloomberg, We Study Billionaires): so much information and so little fun that picking a first episode is hard. How might we help beginners start studying at their own level without fear? User journey: investment sense test, then audio learning by level, then 1:1 investment mentoring.',
      '인사이트: 투자 입문자를 위한 오디오 기반 금융 학습 앱. 설문 응답 45.5%가 손실이 두려워 주식 투자를 망설인다고 답했고, 전문가 인터뷰에서는 정책 변화가 주식 시장에 미치는 영향도 불안 요인으로 꼽혔습니다. 금융 팟캐스트(Bloomberg, We Study Billionaires)는 정보가 많고 재미 요소가 떨어져 첫 에피소드를 고르기 어렵습니다. 어떻게 하면 투자 입문자가 두려워하지 않고 자신의 수준에 맞는 공부를 부담 없이 시작할 수 있을까? 유저 저니: 투자 감각 테스트 → 레벨별 오디오 학습 → 1:1 투자 멘토링.',
    ),
    slide(
      '03-onboarding-ai-workflow.webp',
      'AI workflow: explore the app’s main features, then log in. Onboarding screens explain Pocket Pod’s services before login and sign-up: start investing safely with an investment-sense test and podcasts, and begin 1:1 mentoring matched to the stocks you’re interested in, followed by the login screen. The workflow: prompting Claude Code with images and a design guide, reviewing the UI with ChatGPT, and refining interface details with Figma AI.',
      'AI 워크플로: 앱의 주요 기능을 살펴보고 로그인해요. 로그인·회원 가입 전 온보딩에서 Pocket Pod의 서비스(투자 감각 테스트 후 팟캐스트 시청, 관심 종목 기반 1:1 멘토 매칭)를 설명하고 로그인 화면으로 이어집니다. Claude Code에 이미지와 디자인 가이드를 프롬프팅하고, ChatGPT로 UI를 검토한 뒤, Figma AI로 인터페이스 디테일을 수정했습니다.',
    ),
    slide(
      '04-investment-iq-quiz.webp',
      'Solution: check your investment sense with a quiz built from AI prompts. Investment IQ has three levels — gamma, beta and alpha. Users answer quiz questions such as “What is the safest way to invest?” to test their knowledge, then level up to Beta and Alpha like a game.',
      '솔루션: AI 프롬프트로 만든 퀴즈로 투자 감각을 확인해요. 투자 IQ를 감마·베타·알파 세 레벨로 구성해, 사용자가 “가장 안전한 투자 방법은?” 같은 퀴즈를 풀며 투자 상식을 확인하고 게임처럼 베타, 알파 레벨로 승급할 수 있도록 설계했습니다.',
    ),
    slide(
      '05-podcast-mentoring.webp',
      'Solution: podcasts recommended by investment knowledge level, so users can learn the basics as comfortably as listening to the radio, shown with the home screen and the episode player; and 1:1 tailored investment mentoring, where users get feedback from a senior mentor matched to their level, shown with mentor recommendations and a chat.',
      '솔루션: 투자 상식 난이도에 따른 추천 팟캐스트로 라디오를 듣듯 편하고 재미있게 투자 기초를 배울 수 있습니다(홈 화면과 에피소드 플레이어). 1:1 맞춤형 투자 멘토링에서는 자신의 레벨에 맞게 매칭된 시니어 멘토에게 투자 피드백을 받을 수 있습니다(멘토 추천과 대화 화면).',
    ),
  ],
  next: { title: 'Feelie', href: '/work/feelie/' },
};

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
  next?: { title: string; href: string };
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
  slideLang: 'en',
  slideTranslations: [],
  slides: [
    slide(
      '01-overview.png',
      'Feelie AI is an emotion journaling app that helps users put their feelings into words and offers daily rewards to encourage regular reflection. Shown with the app icon on an iPhone home screen and its icon variations.',
      'Feelie AI는 사용자가 감정을 말로 표현하도록 돕고, 꾸준한 기록을 위해 매일 보상을 주는 감정 저널링 앱입니다. iPhone 홈 화면의 앱 아이콘과 아이콘 변형이 함께 보입니다.',
    ),
    slide(
      '02-research.png',
      'Key finding research: Gen Z stress and journaling drop-off. More than 60% of Gen Z respondents reported significant stress and anxiety (Gen Z 61%, Millennials 53%, Gen X 40%, Boomers 28%; source SocialSphere, Inc.). Retention in mental health apps falls from 100% on day 1 to 3% by day 30 and about 10% after a year, because users lack time, find it takes too much effort, or see little immediate benefit.',
      '핵심 리서치: Z세대의 스트레스와 저널링 이탈. Z세대 응답자의 60% 이상이 심한 스트레스와 불안을 겪는다고 답했습니다(Z세대 61%, 밀레니얼 53%, X세대 40%, 베이비붐 28%, 출처 SocialSphere). 멘탈 헬스 앱 리텐션은 1일차 100%에서 30일차 3%, 1년 후 약 10%로 떨어지며, 시간 부족과 노력 부담, 즉각적인 효과 부족이 원인입니다.',
    ),
    slide(
      '03-interviews.png',
      'User interviews on the emotion-archiving experience. Users wanted it to feel warm, like talking to a friend; did not want to spend a lot of time analysing their feelings; wanted help putting unclear emotions into the right words; and wanted the process to be really simple so they could stay consistent.',
      '사용자 인터뷰: 감정 기록 경험. 사용자들은 친구와 대화하듯 따뜻하길 원했고, 감정 분석에 시간을 많이 쓰고 싶어 하지 않았으며, 모호한 감정을 알맞은 말로 표현하는 데 도움을 원했고, 꾸준히 할 수 있도록 과정이 아주 간단하길 바랐습니다.',
    ),
    slide(
      '04-findings.webp',
      'Interview insights synthesised into three key findings that shaped the app, shown as three screens: Detected Emotions, Today’s Emotion (“You are feeling Sluggish”), and Daily reward ready.',
      '인터뷰 인사이트를 앱 설계에 반영한 세 가지 핵심 발견으로 정리했습니다. 감지된 감정, 오늘의 감정(“You are feeling Sluggish”), 데일리 보상 준비 화면이 함께 보입니다.',
    ),
    slide(
      '05-label-emotions.webp',
      'Label Your Emotions. Emotion labelling helps users put vague feelings into words. As-is heatmaps showed warning pop-ups drew attention away from the main action and users took longer than expected to add or remove labels. The to-be flow records the user’s mood by voice, then lets them press and hold an AI-suggested label to remove it.',
      '감정 라벨링. 모호한 감정을 말로 표현하도록 돕습니다. 기존 화면의 히트맵에서는 경고 팝업이 주요 행동에서 시선을 빼앗았고, 라벨을 추가하거나 지우는 방법을 찾는 데 시간이 걸렸습니다. 개선안은 음성으로 기분을 기록하고, AI가 제안한 라벨을 길게 눌러 삭제할 수 있게 했습니다.',
    ),
    slide(
      '06-scan-your-mood.webp',
      'Scan Your Mood. When it’s hard to put feelings into words, users can draw them instead: tapping the camera icon scans an illustration, Feelie AI looks for emotional cues in the drawing, and Today’s Emotion shows a simple label and emoji at a glance.',
      '스캔 유어 무드. 감정을 말로 표현하기 어려울 때는 그림으로 그릴 수 있습니다. 카메라 아이콘으로 그림을 스캔하면 Feelie AI가 그림 속 감정 단서를 찾고, 오늘의 감정 화면에서 간단한 라벨과 이모지로 보여줍니다.',
    ),
    slide(
      '07-reward-system.webp',
      'Reward System. After Feelie labels their emotions and asks for feedback, users tap a lucky draw to receive a comforting virtual dessert, such as a blueberry meringue, which is saved in My Gift.',
      '보상 시스템. 감정 라벨링과 피드백 후 럭키 드로우를 누르면 블루베리 머랭 같은 위로의 가상 디저트를 받고, 모든 보상은 My Gift에 저장됩니다.',
    ),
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
  slideLang: 'en',
  slideTranslations: [],
  slides: [
    slide(
      '01-overview.png',
      'B2B HR Platform, Proteams. Proteams is a B2B talent platform that connects businesses with skilled freelancers and specialist teams. It helps businesses deliver projects and scale their teams, from finding talent to managing contracts and invoices. Three services: Managed Projects, from assembling the right team to delivering the project; Staff Augmentation, bringing in specialist expertise when needed; and Talent Bench, a pool of talent for ongoing staffing needs. Shown with the redesigned client dashboard on a desktop monitor.',
      'B2B HR 플랫폼 Proteams. 기업과 숙련된 프리랜서·전문 팀을 연결하는 B2B 인재 플랫폼으로, 인재 탐색부터 계약·인보이스 관리까지 프로젝트 수행과 팀 확장을 돕습니다. 매니지드 프로젝트, 스태프 증강, 탤런트 벤치의 세 가지 서비스와 리디자인된 클라이언트 대시보드가 데스크톱 모니터에 보입니다.',
    ),
    slide(
      '02-dashboard-analysis.png',
      'As-is analysis. Client dashboard: unclear information hierarchy. Heatmaps showed the support section drew significant attention, ahead of key hiring actions. Three problems: key hiring actions such as posting a job and finding talent had low visual prominence; contract expirations were missing from the dashboard; and the support card took up too much space. The solution reorganises the dashboard around core hiring tasks, in this order: search field and button, job summary, KPI summary, invoices this month, pending approvals, top navigation, and support or email area.',
      '기존 분석: 클라이언트 대시보드의 불명확한 정보 위계. 히트맵에서 핵심 채용 행동보다 지원(Support) 영역에 시선이 몰렸습니다. 문제점은 공고 등록·인재 탐색 같은 핵심 행동의 낮은 시각적 비중, 계약 만료 정보의 부재, 지나치게 큰 지원 카드였습니다. 해결책으로 검색, 공고 요약, KPI 요약, 이번 달 인보이스, 승인 대기, 상단 내비게이션, 지원·이메일 영역 순으로 대시보드를 재구성했습니다.',
    ),
    slide(
      '03-job-post.png',
      'Problem to solution: Continue with a Job Post. In the as-is dashboard the Post a Job and Talent Bench buttons were hard to spot, and users could not find how freelancer employment works on Proteams. The to-be dashboard adds a prominent Post a Job button so users can see where to start, and an Access Talent in 3 Easy Steps infographic: screening and evaluations by the Proteams talent team, review and interview shortlisted candidates, then select and onboard to your project team.',
      '문제에서 해결로: 공고 등록 이어가기. 기존 대시보드에서는 Post a Job과 Talent Bench 버튼이 눈에 띄지 않았고, 프리랜서 고용 과정을 이해하기 어려웠습니다. 개선안은 시작 지점을 알 수 있는 눈에 띄는 Post a Job 버튼과 “3단계로 인재 확보” 인포그래픽(Proteams 팀의 스크리닝·평가, 후보 검토·인터뷰, 선택 및 온보딩)을 추가했습니다.',
    ),
    slide(
      '04-sow-user-flow.png',
      'User journey map: SOW extension user flow. A new Scope of Work feature automates contract extension for clients. From an email notification or the dashboard, the client chooses to extend the SOW, then moves through contract terms, project overview, milestones and deliverables, and signature review, editing information at any step. They can then download the documents and e-sign to complete.',
      '사용자 여정 지도: SOW 연장 플로우. 고객의 계약 연장을 자동화하는 SOW 기능을 새로 도입했습니다. 이메일 알림이나 대시보드에서 시작해 계약 조건, 프로젝트 개요, 마일스톤·산출물, 서명 검토를 거치며 언제든 정보를 수정할 수 있고, 문서 다운로드와 전자 서명으로 완료됩니다.',
    ),
    slide(
      '05-sow-signatures.png',
      'SOW workflow: extend an SOW and request signatures. A live document preview lets clients confirm how the terms they enter appear in the SOW. Start the SOW extension by entering details for the client company and the staffing provider; the live preview lets clients spot and correct errors as they type, avoiding repeated rounds of downloading, reviewing and editing. Once finalised, clients download the SOW as DOC or PDF and send it for signature by email or an external e-signature service such as DocuSign.',
      'SOW 워크플로: SOW 연장과 서명 요청. 실시간 문서 미리보기로 입력한 조건이 SOW에 어떻게 반영되는지 바로 확인할 수 있어, 다운로드·검토·수정을 반복하지 않고도 입력 중에 오류를 고칠 수 있습니다. 완료 후 DOC 또는 PDF로 내려받아 이메일이나 DocuSign 같은 전자 서명 서비스로 서명을 요청합니다.',
    ),
    slide(
      '06-live-preview.png',
      'Project overview: edit contract details with a live document preview. Clients enter the project name, choose where the work happens (remote, hybrid or onsite) and set estimated start and completion dates. Dropdowns keep the form compact and give the document preview more space, and the SOW updates as clients type so they can review changes immediately.',
      '프로젝트 개요: 실시간 문서 미리보기로 계약 정보 수정. 프로젝트 이름, 근무 형태(원격·하이브리드·출근), 예상 시작·종료일을 입력합니다. 드롭다운으로 폼을 간결하게 유지해 미리보기 공간을 넓혔고, 입력하는 즉시 SOW가 업데이트되어 변경 사항을 바로 확인할 수 있습니다.',
    ),
    slide(
      '07-milestones.png',
      'Milestones and deliverables: set a budget for each milestone. Clients choose a daily rate, an hourly rate or a fixed amount for each milestone, the total budget is calculated automatically as milestones are added, and an Add Milestone button keeps the form compact by adding fields only when needed. The SOW preview shows the compensation table with the total.',
      '마일스톤·산출물: 마일스톤별 예산 설정. 마일스톤마다 일급, 시급 또는 고정 금액을 선택하고, 마일스톤을 추가하면 총예산이 자동으로 계산됩니다. Add Milestone 버튼으로 필요할 때만 필드를 추가해 폼을 간결하게 유지하며, SOW 미리보기에 보상 표와 합계가 표시됩니다.',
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
  next: { title: 'Feelie', href: '/work/feelie/' },
};

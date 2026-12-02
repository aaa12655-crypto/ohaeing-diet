/* TOEIC Part 5 문법 정리 — 10개 카테고리 x (핵심 기초 + 900+ 고득점 함정) */
window.P5_GRAMMAR = [
  {
    type: "tense",
    emoji: "⏳",
    name: "시제·태",
    basic: [
      { t: "단순 현재 vs 현재진행", b: "습관·반복·일반 사실은 현재, 지금 이 순간 진행 중은 현재진행.<br>Every Friday the office <b>is cleaned</b>. / She <b>is reviewing</b> the file now." },
      { t: "현재완료 (have/has + p.p.)", b: "since + 과거 시점, for + 기간, so far, recently, over the past ~ years와 함께.<br>We <b>have worked</b> with them <b>since 2019</b>." },
      { t: "과거 vs 과거진행", b: "과거의 한 시점에 진행 중이던 일은 was/were + -ing, 이를 끊은 사건은 과거형.<br>While I <b>was preparing</b> the report, the power <b>went</b> out." },
      { t: "미래 표현", b: "next week, tomorrow, by 2027 등 미래 시점 + 예정된 일은 will / be going to.<br>The board <b>will review</b> it at next week's meeting." },
      { t: "수동태 공식", b: "be + p.p. 로 '~되다'. 주어가 동작의 대상이면 반드시 수동.<br>The shipment <b>was delivered</b> yesterday. / The form must <b>be signed</b>." }
    ],
    high: [
      { t: "미래완료 by the time + 현재시제", b: "by the time + 현재시제 = 미래의 기준 시점 → 주절은 will have + p.p.<br>By the time the auditors <b>arrive</b>, we <b>will have completed</b> the audit." },
      { t: "미래완료진행 (for + 기간)", b: "미래의 어떤 시점까지 '얼마 동안 계속'하고 있을 때 will have been + -ing.<br>By next month, she <b>will have been working</b> here <b>for</b> ten years." },
      { t: "조동사 뒤 수동 · must be p.p.", b: "must/can/should + be + p.p. 형태. 계약서·서류 등 대상 주어가 나오면 수동을 먼저 의심.<br>The contract must <b>be signed</b> by both parties." },
      { t: "과거완료 = 과거보다 더 과거", b: "주절이 과거(said, found 등)이고 종속절이 그보다 앞서면 had + p.p. the previous day, already가 단서.<br>He said he <b>had inspected</b> the inventory the previous day." },
      { t: "be expected/required to be p.p.", b: "to부정사 안에서도 수동이 필요. '~될 것으로 예상된다/요구된다'.<br>The equipment is expected <b>to be repaired</b> within two days." }
    ]
  },
  {
    type: "agree",
    emoji: "🧮",
    name: "주어·동사 수일치",
    basic: [
      { t: "of 앞 명사가 진짜 주어", b: "The list <b>of participants</b> <b>is</b> posted. / The number <b>of</b> complaints <b>has</b> increased." },
      { t: "each / every / one of → 단수", b: "<b>Each</b> of the applicants <b>gives</b> a presentation. / <b>Every</b> employee <b>is</b> required to attend." },
      { t: "both A and B → 복수", b: "<b>Both</b> the CEO <b>and</b> the CFO <b>are</b> attending." },
      { t: "neither A nor B → 가까운 주어", b: "동사는 nor 바로 뒤 주어에 맞춤.<br>Neither the manager nor the <b>employees</b> <b>were</b> aware." },
      { t: "시간·거리·금액은 단수", b: "<b>Ten minutes is</b> enough. / <b>Five hundred dollars was</b> donated." }
    ],
    high: [
      { t: "삽입구는 수일치에 무관", b: "along with, as well as, together with, including 뒤 명사는 주어가 아님.<br>The profits, <b>as well as</b> the market share, <b>have</b> grown." },
      { t: "the number of(단수) vs a number of(복수)", b: "The number of applicants <b>is</b> rising. / A number of issues <b>are</b> unresolved." },
      { t: "a variety of → 복수", b: "A variety of options <b>are</b> available. (the variety of ~는 단수)" },
      { t: "관계절은 선행사에 수일치", b: "One of the proposals <b>that were</b> submitted was rejected. (that = proposals)" },
      { t: "not only A but also B → B에 맞춤", b: "Not only the staff but also the <b>director</b> <b>is</b> opposed. / 집합명사 committee는 it/its와 함께 단수." }
    ]
  },
  {
    type: "prep",
    emoji: "🔗",
    name: "전치사 vs 접속사",
    basic: [
      { t: "전치사 + 명사(구)", b: "during, despite, because of, in spite of, due to, prior to는 뒤에 명사구.<br><b>During</b> the meeting / <b>Despite</b> the delay" },
      { t: "접속사 + 절", b: "while, although, because, unless, whereas는 뒤에 주어+동사.<br><b>Although</b> the weather was bad / <b>While</b> we waited" },
      { t: "기한 = by", b: "완료를 나타내는 동사와 by + 시점.<br>Submit it <b>by</b> Friday. / <b>by</b> the end of this month" },
      { t: "until은 '계속'", b: "지속 동사와 until.<br>Wait <b>until</b> 5 p.m. / We worked <b>until</b> midnight." },
      { t: "날짜·요일 = on / 월·연도 = in / 시각 = at", b: "<b>on</b> Monday, <b>on</b> July 3rd / <b>in</b> March, <b>in</b> 2027 / <b>at</b> 9 a.m." }
    ],
    high: [
      { t: "Upon / On + -ing = '~하자마자'", b: "<b>Upon receiving</b> the invoice, contact accounting. (upon은 전치사 → 동명사)" },
      { t: "Despite + -ing (동명사구)", b: "<b>Despite being</b> the smallest division, it earned the most. / Although <b>it is</b> small" },
      { t: "Prior to / Due to / In addition to + -ing", b: "이 to는 전치사! <b>Prior to announcing</b> the merger (X: to announce)" },
      { t: "except(제외) vs besides(추가)", b: "All departments <b>except</b> sales will close. / <b>Besides</b> English, she speaks Japanese." },
      { t: "within + 기간 = '~이내에'", b: "Return it <b>within</b> two weeks of receiving it. (by + 시점 / within + 기간)" }
    ]
  },
  {
    type: "rel",
    emoji: "🧷",
    name: "관계사",
    basic: [
      { t: "who(사람·주격) / which(사물)", b: "Anyone <b>who</b> is interested should sign up. / the book <b>which</b> I borrowed" },
      { t: "whom(사람·목적격)", b: "전치사 뒤, 목적어 자리.<br>the client <b>whom</b> we met / the manager <b>to whom</b> we reported" },
      { t: "whose + 명사", b: "소유격. 빈칸 뒤에 명사가 바로 오면 whose.<br>the employee <b>whose</b> desk is near the window" },
      { t: "where / when / why = 관계부사", b: "뒤에 완전한 절이 오면 관계부사.<br>the city <b>where</b> the factory is located / the reason <b>why</b> he resigned" },
      { t: "콤마 뒤 계속적 용법은 which", b: "that은 콤마 뒤에 쓸 수 없음.<br>The report, <b>which</b> was submitted late, was rejected." }
    ],
    high: [
      { t: "that만 쓰는 경우", b: "the very / the only / 최상급 / all 뒤, 그리고 선행사가 사람+사물 혼합일 때.<br>the <b>very</b> document <b>that</b> the auditor requested" },
      { t: "복합관계대명사 격 판별", b: "절 안에서의 역할로 결정. <b>Whoever</b> comes(주격) / <b>Whomever</b> you hire(목적격) / <b>whosever</b> + 명사." },
      { t: "what은 선행사를 포함", b: "선행사가 있으면 what 불가. <b>What</b> he said was true. / the thing <b>that</b> he said" },
      { t: "전치사 + 목적격 whom/which", b: "the consultant <b>to whom</b> we spoke / the rate <b>at which</b> it grows. 전치사 뒤 who는 불가." },
      { t: "whose vs of which", b: "사물도 whose 가능. the proposal, <b>whose</b> details were outlined (또는 the details of which)" }
    ]
  },
  {
    type: "form",
    emoji: "🧱",
    name: "품사·어형",
    basic: [
      { t: "동사 수식 = 부사", b: "spoke <b>clearly</b> / improves <b>significantly</b> / read it <b>carefully</b>" },
      { t: "명사 수식 = 형용사", b: "a <b>detailed</b> resume / <b>strong</b> growth / <b>impressive</b> results" },
      { t: "관사·소유격 뒤 = 명사", b: "a strong <b>increase</b> / the company's <b>commitment</b> / its <b>efficiency</b>" },
      { t: "be동사 뒤 = 형용사", b: "The staff was <b>concerned</b>. / Her presentation was <b>impressive</b>." },
      { t: "사람 -ed / 사물 -ing", b: "I was <b>confused</b>. / The result was <b>confusing</b>. (감정은 -ed, 성격·인상은 -ing)" }
    ],
    high: [
      { t: "5형식 find/consider + 목적어 + 형용사", b: "The board found the plan <b>viable</b>. (X: viability)" },
      { t: "부사 + 형용사 결합", b: "remarkably <b>different</b>, highly <b>competitive</b>, economically <b>viable</b>. 부사가 형용사를 꾸밈." },
      { t: "명사 파생 접미사", b: "-ness, -ity, -ment, -ance, -tion. the <b>suddenness</b> of / its <b>feasibility</b> / <b>commitment</b> to" },
      { t: "be + 부사 + p.p.", b: "must be <b>properly</b> signed / was <b>widely</b> recognized. 수동태 사이에는 부사." },
      { t: "-able / -ive 형용사 함정", b: "<b>questionable</b> feasibility(의심스러운), <b>impressive</b> vs <b>impressed</b>, <b>systematic</b> approach" }
    ]
  },
  {
    type: "vocab",
    emoji: "💼",
    name: "어휘·연어",
    basic: [
      { t: "업무 기본 연어", b: "<b>place</b> an order / <b>attend</b> a meeting / <b>conduct</b> a survey / <b>meet</b> a deadline / <b>make</b> sure" },
      { t: "complete / submit / return", b: "<b>complete</b> a form(작성) / <b>submit</b> a report(제출) / <b>return</b> an item(반품)" },
      { t: "postpone / cancel / reschedule", b: "<b>postpone</b> A until B(연기) / <b>cancel</b>(취소) / <b>reschedule</b>(일정 변경)" },
      { t: "launch / release", b: "<b>launch</b> a product(출시) / <b>release</b> a statement(발표)" },
      { t: "be responsible for / in charge of", b: "She is <b>responsible for</b> training. / He is <b>in charge of</b> the project." }
    ],
    high: [
      { t: "exceed expectations / meet requirements", b: "Sales <b>exceeded</b> expectations. / The device <b>meets</b> safety requirements." },
      { t: "mitigate / curb / alleviate", b: "위험·비용·이직률을 '줄이다'. <b>mitigate</b> risks / <b>curb</b> turnover / <b>alleviate</b> congestion" },
      { t: "scrutinize / verify / assess", b: "<b>scrutinize</b> a proposal(면밀 검토) / <b>verify</b> data(검증) / <b>assess</b> impact(평가)" },
      { t: "reimburse A for B", b: "사람을 목적어로! The airline will <b>reimburse passengers for</b> canceled flights. (refund는 사물)" },
      { t: "ambiguous / viable / stringent / on a rolling basis", b: "<b>ambiguous</b> remarks(애매한) / <b>viable</b> plan(실행 가능) / <b>stringent</b> rules(엄격한) / reviewed <b>on a rolling basis</b>(수시로)" }
    ]
  },
  {
    type: "nonfin",
    emoji: "🌿",
    name: "준동사 (to부정사·동명사·분사)",
    basic: [
      { t: "전치사 to + -ing", b: "look forward to <b>hearing</b> / be used to <b>working</b> / object to <b>changing</b> / be committed to <b>improving</b>" },
      { t: "ask/expect/require A to do", b: "The manager asked the team <b>to finish</b> it. / be required <b>to attend</b>" },
      { t: "동명사만 받는 동사", b: "avoid, enjoy, mind, consider, suggest, deny, admit + <b>-ing</b><br>denied <b>being</b> involved / avoid <b>making</b> calls" },
      { t: "분사구문 (능동 -ing / 수동 p.p.)", b: "<b>Founded</b> in 1990, the company…(수동) / <b>Citing</b> the delay, the client…(능동)" },
      { t: "명사 수식 분사", b: "the man <b>standing</b> by the window(능동) / the items <b>purchased</b> last year(수동)" }
    ],
    high: [
      { t: "be worth / busy / no use + -ing", b: "The proposal is not <b>worth considering</b>. / She is busy <b>preparing</b> the report." },
      { t: "have + 목적어 + p.p. (수동 사역)", b: "I had the contract <b>reviewed</b> by a lawyer. (계약서가 검토되는 대상)" },
      { t: "선행사 + to부정사 (예정·의무)", b: "the next train <b>to arrive</b> / the person <b>to contact</b> / nothing <b>to worry about</b>" },
      { t: "분사구문의 주어 일치", b: "<b>Seen</b> from a distance, the building looks small. (건물이 보이는 대상 → 수동)" },
      { t: "동명사 vs to부정사 의미 차이", b: "stop -ing(하던 일 중단) vs stop to do(하려고 멈춤) / remember -ing(한 일) vs remember to do(할 일)" }
    ]
  },
  {
    type: "adv",
    emoji: "🚀",
    name: "비교·도치·가정법",
    basic: [
      { t: "비교급 강조 = much / far / even", b: "<b>much more</b> expensive / <b>far better</b> / <b>even less</b> smoothly (very는 비교급 강조 불가)" },
      { t: "배수 비교 어순", b: "twice <b>as fast as</b> / three times <b>as many as</b> / half <b>as much as</b>" },
      { t: "the 비교급 ~, the 비교급", b: "<b>The more</b> you practice, <b>the better</b> you become." },
      { t: "최상급", b: "the <b>most</b> experienced / the <b>highest</b> revenue (범위: of the team, in the industry)" },
      { t: "가정법 과거", b: "If + 주어 + <b>were</b>/과거형, 주어 + would/could + 동사원형<br>If I <b>were</b> you, I <b>would accept</b> it." }
    ],
    high: [
      { t: "부정어 도치", b: "Not until / Only after / Under no circumstances / Hardly가 문두 → 조동사 + 주어.<br><b>Not until</b> the third quarter <b>did</b> the company <b>see</b> improvement." },
      { t: "Hardly ~ when / No sooner ~ than", b: "<b>Hardly had</b> it begun <b>when</b>… / <b>No sooner had</b> it begun <b>than</b>… 짝을 바꾸면 오답." },
      { t: "가정법 과거완료 & Were it not for", b: "<b>Were it not for</b> the loan, the firm <b>would have gone</b> bankrupt. (과거 사실 반대)" },
      { t: "Should 도치 (조건절 if 생략)", b: "<b>Should you have</b> any questions, contact us. (= If you should have)" },
      { t: "비교급 수식 함정", b: "<b>far less</b> smoothly than / <b>nearly</b> twice as many / no more than(단지) vs not more than(많아야)" }
    ]
  },
  {
    type: "pron",
    emoji: "👤",
    name: "대명사·한정사",
    basic: [
      { t: "its vs it's", b: "<b>its</b> logo(소유격) / <b>it's</b> = it is, it has. 소유격에는 절대 아포스트로피 금지." },
      { t: "their / his / her", b: "복수 주어를 받으면 <b>their</b> own laptops. 단수 사물은 <b>its</b> original packaging." },
      { t: "neither(둘) vs none(셋 이상)", b: "<b>Neither</b> of the two candidates was… / <b>None</b> of the proposals was…" },
      { t: "fewer(가산) vs less(불가산)", b: "<b>fewer</b> applications / <b>less</b> traffic, <b>less</b> money" },
      { t: "some vs any", b: "긍정문 <b>some</b>, 부정·의문·조건문 <b>any</b>. If you have <b>any</b> questions…" }
    ],
    high: [
      { t: "each other's (상호 소유격)", b: "share <b>each other's</b> resources. (X: each others, one another)" },
      { t: "재귀대명사", b: "be divided among <b>themselves</b> / by <b>themselves</b>(스스로) / in <b>itself</b>(그 자체로)" },
      { t: "neither/either/none of + 단수 동사", b: "<b>Neither of</b> the managers <b>was</b> willing. / <b>Few of</b> the applicants <b>have</b> experience." },
      { t: "whatever vs whichever", b: "범위 제한 없으면 <b>whatever</b> documents, 정해진 범위 안이면 <b>whichever</b> option" },
      { t: "every + 단수명사 / all + 복수", b: "applies to <b>every employee</b> / <b>all employees</b>. each of + the + 복수명사." }
    ]
  },
  {
    type: "trans",
    emoji: "↔️",
    name: "접속부사·문장 연결",
    basic: [
      { t: "인과: therefore, as a result, consequently", b: "The flight was delayed; <b>therefore</b>, we missed the train." },
      { t: "역접: however, nevertheless, nonetheless", b: "It is expensive; <b>however</b>, it sells well." },
      { t: "추가: moreover, in addition, furthermore", b: "It saves time; <b>moreover</b>, it reduces errors." },
      { t: "대조: in contrast, on the other hand, by contrast", b: "Sales rose in Asia; <b>in contrast</b>, they fell in Europe." },
      { t: "otherwise (그렇지 않으면)", b: "Submit it early; <b>otherwise</b>, it may be rejected." }
    ],
    high: [
      { t: "subsequently (그 후에)", b: "The trial failed; <b>subsequently</b>, the team revised its approach." },
      { t: "conversely (반대로)", b: "Some expect a rebound; <b>conversely</b>, others predict a downturn." },
      { t: "accordingly (그에 따라)", b: "The supplier missed the deadline; <b>accordingly</b>, the contract was terminated." },
      { t: "notwithstanding (그럼에도 불구하고)", b: "<b>Notwithstanding</b> the unfavorable rate, earnings were strong. (전치사로도 사용)" },
      { t: "meanwhile / thereby / namely 구분", b: "<b>meanwhile</b> 한편(병렬) / <b>thereby</b> 그리하여(결과) / <b>namely</b> 즉(구체화)" }
    ]
  }
];

export type QuestionType = "mcq" | "ox" | "fill";
export type Category = "MA" | "MBP" | "Platform" | "공통";

export interface Question {
  id: number;
  type: QuestionType;
  category: Category;
  question: string;
  choices?: string[];       // mcq용
  answer: string | boolean; // mcq: 정답 텍스트, ox: true/false, fill: 정답 텍스트
  explanation: string;
  blank?: string;           // fill 타입에서 빈칸 위치 표시용 (answer 값으로 대체)
}

export const questions: Question[] = [
  // ── MA 서비스 (20문항) ──────────────────────────────────────────────
  {
    id: 1,
    type: "mcq",
    category: "MA",
    question: "MA(MOIN APP)의 업종으로 올바른 것은?",
    choices: [
      "전자지급결제대행 + 기타전문외국환",
      "소액해외송금업",
      "소액해외송금업 + 전자지급결제대행",
      "외국환중개업",
    ],
    answer: "소액해외송금업 + 전자지급결제대행",
    explanation:
      "MA는 소액해외송금업과 전자지급결제대행 라이센스를 보유합니다. MBP는 전자지급결제대행(PG) + 기타전문외국환 라이센스를 보유합니다.",
  },
  {
    id: 2,
    type: "mcq",
    category: "MA",
    question: "MA 일반 송금의 2026년 기준 연간 한도는?",
    choices: ["$50,000", "$100,000", "$5,000", "제한없음"],
    answer: "$100,000",
    explanation:
      "2026년 변경 기준으로 연간 $100,000, 1회 $5,000입니다. (이전에는 연간 $50,000이었음)",
  },
  {
    id: 3,
    type: "mcq",
    category: "MA",
    question: "당발 파트너사 중 'C2'로 불리는 파트너사는?",
    choices: ["CurrencyCloud", "Curfex", "Cashway", "ClearBank"],
    answer: "Curfex",
    explanation:
      "Curfex = C2, CurrencyCloud = C4. 파트너사 alias는 알파벳+숫자 조합으로 내부에서 사용합니다.",
  },
  {
    id: 4,
    type: "ox",
    category: "MA",
    question:
      "MA 일반 송금에서 100만원 미만 건은 수취인 신분 인증이 생략됩니다.",
    answer: true,
    explanation:
      "100만원 미만은 K은행을 통해 계좌 존재 여부만 확인하고 신분인증을 생략합니다. 계좌 정보가 없으면 '서류 접수 중' 상태가 됩니다.",
  },
  {
    id: 5,
    type: "mcq",
    category: "MA",
    question: "MA에서 1원 계좌 인증(점유인증)을 담당하는 업체는?",
    choices: ["기웅정보통신", "UseB", "신한은행(더즌)", "광주은행"],
    answer: "신한은행(더즌)",
    explanation:
      "KYC 업체 분리: 실지명의 인증 = 기웅정보통신, OCR = UseB, 1원 계좌인증(점유인증) = 신한은행(더즌)",
  },
  {
    id: 6,
    type: "mcq",
    category: "MA",
    question: "타발 수령인 KYC 인증 유효기간은?",
    choices: ["24시간", "48시간", "72시간", "84시간"],
    answer: "84시간",
    explanation:
      "어드민에서 '서류 접수 중' → '수령인 인증중' 상태 최초 변경 시점 기준 84시간입니다.",
  },
  {
    id: 7,
    type: "fill",
    category: "MA",
    question:
      "KR → Global 방향의 송금을 _____ 송금이라 하고, Global → KR 방향의 송금을 _____ 송금이라 합니다.",
    answer: "당발 / 타발",
    explanation:
      "당발(Outbound) = KR→Global, 타발(Inbound) = Global→KR. 모인에서 자주 쓰이는 핵심 용어입니다.",
  },
  {
    id: 8,
    type: "mcq",
    category: "MA",
    question: "웰컴저축은행 가상계좌의 역할로 올바른 것은?",
    choices: [
      "MA 일반송금 Sub 계좌",
      "MA 일반송금 Main 계좌",
      "MA 유학비송금 Main 계좌",
      "MBP 전용 계좌",
    ],
    answer: "MA 일반송금 Main 계좌",
    explanation:
      "웰컴저축은행 = MA 일반송금 Main, 광주은행 = Sub(일 1,200만원 한도), 더즌(신한은행) = MA 유학비/MBP Main",
  },
  {
    id: 9,
    type: "mcq",
    category: "MA",
    question: "환율 우대 100%의 의미는?",
    choices: [
      "환전 수수료 100% 할인",
      "매매기준 환율 적용 (환전수수료 없음)",
      "시중은행보다 100% 더 좋은 환율",
      "1달러당 100원 추가 지급",
    ],
    answer: "매매기준 환율 적용 (환전수수료 없음)",
    explanation:
      "모인의 환율 우대 100%는 은행 매매기준 환율을 그대로 적용한다는 의미입니다. 환율은 10분마다 갱신됩니다.",
  },
  {
    id: 10,
    type: "ox",
    category: "MA",
    question: "MA 유학비 송금은 증빙서류(인보이스) 없이 한도 내에서 자유롭게 송금할 수 있습니다.",
    answer: false,
    explanation:
      "유학비 송금은 경상 거래로 한도는 없지만 반드시 증빙서류(인보이스)가 필요합니다. 증빙 없이 자유롭게 보낼 수 있는 것은 MA 일반 송금입니다.",
  },
  {
    id: 11,
    type: "mcq",
    category: "MA",
    question: "광주은행 가상계좌의 1일 입금 한도는?",
    choices: ["600만원", "1,200만원", "2,400만원", "제한없음"],
    answer: "1,200만원",
    explanation:
      "광주은행: 1일 최대 2회, 1,200만원/일, 2달 누적 2,400만원 제한이 있습니다.",
  },
  {
    id: 12,
    type: "mcq",
    category: "MA",
    question: "WLF(Watch List Filtering)에 사용하는 외부 솔루션은?",
    choices: ["Oracle", "다우존스(Dow Jones)", "Bloomberg", "Reuters"],
    answer: "다우존스(Dow Jones)",
    explanation:
      "모인은 다우존스 Risk & Compliance 솔루션으로 WLF를 수행합니다. PEP, 제재 리스트, 부정 뉴스 등 DB를 제공합니다.",
  },
  {
    id: 13,
    type: "mcq",
    category: "MA",
    question: "EDD(Enhanced Due Diligence) 수집 정보에 해당하지 않는 것은?",
    choices: ["수취인과의 관계", "직업", "거래 목적", "수취인 여권 번호"],
    answer: "수취인 여권 번호",
    explanation:
      "EDD 수집 정보: 수취인과의 관계, 직업, 거래 목적, 자금 출처. 여권 번호는 EDD 항목이 아닙니다.",
  },
  {
    id: 14,
    type: "fill",
    category: "MA",
    question:
      "수수료 계산 공식: 최종 수취금액(외화) = (송금액(KRW) - 총 수수료) / _____",
    answer: "적용 환율",
    explanation:
      "총 수수료 = 고정 수수료 + (변동 수수료율 × 송금액). 최종 수취금액 = (송금액 - 총 수수료) / 적용 환율",
  },
  {
    id: 15,
    type: "mcq",
    category: "MA",
    question: "타발 파트너사가 아닌 것은?",
    choices: ["Curfex(C2)", "Nium(N2)", "Orbitremit(O1)", "Thunes(T2)"],
    answer: "Thunes(T2)",
    explanation:
      "타발 파트너: C2(Curfex), N2(Nium), O1(Orbitremit). Thunes(T2)는 당발 파트너입니다.",
  },
  {
    id: 16,
    type: "ox",
    category: "MA",
    question: "STR(의심거래보고)은 금융정보분석원(KoFIU)에 제출합니다.",
    answer: true,
    explanation:
      "STR = Suspicious Transaction Report. 이상 거래 감지 시 KoFIU(금융정보분석원)에 보고합니다.",
  },
  {
    id: 17,
    type: "mcq",
    category: "MA",
    question: "안내메시지 발송 채널이 아닌 것은?",
    choices: ["알림톡(KT Communis)", "이메일", "앱푸시", "SMS(단문문자)"],
    answer: "SMS(단문문자)",
    explanation:
      "모인의 안내메시지 3채널: 알림톡(KT Communis), 이메일, 앱푸시. SMS 단독 채널은 아닙니다.",
  },
  {
    id: 18,
    type: "mcq",
    category: "MA",
    question: "당발 파트너사 선정 시 1순위 기준은?",
    choices: ["속도(퀄리티)", "비용", "국가 커버리지", "브랜드 신뢰도"],
    answer: "비용",
    explanation:
      "파트너 선정 기준: 1순위 비용(고정 수수료/변동 수수료/MMC), 2순위 퀄리티(속도, SWIFT 거부 여부 등)",
  },
  {
    id: 19,
    type: "mcq",
    category: "MA",
    question: "CTR(고액현금거래보고)의 기준 금액은?",
    choices: ["100만원 이상", "500만원 이상", "1,000만원 이상", "5,000만원 이상"],
    answer: "1,000만원 이상",
    explanation:
      "CTR = Currency Transaction Report. 1,000만원 이상 현금 거래 시 자동 보고 의무가 있습니다.",
  },
  {
    id: 20,
    type: "ox",
    category: "MA",
    question: "Toss(App in TOSS)에서 발생한 송금건은 MA 어드민에서 처리합니다.",
    answer: true,
    explanation:
      "Toss(App in TOSS)는 모인이 운영하며, 미래에셋증권 채널과 함께 외부 송금 채널로 MA 어드민에서 처리됩니다.",
  },

  // ── MBP 서비스 (15문항) ─────────────────────────────────────────────
  {
    id: 21,
    type: "mcq",
    category: "MBP",
    question: "MBP(MOIN BIZ PLUS)의 주요 고객층은?",
    choices: ["개인 사용자(B2C)", "기업 사용자(B2B)", "금융기관(B2B2C)", "정부기관"],
    answer: "기업 사용자(B2B)",
    explanation:
      "MBP는 기업 대상 B2B 서비스로, 전자지급결제대행(PG) + 기타전문외국환 + 경상거래를 처리합니다.",
  },
  {
    id: 22,
    type: "mcq",
    category: "MBP",
    question: "MBP 송금의 첫 번째 단계는?",
    choices: ["입금대기중", "인보이스 검토중", "입금완료", "파트너사 처리완료"],
    answer: "인보이스 검토중",
    explanation:
      "MBP 송금 단계: ①인보이스 검토중 → ②입금대기중 → ③입금완료 → ④파트너사 처리완료 → 송금완료",
  },
  {
    id: 23,
    type: "ox",
    category: "MBP",
    question: "MBP 송금에서 '만료됨' 상태는 입금 기한 내 입금하지 않으면 발생합니다.",
    answer: true,
    explanation:
      "만료됨: 입금대기중 단계에서 유저가 기한 내 입금하지 않은 상태. 현재 주말 포함 매일 19시 일괄 취소 처리됩니다.",
  },
  {
    id: 24,
    type: "mcq",
    category: "MBP",
    question: "MBP 송금에서 '보류중' 상태에 대한 설명으로 올바른 것은?",
    choices: [
      "자동으로 다음 단계로 넘어간다",
      "보류 해제 전까지 다른 액션이 불가하다",
      "유저가 직접 해제할 수 있다",
      "24시간 후 자동 해제된다",
    ],
    answer: "보류 해제 전까지 다른 액션이 불가하다",
    explanation:
      "보류중은 어드민이 특정 송금건을 holding한 상태로, 어드민에서 보류 해제 전까지 어떠한 액션도 취할 수 없습니다.",
  },
  {
    id: 25,
    type: "mcq",
    category: "MBP",
    question: "대량송금에서 '접수중(stage:5)' 상태의 특징은?",
    choices: [
      "유저가 송금내역에서 확인 가능하다",
      "이메일이 자동 발송된다",
      "어드민에서 상세 페이지 접근 시 '인보이스 검토중'으로 변경된다",
      "파트너사로 즉시 전달된다",
    ],
    answer: "어드민에서 상세 페이지 접근 시 '인보이스 검토중'으로 변경된다",
    explanation:
      "접수중 상태는 SO팀이 미확인 상태로 유저는 볼 수 없습니다. 어드민에서 해당 건 클릭 시 '인보이스 검토중'으로 변경됩니다.",
  },
  {
    id: 26,
    type: "fill",
    category: "MBP",
    question:
      "대량송금에서 개별 송금건과 달리, 상태 변경 시 이메일이 자동 발송되지 않아 어드민에서 '_____' 버튼을 수동 클릭해야 합니다.",
    answer: "메일전송",
    explanation:
      "대량송금 개별 건은 이메일 자동 발송이 없어 어드민 '송금목록/대량송금' 화면에서 메일전송 버튼을 수동으로 클릭해야 합니다.",
  },
  {
    id: 27,
    type: "mcq",
    category: "MBP",
    question: "프리펀딩(Prefunding)에서 Top-up의 의미는?",
    choices: [
      "모인이 유저에게 입금하는 것",
      "파트너사가 모인 계좌에 충전하는 것",
      "SWIFT 망을 통해 파트너사에 사전 입금하여 밸런스를 충전하는 것",
      "환전 금액을 올리는 것",
    ],
    answer: "SWIFT 망을 통해 파트너사에 사전 입금하여 밸런스를 충전하는 것",
    explanation:
      "프리펀딩: SWIFT로 파트너사에 USD 사전 입금 → 파트너사가 모인 밸런스 충전(Top-up) → 송금 요청 시 차감",
  },
  {
    id: 28,
    type: "mcq",
    category: "MBP",
    question: "CurrencyCloud(C4)의 Prefunding 1회 한도는?",
    choices: ["$100,000", "$300,000", "$500,000", "$1,000,000"],
    answer: "$500,000",
    explanation:
      "CurrencyCloud는 Pooled account 송금 시 payment reference가 필수이며, Prefunding 1회 한도는 $50만(500,000달러)입니다.",
  },
  {
    id: 29,
    type: "ox",
    category: "MBP",
    question: "Tranglo 마이너스 크레딧은 요청 당일 바로 상환해야 합니다.",
    answer: false,
    explanation:
      "Tranglo 마이너스 크레딧은 받은 다음날 무조건 동일 금액으로 갚아야 합니다(익일 상환 의무). 최대 $1,000,000이나 보통 $100,000~$250,000 사용.",
  },
  {
    id: 30,
    type: "mcq",
    category: "MBP",
    question: "MBP에서 Curfex(C2) 밸런스가 얼마 이하일 때 펀딩이 필요한가?",
    choices: ["$10,000", "$30,000", "$50,000", "$100,000"],
    answer: "$30,000",
    explanation:
      "MBP C2(Curfex) 예상 밸런스가 $30,000 이하면 펀딩 필요. MBP는 $100,000 이상 건도 자주 있어 최대한 빠르게 펀딩하는 것이 좋습니다.",
  },
  {
    id: 31,
    type: "mcq",
    category: "MBP",
    question: "네팅(Netting)을 요청할 수 있는 파트너사는?",
    choices: ["Nium", "Thunes", "Curfex", "Tranglo"],
    answer: "Curfex",
    explanation:
      "네팅은 Curfex와 진행하며, 대표님이 Curfex 카톡방에서 요청합니다. 당일 저녁에 네팅 적용 회신을 받습니다.",
  },
  {
    id: 32,
    type: "fill",
    category: "MBP",
    question:
      "MT103 메시지에서 GPI Tracker용 UETR Code는 Header의 Field _____ 에 있습니다.",
    answer: "121",
    explanation:
      "SWIFT MT103 Header의 Field 121에 UETR Code가 있습니다. OCBC와 메트로은행에서 GPI Tracker 사용이 가능합니다.",
  },
  {
    id: 33,
    type: "mcq",
    category: "MBP",
    question: "gUSD(Global USD)란?",
    choices: [
      "미국 달러 현물",
      "W2(Wise) 등을 통해 모든 국가에 USD 송금이 가능하게 한 프로젝트",
      "글로벌 가상화폐 USD",
      "MBP 전용 USD 계좌",
    ],
    answer: "W2(Wise) 등을 통해 모든 국가에 USD 송금이 가능하게 한 프로젝트",
    explanation:
      "gUSD = Global USD의 약자. W2(Wise) 등 파트너를 통해 전 세계 어디든 USD로 송금 가능하게 하는 프로젝트입니다.",
  },
  {
    id: 34,
    type: "ox",
    category: "MBP",
    question: "MBP는 경상 거래로 송금 한도 제한이 없습니다.",
    answer: true,
    explanation:
      "MBP는 경상 거래로 한도 제한이 없으나 반드시 증빙서류(인보이스)가 필요합니다. MA 일반 송금만 $100,000/년 한도가 있습니다.",
  },
  {
    id: 35,
    type: "mcq",
    category: "MBP",
    question: "더즌(신한은행) 가상계좌가 주로 사용되는 서비스는?",
    choices: [
      "MA 일반송금 Main",
      "MA 일반송금 Sub",
      "MA 유학비송금/MBP Main",
      "타발송금 전용",
    ],
    answer: "MA 유학비송금/MBP Main",
    explanation:
      "더즌(신한은행)은 경상 거래(MA 유학비 송금, MBP)의 Main 가상계좌로 사용됩니다. 제한이 없습니다.",
  },

  // ── Platform 팀 (15문항) ──────────────────────────────────────────────
  {
    id: 36,
    type: "mcq",
    category: "Platform",
    question: "Platform BE 도메인 중 환율/수수료/라우팅/Validator 정책을 담당하는 도메인은?",
    choices: ["CORE_COMMON", "REMITTANCE", "POLICY", "BANKING"],
    answer: "POLICY",
    explanation:
      "POLICY 도메인: 환율(fxrate), 수수료(exchangeFee), 라우팅(sourceRouting), Validator, 한도/서류, 견적(quoteV2/V3) 등을 담당합니다.",
  },
  {
    id: 37,
    type: "mcq",
    category: "Platform",
    question: "BANKING 도메인에서 담당하지 않는 것은?",
    choices: ["가상계좌", "1원 계좌인증", "파트너사 밸런스", "firm banking"],
    answer: "파트너사 밸런스",
    explanation:
      "파트너사 밸런스는 REMITTANCE 도메인(partnerBalance)에서 관리합니다. BANKING은 계좌/가상계좌/점유인증/firm banking을 담당합니다.",
  },
  {
    id: 38,
    type: "fill",
    category: "Platform",
    question:
      "ORIS는 한국은행 _____통합관리시스템으로, 모인의 기관 코드는 _____입니다.",
    answer: "해외송금 / 7714",
    explanation:
      "ORIS = 한국은행 해외송금통합관리시스템. Moin 기관 코드: 7714, 기관 ID: 01K38563JH0ACF9JW6HWYDEP76",
  },
  {
    id: 39,
    type: "mcq",
    category: "Platform",
    question: "Validator 시스템에서 'sourceRouting'의 역할은?",
    choices: [
      "수취인 정보 필드별 검증",
      "통화별 최대/최소 금액 검증",
      "회사+통화+국가+파트너+서비스타입 → 정책(validator/수수료/한도) 매핑",
      "SWIFT 코드 검증",
    ],
    answer: "회사+통화+국가+파트너+서비스타입 → 정책(validator/수수료/한도) 매핑",
    explanation:
      "sourceRouting: 회사+통화+국가+파트너+서비스타입 조합으로 사용할 Validator, 수수료 정책, 한도 정책을 매핑합니다.",
  },
  {
    id: 40,
    type: "mcq",
    category: "Platform",
    question: "Platform 팀이 사용하는 이벤트 시스템은?",
    choices: ["RabbitMQ", "Kafka", "Redis Pub/Sub", "AWS SQS"],
    answer: "Kafka",
    explanation:
      "Platform 인프라: 이벤트 = Kafka, 로그 = Grafana + Opensearch, CI/CD = Github Actions",
  },
  {
    id: 41,
    type: "ox",
    category: "Platform",
    question: "TransferValidator는 통화별 최대/최소 금액과 whitelist를 검증합니다.",
    answer: false,
    explanation:
      "통화별 최대/최소 금액, whitelist 검증은 SourceValidator의 역할입니다. TransferValidator는 수취인 정보 필드별(sender, beneficiary, paymentInfo, edd, extra 그룹) 검증을 담당합니다.",
  },
  {
    id: 42,
    type: "mcq",
    category: "Platform",
    question: "한국은행에 보고하는 SETTLEMENT 도메인의 리포트 종류가 아닌 것은?",
    choices: ["bokOris (ORIS 리포트)", "bokFxb (FXB 리포트)", "bokStr (STR 리포트)", "모두 있음"],
    answer: "bokStr (STR 리포트)",
    explanation:
      "SETTLEMENT 도메인의 한국은행 보고 리포트: bokOris(ORIS), bokFxb(FXB). STR은 KoFIU에 보고하는 별도 제도입니다.",
  },
  {
    id: 43,
    type: "mcq",
    category: "Platform",
    question: "Platform FE 프로젝트에 포함되지 않는 것은?",
    choices: [
      "Remittance Admin",
      "MDS (Moin Design System)",
      "MA Flutter",
      "KYC",
    ],
    answer: "MA Flutter",
    explanation:
      "Platform FE: Remittance Admin, Dashboard, KYC, OCR, MDS. MA Flutter는 MA 팀 FE 프로젝트입니다.",
  },
  {
    id: 44,
    type: "fill",
    category: "Platform",
    question:
      "Platform BE 주간 일정: 'Core 개발 일정 위클리'는 매주 _____ 오후 1시 30분에 진행됩니다.",
    answer: "화요일",
    explanation:
      "Core 개발 일정 위클리: 매주 화요일 오후 1시 30분 (유진수, 김민재, 황석찬, 오상은, 백지훈). 백엔드 챕터(설계/리뷰): 매주 목요일 오후 1시 30분",
  },
  {
    id: 45,
    type: "ox",
    category: "Platform",
    question: "GLOBAL 도메인의 Auth 서비스는 spring-oauth2-authorization-server 기반입니다.",
    answer: true,
    explanation:
      "Global Auth: spring-oauth2-authorization-server 기반으로 User/Auth/OAuth 기능을 담당합니다.",
  },

  // ── 공통/Compliance 심화 (5문항) ───────────────────────────────────
  {
    id: 46,
    type: "mcq",
    category: "공통",
    question: "다우존스 Screening에서 SDN이 의미하는 것은?",
    choices: [
      "제재 대상 법인",
      "OFAC 특별지정제재대상(Specially Designated Nationals)",
      "국내 수배자",
      "부정 뉴스 대상자",
    ],
    answer: "OFAC 특별지정제재대상(Specially Designated Nationals)",
    explanation:
      "SDN = Specially Designated Nationals. 미국 OFAC에서 제재한 특별지정제재대상 명단입니다. SAN은 국제·국가 제재 리스트 전체를 포함합니다.",
  },
  {
    id: 47,
    type: "mcq",
    category: "공통",
    question: "자금세탁 3단계 중 '반복(Layering)'의 설명으로 올바른 것은?",
    choices: [
      "불법 자금을 금융 시스템에 최초 유입",
      "세탁된 자금을 합법적 자산으로 위장",
      "여러 계좌 이체와 해외 송금 반복으로 출처 추적을 어렵게 함",
      "현금을 은행에 분산 입금",
    ],
    answer: "여러 계좌 이체와 해외 송금 반복으로 출처 추적을 어렵게 함",
    explanation:
      "자금세탁 3단계: 배치(Placement, 금융시스템 유입) → 반복(Layering, 출처 추적 방해) → 통합(Integration, 합법 자산 위장)",
  },
  {
    id: 48,
    type: "ox",
    category: "공통",
    question: "FATF 블랙리스트 국가(북한, 이란 등)와의 거래는 원칙적으로 금지됩니다.",
    answer: true,
    explanation:
      "FATF 고위험 국가: 블랙리스트(북한, 이란 등)는 거래 원칙적 금지. 그레이리스트는 EDD 강화 적용. FATF = 국제자금세탁방지기구",
  },
  {
    id: 49,
    type: "mcq",
    category: "공통",
    question: "KYB(Know Your Business)가 특히 중요하게 확인하는 정보는?",
    choices: [
      "대표이사 여권 번호",
      "법인 실소유주(UBO) 정보",
      "매출액",
      "직원 수",
    ],
    answer: "법인 실소유주(UBO) 정보",
    explanation:
      "KYB = Know Your Business. 법인 고객 신원 확인 절차로, 법인 실소유주(UBO, Ultimate Beneficial Owner)를 확인하는 것이 핵심입니다.",
  },
  {
    id: 50,
    type: "mcq",
    category: "공통",
    question: "다우존스 Screening에서 False Positive(오탐) 발생 시 처리 방법은?",
    choices: [
      "자동으로 처리 승인",
      "거래 즉시 거절",
      "컴플라이언스팀 수동 검토 후 화이트리스트 등록 가능",
      "24시간 후 자동 해제",
    ],
    answer: "컴플라이언스팀 수동 검토 후 화이트리스트 등록 가능",
    explanation:
      "동명이인 등으로 오탐 발생 시 컴플라이언스팀이 생년월일, 국적, 주소 등 추가 정보로 판단 후 화이트리스트 등록이 가능합니다.",
  },
];

export const categories = ["전체", "MA", "MBP", "Platform", "공통"] as const;
export type CategoryFilter = (typeof categories)[number];

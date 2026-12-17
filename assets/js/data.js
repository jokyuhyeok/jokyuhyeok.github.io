/* =========================================================
   포트폴리오 내용은 전부 이 파일에서 고칩니다.
   HTML/CSS는 건드리지 않아도 됩니다.

   - 영상/이미지는 assets/media/ 폴더에 넣고 경로를 적으세요.
     예) video: "assets/media/projA-trailer.mp4"
   - 경로를 비워 두면("") 색 자리표시가 대신 보입니다.
   - 문장 안에 <b>강조</b>, <code>함수명</code> 을 쓸 수 있습니다.
   ※ 아래 내용은 전부 예시입니다. 본인 내용으로 바꿔 주세요.
   ========================================================= */

const PROFILE = {
  theme: "light",                     // 색 테마: "light"(밝은 기본) | "navy"(딥 네이비) | "slate"(슬레이트) | "warm"(웜 차콜)
  logo: "YOUR",                       // 왼쪽 위 로고 글자
  nameLines: ["YOUR", "NAME"],        // 메인 큰 이름 (두 줄)
  koreanName: "이름",
  role: "Unity Client Developer",
  heroLead: "끝까지 확인하는 개발자",   // 메인 이름 위 한 줄
  tagline: "<b>손끝의 입력이 화면에 닿기까지.</b><br>프레임 하나, 동기화 한 번을 끝까지 확인하는 개발자입니다.",
  stats: [                            // 이름 아래 대표 수치 3개
    { value: "Steam 출시 1", label: "완성·출시한 게임" },
    { value: "12 → 60fps", label: "최적화 (빌드 측정)" },
    { value: "8인 동기화", label: "멀티플레이" }
  ],
  tags: ["Unity 6", "C#", "Photon / NGO", "Game Client"],
  heroSkills: ["Unity 6", "C#", "Photon PUN2", "Netcode for GameObjects", "Unity Profiler", "Git"],  // 메인에 보일 대표 기술 (한두 줄)
  email: "you@example.com",
  github: "https://github.com/yourname",
  blog: "",                           // 없으면 비워 두기
  resume: "",                         // 이력서 PDF 경로 (예: assets/media/resume.pdf)
  photo: "",                          // 프로필 사진 (예: assets/media/profile.jpg). 비우면 이니셜이 보임
  field: "Unity 클라이언트 개발 (게임 · 실시간 3D)",
  school: "OO대학교 / 컴퓨터공학과",
  aboutHeadline: "“끝까지 확인하는” 습관으로, 팀이 믿고 맡길 수 있는 클라이언트 개발자 <b>이름</b>입니다.",
  strengths: [                        // About 아래 강점 카드 2개
    { icon: "🔍", title: "측정하고, 고치고, 다시 측정합니다.", desc: "느낌이 아니라 Profiler 수치와 재현 영상으로 문제를 확인하고 결과를 남깁니다." },
    { icon: "🤝", title: "근거를 보여주며 함께 정합니다.", desc: "의견을 낼 때 프로토타입과 데이터를 같이 가져가고, 팀원의 결정을 존중하며 맞춰 갑니다." }
  ],
  about: [
    "게임을 만들며 가장 오래 붙잡는 건 <b>“왜 이렇게 보이지?”</b>라는 질문입니다.",
    "증상을 재현하고, 원인을 측정하고, 고친 뒤 다시 측정하는 과정을 기록으로 남깁니다."
  ],
  /* Career & Contact 섹션 — 해당 없는 항목은 [] 로 비워 두면 숨겨집니다 */
  career: [
    { group: "교육", items: [
      { period: "2026.01 – 2026.12", title: "OO 게임 개발 부트캠프", desc: "Unity 클라이언트 과정 수료 · 팀 프로젝트 3회" },
      { period: "2020.03 – 2026.02", title: "OO대학교 컴퓨터공학과", desc: "졸업 (학점 0.0 / 4.5)" }
    ]},
    { group: "자격 · 수상", items: [
      { period: "2026.10", title: "OO 게임잼 우수상", desc: "48시간 · 4인 팀 · 클라이언트 담당" },
      { period: "2025.06", title: "정보처리기사", desc: "한국산업인력공단" }
    ]}
  ],
  skills: [
    { group: "Engine / Language", items: ["Unity 6", "C#", "HLSL 기초", "C++ (자료구조/알고리즘)"] },
    { group: "Network", items: ["Photon PUN2", "Netcode for GameObjects", "Steamworks"] },
    { group: "Tools", items: ["Git / GitHub", "Unity Profiler", "Addressables", "Jira / Notion"] }
  ]
};

const PROJECTS = [
  {
    id: "project-a",
    featured: true,                   // true면 메인 화면 자동재생 영상에 나옴
    title: "프로젝트 A",
    subtitle: "협동 보스 러시 액션",
    showcaseLine: "보스 3종을 돌파하는 2~4인 협동 액션",
    status: "STEAM 출시",             // 목록 카드 배지 (출시/완성/개발 중 …)
    released: true,                   // 목록의 '출시' 필터에 포함
    team: "team",                     // "team" 또는 "solo"
    period: "2026.03 – 2026.08",
    members: "4인 팀",
    myRole: "클라이언트 리드 / 전투·네트워크 담당",
    video: "",                        // 대표 영상 (mp4)
    thumb: "",                        // 영상이 없을 때 쓸 이미지 (선택)
    scene: "a",                       // 자리표시 색: a / b / c / d / e
    gallery: [],                      // 메인 스크린샷 띠에 흐를 이미지/GIF (예: ["assets/media/a-1.jpg", "assets/media/a-2.gif"])
    summary: "Unity 6 · Photon 기반 <b>2~4인 협동 액션</b>. 보스 패턴과 전투 시스템, 접속·재접속 동기화를 맡아 <b>Steam에 출시</b>했습니다.",
    highlights: [
      "몬스터 500마리 구간 <b>12 → 60fps</b> (오브젝트 풀링 + 공간 분할, 빌드 측정)",
      "늦게 들어온 플레이어 상태 불일치 <b>0건</b> (RPC → Room Properties 전환)",
      "FSM + ScriptableObject로 보스 패턴 데이터화, 기획자 직접 수정"
    ],
    tech: ["Unity 6", "Photon PUN2", "C#", "Steamworks"],
    links: { github: "https://github.com/yourname/project-a", video: "", store: "" },

    /* ---- 상세: 요약 탭 ---- */
    overview: "보스 세 마리를 순서대로 쓰러뜨리는 협동 액션입니다. 저는 전투 시스템과 네트워크 동기화를 맡았고, 출시 전 성능 최적화를 이끌었습니다.",
    myWork: [
      "보스 AI (FSM) 와 패턴 데이터 에디터",
      "Photon 기반 방 생성·입장·재접속 흐름",
      "오브젝트 풀링, 공간 분할 충돌 검사",
      "빌드 파이프라인과 Steam 업로드"
    ],
    results: [
      { value: "60fps", label: "몬스터 500마리 구간" },
      { value: "0건", label: "늦은 입장 상태 불일치" },
      { value: "4.1→0.2s", label: "입장 후 동기화 시간" }
    ],

    /* ---- 상세: 만든 것 탭 ---- */
    features: [
      { title: "보스 패턴 FSM", desc: "패턴 3종 · 페이즈 전환", media: "", scene: "a",
        detail: "Idle → Chase → Pattern → Groggy 상태를 FSM으로 나누고, 체력 구간마다 페이즈를 바꿉니다." },
      { title: "네트워크 — 상태와 이벤트 나누기", desc: "Room Properties · RPC 구분", media: "", scene: "b",
        detail: "계속 유지돼야 하는 값(HP, 페이즈)은 Room Properties, 순간의 연출(타격 이펙트)은 RPC로 나눴습니다." },
      { title: "오브젝트 풀링", desc: "네트워크 객체까지 재사용",
        code: "public class Pool<T> where T : Component\n{\n    readonly Stack<T> _free = new();\n    public T Get() => _free.Count > 0 ? _free.Pop() : Create();\n    public void Release(T t) { t.gameObject.SetActive(false); _free.Push(t); }\n}",
        detail: "생성/파괴 대신 재사용해서 전투 중 GC 스파이크를 없앴습니다." },
      { title: "공간 분할 충돌 검사", desc: "500마리 구간 60fps 유지", media: "", scene: "d",
        detail: "맵을 격자로 나누고 같은/인접 칸끼리만 거리 검사를 해서 검사 횟수를 줄였습니다." },
      { title: "패턴 데이터 에디터", desc: "기획자가 직접 수정",
        code: "[CreateAssetMenu(menuName = \"Boss/Data\")]\npublic class BossData : ScriptableObject\n{\n    public Phase[] phases;\n    public float enrageHp;\n}",
        detail: "ScriptableObject + 커스텀 인스펙터로 패턴 순서·쿨타임을 코드 수정 없이 바꿀 수 있게 했습니다." }
    ],

    /* ---- 상세: 문제 해결 탭 ---- */
    troubles: [
      {
        title: "늦게 들어온 플레이어에게만 보스 체력바가 가득 차 보였다",
        before: "체력 변화를 일회성 RPC로 전송",
        after: "Room Custom Properties에 현재 상태로 저장",
        symptom: "전투 중 입장한 플레이어 화면에서만 보스 HP가 100%로 표시되고 패턴 페이즈도 1로 시작했습니다.",
        cause: "HP를 RPC로 보냈습니다. RPC는 그 순간 방에 있던 사람에게만 갑니다. “이벤트”로 다뤘지만 실은 <b>“상태”</b>였습니다.",
        tried: "<code>RpcTarget.AllBuffered</code>로 바꿨지만 버퍼에 RPC가 수백 개 쌓여 입장이 <b>4초</b> 늦어져서 되돌렸습니다.",
        fix: "<code>BossHp</code> · <code>Phase</code>를 Room Properties에 기록하고 <code>OnRoomPropertiesUpdate</code>로 반영, 새로 들어온 사람은 <code>OnJoinedRoom</code>에서 현재 값을 읽게 했습니다.",
        verify: "클라이언트 2개로 전투 30초·60초·90초 시점에 각각 입장해 HP·페이즈 일치를 확인했습니다.",
        beforeMedia: "", afterMedia: "", scene: "b",
        metrics: [ { label: "상태 불일치", from: "12건", to: "0건" }, { label: "입장 후 동기화", from: "4.1s", to: "0.2s" } ]
      },
      {
        title: "몬스터 500마리 구간에서 12fps까지 떨어졌다",
        before: "모든 몬스터끼리 매 프레임 거리 검사",
        after: "격자 공간 분할 + 오브젝트 풀링",
        symptom: "웨이브 후반 몬스터가 500마리를 넘으면 빌드 기준 12fps까지 떨어졌습니다.",
        cause: "Profiler에서 몬스터 간 거리 검사(N²)가 프레임의 70%를 차지했고, 생성·파괴로 GC 스파이크도 있었습니다.",
        tried: "검사 주기를 3프레임에 한 번으로 줄였지만 몬스터가 겹쳐 보이는 문제가 생겨 되돌렸습니다.",
        fix: "맵을 4m 격자로 나눠 인접 칸만 검사하고, 몬스터·투사체를 풀링했습니다.",
        verify: "같은 시드의 웨이브를 Windows 빌드에서 3회 반복 측정한 평균입니다.",
        beforeMedia: "", afterMedia: "", scene: "d",
        metrics: [ { label: "평균 프레임", from: "12fps", to: "60fps" }, { label: "GC 스파이크", from: "초당 3회", to: "0회" } ]
      }
    ]
  },

  {
    id: "project-b",
    featured: true,
    title: "프로젝트 B",
    subtitle: "2D 로그라이크 디펜스",
    showcaseLine: "웨이브마다 덱을 바꾸는 로그라이크 디펜스",
    status: "개발 중",
    released: false,
    team: "solo",
    period: "2026.09 – 진행 중",
    members: "1인 개발",
    myRole: "기획 / 클라이언트 / 툴",
    video: "", thumb: "", scene: "b",
    summary: "웨이브마다 덱을 바꾸는 <b>로그라이크 디펜스</b>. 데이터 주도 설계와 에디터 툴로 콘텐츠 추가 비용을 줄였습니다.",
    highlights: [
      "스테이지 데이터 추가 시간 <b>30분 → 5분</b> (커스텀 인스펙터)",
      "EditMode 테스트 <b>320개</b>로 밸런스 회귀 검증"
    ],
    tech: ["Unity 6", "Addressables", "C#"],
    links: { github: "https://github.com/yourname/project-b", video: "", store: "" },
    overview: "혼자 기획부터 구현까지 진행 중인 2D 디펜스입니다. 콘텐츠를 빠르게 늘릴 수 있는 구조를 만드는 데 집중했습니다.",
    myWork: ["스테이지·카드 데이터 구조 설계", "커스텀 인스펙터", "EditMode 테스트"],
    results: [ { value: "5분", label: "스테이지 1개 추가" }, { value: "320개", label: "자동 테스트" } ],
    features: [
      { title: "카드 데이터 구조", desc: "ScriptableObject 기반", media: "", scene: "b", detail: "카드 효과를 조합 가능한 모듈로 나눴습니다." },
      { title: "스테이지 에디터", desc: "30분 → 5분", media: "", scene: "e", detail: "웨이브 구성을 인스펙터에서 끌어다 놓아 만듭니다." }
    ],
    troubles: [
      {
        title: "카드를 바꿨더니 이전 스테이지 밸런스가 조용히 깨졌다",
        before: "수동 플레이로만 확인", after: "EditMode 테스트로 자동 검증",
        symptom: "카드 수치를 바꾼 뒤 3스테이지가 클리어 불가능해졌는데 일주일 뒤에야 발견했습니다.",
        cause: "밸런스 확인을 사람이 직접 플레이해서만 했습니다.",
        tried: "체크리스트를 만들었지만 매번 빠뜨렸습니다.",
        fix: "스테이지별 기대 DPS 범위를 테스트로 작성해 커밋 전에 돌리도록 했습니다.",
        verify: "의도적으로 수치를 깨뜨려 테스트가 실패하는지 확인했습니다.",
        beforeMedia: "", afterMedia: "", scene: "e",
        metrics: [ { label: "회귀 발견까지", from: "7일", to: "커밋 전" } ]
      }
    ]
  },

  {
    id: "project-c",
    featured: false,
    title: "프로젝트 C",
    subtitle: "VR 리듬 액션 (팀 프로젝트)",
    showcaseLine: "",
    status: "완성",
    released: true,
    team: "team",
    period: "2025.10 – 2025.12",
    members: "6인 팀",
    myRole: "입력 판정 / 노트 동기화",
    video: "", thumb: "", scene: "c",
    summary: "음악에 맞춰 날아오는 노트를 베는 <b>VR 리듬 액션</b>. 입력 판정과 오디오 동기화를 담당했습니다.",
    highlights: [ "판정 오차 <b>±40ms → ±12ms</b> (DSP 시간 기준 동기화)" ],
    tech: ["Unity", "XR Interaction Toolkit", "C#"],
    links: { github: "", video: "", store: "" },
    overview: "팀 프로젝트로 완성한 VR 리듬 게임입니다.",
    myWork: ["노트 스폰·판정", "오디오 동기화"],
    results: [ { value: "±12ms", label: "판정 오차" } ],
    features: [
      { title: "DSP 시간 기반 노트 스폰", desc: "프레임과 무관한 동기화", media: "", scene: "c", detail: "AudioSettings.dspTime 기준으로 노트 시간을 계산합니다." }
    ],
    troubles: []
  }
];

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
  koreanName: "조규혁",
  role: "Unity Client Developer",
  heroLead: "끝까지 확인하는 개발자",   // 메인 이름 위 한 줄
  tagline: "<b>손끝의 입력이 화면에 닿기까지.</b><br>프레임 하나, 동기화 한 번을 끝까지 확인하는 개발자입니다.",
  stats: [                            // 이름 아래 대표 수치 3개
    { value: "Steam 출시 1", label: "완성·출시한 게임" },
    { value: "12 → 60fps", label: "최적화 (빌드 측정)" },
    { value: "8인 동기화", label: "멀티플레이" }
  ],
  tags: ["Unity 6", "C#", "Photon / NGO", "Game Client"],
  email: "khjo3554@gmail.com",
  github: "https://github.com/jokyuhyeok",
  blog: "",                           // 없으면 비워 두기
  resume: "",                         // 이력서 PDF 경로 (예: assets/media/resume.pdf)
  photo: "",                          // 프로필 사진 (예: assets/media/profile.jpg). 비우면 이니셜이 보임
  field: "Unity 클라이언트 개발 (게임 · 실시간 3D)",
  school: "",                         // 학교 / 전공. 비우면 숨겨짐
  aboutHeadline: "“끝까지 확인하는” 습관으로, 팀이 믿고 맡길 수 있는 클라이언트 개발자 <b>조규혁</b>입니다.",
  strengths: [                        // About 아래 강점 카드 2개
    { icon: "🔍", title: "측정하고, 고치고, 다시 측정합니다.", desc: "느낌이 아니라 Profiler 수치와 재현 영상으로 문제를 확인하고 결과를 남깁니다." },
    { icon: "🤝", title: "근거를 보여주며 함께 정합니다.", desc: "의견을 낼 때 프로토타입과 데이터를 같이 가져가고, 팀원의 결정을 존중하며 맞춰 갑니다." }
  ],
  about: [
    "게임을 만들며 가장 오래 붙잡는 건 <b>“왜 이렇게 보이지?”</b>라는 질문입니다.",
    "증상을 재현하고, 원인을 측정하고, 고친 뒤 다시 측정하는 과정을 기록으로 남깁니다."
  ],
  /* Career & Contact 섹션 — 비어 있으면 이력은 숨기고 연락처만 보입니다. 채우는 형식:
     { group: "교육", items: [ { period: "시작 – 끝", title: "이름", desc: "설명" } ] } */
  career: [],
  skills: [
    { group: "Engine / Language", items: ["Unity 6", "C#", "HLSL 기초", "C++ (자료구조/알고리즘)"] },
    { group: "Network", items: ["Photon PUN2", "Netcode for GameObjects", "Steamworks"] },
    { group: "Tools", items: ["Git / GitHub", "Unity Profiler", "Addressables", "Jira / Notion"] }
  ]
};

/* 프로젝트 목록 — 위에서부터 순서대로 보입니다.
   detail: false 인 프로젝트는 상세 페이지가 없어 눌러도 이동하지 않습니다.
   video 나 thumb 를 넣으면 칸 오른쪽에, bg 를 넣으면 커서를 올렸을 때 페이지 배경에 나옵니다.
   video 에 유튜브 주소를 넣으면 메인/상세에서 유튜브 영상이, 카드에서는 유튜브 썸네일이 보입니다. */
const PROJECTS = [
  {
    id: "magic-mayhem",
    featured: true,                   // true면 메인 화면 대표 영상에 나옴
    title: "마법은 언제나 대소동!?",
    subtitle: "3D 서브컬처 액션 (PC)",
    showcaseLine: "두 캐릭터를 번갈아 쓰며 보스까지 싸우는 3D 액션",
    status: "팀 프로젝트",
    released: false,
    team: "team",
    period: "2026.11.04 – 2026.12.01 (약 4주)",
    members: "5인 (기획 1 · 클라이언트 4)",
    myRole: "근거리 플레이어 · 3D 모델링",
    video: "https://youtu.be/xRq9ohJxHfI",
    heroVideo: "assets/media/hero/magic-mayhem.mp4",  // 메인 첫 화면에서만 쓰는 짧은 인게임 영상 (같은 이름의 .jpg 가 첫 장면). 없으면 video 사용
    heroColor: ["#14131b", "#2b2738", "#c9bdf0"],    // 메인 첫 화면 바탕색 [기본색, 밝은 색, 직함·버튼의 연한 색]. 게임 분위기에 맞춰 고르기
    bg: "assets/media/bg/magic-mayhem.jpg",   // 메인에서 커서를 올렸을 때 페이지 배경이 되는 장면
    topics: [                         // 상세 창의 탭. items 는 아래 features / troubles 의 title. title 이 highlights 와 같으면 그 설명을 함께 보여 줌
      { title: "카메라 가림 검사 최적화", items: ["카메라 가림 검사 때문에 3초마다 화면이 34ms씩 멈췄다", "가림 검사 공간 분할", "건물이 빽빽한 마을에서 카메라가 캐릭터를 놓쳤다", "상황별 Cinemachine 카메라"] },
      { title: "동작 데이터 조립 구조", items: ["동작 데이터 조립 구조"] },
      { title: "행동 충돌 해결", items: ["공격과 피격·회피가 동시에 실행돼 동작이 겹쳤다", "행동 우선순위 관리자"] },
      { title: "AI 3D 모델", items: ["AI 3D 모델 + Magica Cloth 2"] }
    ],
    thumb: "",
    scene: "e",
    gallery: [],
    summary: "두 캐릭터를 언제든 바꿔 가며 싸우는 <b>3D 서브컬처 액션</b>. 동작 데이터 구조, 행동 충돌 규칙, 상황별 카메라와 그 최적화를 맡았습니다.",
    highlights: [
      { title: "카메라 가림 검사 최적화", desc: "프레임당 검사 비용 <b>2.9ms → 0.003ms</b>, 3초마다 생기던 <b>34ms 멈춤 제거</b> (Profiler)" },
      { title: "동작 데이터 조립 구조", desc: "동작 데이터 <b>8개 · 구간 31개</b>를 실행 코드 수정 없이 조립 (ScriptableObject)" },
      { title: "행동 충돌 해결", desc: "<b>우선순위 규칙 + 입력 예약</b>으로 공격·스킬·회피·피격 충돌 해결" }
    ],
    tech: ["Unity 6", "C#", "Cinemachine", "ScriptableObject", "Magica Cloth 2"],
    links: { github: "", video: "https://youtu.be/xRq9ohJxHfI", store: "" },

    /* ---- 상세: 요약 탭 ---- */
    overview: "두 캐릭터를 번갈아 사용하며 강화하고, 보스 처치까지 진행하는 3D 액션 게임입니다. 언제든 캐릭터를 바꿔 끊김 없이 싸우고, 두 캐릭터가 이어 가는 연계 공격의 쾌감을 목표로 했습니다.",
    myWork: [
      "애니메이션 구간과 타이밍 이벤트를 데이터로 조립하는 동작 구조 설계",
      "우선순위 규칙과 입력 예약으로 공격·스킬·회피·피격 간 행동 충돌 해결",
      "Cinemachine 기반 상황별 카메라 (탐험·전투·보스전)와 카메라 가림 문제 해결",
      "Profiler 분석으로 카메라 가림 검사의 프레임 저하·끊김 최적화",
      "Claude Code를 이용한 3D 모델 적용 · Magica Cloth 2"
    ],
    results: [
      { value: "0.003ms", label: "프레임당 가림 검사 (2.9ms에서)" },
      { value: "없음", label: "3초마다 34ms 화면 멈춤" },
      { value: "31구간", label: "동작 데이터 8개로 조립" }
    ],

    /* ---- 상세: 만든 것 탭 ---- */
    features: [
      { title: "동작 데이터 조립 구조", desc: "데이터 8개 · 구간 31개",
        code: "// 진행도가 At을 지났고, 아직 실행 안 한 이벤트만 실행\nfor (int i = 0; i < effects.Length && i < 64; i++)\n{\n    ulong bit = 1UL << i;\n    if (Progress < effects[i].At || (_playedEffects & bit) != 0) continue;\n\n    _playedEffects |= bit;\n    effects[i].Spawn(_motor.transform, _hitbox);\n}",
        detail: "스킬을 [발도] → [순간이동 베기] x 5 → [납도 폭발]처럼 <b>애니메이션 구간 목록</b>으로 만들고 순서대로 재생합니다.<br><br>애니메이션 에셋이 부족해 클립을 구간별로 잘라 재사용해야 했는데, Animation Event는 타이밍이 클립에 묶여 있어 구간마다 다른 타이밍을 줄 수 없었습니다. 그래서 이펙트·사운드·카메라 이벤트를 클립이 아니라 <b>구간에 정규화 시간(0~1)</b>으로 저장했습니다.<br><br>구간 재생은 Animator의 공용 상태 3칸에 클립만 바꿔 끼우는 방식(AnimatorOverrideController)이라, 새 동작을 추가해도 Animator 파일은 수정하지 않습니다. 이벤트 실행 여부는 <code>ulong</code> 비트마스크로 기록해 프레임이 건너뛰어도 빠지거나 두 번 실행되지 않습니다.<br><br><b>결과</b>: 스킬 3개, 강화 스킬 2개, 반격 등 데이터 8개 · 구간 31개를 같은 구조로 만들었고, 강화는 데이터만 교체했습니다." },
      { title: "행동 우선순위 관리자", desc: "교체 > 피격 > 회피 > 공격·스킬",
        code: "// 허락 규칙: 위에서부터 검사해 처음 맞는 줄로 결정\nprivate bool CanBegin(PlayerBActionType next)\n{\n    if (CurrentAction == PlayerBActionType.None) return true;\n\n    bool attacking = CurrentAction == PlayerBActionType.Attack;\n    if (attacking && next == PlayerBActionType.Skill) return IsInRecovery;\n    ...\n    if (IsInRecovery) return true;\n    return GetPriority(next) > GetPriority(CurrentAction);\n}",
        detail: "공격, 스킬, 회피, 피격, 교체가 각자 캐릭터를 움직여 행동이 충돌했습니다. 모든 행동이 실행 전에 <code>PlayerBActionOwner</code>에게 허락을 받고, <b>우선순위가 더 높은 행동만 끊을 수 있게</b> 했습니다.<br><br>공격 중에 누른 스킬은 버리지 않고 <b>1초간 기억</b>했다가 공격 마무리 동작에 들어서는 순간 시전해 콤보의 속도감을 유지합니다.<br><br>행동마다 if 검사를 두면 조합이 늘수록 빠뜨리기 쉽고, FSM은 \"마무리 동작 중엔 무엇이든 허락\" 같은 예외로 전환 정의가 불어나서, 규칙이 한 함수에 모이는 우선순위 관리자를 골랐습니다." },
      { title: "상황별 Cinemachine 카메라", desc: "탐험 · 전투 · 보스전",
        code: "// 더 긴박한 상황이면 바로 전환\nif (wanted > _mode) { _mode = wanted; _exitStartTime = -1f; return; }\n\n// 덜 긴박한 상황으로는 지연 시간(전투 3초, 보스전 5초)이 지나야 전환\nfloat delay = _mode == CameraMode.Boss ? _bossExitDelay : _exitDelay;\nif (now - _exitStartTime < delay) return;\n_mode = wanted;",
        detail: "가장 가까운 적까지의 거리로 상황을 정하고 카메라 거리·시야각·구도를 바꿉니다.<br><br>· <b>탐험</b>: 기본 거리, FOV 45, 캐릭터 중심<br>· <b>전투</b> (적 15m 안): 1.15배 멀어짐, FOV 50, 화면 중심을 캐릭터와 적 사이(7:3)로<br>· <b>보스전</b> (보스 30m 안): 1.3배 멀어짐, FOV 55, 보스 쪽(6:4)으로 옮기고 보스 키의 30%만큼 시점을 높임<br><br>들어가는 거리와 나가는 거리를 다르게 두고(전투 15m / 20m), 나갈 때는 3초(보스전 5초)를 기다려 경계선 근처에서 시점이 들락날락하지 않게 했습니다." },
      { title: "가림 검사 공간 분할", desc: "2.9ms → 0.003ms",
        code: "// 카메라와 캐릭터 사이를 감싼 칸의 물체만 꺼냄 (10m 칸)\nfor (int x = minX; x <= maxX; x++)\nfor (int z = minZ; z <= maxZ; z++)\n{\n    if (!s_cells.TryGetValue(Key(x, z), out List<int> cell)) continue;\n    foreach (int index in cell)\n    {\n        if (s_stamp[index] == s_query) continue;   // 중복 제거\n        s_stamp[index] = s_query;\n        results.Add(index);\n    }\n}",
        detail: "맵 바닥을 10m 칸으로 나누고 물체를 칸별로 미리 정리해 둔 뒤, 매 프레임 <b>카메라와 캐릭터 사이에 있는 칸의 물체만</b> 확인합니다. 목록은 게임 시작 때 한 번만 만듭니다. 여러 칸에 걸친 물체는 검사 번호(stamp)로 한 번만 담습니다." },
      { title: "AI 3D 모델 + Magica Cloth 2", desc: "머리카락·옷 흔들림", media: "", scene: "e",
        detail: "Tripo AI로 만든 모델을 Claude Code를 활용해 Unity에 적용하고, Magica Cloth 2로 머리카락과 옷이 자연스럽게 흔들리게 했습니다." }
    ],

    /* ---- 상세: 문제 해결 탭 ---- */
    troubles: [
      {
        title: "건물이 빽빽한 마을에서 카메라가 캐릭터를 놓쳤다",
        before: "가린 물체를 반투명하게 처리",
        after: "가린 물체 바로 앞까지 카메라를 당김",
        symptom: "맵이 건물·담장·나무가 빽빽한 마을이라 3인칭 카메라가 <b>벽에 막히거나 캐릭터가 물체에 가려지는 문제</b>가 계속 생겼습니다.",
        cause: "맵의 모든 물체가 같은 레이어라 벽인지 소품인지 구분할 수 없었고, 맵 오브젝트의 약 37%에는 Collider도 없었습니다. Layer는 팀 전체가 쓰는 설정이라 바꿀 수 없었습니다.",
        tried: "① 가린 물체 반투명 → 카메라가 벽·지형에 부딪혀 앞뒤로 튕김<br>② 탐험·전투·보스전 카메라 분리 → 적이 앞을 지나가면 카메라가 당겨져 구도가 무너짐<br>③ 적은 가림 판정에서 빼고 화면 중심을 적 쪽으로 → 캐릭터가 보스를 가림<br>④ 보스 키에 맞춰 시점을 높이고 투명화 판정 다듬기 → 창문·담장·나뭇잎이 깜빡이고 건물이 통째로 반투명해짐<br>⑤ 카메라 당기기 → 당기면 가림이 풀려 멀어지고, 멀어지면 또 당겨지는 반복",
        fix: "기준을 물체의 종류가 아니라 <b>시선을 얼마나 가리는지</b>로 바꿨습니다. <code>Physics.RaycastNonAlloc</code>으로 캐릭터의 발·가슴·머리 세 지점까지 광선을 쏘고, 충돌체가 없는 물체는 Bounds로 판단합니다. 가리는 물체가 있으면 각도는 그대로 두고 그 물체 앞 0.3m까지 거리만 줄입니다.<br>반복을 막기 위해 가림 검사는 <b>당기기 전의 원래 카메라 자리</b>에서 하고, 당길 거리를 정하면 <b>도착할 때까지 다시 검사하지 않습니다.</b>",
        result: "건물이 빽빽한 곳에서도 캐릭터가 가려지지 않고, 깜빡임이나 튕김 없이 시점이 이어집니다. 전투와 보스전에서는 캐릭터와 적이 항상 함께 화면에 담깁니다.<br><b>배운 점</b>: 연출에 필요한 Layer·Tag 규칙은 기능을 만들기 전에 팀과 먼저 합의해야 합니다.",
        beforeMedia: "", afterMedia: "", scene: "e",
        metrics: []
      },
      {
        title: "카메라 가림 검사 때문에 3초마다 화면이 34ms씩 멈췄다",
        before: "맵 물체 약 2.4만 개를 매 프레임 전부 확인",
        after: "10m 칸으로 나눠 사이에 있는 칸만 확인",
        symptom: "가림 검사를 넣은 뒤 매 프레임이 무거워지고, <b>3초마다 화면이 멈추는</b> 문제가 생겼습니다.",
        cause: "Profiler로 보니 가린 물체를 찾으려고 <b>맵의 물체 약 2.4만 개를 매 프레임 전부</b> 확인해 2.9ms가 걸렸고, 물체 목록을 <b>3초마다 처음부터 다시 만들어</b> 그때마다 34ms씩 멈췄습니다.",
        tried: "물리 충돌 검사(Raycast)만으로는 찾을 수 없었습니다. 창문·나뭇잎처럼 충돌체가 없는 물체가 맵의 약 37%였기 때문입니다. 그래서 물체 목록은 그대로 쓰되 확인하는 범위를 줄이기로 했습니다.",
        fix: "맵 바닥을 10m 칸으로 나눠 물체를 칸별로 정리하고, 매 프레임 카메라와 캐릭터 사이 칸의 물체만 확인합니다. 목록은 게임 시작 때 한 번만 만듭니다.",
        beforeMedia: "", afterMedia: "", scene: "c",
        metrics: [
          { label: "매 프레임 확인 비용", from: "2.9ms", to: "0.003ms" },
          { label: "확인하는 물체 수", from: "약 2.4만 개", to: "수십~수백 개" },
          { label: "화면 멈춤", from: "3초마다 34ms", to: "없음" }
        ]
      },
      {
        title: "공격과 피격·회피가 동시에 실행돼 동작이 겹쳤다",
        before: "각 행동이 캐릭터를 직접 움직임",
        after: "행동 관리자가 우선순위로 하나만 허락",
        symptom: "공격, 스킬, 회피, 피격, 교체가 각자 캐릭터를 움직여서, 공격과 피격이 동시에 실행되는 등 행동이 충돌했습니다.",
        cause: "행동끼리 실행 순서나 끊을 수 있는지에 대한 규칙이 한곳에 없었습니다.",
        fix: "모든 행동은 실행 전에 <code>PlayerBActionOwner</code>에게 사용권을 요청하고, 우선순위(교체 4 > 피격 3 > 회피 2 > 공격·스킬 1)가 더 높은 행동만 끊을 수 있게 했습니다. 끊긴 행동은 알림을 받아 스스로 정리합니다. 공격 중 누른 스킬은 1초간 기억했다가 마무리 동작에서 시전합니다.",
        result: "행동이 겹치는 문제가 사라졌고, 공격 → 스킬 → 회피로 이어지는 콤보가 가능해졌습니다. 이후 기능을 추가할 때는 행동 파일은 건드리지 않고 허락 규칙에만 몇 줄씩 추가했습니다.",
        beforeMedia: "", afterMedia: "", scene: "b",
        metrics: []
      }
    ]
  },

  {
    id: "recoil-rush",
    featured: true,
    title: "Recoil-Rush",
    subtitle: "반동으로만 움직이는 2D 액션 플랫포머",
    showcaseLine: "총의 반동으로만 이동해 보스까지 가는 2D 액션",
    status: "팀 프로젝트",
    released: false,
    team: "team",
    period: "2026.09.17 – 2026.10.15 (약 4주)",
    members: "4인 개발",
    myRole: "적 몬스터 · 보스 몬스터",
    video: "https://youtu.be/AwU4q6FPzss",
    heroVideo: "assets/media/hero/recoil-rush.mp4",
    heroColor: ["#12151c", "#252c3a", "#afc8f0"],
    bg: "assets/media/bg/recoil-rush.jpg",
    topics: [
      { title: "보스 패턴 시스템", items: ["커맨드 패턴 보스 패턴"] },
      { title: "부활 시 적·보스 초기화", items: ["보스방 도착 전에 죽으면, 부활해도 적이 되살아나지 않았다", "부활 시 적·보스 초기화"] },
      { title: "스탯 데이터 분리", items: ["ScriptableObject 스탯 분리"] },
      { title: "드론 · 애니메이션", items: ["드론 사격 각도 계산", "AI 스프라이트 애니메이션 · 이펙트"] }
    ],
    thumb: "",
    scene: "d",
    gallery: [],
    summary: "총을 쏠 때의 <b>반동으로만 이동</b>하는 2D 액션 플랫포머. 적 3종과 3페이즈 보스의 패턴·AI·데이터 구조를 맡았습니다.",
    highlights: [
      { title: "보스 패턴 시스템", desc: "공격 <b>6종</b>으로 <b>3페이즈 · 43개 명령</b>의 보스 패턴 조립 (커맨드 패턴)" },
      { title: "부활 시 적·보스 초기화", desc: "보스 초기화 오류가 <b>적 초기화까지 막던 버그</b> 수정 (옵저버 패턴)" },
      { title: "스탯 데이터 분리", desc: "적 3종 + 보스 스탯을 ScriptableObject <b>4개</b>로 분리, 코드 수정 없이 밸런스 조정" }
    ],
    tech: ["Unity 6", "C#", "Command 패턴", "Observer 패턴", "ScriptableObject"],
    links: { github: "", video: "https://youtu.be/AwU4q6FPzss", store: "" },

    overview: "총을 쏠 때의 반동으로만 이동하며 함정을 넘고 적을 처치해 마지막 보스까지 진행하는 2D 액션 플랫포머입니다. 저는 적 몬스터와 보스 몬스터를 맡았습니다.",
    myWork: [
      "커맨드 패턴 기반 보스 패턴 시스템과 페이즈별 패턴 조립",
      "옵저버 패턴을 이용한 플레이어 부활 시 적·보스 초기화",
      "ScriptableObject를 이용한 적·보스 스탯 데이터 분리",
      "드론 적의 사격 각도 계산과 시야 확인",
      "생성형 AI 스프라이트를 활용한 적·보스 애니메이션과 이펙트 제작"
    ],
    results: [
      { value: "43개", label: "보스 패턴 명령 (공격 6종 · 3페이즈)" },
      { value: "4개", label: "스탯 데이터 에셋 (적 3종 + 보스)" },
      { value: "0줄", label: "패턴 추가·순서 변경 시 보스 실행 코드 수정" }
    ],

    features: [
      { title: "커맨드 패턴 보스 패턴", desc: "공격 6종 · 3페이즈 · 43개 명령",
        code: "public interface IBossCommand\n{\n    IEnumerator Execute(BossController boss);\n}\n\n// 페이즈 = 명령을 순서대로 적은 목록\nnew Cmd_Wait(2.0f),\nnew Cmd_ForwardDash(stat.DashSpeed, stat.DashDuration,\n                    stat.DashChargeTime * 0.8f, ...),",
        detail: "보스의 공격(돌진, 사격, 레이저 등)을 하나씩 <b>독립된 명령 객체</b>로 만들고, 페이즈마다 명령을 순서대로 적은 목록으로 패턴을 구성했습니다. 보스는 목록에서 명령을 하나 꺼내 끝날 때까지 실행한 뒤 다음 명령을 꺼낼 뿐, 그게 돌진인지 레이저인지 모릅니다.<br><br>공격에 필요한 수치는 명령을 만들 때 함께 넣어서, 새 클래스 없이 수치만 바꿔(차징 시간 0.8배·0.5배, 속도 1.2배) 페이즈가 올라갈수록 보스가 빨라지게 했습니다.<br><br>FSM은 순서 하나를 바꿔도 여러 상태를 고쳐야 해서 커맨드 패턴을 골랐습니다. 페이즈 목록을 별도 파일로 빼고 사용 가이드를 달아 팀원도 목록만 고쳐 구성을 조정할 수 있었습니다." },
      { title: "부활 시 적·보스 초기화", desc: "옵저버 패턴",
        code: "// 부활 기능(팀원 코드)은 이벤트만 발생\nOnRespawnEvent?.Invoke();\n\n// 적·보스는 구독해 두고 스스로 초기화\nRespawnManager.Instance.OnRespawnEvent += ResetEnemy;\nRespawnManager.Instance.OnRespawnEvent += ResetBossRoom;",
        detail: "부활 기능은 팀원이, 되돌려야 할 적·보스는 제가 만들었습니다. 부활 기능이 적·보스를 직접 찾으면 적이 바뀔 때마다 팀원의 코드도 고쳐야 해서, 부활 이벤트를 구독한 쪽이 <b>스스로 처음 모습으로 돌아가게</b> 했습니다.<br><br>적은 맵에 남은 것을 오브젝트 풀에 돌려놓고 다시 꺼낼 때 체력·상태·속도를 초기화하고, 보스는 위치·체력·페이즈·이펙트를 되돌립니다." },
      { title: "ScriptableObject 스탯 분리", desc: "공통 + 전용 스탯 상속",
        code: "public class EnemyStatDataSO : ScriptableObject\n{\n    [Header(\"공통 스탯\")]\n    public int MaxHp = 1;\n    public float Speed = 1f;\n    public float AttackRange = 3f;\n}\n\n[CreateAssetMenu(menuName = \"Enemy/Stat/Drone\")]\npublic class DroneStatDataSO : EnemyStatDataSO\n{\n    [Tooltip(\"드론이 아래로 쏠 수 있는 최대 각도입니다.\")]\n    public float MinAttackAngle = -60f;\n}",
        detail: "적 3종(소총수, 기관총 사수, 드론)과 보스의 체력·속도·사거리를 ScriptableObject 에셋으로 분리했습니다. 공통 스탯은 부모 <code>EnemyStatDataSO</code>에, 전용 스탯은 상속한 자식에 둡니다. 같은 종류의 적은 에셋 하나를 공유해 값 하나만 바꾸면 전체에 반영됩니다.<br><br>모든 항목에 <code>[Header]</code>, <code>[Tooltip]</code>을 달아 팀원도 인스펙터에서 바로 조정할 수 있게 했습니다." },
      { title: "드론 사격 각도 계산", desc: "각도 확보 후 사격 · 벽 너머 금지",
        code: "// 높이 차 / tan(아래로 쏠 수 있는 최대 각도) = 필요한 최소 수평 거리\nfloat angleRad = Mathf.Abs(_droneStatDataSo.MinAttackAngle) * Mathf.Deg2Rad;\nrequiredXMove = Mathf.Abs(distanceY) / Mathf.Tan(angleRad);\n\n// 너무 가까우면 물러나고, 아니면 플레이어 X좌표를 추적\nif (currentDistanceX < requiredXMove)\n    return playerTransform.position.x + requiredXMove * directionSign;",
        detail: "드론은 아래 60° ~ 위 15° 안에서만 쏠 수 있어서, 플레이어가 바로 아래로 들어오면 쏠 수 없었습니다. 높이 차이로 그 각도를 만들기 위한 <b>최소 수평 거리</b>를 구해 그만큼 물러나게 하고, 쏘기 전에 Raycast로 장애물을 확인해 벽 너머로는 쏘지 않게 했습니다." },
      { title: "AI 스프라이트 애니메이션 · 이펙트", desc: "보스 패턴 · 공격 · 피격 · 사망", media: "", scene: "d",
        detail: "팀원이 생성형 AI로 만든 스프라이트 시트로 보스 패턴, 공격, 피격, 사망 애니메이션을 만들었습니다. 부족한 동작은 프레임 재사용, 위치·크기 조정, 스쿼시 연출로 보완했습니다. 총구 화염, 폭발, 레이저, 잔상 이펙트는 ChatGPT로 스프라이트를 생성해 Unity 애니메이션으로 만들었습니다.<br><br><b>한계와 다음</b>: 모델과 이펙트를 따로 생성해 그림체가 맞지 않았습니다. 다음에는 통일된 스타일의 에셋을 기준으로 삼고 부족한 부분만 AI로 보충하려 합니다." }
    ],

    troubles: [
      {
        title: "보스방 도착 전에 죽으면, 부활해도 적이 되살아나지 않았다",
        before: "등장 전(꺼진) 보스까지 초기화 → 오류",
        after: "등장 전 보스는 초기화를 건너뜀",
        symptom: "보스방에 들어가기 전에 죽고 부활하면, 처치했던 적들이 다시 나타나지 않았습니다.",
        cause: "보스는 보스방에 들어가기 전까지 꺼져 있어 <code>Awake</code>가 실행되지 않았고, Rigidbody·Animator 참조가 비어 있었습니다. 보스방은 부활 이벤트를 받으면 보스 등장 여부와 상관없이 초기화를 호출해 <b>NullReferenceException</b>이 났습니다. C# 이벤트는 등록된 메서드를 차례로 호출하기 때문에, 이 오류로 <b>뒤에 있던 적 초기화까지 실행되지 않았습니다.</b>",
        fix: "<code>ResetBoss</code>에서 보스가 아직 등장 전이라 참조가 비어 있으면 오류 없이 건너뛰게 했습니다. 아직 켜진 적 없는 Animator는 재생하지 않습니다.",
        result: "부활하면 적은 같은 자리에 다시 나타나고, 보스는 1페이즈부터 다시 시작합니다.<br><b>배운 점</b>: 한 이벤트에 여러 기능이 연결돼 있으면 한 곳의 오류가 다른 기능까지 멈출 수 있습니다. 이벤트를 받는 쪽은 준비가 안 된 상태에서도 안전하게 동작해야 합니다.",
        beforeMedia: "", afterMedia: "", scene: "d",
        metrics: []
      }
    ]
  },

  {
    id: "kingdom",
    featured: true,
    title: "자라나라 왕국왕국",
    subtitle: "2D 방치형 성장 게임 (WebGL)",
    showcaseLine: "서버까지 혼자 3일 만에 만든 인크리멘탈 게임",
    status: "게임잼",
    released: false,
    team: "solo",
    period: "2026.12.22 – 2026.12.24 (3일)",
    members: "1인 개발",
    myRole: "기획 · 클라이언트 · 서버",
    video: "assets/media/kingdom/play.mp4",
    heroVideo: "assets/media/hero/kingdom.mp4",
    heroColor: ["#121819", "#253331", "#aedcc6"],
    bg: "assets/media/bg/kingdom.jpg",
    topics: [
      { title: "서버 저장과 구매", items: ["건물을 사면 방금 모은 재화가 사라질 수 있었다", "Supabase RPC와 RLS", "혼자 하는데 “다른 곳에서 접속했어요” 오류가 날 수 있었다"] },
      { title: "네트워크 예외 처리", items: ["토큰 갱신과 자동 재시도", "멈추지 않는 비동기 통신", "지운 계정으로 자동 로그인하면 오류 팝업이 떴다", "서버를 바꿔 끼우는 구조"] },
      { title: "전투 메모리 최적화", items: ["전투 중에 쓰고 버리는 메모리가 매 프레임 쌓였다", "오브젝트 풀을 썼는데도 피해 숫자가 메모리를 계속 썼다", "실제 병사와 그리는 병사 분리"] },
      { title: "구조와 개발 방식", items: ["전투와 연출 분리", "빌드 없이 밸런스 수정", "AI 하네스 엔지니어링"] }
    ],
    thumb: "",
    scene: "a",
    gallery: ["assets/media/kingdom/shot1.jpg", "assets/media/kingdom/shot2.jpg", "assets/media/kingdom/shot3.jpg"],
    summary: "고기·나무·금을 모아 왕국을 키우는 <b>인크리멘탈 게임</b>. 게임 규칙은 단순하게 두고 <b>서버 연동과 네트워크 예외 처리</b>를 제대로 만드는 것을 목표로 했습니다.",
    highlights: [
      { title: "서버 저장과 구매", desc: "저장과 구매를 <b>한 트랜잭션</b>으로 묶어 재화 손실 방지 (Supabase RPC)" },
      { title: "네트워크 예외 처리", desc: "토큰 갱신 · 자동 재시도 · 요청 ID로 <b>끊김과 중복 요청</b> 처리" },
      { title: "전투 메모리 최적화", desc: "전투 코드의 프레임당 메모리 할당 <b>140 B → 9.6 B</b> (Profiler)" }
    ],
    tech: ["Unity 6", "C#", "URP 2D", "Awaitable", "Supabase", "PostgreSQL", "Claude Code"],
    links: { play: "https://jokyuhyeok.itch.io/five-towers", github: "https://github.com/jokyuhyeok/five-towers", video: "", store: "" },

    overview: "고기, 나무, 금을 모아 일꾼, 병사, 건물을 키우는 왕국 성장 게임입니다. 건물 4채가 함께 자라면 왕국의 색이 바뀌며 승급하고, 최종 보스를 쓰러뜨리면 클리어합니다.",
    myWork: [
      "Supabase 서버 함수(RPC)와 접근 권한(RLS) 설계",
      "요청 큐 · 토큰 갱신 · 재시도로 통신 오류 처리",
      "인터페이스와 이벤트로 서버 · 전투 · 연출 분리",
      "Profiler 분석으로 전투 중 메모리 할당 최적화",
      "Claude Code와 기획 · 구현 · 검증하는 작업 흐름 구성"
    ],

    features: [
      { title: "Supabase RPC와 RLS", desc: "구매는 서버가 계산 · 직접 수정은 403",
        media: "assets/media/kingdom/rpc-rls.mp4", scene: "a",
        detail: "건물을 사면 서버 함수(<b>RPC</b>)가 비용을 계산하고, 재화를 확인한 뒤, 비용 차감과 레벨업을 한 트랜잭션으로 저장합니다.<br><br>플레이어 데이터에는 접근 권한(<b>RLS</b>)을 설정해 자기 데이터만 읽을 수 있고, 재화를 직접 고치는 요청은 403으로 거절됩니다.<br><br>방치 보상은 기기 시계가 아니라 서버에 기록된 <b>마지막 저장 시각과 현재 서버 시각의 차이</b>로 계산해, 시계를 앞당겨도 더 받을 수 없습니다. 최대 8시간까지 쌓입니다." },
      { title: "멈추지 않는 비동기 통신", desc: "Awaitable · 요청 큐 · 타임아웃",
        media: "assets/media/kingdom/async.mp4", scene: "a",
        detail: "10초마다 진행 상황을 저장하는데, 응답을 기다리느라 게임이 멈추면 저장할 때마다 화면이 끊깁니다. <b>UnityWebRequest와 Awaitable</b>로 비동기 통신을 구현해, 기다리는 동안에도 채굴과 전투가 계속됩니다.<br><br>요청은 <b>요청 큐</b>에 넣어 하나씩 보내고, 10초 안에 응답이 없으면 타임아웃으로 처리합니다. 구매는 저장과 달리 응답이 올 때까지 입력을 막아 두 번 눌러도 한 번만 구매됩니다.<br><br>영상의 왼쪽은 비교를 위한 설명용 예시입니다." },
      { title: "토큰 갱신과 자동 재시도", desc: "401 갱신 · 1초, 2초 재시도 · 요청 ID",
        media: "assets/media/kingdom/token-refresh.mp4", scene: "a",
        detail: "오래 플레이하면 로그인 토큰이 만료돼 저장이 401로 거절됩니다. 로그인 화면으로 보내지 않고 <b>새 토큰을 받아 실패한 요청을 자동으로 다시 보냅니다.</b><br><br>인터넷이 끊기면 1초, 2초 간격으로 재시도합니다. 서버가 구매를 처리한 뒤 응답만 끊겼을 때 두 번 결제되지 않도록, 요청마다 <b>고유 ID</b>를 붙이고 이미 처리한 ID면 처음 결과를 돌려줍니다." },
      { title: "서버를 바꿔 끼우는 구조", desc: "인터페이스 + 의존성 주입",
        media: "assets/media/kingdom/di-server.mp4", scene: "a",
        detail: "서버 통신을 <b>인터페이스</b>로 분리하고, 쓸 서버는 게임을 시작할 때 넣어 줍니다(<b>의존성 주입</b>). 게임 코드는 어떤 서버인지 모르기 때문에 설정 하나로 실제 서버와 가짜 서버를 바꿀 수 있습니다.<br><br>덕분에 끊김과 느린 응답 등 <b>7가지 상황</b>을 가짜 서버로 시험했습니다." },
      { title: "전투와 연출 분리", desc: "옵저버 패턴 (C# event)",
        media: "assets/media/kingdom/observer.mp4", scene: "a",
        detail: "보스가 나오면 리본이 뜨고, 화면이 흔들리고, 음악이 바뀝니다. 전투 코드는 보스가 나왔다는 <b>알림만</b> 보내고, 화면 코드가 알림을 받아 연출을 시작합니다.<br><br>연출을 추가하거나 바꿔도 전투 코드는 고치지 않습니다." },
      { title: "실제 병사와 그리는 병사 분리", desc: "화면에는 최대 15명",
        media: "assets/media/kingdom/crowd.mp4", scene: "a",
        detail: "병사는 계속 늘어나는데 모두 그리면 화면이 복잡해지고 웹 브라우저가 처리할 일도 많아집니다. 그래서 실제 병사 수와 그리는 수를 나눠 화면에는 <b>최대 15명</b>만 그립니다.<br><br>그리지 않은 병사의 공격력과 체력은 그려진 병사에게 같은 배율로 나눠, 전체 힘은 그대로 유지됩니다." },
      { title: "빌드 없이 밸런스 수정", desc: "데이터 기반 설계 · Supabase MCP",
        media: "assets/media/kingdom/balance.png", scene: "a",
        detail: "게임 수치를 코드에서 분리해 <b>Supabase</b>에 저장하고, 접속할 때 받아 오게 했습니다. 받은 값은 Dictionary에 담아 이름으로 바로 찾습니다.<br><br>AI와 서버를 <b>MCP</b>로 연결해, 수치를 고치면 약 6.5분 걸리는 빌드 없이 다음 접속부터 적용됩니다." },
      { title: "AI 하네스 엔지니어링", desc: "기획 → 구현 → 검증, 결정은 직접",
        media: "assets/media/kingdom/ai-flow.png", scene: "a",
        detail: "Claude Code에게 코드만 맡기지 않고 <b>기획, 구현, 검증 순서로 작업하는 흐름</b>을 만들었습니다. 단계마다 AI가 할 일을 정해 두고 마지막 결정은 모두 제가 했습니다.<br><br>AI가 문제를 찾으면 바로 고치지 않고 멈춰서 선택지를 보고하게 했고, 규칙은 파일로 고정하고 커밋할 때 Git 훅이 자동으로 검사합니다." }
    ],

    troubles: [
      {
        title: "건물을 사면 방금 모은 재화가 사라질 수 있었다",
        before: "구매 요청만 보냄",
        after: "지금 가진 재화도 함께 보내 한 번에 처리",
        symptom: "건물을 살 때 <b>아직 저장되지 않은 재화가 사라질 수 있는 문제</b>를 설계 단계에서 발견했습니다.",
        cause: "재화는 10초마다 저장하기 때문에 그 사이에 모은 양은 서버가 모릅니다. 이때 구매하면 서버의 옛 값이 화면에 덮입니다.",
        fix: "구매할 때 지금 가진 재화도 함께 보내고, 서버에서 저장과 구매를 하나의 <b>트랜잭션</b>으로 묶었습니다. 서버는 벌 수 있는 양인지 먼저 검사하고, 중간에 실패하면 모두 취소합니다.",
        result: "방금 모은 재화까지 지키면서 건물을 살 수 있습니다.",
        media: "assets/media/kingdom/transaction.mp4", scene: "a",
        metrics: []
      },
      {
        title: "혼자 하는데 “다른 곳에서 접속했어요” 오류가 날 수 있었다",
        before: "누르자마자 구매 요청을 만듦",
        after: "저장이 끝난 뒤 새 번호로 만듦",
        symptom: "자동 저장과 구매가 겹치면, 혼자 플레이하는데도 다른 기기에서 접속했다는 오류가 날 수 있었습니다.",
        cause: "서버는 저장할 때마다 <b>저장 번호</b>를 올리고, 번호가 다르면 다른 기기로 봅니다. 저장이 끝나기 전에 만든 구매 요청에는 옛 번호가 들어갔습니다.",
        tried: "① 요청 큐가 보내기 직전에 본문을 만들기 → 이미 검증한 큐 구조를 바꿔야 함<br>② 오류가 오면 조용히 다시 불러오기 → 진짜 다중 접속과 구분할 수 없음",
        fix: "저장과 구매를 <code>PlayerSync</code> 한 창구로 모아, <b>앞의 요청이 끝난 뒤 최신 번호로</b> 다음 요청을 만들게 했습니다.",
        result: "저장과 구매가 겹쳐도 오류 없이 순서대로 처리됩니다.",
        media: "assets/media/kingdom/version.mp4", scene: "a",
        metrics: []
      },
      {
        title: "오브젝트 풀을 썼는데도 피해 숫자가 메모리를 계속 썼다",
        before: "숫자를 껐다 켜며 재사용",
        after: "켜 둔 채 보이지 않게만 바꿈",
        symptom: "피해 숫자를 풀에서 꺼내 다시 쓰는데도, 숫자가 뜰 때마다 메모리를 새로 썼습니다.",
        cause: "<code>SetActive(true)</code>를 할 때마다 TextMeshPro가 <b>글자 준비 작업을 처음부터 반복</b>하고 있었습니다.",
        fix: "숫자를 끄지 않고 글자를 비운 뒤 <code>MeshRenderer</code>만 꺼서 숨겼습니다.",
        result: "전투 12초 동안 144번 반복되던 준비 작업이 없어졌습니다.<br><b>배운 점</b>: 풀링해도 <code>SetActive</code>는 공짜가 아닙니다.",
        media: "assets/media/kingdom/pool.png", scene: "a",
        metrics: [{ label: "글자 준비 작업 (전투 12초)", from: "144번", to: "0번" }]
      },
      {
        title: "전투 중에 쓰고 버리는 메모리가 매 프레임 쌓였다",
        before: "foreach가 매번 임시 객체 생성",
        after: "for문으로 바꿔 임시 객체 제거",
        symptom: "쓰고 버린 메모리가 쌓이면 유니티가 이를 치우느라(GC) 게임이 잠깐 멈출 수 있습니다.",
        cause: "Profiler로 측정해 보니 왕국 등급을 찾는 코드가 실행될 때마다 40 B를 만들고 있었습니다. <code>IReadOnlyList</code>에 <code>foreach</code>를 쓰면 열거자가 박싱되기 때문입니다.",
        fix: "인덱스 <code>for</code>문으로 바꿔 임시 객체가 생기지 않게 했습니다.",
        result: "전투 코드의 메모리 할당이 크게 줄었습니다. 유니티 에디터에서 잰 값이며, 게임 속도(FPS)는 고치기 전과 비슷했습니다.",
        media: "assets/media/kingdom/gc.png", scene: "a",
        metrics: [{ label: "전투 코드 프레임당 할당 (평균)", from: "140 B", to: "9.6 B" }]
      },
      {
        title: "지운 계정으로 자동 로그인하면 오류 팝업이 떴다",
        before: "기기에 남은 토큰을 그대로 사용",
        after: "로그인할 때 늘 새 토큰을 받음",
        symptom: "계정을 지운 뒤 게임을 다시 켜면, 로그인 창 대신 “서버에서 데이터를 받지 못했어요” 팝업이 떴습니다.",
        cause: "접근 토큰(JWT)은 서명과 만료 시각만 확인하기 때문에 <b>계정이 지워져도 만료 전까지 통과</b>합니다. 그래서 데이터 조회가 빈 목록으로 돌아왔고, 게임은 이를 받기 실패로 봤습니다.",
        fix: "로그인 화면의 자동 로그인은 늘 갱신 토큰으로 새 토큰을 받게 했습니다. 갱신 토큰은 서버 DB에 있는 값이라, 갱신이 성공하면 계정이 있다는 확인이 됩니다.",
        verify: "같은 토큰으로 고치기 전과 후를 재현해, 팝업 없이 로그인 창으로 가는 것을 확인했습니다.",
        result: "<b>배운 점</b>: 토큰이 유효하다는 것이 계정이 있다는 뜻은 아닙니다.",
        metrics: []
      }
    ]
  },

  {
    id: "witch-hunter",
    featured: true,
    title: "Witch Hunter",
    subtitle: "LLM 추리 게임 (PC)",
    showcaseLine: "질문을 직접 입력해 용의자를 심문하고 마녀를 찾는 LLM 추리 게임",
    status: "팀 프로젝트", released: false, team: "team",
    period: "2025.03.21 – 2025.06.13 (약 12주)",
    members: "4인 (기획 1 · 클라이언트 2 · LLM 2)",
    myRole: "LLM 연구 · AI 폴리싱 · DB",
    video: "assets/media/witch-hunter/play.mp4",
    heroVideo: "assets/media/witch-hunter/play.mp4",
    heroColor: ["#17140f", "#33291c", "#e6cfa3"],
    bg: "assets/media/bg/witch-hunter.jpg",
    topics: [
      { title: "게임 흐름과 LLM", items: ["게임 흐름에 따른 LLM 활용", "용의자 중에 마녀가 없는 판이 생길 수 있었다"] },
      { title: "NPC 응답 파이프라인", items: ["LangGraph 기반 NPC 응답 파이프라인", "LLM 응답 형식이 흔들려 게임이 멈출 수 있었다"] },
      { title: "벡터 DB 기억", items: ["벡터 DB로 만든 NPC의 기억"] },
      { title: "토큰 최적화", items: ["토큰 최적화", "토큰 최적화 재검증: 기억 누락 발견부터 단계별 절감까지"] },
      { title: "무너지는 거짓말", items: ["감정에 따라 무너지는 거짓말"] }
    ],
    thumb: "",
    scene: "c",
    gallery: ["assets/media/witch-hunter/shot1.jpg", "assets/media/witch-hunter/shot2.jpg"],
    summary: "질문을 직접 입력해 용의자 5명을 심문하고 마녀를 찾는 <b>LLM 추리 게임</b>. NPC 응답 구조를 함께 설계하고, <b>벡터 DB · 토큰 최적화 · 대사 품질</b>을 맡았습니다.",
    highlights: [
      { title: "NPC 응답 파이프라인", desc: "입력 필터부터 저장까지 <b>5단계</b>로 나눈 응답 구조 (LangGraph, 2인 공동)" },
      { title: "토큰 최적화", desc: "<b>기억 선별 · 답변 길이 제한 · 모델 분리</b>로 불필요한 토큰 줄이기" },
      { title: "무너지는 거짓말", desc: "스트레스와 불안이 쌓일수록 <b>마녀의 거짓말이 흔들리는</b> 대사 설계" }
    ],
    tech: ["Unity 2021.3", "C#", "Python", "FastAPI", "LangGraph", "ChromaDB", "OpenAI API"],
    links: { github: "", video: "", store: "" },

    overview: "15세기 유럽 마을에 온 이단 심문관이 되어, 용의자 5명 사이에 숨은 마녀를 찾는 추리 게임입니다. 주민과 대화하고 심문하며, 증거를 모아 마지막 재판에서 마녀를 지목합니다. 마을과 사건, 용의자, 대사를 LLM이 만들어 플레이할 때마다 이야기가 달라집니다.",
    myWork: [
      "NPC 응답 파이프라인 설계 (LangGraph, 2인 공동)",
      "ChromaDB 연동 · NPC별 대화와 이동 경로 저장",
      "기억 선별 · 답변 길이 제한 · 모델 분리로 토큰 최적화",
      "감정 단계별 대사 규칙과 성격 14종 · 말투 설계",
      "용의자 이름 · 성별 · 연령 · 소개글 생성 프롬프트 개선"
    ],

    features: [
      { title: "게임 흐름에 따른 LLM 활용", desc: "사건 생성 → 증거 → 대화 → 재판 · 2인 공동",
        media: "assets/media/witch-hunter/flow.mp4", scene: "c",
        detail: "게임이 진행되는 단계마다 LLM이 필요한 내용을 만듭니다.<br><br>· <b>새 게임</b>: 마을과 사건, 용의자 5명을 JSON으로 생성<br>· <b>하루 시작</b>: NPC의 이동 경로와, 마녀의 경로를 바탕으로 한 증거 생성<br>· <b>대화와 심문</b>: 직접 입력한 질문과 제출한 증거에 맞는 대사 생성<br>· <b>최종 재판</b>: 용의자 5명의 최종 발언 생성<br><br>저는 용의자가 비슷하게 나오지 않도록 <b>성격을 3종에서 14종으로 늘리고</b>, 성별과 연령을 추가하고, 이름과 소개글의 생성 규칙을 다듬었습니다." },
      { title: "LangGraph 기반 NPC 응답 파이프라인", desc: "필터 → 감정 → 기억 → 답변 → 저장 · 2인 공동",
        media: "assets/media/witch-hunter/pipeline.png", scene: "c",
        detail: "질문 하나를 다섯 단계로 나눠 처리합니다. 단계마다 역할이 하나라서, 프롬프트나 모델을 바꿀 때 해당 단계만 고치면 됩니다.<br><br>시대에 맞지 않는 질문은 첫 단계에서 걸러 이유를 돌려주고, 남은 LLM 호출은 건너뜁니다.<br><br>Unity는 로컬 <b>FastAPI</b> 서버에 HTTP로 질문을 보내고, 콜백으로 답변을 받아 대화창에 출력합니다." },
      { title: "벡터 DB로 만든 NPC의 기억", desc: "ChromaDB · NPC별 저장과 검색",
        media: "assets/media/witch-hunter/memory.mp4", scene: "c",
        detail: "NPC가 한 말과 다녀온 장소를 <b>ChromaDB</b>에 문장으로 저장합니다. NPC 이름을 메타데이터로 함께 넣어, 다른 인물의 기억이 섞이지 않게 검색합니다.<br><br>최종 재판에서는 NPC마다 관련 기억을 최대 3개씩 찾아 <b>최종 발언을 만드는 재료</b>로 씁니다." },
      { title: "토큰 최적화", desc: "기억 선별 · 길이 제한 · 모델 분리",
        lang: "Python",
        code: "# 검색한 기억에 점수를 매겨 상위 3개만 사용\nfor m in memories:\n    score = 0\n    if npc_name and npc_name in m:\n        score += 2              # 본인과 관련된 기억\n    if \"사회자\" in m:\n        score += 1              # 마을과 사건 설정\n    score += len(m) / 50        # 정보량\n    scored.append((score, m))\n\nsorted_memories = sorted(scored, key=lambda x: x[0], reverse=True)\nselected = [mem for _, mem in sorted_memories[:max_len]]",
        detail: "질문할 때마다 LLM을 세 번 호출하기 때문에, 프롬프트가 길어지면 비용과 대기 시간이 함께 늘어납니다. 세 가지 방법으로 줄이도록 설계했습니다.<br><br>· <b>기억 선별</b>: 검색한 기억 5개 중 3개, 최근 대화 5개 중 2개만 고르기<br>· <b>답변 길이 제한</b>: 짧은 2문장, 최대 3문장. 대화창에서 읽기도 편해짐<br>· <b>모델 분리</b>: 대사에는 상위 모델(GPT-4), 필터와 감정 판정에는 가벼운 모델(GPT-3.5) 사용" },
      { title: "감정에 따라 무너지는 거짓말", desc: "스트레스 · 불안 3단계 · 시민과 마녀 분리",
        media: "assets/media/witch-hunter/lie.mp4", scene: "c",
        detail: "압박하는 질문을 받으면 NPC의 스트레스와 불안(0~100)이 오르고, 수치에 따라 대사가 세 단계로 달라집니다.<br><br>· <b>시민</b>: 말투는 격해져도 내용은 끝까지 사실<br>· <b>마녀</b>: 침착한 거짓말 → 장황한 변명과 모순 → 문장이 끊기며 거짓말이 무너짐<br><br>시민과 마녀의 규칙을 따로 두어, <b>말의 앞뒤가 맞는지가 추리의 단서</b>가 되게 했습니다.<br><br>영상의 베르나르는 “왜 우물에 갔겠어?”라고 되묻더니, 심문에서 압박하자 매일 우물 옆을 지나간다고 말합니다. 이 판의 마녀였습니다." }
    ],

    // wip: true 는 아직 진행 중인 문제. 고치고 측정한 뒤 after / fix / verify / result / metrics 를 채우고 wip 을 지우기
    troubles: [
      {
        title: "토큰 최적화 재검증: 기억 누락 발견부터 단계별 절감까지",
        before: "토큰은 적지만 NPC가 앞의 말을 잊음",
        after: "기억을 연결한 뒤 단계별로 절감 (진행 중)",
        symptom: "프롬프트를 짧게 유지해 토큰은 적었지만, NPC가 <b>앞에서 한 말을 이어 가지 못했습니다.</b>",
        cause: "검색한 기억과 최근 대화를 골라 두고도, 답변 프롬프트에 <b>그 내용을 넣을 자리가 없었습니다.</b> 토큰이 적었던 데에는 기억이 빠진 영향도 있었습니다. 마을과 사건 설정도 읽는 위치가 실제 파일과 달라 DB에 저장되지 않았습니다.",
        fix: "<b>진행 중입니다.</b> 기억을 모두 연결한 상태를 기준으로 잡고, 기억 선별과 답변 길이 제한을 하나씩 켜며 줄입니다.",
        verify: "같은 모델과 같은 질문으로 단계마다 입력·출력 토큰과 앞 대화와의 일치 여부를 잴 예정입니다. 결과는 측정한 뒤 추가합니다.",
        lang: "Python",
        code: "# 기억과 대화를 골라서 넘기지만\nprompt = template.format(\n    memory=memory_text,\n    history=history_text,\n    question=question, ...\n)\n\n# 템플릿에는 {memory}, {history} 자리가 없어 조용히 버려짐",
        wip: true,
        metrics: []
      },
      {
        title: "용의자 중에 마녀가 없는 판이 생길 수 있었다",
        before: "겹치는 인물을 무작위로 빼고 남은 인물을 복제",
        after: "마녀는 남기고 부족한 인원만 새로 생성 (진행 중)",
        symptom: "사건을 만들 때 <b>마녀가 빠지거나 같은 인물이 두 번 나올 수 있는 문제</b>를 코드 점검에서 발견했습니다.",
        cause: "성별과 연령이 같은 인물을 2명까지만 남기는 과정에서 <b>누가 마녀인지 확인하지 않았고</b>, 빈자리는 남은 인물을 복제해 채웠습니다.",
        fix: "<b>진행 중입니다.</b> 마녀는 항상 남기고, 부족한 인원은 복제하지 않고 새로 만들도록 바꿉니다.",
        verify: "겹치는 상황을 2만 번 돌려 보니, 3명이 겹치면 약 20%, 4명이 겹치면 약 40%에서 마녀가 빠졌습니다. 고친 뒤 같은 방법으로 다시 확인합니다.",
        lang: "Python",
        code: "for group in seen.values():\n    if len(group) > 2:\n        trimmed.extend(random.sample(group, 2))   # 마녀도 빠질 수 있음\n    else:\n        trimmed.extend(group)\n\nwhile len(trimmed) < 5:\n    trimmed.append(random.choice(trimmed))        # 같은 인물이 복제됨",
        wip: true,
        metrics: []
      },
      {
        title: "LLM 응답 형식이 흔들려 게임이 멈출 수 있었다",
        before: "응답이 항상 올바른 JSON이라고 가정",
        after: "형식 검사 → 재시도 → 기본 데이터 (진행 중)",
        symptom: "NPC의 이동 경로를 LLM이 JSON으로 만드는데, 형식이 깨지면 <b>다음 날로 넘어가지 못할 수 있는 문제</b>를 코드 점검에서 발견했습니다. 대사에 영어 지문이 섞여 나오는 경우도 있었습니다.",
        cause: "서버는 JSON을 읽지 못하면 빈 데이터를 돌려주는데, Unity는 그 안에 경로가 <b>반드시 있다고 보고</b> 바로 꺼내 씁니다.",
        fix: "<b>진행 중입니다.</b> 응답의 형식을 먼저 검사하고, 틀리면 다시 요청하고, 그래도 실패하면 기본 데이터로 진행하게 합니다.",
        verify: "깨진 응답을 일부러 넣어 고치기 전과 후를 비교할 예정입니다.",
        wip: true,
        metrics: []
      }
    ]
  },
  /* ---- 아래는 목록 카드만 (detail: false) ---- */
  {
    id: "frash", detail: false,
    title: "Frash",
    subtitle: "딥러닝 이미지 생성 앱",
    status: "팀 프로젝트", released: false, team: "team",
    period: "2026.11.04 – 2026.12.01 (약 4주)",
    members: "4인 개발",
    myRole: "딥러닝 설계 · 강화학습",
    video: "", thumb: "", scene: "b",
    summary: "Stable Diffusion · BLIP · CLIP을 활용한 <b>이미지 생성 앱</b>입니다. 딥러닝 설계와 강화학습을 맡았습니다.",
    highlights: [],
    tech: ["Python", "Stable Diffusion", "BLIP", "CLIP", "강화학습"],
    links: {}
  }
];

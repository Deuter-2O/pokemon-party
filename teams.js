// =====================================================================
// v12 데이터 안내
// =====================================================================
// TRAINERS: 트레이너 한 명당 한 번만 이름·계급을 등록합니다.
// TEAMS: 대결 1회당 하나씩 등록합니다. 같은 사람의 재대결은 동일 trainerId 사용.
// battle.format(예: "싱글 배틀", "더블 배틀") 필수. battle.rules는 문자열 또는 강조 객체의 배열입니다.
// 예: rules: ["교체 금지", { text: "회복 금지", highlight: true }]
// 강조 색상은 index.html의 --highlight-color 변수에서 관리합니다.
// 레벨 강조는 포켓몬 데이터에 levelHighlight: true를 추가합니다.
// 같은 트레이너의 파티가 둘 이상일 때만 battleLabel을 드롭다운에 사용합니다.
// rewards: ["상금", "배지", "아이템"] 형식으로 0개 이상의 승리 보상을 입력합니다.
// 포켓몬의 form(예: "알로라의 모습")은 선택입니다. 없으면 화면에도 표시되지 않습니다.
// 팀 ID는 GitHub Pages 주소의 ?team= 뒤에 넣습니다.
// 이미지 경로는 기존과 같이 G04/0407_0f.png 형식으로 작성합니다.
// 아래 인물·장소·보상·특수 규칙은 기능 검증을 위한 가상 데이터입니다.
// A팀의 일부 이름·이미지 불일치는 v9의 의도적 테스트 상태를 유지합니다.
// =====================================================================

const TRAINERS = {
  trainer_a: { name: "시험용 트레이너 A", trainerClass: "체육관 관장" },
  trainer_b: { name: "시험용 트레이너 B", trainerClass: "" }
};

const DEFAULT_TEAM = "main";

const TEAMS = {
  main: {
    trainerId: "trainer_a",
    battleLabel: "첫 대결", // 이 트레이너에게는 파티가 2개이므로 선택 메뉴에 표시됩니다.
    battle: { format: "싱글 배틀", rules: [] },
    location: "시험용 체육관",
    rewards: ["4,000원"],
    pokemon: [
      {
        enabled: true,
        name: "망나뇽", gender: "♂", level: 80,
        image: "G04/0407_0f.png",
        types: ["드래곤", "비행"], teraType: "",
        ability: { text: "멀티스케일", bold: true },
        item:    { text: "달인의띠", bold: false },
        moves: [
          { text: "폭풍", type: "비행", bold: false },
          { text: "와이드브레이커", type: "드래곤", bold: false },
          { text: "번개", type: "전기", bold: false },
          { text: "신속", type: "노말", bold: true }
        ],
        training: {
          nature: { text: "냉정", bold: false },
          iv:     { text: "6V", bold: false },
          ev:     { text: "HC252 S4", bold: false }
        }
      },
      {
        enabled: true,
        name: "왕구리", gender: "♂", level: 80,
        image: "G03/0330_0.png",
        types: ["물"], teraType: "",
        ability: { text: "잔비", bold: false },
        item:    { text: "초나열매", bold: false },
        moves: [
          { text: "웨더볼", type: "물", bold: false },
          { text: "냉동빔", type: "얼음", bold: false },
          { text: "사이코키네시스", type: "에스퍼", bold: false },
          { text: "도우미", type: "노말", bold: false }
        ],
        training: {
          nature: { text: "조심", bold: false },
          iv: { text: "6V", bold: false },
          ev: { text: "HB252 S4", bold: false }
        }
      },
      {
        enabled: true,
        name: "폴리곤Z", gender: "", level: 81,
        image: "G04/0445_0.png",
        types: ["노말"], teraType: "",
        ability: { text: "적응력", bold: true },
        item:    { text: "생명의구슬", bold: true },
        moves: [
          { text: "파괴광선", type: "노말", bold: true },
          { text: "10만볼트", type: "전기", bold: false },
          { text: "냉동빔", type: "얼음", bold: false },
          { text: "섀도볼", type: "고스트", bold: false }
        ],
        training: {
          nature: { text: "겁쟁이", bold: false },
          iv: { text: "6V", bold: false },
          ev: { text: "CS252 B4", bold: false }
        }
      },
      {
        enabled: true,
        name: "어흥염", gender: "♂", level: 81,
        image: "G04/0462_0.png",
        types: ["불꽃", "악"], teraType: "",
        ability: { text: "위협", bold: true },
        item:    { text: "자몽열매", bold: false },
        moves: [
          { text: "플레어드라이브", type: "불꽃", bold: false },
          { text: "DD래리어트", type: "악", bold: false },
          { text: "깨트리기", type: "격투", bold: false },
          { text: "속이기", type: "노말", bold: true }
        ],
        training: {
          nature: { text: "고집", bold: false },
          iv: { text: "6V", bold: false },
          ev: { text: "HA252 S4", bold: false }
        }
      },
      {
        enabled: false,
        name: "오롱털", gender: "♂", level: 81,
        image: "G08/0861_0.png",
        types: ["악", "페어리"], teraType: "",
        ability: { text: "짓궂은마음", bold: false },
        item:    { text: "기합의띠", bold: false },
        moves: [
          { text: "소울크래시", type: "페어리", bold: false },
          { text: "기습", type: "악", bold: true },
          { text: "리플렉터", type: "에스퍼", bold: false },
          { text: "빛의장막", type: "에스퍼", bold: false }
        ],
        training: {
          nature: { text: "장난꾸러기", bold: false },
          iv: { text: "6V", bold: false },
          ev: { text: "HB252 D4", bold: false }
        }
      },
      {
        enabled: false,
        name: "과미드라", gender: "♂", level: 82,
        image: "G09/1019_0.png",
        types: ["풀", "드래곤"], teraType: "격투",
        ability: { text: "감미로운꿀", bold: false },
        item:    { text: "돌격조끼", bold: false },
        moves: [
          { text: "번덕레이저", type: "드래곤", bold: true },
          { text: "테라버스트", type: "격투", bold: false },
          { text: "대지의힘", type: "땅", bold: false },
          { text: "자이로볼", type: "강철", bold: false }
        ],
        training: {
          nature: { text: "조심", bold: false },
          iv: { text: "6V", bold: false },
          ev: { text: "HC252 D4", bold: false }
        }
      }
    ]
  },

  // 동일 트레이너의 재대결: 다른 팀 ID지만 같은 trainerId를 공유합니다.
  main_rematch: {
    trainerId: "trainer_a",
    battleLabel: "재대결",
    battle: { format: "더블 배틀", rules: [{ text: "회복 금지", highlight: true }] },
    location: "시험용 체육관",
    rewards: ["8,000원", "○○배지", "기술머신 24"],
    pokemon: [
      {
        enabled: true,
        name: "망나뇽", gender: "♂", level: 80, levelHighlight: true,
        image: "G04/0407_0f.png",
        types: ["드래곤", "비행"], teraType: "",
        ability: { text: "멀티스케일", bold: true },
        item:    { text: "달인의띠", bold: false },
        moves: [
          { text: "폭풍", type: "비행", bold: false },
          { text: "와이드브레이커", type: "드래곤", bold: false },
          { text: "번개", type: "전기", bold: false },
          { text: "신속", type: "노말", bold: true }
        ],
        training: {
          nature: { text: "냉정", bold: false },
          iv:     { text: "6V", bold: false },
          ev:     { text: "HC252 S4", bold: false }
        }
      },
      {
        enabled: true,
        name: "왕구리", gender: "♂", level: 80,
        image: "G03/0330_0.png",
        types: ["물"], teraType: "",
        ability: { text: "잔비", bold: false },
        item:    { text: "초나열매", bold: false },
        moves: [
          { text: "웨더볼", type: "물", bold: false },
          { text: "냉동빔", type: "얼음", bold: false },
          { text: "사이코키네시스", type: "에스퍼", bold: false },
          { text: "도우미", type: "노말", bold: false }
        ],
        training: {
          nature: { text: "조심", bold: false },
          iv: { text: "6V", bold: false },
          ev: { text: "HB252 S4", bold: false }
        }
      },
      {
        enabled: true,
        name: "폴리곤Z", gender: "", level: 81,
        image: "G04/0445_0.png",
        types: ["노말"], teraType: "",
        ability: { text: "적응력", bold: true },
        item:    { text: "생명의구슬", bold: true },
        moves: [
          { text: "파괴광선", type: "노말", bold: true },
          { text: "10만볼트", type: "전기", bold: false },
          { text: "냉동빔", type: "얼음", bold: false },
          { text: "섀도볼", type: "고스트", bold: false }
        ],
        training: {
          nature: { text: "겁쟁이", bold: false },
          iv: { text: "6V", bold: false },
          ev: { text: "CS252 B4", bold: false }
        }
      },
      {
        enabled: true,
        name: "어흥염", gender: "♂", level: 81,
        image: "G04/0462_0.png",
        types: ["불꽃", "악"], teraType: "",
        ability: { text: "위협", bold: true },
        item:    { text: "자몽열매", bold: false },
        moves: [
          { text: "플레어드라이브", type: "불꽃", bold: false },
          { text: "DD래리어트", type: "악", bold: false },
          { text: "깨트리기", type: "격투", bold: false },
          { text: "속이기", type: "노말", bold: true }
        ],
        training: {
          nature: { text: "고집", bold: false },
          iv: { text: "6V", bold: false },
          ev: { text: "HA252 S4", bold: false }
        }
      },
      {
        enabled: true,
        name: "오롱털", gender: "♂", level: 81,
        image: "G08/0861_0.png",
        types: ["악", "페어리"], teraType: "",
        ability: { text: "짓궂은마음", bold: false },
        item:    { text: "기합의띠", bold: false },
        moves: [
          { text: "소울크래시", type: "페어리", bold: false },
          { text: "기습", type: "악", bold: true },
          { text: "리플렉터", type: "에스퍼", bold: false },
          { text: "빛의장막", type: "에스퍼", bold: false }
        ],
        training: {
          nature: { text: "장난꾸러기", bold: false },
          iv: { text: "6V", bold: false },
          ev: { text: "HB252 D4", bold: false }
        }
      },
      {
        enabled: true,
        name: "과미드라", gender: "♂", level: 82,
        image: "G09/1019_0.png",
        types: ["풀", "드래곤"], teraType: "격투",
        ability: { text: "감미로운꿀", bold: false },
        item:    { text: "돌격조끼", bold: false },
        moves: [
          { text: "번덕레이저", type: "드래곤", bold: true },
          { text: "테라버스트", type: "격투", bold: false },
          { text: "대지의힘", type: "땅", bold: false },
          { text: "자이로볼", type: "강철", bold: false }
        ],
        training: {
          nature: { text: "조심", bold: false },
          iv: { text: "6V", bold: false },
          ev: { text: "HC252 D4", bold: false }
        }
      }
    ]
  },

  // 시험용 파티 B: 포켓몬의 이름·타입·이미지 경로가 일치합니다.
  // 레벨 50은 화면 테스트용 값이며 특성·도구·기술·육성 정보는 미입력입니다.
  leader02: {
    trainerId: "trainer_b",
    // 단 한 번 대결하는 트레이너는 battleLabel을 생략해도 됩니다.
    battle: { format: "싱글 배틀", rules: [] },
    location: "시험용 마을",
    rewards: [],
    pokemon: [
      {
        enabled: true,
        name: "로즈레이드", gender: "", level: 50,
        // form: "알로라의 모습", // 실제로 해당 모습이 있는 종에만 설정하세요.
        image: "G04/0407_0f.png",
        types: ["풀", "독"], teraType: "",
        ability: { text: "미입력", bold: false },
        item: { text: "미입력", bold: false },
        moves: [
          { text: "기술 미입력", type: "", bold: false },
          { text: "기술 미입력", type: "", bold: false },
          { text: "기술 미입력", type: "", bold: false },
          { text: "기술 미입력", type: "", bold: false }
        ],
        training: {
          nature: { text: "미입력", bold: false },
          iv:     { text: "미입력", bold: false },
          ev:     { text: "미입력", bold: false }
        }
      },
      {
        enabled: true,
        name: "플라이곤", gender: "", level: 50,
        image: "G03/0330_0.png",
        types: ["땅", "드래곤"], teraType: "",
        ability: { text: "미입력", bold: false },
        item: { text: "미입력", bold: false },
        moves: [
          { text: "기술 미입력", type: "", bold: false },
          { text: "기술 미입력", type: "", bold: false },
          { text: "기술 미입력", type: "", bold: false },
          { text: "기술 미입력", type: "", bold: false }
        ],
        training: {
          nature: { text: "미입력", bold: false },
          iv:     { text: "미입력", bold: false },
          ev:     { text: "미입력", bold: false }
        }
      },
      {
        enabled: true,
        name: "한카리아스", gender: "", level: 50,
        image: "G04/0445_0.png",
        types: ["드래곤", "땅"], teraType: "",
        ability: { text: "미입력", bold: false },
        item: { text: "미입력", bold: false },
        moves: [
          { text: "기술 미입력", type: "", bold: false },
          { text: "기술 미입력", type: "", bold: false },
          { text: "기술 미입력", type: "", bold: false },
          { text: "기술 미입력", type: "", bold: false }
        ],
        training: {
          nature: { text: "미입력", bold: false },
          iv:     { text: "미입력", bold: false },
          ev:     { text: "미입력", bold: false }
        }
      },
      {
        enabled: true,
        name: "자포코일", gender: "", level: 50,
        image: "G04/0462_0.png",
        types: ["전기", "강철"], teraType: "",
        ability: { text: "미입력", bold: false },
        item: { text: "미입력", bold: false },
        moves: [
          { text: "기술 미입력", type: "", bold: false },
          { text: "기술 미입력", type: "", bold: false },
          { text: "기술 미입력", type: "", bold: false },
          { text: "기술 미입력", type: "", bold: false }
        ],
        training: {
          nature: { text: "미입력", bold: false },
          iv:     { text: "미입력", bold: false },
          ev:     { text: "미입력", bold: false }
        }
      }
    ]
  }
};

// =====================================================================
// teams.js — 파티 데이터 파일 (v9)
// =====================================================================
// 평소에는 이 파일만 편집합니다. index.html의 디자인 코드는 수정하지 않아도 됩니다.
// 팀 주소: 사이트주소/?team=main, 사이트주소/?team=leader02
// main/leader02는 팀 ID입니다. 새 팀은 고유 ID를 정해서 추가하십시오.
// 기존 데이터를 유지하기 위해 A 파티의 포켓몬 정보·기술은 v8 그대로 두었습니다.
// A 파티의 이름과 스프라이트가 서로 다르게 표시되는 것은 기존 시험 상태입니다.
// B 파티는 이미지와 이름/타입만 일치하도록 등록한 별도의 시험 팀입니다.
// 실제 트레이너와 기술 데이터는 나중에 여기서 교체하면 됩니다.
// 데이터 작성 시 객체 사이의 쉼표(,)를 지워서는 안 됩니다.
// =====================================================================

const DEFAULT_TEAM = "main";

const TEAMS = {
  main: {
    title: "시험용 파티 A · 기존 연습 데이터",
    subtitle: "MY POKÉMON PARTY",
    // ── 트레이너 정보 (모두 텍스트로 입력, 비워두면 — 표시) ──
    trainer: {
      name: "시험용 트레이너 A",
      location: "",
      reward: ""
    },
    pokemon: [
      {
        enabled: true,
        name: "망나뇽", gender: "♂", level: 80,
        image: "G04/0407_0f.png",
        types: ["드래곤", "비행"], teraType: "노말",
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

  // 시험용 파티 B: 포켓몬의 이름·타입·이미지 경로가 일치합니다.
  // 레벨 50은 화면 테스트용 값이며 특성·도구·기술·육성 정보는 미입력입니다.
  leader02: {
    title: "시험용 파티 B · 이미지 일치 확인",
    subtitle: "SAMPLE TEAM B",
    trainer: {
      name: "시험용 트레이너 B",
      location: "미설정",
      reward: "미설정"
    },
    pokemon: [
      {
        enabled: true,
        name: "로즈레이드", gender: "", level: 50,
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

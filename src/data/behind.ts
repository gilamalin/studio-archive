import type { BehindData } from "./types";

export const behindData: BehindData = {
  headline: "Devlog",
  subcopy: "",
  pivotLabel: "",
  pivotStages: [
    {
      step: "BEFORE",
      title: "턴제 타일 전략 프로토타입",
      summary: "기획보다 버그 로그 정리가 길어지며 ‘재미’에 대한 회의감 발생.",
    },
    {
      step: "PIVOT",
      title: "AI 시대의 병목은 구현력이 아닌 재미",
      summary: "‘30분 게임 챌린지’ 수업의 깨달음 후 래그돌 테스트 씬에서 확신.",
      highlight: true,
    },
    {
      step: "NOW",
      title: "2주 만에 10스테이지 · 최대 8인 멀티",
      summary: "과감히 판을 뒤집어 액티브 래그돌 파티 게임으로 완주.",
    },
  ],
  pipelineTitle: "파이프라인",
  pipelineTools: [],
  pipelineItems: [
    {
      label: "엔진 · 물리",
      metric: "Unity 6 · URP",
      detail: "액티브 래그돌 기반 물리 시뮬레이션",
    },
    {
      label: "3D 에셋",
      metric: "Varco 3D · Blender",
      detail: "캐릭터·스테이지 모델링 및 glTFast 런타임 임포트",
    },
    {
      label: "멀티플레이",
      metric: "NGO · UGS Relay",
      detail: "호스트 권위 동기화 및 6자리 방 코드 매칭",
    },
  ],
  techTitle: "문제 해결",
  techSolutions: [
    {
      id: "asset-zero",
      tag: "에셋",
      title: "3D 모델러 0명 환경 돌파",
      problem: "팀원 모두 3D 모델링 경험 없이 2주 안에 8종+ 캐릭터와 10개 스테이지 에셋이 필요.",
      solution: "AI 3D 생성과 Blender MCP 자동화로 규격화된 로우폴리 에셋을 전량 자체 제작.",
    },
    {
      id: "ngo-sync",
      tag: "멀티",
      title: "싱글과 달라지는 멀티 물리 동기화",
      problem: "클라이언트마다 물리를 각자 연산하면 래그돌 상태가 즉시 발산하고 꼬이는 버그 발생.",
      solution: "호스트 100Hz 권위 연산 결과를 25Hz 압축 스냅샷(0.1초 보간)으로 전달해 7개 스테이지 멀티 안정화.",
    },
    {
      id: "physics-tuning",
      tag: "물리",
      title: "재빌드 없이 손맛을 맞추는 물리 튜닝",
      problem: "코드 수정·재빌드 테스트에 1회 1분 이상 소요돼 액티브 래그돌 손맛을 맞추기 어려움.",
      solution: "인게임 F3 실시간 슬라이더 툴과 AI 반복 테스트 루프로 무중단 튜닝 환경 구축.",
    },
  ],
  devNotes: [
    {
      date: "NOTE 01",
      title: "재미 우선 스테이지 제작 (스파이크를 했는데 내려오지를 못합니다)",
      summary: "무한 점프 버그에서 출발해 방향 제어와 최대 반발력을 먼저 확정한 뒤 해변 맵을 완성.",
    },
    {
      date: "NOTE 02",
      title: "무튜토리얼 로비 (게임을 시작했는데 방을 만들 줄 모릅니다)",
      summary: "개발 내내 물리 테스트를 하던 맵을 장난감 체험과 갈고리 연습 로비로 승화.",
    },
  ],
};

# CS/AI 논문 학습 노트 자동화 LLM 프롬프트 설계 미션

CS/AI 전공 교재 PDF 및 논문을 입력받아 예시·함정 포인트 요약과 인터랙티브 O/X·객관식 퀴즈가 탑재된 단일 HTML 학습 노트를 생성하는 과업을 중심으로, 모델 3종 비교·페르소나 시스템 프롬프트 설계·10턴 이상 대화 검증·프롬프트 개선 및 미해결 기록을 정리한 저장소입니다.

## 폴더 및 문서 구성
1. `docs/model-comparison.md` — ChatGPT(무료), Gemini 4 Neon, Claude Opus 5.5 3종 비교표 및 Claude Opus 5.5 선정 보고서
2. `docs/system-design.md` — StudyNote Architect 페르소나, Few-shot·CoT 시스템 프롬프트(v1→v2), 입력 템플릿, 환각 검증 5건 판정 결과
3. `docs/run-log.md` — 작업 기록, Claude Opus 5.5와의 무편집 대화 전문(20턴), 조건 변경 및 환각·문맥 끊김 지점 표시
4. `docs/unresolved.md` — 프롬프트로 끝내 해결하지 못한 과업 2건(O/X 문항 다각화, 요약 후 선택적 심화 탐색)과 막힌 이유

# @team.player0 — Link in Bio

박광순 (@team.player0 · Korean Food Creator) 인스타그램 바이오용 커스텀 링크 페이지.

- 정적 사이트 (HTML / CSS / JS + `links.json`) · Render Static Site 배포
- 모바일 390px 우선 디자인

## 링크 넣는 방법 (10초)

`links.json` 만 수정하면 됩니다. 저장(=커밋) 후 Render가 자동으로 다시 배포합니다.

| 위치 | 바꾸는 것 |
| --- | --- |
| `picks.tabs[0].items[]` | 글로벌(Amazon) 탭 아이템의 `url` |
| `picks.tabs[1].items[]` | 국내(Coupang) 탭 아이템의 `url` |
| `channels[]` | YouTube Shorts / TikTok 의 `url` |

예시 — 쿠팡 파트너스 링크를 꽂을 때:

```json
{
  "icon": "ramen",
  "name": "불닭볶음면",
  "en": "Buldak Spicy Ramen",
  "desc": "챌린지 영상 최다 등장 메뉴",
  "url": "https://link.coupang.com/a/..."
}
```

- `url` 이 `null` 이면 → **Coming Soon** (누르면 안내 토스트)
- `url` 에 주소를 넣으면 → **보기 ↗** 버튼으로 즉시 활성화 (새 창, `rel="sponsored"`)
- GitHub 웹에서 `links.json` → 연필(Edit) → 수정 → Commit changes 로도 10초면 됩니다.

## 파일

- `index.html` — 페이지 골격 및 메타(OG) 태그
- `styles.css` — 디자인 (다크 네이비/차콜 + 불닭 레드/오렌지 + 네온 민트)
- `app.js` — `links.json` 을 읽어 렌더링, Media Kit 모달, 복사/토스트
- `links.json` — 모든 콘텐츠·링크 설정
- `assets/og.png` — 공유 미리보기 이미지
- `render.yaml` — Render Blueprint (Static Site, free)
- `tools/make_og.py` — OG 이미지 생성 스크립트

## Render 배포 정보

- GitHub: <https://github.com/shinesoon960/team-player0-links> (public)
- Render: Static Site · Free · Publish directory `.`
- 라이브: <https://team-player0-links.onrender.com>

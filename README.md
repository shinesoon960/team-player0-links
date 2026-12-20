# @team.player0 — Link in Bio

박광순 (@team.player0 · Korean Food Creator) 인스타그램 바이오용 커스텀 링크 페이지.

- 정적 사이트 (HTML / CSS / JS + `links.json`) · Render Static Site 배포
- 모바일 390px 우선 디자인

## 링크 넣는 방법 (10초)

`links.json` 만 수정하면 됩니다.

1. GitHub에서 `links.json` → 연필(Edit) → `url` 수정 → **Commit changes**
2. Render 대시보드 → `team-player0-links` → **Manual Deploy** → **Deploy latest commit** (약 8초)
   - 또는 토토에게 "링크 넣었어, 배포해줘"라고 하면 바로 반영됩니다.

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

> 참고: 현재 저장소는 Render GitHub App을 연결하지 않은 public repo(Blueprint) 방식이라 push만으로는 자동 배포되지 않습니다. 위처럼 Manual Deploy 한 번이 필요합니다. push 시 자동 배포를 원하면 GitHub에 Render 앱을 설치(이 저장소만 선택)하면 됩니다.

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
- Render Blueprint: `team-player0-links` (Blueprint ID `exs-dcjmj5l9el5s73a6etv0`)
- Service ID: `srv-dcjmj8ifngtc73ecaaqg` · Static Site · Free · Publish directory `.`
- 라이브: <https://team-player0-links.onrender.com>

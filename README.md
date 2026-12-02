# 동덕여자대학교 강의자료실 (lecture-portal)

AI콘텐츠제작 수업의 전체 강의자료 링크를 모아 보여주는 정적 포털. 로그인 없이 누구나 열람할 수 있다.

## 스택
- React 19 + Vite (정적 빌드, 서버·DB 없음)
- 디자인: 동덕여자대학교 룩앤필 (딥그린 `#00543C`)

## 강의 추가·수정
`client/src/lectures.js`의 `LECTURES` 배열을 편집한다. 배열 순서가 곧 강의 번호다.
카테고리를 새로 쓰려면 `CATEGORIES`에도 추가한다.

## 실행
```powershell
npm run install:all
npm run dev      # http://localhost:5173
npm run build    # client/dist
```

## 배포
Vercel 프로젝트 `dduniv-aicontents-lecture` (https://dduniv-aicontents-lecture.vercel.app/)
```powershell
vercel --prod
```

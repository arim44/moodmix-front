# MoodMix Frontend

칵테일 추천 및 커뮤니티 서비스 MoodMix의 프론트엔드 프로젝트입니다.

## Tech Stack

* React
* TypeScript
* Vite
* React Router
* Axios

## 주요 기능

### 회원

* 로그인
* JWT 기반 인증

### 칵테일

* 칵테일 목록 조회
* 칵테일 상세 조회
* 칵테일 검색
* 재료 기반 추천

### 즐겨찾기

* 즐겨찾기 등록
* 즐겨찾기 조회
* 즐겨찾기 삭제

### 게시판

* 게시글 CRUD
* 이미지 업로드

## 환경 변수

```env
VITE_API_URL=http://localhost:3000
```

## 실행 방법

```bash
npm install

npm run dev
```

## 프로젝트 구조

```text
src
 ├─ api
 ├─ pages
 ├─ components
 ├─ router
 ├─ types
 ├─ hooks
 └─ styles
```

## Backend 연결

기본 API 주소

```text
http://localhost:3000
```

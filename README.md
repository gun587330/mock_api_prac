# 📚 온라인 서점 관리 시스템

Mock API를 활용한 React 실습 프로젝트입니다.

## 🚀 프로젝트 개요

이 프로젝트는 **vite-plugin-mock**을 사용하여 백엔드 서버 없이도 완전한 CRUD 기능을 가진 온라인 서점 관리 시스템을 구현한 실습 프로젝트입니다.

## ✨ 주요 기능

### 📖 책 관리
- **책 목록 조회** - 전체 책 목록을 카드 형태로 표시
- **책 검색** - 제목과 저자로 실시간 검색
- **카테고리 필터링** - 프로그래밍, 웹디자인 등 카테고리별 필터링
- **책 추가** - 새로운 책 정보 입력 및 등록
- **책 수정** - 기존 책 정보 수정
- **책 삭제** - 책 정보 삭제
- **재고 관리** - 재고 수량 실시간 업데이트

### 📊 통계 기능
- **카테고리별 통계** - 각 카테고리별 책 수량과 평균 가격 표시
- **재고 현황** - 품절 상태 시각적 표시

## 🛠 기술 스택

- **Frontend**: React 19.1.0, styled-components
- **Build Tool**: Vite 7.0.4
- **Mock API**: vite-plugin-mock 3.0.2
- **Styling**: styled-components 6.1.19

## 📁 프로젝트 구조

```
vite-project/
├── mock/
│   ├── user.js          # 기존 사용자 Mock API
│   └── books.js         # 책 관리 Mock API
├── src/
│   ├── components/
│   │   ├── BookList.jsx # 책 목록 컴포넌트
│   │   └── BookForm.jsx # 책 추가/수정 폼
│   ├── App.jsx          # 메인 앱 컴포넌트
│   └── main.jsx         # 앱 진입점
└── vite.config.js       # Vite 설정 (Mock 플러그인 포함)
```

## 🔧 Mock API 엔드포인트

### 책 관리 API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | 전체 책 목록 조회 (검색, 필터링 지원) |
| GET | `/api/books/:id` | 특정 책 상세 조회 |
| POST | `/api/books` | 새 책 추가 |
| PUT | `/api/books/:id` | 책 정보 수정 |
| DELETE | `/api/books/:id` | 책 삭제 |
| PATCH | `/api/books/:id/stock` | 재고 수량 업데이트 |
| GET | `/api/books/stats/categories` | 카테고리별 통계 |

### 사용자 관리 API (기존)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | 사용자 목록 조회 |
| POST | `/api/users` | 새 사용자 추가 |
| DELETE | `/api/users` | 사용자 삭제 |

## 🚀 실행 방법

1. **의존성 설치**
   ```bash
   npm install
   ```

2. **개발 서버 실행**
   ```bash
   npm run dev
   ```

3. **브라우저에서 확인**
   ```
   http://localhost:5173
   ```

## 📝 실습 내용

### 1. Mock API 이해
- `mock/books.js` 파일에서 Mock API 구조 학습
- 다양한 HTTP 메서드 (GET, POST, PUT, DELETE, PATCH) 활용
- 쿼리 파라미터와 경로 파라미터 처리

### 2. React 컴포넌트 구조
- **BookList**: 책 목록 표시, 검색, 필터링, CRUD 작업
- **BookForm**: 책 추가/수정을 위한 모달 폼
- **App**: 전체 앱 구조 및 상태 관리

### 3. styled-components 활용
- 컴포넌트별 스타일링
- 반응형 디자인
- 호버 효과 및 애니메이션

### 4. 상태 관리
- React Hooks (useState, useEffect) 활용
- 컴포넌트 간 데이터 전달
- 폼 상태 및 유효성 검사

## 🎯 학습 목표

1. **Mock API 활용법** - 백엔드 없이 프론트엔드 개발
2. **RESTful API 설계** - 표준 HTTP 메서드 활용
3. **React 컴포넌트 설계** - 재사용 가능한 컴포넌트 구조
4. **상태 관리** - React Hooks를 활용한 상태 관리
5. **사용자 경험** - 직관적인 UI/UX 설계

## 🔍 추가 실습 아이디어

1. **장바구니 기능** - 책을 장바구니에 추가/제거
2. **주문 시스템** - 책 주문 및 주문 내역 관리
3. **리뷰 시스템** - 책 리뷰 작성 및 평점
4. **사용자 인증** - 로그인/회원가입 기능
5. **관리자 기능** - 사용자 관리, 주문 관리

## 📚 참고 자료

- [Vite 공식 문서](https://vitejs.dev/)
- [React 공식 문서](https://react.dev/)
- [styled-components 공식 문서](https://styled-components.com/)
- [vite-plugin-mock GitHub](https://github.com/vbenjs/vite-plugin-mock)

---

**🎉 Mock API를 활용한 실습을 통해 백엔드 없이도 완전한 웹 애플리케이션을 개발할 수 있습니다!**

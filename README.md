# NEON

A high-end cinematic landing page for **NEON**, featuring premium motion design and immersive film showcases. Built with **Next.js 14**, **Framer Motion**, **GSAP**, and **Three.js** to deliver an award-winning web experience.

---

## Overview

**NEON**은 현대적인 웹 인터랙션 기술과 시네마틱한 스토리텔링을 결합한 럭셔리 영화 스튜디오 웹사이트 프로젝트입니다. 큐레이션된 영화 라이브러리, 인터랙티브한 수평 스크롤 섹션, 그리고 몰입형 3D 굿즈 숍을 통해 사용자에게 마치 극장에 있는 듯한 매끄러운 경험을 제공합니다.

이 프로젝트는 고성능 애니메이션과 부드러운 스크롤 시스템을 활용하여, 아방가르드한 영화적 감성을 프리미엄 웹 인터페이스로 구현하는 데 중점을 두었습니다.

---

## Key Features

- **Cinematic Hero Carousel**: Embla Carousel과 Framer Motion을 결합하여 역동적인 타이포그래피와 부드러운 전환 효과를 제공하는 전체 화면 히어로 섹션.
- **Interactive Film Grid**: 반응형 그리드 레이아웃을 통해 최신 개봉 영화를 직관적으로 탐색하며, 호버 시 감각적인 상태 변화를 제공.
- **Horizontal Discovery**: "Watch at Home" 섹션에서 가로 스크롤 방식을 채택하여 모바일과 데스크톱 모두에서 탁월한 탐색 경험 구현.
- **Immersive 3D Merch Store**: Three.js (@react-three/fiber) 기반의 인터랙티브한 상품 전시와 Zustand를 활용한 통합 장바구니 시스템.
- **Smooth Interaction (Lenis)**: Lenis를 프로젝트 전반에 통합하여 기기와 관계없이 일정하고 부드러운 시네마틱 스크롤 품질 확보.
- **Premium UX Details**: 사용자 움직임을 추적하는 Custom Cursor와 감각적인 Preloader 애니메이션으로 몰입도 극대화.

---

## Tech Stack

| Category | Technologies |
| --- | --- |
| **Languages** | ![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white) ![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black) ![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white) |
| **Frontend** | ![Next.js](https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js&logoColor=white) ![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB) ![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white) ![Framer Motion](https://img.shields.io/badge/Framer-0055FF?style=for-the-badge&logo=framer&logoColor=white) |
| **Animation/3D** | ![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white) ![Three.js](https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js&logoColor=white) ![Lenis](https://img.shields.io/badge/Lenis_Scroll-black?style=for-the-badge) |
| **Tools/Backend** | ![Zustand](https://img.shields.io/badge/Zustand-443E38?style=for-the-badge) ![Sanity](https://img.shields.io/badge/Sanity-F03E2F?style=for-the-badge&logo=sanity&logoColor=white) ![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white) |

---

## Getting Started

먼저, 개발 서버를 실행하세요:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인하세요.

---

## Project Structure

- `src/components`: UI 컴포넌트들을 기능별(`home`, `layout`, `ui`)로 체계적으로 구성.
- `src/store`: Zustand를 이용한 전역 상태 관리 (장바구니, UI 메뉴 등).
- `src/app`: Next.js App Router 기반의 페이지 및 레이아웃 구조.
- `public/images`: 프로젝트에 사용된 고해상도 시네마틱 에셋 및 상품 이미지.

---

Developed with a focus on cinematic excellence and visual impact.

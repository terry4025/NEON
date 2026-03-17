import HeroCarousel from "@/components/home/HeroCarousel";
import dynamic from "next/dynamic";

// 아래 섹션들은 초기 화면 렌더링 이후에 필요한 스크롤 영역이므로 지연 로딩(Dynamic Import) 적용
const FilmGrid = dynamic(() => import("@/components/home/FilmGrid"), {
  loading: () => <div className="min-h-screen bg-brand-dark flex items-center justify-center">Loading Films...</div>,
  ssr: true // SEO를 위해 서버 렌더링은 유지하되 자바스크립트 번들 다운로드 시점 지연
});

const HorizontalScroll = dynamic(() => import("@/components/home/HorizontalScroll"), {
  loading: () => <div className="h-screen bg-brand-dark"></div>,
  ssr: true
});

const MerchShop = dynamic(() => import("@/components/home/MerchShop"), {
  loading: () => <div className="h-screen bg-brand-light"></div>,
  ssr: false // @react-three/fiber Canvas는 브라우저 전용 → SSR 비활성화 필수
});

const Newsletter = dynamic(() => import("@/components/home/Newsletter"), {
  loading: () => <div className="h-screen bg-brand-dark"></div>,
  ssr: true
});

export default function Home() {
  return (
    <>
      <HeroCarousel />
      <FilmGrid />
      <HorizontalScroll />
      <MerchShop />
      <Newsletter />
    </>
  );
}

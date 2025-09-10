// app/layout.js

import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Script from "next/script";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />

        {/* ✅ Core (needed before hydration) */}
        <Script src="/js/jquery.min.js" strategy="beforeInteractive" />
        <Script src="/js/bootstrap.min.js" strategy="beforeInteractive" />

        {/* ✅ Plugins & animations (can load after hydration) */}
        <Script src="/js/chart.js" strategy="afterInteractive" />
        <Script src="/js/chart-init.js" strategy="afterInteractive" />
        <Script src="/js/counter.js" strategy="afterInteractive" />
        <Script src="/js/gsap.min.js" strategy="afterInteractive" />
        <Script src="/js/ScrollTrigger.min.js" strategy="afterInteractive" />
        <Script src="/js/Splitetext.js" strategy="afterInteractive" />
        <Script src="/js/wow.min.js" strategy="afterInteractive" />
        <Script src="/js/simpleParallaxVanilla.umd.js" strategy="afterInteractive" />
        <Script src="/js/odometer.min.js" strategy="afterInteractive" />
        <Script src="/js/nouislider.min.js" strategy="afterInteractive" />
        <Script src="/js/swiper-bundle.min.js" strategy="afterInteractive" />
        <Script src="/js/swiper.js" strategy="afterInteractive" />
        <Script src="/js/jquery.fancybox.js" strategy="afterInteractive" />
        <Script src="/js/jquery.nice-select.min.js" strategy="afterInteractive" />
        <Script src="/js/jqueryui.min.js" strategy="afterInteractive" />
        <Script src="/js/magnific-popup.min.js" strategy="afterInteractive" />
        <Script src="/js/map.js" strategy="afterInteractive" />
        <Script src="/js/map.min.js" strategy="afterInteractive" />
        <Script src="/js/bootstrap.min.js" strategy="afterInteractive" />
        <Script src="/js/jquery.min.js" strategy="afterInteractive" />
        <Script src="/js/lazysize.min.js" strategy="afterInteractive" />
        <Script src="/js/rangle-slider.js" strategy="afterInteractive" />

        {/* ✅ Custom project JS */}
        <Script src="/js/main.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}

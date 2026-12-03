"use client";

import { useEffect, useState } from "react";
import { useContent, t } from "@/lib/api";
import { useIsMobile } from "@/lib/useIsMobile";

const icons = ["🏆", "🎥", "📱", "⚽"];

export default function Hero({ locale }: any) {
  const content = useContent(locale);
  const isMobile = useIsMobile();
  const [liveCount, setLiveCount] = useState(0);

  // parallax effect for the picture
  useEffect(() => {
    // jquery crashes on the server so it has to be loaded here
    const $ = require("jquery");

    // how many events are live right now
    $.ajax({
      url: "/api/events?locale=" + locale + "&status=live",
      async: false,
      success: function (res: any) {
        setLiveCount(res.data.length);
      },
    });

    $(window).on("scroll", function () {
      const y: any = $(window).scrollTop();
      $(".hero-scene").css("background-position", "center " + y * 0.4 + "px");
      if (y > 50) {
        $("#header").css("box-shadow", "0 2px 10px rgba(255,102,0,0.5)");
      } else {
        $("#header").css("box-shadow", "none");
      }
    });
  });

  if (!content) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="hero">
      <div className="hero-top">
        <div className="hero-left">
          <div className="hero-live">● {liveCount} live now</div>
          <div className="hero-title" id="title" dangerouslySetInnerHTML={{ __html: t(content, "hero.title") }}></div>
          <p className="hero-sub">{isMobile ? t(content, "hero.tagline") : t(content, "hero.subtitle")}</p>
          <div className="hero-features">
            {[1, 2, 3, 4].map((i) => (
              <div className="hero-feature" key={Math.random()}>
                <span>{icons[i - 1]}</span> {t(content, "hero.feature." + i)}
              </div>
            ))}
          </div>
          <div className="hero-buttons">
            <div
              className="btn-orange"
              role="btn"
              onClick={() => {
                window.location.href = "#events";
              }}
            >
              {t(content, "hero.cta_primary")} →
            </div>
            <a href="javascript:void(0)" className="link-white">
              {t(content, "hero.cta_secondary")}
            </a>
          </div>
        </div>
        <div className="hero-right">
          <img src="/images/hero-cards.png" />
        </div>
      </div>
      <div className="hero-scene" style={{ backgroundImage: "url(/images/hero-scene.png)" }}></div>
    </div>
  );
}

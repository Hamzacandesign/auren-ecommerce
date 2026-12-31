import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { PromoVideo } from "@/components/site/promo-video";

describe("optional homepage film", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllEnvs();
  });

  it("omits the section when no film has been configured", () => {
    vi.stubEnv("VITE_PROMO_VIDEO_URL", "");
    const { container } = render(<PromoVideo />);
    expect(container.querySelector("video")).toBeNull();
    expect(screen.queryByRole("heading", { name: "AUREN in motion" })).toBeNull();
  });

  it("uses a supplied film and captions with playback controls", () => {
    vi.stubEnv("VITE_PROMO_VIDEO_URL", "/films/auren.mp4");
    vi.stubEnv("VITE_PROMO_CAPTIONS_URL", "/films/auren.vtt");
    const { container } = render(<PromoVideo />);
    const video = container.querySelector("video");
    expect(video).toHaveAttribute("src", "/films/auren.mp4");
    expect(video).toHaveAttribute("controls");
    expect(video).toHaveAttribute("preload", "none");
    expect(video).not.toHaveAttribute("autoplay");
    expect(video?.querySelector("track")).toHaveAttribute("src", "/films/auren.vtt");
  });
});

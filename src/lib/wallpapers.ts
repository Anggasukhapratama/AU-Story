export interface WallpaperPreset {
  id: string;
  label: string;
  css: string;
}

export const WALLPAPER_PRESETS: WallpaperPreset[] = [
  {
    id: "gradient-midnight",
    label: "Midnight Indigo",
    css: "radial-gradient(circle at 20% 20%, #3b1d7a 0%, #14102b 48%, #070812 100%)",
  },
  {
    id: "gradient-aurora",
    label: "Aurora Dusk",
    css: "linear-gradient(155deg, #0f172a 0%, #1e1b4b 38%, #581c87 72%, #be185d 100%)",
  },
  {
    id: "gradient-ocean",
    label: "Deep Ocean",
    css: "linear-gradient(160deg, #020617 0%, #0c4a6e 50%, #0f766e 100%)",
  },
  {
    id: "gradient-sunset",
    label: "Warm Sunset",
    css: "linear-gradient(160deg, #1f1135 0%, #7c2d12 52%, #d97706 100%)",
  },
  {
    id: "gradient-noir",
    label: "Noir Velvet",
    css: "radial-gradient(circle at 75% 15%, #3f3f46 0%, #18181b 50%, #09090b 100%)",
  },
  {
    id: "gradient-blossom",
    label: "Soft Blossom",
    css: "linear-gradient(160deg, #31102f 0%, #831843 45%, #f472b6 100%)",
  },
];

export function getWallpaperStyle(value: string): React.CSSProperties {
  const preset = WALLPAPER_PRESETS.find((p) => p.id === value);
  if (preset) {
    return { backgroundImage: preset.css };
  }
  if (value && (value.startsWith("http") || value.startsWith("/") || value.startsWith("data:"))) {
    return {
      backgroundImage: `url(${value})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    };
  }
  return { backgroundImage: WALLPAPER_PRESETS[0].css };
}

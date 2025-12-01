export const extractDominantColors = (
  imageUrl: string,
  callback: (primary: string, secondary: string, tertiary: string) => void
): void => {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  
  img.onload = () => {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 150;
      canvas.height = 150;
      const ctx = canvas.getContext('2d');
      
      if (!ctx) return;
      
      ctx.drawImage(img, 0, 0, 150, 150);
      const imageData = ctx.getImageData(0, 0, 150, 150);
      const data = imageData.data;
      
      const colorMap = new Map<string, number>();
      
      for (let i = 0; i < data.length; i += 16) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];
        
        if (a < 128) continue;
        
        const hex = rgbToHex(r, g, b);
        colorMap.set(hex, (colorMap.get(hex) || 0) + 1);
      }
      
      const sortedColors = Array.from(colorMap.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([color]) => color);
      
      const primary = sortedColors[0] || '#c084fc';
      const secondary = sortedColors[1] || '#ec4899';
      const tertiary = sortedColors[2] || '#6b21a8';
      
      callback(primary, secondary, tertiary);
    } catch (error) {
      console.error('Error extracting colors:', error);
    }
  };
  
  img.onerror = () => {
    console.error('Failed to load image for color extraction');
  };
  
  img.src = imageUrl;
};

const rgbToHex = (r: number, g: number, b: number): string => {
  return '#' + [r, g, b]
    .map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    })
    .join('')
    .toUpperCase();
};

export const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
};

export const createGradientString = (color1: string, color2: string, color3: string): string => {
  return `linear-gradient(135deg, ${color1}, ${color2}, ${color3})`;
};

export const adjustBrightness = (hex: string, percent: number): string => {
  const num = parseInt(hex.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.min(255, (num >> 16) + amt);
  const G = Math.min(255, ((num >> 8) & 0x00ff) + amt);
  const B = Math.min(255, (num & 0x0000ff) + amt);
  return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
    (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
    (B < 255 ? B < 1 ? 0 : B : 255))
    .toString(16)
    .slice(1);
};

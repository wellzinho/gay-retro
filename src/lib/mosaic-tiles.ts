export const MOSAIC_WIDTH = 680;
export const MOSAIC_HEIGHT = 590;
export const MOSAIC_PHOTO_WIDTH = 1069;
export const MOSAIC_PHOTO_HEIGHT = 597;
export const MOSAIC_PHOTO_OFFSET_X = -301;
export const MOSAIC_PHOTO_OFFSET_Y = -9;

export type MosaicTile = {
  x: number;
  y: number;
  w: number;
  h: number;
};

export const mosaicTiles: MosaicTile[] = [
  { x: 43, y: 156, w: 156, h: 87 },
  { x: 64, y: 43, w: 135, h: 105 },
  { x: 0, y: 61, w: 108, h: 87 },
  { x: 213, y: 139, w: 188, h: 83 },
  { x: 407, y: 139, w: 104, h: 83 },
  { x: 517, y: 0, w: 135, h: 223 },
  { x: 213, y: 0, w: 112, h: 153 },
  { x: 330, y: 32, w: 181, h: 103 },
  { x: 304, y: 229, w: 185, h: 95 },
  { x: 495, y: 229, w: 185, h: 95 },
  { x: 169, y: 227, w: 129, h: 97 },
  { x: 64, y: 332, w: 181, h: 73 },
  { x: 252, y: 332, w: 78, h: 73 },
  { x: 43, y: 416, w: 180, h: 64 },
  { x: 236, y: 416, w: 110, h: 64 },
  { x: 455, y: 416, w: 176, h: 128 },
  { x: 178, y: 484, w: 152, h: 60 },
  { x: 14, y: 484, w: 155, h: 106 },
  { x: 337, y: 332, w: 112, h: 238 },
  { x: 455, y: 331, w: 160, h: 73 },
  { x: 14, y: 251, w: 146, h: 154 },
];

export function getTileBackgroundPosition(tile: MosaicTile) {
  const x =
    ((MOSAIC_PHOTO_OFFSET_X - tile.x) / MOSAIC_WIDTH) * 100;
  const y =
    ((MOSAIC_PHOTO_OFFSET_Y - tile.y) / MOSAIC_HEIGHT) * 100;

  return `${x}% ${y}%`;
}

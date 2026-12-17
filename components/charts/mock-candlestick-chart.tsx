import type { Candle, Timeframe } from "@/types/trading";
import { formatDate, formatPrice, formatTime } from "@/lib/format";

const UP = "#34d399";
const DOWN = "#fb7185";
const GRID = "#1d2839";

const VIEW_W = 1000;
const VIEW_H = 360;
const PRICE_TOP = 10;
const PRICE_BOTTOM = 262;
const VOL_TOP = 284;
const VOL_BOTTOM = 350;
// Hide grid price labels that would collide with the last-price badge.
const LABEL_COLLISION_GAP = 24;

export function MockCandlestickChart({
  candles,
  timeframe,
}: {
  candles: Candle[];
  timeframe: Timeframe;
}) {
  if (candles.length === 0) return null;

  const rawHigh = Math.max(...candles.map((candle) => candle.high));
  const rawLow = Math.min(...candles.map((candle) => candle.low));
  const padding = (rawHigh - rawLow || 1) * 0.06;
  const max = rawHigh + padding;
  const min = rawLow - padding;
  const range = max - min || 1;
  const maxVolume = Math.max(...candles.map((candle) => candle.volume), 1);

  const yPrice = (price: number) =>
    PRICE_TOP + ((max - price) / range) * (PRICE_BOTTOM - PRICE_TOP);

  const step = VIEW_W / candles.length;
  const bodyWidth = Math.max(2, step * 0.62);

  const levels = Array.from({ length: 5 }, (_, index) => {
    const ratio = index / 4;
    const y = PRICE_TOP + ratio * (PRICE_BOTTOM - PRICE_TOP);
    return {
      price: max - ratio * range,
      y,
      topPercent: (y / VIEW_H) * 100,
    };
  });

  const last = candles[candles.length - 1];
  const lastY = yPrice(last.close);
  const lastUp = last.close >= last.open;

  const labelIndexes = [
    0,
    Math.floor((candles.length - 1) / 3),
    Math.floor(((candles.length - 1) * 2) / 3),
    candles.length - 1,
  ];
  const timeLabel = (time: number) =>
    timeframe === "1d" ? formatDate(time).replace(/\s\d{4}$/, "") : formatTime(time);

  return (
    <div className="flex w-full items-start gap-1">
      <div className="min-w-0 flex-1">
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          preserveAspectRatio="none"
          className="h-[280px] w-full sm:h-[380px]"
          role="img"
          aria-label={`Simulated candlestick preview with ${candles.length} candles. Last close ₹${formatPrice(last.close)}.`}
        >
          {levels.map((level) => (
            <line
              key={level.y}
              x1={0}
              x2={VIEW_W}
              y1={level.y}
              y2={level.y}
              stroke={GRID}
              strokeWidth={1}
              strokeDasharray="4 6"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
            <line
              key={ratio}
              x1={ratio * VIEW_W}
              x2={ratio * VIEW_W}
              y1={PRICE_TOP}
              y2={VOL_BOTTOM}
              stroke={GRID}
              strokeWidth={1}
              strokeDasharray="4 6"
              vectorEffect="non-scaling-stroke"
              opacity={0.6}
            />
          ))}

          {candles.map((candle, index) => {
            const up = candle.close >= candle.open;
            const color = up ? UP : DOWN;
            const x = index * step;
            const center = x + step / 2;
            const yOpen = yPrice(candle.open);
            const yClose = yPrice(candle.close);
            const bodyTop = Math.min(yOpen, yClose);
            const bodyHeight = Math.max(1.2, Math.abs(yClose - yOpen));
            const volumeHeight = (candle.volume / maxVolume) * (VOL_BOTTOM - VOL_TOP);

            return (
              <g key={candle.time}>
                <line
                  x1={center}
                  x2={center}
                  y1={yPrice(candle.high)}
                  y2={yPrice(candle.low)}
                  stroke={color}
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
                <rect
                  x={x + (step - bodyWidth) / 2}
                  y={bodyTop}
                  width={bodyWidth}
                  height={bodyHeight}
                  fill={color}
                  rx={0.5}
                />
                <rect
                  x={x + (step - bodyWidth) / 2}
                  y={VOL_BOTTOM - volumeHeight}
                  width={bodyWidth}
                  height={volumeHeight}
                  fill={color}
                  opacity={0.35}
                />
              </g>
            );
          })}
        </svg>

        <div className="mt-1 flex items-center justify-between text-[10px] tabular-nums text-muted">
          {labelIndexes.map((index, position) => (
            <span key={`${index}-${position}`}>
              {timeLabel(candles[Math.min(index, candles.length - 1)].time)}
            </span>
          ))}
        </div>
      </div>

      <div
        className="relative h-[280px] w-14 shrink-0 sm:h-[380px] sm:w-16"
        aria-hidden
      >
        {levels
          .filter((level) => Math.abs(level.y - lastY) > LABEL_COLLISION_GAP)
          .map((level) => (
            <span
              key={`label-${level.y}`}
              className="absolute right-0 -translate-y-1/2 rounded px-1 font-mono text-[10px] leading-4 tabular-nums text-muted"
              style={{ top: `${level.topPercent}%` }}
            >
              {formatPrice(level.price)}
            </span>
          ))}

        <span
          className="absolute right-0 -translate-y-1/2 rounded px-1 py-0.5 font-mono text-[10px] font-semibold leading-4 tabular-nums text-black"
          style={{
            top: `${(lastY / VIEW_H) * 100}%`,
            backgroundColor: lastUp ? UP : DOWN,
          }}
        >
          {formatPrice(last.close)}
        </span>
      </div>
    </div>
  );
}

// タイヤの外径と、ホイールを替えたときの出っぱりの計算
export function tireDiameterMm(widthMm, aspectPercent, rimInch) {
  return rimInch * 25.4 + (widthMm * aspectPercent / 100) * 2;
}

export function wheelOffsetChangeMm(from, to) {
  // from, to: { widthJ: リム幅(J), insetMm: インセット(mm) }
  const half = ((to.widthJ - from.widthJ) * 25.4) / 2;
  const inset = from.insetMm - to.insetMm;
  return { outerMm: half + inset, innerMm: half - inset };
}

const d = tireDiameterMm(215, 60, 16);
console.log(`215/60R16 の外径: ${d.toFixed(1)}mm`);

const c = wheelOffsetChangeMm({ widthJ: 6.5, insetMm: 45 }, { widthJ: 8.0, insetMm: 38 });
console.log(`6.5J+45 → 8.0J+38: 外側へ ${c.outerMm.toFixed(1)}mm、内側へ ${c.innerMm.toFixed(1)}mm`);

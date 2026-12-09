/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import {
  AERO_PACKAGES,
  formatDelta,
  initVantaConfigurator,
  MATERIALS,
  PAINTS,
  POWER_MODES,
  WHEELS,
} from './vanta-configurator';

function ArrowIcon() {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M1 6h10M6.5 1.5L11 6l-4.5 4.5" />
    </svg>
  );
}

function CursorArrowIcon() {
  return (
    <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 14h20M16 6l8 8-8 8" />
    </svg>
  );
}

function ConfiguratorHeader({ light = false }: { light?: boolean }) {
  return (
    <header className={`hdr ${light ? 'light' : 'dark'}`}>
      <div className="brand">VANTA R</div>
      <div className="tabbar">
        <div className="pill" />
        <button type="button" className={`tab ${!light ? 'active' : ''}`}>
          Colours
        </button>
        <button type="button" className="tab">
          Aero
        </button>
        <button type="button" className="tab">
          Power
        </button>
        <button type="button" className="tab">
          Wheels
        </button>
        <button type="button" className="tab">
          Interior
        </button>
        <button type="button" className={`tab ${light ? 'active' : ''}`}>
          Finish
        </button>
      </div>
      <div className="price">$ 189,000</div>
      <button type="button" className="next-btn">
        <span>{light ? 'Checkout' : 'Next step'}</span>
        <ArrowIcon />
      </button>
    </header>
  );
}

function BrandSignature({ className }: { className: string }) {
  return (
    <div className={`fx-lightleak section-sig ${className}`} data-text="Designed by Muu Sayed">
      Designed by Muu Sayed
    </div>
  );
}

export default function VantaConfigurator() {
  useEffect(() => {
    return initVantaConfigurator();
  }, []);

  return (
    <div id="app">
      <div id="dark" className="colours-step">
        <ConfiguratorHeader />

        <div id="stageDock">
          <button type="button" className="dock-btn" id="btnEngine" title="Start / Stop V10 Engine">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M8 2v5M4.4 4.2a5.2 5.2 0 1 0 7.2 0" />
            </svg>
            <span>Start</span>
          </button>

          <button type="button" className="dock-btn" id="btnRev" title="Rev V10 Exhaust">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M2.5 11.5a5.5 5.5 0 1 1 11 0" />
              <path d="M8 11.5l3.2-4.2" />
            </svg>
            <span>Rev</span>
          </button>

          <button type="button" className="dock-btn on" id="btnSound" title="Toggle Engine Speed Audio">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M2.5 6.2h2.8L9 3v10L5.3 9.8H2.5zM11.5 5.3a4 4 0 0 1 0 5.4M13.3 3.6a6.5 6.5 0 0 1 0 8.8" />
            </svg>
            <span>Sound</span>
          </button>
        </div>

        <div id="world">
          <div id="layers">
            {PAINTS.map((p) => (
              <div key={p.id} className="layer" style={{ background: p.stage }}>
                <div className="carbox">
                  <img alt={`VANTA R ${p.name}`} />
                </div>
              </div>
            ))}
          </div>

          <div id="rimbox" className="carbox">
            {[0, 1].map((slotIdx) => (
              <div key={slotIdx} className="slot">
                <div className="dip" />
                {WHEELS.map((w, wi) => (
                  <div key={w.num} className="rs" data-w={wi}>
                    <img className="rim" alt={`${w.name} rim`} />
                    <img className="cal" alt={`${w.name} caliper`} />
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div id="aeroFlow" className="carbox">
            <svg viewBox="0 0 3840 2160" preserveAspectRatio="none">
              <path
                className="aero-stream"
                d="M -180 1150 C 160 1120, 420 960, 880 860 C 1420 740, 2040 700, 2720 820 C 3140 890, 3540 860, 3980 820"
              />
              <path
                className="aero-stream accent"
                d="M -220 1230 C 180 1210, 480 1050, 960 935 C 1500 805, 2120 765, 2820 875 C 3240 935, 3600 905, 4040 865"
              />
              <path
                className="aero-stream"
                d="M -160 1320 C 200 1320, 520 1280, 980 1230 C 1540 1170, 2240 1155, 2940 1185 C 3360 1205, 3680 1160, 4020 1110"
              />
              <path
                className="aero-stream accent"
                d="M -140 1565 C 400 1585, 1180 1595, 1980 1595 C 2780 1595, 3400 1575, 4000 1485"
              />
            </svg>
            <div className="aero-wing-badge" id="aeroWingBadge">
              Carbon Aero Active
            </div>
          </div>
        </div>

        {/* Power Step Panel */}
        <div id="powerPanel">
          <div id="powerGauge">
            <div className="gauge-head">
              <span className="gauge-label">V10 Telemetry</span>
              <span className="gauge-rpm" id="gaugeRpm">
                1,100 RPM
              </span>
            </div>
            <svg className="gauge-svg" viewBox="0 0 220 105">
              <path
                d="M 24 92 A 86 86 0 0 1 196 92"
                fill="none"
                stroke="#2a2424"
                strokeWidth="7"
                strokeLinecap="butt"
              />
              <path
                id="gaugeArcFill"
                d="M 24 92 A 86 86 0 0 1 196 92"
                fill="none"
                stroke="#c42a2a"
                strokeWidth="7"
                strokeDasharray="28 220"
              />
            </svg>
            <div className="gauge-grid">
              <div>
                <div className="gauge-metric-k">Output</div>
                <div className="gauge-metric-v" id="gaugeHp">
                  620 hp
                </div>
              </div>
              <div>
                <div className="gauge-metric-k">0–100</div>
                <div className="gauge-metric-v" id="gaugeZero">
                  3.1 s
                </div>
              </div>
              <div>
                <div className="gauge-metric-k">Vmax</div>
                <div className="gauge-metric-v" id="gaugeTop">
                  318 km/h
                </div>
              </div>
            </div>
          </div>

          <div className="side-cards-col" id="powerCardsCol">
            {POWER_MODES.map((pm) => (
              <button key={pm.num} type="button" className="cfg-card">
                <div className="cfg-card-main">
                  <div className="cfg-card-title">
                    <span className="cfg-card-num">{pm.num}</span>
                    <span>{pm.name}</span>
                  </div>
                  <div className="cfg-card-sub">{pm.sub}</div>
                </div>
                <div className="cfg-card-meta">
                  <div className="cfg-card-stat">{pm.hp} hp</div>
                  <div className="cfg-card-price">{formatDelta(pm.priceDelta)}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Aero Step Panel */}
        <div id="aeroPanel">
          <div id="aeroTelemetry">
            <div className="gauge-head">
              <span className="gauge-label">Wind Tunnel CFD</span>
              <span className="gauge-rpm">250 km/h</span>
            </div>
            <div className="gauge-grid">
              <div>
                <div className="gauge-metric-k">Downforce</div>
                <div className="gauge-metric-v" id="aeroDown">
                  280 kg
                </div>
              </div>
              <div>
                <div className="gauge-metric-k">Drag</div>
                <div className="gauge-metric-v" id="aeroCd">
                  0.31 Cd
                </div>
              </div>
              <div>
                <div className="gauge-metric-k">Balance</div>
                <div className="gauge-metric-v" id="aeroBal">
                  46 / 54%
                </div>
              </div>
            </div>
          </div>

          <div className="side-cards-col" id="aeroCardsCol">
            {AERO_PACKAGES.map((ap) => (
              <button key={ap.num} type="button" className="cfg-card">
                <div className="cfg-card-main">
                  <div className="cfg-card-title">
                    <span className="cfg-card-num">{ap.num}</span>
                    <span>{ap.name}</span>
                  </div>
                  <div className="cfg-card-sub">{ap.sub}</div>
                </div>
                <div className="cfg-card-meta">
                  <div className="cfg-card-stat">{ap.downforce} kg</div>
                  <div className="cfg-card-price">{formatDelta(ap.priceDelta)}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div id="ticker">
          <div id="track">
            {PAINTS.map((p, i) => (
              <button key={p.id} type="button" className="tk">
                <span className="tk-num">{p.num}</span>
                <span className="tk-name">{p.name}</span>
                <span className="tk-dot" style={{ background: p.dot }} />
                <span className="tk-price">{formatDelta(p.priceDelta)}</span>
                {i < PAINTS.length - 1 && <span className="tk-sep" />}
              </button>
            ))}
          </div>
        </div>

        <div id="wheelCards">
          {WHEELS.map((w) => (
            <button key={w.num} type="button" className="wc">
              <div className="wc-info">
                <div className="wc-title">
                  <span className="wc-num">{w.num}</span>
                  <span>{w.name}</span>
                </div>
                <div className="wc-sub">{w.sub}</div>
                <div className="wc-sub wc-price">{formatDelta(w.priceDelta)}</div>
              </div>
              <img className="wc-thumb" alt={w.name} />
            </button>
          ))}
        </div>

        <div id="interior">
          <div id="frame">
            {MATERIALS.map((m) => (
              <div key={m.num} className="shot">
                <img alt={m.full} crossOrigin="anonymous" />
              </div>
            ))}
          </div>
        </div>

        <div id="matCards">
          {MATERIALS.map((m) => (
            <button key={m.num} type="button" className="mc">
              <div className="mc-title">
                <span className="mc-num">{m.num}</span>
                <span>{m.line1}</span>
                <span className="mc-l2">
                  {m.line2} · <span className="mc-price">{formatDelta(m.priceDelta)}</span>
                </span>
              </div>
              <div className="mc-swatch">
                <div className="mc-swatch-l" />
                <div className="mc-swatch-r" />
              </div>
            </button>
          ))}
        </div>

        <BrandSignature className="sig-power" />
        <BrandSignature className="sig-aero" />
        <BrandSignature className="sig-colours" />
        <BrandSignature className="sig-wheels" />
        <BrandSignature className="sig-interior" />

        <div id="arrow" aria-hidden="true">
          <CursorArrowIcon />
        </div>
      </div>

      <div id="light">
        <ConfiguratorHeader light />

        <div id="light-body">
          <div id="topbox">
            {PAINTS.map((p) => (
              <img key={p.id} alt={`VANTA R ${p.name} top view`} crossOrigin="anonymous" />
            ))}
          </div>

          <div id="specs">
            <div className="finish-telemetry">
              <div className="tel-cell">
                <div className="tel-k">Horsepower</div>
                <div className="tel-v">
                  <span id="telHp">620</span>
                  <span className="tel-unit">hp</span>
                </div>
              </div>
              <div className="tel-cell">
                <div className="tel-k">0–100 km/h</div>
                <div className="tel-v">
                  <span id="telZero">3.1</span>
                  <span className="tel-unit">s</span>
                </div>
              </div>
              <div className="tel-cell">
                <div className="tel-k">Downforce</div>
                <div className="tel-v">
                  <span id="telDown">280</span>
                  <span className="tel-unit">kg</span>
                </div>
              </div>
              <div className="tel-cell">
                <div className="tel-k">Dry Weight</div>
                <div className="tel-v">
                  <span id="telWeight">1370</span>
                  <span className="tel-unit">kg</span>
                </div>
              </div>
            </div>

            <div className="spec-card" style={{ minHeight: '82px', padding: '14px 18px' }}>
              <div className="spec-label">Powertrain</div>
              <div className="spec-val" id="specPowerVal">
                Street (620 hp)
              </div>
            </div>

            <div className="spec-card" style={{ minHeight: '82px', padding: '14px 18px' }}>
              <div className="spec-label">Aerodynamics</div>
              <div className="spec-val" id="specAeroVal">
                Active Flow (280 kg)
              </div>
            </div>

            <div className="spec-card row-media" style={{ minHeight: '86px', padding: '14px 18px' }}>
              <div className="spec-text">
                <div className="spec-label">Colour</div>
                <div className="spec-val" id="specColourVal">
                  Crimson
                </div>
              </div>
              <div className="spec-dot" id="specColourDot" />
            </div>

            <div className="spec-card row-media" style={{ minHeight: '86px', padding: '14px 18px' }}>
              <div className="spec-text">
                <div className="spec-label">Wheels</div>
                <div className="spec-val" id="specWheelVal">
                  Aero Spoke
                </div>
              </div>
              <img className="spec-thumb" id="specWheelThumb" alt="Selected wheel" />
            </div>

            <div className="spec-card wide" style={{ minHeight: '86px', padding: '14px 18px' }}>
              <div className="spec-text">
                <div className="spec-label">Interior</div>
                <div className="spec-val" id="specMatVal">
                  Carbon Fibre Racing Buckets
                </div>
              </div>
              <div className="spec-swatch" id="specMatSwatch">
                <div className="mc-swatch-l" id="specMatL" />
                <div className="mc-swatch-r" id="specMatR" />
              </div>
            </div>
          </div>

          <BrandSignature className="sig-finish" />
        </div>
      </div>

      {/* Interactive Checkout Modal */}
      <div id="checkoutModal" role="dialog" aria-modal="true" aria-labelledby="coTitle">
        <div className="co-sheet">
          <div className="co-top">
            <div>
              <div className="co-kicker">VANTA R — Bespoke Allocation</div>
              <h2 className="co-title" id="coTitle">
                Build Reservation
              </h2>
            </div>
            <button type="button" className="co-close" id="coCloseBtn" aria-label="Close">
              ×
            </button>
          </div>

          <div className="co-vin-row">
            <span id="coVin">BUILD CODE // VNTR-2026</span>
            <span id="coSummaryLine">Street · Active Flow · Crimson</span>
          </div>

          <div className="co-pay-tabs">
            <button type="button" className="co-pay-btn active" id="coPayCash">
              Full Purchase
            </button>
            <button type="button" className="co-pay-btn" id="coPayFin">
              Tailored Finance
            </button>
          </div>

          <div className="co-terms" id="coTermsRow">
            <button type="button" className="co-term-btn" data-months="36">
              36 Months
            </button>
            <button type="button" className="co-term-btn active" data-months="48">
              48 Months
            </button>
            <button type="button" className="co-term-btn" data-months="60">
              60 Months
            </button>
          </div>

          <div className="co-price-box">
            <div>
              <div className="spec-label" id="coPriceLabel">
                Total Build Price
              </div>
              <div className="spec-sub" id="coPriceSub" style={{ marginTop: '4px' }}>
                Includes $ 2,500 refundable build allocation deposit
              </div>
            </div>
            <div style={{ fontSize: '24px', fontWeight: 400 }} id="coPriceAmount">
              $ 189,000
            </div>
          </div>

          <form className="co-form" id="coForm">
            <div className="co-field">
              <label htmlFor="coName">Client Name</label>
              <input id="coName" type="text" placeholder="Muu Sayed" autoComplete="name" maxLength={80} required />
            </div>
            <div className="co-field">
              <label htmlFor="coEmail">Private Email</label>
              <input id="coEmail" type="email" placeholder="collector@vantar.auto" autoComplete="email" maxLength={254} required />
            </div>
            <div className="co-field full">
              <label htmlFor="coHub">Delivery Atelier</label>
              <select id="coHub" defaultValue="Dubai" required>
                <option value="Dubai">Dubai — DIFC Atelier</option>
                <option value="London">London — Mayfair Studio</option>
                <option value="Tokyo">Tokyo — Aoyama Lounge</option>
                <option value="Los Angeles">Los Angeles — Beverly Hills</option>
                <option value="Riyadh">Riyadh — Via Riyadh</option>
              </select>
            </div>
            <div className="co-actions full" style={{ gridColumn: '1 / -1' }}>
              <span className="spec-sub">Estimated Q3 Build Slot</span>
              <button type="submit" className="co-submit">
                Confirm Reservation →
              </button>
            </div>
          </form>

          <div className="co-confirmed" id="coConfirmedBox" style={{ display: 'none' }}>
            <div className="co-kicker">Allocation Confirmed</div>
            <div className="co-conf-title">Your VANTA R Build Slot Is Reserved</div>
            <div className="co-conf-meta" id="coConfText" />
            <div
              className="fx-lightleak"
              data-text="Designed by Muu Sayed"
              style={{ marginTop: '14px', fontSize: '18px' }}
            >
              Designed by Muu Sayed
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useEffect, useRef, useState } from 'react';
import { lookupOrderAction, type OrderLookupResult } from '@/app/actions/order';

declare global {
  interface Window {
    YQV5?: {
      trackSingle: (opts: {
        YQ_ContainerId: string;
        YQ_Height?: number;
        YQ_Fc?: string;
        YQ_Lang?: string;
        YQ_Num: string;
      }) => void;
    };
  }
}

function detectCarrierLabel(trackingNum: string): string {
  const n = trackingNum.trim().toUpperCase();
  if (/^(LP|CN|CAINIAO)/.test(n)) return 'Cainiao / AliExpress Global';
  if (/^YT\d+/.test(n)) return 'YunExpress Tracked';
  if (/^(VR|YW|UG|UR)/.test(n)) return 'Yanwen International';
  if (/^CJP|^CJ/.test(n)) return 'CJPacket International';
  if (/^9[2345]\d{18,22}$/.test(n)) return 'USPS Tracked';
  if (/^1Z[A-Z0-9]{16}$/.test(n)) return 'UPS Worldwide';
  if (/^[A-Z]{2}\d{9}[A-Z]{2}$/.test(n)) return 'International Postal EMS';
  return 'Global Multi-Carrier Auto-Detect';
}

export default function TrackOrderClient({
  initialTrackingNumber = '',
  storeDomain = 'hnx15w-m0.myshopify.com',
}: {
  initialTrackingNumber?: string;
  storeDomain?: string;
}) {
  const [activeTab, setActiveTab] = useState<'tracking' | 'order'>('tracking');
  const [trackingInput, setTrackingInput] = useState(initialTrackingNumber);
  const [activeTrackingNumber, setActiveTrackingNumber] = useState(initialTrackingNumber);
  const [scriptReady, setScriptReady] = useState(false);
  const [widgetLoading, setWidgetLoading] = useState(false);

  const [orderNumber, setOrderNumber] = useState('');
  const [orderEmail, setOrderEmail] = useState('');
  const [orderLoading, setOrderLoading] = useState(false);
  const [orderResult, setOrderResult] = useState<OrderLookupResult | null>(null);
  const trackerBoxRef = useRef<HTMLDivElement>(null);

  const accountPortalUrl = `https://${storeDomain}/account`;

  // Load official 17TRACK embedded multi-carrier widget script once
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.YQV5) {
      setScriptReady(true);
      return;
    }

    const existing = document.getElementById('yqtrack-externalcall-js') as HTMLScriptElement | null;
    if (existing) {
      const onLoad = () => setScriptReady(true);
      existing.addEventListener('load', onLoad);
      return () => existing.removeEventListener('load', onLoad);
    }

    const script = document.createElement('script');
    script.id = 'yqtrack-externalcall-js';
    script.src = 'https://www.17track.net/externalcall.js';
    script.async = true;
    script.onload = () => setScriptReady(true);
    script.onerror = () => setScriptReady(false);
    document.body.appendChild(script);
  }, []);

  // Render embedded live tracking inside `#YQContainer` whenever activeTrackingNumber updates
  useEffect(() => {
    const cleaned = activeTrackingNumber.trim();
    if (!cleaned || activeTab !== 'tracking') return;

    const container = document.getElementById('YQContainer');
    if (container) container.innerHTML = '';

    if (scriptReady && window.YQV5) {
      setWidgetLoading(true);
      try {
        window.YQV5.trackSingle({
          YQ_ContainerId: 'YQContainer',
          YQ_Height: 520,
          YQ_Fc: '0',
          YQ_Lang: 'en',
          YQ_Num: cleaned,
        });
      } catch (e) {
        console.error('Tracker widget init failed:', e);
      }
      const t = setTimeout(() => setWidgetLoading(false), 900);
      return () => clearTimeout(t);
    }
  }, [activeTrackingNumber, scriptReady, activeTab]);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = trackingInput.trim();
    if (!cleaned) return;
    setActiveTrackingNumber('');
    requestAnimationFrame(() => {
      setActiveTrackingNumber(cleaned);
      trackerBoxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const handleOrderLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setOrderLoading(true);
    setOrderResult(null);
    try {
      const res = await lookupOrderAction(orderNumber, orderEmail);
      setOrderResult(res);
      if (res.found && res.trackingNumbers && res.trackingNumbers.length > 0) {
        setTrackingInput(res.trackingNumbers[0]);
      }
    } finally {
      setOrderLoading(false);
    }
  };

  const openOrderPortalPopup = (url = accountPortalUrl) => {
    const w = 520;
    const h = 720;
    const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - w) / 2));
    const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - h) / 2));
    window.open(
      url,
      'GuguGagaOrderPortal',
      `width=${w},height=${h},left=${left},top=${top},resizable=yes,scrollbars=yes`
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 md:py-16">
      {/* Main Interactive Tracking Card */}
      <div className="bg-white rounded-3xl p-6 md:p-10 shadow-md border border-gray-100">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-8">
          <div className="w-14 h-14 bg-[#00A896]/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-[#00A896] text-3xl">local_shipping</span>
          </div>
          <h1 className="font-chibi text-3xl md:text-4xl text-elegant-charcoal mb-2">
            Track Your Companion
          </h1>
          <p className="font-body-md text-sm md:text-base text-on-surface-variant">
            Enter your tracking number for live checkpoint updates right on this page, or look up your order via your checkout email.
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex p-1.5 bg-gray-100 rounded-2xl max-w-md mx-auto mb-8">
          <button
            type="button"
            onClick={() => setActiveTab('tracking')}
            className={`flex-1 py-2.5 px-4 rounded-xl font-bubble text-xs md:text-sm transition-all ${
              activeTab === 'tracking'
                ? 'bg-white text-elegant-charcoal shadow-sm'
                : 'text-gray-600 hover:text-elegant-charcoal'
            }`}
          >
            Tracking Number
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('order')}
            className={`flex-1 py-2.5 px-4 rounded-xl font-bubble text-xs md:text-sm transition-all ${
              activeTab === 'order'
                ? 'bg-white text-elegant-charcoal shadow-sm'
                : 'text-gray-600 hover:text-elegant-charcoal'
            }`}
          >
            Order # &amp; Account
          </button>
        </div>

        {activeTab === 'tracking' ? (
          <div>
            {/* Tracking Number Search Bar */}
            <form
              onSubmit={handleTrackSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto"
            >
              <div className="relative flex-1">
                <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">
                  package_2
                </span>
                <input
                  type="text"
                  value={trackingInput}
                  onChange={(e) => setTrackingInput(e.target.value)}
                  placeholder="Enter tracking number (e.g. LP006..., YT24..., CN...)"
                  required
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl border-2 border-gray-200 focus:border-[#00A896] outline-none text-sm md:text-base font-medium text-elegant-charcoal transition-colors"
                />
              </div>
              <button
                type="submit"
                className="font-bubble px-7 py-3.5 rounded-2xl bg-[#00A896] hover:bg-[#008f80] text-white text-sm uppercase tracking-wider shadow-md hover:shadow-lg active:scale-95 transition-all shrink-0 flex items-center justify-center gap-2"
              >
                <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-lg">travel_explore</span>
                Track Now
              </button>
            </form>

            {/* Live Embedded Sub-Window Result Panel */}
            <div ref={trackerBoxRef} className="mt-8">
              {activeTrackingNumber ? (
                <div className="rounded-2xl border-2 border-[#00A896]/25 bg-[#FAFDFC] overflow-hidden shadow-inner animate-fade-in">
                  {/* Sub-Browser Window Top Bar */}
                  <div className="bg-white border-b border-gray-100 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#22c55e] animate-pulse" />
                      <span className="text-xs font-bold uppercase tracking-wider text-elegant-charcoal">
                        Live Shipment Feed: <span className="text-[#00A896]">{activeTrackingNumber}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#00A896]/10 text-[#00A896]">
                        {detectCarrierLabel(activeTrackingNumber)}
                      </span>
                      <a
                        href={`https://t.17track.net/en#nums=${encodeURIComponent(activeTrackingNumber)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-gray-500 hover:text-[#00A896] flex items-center gap-1"
                      >
                        Full Screen <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-sm">open_in_new</span>
                      </a>
                    </div>
                  </div>

                  {/* Embedded Interactive Tracking Container */}
                  <div className="relative min-h-[520px] bg-white p-2 md:p-4">
                    {widgetLoading && (
                      <div className="absolute inset-0 z-10 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3">
                        <div className="w-9 h-9 border-4 border-[#00A896]/30 border-t-[#00A896] rounded-full animate-spin" />
                        <p className="text-xs font-bold uppercase tracking-wider text-elegant-charcoal">
                          Fetching live carrier checkpoints...
                        </p>
                      </div>
                    )}
                    <div id="YQContainer" className="w-full min-h-[500px]" />
                  </div>
                </div>
              ) : (
                /* Visual 4-Step Delivery Timeline Preview before searching */
                <div className="mt-8 bg-[#F9FBFA] rounded-2xl p-6 border border-gray-100">
                  <p className="text-xs font-bold uppercase tracking-widest text-center text-gray-400 mb-5">
                    How Worldwide Tracked Delivery Works
                  </p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { icon: 'receipt_long', step: '1. Order Confirmed', sub: 'Instant email receipt' },
                      { icon: 'inventory', step: '2. Packed & Checked', sub: '1–3 business days' },
                      { icon: 'flight_takeoff', step: '3. Dispatched', sub: 'Tracking emailed to you' },
                      { icon: 'redeem', step: '4. Delivered', sub: '7–15 business days' },
                    ].map((s) => (
                      <div
                        key={s.step}
                        className="bg-white rounded-xl p-4 border border-gray-100 text-center flex flex-col items-center"
                      >
                        <div className="w-10 h-10 rounded-full bg-[#00A896]/10 text-[#00A896] flex items-center justify-center mb-2.5">
                          <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-xl">{s.icon}</span>
                        </div>
                        <p className="font-bold text-xs text-elegant-charcoal">{s.step}</p>
                        <p className="text-[11px] text-gray-500 mt-0.5">{s.sub}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Tab 2: Order # + Email Lookup & Embedded-Style Order Account Sub-Window Launcher */
          <div className="max-w-xl mx-auto">
            <form onSubmit={handleOrderLookup} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                    Order Number
                  </label>
                  <input
                    type="text"
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    placeholder="#1001"
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#00A896] outline-none text-sm font-medium text-elegant-charcoal"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5">
                    Checkout Email
                  </label>
                  <input
                    type="email"
                    value={orderEmail}
                    onChange={(e) => setOrderEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#00A896] outline-none text-sm font-medium text-elegant-charcoal"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={orderLoading}
                className="w-full font-bubble py-3.5 rounded-2xl bg-elegant-charcoal hover:bg-[#00A896] text-white text-sm uppercase tracking-wider shadow-md transition-colors disabled:opacity-60"
              >
                {orderLoading ? 'Checking Order...' : 'Find My Order'}
              </button>
            </form>

            {orderResult && (
              <div className="mt-6 rounded-2xl border border-gray-200 bg-[#F9FBFA] p-5 animate-fade-in">
                {orderResult.found ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                      <div>
                        <p className="font-bold text-base text-elegant-charcoal">
                          Order {orderResult.orderName}
                        </p>
                        <p className="text-xs text-gray-500">
                          Status: <strong>{orderResult.fulfillmentStatus}</strong> &bull; Payment:{' '}
                          {orderResult.financialStatus}
                        </p>
                      </div>
                      {orderResult.trackingNumbers && orderResult.trackingNumbers.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            setTrackingInput(orderResult.trackingNumbers![0]);
                            setActiveTrackingNumber(orderResult.trackingNumbers![0]);
                            setActiveTab('tracking');
                          }}
                          className="font-bubble px-4 py-2 rounded-xl bg-[#00A896] text-white text-xs uppercase tracking-wider hover:bg-[#008f80]"
                        >
                          View Live Map
                        </button>
                      )}
                    </div>
                    {orderResult.items && orderResult.items.length > 0 && (
                      <ul className="text-xs text-gray-700 space-y-1">
                        {orderResult.items.map((item, idx) => (
                          <li key={idx}>
                            {item.quantity} &times; {item.title}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <div className="text-center space-y-4">
                    <p className="text-sm text-elegant-charcoal/80">{orderResult.message}</p>
                    <button
                      type="button"
                      onClick={() => openOrderPortalPopup(orderResult.portalUrl)}
                      className="font-bubble inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#00A896] text-white text-xs uppercase tracking-wider shadow-md hover:bg-[#008f80] transition-colors"
                    >
                      <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-base">account_circle</span>
                      Open Order Portal Window
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Direct Order Account Sub-Window & Shop App Bar */}
            <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-50/80 rounded-2xl p-4">
              <div className="text-center sm:text-left">
                <p className="font-bold text-sm text-elegant-charcoal">
                  Don&apos;t have your tracking number handy?
                </p>
                <p className="text-xs text-gray-500">
                  Sign in with a 6-digit email code to view all your orders &amp; tracking links.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openOrderPortalPopup()}
                className="shrink-0 font-bubble px-5 py-2.5 rounded-xl bg-white border border-gray-200 hover:border-[#00A896] text-elegant-charcoal hover:text-[#00A896] text-xs uppercase tracking-wider shadow-sm transition-colors flex items-center gap-1.5"
              >
                <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-base">open_in_browser</span>
                Order Account
              </button>
            </div>
          </div>
        )}

        {/* Bottom Support Strip */}
        <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <span>Tracking scans can take 24–48 hours to appear after dispatch.</span>
          <a
            href="mailto:gugugagaworld.support@gmail.com"
            className="inline-flex items-center gap-1.5 text-[#00A896] font-bold hover:underline"
          >
            <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-sm">mail</span>
            gugugagaworld.support@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
}

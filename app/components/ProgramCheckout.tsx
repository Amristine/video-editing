"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };

  }
}

export default function ProgramCheckout() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [method, setMethod] = useState<"razorpay" | null>(null);

  async function startRazorpay() {
    setBusy(true);
    setMessage("");
    try {
      const orderResponse = await fetch("/api/razorpay/order", { method: "POST" });
      const order = await orderResponse.json();
      if (!orderResponse.ok) throw new Error(order.error || "Unable to start Razorpay checkout.");
      if (!window.Razorpay) throw new Error("Razorpay checkout is still loading. Try again.");
      const checkout = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: "FRAME Studio",
        description: "Video Editing Course",
        handler: async (result: Record<string, string>) => {
          const verify = await fetch("/api/razorpay/verify", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(result) });
          const data = await verify.json();
          setMessage(verify.ok && data.verified ? "Payment verified. Your course payment is confirmed. You can now access your lessons." : (data.error || "Payment verification failed."));
        },
        modal: { ondismiss: () => setMessage("Checkout closed. No payment was confirmed.") },
        theme: { color: "#315fdb" },
      });
      checkout.open();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Payment could not be started.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="program">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />
      <div className="w c">
        <span className="kick">Learn at your pace. Build real editing skills.</span>
        <h2 style={{ marginTop: 8 }}>Start your <em>video editing journey.</em></h2>
        <div className="card" style={{ maxWidth: 560, margin: "28px auto 0", textAlign: "left" }}>
          <h3>Video Editing Course</h3>
          <p>Get access to structured lessons, practical exercises and skills you can use in real projects.</p>
          <div className="big">₹1</div>
          <p style={{ fontWeight: 800, marginTop: 8 }}>Choose your payment method</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <button type="button" className="payment-method payment-method-razorpay" aria-pressed={method === "razorpay"} onClick={() => { setMethod("razorpay"); setMessage(""); }}>
              <span>Razorpay</span>
            </button>

          </div>
          {method === "razorpay" && (
            <button className="btn" type="button" disabled={busy} onClick={startRazorpay} style={{ width: "100%", marginTop: 14 }}>
              {busy ? "Please wait…" : "Continue with Razorpay"}
            </button>
          )}

          {message && <p role="status" aria-live="polite" style={{ marginTop: 12 }}>{message}</p>}
        </div>
      </div>
    </section>
  );
}

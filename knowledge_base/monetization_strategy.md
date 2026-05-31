# Monetization Strategy & Traffic Funnel Guide

This document outlines the **Microtransaction Pay-Per-Scan** monetization strategy for SwingPro AI. It is designed to be user-friendly, non-restrictive, and sustainable for server costs.

## 💰 1. The Microtransaction Model (Recommended)

To avoid feeling greedy while covering GPU/LLM API costs, we implement a **2-Free-Daily + $1.00 Pay-Per-Scan** model.

### 🆓 Free Tier (Daily Allowance)
* **Daily Scans:** Users get **2 free scans every day** to check their swing.
* **Open Results:** Results are **never blurred or locked**. When a scan runs, the user receives 100% of their biomechanics report and drill suggestions for free.

### 🪙 Paid Tier (Microtransactions)
* **Pay-Per-Scan:** After using the 2 daily free scans, the upload zone transitions to a micro-payment mode instead of blocking the user.
* **Pricing:** Users can run additional scans for just **$1.00 per scan**.
* **Value Proposition:** This keeps the barrier to entry extremely low, allowing golfers to run additional scans during a heavy practice session without committing to a high monthly subscription.

---

## 📣 2. Reddit High-Intent Traffic Funnel

Reddit is our highest-converting source of traffic because users are actively seeking advice.

### Implementation Steps:
1. **Target Subreddits:** Monitor `/r/golfswing`, `/r/golf`, and `/r/GolfInstruction`.
2. **Find Swing Posts:** Look for posts where users ask for feedback on their golf swings.
3. **Run Analysis:** Download the user's video, pass it through SwingPro AI, and generate the trace lines.
4. **Respond with Value:** Reply to the Reddit thread with the trace image and a short explanation, linking back to your app:
   > *"I ran your swing through our AI swing plane tracker. It looks like you're coming over the top by X degrees. Here's your trace report: [App Link]"*

---

## 🎯 3. Top-of-Funnel Alignment

Ensure all YouTube, Instagram, and TikTok accounts have active bio links pointing to:
`https://jigsawpuzzlehelper.com/golfswingai/`

---

## ⚙️ 4. Technical TODO: Payment Automation

Currently, the payment flow uses a manual PayPal.Me link (`https://www.paypal.me/hongwk2001/1`). While this successfully processes payments to your PayPal account, the app relies on a manual user bypass button ("Simulate $1.00 Payment") to unlock the upload zone after payment.

### Future Automation Scope:
1. **Transition to Stripe Checkout**:
   * Generate a **Stripe Payment Link** for a $1.00 USD one-time product in your Stripe dashboard.
   * Enable Google Pay, Apple Pay, and Credit Cards in Stripe.
2. **Setup Redirection URL**:
   * Configure the Stripe Payment Link to redirect back to: `https://swingpro-ai-206752517500.us-west2.run.app/?payment=success`.
3. **Automate React Frontend**:
   * Modify the React App to detect the `?payment=success` URL parameter on load.
   * If detected, automatically add a scan credit to `swingpro_paid_credits` in LocalStorage and clear the query parameters from the URL, providing a seamless checkout-to-upload experience.


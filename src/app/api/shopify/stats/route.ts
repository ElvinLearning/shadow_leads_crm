import { NextResponse } from "next/server";

const SHOP = process.env.SHOPIFY_STORE_DOMAIN; // e.g. akmarlowe.myshopify.com
const TOKEN = process.env.SHOPIFY_ADMIN_TOKEN;  // Admin API access token

export async function GET() {
  if (!SHOP || !TOKEN) {
    return NextResponse.json(
      { error: "Shopify credentials not configured. Add SHOPIFY_STORE_DOMAIN and SHOPIFY_ADMIN_TOKEN to .env.local" },
      { status: 500 }
    );
  }

  try {
    // Fetch total order count (all statuses)
    const countRes = await fetch(
      `https://${SHOP}/admin/api/2024-01/orders/count.json?status=any`,
      {
        headers: {
          "X-Shopify-Access-Token": TOKEN,
          "Content-Type": "application/json",
        },
        next: { revalidate: 300 }, // cache for 5 min
      }
    );

    if (!countRes.ok) {
      const text = await countRes.text();
      return NextResponse.json(
        { error: `Shopify API error: ${countRes.status} — ${text}` },
        { status: countRes.status }
      );
    }

    const { count } = await countRes.json();

    // Also fetch revenue totals via the Analytics API
    const ordersRes = await fetch(
      `https://${SHOP}/admin/api/2024-01/orders.json?status=any&limit=250&fields=total_price,financial_status,created_at`,
      {
        headers: {
          "X-Shopify-Access-Token": TOKEN,
          "Content-Type": "application/json",
        },
        next: { revalidate: 300 },
      }
    );

    let totalRevenue = 0;
    let paidOrders = 0;

    if (ordersRes.ok) {
      const { orders } = await ordersRes.json();
      orders.forEach((o: { total_price: string; financial_status: string }) => {
        const price = parseFloat(o.total_price) || 0;
        totalRevenue += price;
        if (o.financial_status === "paid") paidOrders++;
      });
    }

    return NextResponse.json({
      totalOrders: count,
      paidOrders,
      totalRevenue: totalRevenue.toFixed(2),
      fetchedAt: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json(
      { error: `Fetch failed: ${(err as Error).message}` },
      { status: 500 }
    );
  }
}

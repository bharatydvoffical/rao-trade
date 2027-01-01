export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  return Response.json(
    {
      status: "not_configured",
      provider: null,
      asOf: null,
      quotes: [],
      message:
        "A licensed market data provider has not been configured. No quotes are being served.",
    },
    {
      status: 503,
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}

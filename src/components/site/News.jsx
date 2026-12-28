import { connection } from "next/server";
import { getMarket } from "@/lib/market";
import NewsTabs from "./NewsTabs";
import { SectionHeading } from "./Reveal";

const symbols = (list) => list.map(([s, d]) => ({ s, d }));
const WIDGET = {
  width: "100%", height: "100%", colorTheme: "light", dateRange: "1D", showChart: true, isTransparent: true, showSymbolLogo: true, showFloatingTooltip: true,
  plotLineColorGrowing: "#e0b400", plotLineColorFalling: "#e0b400", belowLineFillColorGrowing: "rgba(255,214,10,.25)", belowLineFillColorFalling: "rgba(255,214,10,.25)",
  belowLineFillColorGrowingBottom: "rgba(255,214,10,0)", belowLineFillColorFallingBottom: "rgba(255,214,10,0)", gridLineColor: "rgba(0,0,0,.06)", scaleFontColor: "#4a4a4a", symbolActiveColor: "rgba(255,214,10,.25)",
  tabs: [
    { title: "Commodities", symbols: symbols([["OANDA:XAUUSD", "Gold"], ["TVC:SILVER", "Silver"], ["TVC:USOIL", "Crude oil"], ["TVC:UKOIL", "Brent oil"]]) },
    { title: "Forex", symbols: symbols([["FX:EURUSD", "EUR / USD"], ["FX:GBPUSD", "GBP / USD"], ["FX:USDJPY", "USD / JPY"], ["FX_IDC:USDINR", "USD / INR"]]) },
    { title: "Crypto", symbols: symbols([["BINANCE:BTCUSDT", "Bitcoin"], ["BINANCE:ETHUSDT", "Ethereum"]]) },
  ],
};

export function NewsFrame({ children }) {
  return (
    <section id="news" className="scroll-mt-20 py-16 sm:py-18">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading center eyebrow="Market news" title="What is" highlight="moving today" sub="See the big events and headlines before you open a trade." />
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_350px]">
          <div className="min-h-[420px] min-w-0">{children}</div>
          <div className="h-[540px] overflow-hidden rounded-2xl border border-line bg-white p-2">
            <iframe title="Live market prices from TradingView" loading="lazy" className="h-full w-full border-0" src={`https://www.tradingview-widget.com/embed-widget/market-overview/?locale=en#${encodeURIComponent(JSON.stringify(WIDGET))}`} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function News() {
  await connection();
  const { news, events } = await getMarket();
  return <NewsTabs news={news} events={events} />;
}

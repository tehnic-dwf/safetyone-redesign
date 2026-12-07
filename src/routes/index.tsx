import { createFileRoute } from "@tanstack/react-router";
import { StoreProvider, useStore } from "@/components/proto/store";
import { CheckoutHeader } from "@/components/proto/ui";
import { SiteHeader } from "@/components/proto/SiteHeader";
import { HomeScreen } from "@/components/proto/HomeScreen";
import { CategoryScreen } from "@/components/proto/CategoryScreen";
import { ResultsScreen } from "@/components/proto/ResultsScreen";
import { ProductScreen } from "@/components/proto/ProductScreen";
import { CartScreen } from "@/components/proto/CartScreen";
import { CheckoutScreen } from "@/components/proto/CheckoutScreen";
import { ConfirmScreen } from "@/components/proto/ConfirmScreen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SafetyOne — echipamente de protecție" },
      { name: "description", content: "Echipamente de protecție pentru echipe: încălțăminte, îmbrăcăminte și accesorii." },
      { property: "og:title", content: "SafetyOne — echipamente de protecție" },
      { property: "og:description", content: "Echipamente de protecție pentru echipe: încălțăminte, îmbrăcăminte și accesorii." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Screens() {
  const { screen, hash } = useStore();
  return (
    <>
      {screen === "checkout" ? <CheckoutHeader /> : <SiteHeader />}
      {screen === "acasa" && <HomeScreen />}
      {screen === "incaltaminte" && <CategoryScreen key={hash} />}
      {screen === "cautare" && <ResultsScreen key={hash} />}
      {screen === "produs" && <ProductScreen />}
      {screen === "cos" && <CartScreen />}
      {screen === "checkout" && <CheckoutScreen />}
      {screen === "confirmare" && <ConfirmScreen />}
    </>
  );
}

function Index() {
  return (
    <StoreProvider>
      <div className="mx-auto min-h-screen max-w-[430px] bg-background shadow-xl">
        <Screens />
      </div>
    </StoreProvider>
  );
}

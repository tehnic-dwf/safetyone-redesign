import { createFileRoute } from "@tanstack/react-router";
import { StoreProvider, useStore } from "@/components/proto/store";
import { CheckoutHeader } from "@/components/proto/ui";
import { AudienceDialog, SiteHeader } from "@/components/proto/SiteHeader";
import { HomeScreen } from "@/components/proto/HomeScreen";
import { CategoryScreen } from "@/components/proto/CategoryScreen";
import { ProductScreen } from "@/components/proto/ProductScreen";
import { CartScreen } from "@/components/proto/CartScreen";
import { CheckoutScreen } from "@/components/proto/CheckoutScreen";
import { ConfirmScreen } from "@/components/proto/ConfirmScreen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SafetyOne — prototip mobil" },
      { name: "description", content: "Prototip mobil SafetyOne: prima pagină, pagină de produs, coș și finalizare comandă." },
      { property: "og:title", content: "SafetyOne — prototip mobil" },
      { property: "og:description", content: "Prototip mobil SafetyOne: prima pagină, pagină de produs, coș și finalizare comandă." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Screens() {
  const { screen } = useStore();
  return (
    <>
      {screen === "checkout" ? <CheckoutHeader /> : <SiteHeader />}
      {screen === "acasa" && <HomeScreen />}
      {screen === "incaltaminte" && <CategoryScreen />}
      {screen === "produs" && <ProductScreen />}
      {screen === "cos" && <CartScreen />}
      {screen === "checkout" && <CheckoutScreen />}
      {screen === "confirmare" && <ConfirmScreen />}
      <AudienceDialog />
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

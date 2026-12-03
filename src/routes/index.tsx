import { createFileRoute } from "@tanstack/react-router";
import { StoreProvider, useStore } from "@/components/proto/store";
import { CheckoutHeader, Header } from "@/components/proto/ui";
import { ProductScreen } from "@/components/proto/ProductScreen";
import { CartScreen } from "@/components/proto/CartScreen";
import { CheckoutScreen } from "@/components/proto/CheckoutScreen";
import { ConfirmScreen } from "@/components/proto/ConfirmScreen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FW65 Bocanci Steelite™ Taskforce S3 HRO — SafetyOne" },
      { name: "description", content: "Prototip mobil SafetyOne: pagină de produs, coș și finalizare comandă." },
      { property: "og:title", content: "FW65 Bocanci Steelite™ Taskforce S3 HRO — SafetyOne" },
      { property: "og:description", content: "Prototip mobil SafetyOne: pagină de produs, coș și finalizare comandă." },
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
      {screen === "checkout" ? <CheckoutHeader /> : <Header />}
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

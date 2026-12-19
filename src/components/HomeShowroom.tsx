import { CalendarDays, ShoppingBasket, Wallet } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChronosCalendars } from "@/components/experiences/ChronosCalendars";
import { GroceryPackPreview } from "@/components/experiences/GroceryPackPreview";
import { FloatPlanner } from "@/components/float/FloatPlanner";

export function HomeShowroom() {
  return (
    <section
      id="featured-product"
      aria-labelledby="featured-product-heading"
      className="px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="skyco-container">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-deep">
            Try the products
          </p>
          <h2
            id="featured-product-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            See how they work. Right here.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            These are the real product interfaces, not screenshots or mock-ups. Choose a tool and
            try the same working experience available on its own page.
          </p>
        </div>

        <div className="mt-8 rounded-[1.75rem] border border-border bg-card p-3 shadow-sm sm:p-6">
          <Tabs defaultValue="chronos" className="w-full">
            <TabsList
              aria-label="Choose a product demonstration"
              className="grid h-auto w-full grid-cols-3 rounded-xl p-1 sm:max-w-xl"
            >
              <TabsTrigger
                value="chronos"
                className="min-h-12 whitespace-normal px-2 text-xs sm:text-sm"
              >
                <CalendarDays className="mr-2 h-4 w-4 shrink-0" aria-hidden="true" />
                Chronos
              </TabsTrigger>
              <TabsTrigger
                value="grocery"
                className="min-h-12 whitespace-normal px-2 text-xs sm:text-sm"
              >
                <ShoppingBasket className="mr-2 h-4 w-4 shrink-0" aria-hidden="true" />
                Grocery Packs
              </TabsTrigger>
              <TabsTrigger
                value="float"
                className="min-h-12 whitespace-normal px-2 text-xs sm:text-sm"
              >
                <Wallet className="mr-2 h-4 w-4 shrink-0" aria-hidden="true" />
                Float
              </TabsTrigger>
            </TabsList>

            <TabsContent value="chronos" className="mt-6 min-w-0">
              <div className="mb-5 border-b border-border pb-4">
                <h3 className="text-lg font-bold text-foreground">Chronos</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Pick a date and compare its reading across seven calendar systems.
                </p>
              </div>
              <ChronosCalendars syncUrl={false} />
            </TabsContent>

            <TabsContent value="grocery" className="mt-6 min-w-0">
              <div className="mb-5 border-b border-border pb-4">
                <h3 className="text-lg font-bold text-foreground">Grocery Packs</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Choose a sample pack, set the household size and tick items off as you shop.
                </p>
              </div>
              <GroceryPackPreview />
            </TabsContent>

            <TabsContent value="float" className="mt-6 min-w-0">
              <div className="mb-5 border-b border-border pb-4">
                <h3 className="text-lg font-bold text-foreground">Float</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  Edit the sample pay, bills and instalments to calculate what remains to spend.
                  Sample figures are not your personal finances.
                </p>
              </div>
              <FloatPlanner />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}

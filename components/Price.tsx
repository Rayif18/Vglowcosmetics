import { formatINR } from "@/lib/format";

/**
 * Selling price in gold, with the higher price crossed out when `mrp` is set.
 * Use the MRP printed on your pack as `mrp`, and your real selling price as `price`.
 */
export default function Price({ price, mrp, large = false }: { price: number; mrp?: number; large?: boolean }) {
  const was = mrp && mrp > price ? mrp : null;
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className={`font-semibold text-gold ${large ? "text-3xl" : "text-lg"}`}>{formatINR(price)}</span>
      {was && (
        <>
          <s className={`text-muted ${large ? "text-base" : "text-sm"}`}>
            <span className="sr-only">Original price </span>
            {formatINR(was)}
          </s>
          {large && <span className="text-sm font-medium text-gold">You save {formatINR(was - price)}</span>}
        </>
      )}
    </div>
  );
}
import { ClearSweep } from "@/components/site/clear-sweep"

/** Se vuelve a montar en cada navegación: dispara el barrido `clear`. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ClearSweep />
    </>
  )
}

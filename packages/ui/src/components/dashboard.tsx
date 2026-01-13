
import { Button } from "../../../../apps/web-wallet/src/components/ui/button"
import { Card } from "../../../../apps/web-wallet/src/components/ui/card"
import { Wallet, ArrowUpRight, Eye, Plus } from "lucide-react"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

export function Dashboard() {
  const [open, setOpen] = useState(false);
  const [showChooser, setShowChooser] = useState(false);
  const navigate = useNavigate();
  
  function handleOnClick() {


  }
  return (
    <div className="max-w-md mx-auto px-4 pt-6 space-y-5">

      <Card className="p-5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-2xl shadow-xl">
        <h2 className="text-lg font-semibold">Buy Crypto with Cash</h2>
        <p className="text-sm opacity-90 mt-1">Instantly purchase crypto into your wallet</p>
        <Button className="mt-3 bg-white text-black hover:bg-white/90 w-full">
          Buy Now
        </Button>
      </Card>
      
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4 text-center rounded-xl hover:shadow-lg transition">
          <ArrowUpRight className="mx-auto mb-2" />
          <p className="font-medium">Send</p>
        </Card>

        <Card
  className="p-4 text-center rounded-xl hover:shadow-lg transition cursor-pointer"
  onClick={() => setShowChooser(true)}
>

    
  <Plus className="mx-auto mb-2" />
  <p className="font-medium">Create Wallet</p>
</Card>


      {showChooser && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-background p-5 rounded-2xl w-72 space-y-3">
      <h3 className="font-semibold text-center">Choose Wallet</h3>

      <button
        onClick={() => navigate("/create/solana")}
        className="w-full p-3 rounded-xl bg-muted hover:bg-muted/70"
      >
        Solana Wallet
      </button>

      <button
        onClick={() => navigate("/create/ethereum")}
        className="w-full p-3 rounded-xl bg-muted hover:bg-muted/70"
      >
        Ethereum Wallet
      </button>

      <button
        onClick={() => setShowChooser(false)}
        className="w-full text-sm text-muted-foreground"
      >
        Cancel
      </button>
    </div>
  </div>
)}


      </div>

      {/* Portfolio */}
      <Card className="p-4 rounded-xl">
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex justify-between items-center"
        >
          <div className="flex items-center gap-2">
            <Wallet />
            <span className="font-semibold">Portfolio</span>
          </div>
          <Eye className={`transition ${open ? "rotate-180" : ""}`} />
        </button>

        {open && (
          <div className="mt-4 space-y-3">
            <button className="w-full flex justify-between items-center p-3 rounded-lg bg-muted hover:bg-muted/70">
              <span>Solana</span>
              <span className="text-muted-foreground">SOL</span>
            </button>

            <button className="w-full flex justify-between items-center p-3 rounded-lg bg-muted hover:bg-muted/70">
              <span>Ethereum</span>
              <span className="text-muted-foreground">ETH</span>
            </button>
          </div>
        )}
      </Card>
    </div>

    
  )
}

import { Loader2 } from "lucide-react"

export default function Loader({ className, size = 24, ...props }) {
  return (
    <div className="flex items-center justify-center p-4">
      <Loader2 
        className={`animate-spin text-cyan-400 ${className || ""}`} 
        size={size} 
        {...props} 
      />
    </div>
  )
}

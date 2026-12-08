import { ScrollFx } from '@/components/motion/scroll-fx'

/** Remounts on every navigation: page fade plus the scroll animations for that page. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-page">
      <ScrollFx>{children}</ScrollFx>
    </div>
  )
}

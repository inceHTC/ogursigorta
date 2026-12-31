/** Yasal sayfalar arasında sakin bir geçiş (CSS, JS gerektirmez) */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-page-in">{children}</div>
}

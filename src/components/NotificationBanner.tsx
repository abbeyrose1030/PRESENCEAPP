import { useBanner } from '../edit/BannerContext.tsx'
import { useContent } from '../content/ContentContext.tsx'

export function NotificationBanner() {
  const { banner, dismiss } = useBanner()
  const { content } = useContent()
  if (!banner) return null

  return (
    <button type="button" className="banner" key={banner.id} onClick={dismiss}>
      <img className="banner-icon" src="/icons/icon-192.png" alt="" />
      <span className="banner-copy">
        <span className="banner-top">
          <span className="banner-title">{content.meta.appName}</span>
          <span className="banner-time">{content.editor.now}</span>
        </span>
        <span className="banner-text">{banner.text}</span>
      </span>
    </button>
  )
}

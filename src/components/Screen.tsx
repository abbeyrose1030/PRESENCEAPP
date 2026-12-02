import type { ReactNode } from 'react'
import { Editable } from '../edit/Editable.tsx'
import { cx } from '../lib/cx.ts'

type ScreenProps = {
  children: ReactNode
  tone?: 'paper' | 'ink'
  tabs?: boolean
  className?: string
}

export function Screen({ children, tone = 'paper', tabs = false, className }: ScreenProps) {
  return <section className={cx('screen', tone === 'ink' && 'screen-ink', tabs && 'has-tabs', className)}>{children}</section>
}

export function Back({ onClick, light = false }: { onClick: () => void; light?: boolean }) {
  return <Editable path="chrome.back" as="button" className={cx('back', light && 'back-light')} onClick={onClick} />
}

export function Action({ path, onClick, className }: { path: string; onClick?: () => void; className?: string }) {
  return <Editable path={path} as="button" className={cx('metal action', className)} onClick={onClick} />
}

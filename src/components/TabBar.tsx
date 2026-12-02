import { Editable } from '../edit/Editable.tsx'
import { useNav } from '../nav/NavContext.tsx'
import { cx } from '../lib/cx.ts'

const tabs = ['today', 'absence', 'circle', 'you'] as const

export function TabBar() {
  const { screen, setScreen } = useNav()

  return (
    <nav className="tabbar">
      {tabs.map((id) => (
        <Editable
          key={id}
          path={`tabs.${id}`}
          as="button"
          className={cx('tab', screen === id && 'is-current')}
          onClick={() => setScreen(id)}
        />
      ))}
    </nav>
  )
}

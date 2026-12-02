import { useContent } from '../content/ContentContext.tsx'
import { Editable } from '../edit/Editable.tsx'
import { useNav } from '../nav/NavContext.tsx'
import { Action, Screen } from '../components/Screen.tsx'
import { Wordmark } from '../shell/Wordmark.tsx'

export function Permissions() {
  const { content, setPath } = useContent()
  const { setScreen } = useNav()
  const items = content.permissions.items
  const allAllowed = items.every((item) => item.allowed)

  const allowAll = () => {
    setPath(
      'permissions.items',
      items.map((item) => ({ ...item, allowed: true })),
    )
    setScreen('baseline')
  }

  const allowOne = (index: number) => {
    setPath(`permissions.items.${index}.allowed`, !items[index]?.allowed)
  }

  return (
    <Screen>
      <Wordmark size="quiet" />
      <div className="stack">
        {items.map((item, index) => (
          <button key={item.id} type="button" className="permit press" onClick={() => allowOne(index)}>
            <span className="permit-copy">
              <Editable path={`permissions.items.${index}.title`} as="span" className="permit-title" />
              <Editable path={`permissions.items.${index}.body`} as="span" className="permit-body" multiline />
            </span>
            <Editable
              path={item.allowed ? 'permissions.allowed' : 'permissions.allow'}
              as="span"
              className="permit-state"
            />
          </button>
        ))}
      </div>
      <Editable path="permissions.footer" as="p" className="fine" />
      <Action path="permissions.allowAll" onClick={allowAll} />
      <Editable path="permissions.customize" as="p" className="tiny" />
      {allAllowed ? <Action path="chrome.continue" onClick={() => setScreen('baseline')} /> : null}
    </Screen>
  )
}

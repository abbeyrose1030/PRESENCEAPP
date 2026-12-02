import { useState } from 'react'
import { useContent } from '../content/ContentContext.tsx'
import { Editable } from '../edit/Editable.tsx'
import { useNav } from '../nav/NavContext.tsx'
import { Back, Screen } from '../components/Screen.tsx'

export function Settings() {
  const { content, setPath } = useContent()
  const { setScreen } = useNav()
  const [confirm, setConfirm] = useState(false)
  const settings = content.settings

  return (
    <Screen>
      <Back onClick={() => setScreen('you')} />
      <Editable path="settings.title" as="h1" className="display display-left" />
      <label className="setting">
        <Editable path="settings.notifications" as="span" />
        <input
          type="checkbox"
          checked={settings.notificationsOn}
          onChange={(event) => setPath('settings.notificationsOn', event.target.checked)}
        />
      </label>
      <div className="setting column">
        <Editable path="settings.frequencyLabel" as="span" className="label" />
        <div className="segment">
          {settings.frequencies.map((frequency, index) => (
            <button
              key={frequency}
              type="button"
              className={settings.frequency === frequency ? 'segment-item is-current' : 'segment-item'}
              onClick={() => setPath('settings.frequency', frequency)}
            >
              <Editable path={`settings.frequencies.${index}`} as="span" />
            </button>
          ))}
        </div>
      </div>
      <div className="setting">
        <Editable path="settings.goalLabel" as="span" />
        <span className="stepper">
          <button type="button" className="press" onClick={() => setPath('settings.goal', Math.max(0, settings.goal - 5))}>
            −
          </button>
          <span className="stat">{settings.goal}</span>
          <button type="button" className="press" onClick={() => setPath('settings.goal', Math.min(100, settings.goal + 5))}>
            +
          </button>
        </span>
      </div>
      <label className="setting">
        <Editable path="settings.visibilityLabel" as="span" />
        <input
          type="checkbox"
          checked={settings.visibilityOn}
          onChange={(event) => setPath('settings.visibilityOn', event.target.checked)}
        />
      </label>
      {settings.locked.map((row, index) => (
        <div className="setting locked" key={row.id}>
          <span>
            <Editable path={`settings.locked.${index}.label`} as="span" />
            <Editable path={`settings.locked.${index}.value`} as="span" className="fine" />
          </span>
        </div>
      ))}
      <Editable path="settings.standIn" as="p" className="lede" multiline />
      <button type="button" className="text-danger" onClick={() => setConfirm(true)}>
        <Editable path="settings.delete" as="span" />
      </button>
      {confirm ? (
        <div className="confirm">
          <Editable path="settings.deleteConfirm" as="p" className="lede" />
          <button type="button" className="metal action" onClick={() => setConfirm(false)}>
            <Editable path="settings.cancel" as="span" />
          </button>
        </div>
      ) : null}
    </Screen>
  )
}

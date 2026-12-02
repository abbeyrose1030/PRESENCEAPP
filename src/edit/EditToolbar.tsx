import { useEffect, useRef, useState } from 'react'
import { useContent } from '../content/ContentContext.tsx'
import { acceptImport } from '../content/storage.ts'
import type { CircleMember } from '../content/types.ts'
import { useNav } from '../nav/NavContext.tsx'
import { useBanner } from './BannerContext.tsx'
import { asClock } from './clock.ts'
import { CopyTree } from './CopyTree.tsx'
import { useEditMode } from './EditModeContext.tsx'
import { SliderField } from './fields.tsx'
import { quietInput } from './inputProps.ts'

export function EditToolbar() {
  const { content, setPath, replace, reset } = useContent()
  const { editing, target, toggle } = useEditMode()
  const { screen, setScreen } = useNav()
  const { showBanner } = useBanner()
  const editor = content.editor
  const fileRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(true)
  const [custom, setCustom] = useState('')
  const [picked, setPicked] = useState(content.notifications.items[0]?.id ?? '')
  const [importError, setImportError] = useState('')
  const [armed, setArmed] = useState(false)

  useEffect(() => {
    if (!armed) return
    const id = window.setTimeout(() => setArmed(false), 4000)
    return () => window.clearTimeout(id)
  }, [armed])

  if (!editing) return null

  const active = content.screens.some((item) => item.id === screen)
    ? screen
    : (content.screens[0]?.id ?? 'splash')
  const chosen = content.notifications.items.find((item) => item.id === picked)?.text ?? ''
  const bannerText = custom.trim() || chosen

  const patchFriend = (index: number, patch: Partial<CircleMember>) => {
    setPath(
      'circle.members',
      content.circle.members.map((member, memberIndex) =>
        memberIndex === index ? { ...member, ...patch } : member,
      ),
    )
  }

  const moveFriend = (index: number, direction: -1 | 1) => {
    const next = content.circle.members.slice()
    const targetIndex = index + direction
    const current = next[index]
    const swap = next[targetIndex]
    if (!current || !swap) return
    next[index] = swap
    next[targetIndex] = current
    setPath('circle.members', next)
  }

  const onExport = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = editor.exportFile || 'presence-content.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  const onImport = async (file: File) => {
    try {
      const parsed: unknown = JSON.parse(await file.text())
      const next = acceptImport(parsed)
      if (!next) {
        setImportError(editor.importError)
        return
      }
      replace(next)
      setImportError('')
    } catch {
      setImportError(editor.importError)
    }
  }

  return (
    <>
      <div className="edit-panel" role="dialog" aria-label={editor.title} hidden={!open || target != null}>
        <div className="edit-head">
          <span className="label">{editor.title}</span>
          <div className="edit-head-actions">
            <button type="button" onClick={() => setOpen(false)}>
              {editor.hide}
            </button>
            <button type="button" onClick={toggle}>
              {editor.exit}
            </button>
          </div>
        </div>

        <section className="edit-section">
          <label className="check-row">
            <span>{editor.onboarding}</span>
            <input
              type="checkbox"
              checked={content.session.onboardingComplete}
              onChange={(event) => setPath('session.onboardingComplete', event.target.checked)}
            />
          </label>
        </section>

        <section className="edit-section">
          <SliderField
            label={editor.score}
            value={content.live.score}
            min={0}
            max={100}
            step={1}
            onChange={(value) => setPath('live.score', value)}
          />
        </section>

        <section className="edit-section">
          <h2 className="label">{editor.signals}</h2>
          {content.signals.map((signal) => (
            <SliderField
              key={signal.id}
              label={signal.label}
              value={content.live.signals[signal.id]}
              min={0}
              max={100}
              step={1}
              onChange={(value) => setPath(`live.signals.${signal.id}`, value)}
            />
          ))}
        </section>

        <section className="edit-section">
          <label className="leaf">
            <span className="leaf-label">{editor.tier}</span>
            <select
              value={content.live.tierOverride}
              onChange={(event) => setPath('live.tierOverride', event.target.value)}
            >
              <option value="">{editor.tierAuto}</option>
              {content.tiers.map((tier) => (
                <option key={tier.id} value={tier.id}>
                  {tier.name}
                </option>
              ))}
            </select>
          </label>
          <SliderField
            label={editor.streak}
            value={content.live.streak}
            min={0}
            max={365}
            step={1}
            onChange={(value) => setPath('live.streak', value)}
          />
          <SliderField
            label={editor.rank}
            value={content.live.globalRank}
            min={0}
            max={100}
            step={1}
            onChange={(value) => setPath('live.globalRank', value)}
          />
          <SliderField
            label={editor.fidelity}
            value={content.live.modelFidelity}
            min={0}
            max={100}
            step={0.1}
            onChange={(value) => setPath('live.modelFidelity', value)}
          />
          <SliderField
            label={editor.absenceLength}
            value={content.live.absenceSeconds}
            min={15}
            max={3600}
            step={15}
            suffix={editor.seconds}
            display={asClock(content.live.absenceSeconds)}
            onChange={(value) => setPath('live.absenceSeconds', value)}
          />
        </section>

        <section className="edit-section">
          <h2 className="label">{editor.circle}</h2>
          {content.circle.members.map((member, index) => (
            <div className="member" key={member.id}>
              <label className="leaf">
                <span className="leaf-label">{editor.name}</span>
                <input
                  type="text"
                  value={member.name}
                  {...quietInput}
                  onChange={(event) => patchFriend(index, { name: event.target.value })}
                />
              </label>
              <SliderField
                label={editor.score}
                value={member.score}
                min={0}
                max={100}
                step={1}
                onChange={(value) => patchFriend(index, { score: value })}
              />
              <label className="leaf">
                <span className="leaf-label">{editor.status}</span>
                <input
                  type="text"
                  value={member.status}
                  {...quietInput}
                  onChange={(event) => patchFriend(index, { status: event.target.value })}
                />
              </label>
              <div className="member-actions">
                <button type="button" disabled={index === 0} onClick={() => moveFriend(index, -1)}>
                  {editor.up}
                </button>
                <button
                  type="button"
                  disabled={index === content.circle.members.length - 1}
                  onClick={() => moveFriend(index, 1)}
                >
                  {editor.down}
                </button>
                {member.locked ? null : (
                  <button
                    type="button"
                    onClick={() =>
                      setPath(
                        'circle.members',
                        content.circle.members.filter((_, memberIndex) => memberIndex !== index),
                      )
                    }
                  >
                    {editor.remove}
                  </button>
                )}
              </div>
            </div>
          ))}
          <button
            type="button"
            className="metal add-friend"
            onClick={() =>
              setPath('circle.members', [
                ...content.circle.members,
                {
                  id: crypto.randomUUID(),
                  name: editor.newFriend,
                  score: 50,
                  status: editor.newStatus,
                  locked: false,
                },
              ])
            }
          >
            {editor.add}
          </button>
        </section>

        <section className="edit-section">
          <h2 className="label">{editor.notification}</h2>
          <select value={picked} onChange={(event) => setPicked(event.target.value)}>
            {content.notifications.items.map((item) => (
              <option key={item.id} value={item.id}>
                {item.text}
              </option>
            ))}
          </select>
          <label className="leaf">
            <span className="leaf-label">{editor.custom}</span>
            <textarea
              rows={3}
              value={custom}
              placeholder={editor.customPlaceholder}
              {...quietInput}
              onChange={(event) => setCustom(event.target.value)}
            />
          </label>
          <p className="hint">{editor.triggerHint}</p>
          <button
            type="button"
            className="metal trigger"
            disabled={!bannerText}
            onClick={() => showBanner(bannerText, editor.bannerMs)}
          >
            {editor.trigger}
          </button>
        </section>

        <section className="edit-section">
          <h2 className="label">{editor.jump}</h2>
          <div className="jump-grid">
            {content.screens.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.id === active ? 'is-current press' : 'press'}
                onClick={() => setScreen(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </section>

        <section className="edit-section">
          <div className="edit-actions">
            <button type="button" className="press" onClick={onExport}>
              {editor.export}
            </button>
            <button type="button" className="press" onClick={() => fileRef.current?.click()}>
              {editor.import}
            </button>
            <button
              type="button"
              className="press"
              onClick={() => {
                if (!armed) {
                  setArmed(true)
                  return
                }
                reset()
                setArmed(false)
              }}
            >
              {armed ? editor.resetConfirm : editor.reset}
            </button>
          </div>
          <input
            ref={fileRef}
            className="file-input"
            type="file"
            accept="application/json,.json"
            onChange={(event) => {
              const file = event.target.files?.[0]
              event.target.value = ''
              if (file) void onImport(file)
            }}
          />
          {importError ? <p className="edit-error">{importError}</p> : null}
        </section>

        <section className="edit-section">
          <h2 className="label">{editor.copy}</h2>
          <CopyTree />
        </section>
      </div>

      {!open && target == null ? (
        <button type="button" className="edit-pill metal" onClick={() => setOpen(true)}>
          {editor.title}
        </button>
      ) : null}
    </>
  )
}

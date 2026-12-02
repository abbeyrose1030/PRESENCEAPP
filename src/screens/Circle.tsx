import { useState } from 'react'
import { useContent } from '../content/ContentContext.tsx'
import { Editable } from '../edit/Editable.tsx'
import { Action, Screen } from '../components/Screen.tsx'
import { Wordmark } from '../shell/Wordmark.tsx'

export function Circle() {
  const { content } = useContent()
  const [sent, setSent] = useState<string | null>(null)
  const members = [...content.circle.members].sort((a, b) => b.score - a.score)

  return (
    <Screen tabs>
      <Wordmark size="quiet" />
      <Editable path="circle.header" as="h1" className="display display-left" />
      <div className="friends">
        {members.map((member) => {
          const index = content.circle.members.findIndex((item) => item.id === member.id)
          return (
            <article className="friend" key={member.id}>
              <div>
                <Editable path={`circle.members.${index}.name`} as="p" className="friend-name" />
                <Editable path={`circle.members.${index}.status`} as="p" className="fine" />
              </div>
              <Editable path={`circle.members.${index}.score`} as="p" className="friend-score" />
              {sent === member.id ? (
                <Editable path="circle.sent" as="p" className="fine friend-sent" />
              ) : (
                <Action path="circle.nudge" className="friend-nudge" onClick={() => setSent(member.id)} />
              )}
            </article>
          )
        })}
      </div>
    </Screen>
  )
}

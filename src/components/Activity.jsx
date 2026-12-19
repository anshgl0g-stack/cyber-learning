// Copyright (c) 2026 [Copyright Holder Name]. All Rights Reserved.
import { useState } from 'react'

function normalize(value) {
  return String(value ?? '').trim().toLocaleLowerCase('ar')
}

export default function Activity({ activity, activityId, savedResult, onResult }) {
  const [selection, setSelection] = useState(null)
  const [text, setText] = useState('')
  const [mapping, setMapping] = useState({})
  const [hintVisible, setHintVisible] = useState(false)
  const [result, setResult] = useState(savedResult || null)

  const submit = () => {
    let correct = false
    if (activity.kind === 'choice' || activity.kind === 'investigation') {
      correct = selection === activity.answer
    } else if (activity.kind === 'true-false') {
      correct = selection === activity.answer
    } else if (activity.kind === 'fill') {
      const expected = Array.isArray(activity.answer) ? activity.answer : [activity.answer]
      correct = expected.some((answer) => normalize(answer) === normalize(text))
    } else if (activity.kind === 'ordering') {
      correct = JSON.stringify(selection || []) === JSON.stringify(activity.answer)
    } else if (activity.kind === 'matching' || activity.kind === 'categorize') {
      const expected = activity.kind === 'matching'
        ? Object.fromEntries(activity.pairs.map(({ left, right }) => [left, right]))
        : Object.fromEntries(activity.items.map(({ text: label, category }) => [label, category]))
      correct = Object.keys(expected).every((key) => mapping[key] === expected[key])
    }

    const nextResult = { correct, attempts: (savedResult?.attempts || result?.attempts || 0) + 1 }
    setResult(nextResult)
    onResult(activityId, nextResult)
  }

  const hasAnswer = activity.kind === 'fill'
    ? text.trim().length > 0
    : activity.kind === 'ordering'
      ? selection?.length === activity.items.length
      : activity.kind === 'matching' || activity.kind === 'categorize'
        ? Object.keys(mapping).length === (activity.pairs || activity.items).length
        : selection !== null

  const chooseOrderItem = (itemId) => {
    setSelection((current) => [...(current || []), itemId])
    setResult(null)
  }

  const retry = () => {
    setSelection(null)
    setText('')
    setMapping({})
    setHintVisible(false)
    setResult(null)
  }

  return (
    <section className="activity-card">
      <div className="activity-heading">
        <span className="activity-mark">تفاعل</span>
        <span className="activity-attempts">المحاولات: {result?.attempts || 0}</span>
      </div>
      <h3>{activity.prompt}</h3>

      {(activity.kind === 'choice' || activity.kind === 'investigation' || activity.kind === 'true-false') && (
        <div className="activity-options">
          {(activity.kind === 'true-false' ? ['صحيح', 'خطأ'] : activity.options).map((option, index) => {
            const value = activity.kind === 'true-false' ? option === 'صحيح' : index
            return (
              <button
                type="button"
                key={option}
                className={selection === value ? 'selected' : ''}
                onClick={() => { setSelection(value); setResult(null) }}
              >
                <span>{selection === value ? '●' : '○'}</span>{option}
              </button>
            )
          })}
        </div>
      )}

      {activity.kind === 'fill' && (
        <label className="activity-input">
          <span>اكتب إجابتك</span>
          <input value={text} onChange={(event) => { setText(event.target.value); setResult(null) }} />
        </label>
      )}

      {activity.kind === 'ordering' && (
        <div className="activity-options">
          <p>اختر العناصر بالترتيب. اضغط «إعادة الترتيب» لتبدأ من جديد.</p>
          {activity.items.map((item) => {
            const rank = (selection || []).indexOf(item.id)
            return (
              <button type="button" key={item.id} disabled={rank !== -1} onClick={() => chooseOrderItem(item.id)}>
                <span>{rank === -1 ? '＋' : rank + 1}</span>{item.text}
              </button>
            )
          })}
          {!!selection?.length && <p className="activity-sequence">ترتيبك: {selection.map((id) => activity.items.find((item) => item.id === id)?.text).join(' ← ')}</p>}
        </div>
      )}

      {(activity.kind === 'matching' || activity.kind === 'categorize') && (
        <div className="activity-mapping">
          {(activity.pairs || activity.items).map((item) => {
            const prompt = activity.kind === 'matching' ? item.left : item.text
            return (
              <label key={prompt}>
                <span>{prompt}</span>
                <select
                  value={mapping[prompt] || ''}
                  onChange={(event) => { setMapping((current) => ({ ...current, [prompt]: event.target.value })); setResult(null) }}
                >
                  <option value="" disabled>اختر...</option>
                  {(activity.choices || activity.categories).map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </label>
            )
          })}
        </div>
      )}

      {hintVisible && activity.hint && <p className="activity-hint">تلميح: {activity.hint}</p>}
      {result && (
        <p className={`activity-feedback ${result.correct ? 'correct' : 'incorrect'}`} role="status">
          {result.correct ? 'إجابة صحيحة. ' : 'ليست الإجابة الصحيحة بعد. '}
          {activity.feedback}
        </p>
      )}
      <div className="activity-actions">
        {activity.hint && <button type="button" className="activity-link" onClick={() => setHintVisible((visible) => !visible)}>تلميح</button>}
        {result && <button type="button" className="activity-link" onClick={retry}>إعادة المحاولة</button>}
        <button type="button" className="primary-button" disabled={!hasAnswer} onClick={submit}>تحقق من الإجابة</button>
      </div>
    </section>
  )
}

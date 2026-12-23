import { useState } from 'react';

const REQUESTS = [
  { id: 'swap', who: 'Nadia', what: 'Swap Friday evening with Salma', why: 'Salma has already agreed' },
  { id: 'leave', who: 'Karim', what: '2 days off, Monday and Tuesday', why: '11 days left this year' },
  { id: 'advance', who: 'Omar', what: 'Salary advance of 800 MAD', why: 'First request this year' },
  { id: 'buy', who: 'Youssef', what: 'Buy a freezer fan, 420 MAD', why: 'For the kitchen freezer repair' },
];

/** Four real request types, answered in one tap each. */
export function ApprovalsDemo() {
  const [answers, setAnswers] = useState<Record<string, 'Approved' | 'Declined'>>({});
  const left = REQUESTS.length - Object.keys(answers).length;
  return (
    <div className="appr">
      <div className="appr__top">
        <h3 aria-live="polite">
          {left ? `${left} ${left === 1 ? 'request' : 'requests'} waiting for you` : 'All answered. Back to service.'}
        </h3>
        {left < REQUESTS.length && (
          <button type="button" onClick={() => setAnswers({})}>
            Start again
          </button>
        )}
      </div>
      <ul>
        {REQUESTS.map((r) => {
          const a = answers[r.id];
          return (
            <li key={r.id} data-answer={a}>
              <div>
                <strong>
                  {r.who}: {r.what}
                </strong>
                <span>{a ? `${a}. ${r.who} gets the answer on WhatsApp.` : r.why}</span>
              </div>
              {!a && (
                <div className="appr__btns">
                  <button type="button" onClick={() => setAnswers((x) => ({ ...x, [r.id]: 'Approved' }))}>
                    Approve
                  </button>
                  <button type="button" onClick={() => setAnswers((x) => ({ ...x, [r.id]: 'Declined' }))}>
                    Decline
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

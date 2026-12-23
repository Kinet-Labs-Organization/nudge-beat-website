import { useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { product } from '../config';
import { Scene } from './Scene';

export const actionNames = ['Subscribe', 'Like', 'Comment'] as const;
export type Action = (typeof actionNames)[number];

const corners = [
  { id: 'tl', label: 'Top left' },
  { id: 'tr', label: 'Top right' },
  { id: 'bl', label: 'Bottom left' },
  { id: 'br', label: 'Bottom right' },
] as const;
type Corner = (typeof corners)[number]['id'];

type Props = { actions: Action[]; onActions: (next: Action[]) => void };

/** A small, working version of the Studio editor. The card can be dragged; it settles in the nearest corner. */
export function PromptEditor({ actions, onActions }: Props) {
  const [text, setText] = useState('Scan to subscribe');
  const [corner, setCorner] = useState<Corner>('br');
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const start = useRef({ x: 0, y: 0 });
  const screen = useRef<HTMLDivElement>(null);

  const toggle = (a: Action) =>
    onActions(actionNames.filter((n) => (n === a ? !actions.includes(n) : actions.includes(n))));

  const down = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY };
    setDrag({ x: 0, y: 0 });
  };
  const move = (e: PointerEvent) => {
    if (drag) setDrag({ x: e.clientX - start.current.x, y: e.clientY - start.current.y });
  };
  const drop = (e: PointerEvent<HTMLDivElement>) => {
    const box = screen.current?.getBoundingClientRect();
    if (drag && box) {
      const card = e.currentTarget.getBoundingClientRect();
      const below = card.top + card.height / 2 > box.top + box.height / 2;
      const right = card.left + card.width / 2 > box.left + box.width / 2;
      setCorner(`${below ? 'b' : 't'}${right ? 'r' : 'l'}` as Corner);
    }
    setDrag(null);
  };

  return (
    <div className="editor">
      <div className="editor-screen" ref={screen}>
        <Scene />
        <div
          className={`overlay ${corner}${drag ? ' dragging' : ''}`}
          style={drag ? { translate: `${drag.x}px ${drag.y}px` } : undefined}
          onPointerDown={down} onPointerMove={move} onPointerUp={drop} onPointerCancel={() => setDrag(null)}
        >
          <QRCodeSVG value={product.demoUrl} size={96} level="M" marginSize={1} fgColor="#0B1220" bgColor="#FFFFFF" title="QR code preview" />
          {text.trim() && <span>{text}</span>}
        </div>
      </div>

      <form className="controls" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="prompt-text">Text on screen</label>
          <input id="prompt-text" type="text" maxLength={60} value={text} onChange={(e) => setText(e.target.value)} />
        </div>
        <fieldset>
          <legend>Corner</legend>
          <div className="choices">
            {corners.map((c) => (
              <label key={c.id}>
                <input type="radio" name="corner" checked={corner === c.id} onChange={() => setCorner(c.id)} />
                <span>{c.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Offered on the phone</legend>
          <div className="choices three">
            {actionNames.map((a) => (
              <label key={a}>
                <input type="checkbox" checked={actions.includes(a)} onChange={() => toggle(a)} />
                <span>{a}</span>
              </label>
            ))}
          </div>
          <p className="hint" role="status">
            {actions.length ? 'The phone further down shows what you pick.' : 'With none picked, the code just opens the video in YouTube.'}
          </p>
        </fieldset>
      </form>
    </div>
  );
}

import { useState } from 'react';
import { CHARACTERS, COLORS, HATS, randomAvatar, type AvatarSpec } from '../../../shared/avatars';
import { useI18n } from '../i18n';
import { play } from '../sound';
import { Avatar, avatarBg } from './ui';

type Tab = 'e' | 'h' | 'c';

interface Props {
  value: AvatarSpec;
  name: string;
  onDone: (a: AvatarSpec) => void;
}

/** playful avatar editor: character, hat and colour, plus a dice button */
export function AvatarPicker({ value, name, onDone }: Props) {
  const { t } = useI18n();
  const [a, setA] = useState(value);
  const [tab, setTab] = useState<Tab>('e');
  const [bump, setBump] = useState(0);
  const [rolling, setRolling] = useState(false);

  const set = (patch: Partial<AvatarSpec>) => {
    setA((cur) => ({ ...cur, ...patch }));
    setBump((b) => b + 1);
    play('pop');
  };

  const roll = () => {
    setRolling(true);
    let n = 0;
    // a short slot-machine shuffle before it settles
    const tick = () => {
      setA(randomAvatar());
      setBump((b) => b + 1);
      play('tick');
      if (++n < 8) setTimeout(tick, 60 + n * 18);
      else {
        setRolling(false);
        play('pop');
      }
    };
    tick();
  };

  const done = () => onDone(a);

  return (
    <div className="modal-backdrop" onClick={done}>
      <div className="modal avatar-modal" onClick={(e) => e.stopPropagation()}>
        <h2>{t('avatar.title')}</h2>
        <div className="av-stage">
          <div key={bump} className={`av-preview ${rolling ? 'rolling' : ''}`}>
            <Avatar id="preview" name={name} avatar={a} size={104} />
          </div>
          <div className="av-name">{name || '…'}</div>
          <button className="btn small dice" onClick={roll} disabled={rolling}>
            🎲 {t('avatar.random')}
          </button>
        </div>

        <div className="av-tabs" role="tablist">
          {(
            [
              ['e', t('avatar.character'), CHARACTERS[a.e]],
              ['h', t('avatar.hat'), HATS[a.h] || '🚫'],
              ['c', t('avatar.color'), '🎨'],
            ] as [Tab, string, string][]
          ).map(([id, label, icon]) => (
            <button key={id} role="tab" aria-selected={tab === id} className={`av-tab ${tab === id ? 'on' : ''}`} onClick={() => setTab(id)}>
              <span>{icon}</span> {label}
            </button>
          ))}
        </div>

        <div className={`av-grid ${tab}`}>
          {tab === 'e' &&
            CHARACTERS.map((ch, i) => (
              <button key={ch} className={`av-opt ${a.e === i ? 'on' : ''}`} onClick={() => set({ e: i })} style={{ ['--d' as string]: `${i * 12}ms` }}>
                {ch}
              </button>
            ))}
          {tab === 'h' &&
            HATS.map((hat, i) => (
              <button key={i} className={`av-opt ${a.h === i ? 'on' : ''}`} onClick={() => set({ h: i })} style={{ ['--d' as string]: `${i * 15}ms` }}>
                {hat || <span className="no-hat">🚫</span>}
              </button>
            ))}
          {tab === 'c' &&
            COLORS.map((_, i) => (
              <button
                key={i}
                className={`av-opt swatch ${a.c === i ? 'on' : ''}`}
                onClick={() => set({ c: i })}
                style={{ background: avatarBg(i), ['--d' as string]: `${i * 15}ms` }}
                aria-label={`${t('avatar.color')} ${i + 1}`}
              />
            ))}
        </div>

        <button className="btn primary big" onClick={done}>
          ✨ {t('avatar.done')}
        </button>
      </div>
    </div>
  );
}

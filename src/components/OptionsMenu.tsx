import { useRef } from 'react';
import type { GameConfig } from '../types/game';
import { DEFAULT_CONFIG } from '../types/game';
import { FONT } from '../constants';

interface SliderRowProps {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format?: (v: number) => string;
}

function SliderRow({ label, hint, value, min, max, step, onChange, format }: SliderRowProps) {
  const display = format ? format(value) : value.toFixed(2);
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div>
          <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: 14, color: '#37474F' }}>{label}</span>
          <span style={{ fontFamily: FONT, fontSize: 11, color: '#90A4AE', marginLeft: 6 }}>{hint}</span>
        </div>
        <span style={{
          fontFamily: 'ui-monospace, monospace',
          fontWeight: 700,
          fontSize: 15,
          color: '#E53935',
          minWidth: 44,
          textAlign: 'right',
          fontVariantNumeric: 'tabular-nums',
        }}>
          {display}
        </span>
      </div>
      <div style={{ position: 'relative', height: 28, display: 'flex', alignItems: 'center' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, height: 6, borderRadius: 3, background: '#E0E0E0', overflow: 'hidden' }}>
          <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg, #FF7043, #E53935)', borderRadius: 3 }} />
        </div>
        <input
          type="range" min={min} max={max} step={step} value={value}
          onChange={e => onChange(parseFloat(e.target.value))}
          style={{ position: 'absolute', left: 0, right: 0, width: '100%', opacity: 0, height: 28, cursor: 'pointer', margin: 0 }}
          aria-label={label}
        />
        <div style={{
          position: 'absolute',
          left: `calc(${pct}% - 10px)`,
          width: 20, height: 20,
          borderRadius: '50%',
          background: 'white',
          border: '3px solid #E53935',
          boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
          pointerEvents: 'none',
        }} />
      </div>
    </div>
  );
}

interface OptionsMenuProps {
  config: GameConfig;
  onChange: (cfg: GameConfig) => void;
  onClose: () => void;
  iconUrl: string | null;
  onIconChange: (url: string | null) => void;
  gameTitle: string;
  onTitleChange: (title: string) => void;
}

export default function OptionsMenu({ config, onChange, onClose, iconUrl, onIconChange, gameTitle, onTitleChange }: OptionsMenuProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const set = (key: keyof GameConfig) => (v: number) => onChange({ ...config, [key]: v });

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => onIconChange((ev.target?.result as string) ?? null);
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(0,0,0,0.45)',
        backdropFilter: 'blur(3px)',
      }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div style={{
        background: 'white',
        borderRadius: 20,
        width: 'min(96vw, 580px)',
        maxHeight: 'min(92vh, 820px)',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 16px 48px rgba(0,0,0,0.24)',
        fontFamily: FONT,
        overflow: 'hidden',
      }}>
        {/* Fixed header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px 16px', borderBottom: '1px solid #F0F0F0' }}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, fontFamily: FONT, color: '#C62828', letterSpacing: 0.5 }}>
            ⚙️ Options
          </h2>
          <button
            onClick={onClose}
            aria-label="Close options"
            style={{ background: '#F5F5F5', border: 'none', borderRadius: '50%', width: 42, height: 42, fontSize: 18, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#607D8B', fontFamily: FONT, touchAction: 'manipulation' }}
          >
            ✕
          </button>
        </div>

        {/* Scrollable content */}
        <div
          className="options-scroll"
          style={{ overflowY: 'auto', flex: 1, padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 20 }}
        >
          {/* Game name */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <h3 style={{ margin: 0, fontSize: 12, fontWeight: 700, fontFamily: FONT, color: '#90A4AE', letterSpacing: 1.5, textTransform: 'uppercase' }}>Game Name</h3>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input
                type="text"
                value={gameTitle}
                onChange={e => onTitleChange(e.target.value)}
                maxLength={32}
                placeholder="Apple Run"
                style={{
                  flex: 1,
                  padding: '9px 14px',
                  fontSize: 15,
                  fontFamily: FONT,
                  fontWeight: 600,
                  color: '#37474F',
                  border: '1.5px solid #CFD8DC',
                  borderRadius: 10,
                  outline: 'none',
                  background: '#FAFAFA',
                  transition: 'border-color 0.15s',
                }}
                onFocus={e => (e.currentTarget.style.borderColor = '#E53935')}
                onBlur={e => (e.currentTarget.style.borderColor = '#CFD8DC')}
              />
              <button
                onClick={() => onTitleChange('Apple Run')}
                disabled={gameTitle === 'Apple Run'}
                style={{
                  padding: '9px 14px', fontSize: 13, fontWeight: 600, fontFamily: FONT,
                  background: 'transparent', color: '#90A4AE',
                  border: '1.5px solid #CFD8DC', borderRadius: 10, cursor: gameTitle === 'Apple Run' ? 'default' : 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                Reset
              </button>
            </div>
          </section>

          {/* Physics sliders */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h3 style={{ margin: 0, fontSize: 12, fontWeight: 700, fontFamily: FONT, color: '#90A4AE', letterSpacing: 1.5, textTransform: 'uppercase' }}>Physics</h3>
            <SliderRow label="Jump Height"   hint="initial launch force"       value={config.jumpForce}    min={4}    max={28}  step={0.1}   onChange={set('jumpForce')}    format={v => v.toFixed(1)} />
            <SliderRow label="Rise Gravity"  hint="deceleration going up"      value={config.gravityUp}    min={0.1}  max={1.5} step={0.01}  onChange={set('gravityUp')}  />
            <SliderRow label="Fall Gravity"  hint="acceleration coming down"   value={config.gravityDown}  min={0.01} max={0.5} step={0.005} onChange={set('gravityDown')} />
          </section>

          {/* Player sliders */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h3 style={{ margin: 0, fontSize: 12, fontWeight: 700, fontFamily: FONT, color: '#90A4AE', letterSpacing: 1.5, textTransform: 'uppercase' }}>Player</h3>
            <SliderRow label="Player Size"       hint="scale multiplier"    value={config.playerScale}        min={0.3} max={3}  step={0.05} onChange={set('playerScale')}        format={v => v.toFixed(2)} />
            <SliderRow label="Ground Distance"   hint="px above ground"     value={config.playerGroundOffset} min={-30} max={80} step={1}    onChange={set('playerGroundOffset')} format={v => `${Math.round(v)}px`} />
          </section>

          {/* Speed sliders */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <h3 style={{ margin: 0, fontSize: 12, fontWeight: 700, fontFamily: FONT, color: '#90A4AE', letterSpacing: 1.5, textTransform: 'uppercase' }}>Speed</h3>
            <SliderRow label="Base Speed"     hint="px/frame at score 0"          value={config.baseSpeed}    min={0.5} max={10} step={0.1}  onChange={set('baseSpeed')}    format={v => v.toFixed(1)} />
            <SliderRow label="Speed Scaling"  hint="extra px/frame per 200 pts"   value={config.speedScaling} min={0}   max={3}  step={0.05} onChange={set('speedScaling')} format={v => v.toFixed(2)} />
          </section>

          {/* Character icon */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h3 style={{ margin: 0, fontSize: 12, fontWeight: 700, fontFamily: FONT, color: '#90A4AE', letterSpacing: 1.5, textTransform: 'uppercase' }}>Character</h3>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                onClick={() => fileInputRef.current?.click()}
                style={{
                  padding: '10px 18px', fontSize: 14, fontWeight: 700, fontFamily: FONT,
                  background: 'linear-gradient(135deg, #42A5F5, #1E88E5)',
                  color: 'white', border: 'none', borderRadius: 50, cursor: 'pointer',
                  boxShadow: '0 3px 10px rgba(30,136,229,0.35)',
                }}
              >
                📁 Choose Image
              </button>
              <button
                onClick={() => onIconChange(null)}
                disabled={!iconUrl}
                style={{
                  padding: '10px 18px', fontSize: 14, fontWeight: 700, fontFamily: FONT,
                  background: iconUrl ? 'linear-gradient(135deg, #E53935, #FF7043)' : '#E0E0E0',
                  color: iconUrl ? 'white' : '#9E9E9E',
                  border: 'none', borderRadius: 50, cursor: iconUrl ? 'pointer' : 'default',
                  boxShadow: iconUrl ? '0 3px 10px rgba(229,57,53,0.3)' : 'none',
                }}
              >
                🍎 Use Apple
              </button>
            </div>
            {iconUrl && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', background: '#F9F9F9', borderRadius: 12, border: '1px solid #E0E0E0' }}>
                <img src={iconUrl} alt="custom icon" style={{ width: 48, height: 48, objectFit: 'contain', borderRadius: 6 }} />
                <span style={{ fontSize: 13, color: '#607D8B', fontFamily: FONT }}>Custom icon active</span>
              </div>
            )}
          </section>
        </div>

        {/* Fixed footer */}
        <div style={{ padding: '14px 24px 20px', borderTop: '1px solid #F0F0F0', display: 'flex', justifyContent: 'center' }}>
          <button
            onClick={() => onChange({ ...DEFAULT_CONFIG })}
            style={{ padding: '8px 24px', fontSize: 13, fontWeight: 600, fontFamily: FONT, background: 'transparent', color: '#78909C', border: '1.5px solid #CFD8DC', borderRadius: 20, cursor: 'pointer' }}
          >
            Reset to defaults
          </button>
        </div>
      </div>

      <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
    </div>
  );
}

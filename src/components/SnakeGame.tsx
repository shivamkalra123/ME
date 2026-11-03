import { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';

type Point = { x: number; y: number };
const initialSnake: Point[] = [{ x: 3, y: 2 }, { x: 3, y: 3 }, { x: 3, y: 4 }, { x: 4, y: 4 }, { x: 5, y: 4 }];
const initialFood: Point[] = [{ x: 1, y: 1 }, { x: 3, y: 1 }, { x: 5, y: 1 }, { x: 7, y: 1 }, { x: 0, y: 3 }, { x: 2, y: 3 }, { x: 4, y: 3 }, { x: 6, y: 3 }, { x: 8, y: 3 }, { x: 1, y: 5 }];
const directions: Record<string, Point> = { ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 }, ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 } };

export function SnakeGame() {
  const reduceMotion = useReducedMotion();
  const [snake, setSnake] = useState(initialSnake);
  const [food, setFood] = useState(initialFood);
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [playing, setPlaying] = useState(false);
  const [over, setOver] = useState(false);
  const [score, setScore] = useState(0);

  const turn = useCallback((key: string) => {
    const next = directions[key];
    if (!next) return;
    setDirection((previous) => next.x === -previous.x && next.y === -previous.y ? previous : next);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key in directions && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        event.preventDefault(); turn(event.key);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [turn]);

  useEffect(() => {
    if (!playing) return;
    const interval = window.setInterval(() => {
      setSnake((current) => {
        const head = { x: current[0].x + direction.x, y: current[0].y + direction.y };
        if (head.x < 0 || head.x > 8 || head.y < 0 || head.y > 13 || current.some((part) => part.x === head.x && part.y === head.y)) {
          setPlaying(false); setOver(true); return current;
        }
        const ate = food.some((item) => item.x === head.x && item.y === head.y);
        const next = [head, ...current.slice(0, ate ? current.length : -1)];
        if (ate) {
          setScore((value) => value + 1);
          setFood((items) => items.filter((item) => item.x !== head.x || item.y !== head.y));
        }
        return next;
      });
    }, reduceMotion ? 260 : 190);
    return () => window.clearInterval(interval);
  }, [direction, food, playing, reduceMotion]);

  function start() {
    setSnake(initialSnake); setFood(initialFood); setDirection({ x: 0, y: -1 }); setScore(0); setOver(false); setPlaying(true);
  }

  return <motion.section className="game-shell" aria-label="Playable Snake game" initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.55, delay: 0.15 }}>
    <span className="bolt bolt-tl"><img src="/figma/bolt-up-left.svg" alt="" width="21" height="21" /></span><span className="bolt bolt-tr"><img src="/figma/bolt-up-right.svg" alt="" width="21" height="21" /></span><span className="bolt bolt-bl"><img src="/figma/bolt-down-left.svg" alt="" width="21" height="21" /></span><span className="bolt bolt-br"><img src="/figma/bolt-down-right.svg" alt="" width="21" height="21" /></span>
    <div className="game-board" aria-label={`Snake game board. Score ${score}. Use arrow keys to play.`}>
      <div className="game-grid" aria-hidden="true" />
      {!playing && !over && <img className="snake-art" src="/figma/snake.svg" alt="" width="66" height="196" />}
      {(playing || over) && <div className="snake-live" aria-hidden="true">{snake.map((part, i) => <i key={`${part.x}-${part.y}-${i}`} className={i === 0 ? 'snake-head' : ''} style={{ '--x': part.x, '--y': part.y } as React.CSSProperties} />)}</div>}
      {playing && food.map((item) => <img key={`${item.x}-${item.y}`} className="game-food" src="/figma/snake-food.svg" alt="" width="21" height="21" style={{ '--x': item.x, '--y': item.y } as React.CSSProperties} />)}
      <button className="game-start" onClick={start}>{over ? 'play-again' : playing ? 'restart-game' : 'start-game'}</button>
      {over && <span className="game-over-label">// game over</span>}
    </div>
    <div className="game-controls">
      <div className="control-help"><p>// use keyboard</p><p>// arrows to play</p></div>
      <div className="direction-pad" aria-label="Game controls">
        <button aria-label="Move up" onClick={() => turn('ArrowUp')}><ChevronUp /></button>
        <div><button aria-label="Move left" onClick={() => turn('ArrowLeft')}><ChevronLeft /></button><button aria-label="Move down" onClick={() => turn('ArrowDown')}><ChevronDown /></button><button aria-label="Move right" onClick={() => turn('ArrowRight')}><ChevronRight /></button></div>
      </div>
      <div className="food-counter"><p>// food left</p><div>{Array.from({ length: 10 }, (_, i) => <img key={i} src={i < food.length ? '/figma/snake-food.svg' : '/figma/snake-food-muted.svg'} alt="" width="21" height="21" />)}</div><span>score: {score.toString().padStart(2, '0')}</span></div>
      <a className="skip-game" href="#about-me">skip <span>↗</span></a>
    </div>
  </motion.section>;
}

'use client';

import { Rocket } from 'lucide-react';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { isVacancy, type TeamMember } from '@/lib/data/team';
import styles from '../gaming.module.css';

/** Milliseconds per character, as the old site typed them. */
const TYPING_SPEED = 20;
/** How long the caret lingers once the line has finished. */
const CARET_HOLD = 1000;

/**
 * A roster card. Hovering types out the member's next quote one character at a
 * time and the caret blinks while it does; the next hover brings the next
 * quote, wrapping round. That hover gag is the point of this page, so it is
 * ported rather than simplified into a static line.
 *
 * The first quote is rendered as plain text, so the card reads correctly
 * server-side, with no JavaScript, and for anyone who never hovers.
 */
export function TeamMemberCard({
  member,
  onApply,
}: {
  member: TeamMember;
  onApply?: (member: TeamMember) => void;
}) {
  const [quote, setQuote] = useState(member.quotes[0] ?? '');
  const [typing, setTyping] = useState(false);
  /* Refs, not state: the next index and the timer must survive a re-render
     without scheduling another one. */
  const nextIndex = useRef(1 % Math.max(member.quotes.length, 1));
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const typingRef = useRef(false);

  const clearTimer = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }, []);

  // A card unmounted mid-sentence must not leave a timer writing to it.
  useEffect(() => clearTimer, [clearTimer]);

  const startTyping = useCallback(() => {
    if (typingRef.current || member.quotes.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const line = member.quotes[nextIndex.current] ?? member.quotes[0] ?? '';
    nextIndex.current = (nextIndex.current + 1) % member.quotes.length;
    typingRef.current = true;
    setTyping(true);
    setQuote('');

    let i = 0;
    const step = () => {
      if (i < line.length) {
        i++;
        setQuote(line.slice(0, i));
        timer.current = setTimeout(step, TYPING_SPEED);
        return;
      }
      timer.current = setTimeout(() => {
        typingRef.current = false;
        setTyping(false);
      }, CARET_HOLD);
    };
    step();
  }, [member.quotes]);

  const vacancy = isVacancy(member);

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: hover is decoration on top of text that is already rendered; there is nothing here for a keyboard or pointer-less user to miss.
    <div className={styles.member} onMouseEnter={startTyping} onFocus={startTyping}>
      {vacancy && <div className={styles.ribbon} aria-hidden="true" />}

      <div className={styles.avatarWrapper}>
        <div className={styles.avatarGlow} aria-hidden="true" />
        <Image
          src={member.avatar}
          alt={member.role}
          width={200}
          height={200}
          className={styles.avatar}
        />
      </div>

      <h3 className={`${styles.memberName} mb-2`}>{member.name}</h3>
      <p className={`${styles.memberRole} mb-3`}>{member.role}</p>
      <p className={styles.memberQuote}>
        <span className={typing ? styles.typing : undefined}>{quote}</span>
      </p>
      <p className={`${styles.memberShow} mt-2 mb-4`}>- {member.show}</p>

      <div className="flex flex-wrap justify-center gap-1.5">
        {member.skills.map((skill) => (
          <span key={skill} className={styles.skillTag}>
            {skill}
          </span>
        ))}
      </div>

      {vacancy && onApply && (
        <div className="mt-8">
          <button type="button" className={styles.applyButton} onClick={() => onApply(member)}>
            <Rocket className="w-4 h-4" />
            Apply Now
          </button>
        </div>
      )}
    </div>
  );
}

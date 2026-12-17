"use client";

import { useEffect, useRef, useState } from "react";

// For text boxes whose value is saved somewhere slower (here, the URL).
// Typing shows up instantly, but onSave only runs once the user pauses.
//
// savedValue: the value currently saved
// onSave:     called with the new text after the pause
//
// Returns the props to spread onto an <input>.
export function useDebouncedInput(savedValue, onSave, delay = 300) {
  // The text being typed. null means "not typing", so show the saved value.
  const [draft, setDraft] = useState(null);
  // Holds the timer's id between renders. A ref, not state, because changing
  // it doesn't need to re-render anything.
  const timerRef = useRef(null);

  // If the input disappears before the pause is over, forget the timer.
  useEffect(() => {
    return () => clearTimeout(timerRef.current);
  }, []);

  function handleChange(event) {
    const text = event.target.value;
    setDraft(text);

    // This is the debounce: every keystroke cancels the previous timer, so
    // only the last one gets to finish.
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      onSave(text);
    }, delay);
  }

  function handleBlur() {
    // Leaving the input before the pause is over: save now, don't lose it.
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
      onSave(draft);
    }
    // Back to showing the saved value. This is why the input empties when
    // something else, like a "Clear" button, changes the URL.
    setDraft(null);
  }

  return {
    value: draft ?? savedValue,
    onChange: handleChange,
    onBlur: handleBlur,
  };
}

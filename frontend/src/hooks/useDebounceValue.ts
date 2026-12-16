/**
 * 
 * reutnred a delayed copy of a value; the value only updates after the
 * input has stopped changing for `delayMS` milliseconds
 * 
 * used for search - user types "Mahomes" character by character.
 * instead of 7 api calls firing per keystroke, debounce the query
 * so one call fires 200ms after they stop typing
 * 
 * generic over T so hooks works for string, numbers, objects
 */

import { useEffect, useState } from 'react';

export function useDebounceValue<T>(value: T, delayMs: number = 200): T {
    const [debounced, setDebounced] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => setDebounced(value), delayMs);
        // cleanup runs before next effect - cancels pending timer if
        // value changes before delay elapses
        return () => clearTimeout(timer);
    }, [value, delayMs]);

    return debounced;
}
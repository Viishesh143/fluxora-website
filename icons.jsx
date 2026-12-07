import React from 'react';
export function ArrowUpRight(){return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M4 16 16 4M6 4h10v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
export function MenuIcon({open=false}){return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d={open?'M5 5l14 14M19 5 5 19':'M3 7h18M3 17h18'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>}
export function FluxMark(){return <svg aria-hidden="true" viewBox="0 0 34 34" fill="none"><path d="M17 2.5 31.5 11v12L17 31.5 2.5 23V11L17 2.5Z" stroke="currentColor" strokeWidth="1.5"/><path d="m9 21 8-13 8 13h-5l-3-5-3 5H9Z" fill="currentColor"/></svg>}

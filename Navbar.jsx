import React,{useState} from 'react';
import {ArrowUpRight,FluxMark,MenuIcon} from './icons.jsx';
import './Navbar.css';
export default function Navbar(){
 const [open,setOpen]=useState(false);
 const links=[['About','#about'],['Capabilities','#capabilities'],['Contact','#contact']];
 return <header className="nav-wrap"><nav className="nav shell" aria-label="Main navigation"><a className="brand" href="#top" aria-label="Fluxora home"><FluxMark/><span>fluxora<span className="brand-dot">.</span></span></a><div className="nav-links">{links.map(([label,href])=><a key={label} href={href}>{label}</a>)}</div><a className="nav-cta" href="mailto:hello@fluxora.studio">Let’s talk <ArrowUpRight/></a><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?'Close menu':'Open menu'} aria-expanded={open}><MenuIcon open={open}/></button></nav>{open&&<div className="mobile-sheet">{links.map(([label,href])=><a key={label} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a href="mailto:hello@fluxora.studio" onClick={()=>setOpen(false)}>Let’s talk ↗</a></div>}</header>
}

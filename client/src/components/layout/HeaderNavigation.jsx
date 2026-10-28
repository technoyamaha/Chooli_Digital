import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './HeaderNavigation.css';

const desktopHover = () => window.matchMedia?.('(min-width: 992px) and (hover: hover)').matches;
const external = (href) => /^https?:\/\//i.test(href);
const isBranchDestination = (item, pathname) => Boolean(item.children?.length &&
  (item.href === pathname || item.children.some((child) => isBranchDestination(child, pathname))));

function MenuItem({ item, level, pathname, closeSignal }) {
  const [open, setOpen] = useState(false);
  const [flip, setFlip] = useState(false);
  const branch = useRef(null);
  const panel = useRef(null);
  const toggle = useRef(null);
  const id = useId();
  const children = item.children || [];
  const active = item.href && pathname === item.href;
  useEffect(() => { setOpen(false); }, [closeSignal]);
  useEffect(() => { setOpen(isBranchDestination(item, pathname)); }, [pathname, item]);
  useEffect(() => {
    if (!open || !panel.current) return;
    if (window.innerWidth >= 992) {
      const parentRect = branch.current.getBoundingClientRect();
      const width = panel.current.getBoundingClientRect().width;
      const left = level === 0 ? parentRect.left : parentRect.right;
      setFlip(left + width > window.innerWidth - 12);
    } else setFlip(false);
  }, [open, level]);
  const close = () => setOpen(false);
  const toggleBranch = () => setOpen((value) => !value);
  return <li ref={branch} className={`${level === 0 ? 'nav-item ' : ''}header-menu-item${active ? ' active' : ''}${flip ? ' header-menu-flip' : ''}`}
    onMouseEnter={() => { if (children.length && desktopHover()) setOpen(true); }}
    onMouseLeave={() => { if (desktopHover() && !branch.current.contains(document.activeElement)) close(); }}
    onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}
    onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        event.preventDefault(); event.stopPropagation(); close(); toggle.current?.focus();
      }
    }}>
    <div className="header-menu-row">
      {item.href ? <>
        {external(item.href)
          ? <a href={item.href} className={children.length ? 'header-menu-label' : level === 0 ? 'nav-link' : undefined} aria-current={active ? 'page' : undefined} onClick={() => { if (children.length) setOpen(true); }}>{item.label}</a>
          : <Link reloadDocument to={item.href} className={children.length ? 'header-menu-label' : level === 0 ? 'nav-link' : undefined} aria-current={active ? 'page' : undefined} onClick={() => { if (children.length) setOpen(true); }}>{item.label}</Link>}
        {children.length > 0 && <button ref={toggle} type="button" className="header-menu-toggle" aria-label={`Toggle ${item.label} submenu`} aria-expanded={open} aria-controls={id} onClick={toggleBranch}>
          <span aria-hidden="true" className="header-menu-chevron"></span>
        </button>}
      </> : children.length ? <button ref={toggle} type="button" className="header-menu-label" aria-expanded={open} aria-controls={id} onClick={toggleBranch}>
          {item.label}<span aria-hidden="true" className="header-menu-chevron"></span>
        </button> : <span className="header-menu-label">{item.label}</span>}
    </div>
    {children.length > 0 && <ul ref={panel} id={id} className="header-menu-panel" hidden={!open}>
      {children.map((child, index) => <MenuItem key={child.id || index} item={child} level={level + 1} pathname={pathname} closeSignal={`${closeSignal}-${open}`} />)}
    </ul>}
  </li>;
}

export default function HeaderNavigation({ items }) {
  const location = useLocation();
  const root = useRef(null);
  const [closeSignal, setCloseSignal] = useState(0);
  useEffect(() => {
    const dismiss = (event) => {
      if (!root.current?.contains(event.target)) setCloseSignal((value) => value + 1);
    };
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, []);
  return <ul ref={root} className="navbar-nav header-menu-list" onClick={(event) => {
    const link = event.target.closest('a');
    if (link && !link.closest('li').querySelector(':scope > .header-menu-panel')) setCloseSignal((value) => value + 1);
  }}>
    {items.map((item, index) => <MenuItem key={item.id || index} item={item} level={0} pathname={location.pathname} closeSignal={closeSignal} />)}
  </ul>;
}

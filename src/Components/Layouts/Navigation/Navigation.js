import React from 'react';
import { NavLink } from 'react-router-dom';
import feed from './img/feed.svg';
import profile from './img/profile.svg';
import find from './img/find.svg';
import friends from './img/friends.svg';
import chats from './img/chats.svg';
import blog from './img/blog.svg';
import wiki from './img/wiki.svg';
import settings from './img/settings.svg';
import './Navigation.css';

function Navigation() {
  const profilePath = `/profile/${localStorage.getItem('userId')}`;
  const items = [
    { label: 'лента', icon: feed },
    { label: 'мой профиль', icon: profile, path: profilePath },
    { label: 'найти друга', icon: find, path: '/friends' },
    { label: 'друзья', icon: friends, path: `${profilePath}/friends` },
    { label: 'чаты', icon: chats, path: '/messages' },
    { label: 'блог', icon: blog },
    { label: 'вики', icon: wiki, path: '/wiki' },
    { label: 'настройки', icon: settings, path: '/settings' },
  ];

  return (
    <nav className="navigation" aria-label="Основное меню">
      {items.map(({ label, icon, path }) => {
        const content = (
          <>
            <span className="navigation__icon" aria-hidden="true" style={{ '--icon': `url("${icon}")` }} />
            {label}
          </>
        );
        return path ? (
          <NavLink key={label} to={path} end={path !== '/wiki'} className="navigation__link">
            {content}
          </NavLink>
        ) : (
          <button key={label} type="button" className="navigation__link" disabled>
            {content}
          </button>
        );
      })}
    </nav>
  );
}

export default Navigation;
import React, { useState } from 'react';
import { getMbtiGroup } from '../services/mbti';
import { getMbtiIcon } from './Profile/mbtiIcons';
import defaultIcon from './Layouts/Navigation/img/profile.svg';
import './Avatar.css';

export default function Avatar({ src, type, className, alt = '', style, ...props }) {
    const [failedUrl, setFailedUrl] = useState(null);
    if (src && src !== failedUrl) {
        return <img {...props} className={className} style={style} src={src} alt={alt}
                    onError={() => setFailedUrl(src)} />;
    }

    const icon = getMbtiIcon(type) || defaultIcon;
    return (
        <span {...props} className={`${className} avatar-placeholder`}
              role="img" aria-label={alt.trim() || undefined}
              data-mbti-group={getMbtiGroup(type)}
              style={{ ...style, '--avatar-icon': `url("${icon}")` }} />
    );
}

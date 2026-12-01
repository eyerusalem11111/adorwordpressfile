import React from 'react';
import { User, Shield, GraduationCap, Users } from 'lucide-react';

interface UserAvatarProps {
  avatarUrl?: string | null;
  name?: string;
  role?: 'tutor' | 'parent' | 'admin' | 'subadmin' | 'guest';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  className?: string;
  showRoleBadge?: boolean;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({
  avatarUrl,
  name = '',
  role = 'tutor',
  size = 'md',
  className = '',
  showRoleBadge = false,
}) => {
  // Compute initials
  const initials = React.useMemo(() => {
    if (!name || !name.trim()) return '';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }, [name]);

  // Size dimensions scaled to match full height of adjacent text details block
  const sizeClasses = {
    sm: 'w-9 h-9 text-xs',
    md: 'w-12 h-12 text-sm',
    lg: 'w-24 h-24 sm:w-28 sm:h-28 text-xl font-bold',
    xl: 'w-28 h-28 sm:w-36 sm:h-36 text-2xl font-black',
    hero: 'w-32 h-32 sm:w-40 sm:h-40 text-3xl font-black',
  }[size];

  // Role gradient backgrounds for empty avatars
  const bgGradient = {
    tutor: 'bg-[#004AAD] text-white border-white',
    parent: 'bg-[#004AAD] text-white border-white',
    admin: 'bg-[#004AAD] text-white border-white',
    subadmin: 'bg-[#004AAD] text-white border-white',
    guest: 'bg-[#004AAD] text-white border-white',
  }[role] || 'bg-[#004AAD] text-white';

  const [imgError, setImgError] = React.useState(false);

  React.useEffect(() => {
    setImgError(false);
  }, [avatarUrl]);

  const hasRealPhoto = Boolean(
    !imgError &&
    avatarUrl && 
    typeof avatarUrl === 'string' && 
    avatarUrl.trim() !== '' && 
    !avatarUrl.includes('unsplash.com') // Ensure no fake/stock photos bypass
  );

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      {hasRealPhoto ? (
        <div className={`${sizeClasses} rounded-2xl overflow-hidden border-2 shadow-md border-[#004AAD] dark:border-white bg-white flex items-center justify-center p-1`}>
          <img
            src={avatarUrl!}
            alt={name ? `Profile photo of ${name}` : 'Verified User Avatar'}
            data-prompt="Authentic portrait of verified Black educator, parent, or student with natural hair and warm lighting"
            className="w-full h-full object-contain rounded-xl"
            onError={() => setImgError(true)}
          />
        </div>
      ) : (
        <div
          className={`${sizeClasses} rounded-2xl flex items-center justify-center font-extrabold shadow-md border-2 ${bgGradient} select-none`}
          title={name || 'No profile picture uploaded'}
        >
          {initials ? (
            <span>{initials}</span>
          ) : role === 'admin' || role === 'subadmin' ? (
            <Shield className="w-1/2 h-1/2 opacity-90" />
          ) : role === 'tutor' ? (
            <GraduationCap className="w-1/2 h-1/2 opacity-90" />
          ) : role === 'parent' ? (
            <Users className="w-1/2 h-1/2 opacity-90" />
          ) : (
            <User className="w-1/2 h-1/2 opacity-90" />
          )}
        </div>
      )}

      {showRoleBadge && (
        <div className="absolute -bottom-1.5 -right-1.5 p-0.5 rounded-full bg-white dark:bg-[#004AAD] shadow-sm text-[#004AAD] dark:text-white">
          <div className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#004AAD] text-white border border-white">
            {role}
          </div>
        </div>
      )}
    </div>
  );
};

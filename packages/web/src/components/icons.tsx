// PosteAhora's own icon set (the app's src/components/v2/icons.tsx): 24×24 strokes in the colour of the text beside
// them. Player, media and file icons come from Hugeicons, the library the app uses next to this set: see `Icon`.

import {
  Add01Icon, AiImageIcon, AiVoiceIcon, Archive02Icon, ArrowTurnBackwardIcon, ArrowUpRight01Icon, ColorsIcon, Copy01Icon, Delete02Icon, Download01Icon, Edit02Icon,
  Film01Icon, ClapperboardIcon, InstagramIcon, TiktokIcon, YoutubeIcon, Facebook01Icon, Linkedin01Icon, NewTwitterIcon, ThreadsIcon, BlueskyIcon, Clock01Icon, LinkSquare02Icon, ComputerIcon, FolderLibraryIcon, MagicWand01Icon, MusicNote01Icon, PaintBoardIcon, PauseIcon, PlayIcon, PlugSocketIcon, SentIcon, SidebarLeft01Icon, SlidersHorizontalIcon, SparklesIcon,
  TextFontIcon, ThumbsUpIcon, Video01Icon, VolumeHighIcon, VolumeMute01Icon, Comment01Icon, Moon02Icon, Sun03Icon, Tick02Icon, UserIcon, MaximizeScreenIcon, RepeatIcon, ScissorIcon, GridViewIcon, Globe02Icon, LeftToRightListBulletIcon, KeyboardIcon, ComputerTerminal01Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import type { JSX, SVGProps } from 'react';

type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'> & { size?: number };

const make = (strokeWidth: string, body: JSX.Element, name: string) => {
  const Icon = ({ size = 20, ...props }: IconProps) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {body}
    </svg>
  );
  Icon.displayName = `V2Icon.${name}`;
  return Icon;
};

export const V2Icon = {
  Home: make('1.8', <><path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/></>, 'Home'),
  Calendar: make('1.8', <><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></>, 'Calendar'),
  Ideas: make('1.8', <><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/></>, 'Ideas'),
  Analytics: make('1.8', <><path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/></>, 'Analytics'),
  AutoReplies: make('1.8', <><path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/></>, 'AutoReplies'),
  Accounts: make('1.8', <><path d="M9 7V3M15 7V3M7 7h10v4a5 5 0 0 1-10 0zM12 16v5"/></>, 'Accounts'),
  Inbox: make('1.8', <><path d="M4 13.5 6.5 5h11l2.5 8.5V19H4z"/><path d="M4 13.5h5l1 2h4l1-2h5"/></>, 'Inbox'),
  LinkInBio: make('1.8', <><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></>, 'LinkInBio'),
  Team: make('1.8', <><circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/></>, 'Team'),
  Media: make('1.8', <><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4.5 4"/></>, 'Media'),
  AiAgents: make('1.8', <><rect x="4" y="8" width="16" height="12" rx="4"/><path d="M12 8V4M9 13v1M15 13v1M9.5 17h5"/><circle cx="12" cy="3.5" r="1"/></>, 'AiAgents'),
  Settings: make('1.8', <><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></>, 'Settings'),
  More: make('1.8', <><circle cx="6" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18" cy="12" r="1.2"/></>, 'More'),
  Plus: make('2.4', <><path d="M12 5v14M5 12h14"/></>, 'Plus'),
  Bell: make('1.8', <><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/></>, 'Bell'),
  Close: make('1.8', <><path d="M6 6l12 12M18 6 6 18"/></>, 'Close'),
  ChevronRight: make('2.4', <><path d="m9 6 6 6-6 6"/></>, 'ChevronRight'),
  ChevronDown: make('1.8', <><path d="m6 9 6 6 6-6"/></>, 'ChevronDown'),
  Help: make('1.8', <><circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .9-1 1.6v.4M12 16.8v.3"/></>, 'Help'),
  Search: make('1.8', <><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></>, 'Search'),
  Customize: make('2', <><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></>, 'Customize'),
  Send: make('1.8', <><path d="M4 12 20 4l-4.5 16-3.5-6.5z"/><path d="m12 13.5 8-9.5"/></>, 'Send'),
  ArrowLeft: make('1.8', <><path d="M19 12H5M11 6l-6 6 6 6"/></>, 'ArrowLeft'),
  ArrowRight: make('1.8', <><path d="M5 12h14M13 6l6 6-6 6"/></>, 'ArrowRight'),
  Filter: make('2.2', <><path d="M4 7h16M7 12h10M10 17h4"/></>, 'Filter'),
  Link: make('2.2', <><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></>, 'Link'),
  Refresh: make('2.2', <><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/></>, 'Refresh'),
  ChevronLeft: make('2.4', <><path d="m15 6-6 6 6 6"/></>, 'ChevronLeft'),
  Lock: make('2', <><rect x="5" y="11" width="14" height="9.5" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></>, 'Lock'),
  Grip: make('1.8', <><circle cx="9" cy="6" r="1.4" fill="currentColor" stroke="none"/><circle cx="15" cy="6" r="1.4" fill="currentColor" stroke="none"/><circle cx="9" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="9" cy="18" r="1.4" fill="currentColor" stroke="none"/><circle cx="15" cy="18" r="1.4" fill="currentColor" stroke="none"/></>, 'Grip'),
  Check: make('2.8', <><path d="m5 12.5 4.5 4.5L19 7.5"/></>, 'Check'),
  Card: make('1.8', <><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h3"/></>, 'Card'),
  Gift: make('1.8', <><rect x="4" y="9" width="16" height="11" rx="2"/><path d="M4 13h16M12 9v11M12 9c-2-4-6-3-5-.5M12 9c2-4 6-3 5-.5"/></>, 'Gift'),
  Star: make('1.8', <><path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></>, 'Star'),
  SignOut: make('1.8', <><path d="M14 4.5h3.5A1.5 1.5 0 0 1 19 6v12a1.5 1.5 0 0 1-1.5 1.5H14M10 16l4-4-4-4M14 12H4"/></>, 'SignOut'),
  Shield: make('1.8', <><path d="M12 3.5 5 6v5.5c0 4.2 2.9 7.6 7 9 4.1-1.4 7-4.8 7-9V6z"/></>, 'Shield'),
  Warning: make('2.2', <><path d="M12 4 2.8 19.5h18.4zM12 10v4.5M12 17.2v.3"/></>, 'Warning'),
  External: make('2', <><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></>, 'External'),
};

export type V2IconName = keyof typeof V2Icon;

const hi = (icon: IconSvgElement, strokeWidth = 1.8) => {
  const Glyph = ({ size = 18 }: { size?: number }) => <HugeiconsIcon icon={icon} size={size} strokeWidth={strokeWidth} aria-hidden style={{ flex: 'none' }} />;
  return Glyph;
};

/** The Hugeicons used in the studio, by what they mean here. */
export const Icon = {
  Plus: hi(Add01Icon, 2.2),
  Footage: hi(AiImageIcon),
  Voice: hi(AiVoiceIcon),
  Archive: hi(Archive02Icon),
  Undo: hi(ArrowTurnBackwardIcon),
  Out: hi(ArrowUpRight01Icon, 2),
  Colors: hi(ColorsIcon),
  Copy: hi(Copy01Icon),
  Delete: hi(Delete02Icon),
  Download: hi(Download01Icon, 2),
  Edit: hi(Edit02Icon),
  Film: hi(Film01Icon),
  Videos: hi(ClapperboardIcon),
  Library: hi(FolderLibraryIcon),
  Wand: hi(MagicWand01Icon),
  Music: hi(MusicNote01Icon),
  Brand: hi(PaintBoardIcon),
  Pause: hi(PauseIcon, 2),
  Play: hi(PlayIcon, 2),
  Plug: hi(PlugSocketIcon),
  Send: hi(SentIcon),
  Sidebar: hi(SidebarLeft01Icon),
  Sliders: hi(SlidersHorizontalIcon),
  Sparkles: hi(SparklesIcon),
  Font: hi(TextFontIcon),
  Like: hi(ThumbsUpIcon),
  Video: hi(Video01Icon),
  Sound: hi(VolumeHighIcon),
  Muted: hi(VolumeMute01Icon),
  Note: hi(Comment01Icon),
  Moon: hi(Moon02Icon),
  Globe: hi(Globe02Icon),
  Sun: hi(Sun03Icon),
  Tick: hi(Tick02Icon, 2.6),
  Person: hi(UserIcon),
  FullScreen: hi(MaximizeScreenIcon),
  Loop: hi(RepeatIcon, 2),
  Cut: hi(ScissorIcon),
  Grid: hi(GridViewIcon),
  List: hi(LeftToRightListBulletIcon),
  Keyboard: hi(KeyboardIcon),
  Terminal: hi(ComputerTerminal01Icon),
  Clock: hi(Clock01Icon),
  Computer: hi(ComputerIcon),
  /** Opens another site in the person's browser. */
  Open: hi(LinkSquare02Icon),
  Instagram: hi(InstagramIcon),
  Tiktok: hi(TiktokIcon),
  Youtube: hi(YoutubeIcon),
  Facebook: hi(Facebook01Icon),
  Linkedin: hi(Linkedin01Icon),
  X: hi(NewTwitterIcon),
  Threads: hi(ThreadsIcon),
  Bluesky: hi(BlueskyIcon),
};

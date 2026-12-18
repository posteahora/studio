// PosteAhora's logo: the outlined chat bubble with a bolt, tilted, beside the lowercase name in Outfit.
const BOLT = 'M360.335 519.477L568.407 295.728L510.926 450.119H633.964L426.842 673.868L483.373 519.477H360.335Z';
const BUBBLE =
  'M602.611 211.169C704.933 211.169 787.881 294.117 787.881 396.439V561.757C787.881 664.079 704.933 747.027 602.611 747.027H442.725C438.669 747.027 434.687 748.109 431.188 750.16L330.739 809.078C311.103 820.415 286.559 806.245 286.559 783.571V720.848C286.559 713.71 283.157 707.051 277.74 702.402C238.15 668.424 213.069 618.02 213.069 561.757V396.439C213.069 294.117 296.017 211.169 398.339 211.169H602.611ZM398.339 261.524C323.827 261.524 263.424 321.928 263.424 396.439V561.757C263.424 605.66 284.343 644.66 316.969 669.38L327.882 677.649C333.572 681.96 336.914 688.686 336.914 695.824V740.443C336.914 743.38 340.104 745.207 342.637 743.721L417.51 699.805C421.009 697.753 424.991 696.671 429.047 696.671H602.611C677.122 696.671 737.525 636.268 737.525 561.757V396.439C737.525 321.928 677.122 261.524 602.611 261.524H398.339Z';

/** The mark alone. `size` is its width; the height follows the bubble. */
export const BrandMark = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={Math.round((size * 31) / 29)} viewBox="205 205 590 620" aria-hidden className="cs-mark">
    <path d={BOLT} fill="currentColor" />
    <path d={BUBBLE} fillRule="evenodd" clipRule="evenodd" fill="currentColor" />
  </svg>
);

/** Mark, name, and which of PosteAhora's apps this is. */
export const BrandLogo = () => (
  <span className="cs-logo" role="img" aria-label="PosteAhora Studio">
    <BrandMark size={22} />
    <span aria-hidden>posteahora</span>
    <small aria-hidden>studio</small>
  </span>
);

import { Award } from 'lucide-react';

interface FirstPlaceMedalProps {
  title?: string;
}

export function FirstPlaceMedal({ title = '1.º puesto' }: FirstPlaceMedalProps) {
  return (
    <span className="first-place-medal" title={title} aria-label={title}>
      <Award size={13} strokeWidth={2} aria-hidden="true" />
      <span>1.º</span>
    </span>
  );
}

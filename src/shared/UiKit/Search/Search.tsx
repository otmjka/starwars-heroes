import type { FC } from 'react';
import { Command } from '@/shared/ui/command';
import CommandInput from './CommandInput';

const Search: FC = () => {
  return (
    <div>
      <Command className="[&_[cmdk-input-wrapper]]:border-b-0">
        <CommandInput placeholder="Type a command or search..." />
      </Command>
    </div>
  );
};

export default Search;

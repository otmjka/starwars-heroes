import type { FC } from 'react';
import { useHeroItem } from './useHeroItem';

const HeroCard: FC<{ id: number }> = ({ id }) => {
  const { data, isLoading, error } = useHeroItem({ id });

  if (isLoading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {(error as Error).message}</p>;
  return (
    <div>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default HeroCard;

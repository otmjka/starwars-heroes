import type { FC } from 'react';
import {
  useHeroList,
  HeroesTable,
  heroesTableColumns,
} from '@/features/heroes';
import { H1, Pagination, Search } from '@/shared/UiKit';

const Heroes: FC = () => {
  const { data, isLoading } = useHeroList();
  // const { data, isLoading, error, isFetching } = useHeroList();
  if (isLoading) {
    return <>loading...</>;
  }

  const { results: tableItems = [] } = data || {};

  return (
    <div className="flex h-screen sm:items-center sm:justify-center bg-red-500">
      <div className="p-[10px] w-full sm:w-auto bg-green-500">
        <div className="flex justify-center w-[700px] bg-purple-500">
          <div className="max-w-[600px] flex-1">
            <div>
              <H1 children="Choose Your Hero"></H1>
            </div>
            <Search />
            <HeroesTable columns={heroesTableColumns} data={tableItems} />
            <div className="flex items-center justify-end space-x-2 py-4">
              <Pagination />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Heroes;

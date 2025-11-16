import { useHeroList } from '../queries/useHeroList';

export function PeopleList() {
  const { data, isLoading, error, isFetching } = useHeroList();

  if (isLoading) return <div data-testid="loading">Loading...</div>;
  if (error) return <div data-testid="error">Error: {error.message}</div>;

  return (
    <div>
      <h1>Star Wars Characters</h1>
      {isFetching && <div data-testid="fetching">Updating...</div>}
      <ul data-testid="people-list">
        {data?.results?.map((person, index) => (
          <li key={person.name} data-testid={`person-${index}`}>
            {person.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

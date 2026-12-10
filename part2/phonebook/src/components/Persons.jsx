const Persons = ({ persons, filter, deletePerson }) => {
  const filterPersons = persons.filter((person) =>
    person.name.toLowerCase().includes(filter.toLowerCase()),
  );
  const showPersons = filterPersons.map((person) => (
    <div key={person.id}>
      {person.name} {person.number}{" "}
      <button onClick={() => deletePerson(person)}>delete</button>
    </div>
  ));

  return <>{showPersons}</>;
};

export default Persons;

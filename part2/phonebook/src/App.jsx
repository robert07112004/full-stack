import { useEffect, useState } from "react";
import "./index.css";
import Filter from "./components/Filter";
import PersonForm from "./components/PersonForm";
import Persons from "./components/Persons";
import Notification from "./components/Notification";
import contactService from "./services/contacts";

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [filter, setFilter] = useState("");
  const [errorMessage, setErrorMessage] = useState({ text: null, type: null });

  useEffect(() => {
    contactService
      .getAll()
      .then((initialPersons) => setPersons(initialPersons));
  }, []);

  const addPerson = (event) => {
    event.preventDefault();
    const equalsNewName = persons.find((person) => person.name === newName);
    if (equalsNewName === undefined) {
      const personObject = {
        name: newName,
        number: newNumber,
      };

      contactService
        .create(personObject)
        .then((returnedPerson) => {
          setPersons(persons.concat(returnedPerson));
          setErrorMessage({
            text: `Added ${returnedPerson.name}`,
            type: "notification",
          });
          setTimeout(() => {
            setErrorMessage({ text: null, type: null });
          }, 5000);
          setNewName("");
          setNewNumber("");
        })
        .catch((error) => {
          setErrorMessage({
            text: error.response.data.error,
            type: "error",
          });
          setTimeout(() => {
            setErrorMessage({ text: null, type: null });
          }, 5000);
        });
    } else if (
      window.confirm(
        `${equalsNewName.name} is already added to phonebook, replace the old number with a new one?`,
      )
    ) {
      const changedContact = { ...equalsNewName, number: newNumber };
      contactService
        .update(equalsNewName.id, changedContact)
        .then((returnedContact) => {
          setPersons(
            persons.map((person) =>
              person.id === equalsNewName.id ? returnedContact : person,
            ),
          );
          setErrorMessage({
            text: `Changed ${returnedContact.name}`,
            type: "notification",
          });
          setTimeout(() => {
            setErrorMessage({ text: null, type: null });
          }, 5000);
          setNewName("");
          setNewNumber("");
        })
        .catch((error) => {
          setErrorMessage({
            text: error.response.data.error,
            type: "error",
          });
          setTimeout(() => {
            setErrorMessage({ text: null, type: null });
          }, 5000);
        });
    }
  };

  const deletePerson = (contact) => {
    if (window.confirm(`Delete ${contact.name}?`)) {
      contactService
        .deleteEntry(contact.id)
        .then(() => {
          setPersons(persons.filter((person) => person.id !== contact.id));
        })
        .catch(() => {
          setPersons(persons.filter((person) => person.id !== contact.id));
          setErrorMessage({
            text: `Information of ${contact.name} has already been removed from server`,
            type: "error",
          });
          setTimeout(() => {
            setErrorMessage({ text: null, type: null });
          }, 5000);
        });
    }
  };

  const handleNameChange = (event) => {
    setNewName(event.target.value);
  };

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value);
  };

  const handleFilterChange = (event) => {
    setFilter(event.target.value);
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <Notification text={errorMessage.text} type={errorMessage.type} />
      <Filter value={filter} onChange={handleFilterChange} />
      <h2>add a new</h2>
      <PersonForm
        onSubmit={addPerson}
        newName={newName}
        handleNameChange={handleNameChange}
        newNumber={newNumber}
        handleNumberChange={handleNumberChange}
      />
      <h2>Numbers</h2>
      <Persons persons={persons} filter={filter} deletePerson={deletePerson} />
    </div>
  );
};

export default App;

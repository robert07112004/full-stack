import { useEffect, useState } from "react";
import countriesService from "./services/countries";
import Country from "./components/Country";

const App = () => {
  const [countries, setCountries] = useState([]);
  const [searchCountries, setSearchCountries] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(null);

  useEffect(() => {
    countriesService
      .getAll()
      .then((initialCountries) => setCountries(initialCountries));
  }, []);

  const filterCountries = countries.filter((country) =>
    country.name.common.toLowerCase().includes(searchCountries.toLowerCase()),
  );

  const showCountries = () => {
    if (selectedCountry) {
      return <Country country={selectedCountry} />;
    }

    if (filterCountries.length > 10) {
      return <p>Too many matches, specify another filter</p>;
    } else if (filterCountries.length > 1) {
      return filterCountries.map((country) => (
        <div key={country.cca3}>
          {country.name.common}{" "}
          <button onClick={() => setSelectedCountry(country)}>Show</button>
        </div>
      ));
    } else if (filterCountries.length === 1) {
      return <Country country={filterCountries[0]} />;
    } else {
      return <p>There is no matching country</p>;
    }
  };

  const handleCountryChange = (event) => {
    setSearchCountries(event.target.value);
    setSelectedCountry(null);
  };

  return (
    <div>
      find countries{" "}
      <input value={searchCountries} onChange={handleCountryChange} />
      {showCountries()}
    </div>
  );
};

export default App;

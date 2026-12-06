const Country = ({ country }) => {
  const printLanguages = () => {
    if (!country.languages) return null;
    return (
      <>
        <h2>Languages</h2>
        <ul>
          {Object.values(country.languages).map((language) => (
            <li key={language}>{language}</li>
          ))}
        </ul>
      </>
    );
  };
  return (
    <>
      <h1>{country.name.common}</h1>
      <p>Capital {country.capital}</p>
      <p>Area {country.area}</p>
      {printLanguages()}
      <img src={country.flags.png} alt={country.flags.alt} />
    </>
  );
};

export default Country;

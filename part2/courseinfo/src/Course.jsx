const Header = ({ title }) => {
  return <h2>{title}</h2>;
};

const Part = ({ name, exercises }) => {
  return (
    <p>
      {name} {exercises}
    </p>
  );
};

const Content = ({ parts }) => {
  const collection = parts.map((part) => (
    <Part key={part.id} name={part.name} exercises={part.exercises} />
  ));

  const sum = parts.reduce((acc, curr) => acc + curr.exercises, 0);

  return (
    <>
      {collection}
      <p>
        <strong>total of {sum} exercises</strong>
      </p>
    </>
  );
};

const Course = ({ courses }) => {
  const collection = courses.map((course) => (
    <div key={course.id}>
      <Header title={course.name} />
      <Content parts={course.parts} />
    </div>
  ));

  return (
    <>
      <h1>Web development curriculum</h1>
      {collection}
    </>
  );
};

export default Course;

interface NumberItem {
  id: string;
  value: number;
}

function getTitle(title: string) {
  return title;
}

const NumberList = () => {
  const numbers: NumberItem[] = [
    { id: 'a1', value: 1 },
    { id: 'b2', value: 2 },
    { id: 'c3', value: 2 },
    { id: 'd4', value: 4 },
    { id: 'e5', value: 4 },
  ];
  
  const expNumbers = numbers.map((item) => (
    <li key={item.id}>{item.value * item.value}</li>
  ));
  
  return <ul>{expNumbers}</ul>;
};

export const App = () => {
  return (
    <div>
      <h1>Hello {getTitle('React!!')}</h1>
      <label htmlFor="search">Search: </label>
      <input
        id="search"
        type="text"
        style={{ fontSize: '16px', color: 'white', backgroundColor: 'blue' }}
        placeholder="Введите текст..."
      />
      <NumberList />
    </div>
  );
};

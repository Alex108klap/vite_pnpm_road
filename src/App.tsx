// const welcome = { greeting:'Hey', title: 'React!',}; // объект JS
function getTitle(title: string) {
  return title;
}

export const App = () => {
  
  return (
    <div>
      {/*<h1>{welcome.greeting} {welcome.title}</h1>*/}
      <h1> Hello {getTitle('React!!')}</h1>
      <label htmlFor="search">Search: </label>
      {/*<input id="search" type="text" />*/}
      <input id="search" type="text" style = {{fontSize: '12px', color:'white', backgroundColor:'blue' }} placeholder = "Введите текст..." />
    </div>
  );
}



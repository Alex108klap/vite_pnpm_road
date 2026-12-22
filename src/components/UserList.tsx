interface StoryItem {
  title: string;
  url: string;
  author: string;
  num_comments: number;
  points: number;
  objectID: number;
}

const list: StoryItem[] = [
  {
    title: 'React',
    url: 'https://react.dev/',
    author: 'Jordan Walke',
    num_comments: 3,
    points: 4,
    objectID: 0,
  },
  {
    title: 'Redux',
    url: 'https://redux.js.org/',
    author: 'Dan Abramov, Andrew Clark',
    num_comments: 2,
    points: 5,
    objectID: 1,
  },
];

export const UserList = () => {
  // Если элементов нет, сразу выводим сообщение
  if (list.length === 0) {
    return <p>Список пуст</p>;
  }
  
  return (
    <ul>
      {list.map((item) => (
        <li key={item.objectID}>
          <div>
            Заголовок: <a href={item.url} target="_blank" rel="noreferrer">{item.title}</a>
          </div>
          <div>Автор: {item.author}</div>
          <div>Комментарии: {item.num_comments}</div>
        </li>
      ))}
    </ul>
  );
};

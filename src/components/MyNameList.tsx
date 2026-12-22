export interface MyNameListInfo {
  name: string;
  age: number;
  id: number;
}

interface MyNameListProps {
  items?: MyNameListInfo[], // 1. Знак "?" делает пропс необязательным
  title?: string;        // Необязательный заголовок
  emptyMessage?: string; // Необязательный текст заглушки
  
}

// 2. "= []" подставит пустой массив, если items не передали (или передали undefined)
export const MyNameList = ({items = [],title = "Участники:",
                             emptyMessage = "Список пуст",
                           }: MyNameListProps) => {
  // Если элементов нет, сразу выводим сообщение
  // if (items.length === 0) {
  //   return <p style={{color: "red"}}>Список пуст</p>;
  // }
  
  return (
    <div>
      <h3>{title}</h3>
      {items.length === 0 ? (<p>{emptyMessage}</p>) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <div>Имя: {item.name},</div>
              <div>Возраст: {item.age} лет,</div>
            </li>
          ))}
        </ul>
      )};
    </div>
  )
};
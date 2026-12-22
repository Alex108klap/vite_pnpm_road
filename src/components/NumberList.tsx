 export interface NumberItem {
  id: string;
  value: number;
}
// 1. Описываем тип пропсов для компонента списка
interface NumberListProps {
  items: NumberItem[];
}
// export const ip: NumberItem[] = [
//   { id: 'a1', value: 1 },
//   { id: 'b2', value: 2 },
// ];
 
 //Вариант 1: Хранить данные в App.tsx (рекомендуемый)
// Компонент NumberList должен отвечать только за отрисовку,
 //а данные лучше передавать сверху из App.tsx:

// 2. Принимаем и типизируем пропсы (используем деструктуризацию { items })
export const NumberList = ({items}: NumberListProps) => {
  // Если элементов нет, сразу выводим сообщение
  if (items.length === 0) {
    return <p>Список пуст</p>;
  }
  
  
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.value * item.value}</li>
      ))}
    </ul>
  );
};
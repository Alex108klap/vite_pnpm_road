import {Hello} from "@/components/Hello.tsx";
import {NumberList} from "@/components/NumberList.tsx";
import {UserList} from "@/components/UserList.tsx";
import {Name} from "@/components/Name.tsx"
import {MyNameList } from "@/components/MyNameList"
// import {MyNameListInfo} from "@/components/MyNameList"
import {list} from "@/Data/namber.tsx"
import {NumberData} from "@/Data/namber.tsx"

// const NumberData: NumberItem[] = [
//   {id: 'a1', value: 1},
//   {id: 'b2', value: 2},
//   {id: 'c3', value: 3},
// ];
//вынесли данные в папку src/Data
// const list: MyNameListInfo[] = [
//   { name: "Polina", age: 35, id: 1 },
//   { name: "Maria", age: 38, id: 2 },
// ];
const name="Aleksander!"

export const App = () => {
  return (
    <div>
      <MyNameList items={list} />
      <Name/>
      <p>{new Date().toLocaleDateString()}</p>
      <p style={{marginBottom: '22px'}}>Hi,{name.toUpperCase()}</p>
      <hr style={{border: 'none', height: '2px', backgroundColor: 'green'}}/>
    
      
      <Hello/>
      <h1 style={{marginTop: '22px'}}>NumberList</h1>
      
      <NumberList items={NumberData}/>
      <hr style={{border: 'none', height: '2px', backgroundColor: 'red'}}/>
      <h1 style={{marginTop: '22px'}}>UserList</h1>
      <UserList/>
          </div>
  );
};
